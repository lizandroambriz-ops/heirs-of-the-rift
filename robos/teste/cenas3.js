// Folhas com todas as cenas da história, ao alto e ao baixo
const { chromium, CHROME } = require('./navegador.js'); const { css, src } = require('./cenas.js');
(async () => {
  const nav = await chromium.launch({ executablePath: CHROME }), p = await nav.newPage({ viewport: { width: 1600, height: 1500 } }); p.on('pageerror', e => console.log('ERRO', e.message, (e.stack || '').split('\n')[1]));
  await p.setContent(`<style>${css} body{margin:0;background:#888;font-family:Grenze}</style><body><canvas id=c width=1600 height=1500></canvas><i style="font:800 20px 'Grenze Gotisch'">a</i><b style="font:800 20px Grenze">b</b><script>let ESC=1.4, DPR=1, W=390, H=720; const patamar = n => 3;</script>` + ['1-regras.js', '2-mundo.js', '3-personagens.js', '3b-novos.js', '4-cenario.js', '5-cenas.js'].map(f => `<script>${src(f)}</script>`).join(''));
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => {
    const ctx = document.getElementById('c').getContext('2d'); window.folha = (l, w, h, col) => { ctx.clearRect(0, 0, 1600, 1500); l.forEach((fn, i) => { W = w; H = h; const c = document.createElement('canvas'); c.width = w; c.height = h; g = c.getContext('2d'); fn(); ctx.drawImage(c, (i % col) * (w + 10), Math.floor(i / col) * (h + 10)); }); };
    J.dragao = 'Faísca'; J.espada = { nome: 'x' }; J.nivel = 4800000;
  });
  await p.evaluate(() => folha([() => capa(2), ...HISTORIA.map(h => () => h.faz(3, 2.6)), () => FUNDOS.salva(1), () => FUNDOS.coleira(1)], 390, 740, 4)); await p.screenshot({ path: '/tmp/cenas1.png' });
  await p.evaluate(() => folha([() => FUNDOS.pais(1), ...EPILOGO.map(h => () => h.faz(3, 2.6)), () => FUNDOS.poco(1), () => FUNDOS.rapto(1)], 390, 740, 4)); await p.screenshot({ path: '/tmp/cenas2.png' });
  await p.evaluate(() => folha([() => capa(2), () => HISTORIA[3].faz(3, 3), () => HISTORIA[4].faz(3, 3), () => FUNDOS.salva(1), () => FUNDOS.coleira(1), () => FUNDOS.pais(1), ...EPILOGO.slice(0, 3).map(h => () => h.faz(3, 3))], 844, 390, 1)); await p.setViewportSize({ width: 1600, height: 1500 }); await p.evaluate(() => folha([() => capa(2), () => HISTORIA[3].faz(3, 3), () => HISTORIA[4].faz(3, 3), () => FUNDOS.salva(1), () => FUNDOS.pais(1), () => EPILOGO[2].faz(3, 3)], 790, 380, 2)); await p.screenshot({ path: '/tmp/cenas3.png' });
  await nav.close();
})();
