const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  for (const [n, w, h, toque, dpr] of [['peq', 360, 616, true, 2], ['deit', 844, 390, true, 2], ['painel', 720, 800, false, 1], ['pc', 1280, 720, false, 1]]) {
    const { p, erros, fim } = await abre({ w, h, toque, dpr }); const f = k => p.screenshot({ path: `/tmp/x_${n}_${k}.png` });
    await f('capa'); await p.evaluate(fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8')); await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
    const passa = s => p.evaluate(s => { for (let i = 0; i < s * 60; i++) avanca(1 / 60); pinta1(1 / 60); }, s);
    await p.click('#bComeca'); await passa(1); await f('h1'); await p.click('#bSegue'); await passa(2.5); await f('h2');
    await p.evaluate(() => { J.treino = true; J.nivel = 19000; J.fechadas = 2; J.espada = { ...FENDAS[2].espada }; J.usa = true; J.pocoes = 2; vaiVila(); entraFenda(2); }); await passa(1); await p.evaluate(() => { M.luis.y -= 330; M.luis.invul = 9; }); await passa(.8); await f('jogo');
    await p.evaluate(() => { J.nivel = 1234; const m = M.monstros[3]; m.nivel = 5000; enfrentar(m); }); await passa(1); await p.waitForTimeout(1400); await f('morte');
    await p.evaluate(() => { fecha(); renascer(null); comecaDuelo(M.monstros[2], 1234); }); await passa(.3); await f('duelo');
    await p.evaluate(() => { duelo = null; M.parado = null; vaiCela(); }); await passa(1); await f('cela'); await p.evaluate(() => { cartaFenda(2); }); await p.waitForTimeout(100); await f('carta');
    const larg = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, $('cartao').scrollHeight, $('cartao').clientHeight]); console.log(n, larg, erros); await fim();
  }
})();
