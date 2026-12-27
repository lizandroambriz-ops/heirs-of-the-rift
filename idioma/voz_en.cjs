/* A voz da versão inglesa (parte 6b-voz.js). «en» continua a querer dizer «a língua que se ensina»: aqui é o português, que se diz como na versão portuguesa.
   O resto, em inglês, tem as suas contas: números, sinais, frações, unidades e números romanos por extenso. */
const fs = require('fs'); const P = JSON.parse(fs.readFileSync(__dirname + '/palavras_pt.json', 'utf8')), emLinhas = l => { let s = '', n = 0; for (const w of l) { if (n + w.length > 150) { s += " '\n  + '"; n = 0; } s += (n ? ' ' : '') + w.replace(/'/g, "\\'"); n += w.length + 1; } return "('" + s + "')"; };

const DITO = `/* ---------- Em inglês: do que está escrito para o que se diz ---------- */
const enN = n => { if (n < 1000) return inglesN(n); const p = (d, nome) => { const m = Math.floor(n / d), r = n % d; return enN(m) + ' ' + nome + (r ? (r < 100 ? ' and ' : ' ') + enN(r) : ''); }; return n < 1e6 ? p(1000, 'thousand') : n < 1e9 ? p(1e6, 'million') : String(n).split('').map(x => EN_NUM[+x]).join(' '); };
const ORD_EN = 'zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split(' '), enOrd = n => (n <= 20 ? ORD_EN[n] : n < 100 ? (n % 10 ? EN_DEZ[n / 10 | 0] + ' ' + ORD_EN[n % 10] : EN_DEZ[n / 10 | 0].replace(/y$/, 'ieth')) : enN(n) + 'th');
const FRAC_EN = ['', '', 'half', 'third', 'quarter', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'], UNID_EN = { km: 'kilometre', m: 'metre', cm: 'centimetre', mm: 'millimetre', kg: 'kilogram', g: 'gram', l: 'litre', ml: 'millilitre', s: 'second', h: 'hour', min: 'minute' }, SIGLA_EN = { UN: 'U N', CPLP: 'C P L P', WASD: 'W, A, S, D', UK: 'U K', USA: 'U S A', OK: 'okay' };
function ditoEN(t) {
  t = t.replace(/[\\u2060\\u00ad\\u200b]/g, '').replace(/[\\u00a0\\s]+/g, ' ').replace(/[«»“”"]/g, '').replace(/[’‘]/g, "'").replace(/([!?…])\\.+/g, '$1').replace(/\\bhm+\\b/gi, 'hmm').replace(/(\\p{L})\\1{2,}/gu, '$1$1').replace(/(\\p{L}+): (\\p{L}+(?:-\\p{L}+)+)(?=[.!]|$)/gu, (z, a, b) => (a.toLowerCase() === b.replace(/-/g, '').toLowerCase() ? a : z)).replace(/(\\d)[,. ](?=\\d{3}(?!\\d))/g, '$1');
  t = t.replace(/\\b(UN|CPLP|WASD|UK|USA|OK)\\b/g, s => SIGLA_EN[s]).replace(/\\b(\\d+)(?:st|nd|rd|th)\\b/g, (_, n) => enOrd(+n));
  t = t.replace(/(^|[\\s(])([IVXLCDM]{2,8})(?=$|[\\s.,!?):])/g, (z, a, r) => (/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(r) && r !== 'MIX' ? a + [...r].join(', ') : z)); if (!/\\p{Ll}/u.test(t) && /\\p{Lu}{2}/u.test(t)) t = t.toLowerCase().replace(/\\bi\\b/g, 'I');
  t = t.replace(/²/g, ' squared').replace(/³/g, ' cubed').replace(/\\b(\\d+):(\\d\\d)\\b/g, (_, m, s) => \`\${+m} minute\${+m === 1 ? '' : 's'} and \${+s} second\${+s === 1 ? '' : 's'}\`).replace(/(\\d+) ?(km|cm|mm|kg|ml|min|m|g|l|s|h)(?![\\p{L}'])/gu, (_, n, u) => \`\${n} \${UNID_EN[u]}\${+n === 1 ? '' : 's'}\`).replace(/\\s*=\\s*\\?\\s*$/, '?')
    .replace(/(\\d+)\\s*\\/\\s*(\\d+)/g, (_, a, b) => (+a && +a < +b && +b < 11 ? \`\${enN(+a)} \${+b === 2 ? (+a > 1 ? 'halves' : 'half') : FRAC_EN[+b] + (+a > 1 ? 's' : '')}\` : \`\${a} of \${b}\`))
    .replace(/([×+−=÷]) \\?/g, '$1 what').replace(/\\? ([×+−=÷])/g, 'what $1').replace(/\\s*×\\s*/g, ' times ').replace(/\\s*÷\\s*/g, ' divided by ').replace(/\\s*=\\s*/g, ' equals ').replace(/\\s*\\+\\s*/g, ' plus ').replace(/(^|\\s)[−-]\\s?(?=\\d|what)/g, '$1minus ').replace(/(\\d)\\s*−\\s*/g, '$1 minus ').replace(/\\s*%/g, ' percent').replace(/_{2,}/g, '…').replace(/[›→•·|]/g, ' ');
  t = t.replace(/(\\d+)\\.(\\d+)/g, (_, a, b) => \`\${enN(+a)} point \${[...b].map(x => EN_NUM[+x]).join(' ')}\`).replace(/\\d+/g, n => enN(+n)).replace(/[()]/g, ', ').replace(/\\s+([,.;:!?…])/g, '$1').replace(/\\.{3,}/g, '…');
  return t.replace(/(^|[^\\p{L}])(\\p{Lu}{2,})(?![\\p{L}])/gu, (_, a, p) => a + p.toLowerCase()).replace(/\\s+/g, ' ').replace(/^[\\s,.;:!?…]+/, '').trim();
}
const ditoV = (t, en) => (en ? ditoPT(t, 0) : ditoEN(t));

`;

const NOME = `const semNomeV = (t, nome, vila, menina, dragoes) => {
  t = t.replace(/⁠/g, ''); if (nome && COMUM9.test(nome)) nome = ''; if (vila && COMUM9.test(vila)) vila = '';
  if (/^(Chamo-me|My name is) Luís\\.?$/.test(t)) return t;
  const seg = s => s.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&'), R = (s, f) => new RegExp(s, f || 'gu'), F9 = '(?![\\\\p{L}\\\\p{N}])', C9 = '(?<![\\\\p{L}\\\\p{N}])';
  if (nome && t.includes(nome)) { const N = C9 + seg(nome) + F9, so = t.trim().match(R(\`^\${N}([!?.…]*)$\`, 'u')); if (so) return 'Hero' + so[1]; t = t.replace(R(\`\${C9}(King|Queen|king|queen|KING|QUEEN|Majesty) \${N}\`), '$1').replace(R(\`,\\\\s*\${N}(?=\\\\s*(?:[!?.,…:;”»]|$))\`), '').replace(R(\`(^|[.!?…”»:]\\\\s+|“|«)\${N}[,!?….:]+\\\\s*\`), '$1').replace(R(\`\${C9}(Hi|Hello|Go|Olá|Chamo-me) \${N}\`), '$1').replace(R(N), 'the hero'); }
  if (vila && vila !== 'the village' && t.includes(vila)) { const V9 = C9 + seg(vila) + F9; t = t.replace(R(\`(the village|village|aldeia)(?: of| de)? \${V9}\`), '$1').replace(R(V9), 'the village'); }
  for (const d of dragoes || []) if (t.includes(d)) { const D9 = C9 + seg(d) + F9; t = t.replace(R(\`(\${C9}(?:dragon|Dragon|DRAGON)) \${D9}\`), '$1').replace(R(\`\${D9}(?=\\\\s+(?!and\\\\s)\\\\p{Ll})\`), 'the dragon'); }
  return t;
};
`;

exports.remendos = [
  ['function ditoV(t, en) {', 'function ditoPT(t, en) {'],
  ['/* ---------- Inglês no meio do português ----------', DITO + '/* ---------- Português no meio do inglês ----------'],
  [/const EN_V = new Set\(\([\s\S]*?\.split\(' '\)\);\nconst DUAS_V = new Set\('[^']*'\.split\(' '\)\);/, `const EN_V = new Set(${emLinhas(P.so)}.split(' '));\nconst DUAS_V = new Set(${emLinhas(P.duas)}.split(' '));`],
  [" if (ps.length === 1 && /^No[!.,]*$/.test(ps[0])) { fora.push([ps[0], 1]); continue; }", ''],
  ["(w[i + 1] === 'quer' && w[i + 2] === 'dizer') && DUAS_V.has(x)", "w[i + 1] === 'means' && DUAS_V.has(x)"],
  ["/^(a|an|as|do|no|for|i)$/.test(w[j])", "/^(a|as|do|da|de|dos|das|e|no|me|la)$/.test(w[j])"],
  ["if (w[j + 1] === 'quer' && w[j + 2] === 'dizer' && !/^\\d/.test(w[j])) v = 1; if (w[i - 1] === 'diz-se' || (w[i - 1] === 'escreve-se' && e9 === 1)) v = 1;", "if (w[j + 1] === 'means' && !/^\\d/.test(w[j])) v = 1;"],
  ["/^(\\p{L}|eu|tu|um|os|as|de|da|do|em|no|na|se|ou|ir|já|aí|ao|não|sim|que|com|por|uma|ele|ela|the|you|is|to|it)$/iu", "/^(\\p{L}|eu|tu|um|os|as|de|da|do|em|no|na|se|ou|que|com|uma|the|you|is|to|it|i|me|my|we|us|he|she|of|in|on|at|an|and|or|so|go|if|by|be|yes|not|one|are|was|all|can|now)$/iu"],
  [/const semNomeV = \(t, nome, vila, menina, dragoes\) => \{[\s\S]*?\n\};\n/, NOME],
  ["'$1quanto').replace(/^\\s*\\?(?=\\s*[×+−÷=])/, 'quanto')", "'$1what').replace(/^\\s*\\?(?=\\s*[×+−÷=])/, 'what')"],
  ["const PASTA_V = 'voz/'", "const PASTA_V = 'voz-en/'"],
  ["(en ? c('en-gb')[0] || c('en')[0] : c('pt-pt')[0] || c('pt-ao')[0] || c('pt')[0])", "(en ? c('pt-pt')[0] || c('pt-ao')[0] || c('pt')[0] : c('en-gb')[0] || c('en')[0])"],
];
