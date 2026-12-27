const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre(); const f = n => p.screenshot({ path: `/tmp/a_${n}.png` });
  await p.click('#bComeca'); await p.waitForTimeout(250); await f('dif'); await p.click('#cartao .bt:nth-child(2)'); await p.waitForTimeout(300);
  for (let i = 0; i < 5; i++) { await p.waitForTimeout(i === 1 ? 2300 : 700); await f('h' + i); await p.click('#bSegue'); }
  await p.waitForTimeout(900); await f('fala1'); for (let i = 0; i < 14 && await p.isVisible('#dialogo'); i++) { await p.click('#dialogo'); await p.waitForTimeout(90); } await p.waitForTimeout(500); await f('vila');
  await p.evaluate(() => { M.luis.y = -30; M.luis.x = 40; }); await p.waitForTimeout(900); await f('treino'); await p.evaluate(() => { M.luis.x = 0; M.luis.y = -62; }); await p.waitForTimeout(200); await p.dispatchEvent('#bAtaca', 'pointerdown'); await p.waitForTimeout(130); await f('golpe'); await p.waitForTimeout(3000); await p.dispatchEvent('#bAtaca', 'pointerup'); await p.waitForTimeout(1200); await f('fim');
  console.log('erros', erros, await p.evaluate(() => [estado, J.nivel, J.feitos, M && M.parado, !!conversa])); await fim();
})();
