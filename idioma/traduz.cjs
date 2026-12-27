// Faz a versão inglesa do jogo a partir da portuguesa já montada:
//   site/jogo.js -> site/jogo.en.js        site/tres/*.js -> site/tres-en/*.js
// 1. Remendos de código (remendos_en.cjs), parte a parte. 2. Troca de todos os textos pelo que está no dicionário (en.json).
// Um texto com bocados do jogo mantém os bocados, pela ordem que a tradução quiser.
//   node idioma/traduz.cjs [ver]     «ver» mostra o que ficou por traduzir
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), { ts, partesDe, texto, humano } = require('./tira.cjs');
/* a parte da voz é traduzida à mão (voz_en.js): lá dentro as palavras portuguesas são precisas */
const SEM_DIC = new Set(['6b-voz.js']);
const lits = n => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n);
const aspas = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\u2028/g, '\\u2028') + "'";
const crase = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/\n {4,}/g, m => m);

function aplica(nome, s, REM, faltas) {
  for (const [de, para, vezes] of REM[nome] || []) {
    const n = typeof de === 'string' ? s.split(de).length - 1 : (s.match(de.flags.includes('g') ? de : new RegExp(de.source, de.flags + 'g')) || []).length;
    if (n !== (vezes || 1)) { faltas.push(`REMENDO INGLÊS FALHOU em ${nome} (${n}x): ${String(de).slice(0, 110)}`); continue; }
    s = typeof de === 'string' ? s.split(de).join(para) : s.replace(de, () => para);
  } return s;
}

/* troca os textos de um ficheiro. nomeDe(pos) = a parte a que pertence; usados = o que se usou do dicionário */
function troca(src, nomeDe, D, usados, falta) {
  const sf = ts.createSourceFile('x.js', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), acha = (p, k) => { const a = p + '::' + k; if (D[a] !== undefined) { usados.add(a); return D[a]; } if (D[k] !== undefined) { usados.add(k); return D[k]; } return undefined; };
  const sai = nd => { const e = []; anda(nd, e); return monta(nd.getStart(sf), nd.end, e); };
  const monta = (a, b, e) => { e.sort((x, y) => x[0] - y[0]); let s = '', i = a; for (const [x, y, t] of e) { s += src.slice(i, x) + t; i = y; } return s + src.slice(i, b); };
  const anda = (nd, e) => {
    if ((ts.isArrayLiteralExpression(nd) || ts.isObjectLiteralExpression(nd)) && src.slice(nd.pos, nd.getStart(sf)).includes('/*SD*/')) return;      // já está como deve ser (SD = sem dicionário)
    if (lits(nd)) { trata(nd, e); return; }
    if (ts.isPropertyAssignment(nd) && ts.isIdentifier(nd.name)) { const t = D[nomeDe(nd.pos + 1) + ':::' + nd.name.text]; if (t !== undefined) { usados.add(nomeDe(nd.pos + 1) + ':::' + nd.name.text); e.push([nd.name.getStart(sf), nd.name.end, aspas(t)]); } }
    ts.forEachChild(nd, q => anda(q, e));
  };
  const trata = (nd, e) => {
    const p = nomeDe(nd.getStart(sf)), pai = nd.parent; if (SEM_DIC.has(p)) { if (ts.isTemplateExpression(nd)) for (const x of nd.templateSpans) anda(x.expression, e); return; }
    if (ts.isImportDeclaration(pai) || ts.isExportDeclaration(pai) || (ts.isCallExpression(pai) && pai.expression.kind === ts.SyntaxKind.ImportKeyword)) return;
    const k = texto(nd), t = acha(p, k);
    if (t === undefined && /[«»]/.test(k)) for (const x of ts.isTemplateExpression(nd) ? [nd.head, ...nd.templateSpans.map(q => q.literal)] : [nd]) { const b = src.slice(x.getStart(sf), x.end); if (/[«»]/.test(b)) e.push([x.getStart(sf), x.end, b.replace(/«/g, '“').replace(/»/g, '”')]); }
    if (t === undefined) { if (humano(k, nd) === true) falta.push([p, k, src.slice(Math.max(0, nd.getStart(sf) - 60), nd.getStart(sf)).replace(/\s+/g, ' ')]); if (ts.isTemplateExpression(nd)) for (const x of nd.templateSpans) anda(x.expression, e); return; }
    if (!ts.isTemplateExpression(nd)) { if (t !== k) e.push([nd.getStart(sf), nd.end, aspas(t)]); return; }
    const pd = t.split(/\$\{(\d+)\}/); let s = '`'; pd.forEach((x, i) => { s += i % 2 ? '${' + sai(nd.templateSpans[+x].expression) + '}' : crase(x); }); e.push([nd.getStart(sf), nd.end, s + '`']);
  };
  const e = []; anda(sf, e); return monta(0, src.length, e);
}

exports.faz = (ver) => {
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'en.json'), 'utf8')), REM = require('./remendos_en.cjs').js, faltas = [], falta = [], usados = new Set();
  // 1. o jogo, parte a parte
  const jogo = fs.readFileSync(path.join(R, 'site/jogo.js'), 'utf8'), l = jogo.split(/^(?=\/\* ===== [\w.-]+ ===== \*\/$)/m), novo = l.map(s => { const nome = (s.match(/^\/\* ===== ([\w.-]+) ===== \*\//) || [])[1]; return nome ? aplica(nome, s, REM, faltas) : s; }).join('');
  const em = troca(novo, partesDe(novo), D, usados, falta); escreve('site/jogo.en.js', em);
  // 2. o mundo 3D
  const DE = path.join(R, 'site/tres'), PARA = path.join(R, 'site/tres-en'); fs.mkdirSync(PARA, { recursive: true }); const fich = fs.readdirSync(DE);
  for (const f of fs.readdirSync(PARA)) if (!fich.includes(f)) fs.rmSync(path.join(PARA, f));
  for (const f of fich) { if (!f.endsWith('.js')) continue; const nome = 'tres/' + f, s = aplica(nome, fs.readFileSync(path.join(DE, f), 'utf8'), REM, faltas); escreve('site/tres-en/' + f, troca(s, () => nome, D, usados, falta)); }
  for (const nome in REM) if (!novo.includes(`/* ===== ${nome} ===== */`) && !fich.includes(nome.replace('tres/', ''))) faltas.push('REMENDO INGLÊS PARA UM SÍTIO QUE NÃO EXISTE: ' + nome);
  for (const x of faltas) console.log(x);
  if (ver) { const vistos = new Set(); for (const [p, k, o] of falta) { const c = p + '|' + k; if (vistos.has(c)) continue; vistos.add(c); console.log(p + '\t' + k.replace(/\n/g, '\\n').slice(0, 170) + (ver === 'tudo' ? '\t\t' + o : '')); } }
  exports.usados = usados; exports.falta = falta; return { remendos: faltas.length, falta: falta.length };
};
function escreve(f, s) { const p = path.join(R, f); if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== s) fs.writeFileSync(p, s); }
if (require.main === module) { const r = exports.faz(process.argv[2]); console.log(r.remendos, 'remendos falhados;', r.falta, 'textos por traduzir (com repetidos)'); process.exitCode = r.remendos ? 1 : 0; }
