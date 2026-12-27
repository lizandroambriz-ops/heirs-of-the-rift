// Confusão na segunda parte: comandos à sorte em todos os sítios novos. Uso: node confusao6.js [segundos]
const abre = require('./nav.js'), fs = require('fs'), path = require('path'); const SEG = +(process.argv[2] || 60);
(async () => {
  const { p, erros, fim } = await abre({ w: 390, h: 760, dpr: 1 }); const v6 = fs.readFileSync(path.join(__dirname, 'v6.js'), 'utf8'); const base = v6.slice(v6.indexOf('window.base6 ='), v6.indexOf('arrumaHorta(); };') + 17);
  await p.evaluate(b => { window.requestAnimationFrame = () => 0; (0, eval)(b); window.limpa = () => { fecha(); conversa = null; apresenta = null; enigma = null; $('enigma').hidden = true; $('dialogo').hidden = true; if (M) M.parado = null; }; }, base);
  const r = await p.evaluate(seg => {
    const st = { passos: 0, sitios: {}, vitorias: 0, mortes: 0, fases: {}, nove: 0, cercos: 0, bestas: 0, desafios: {}, eventos: {} }, t0 = performance.now(), A = l => l[Math.floor(Math.random() * l.length)], parte2 = () => ({ cela: 'livres', sangue: A(['meio', 'inteiro']), nomesD: ['Neve', 'Noite', 'Lume'], elemental: A(['raio', 'terra', 'infinito', null]), corD: A(['fogo', 'agua', 'raio', 'terra', 'luz']) });
    const mau = v => typeof v === 'number' && !Number.isFinite(v);
    while (performance.now() - t0 < seg * 1000) {
      const s = A(['cela', 'mar', 'temp', 'coracao', 'cerco', 'vila8']); st.sitios[s] = (st.sitios[s] || 0) + 1; base6(s === 'cela' ? 5 : s === 'mar' ? 5 : s === 'temp' ? 6 : s === 'vila8' ? 8 : 7, s === 'cela' ? { sangue: null } : parte2()); J.armas = Object.keys(ARMAS); for (const q of Object.keys(PODERES)) for (let k = 0; k < 3; k++) recebePoder(q); J.equip = baralha(Object.keys(PODERES)).slice(0, 3); J.pocE = { forca: 2, pressa: 1, pedra: 1, energia: 1, dragao: 2 }; J.pocSel = 'dragao'; J.mala = 3; J.amigo = A(['cacador', 'marinheira', 'gigante', 'princesa', null]); J.feitos.regresso7 = 1; if (s === 'vila8') { J.feitos.cerco = J.feitos.fim2 = 1; }
      vaiVila(); limpa(); if (s === 'cela') { J.cela = null; entraCela(); limpa(); comecaNove(); } else if (s === 'mar') { entraFenda(5); limpa(); } else if (s === 'temp') { entraFenda(6); limpa(); } else if (s === 'coracao') { J.nivel = 1e12; entraFenda(7); limpa(); M.luis.y = 60; chamaGuarda(); } else if (s === 'cerco') { J.nivel = 2e9; comecaCerco(); }
      if ((s === 'mar' || s === 'temp') && Math.random() < 0.7) { if (Math.random() < 0.55) { const b = A(M.brechas); M.luis.x = b.x; M.luis.y = b.y + 60; comecaDesafio(b); st.desafios[b.tipo] = (st.desafios[b.tipo] || 0) + 1; } else if (Math.random() < 0.5) { M.luis.x = 0; M.luis.y = 90; chamaTenente(); } else { M.luis.x = 0; M.luis.y = M.toca.y + 120; chamaGuarda(); } }
      let cx = 0, cy = 0; const dura = 60 * (12 + Math.random() * 26);
      for (let i = 0; i < dura; i++) {
        if (i % 14 === 0) { const a = Math.random() * 7; cx = Math.cos(a); cy = Math.sin(a); const al = inimigos()[0]; if (al && Math.random() < 0.6) { const d = dist(al, M.luis) || 1; cx = (al.x - M.luis.x) / d; cy = (al.y - M.luis.y) / d; } }
        passo(1 / 60, { x: cx, y: cy, ataca: Math.random() < 0.7 }); st.passos++; if (Math.random() < 0.02) usaPoder(Math.floor(Math.random() * 3)); if (Math.random() < 0.02) esquivar({ x: cy, y: cx }); if (Math.random() < 0.004) usaArma(A(J.armas)); if (Math.random() < 0.004) J.equip = baralha(Object.keys(PODERES)).slice(0, 3); if (Math.random() < 0.006) bebeEspecial(); if (Math.random() < 0.004) bebePocao();
        if (M.chefe && Math.random() < 0.02) { M.chefe.vida -= M.chefe.vidaMax * 0.03; if (M.chefe.vida <= 0) M.chefe.vida = 1; } if (M.chefe && M.chefe.esc && Math.random() < 0.03) { const o = M.objs.find(q => q.doChefe && q.valor === M.chefe.esc.q.certa); if (o) o.bate(o); } if (Math.random() < 0.012) { const m = A(inimigos()); if (m && !m.chefe && !m.cerco) fereBicho(m, 400, { dx: 1, dy: 0 }); }
        for (const e2 of eventos) { st.eventos[e2.t] = (st.eventos[e2.t] || 0) + 1; if (e2.t === 'vitoria') st.vitorias++; if (e2.t === 'derrota') st.mortes++; } const der = eventos.some(e2 => e2.t === 'derrota'), nov = eventos.some(e2 => e2.t === 'nove'), cer = eventos.some(e2 => e2.t === 'cercoFim'); trata(); if (nov) st.nove++; if (cer) st.cercos++; if (M.chefe && M.chefe.esp === 'besta') st.fases[M.chefe.fase] = (st.fases[M.chefe.fase] || 0) + 1;
        if (der) { limpa(); renascer(sorte()[0]); limpa(); if (s === 'coracao') { M.luis.y = 60; chamaGuarda(); } if (s === 'cela' && M.cela.fase === 'espera') comecaNove(); } if (M.parado || conversa || !$('fundo').hidden) limpa(); if (estado !== 'jogo') { estado = 'jogo'; mostra('hud'); }
        if (M.fim && s === 'coracao') { st.bestas++; break; } if (nov || cer) break;
        if (i % 9 === 0) { avanca(1 / 60); pinta1(1 / 60); if (!M || estado !== 'jogo') break; limpa(); }
        const L = M.luis; for (const [n, v] of [['x', L.x], ['y', L.y], ['vida', L.vida], ['nivel', J.nivel], ['moedas', J.moedas], ['camx', cam.x]]) if (mau(v)) throw new Error('número estragado: ' + n + ' em ' + s); for (const m of M.monstros) if (mau(m.x) || mau(m.y) || mau(m.vida) || mau(m.nivel)) throw new Error('monstro estragado ' + m.esp + ' em ' + s + ' ' + JSON.stringify([m.x, m.y, m.vida, m.nivel]));
      }
    }
    return JSON.stringify(st);
  }, SEG).catch(e => 'FALHOU ' + e.message + '\n' + (e.stack || '').split('\n').slice(0, 5).join('\n'));
  console.log(r.replace(/"eventos":.*/, m => { try { const o = JSON.parse('{' + m); return Object.keys(o.eventos).filter(k => !/^\d/.test(k)).join(' '); } catch (x) { return m; } }), 'erros', erros.slice(0, 4)); await fim();
})();
