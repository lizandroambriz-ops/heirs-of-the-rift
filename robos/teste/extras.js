const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre(); const c = await p.context().newCDPSession(p);
  const toca = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  // 1. toque: andar com um dedo e carregar na espada com outro
  await p.click('#bComeca'); await p.waitForTimeout(200); await p.click('#bSalta'); await p.waitForTimeout(500);
  const pos = () => p.evaluate(() => [M.luis.x | 0, M.luis.y | 0]); const a = await pos();
  await toca('touchStart', [[120, 560, 1]]); await toca('touchMove', [[165, 560, 1]]); await p.waitForTimeout(700); const b = await pos();
  await p.evaluate(() => { J.espada = { ...FENDAS[0].espada }; J.usa = true; }); await p.waitForTimeout(120);
  const r = await p.evaluate(() => { const q = $('bEspada').getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; });
  await toca('touchStart', [[165, 560, 1], [r[0], r[1], 2]]); await p.waitForTimeout(80); await toca('touchEnd', [[165, 560, 1]]); await p.waitForTimeout(300); const d = await pos(); const usa = await p.evaluate(() => J.usa);
  await toca('touchEnd', []); await p.waitForTimeout(500); const f1 = await pos(); await p.waitForTimeout(300); const f2 = await pos();
  console.log('TOQUE andou', a, '->', b, 'com 2.º dedo ->', d, '| espada ficou', usa, '| parou', f1[0] === f2[0]);
  // 2. guardar e continuar
  await p.evaluate(() => { J.espada = null; J.treino = true; J.nivel = 777; J.fechadas = 1; guarda(); }); await p.reload(); await p.waitForTimeout(500);
  console.log('GUARDAR botão:', await p.textContent('#bComeca')); await p.click('#bComeca'); await p.waitForTimeout(400); console.log('  nível', await p.evaluate(() => [J.nivel, J.fechadas, M.i, estado]));
  // 3. velocidade com o processador 5x mais lento (telemóvel modesto)
  await p.evaluate(fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8')); await c.send('Emulation.setCPUThrottlingRate', { rate: 5 });
  for (const i of [0, 1, 2, 3]) {
    const m = await p.evaluate(async i => { J.nivel = [16, 200, 2000, 19000][i]; J.fechadas = i; J.pocoes = 1; entraFenda(i); window.robo = true; const ts = [], js = []; const o1 = avanca, o2 = pinta1; let ini = 0; avanca = x => { ini = performance.now(); o1(x); }; pinta1 = x => { o2(x); js.push(performance.now() - ini); }; let u = performance.now(); await new Promise(ok => { const f = n => { const z = performance.now(); ts.push(z - u); u = z; ts.length < 240 && $('fundo').hidden && estado === 'jogo' ? requestAnimationFrame(f) : ok(); }; requestAnimationFrame(f); }); avanca = o1; pinta1 = o2; js.sort((a, b) => a - b); ts.sort((a, b) => a - b); fecha(); return { quadros: js.length, js50: +js[js.length >> 1].toFixed(1), js95: +js[Math.floor(js.length * .95)].toFixed(1), intervalo50: +ts[ts.length >> 1].toFixed(1) }; }, i);
    console.log('VELOCIDADE', i, m);
  }
  console.log('erros', erros); await fim();
})();
