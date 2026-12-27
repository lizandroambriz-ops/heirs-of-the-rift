// Que palavras portuguesas aparecem na versão inglesa (nas lições de português e nas falas da Mira)? É por elas que a voz sabe em que língua ler.
//   node idioma/palavras.cjs         escreve palavras_pt.json: { so: [só portuguesas], duas: [existem nas duas línguas] }
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), { ts, texto, partesDe } = require('./tira.cjs');
const D = JSON.parse(fs.readFileSync(__dirname + '/en.json', 'utf8')), T = JSON.parse(fs.readFileSync(__dirname + '/textos.json', 'utf8'));
/* o detetor de línguas da versão portuguesa: diz se um texto original é inglês */
const pt = fs.readFileSync(R + '/site/jogo.js', 'utf8'), bloco = pt.slice(pt.indexOf('const EN_V = new Set('), pt.indexOf('/* O nome de quem joga, o da aldeia')); const linguasV = new Function(bloco + '; return { linguasV, EN_V, DUAS_V };')();
const limpo = t => t.replace(/<[^>]*>/g, ' ').replace(/\$\{\d+\}/g, ' ').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, ' $1 $2 ').replace(/\{[NV]\}/g, ' '), palavras = t => { const l = limpo(t).toLowerCase().replace(/’/g, "'").match(/[\p{L}]+(?:['-][\p{L}]+)*/gu) || []; return l.flatMap(w => (w.includes('-') ? [w, ...w.split('-')] : [w])); };
const eIngles = t => { const l = linguasV.linguasV(limpo(t)); return l.length > 0 && l.every(q => q[1] === 1); };
const pal = new Map(), eng = new Map(), poe = (m, t) => { for (const w of palavras(t)) m.set(w, (m.get(w) || 0) + 1); };
const vistos = new Set();
for (const r of T) { const a = r.f + '::' + r.t, v = D[a] !== undefined ? D[a] : D[r.t]; if (v === undefined || vistos.has(a)) continue; vistos.add(a);
  if (r.f === '1i-licoes.js' && !/\$\{|\d/.test(r.t) && /^[^=]+=[^=]+(, [^=]+=[^=]+)+$/.test(r.t)) { for (const q of v.split(', ')) { const [e, p] = q.split('='); poe(pal, p); poe(eng, e); } continue; }
  if (r.t === v) continue; if (eIngles(r.t) && !eIngles(v)) poe(pal, v); else poe(eng, v); }
/* as listas que já vinham com as duas línguas */
const en = fs.readFileSync(R + '/site/jogo.en.js', 'utf8'), sf = ts.createSourceFile('x.js', en, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), nome = partesDe(en);
const anda = (nd, dentro) => { if ((ts.isArrayLiteralExpression(nd) || ts.isObjectLiteralExpression(nd)) && en.slice(nd.pos, nd.getStart(sf)).includes('/*SD*/')) dentro = true; if (dentro && (ts.isStringLiteral(nd) || ts.isNoSubstitutionTemplateLiteral(nd)) && !(ts.isPropertyAssignment(nd.parent) && nd.parent.name === nd)) { const t = nd.text, p = nome(nd.getStart(sf)); if (/^[MZ#\d]|^\d|[<]/.test(t) && !/ /.test(t.trim()) && t.length > 12) return; if (p === '3d-fotos.js' && !/^[a-zà-ú' -]{2,30}$/.test(t)) return; if (/^#|px |^M-?\d|^[a-z]\d$/.test(t)) return; if (eIngles(t)) poe(eng, t); else if (p !== '7b-enigmas.js' && !/^[A-Z-]+$/.test(t)) poe(pal, t); } ts.forEachChild(nd, q => anda(q, dentro)); }; anda(sf, false);
const manual = JSON.parse(fs.existsSync(__dirname + '/palavras_mao.json') ? fs.readFileSync(__dirname + '/palavras_mao.json', 'utf8') : '{"duas":[],"nunca":[]}'), nunca = new Set(manual.nunca), duas = new Set(manual.duas);
for (const w of manual.mais || []) if (!pal.has(w)) pal.set(w, 1); const todas = [...pal.keys()].filter(w => !nunca.has(w)).sort(), amb = todas.filter(w => eng.has(w)), so = todas.filter(w => !duas.has(w));
fs.writeFileSync(__dirname + '/palavras_pt.json', JSON.stringify({ so, duas: todas.filter(w => duas.has(w)) })); console.log(todas.length, 'palavras portuguesas;', amb.length, 'também aparecem em textos ingleses:'); if (process.argv[2]) console.log(amb.map(w => w + (duas.has(w) ? '*' : '') + ':' + pal.get(w) + '/' + eng.get(w)).join(' ')); if (process.argv[2] === 'tudo') console.log(todas.join(' '));
