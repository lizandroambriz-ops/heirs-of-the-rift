// Joga a versão que vai ser publicada, só com o dedo, como uma pessoa
const abre = require('./nav.js');
(async () => {
  const { p, erros, fim } = await abre({ pub: true }); const c = await p.context().newCDPSession(p);
  const toca = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y, id: 1 })) });
  const anda = async (dx, dy, ms) => { await toca('touchStart', [[190, 560]]); await toca('touchMove', [[190 + dx * 46, 560 + dy * 46]]); await p.waitForTimeout(ms); await toca('touchEnd', []); };
  console.log('globais à vista:', await p.evaluate(() => ['J', 'M', 'F', 'forca'].filter(n => { try { return eval('typeof ' + n) !== 'undefined'; } catch (x) { return false; } })));
  await p.click('#bComeca'); for (let i = 0; i < 5; i++) { await p.waitForTimeout(250); await p.click('#bSegue'); } await p.waitForTimeout(500);
  console.log('nível inicial', await p.textContent('#hNivel')); await anda(0, -1, 1100); await p.waitForTimeout(900); console.log('depois da Gosma', await p.textContent('#hNivel'), '|', await p.textContent('#dica'));
  await anda(-1, -.25, 1100); await anda(-.55, -1, 1700); await p.waitForTimeout(300); await anda(-.6, -1, 900); await p.waitForTimeout(300); await anda(1, .1, 900); await p.waitForTimeout(400);
  console.log('cartão:', await p.evaluate(() => !document.getElementById('fundo').hidden && document.getElementById('cTitulo').textContent)); await p.screenshot({ path: '/tmp/z1.png' });
  if (await p.isVisible('#cartao .bt')) { await p.click('#cartao .bt'); await p.waitForTimeout(700); await anda(0, -1, 1500); await p.screenshot({ path: '/tmp/z2.png' }); console.log('na fenda', await p.textContent('#hObj'), await p.textContent('#hObjN')); await p.click('#bPausa'); await p.waitForTimeout(150); console.log('pausa', await p.textContent('#cTitulo')); }
  console.log('erros', erros); await fim();
})();
