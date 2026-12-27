const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre({ w: 390, h: 700 }); let n = 0; const f = () => p.screenshot({ path: `/tmp/t_${n++}.png` });
  await p.evaluate(fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8')); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  const passa = s => p.evaluate(s => { for (let i = 0; i < Math.round(s * 60); i++) avanca(1 / 60); pinta1(1 / 60); }, s);
  await p.evaluate(() => { J.treino = true; J.nivel = 46; J.dicas = { foge: 1, comeu: 1, golpe: 1, brecha: 1 }; entraFenda(0); $('dica').textContent = ''; dicaT = .01; M.monstros = [M.guarda]; const L = M.luis; L.x = 0; L.y = 500; cam.x = 0; cam.y = 480; L.invul = 0; const m = criarMonstro(38, 52, 505, { esp: 'javali' }); m.cansado = 9; criarMonstro(64, 150, 380, { esp: 'cogumelo' }).cansado = 9; });
  await passa(.35); await f(); for (const s of [.12, .12, .1, .14, .16, .2]) { await passa(s); await f(); }
  await passa(1.4); await p.evaluate(() => { const L = M.luis, m = M.monstros.find(m => m.esp === 'cogumelo'); m.nivel = 220; m.x = L.x + 34; m.y = L.y; }); for (const s of [.2, .24, .16, .3]) { await passa(s); await f(); }
  await p.evaluate(() => { fecha(); renascer(null); const b = M.brechas[0]; J.nivel = 60; M.luis.x = b.x + 60; M.luis.y = b.y; cam.x = b.x + 40; cam.y = b.y; }); await p.waitForTimeout(1200); await p.evaluate(() => { fecha(); M.parado = null; const b = M.brechas[0]; M.luis.x = b.x + 34; M.luis.y = b.y; M.luis.invul = 0; }); for (const s of [.04, .2, .3, .6]) { await passa(s); await f(); }
  console.log(erros, n); await fim();
})();
