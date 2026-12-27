const abre = require('./nav.js');
(async () => { const { p, erros, fim } = await abre({ w: 1320, h: 760, toque: false, dpr: 1 });
  await p.evaluate(() => { document.body.innerHTML = '<div style="position:fixed;inset:0;background:#e9e2f5;display:grid;grid-template-columns:repeat(11,1fr);gap:4px;padding:6px;font:16px Grenze;color:#222;text-align:center" id=z></div>'; for (const k in FOTOS) { const d2 = document.createElement('div'); d2.append(foto(k, '', 130)); d2.firstChild.style.width = '104px'; d2.append(document.createElement('br'), k + ' / ' + FOTOS[k][0]); document.getElementById('z').append(d2); } });
  await p.screenshot({ path: '/tmp/fotos.png' }); console.log('erros', erros, await p.evaluate(() => Object.keys(FOTOS).filter(k => !NOME_PT[k]))); await fim(); })();
