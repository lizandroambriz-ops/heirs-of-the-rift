// Um jogador de faz de conta para o modo a dois. jeito = reflexos (0 a 1), cabeca = quantas perguntas acerta
globalThis.ROBO2 = (k, jeito, cabeca) => {
  let foge = null, olha = 0, alvoC = null, pensaT = 0;
  return () => {
    const D = DOIS, P = D.ps[k], L = P.L, R = D.ps[1 - k]; if (P.caido || (D.fase !== 'luta' && D.fase !== 'cristais')) return { x: 0, y: 0, ataca: false };
    let mx = 0, my = 0, ataca = false; const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), vai = (o, parar) => { const q = d(o, L) || 1; if (q > (parar || 0)) { mx = (o.x - L.x) / q; my = (o.y - L.y) / q; } return q; };
    // perigo
    let perigo = null; for (const m of M.monstros) { const a = m.acao; if (!a) continue; const G = a.G, dd = d(m, L); if (a.fase === 'prep' && a.t / a.dur > 0.6 || a.fase === 'ativo') { const an = Math.abs(((Math.atan2(L.y - m.y, L.x - m.x) - Math.atan2(a.dy, a.dx) + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (['corte', 'sopro'].includes(G.modo) && dd < G.raio + 14 && an < G.arco / 2 + 0.2 || ['gira', 'nuvem'].includes(G.modo) && dd < G.raio + 14 || ['investe', 'feixe', 'tiro'].includes(G.modo) && dd < 260 && an < 0.3 || G.modo === 'pulo' && dd < 125 || G.modo === 'salta' && Math.hypot(a.x - L.x, a.y - L.y) < m.r + 34) perigo = { x: m.x, y: m.y, lado: ['investe', 'feixe', 'tiro'].includes(G.modo) }; } }
    for (const q of M.marcas) if (!q.foi && q.t / q.atraso > 0.35 && Math.hypot(q.x - L.x, q.y - L.y) < q.raio + 14) perigo = { x: q.x, y: q.y }; for (const o of M.ondas) if (!o.bem && Math.abs(d(L, o) - o.r) < 40) perigo = { x: o.x, y: o.y, onda: 1 };
    if (D.modo === 'contra' && R.L.golpe && d(R.L, L) < 78 && R.L.golpe.t / R.L.golpe.dur < 0.3) perigo = { x: R.L.x, y: R.L.y };
    if (perigo && !L.esq && !(L.esqCd > 0) && Math.random() < jeito * 0.16) { let x = L.x - perigo.x, y = L.y - perigo.y; const n = Math.hypot(x, y) || 1; if (perigo.lado) [x, y] = [-y, x]; if (perigo.onda) { x = -x; y = -y; } vez(k, () => esquivar({ x: x / n, y: y / n })); }
    if (D.q && M.objs.some(o => o.deDois)) { if (!alvoC || !M.objs.includes(alvoC)) { pensaT -= 1 / 60; if (pensaT <= 0) { const certo = Math.random() < cabeca, l = M.objs.filter(o => o.deDois); alvoC = certo ? l.find(o => o.valor === D.q.certa) : l[Math.floor(Math.random() * l.length)]; pensaT = 1.5 + Math.random() * 3; } } if (alvoC && M.objs.includes(alvoC) && (D.modo === 'juntos' || Math.random() < 0.97)) { const q = vai(alvoC, 30); if (q < 40) ataca = true; return { x: mx, y: my, ataca }; } }
    if (R.caido && D.modo === 'juntos' && !M.monstros.some(m => d(m, R.L) < 90 && !m.nasce)) { vai(R.L, 20); return { x: mx, y: my, ataca: false }; }
    const l = D.modo === 'contra' ? [R.L] : M.monstros.filter(m => !(m.nasce > 0)); let a = null, md = 1e9; for (const m of l) { const q = d(m, L); if (q < md) { md = q; a = m; } } if (!a) return { x: 0, y: 0, ataca: false };
    if (M.chefe && M.chefe.esc) { const c = M.objs.filter(o => o.doChefe); if (c.length) { const o = Math.random() < 0.98 && c.find(q => q.valor === M.chefe.esc.q.certa) || c[0]; const q = vai(o, 30); if (q < 40) ataca = true; return { x: mx, y: my, ataca }; } }
    const A = ARMAS[P.q.arma], longe = A.tipo !== 'corte', quer = longe ? Math.min(150, A.alc * 0.6) : (a.r || 14) + 34; const q = vai(a, quer); if (longe && q < quer * 0.6) { mx = -mx; my = -my; } if (q < (longe ? A.alc : (a.r || 14) + 70)) ataca = Math.random() < 0.5 + jeito * 0.5;
    for (const z of [0, 1]) { const p = P.j.equip[z]; if (p && !(L.cds[p] > 0) && md < 130 && Math.random() < 0.03 * jeito && (p !== 'cura' || L.vida < 60)) vez(k, () => usaPoder(z)); } if (Math.random() < 0.01) olha = Math.random() < 0.5 ? 1 : -1; return { x: mx - my * olha * 0.35, y: my + mx * olha * 0.35, ataca };
  };
};
