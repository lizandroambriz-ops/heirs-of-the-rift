// Nos sítios dos capítulos 5 a 20, chega-se a pé a tudo o que se tem de tocar? Enche o chão a partir da entrada, com as mesmas regras do jogo.
// Uso: node chega20.js
const fs = require('fs'), path = require('path'), le = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const G = {}; new Function('fora', 'globalThis', require('./partes.js')().map(f => le(`../src/${f}.js`)).join('\n') + `
;fora.x = { faz: s => eval(s) };`)(G, {});
const faz = G.x.faz;
/* sítio: [como se faz, o que se tem de alcançar (x, y e a que distância basta chegar)] */
const S = {
  'coliseu 8': [`J.feitos.c8 = 0; criarColiseu({ evento: 'equipas' })`, `M.pessoas.map(p => [p.q, p.x, p.y, 62]).concat([['saída', M.saida.x, M.saida.y, 40]])`],
  'coliseu 16': [`criarColiseu({ evento: 'reinos' })`, `M.pessoas.map(p => [p.q, p.x, p.y, 62]).concat([['saída', M.saida.x, M.saida.y, 40]])`],
  ...Object.fromEntries([0, 1, 2, 3, 4].map(k => ['ruínas ' + k, [`J.feitos.c8 = ${2 + k}; criarRuinas(${k})`, `(M.porta ? [['porta', M.porta.x, M.porta.y + 40, 60]] : []).concat(M.pessoas.map(p => [p.q, p.x, p.y, 62]))`]])),
  ...Object.fromEntries([0, 1, 2].map(k => ['abismos ' + k, [`J.feitos.c9 = ${2 + 2 * k}; criarAbismos(${k})`, `(M.porta ? [['porta', M.porta.x, M.porta.y + 40, 60]] : []).concat(M.pessoas.map(p => [p.q, p.x, p.y, 62]))`]])),
  'escola velha': [`J.feitos.c18 = 0; criarVelha(0)`, `VEL.pedacos.map((q, k) => ['memória ' + k, q.x, q.y, 60]).concat([['mural', M.muralT.x, M.muralT.y + 26, 72], ['saída', M.saida.x, M.saida.y, 40]], M.pessoas.map(p => [p.q, p.x, p.y, 62]))`],
  'memória': [`criarVelha(1)`, `[0, 1, 2, 3].map(k => ['cristal ' + k, VEL.arena.x + Math.cos(Math.PI / 4 + k / 4 * TAU) * VEL.arena.r * .64, VEL.arena.y + Math.sin(Math.PI / 4 + k / 4 * TAU) * VEL.arena.r * .6, 40])`],
  ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(k => ['portas ' + k, [`J.feitos.c19 = ${k}; criarPortas(${k})`, `M.pessoas.map(p => [p.q, p.x, p.y, p.guarda19 || p.preso19 ? 100 : 62]).concat([['saída', M.saida.x, M.saida.y, 40]])`]])),
  ...Object.fromEntries([0, 1, 2, 3, 4].map(k => ['porta aberta ' + k, [`J.feitos.c19 = ${k + 1}; criarPortas(${k})`, `[['porta', 0, POR.porta - 6, 14]]`]])),
  'sem fim': [`criarSemFim()`, `[['começar', SF.arena.x, SF.arena.y, 140], ['saída', M.saida.x, M.saida.y, 40]]`],
};
let maus = 0; faz(`J = novoLuis(); J.heroi = { p: 0, c: 0, f: '' }; J.fechadas = 4; J.feitos.azrakh = 1`);
for (const [nome, [cria, alvos]] of Object.entries(S)) {
  const r = faz(`(() => { ${cria}; const L = M.luis, P = 12, visto = new Set(), fila = [[Math.round(L.x / P), Math.round(L.y / P)]], pisa = []; visto.add(fila[0].join()); const anda = (x, y) => { L.x = x; L.y = y; empurra(L, 14); prende(M, L, 20); return Math.hypot(L.x - x, L.y - y) < 5; };
    while (fila.length) { const [i, j] = fila.shift(); if (!anda(i * P, j * P)) continue; pisa.push([i * P, j * P]); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (i + a) + ',' + (j + b); if (!visto.has(k) && Math.abs(i + a) < 90 && Math.abs(j + b) < 90) { visto.add(k); fila.push([i + a, j + b]); } } }
    return { n: pisa.length, l: (${alvos}).map(([n, x, y, d]) => [n, Math.min(...pisa.map(q => Math.hypot(q[0] - x, q[1] - y))) | 0, d]) }; })()`);
  const mal = r.l.filter(q => q[1] > q[2]); maus += mal.length; console.log(`${mal.length ? 'MAU ' : 'ok  '} ${nome.padEnd(15)} chão ${r.n} | ${r.l.map(q => `${q[0]} ${q[1]}/${q[2]}`).join(', ')}`);
}
console.log('PROBLEMAS', maus); if (maus) process.exitCode = 1;
