const fs = require('fs'), path = require('path'); const a = {};
new Function('g_', fs.readFileSync(path.join(__dirname, '../src/1-mundo.js'), 'utf8') + ';Object.assign(g_,{criarFenda,passo,forca,eventos,dist,get M(){return M}, get J(){return J}})')(a);
a.J.nivel = 300; a.J.treino = true; const M = a.criarFenda(1); const s = M.monstros.find(m => m.sentinela); console.log('casa', s.casa, 'bau', M.itens.find(i => i.tipo === 'bau'), 'nivel', s.nivel, 'r', s.r, 'visao', s.visao);
console.log('obst perto', M.obst.filter(o => Math.abs(o.x - 450) < 130 && o.y > -140 && o.y < 330).map(o => [o.x | 0, o.y | 0, o.r | 0, o.tipo]));
M.luis.x = 474; M.luis.y = 246; M.luis.invul = 0; s.x = 454; s.y = 120; M.monstros = [M.guarda, s];
for (let i = 0; i < 60 * 14; i++) { M.luis.x = 474; M.luis.y = 246; M.luis.vx = M.luis.vy = 0; M.relogio = M.cria = 99; a.passo(1 / 60, { x: 0, y: 0 }); a.eventos.length = 0; if (M.parado) { console.log('contacto', i); M.parado = null; break; } if (i % 40 === 0) console.log(i, s.x | 0, s.y | 0, 'd', a.dist(s, M.luis) | 0, 'casa', a.dist(s, s.casa) | 0, s.humor, 'volta', s.volta, 'cans', s.cansado.toFixed(1), s.acao && s.acao.tipo); }
