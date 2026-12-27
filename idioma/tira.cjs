// Tira do código todos os textos que se leem ou ouvem, para se traduzirem.
//   node idioma/tira.cjs            -> idioma/textos_agora.json (o textos.json é o do dia em que se traduziu, e os números de en/*.txt são dele: não se muda): [{ n, f (parte), l (linha), t (texto), o (o que está à volta) }]
// Um texto com bocados do jogo fica com ${0}, ${1}... pela ordem do código; o que cada um é está em e: [código de cada bocado]
const ts = require('../robos/teste/navegador.js').acha('typescript'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const ficheiros = [['jogo', R + '/site/jogo.js'], ...fs.readdirSync(R + '/site/tres').filter(f => f.endsWith('.js')).map(f => ['tres/' + f, R + '/site/tres/' + f])];
exports.partesDe = src => { const l = []; for (const m of src.matchAll(/^\/\* ===== ([\w.-]+) ===== \*\/$/gm)) l.push([m.index, m[1]]); return pos => { let a = ''; for (const [i, n] of l) { if (i > pos) break; a = n; } return a; }; };
/* junta 'a' + 'b' + 'c' num texto só */
const lits = n => (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n));
exports.texto = nd => (ts.isTemplateExpression(nd) ? nd.head.text + nd.templateSpans.map((x, i) => '${' + i + '}' + x.literal.text).join('') : nd.text);
exports.visita = (src, fn) => { const sf = ts.createSourceFile('x.js', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), vai = nd => { if (lits(nd)) fn(nd, sf); ts.forEachChild(nd, vai); }; vai(sf); return sf; };
exports.ts = ts; exports.ficheiros = ficheiros;
/* parece texto para pessoas? */
const PT1 = /[À-ÖØ-öø-ÿ]/;
exports.humano = (s, nd) => {
  const q = s.replace(/<[^>]*>/g, ' ').replace(/\$\{\d+\}/g, ' ').replace(/&\w+;/g, ' '); if (!/[A-Za-zÀ-ú]{2}/.test(q)) return false;
  if (/^[\sMmLlHhVvCcSsQqTtAaZz\d.,-]+$/.test(s) && /\d/.test(s)) return false;                       // desenhos (SVG)
  if (/^#[0-9a-f]{3,8}$/i.test(s) || /^rgba?\(/.test(s) || /\b(gl_|vec[234]|uniform|varying|#include|precision)\b/.test(s)) return false;
  if (/^[\w#.\[\]="':>~+*,()\s-]+$/.test(s) && /[#.\[>]/.test(s) && !/[.!?…]\s*$/.test(s) && !/\s[a-z]{3,}\s[a-z]{2,}\s/.test(s)) return /^[A-Z][a-zà-ú]+( |$)/.test(s) || PT1.test(s);   // seletores
  if (/^\s*[\w-]+$/.test(s)) return /^[A-ZÀ-Ú]/.test(s) || PT1.test(s) ? true : null;                       // uma palavra só: maiúscula ou acento
  return true;
};
if (require.main === module) {
  const out = [], uma = new Map();
  for (const [nome, f] of ficheiros) { const src = fs.readFileSync(f, 'utf8'), p = nome === 'jogo' ? exports.partesDe(src) : () => nome; exports.visita(src, (nd, sf) => {
    const t = exports.texto(nd), h = exports.humano(t, nd); if (h === false) return; const ini = nd.getStart(sf), o = src.slice(Math.max(0, ini - 40), ini).replace(/\s+/g, ' '), d = src.slice(nd.end, nd.end + 24).replace(/\s+/g, ' '), pai = nd.parent, chave = ts.isPropertyAssignment(pai) && pai.name === nd, imp = ts.isImportDeclaration(pai) || ts.isExportDeclaration(pai); if (imp) return;
    const r = { f: p(ini), t, o, d, i: ini }; if (h === null) r.s = 1; if (chave) r.k = 1; if (ts.isTemplateExpression(nd)) r.e = nd.templateSpans.map(x => x.expression.getText(sf).slice(0, 90)); if (ts.isBinaryExpression(pai) && pai.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken) r.c = 1; out.push(r); if (!uma.has(t)) uma.set(t, out.length - 1);
  }); }
  fs.writeFileSync(__dirname + '/textos_agora.json', JSON.stringify(out)); const n = l => l.length + ' (' + l.reduce((a, r) => a + r.t.length, 0) + ' letras)'; const u = [...uma.values()].map(i => out[i]);
  console.log('textos', n(out), '| diferentes', n(u), '| uma palavra em minúsculas', n(u.filter(r => r.s)), '| o resto', n(u.filter(r => !r.s))); const pf = {}; for (const r of u) if (!r.s) { pf[r.f] = pf[r.f] || [0, 0]; pf[r.f][0]++; pf[r.f][1] += r.t.length; } console.log(Object.entries(pf).map(([k, v]) => `${k} ${v.join('/')}`).join('; '));
}
