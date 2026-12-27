const ts = require('../robos/teste/navegador.js').acha('typescript'), fs = require('fs'), path = require('path');
const F = ['../site/jogo.js', ...fs.readdirSync('../site/tres').filter(f => f.endsWith('.js')).map(f => '../site/tres/' + f)];
const tot = new Map(); let nStr = 0, chars = 0; const porF = {};
const human = s => /[A-Za-zÀ-ú]{2}/.test(s) && (/\s/.test(s.trim()) || /[À-ú]/.test(s) || /^[A-Z][a-z]/.test(s) || /[.!?…]$/.test(s)) && !/^[\s\d#.,%()a-z-]*(px|rgba?|serif|solid)/.test(s);
for (const f of F) {
  const src = fs.readFileSync(f, 'utf8'), sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS); let c = 0, n = 0;
  const vis = nd => { let s = null; if (ts.isStringLiteral(nd) || ts.isNoSubstitutionTemplateLiteral(nd)) s = nd.text; else if (ts.isTemplateExpression(nd)) s = nd.head.text + nd.templateSpans.map(x => '${}' + x.literal.text).join(''); if (s !== null && human(s)) { n++; c += s.length; tot.set(s, (tot.get(s) || 0) + 1); } ts.forEachChild(nd, vis); }; vis(sf); porF[path.basename(f)] = [n, c]; nStr += n; chars += c;
}
console.log(nStr, 'strings', chars, 'chars;', tot.size, 'únicas', [...tot.keys()].reduce((a, s) => a + s.length, 0), 'chars', [...tot.keys()].reduce((a, s) => a + s.split(/\s+/).length, 0), 'palavras');
console.log(Object.entries(porF).sort((a, b) => b[1][1] - a[1][1]).slice(0, 40).map(([k, v]) => k + ' ' + v.join('/')).join('\n'));
