const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre(); const f = n => p.screenshot({ path: `/tmp/w_${n}.png` });
  await f('capa');
  await p.evaluate(fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8'));
  await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
  const passa = s => p.evaluate(s => { for (let i = 0; i < s * 60; i++) avanca(1 / 60); pinta1(1 / 60); }, s);
  await p.evaluate(() => { J = novoLuis(); J.treino = true; J.nivel = 19000; J.fechadas = 3; J.espada = { ...FENDAS[2].espada }; J.usa = true; J.pocoes = 2; vaiVila(); }); await passa(1.4); await f('vila3');
  await p.evaluate(() => { entraFenda(3); }); await passa(1.2); await f('f4a');
  await p.evaluate(() => { const m = M.monstros.find(m => m.esp === 'espectro') || (M.monstros[6].esp = 'espectro', M.monstros[6]); M.luis.x = m.x + 130; M.luis.y = m.y + 60; cam.x = M.luis.x; cam.y = M.luis.y; M.luis.invul = 9; }); await passa(.4); await f('f4b');
  await p.evaluate(() => { const b = M.brechas[0]; M.luis.x = b.x + 90; M.luis.y = b.y + 60; M.luis.invul = 9; }); await passa(.9); await f('f4c');
  await p.evaluate(() => { M.luis.x = M.guarda.x + 10; M.luis.y = M.guarda.y + 150; M.luis.invul = 9; }); await passa(.9); await f('f4d');
  await p.evaluate(() => { M.brechas.forEach(b => (b.fechada = true)); M.luis.y = M.guarda.y + 190; M.luis.invul = 0; J.nivel = 50000; M.monstros = [M.guarda]; }); await passa(1.75); await f('f4e');
  await p.evaluate(() => { J.fechadas = 1; J.nivel = 200; J.espada = { ...FENDAS[0].espada }; entraFenda(1); const b = M.itens.find(i => i.tipo === 'bau'); M.luis.x = b.x - 60; M.luis.y = b.y + 130; M.luis.invul = 9; }); await passa(.8); await f('bau');
  await p.evaluate(() => { bebePocao(); J.pocoes = 1; bebePocao(); M.luis.invul = .5; manche.id = 1; manche.x = 120; manche.y = 620; manche.dx = .7; manche.dy = -.6; }); await passa(.3); await f('pocao');
  await p.evaluate(() => { manche.id = null; cartaPausa(); }); await p.waitForTimeout(100); await f('pausa');
  console.log('erros', erros); await fim();
})();
