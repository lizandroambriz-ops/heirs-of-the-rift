// O robô joga a história inteira na página verdadeira. Uso: node partida2.js [jeito] [dif] [prefixo] [fotos 0/1]
const abre = require('./nav.js'), fs = require('fs'), path = require('path'); const [, , JE = '.75', DI = '1', PRE = 'q', FO = '1'] = process.argv;
(async () => {
  const { p, erros, fim } = await abre(); let nf = 0; const vistas = {}; const foto = async (n, max = 1) => { if (FO !== '1') return; vistas[n] = (vistas[n] || 0) + 1; if (vistas[n] <= max) { nf++; await p.screenshot({ path: `/tmp/${PRE}_${n}${max > 1 ? '_' + vistas[n] : ''}.png` }); } };
  await p.evaluate(fs.readFileSync(path.join(__dirname, 'robo.js'), 'utf8')); await p.evaluate(j => { window.requestAnimationFrame = () => 0; ROBO.novo(j); comando = () => (window.parado2 ? { x: 0, y: 0 } : ROBO.joga(1 / 60)); }, +JE);
  const passa = (s, c) => p.evaluate(([s, c]) => { const f = c && new Function('return (' + c + ')'); let i = 0; for (; i < s * 60; i++) { avanca(1 / 60); if (estado === 'duelo' && i % 4 === 0) pinta1(4 / 60); if (f && f()) break; } pinta1(1 / 60); return i / 60; }, [s, c]);
  let quase = 0; const log = [], t0 = Date.now(); let mortes = 0, duelos = 0, arena = 0, ultimo = '', ig = 0;
  await p.click('#bComeca');
  for (let v = 0; v < 6000 && Date.now() - t0 < +(process.env.MAX || 520) * 1000; v++) {
    if (erros.length) break;
    const s = await p.evaluate(() => ({ estado, conv: conversa && (conversa.linhas[Math.max(0, conversa.k)][0] || 'narrador'), fundo: conversa && conversa.fundo, cartao: !$('fundo').hidden && $('cTitulo').textContent, conta: !$('fundo').hidden && !!document.querySelector('.contaG'), i: M && M.i, parado: M && M.parado, desafio: M && M.desafio && M.desafio.tipo, chefe: M && M.chefe && M.chefe.esp + (M.chefe.k || 0), esc: M && M.chefe && !!M.chefe.esc, raide: M && !!M.raide, ctx: M && M.contexto && M.contexto.t, n: J.nivel, f: J.fechadas, moedas: J.moedas, ap: !!apresenta, fimM: M && M.fim, noite: J.feitos.noite, arena: J.arena, treino: J.feitos.treino, t: J.tempo | 0 }));
    const ch = [s.estado, s.i, s.desafio, s.chefe, s.parado, s.cartao].join('|'); ig = ch === ultimo ? ig + 1 : 0; if (process.env.LOG && ch !== ultimo) console.log(v, s.t + 's', ch, s.conv || '', s.ctx || '', s.n); ultimo = ch; if (ig > 160) { log.push('PRESO em ' + ch); await foto('preso'); break; }
    if (s.conv) { await passa(.7); await foto('fala_' + s.conv + (s.fundo ? '_' + s.fundo : '')); await p.evaluate(() => { conversa.n = 999; proximaFala(); }); continue; }
    if (s.cartao) {
      await foto('carta_' + s.cartao.replace(/[^a-zA-Z]+/g, '').slice(0, 18));
      if (s.conta) { await p.evaluate(() => { const tx = document.querySelector('.contaG').textContent.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'), bs = [...document.querySelectorAll('.opcoes button')], ok = v => { const e2 = tx.includes('? =') ? tx.replace('?', v).split('=') : [tx.split('=')[0], v]; return Math.abs(eval(e2[0]) - eval(e2[1])) < 1e-6; }; bs.find(b => ok(+b.dataset.v)).click(); }); await p.waitForTimeout(720); continue; }
      if (s.cartao === 'Caíste!') { mortes++; await p.click('#cartao .baus button'); await foto('baus'); await p.click('#cartao .botoes .bt'); await passa(.3); continue; }
      if (s.cartao === 'Escolhe a dificuldade') { await p.click(`#cartao .bt:nth-child(${+DI + 1})`); continue; }
      if (/^Fim/.test(s.cartao)) { log.push(await p.evaluate(() => $('cartao').innerText.replace(/\n+/g, ' | '))); await p.click('#cartao .bt'); await passa(1.5); await foto('vilafinal'); break; }
      if (s.cartao === 'Quase!' && (quase = (typeof quase === 'number' ? quase : 0) + 1) % 4 === 0) { arena = 99; await p.click('#cartao .bt:nth-child(2)'); await passa(.2); continue; }
      log.push(`${s.t}s ${s.cartao} | nível ${s.n} | moedas ${s.moedas} | mortes ${mortes}`); await p.click('#cartao .bt:not([disabled])'); await p.waitForTimeout(30); await passa(.2); continue;
    }
    if (s.estado === 'historia' || s.estado === 'epilogo') { await passa(2.4); await foto(s.estado, 5); await p.click('#bSegue'); continue; }
    if (s.estado === 'duelo') { duelos++; await passa(1); await p.evaluate(() => tocaDuelo()); await passa(4, "duelo&&duelo.fase==='agora'"); await passa(.22); await p.evaluate(() => tocaDuelo()); await passa(.15); await foto('duelo'); await passa(3.6, "estado!=='duelo'"); continue; }
    if (s.ap) { await passa(.8); await foto('vs_' + s.chefe); await passa(1.3); continue; }
    if (s.i === -1 && !s.raide && !s.chefe && s.treino) {        // na vila: gasta moedas, luta na arena, segue caminho
      await foto('vila' + s.f); const fez = await p.evaluate(() => { for (const k of ['casa', 'forja', 'muralha', 'botica']) { if (k === 'botica' && !J.ines) continue; const c = OBRAS[k].custo[J.obras[k]]; if (c !== undefined && J.moedas >= c && !(J.obras[k] > Math.min(...Object.values(J.obras)) + 1)) { M.luis.x = LUGARES[k].x; M.luis.y = LUGARES[k].y + 44; return k; } } return null; });
      if (fez) { await p.evaluate(() => { window.parado2 = true; }); await passa(.4); await foto('obra_' + fez); await p.evaluate(() => { contexto(); interage(); }); await foto('cartaobra'); await p.click('#cartao .bt'); await passa(.5); await foto('feito_' + fez); await p.evaluate(() => { window.parado2 = false; }); continue; }
      if (s.f >= 1 && arena < s.f * 2 && s.arena < 6) { arena++; await p.evaluate(() => { M.luis.x = LUGARES.arena.x; M.luis.y = LUGARES.arena.y + 20; window.parado2 = true; }); await passa(.3); await p.evaluate(() => { contexto(); interage(); window.parado2 = false; }); await foto('arena'); await p.click('#cartao .bt'); continue; }
      if (s.f === 2 && !s.noite) { await p.evaluate(() => { const q = M.gente.find(g => g.quem === 'ines'); M.luis.x = q.x + 30; M.luis.y = q.y + 26; window.parado2 = true; }); await passa(.2); await p.evaluate(() => { conversaCom('ines'); window.parado2 = false; }); continue; }
      await p.evaluate(() => { const q = M.portais[J.fechadas]; if (q) { M.luis.x = q.x; M.luis.y = q.y + 50; } }); await p.evaluate(() => { const L = M.luis; L.y -= 20; window.parado2 = true; }); await passa(.3); await p.evaluate(() => { window.parado2 = false; }); continue;
    }
    if (s.ctx && !s.parado) { const quer = await p.evaluate(() => ROBO.estado && ROBO.estado.abre); if (quer || s.ctx === 'princesa') { await foto('ctx_' + s.ctx); await p.evaluate(() => interage()); await p.waitForTimeout(20); continue; } }
    if (s.i === 3 && s.fimM && !s.parado) { await p.evaluate(() => { M.luis.x = M.princesa.x; M.luis.y = M.princesa.y + 50; }); await passa(.2); await foto('princesa'); await p.evaluate(() => interage()); continue; }
    if (s.desafio) await foto(`d${s.i}_${s.desafio}`, 2); else if (s.raide) await foto('raide' + s.f, 3); else if (s.chefe) await foto('chefe_' + s.chefe + (s.esc ? '_esc' : ''), 3); else if (s.i >= 0) await foto('mapa' + s.i, 5);
    await passa(s.chefe || s.desafio || s.raide ? 2.2 : 2.5, "conversa||apresenta||estado!=='jogo'||!$('fundo').hidden||(M.contexto&&ROBO.estado.abre)");
  }
  console.log(log.join('\n')); console.log('mortes', mortes, 'duelos', duelos, 'fotos', nf, 'erros', erros, await p.evaluate(() => JSON.stringify({ estado, i: M && M.i, n: J.nivel, t: J.tempo | 0, f: J.fechadas, obras: J.obras, arena: J.arena, contas: J.contas, parado: M && M.parado })), Math.round((Date.now() - t0) / 1000) + 's reais'); await fim();
})();
