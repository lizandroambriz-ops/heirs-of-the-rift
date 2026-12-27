const { chromium, CHROME } = require('./navegador.js');
const fs = require('fs'), path = require('path');
const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
const letra = (f, n, w) => `@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, 'letras/node_modules', f)).toString('base64')}) format('woff2')}`;
const css = [500, 700, 800].map(w => letra(`@fontsource/grenze/files/grenze-latin-${w}-normal.woff2`, 'Grenze', w)).join('') + letra('@fontsource-variable/grenze-gotisch/files/grenze-gotisch-latin-wght-normal.woff2', 'Grenze Gotisch', '100 900');
module.exports = { css, src };
if (require.main === module) (async () => {
  const nav = await chromium.launch({ executablePath: CHROME });
  const p = await nav.newPage({ viewport: { width: 1600, height: 1500 } });
  p.on('pageerror', e => console.log('ERRO', e.message, e.stack));
  await p.setContent(`<style>${css} body{margin:0;background:#888;font-family:Grenze}</style><body><canvas id=c width=1600 height=1500></canvas><i style="font:800 20px 'Grenze Gotisch'">a</i><b style="font:800 20px Grenze">b</b><script>let ESC=1.4, DPR=1, W=390, H=720;</script><script>${src('1-mundo.js')}</script><script>${src('2-personagens.js')}</script><script>${src('3-cenario.js')}</script><script>${src('4-cenas.js')}</script>`);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => {
    const final = document.getElementById('c').getContext('2d');
    const faz = (fn, x, y, w, h) => { W = w; H = h; const c = document.createElement('canvas'); c.width = w; c.height = h; g = c.getContext('2d'); fn(); final.drawImage(c, x, y); };
    faz(() => capa(2), 0, 0, 390, 740);
    HISTORIA.slice(0, 3).forEach((h, i) => faz(() => h.faz(3, 2.6), 400 + i * 400, 0, 390, 740));
    HISTORIA.slice(3).forEach((h, i) => faz(() => h.faz(3, 2.6), i * 400, 750, 390, 740));
    faz(() => cela(2, 198420), 800, 750, 390, 740);
    faz(() => capa(2), 1200, 750, 400, 300);
    faz(() => cela(2, 198420), 1200, 1060, 400, 300);
  });
  await p.screenshot({ path: '/tmp/cenas.png' });
  await nav.close();
})();
