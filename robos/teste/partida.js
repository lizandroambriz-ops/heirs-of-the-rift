// Joga a página verdadeira do princípio ao fim, a carregar nos botões
const abre = require('./nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre(); const f = n => p.screenshot({ path: `/tmp/p_${n}.png` });
  await p.evaluate(fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8'));
  await p.evaluate(() => { window.robo = true; window.requestAnimationFrame = () => 0; });
  const passa = (s, cond) => p.evaluate(([s, c]) => { const fn = c && new Function('return (' + c + ')'); let i = 0; for (; i < s * 60; i++) { avanca(1 / 60); if (estado === 'duelo') pinta1(1 / 60); if (fn && fn()) break; } pinta1(1 / 60); return i / 60; }, [s, cond]);
  await p.click('#bComeca'); for (let i = 0; i < 5; i++) { await passa(1.5); if (i > 1) await f('hist' + i); await p.click('#bSegue'); }
  let fotos = 0, mortes = 0, duelos = 0, querDuelo = new Set();
  const log = [];
  for (let volta = 0; volta < 900; volta++) {
    const s = await p.evaluate(() => ({ estado, i: M && M.i, parado: M && M.parado, cartao: !$('fundo').hidden && $('cTitulo').textContent, n: J.nivel, f: J.fechadas, br: M && M.i >= 0 ? escudo() : -1, t: M && M.tempo, esp: M && M.monstros.some(m => m.esp === 'espelho') }));
    if (erros.length) break;
    if (s.estado === 'duelo') { duelos++; await passa(1); await f('duelo' + duelos + 'a'); await p.evaluate(() => tocaDuelo()); await passa(4, "duelo && duelo.fase==='agora'"); await f('duelo' + duelos + 'b'); await passa(.25); await p.evaluate(() => tocaDuelo()); await passa(.12); await f('duelo' + duelos + 'c'); await passa(3.5, "estado!=='duelo'"); continue; }
    if (s.estado === 'cela') { await passa(1); await f('cela'); for (let k = 0; k < 3; k++) { await passa(.6); await p.click('#bSegue'); } await passa(.3); await f('fim'); log.push(await p.evaluate(() => $('cartao').innerText)); await p.click('#cartao .bt'); await passa(1.2); await f('vilafinal'); break; }
    if (s.cartao) {
      if (s.cartao === 'Perdeste!') { mortes++; if (mortes < 3) await f('morte' + mortes); await p.click('#cartao .baus button'); await passa(.1); if (mortes < 3) await f('bau' + mortes); await p.click('#cartao .botoes .bt'); await passa(.4); }
      else { log.push([s.cartao, s.n, 'mortes', mortes].join(' ')); await f('carta_' + s.cartao.replace(/\W+/g, '')); await p.click('#cartao .bt'); await passa(.7); if (/fechada/.test(s.cartao)) { await passa(.8); await f('vila' + s.f); } }
      continue;
    }
    if (s.i >= 1 && s.esp && !querDuelo.has(s.i) && s.br < 3) { querDuelo.add(s.i); await p.evaluate(() => { window.querDuelo = true; }); await passa(25, "estado==='duelo'||!$('fundo').hidden"); await p.evaluate(() => { window.querDuelo = false; }); continue; }
    const antes = await p.evaluate(() => !!choque && choque.grande);
    await passa(3, "estado!=='jogo'||!$('fundo').hidden||(choque&&choque.grande&&choque.t>1.05&&!window.jaVS)"); 
    if (await p.evaluate(() => !!(choque && choque.grande && choque.t > 1.05))) { await f('vs' + s.i); await p.evaluate(() => { window.jaVS = true; }); await passa(.45); await f('vsb' + s.i); await passa(2); await f('boom' + s.i); await p.evaluate(() => { window.jaVS = false; }); }
    if (s.i >= 0 && volta % 3 === 0 && fotos < 40) await f('j' + s.i + '_' + (fotos++));
  }
  console.log(log.join('\n')); console.log('mortes', mortes, 'duelos', duelos, 'erros', erros, await p.evaluate(() => ({ estado, i: M.i, n: J.nivel, t: J.tempo | 0, parado: M.parado })));
  await fim();
})();
