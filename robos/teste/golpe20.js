// A espada fere mesmo? Em cada luta dos capítulos 5 a 20 (e na Fenda Sem Fim), põe o herói ao lado de um adversário, dá golpes com cada arma e vê se a vida dele desce.
// Nasceu de um erro a sério: nas lutas de equipas, até à versão 12, a espada passava pelos adversários sem os ferir.
// Uso: node golpe20.js
const { X, heroi, LUTAS } = require('./simula20.js'), faz = X.faz; let maus = 0;
const casos = { ...LUTAS, andar1: [[18, 16, 15, 14, 15], 7, 50, ['fim2'], `criarSemFim(); comecaPeleja({ lugar: SF.arena, deles: andarSF(1), max: 3, ate: 0, tentou, vence, perde })`], andar5: [[18, 16, 15, 14, 15], 7, 50, ['fim2'], `criarSemFim(); comecaChefeS({ ...chefeSF(5), tentou, vence, perde }, SF.arena)`] };
for (const [nome, [niveis, fech, graus, feitos, cod]] of Object.entries(casos)) {
  const r = []; for (const arma of ['espada', 'machado', 'pistola', 'arco', 'canhao']) {
    heroi(1, niveis, fech, graus, false, feitos); X.encheMala(); faz(`(tentou, vence, perde) => { ${cod}; }`)(0, () => {}, () => {});
    r.push(faz(`arma => { J.arma = arma; const L = M.luis; for (let k = 0; k < 60; k++) passo(1 / 60, { x: 0, y: 0 }); const m = M.monstros.find(q => !q.aliado && !q.esc && !q.morto); if (!m) return 'sem adversário'; M.monstros = M.monstros.filter(q => q === m || q.aliado); for (const q of M.monstros) if (q.aliado) { q.x = 9999; q.livreT = 99; q.golpes = []; q.cd = 99; } const v = m.vida; for (let t = 0; t < 5 && m.vida >= v && !m.morto; t += 1 / 60) { m.cd = 9; m.acao = null; m.alt = 0; m.some = 0; L.invul = 9; L.x = m.x - m.r - 14; L.y = m.y; L.dx = 1; L.dy = 0; if (!L.golpe && Math.round(t * 60) % 6 === 0) atacar(); passo(1 / 60, { x: 0.01, y: 0 }); if (M.peleja) for (const q of M.monstros) if (q.aliado) q.x = 9999; } return m.vida < v || m.morto ? 'fere' : 'NÃO FERE'; }`)(arma)); }
  const mal = r.some(x => x !== 'fere'); if (mal) maus++; console.log(`${mal ? 'MAU ' : 'ok  '} ${nome.padEnd(12)} ${r.join(' ')}`);
}
console.log('PROBLEMAS', maus); if (maus) process.exitCode = 1;
