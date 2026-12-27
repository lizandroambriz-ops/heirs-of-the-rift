// O robô nos sítios dos capítulos 5 a 20: o Coliseu, as ruínas e os outros. Dá um passo de cada vez.
// Usa-se com o relógio nas mãos do teste: passa(segundos, condição), e com window.vaiPara no comando().
module.exports = ({ p, passa, foto, log }) => {
  const vai = async (x, y, r) => { await p.evaluate(q => { window.vaiPara = q; }, { x, y, r: r || 9 }); return passa(7, "!window.vaiPara||conversa||!$('fundo').hidden||enigma||estado!=='jogo'"); };
  const carrega = () => p.evaluate(() => { if (!M || M.parado) return ''; contexto(); const c = M.contexto; if (c) interage(); return c ? c.txt : ''; });
  const poe = (x, y) => p.evaluate(([x, y]) => { Object.assign(M.luis, { x, y, vx: 0, vy: 0 }); empurra(M.luis, 14); }, [x, y]);
  const S = {
    async coliseu() { await poe(118 - 40, 262 + 10); await passa(.2); return carrega(); },
    async ruinas(sala) {
      const st = await p.evaluate(() => ({ aberta: !!M.aberta, porta: M.porta, vivo: M.rel && M.rel.vivo, ronda: M.rel && M.rel.ronda, c8: passo8() }));
      if (sala === 1 && !st.aberta) {
        if (!st.vivo) { if (st.ronda) { await passa(1); return 'espera'; } await vai(0, 12, 14); return carrega(); }
        const q = await p.evaluate(e => { const n = pedraCerta(), o = M.pedrasR[(Math.random() < e ? n : n - 1) % 12]; return { x: o.x, y: o.y, n: o.n }; }, +(process.env.ERRA || .12)); await vai(0, 6, 22); await vai(q.x, q.y, 9); await passa(.3); return 'pedra ' + q.n;
      }
      if (sala === 3) {
        const q = await p.evaluate(e => { const C = M.cam; if (!C || !C.vivo) return null; if (C.mauT > 0) return { espera: .4 }; const w = passoCam(); if (!w) return { x: 0, y: RUI.cam.y0 - 90 }; if (w.espera) return { espera: 1.7 }; const [c, r] = casaCerta(), a = casaXY(c, r); if (Math.random() < e && c > 0 && w.dx === 0) a.x -= RUI.cam.s; return a; }, +(process.env.ERRA || .12) * .6);
        if (!q) { await passa(.6); return 'espera'; } if (q.espera) { await passa(q.espera); return 'Wait'; } await vai(q.x, q.y, 9); await passa(.3); return 'passo';
      }
      if (sala === 4) { if (st.c8 > 6) { await poe(-215, 294); await passa(.2); return carrega(); } await vai(0, 60, 16); return carrega(); }
      if (st.aberta) { await vai(0, st.porta.y - 14, 6); await passa(.6); return 'porta'; } await vai(0, st.porta.y + 78, 20); return carrega();
    },
    async abismos(sala) {
      if (sala === 0) {                                               // às escondidas: só vai para onde a luz não chega
        for (let k = 0; k < 30; k++) {
          const r = await p.evaluate(e => { if (!M || M.lugar !== 'abismos' || M.sala) return 'fim'; const L = M.luis, seguro = q => { const x = L.x, y = L.y; L.x = q.x; L.y = q.y; const v = M.vigias.some(q9 => { const a = q9.a; let m = false; for (const da of [0, .3, -.3, .6, -.6]) { q9.a = a + da * Math.sign(q9.v || 1); if (veVigia(q9)) m = true; } q9.a = a; return m; }); L.x = x; L.y = y; return !v; }; const q = [[0, -30], [-26, -22], [26, -22], [-34, 0], [34, 0], [0, 0], [0, 30]].map(([x, y]) => ({ x: L.x + x, y: L.y + y })).filter(z => Math.abs(z.x) < 230 && (Math.random() < e || seguro(z)))[0] || { x: L.x, y: L.y + 30 }; window.vaiPara = { x: q.x, y: q.y, r: 5 }; return ''; }, +(process.env.ERRA || .12) * .4);
          if (r === 'fim') break; await passa(.25, "conversa||!$('fundo').hidden||M.lugar!=='abismos'||M.sala"); if (k === 12) await foto('escondidas', 2);
        } return 'escondidas';
      }
      if (sala === 1) { const ab = await p.evaluate(() => !!M.aberta); if (ab) { await vai(0, -232, 6); await passa(.8); return 'porta'; } await vai(0, -140, 20); return carrega(); }
      await vai(0, 120, 20); return carrega();
    },
    async velha(sala) {
      if (sala) { await passa(3, "conversa||!M.mem"); return 'memória'; }                  // na memória do Malakar joga o robô das lutas
      const q = await p.evaluate(() => { if (passo18() > 2) return { x: M.saida.x + 30, y: M.saida.y }; const k = VEL.pedacos.findIndex((_, i) => !temMemoria(i)); return k >= 0 ? { x: VEL.pedacos[k].x, y: VEL.pedacos[k].y + 34 } : { x: M.muralT.x + 8, y: M.muralT.y + 58 }; });
      await vai(q.x, q.y, 16); const longe9 = await p.evaluate(q => Math.hypot(M.luis.x - q.x, M.luis.y - q.y) > 40, q); if (longe9) await poe(q.x, q.y); await passa(.2); return carrega();
    },
    async portas(sala) {
      const st = await p.evaluate(() => ({ aberta: !!M.aberta, c19: passo19(), por: POR.porta, sx: M.saida.x, sy: M.saida.y }));
      if (sala > 4) { if (st.c19 > 5) { await vai(st.sx + 30, st.sy, 14); return carrega(); } await vai(0, 0, 16); return carrega(); }
      if (st.aberta) { await vai(0, st.por - 14, 6); await passa(.8); return 'porta'; } await vai(0, -86, 18); return carrega();
    },
    async semfim() { await vai(0, 60, 20); return carrega(); },
  };
  return async s => { await foto(`sitio_${s.lugar}${s.sala || ''}`, 2); if (!S[s.lugar]) { log.push('SÍTIO SEM ROBÔ ' + s.lugar); return ''; } return S[s.lugar](s.sala); };
};
