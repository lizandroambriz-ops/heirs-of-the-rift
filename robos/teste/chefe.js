// Só a luta com um chefe. Uso: node chefe.js fenda(0-3) t|g jeito dif vezes
const { X, corre } = require('./simula.js'); const [, , i, q, j, dif, n] = process.argv; const I = +i, N = +n || 20;
const NIV = [[330, 480], [3600, 5000], [27000, 40000], [150000, 330000]], OB = [[0, 0, 0], [1, 1, 0], [2, 1, 1], [3, 2, 2]];
let g = 0, tt = 0, dn = 0, vb = 0; const por = {};
for (let k = 0; k < N; k++) {
  X.J = X.novoLuis(); X.J.dif = +dif; X.J.nivel = NIV[I][q === 't' ? 0 : 1]; X.J.espada = { ...X.FENDAS[I].espada }; [X.J.obras.casa, X.J.obras.forja, X.J.obras.botica] = OB[I]; X.J.pocoes = X.maxPocoes(); X.J.feitos.treino = 1; X.J.ines = 1; X.J.poderes = ['terra', 'agua', 'sol', 'raio'].slice(0, I + (q === 'g' ? 1 : 0)); X.J.poder = X.J.poderes.at(-1) || null;
  X.criarFenda(I); X.ROBO.novo(+j); X.eventos.length = 0; const M = X.M; M.monstros = M.monstros.filter(m => m.chefe); M.grupos = []; const A = q === 't' ? M.meio : M.toca; M.luis.x = A.x; M.luis.y = A.y + 120; const c = q === 't' ? X.chamaTenente() : X.chamaGuarda(); let fim = 0; const st = { dano: {}, mortes: [], onde: () => 'x', t: 0 };
  const t = corre({ ...st, onde: () => { return (c.acao && c.acao.nome) || c.ultimo || 'x'; } , dano: por, mortes: { push() { fim = 1; } } }, () => fim || c.morto || (q === 't' && X.J.tenentes[I]) || X.M.fim, 300);
  if (!fim && t < 300) g++; tt += t; vb += Math.max(0, c.vida / c.vidaMax);
}
console.log(X.FENDAS[I][q === 't' ? 'tenente' : 'guarda'].nome.padEnd(14), 'jeito', j, 'dif', dif, '| vence', Math.round(g / N * 100) + '%', '| dura', (tt / N) | 0, 's | vida que sobra ao chefe', (vb / N * 100) | 0, '% | dano por golpe', Object.entries(por).map(([a, b]) => a + ' ' + (b / N | 0)).join(', '));
