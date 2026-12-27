const abre = require('./nav.js');
(async () => {
  const { p, erros, fim } = await abre(); const f = n => p.screenshot({ path: `/tmp/v_${n}.png` });
  await f('capa'); await p.click('#bAjuda'); await p.waitForTimeout(200); await f('ajuda'); await p.click('#cartao .bt');
  await p.click('#bComeca'); await p.waitForTimeout(500); await f('h1'); await p.click('#bSegue'); await p.waitForTimeout(2200); await f('h2');
  await p.click('#bSalta'); await p.waitForTimeout(900); await f('vila');
  await p.evaluate(() => { M.luis.y = 150; }); await p.waitForTimeout(500); await f('gosma');
  await p.evaluate(() => { M.luis.y = 116; }); await p.waitForTimeout(620); await f('gosma2'); await p.waitForTimeout(900);
  await p.evaluate(() => { M.luis.x = -240; M.luis.y = -190; }); await p.waitForTimeout(700); await f('portal');
  await p.evaluate(() => { M.luis.x = -262; M.luis.y = -240; }); await p.waitForTimeout(500); await f('carta'); 
  await p.click('#cartao .bt'); await p.waitForTimeout(1300); await f('f1');
  console.log('erros:', erros); await fim();
})();
