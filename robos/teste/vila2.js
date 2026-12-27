const abre = require('./nav.js'), fs = require('fs'); const [, , F = '3', W = '390', H = '760'] = process.argv;
(async () => { const { p, erros, fim } = await abre({ w: +W, h: +H, dpr: 1.5 }); await p.evaluate(b => (0, eval)(b), fs.readFileSync(__dirname + '/base7.js', 'utf8'));
  await p.evaluate(f => { base7(f, { tropa: 6 }); vaiVila(); fatia(1); limpa(); }, +F); const sitios = { norte: [0, -390], oeste: [-870, 210], campo: [-560, 60], povo: [-170, -140], sul: [40, 490], leste: [870, -80], jardim: [190, -150], mercado: [540, 160] };
  for (const k in sitios) { await p.evaluate(([x, y]) => { vai(x, y, 1.2); }, sitios[k]); await p.screenshot({ path: `/tmp/v2_${k}.png` }); } console.log(erros.slice(0, 5)); await fim(); })();
