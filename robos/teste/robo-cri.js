// Um robô que joga: anda, ataca, esquiva-se e resolve os desafios. Serve para afinar a dificuldade.
// Funciona no Node (simulação) e no navegador (página verdadeira).
(function (alvoGlobal) {
  const C = 24; let S = null;
  const novo = jeito => (S = { jeito, vistos: new Map(), pensa: 0, cmd: { x: 0, y: 0, ataca: false } });
  function grelha(alvo) {
    const w = Math.ceil(M.A * 2 / C), h = Math.ceil(M.B * 2 / C), D = M.desafio, placas = D && (D.tipo === 'ordem' || D.tipo === 'soma');
    const chave = [M.i, M.obst.length, placas ? 'p' + D.ronda + D.pos + D.soma + (alvo && alvo.valor) : '', M.anel ? 'a' : '', typeof temMuro === 'function' && temMuro() ? 'm' : ''].join('|');
    if (M._g && M._g.chave === chave) return M._g;
    const q = new Uint8Array(w * h), obs = M.obst.filter(o => o.tipo !== 'pote').map(o => ({ x: o.x, y: o.y, r: o.r + 12 }));
    for (const a of M.armadilhas) if (a.tipo !== 'lamina') obs.push({ x: a.x, y: a.y, r: a.r + 4 });
    if (placas) for (const o of M.objs) if (o !== alvo) obs.push({ x: o.x, y: o.y, r: 24 });
    if (D && D.tipo === 'luz') for (const o of M.objs) obs.push({ x: o.x, y: o.y, r: 14 });
    for (const o of obs) { const x0 = Math.max(0, Math.floor((o.x - o.r + M.A) / C)), x1 = Math.min(w - 1, Math.floor((o.x + o.r + M.A) / C)), y0 = Math.max(0, Math.floor((o.y - o.r + M.B) / C)), y1 = Math.min(h - 1, Math.floor((o.y + o.r + M.B) / C)); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (Math.hypot((x + .5) * C - M.A - o.x, (y + .5) * C - M.B - o.y) < o.r) q[y * w + x] = 1; }
    if (typeof temMuro === 'function' && temMuro()) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = (x + .5) * C - M.A, py = (y + .5) * C - M.B; if (Math.abs(muroEm(px, py).d) < 27 && !portaEm(px, py, -12)) q[y * w + x] = 1; }
    return (M._g = { chave, q, w, h });
  }
  function caminho(L, alvo) {
    const { q, w, h } = grelha(alvo), cel = p => [Math.max(0, Math.min(w - 1, Math.floor((p.x + M.A) / C))), Math.max(0, Math.min(h - 1, Math.floor((p.y + M.B) / C)))];
    const [ax, ay] = cel(alvo), [lx, ly] = cel(L); if (Math.abs(ax - lx) + Math.abs(ay - ly) < 2) return alvo;
    const de = new Int32Array(w * h).fill(-1), fila = [ay * w + ax], meta = ly * w + lx; de[fila[0]] = fila[0];
    for (let k = 0; k < fila.length; k++) { const c = fila[k]; if (c === meta) break; const x = c % w, y = (c / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const n = ny * w + nx; if (de[n] !== -1 || (q[n] && n !== meta)) continue; if (dx && dy && (q[y * w + nx] || q[ny * w + x])) continue; de[n] = c; fila.push(n); } }
    if (de[meta] === -1) return alvo; const c = de[meta]; return { x: (c % w + .5) * C - M.A, y: (((c / w) | 0) + .5) * C - M.B };
  }
  const nota = (id, p) => { if (!S.vistos.has(id)) S.vistos.set(id, Math.random() < S.jeito * (p || 1)); if (S.vistos.size > 400) S.vistos = new Map([...S.vistos].slice(-150)); return S.vistos.get(id); };
  function perigo(L) {                                    // o golpe que aí vem e para onde fugir
    let fx = 0, fy = 0, urg = 0; const foge = (x, y, u) => { const n = Math.hypot(x, y) || 1; fx += x / n * u; fy += y / n * u; urg = Math.max(urg, u); };
    for (const m of M.monstros) {
      const a = m.acao; if (!a || a.fase === 'rec' || m.nasce > 0) continue; const falta = a.fase === 'prep' ? a.dur - a.t : 0; if (falta > .24) continue; const id = m.id + a.nome + Math.round((M.tempo - a.t) * 4); if (!nota(id)) continue;
      const G = a.G, dx = L.x - m.x, dy = L.y - m.y, d = Math.hypot(dx, dy) || 1, ao = dx * a.dx + dy * a.dy, cr = dx * a.dy - dy * a.dx, lado = cr > 0 ? 1 : -1, perp = [a.dy * lado, -a.dx * lado];
      if (['corte', 'nuvem', 'gira'].includes(G.modo) && d < G.raio + 22) foge(dx, dy, 1);
      else if (G.modo === 'investe' && ao > -10 && ao < G.vel * G.dur + 40 && Math.abs(cr) < m.r + 24) foge(perp[0], perp[1], 1);
      else if (G.modo === 'pulo' && ao > 0 && ao < 130 && Math.abs(cr) < m.r + 18) foge(perp[0], perp[1], .9);
      else if (G.modo === 'salta' && Math.hypot(L.x - a.x, L.y - a.y) < m.r + 36) foge(L.x - a.x || 1, L.y - a.y, 1);
      else if (G.modo === 'feixe' && ao > 0 && Math.abs(cr) < 32) foge(perp[0], perp[1], 1);
      else if (G.modo === 'tiro' && G.vel > 350 && Math.abs(cr) < 26) foge(perp[0], perp[1], 1);
    }
    for (const q of M.marcas) if (!q.foi && Math.hypot(q.x - L.x, q.y - L.y) < q.raio + 14 && nota('q' + Math.round(q.x + q.y))) foge(L.x - q.x || 1, L.y - q.y || 1, q.atraso - q.t < .3 ? 1 : .6);
    for (const b of M.tiros) if (!b.bem) { const dx = L.x - b.x, dy = L.y - 14 - b.y, v = Math.hypot(b.vx, b.vy) || 1, ao = (dx * b.vx + dy * b.vy) / v, cr = (dx * b.vy - dy * b.vx) / v; if (ao > 0 && ao / v < .32 && Math.abs(cr) < 24 && nota('b' + Math.round(b.vx * 7 + b.vy))) foge(cr > 0 ? b.vy : -b.vy, cr > 0 ? -b.vx : b.vx, ao / v < .18 ? 1 : .7); }
    for (const o of M.ondas) if (!o.bem && !o.deu) { const d = dist(L, o); if (d > o.r && d - o.r < 48 && nota('o' + Math.round(o.x * 3 + o.max + o.m.id + (M.tempo - o.r / o.vel) * 3))) foge(o.x - L.x, o.y - L.y, 1); }
    for (const a of M.armadilhas) { const d = Math.hypot(a.x - L.x, a.y - L.y); if (d < a.r + 16 && a.fase !== 'dorme' && nota('t' + a.x.toFixed(0) + Math.floor(a.t / 2))) foge(L.x - a.x, L.y - a.y, .8); if (a.tipo === 'lamina' && d < 52 && nota('l' + a.y1 + Math.floor(a.t))) foge(L.x - a.x, L.y - a.y, .8); }
    return urg ? { x: fx, y: fy, urg } : null;
  }
  function dirPara(o, p) { return ((Math.round(Math.atan2(p.y - o.y, p.x - o.x) / (Math.PI / 4)) % 8) + 8) % 8; }
  function meta(L) {                                      // o que fazer a seguir
    const D = M.desafio, ini = inimigos().filter(m => m.alerta || m.preso || m.ladraoVila), perto = ini.filter(m => dist(m, L) < 330).sort((a, b) => dist(a, L) - dist(b, L))[0];
    if (D) {
      if (D.tipo === 'multiplos') { const o = M.objs.filter(q => q.certo).sort((a, b) => dist(a, L) - dist(b, L))[0]; return o && D.q ? { p: o, bate: o } : { p: L }; }
      if (['contas', 'palavras', 'padrao', 'mundo'].includes(D.tipo)) { if (!D.q || !M.objs.length) return { p: L }; if (S.qc !== D.q) { S.qc = D.q; const h = { contas: 'matematica', palavras: 'ingles', mundo: 'cultura', padrao: 'logica' }[D.tipo], ok = CRI.responde(h, D.q.txt, D.tipo === 'padrao' ? Math.max(1, M.i + 1) : D.tipo === 'mundo' ? Math.max(0, grauH('cultura') + jeito('cultura')) : 0, M.objs.length), l = M.objs.filter(q => (q.valor === D.q.certa) === ok); S.qo = l[Math.floor(Math.random() * l.length)] || M.objs[0]; } if (CRI.pensa > 0 || !M.objs.includes(S.qo)) return { p: L }; return { p: S.qo, bate: S.qo }; }
      if (D.tipo === 'memoria') { if (D.fase !== 'repete') return { p: { x: D.b.x, y: D.b.y + 52 } }; const k9 = [D.ronda, D.pos, D.seq.join(''), CRI.enganos].join('|'); if (S.mk !== k9) { S.mk = k9; const n = D.n + D.ronda, vezes = D.mal9 || 0, sp = 3.3 + 0.34 * (PERFIL.idade - 5) + PERFIL.log * 0.4 + 0.35 * Math.min(4, vezes), p = window.PERG3 && PERG3.RESP.ajuda ? 0.97 : Math.pow(1 / (1 + Math.exp(-1.5 * (sp - n))), 1 / n); S.mo = Math.random() < p; CRI.ultima = { h: 'logica', b: 5 + n * 0.8, p: Math.pow(p, n), k: 'mem' + n }; } const o = S.mo ? M.objs.find(q => q.k === D.seq[D.pos]) : M.objs.find(q => q.k !== D.seq[D.pos]); return o ? { p: o, bate: o } : { p: L }; }
      if (D.tipo === 'ordem') { const kk9 = D.ronda + '|' + D.pos + D.certas.join() + '|' + CRI.enganos; if (S.ok9 !== kk9) { S.ok9 = kk9; const b = [6.2, 6.9, 7.5, 9.2][Math.max(0, Math.min(3, M.i))]; if (D.pos < D.certas.length - 1) { const c9 = CRI.prob('matematica', b, 'ordem' + M.i, 5 - D.pos); S.oo = Math.random() < (window.PERG3 && PERG3.RESP.ajuda ? 0.97 : Math.pow(c9, 0.4)); if (!D.pos) CRI.pensa = Math.max(CRI.pensa, 1.5 + Math.max(0, b - PERFIL.idade + 1)); CRI.ultima = { h: 'matematica', b, p: c9, k: 'ordem' + M.i }; } else S.oo = true; S.ox = null; } if (CRI.pensa > 0) return { p: L }; let o = M.objs.find(q => q.valor === D.certas[D.pos]); if (!S.oo) { S.ox = S.ox && M.objs.includes(S.ox) ? S.ox : M.objs.find(q => D.certas.indexOf(q.valor) > D.pos); o = S.ox || o; } return { p: o && D.pisa === o ? { x: D.b.x, y: D.b.y + 50 } : o || L }; }
      if (D.tipo === 'soma') { if (D.pisa) return { p: { x: D.b.x + (D.pisa.x - D.b.x) * .4, y: D.b.y + (D.pisa.y - D.b.y) * .4 } }; const l = M.objs; let m = null; for (let k = 1; k < 64; k++) { let s = 0; for (let j = 0; j < l.length; j++) if (k >> j & 1) s += l[j].valor; if (s === D.alvo) { m = k; break; } } const o = l.find((q, j) => !!(m >> j & 1) !== !!q.on); return { p: o || L }; }
      if (D.tipo === 'luz') { const n = LUZES[M.i % 4].nos, pts = n.map(([x, y]) => ({ x: D.b.x + x * 57, y: D.b.y + y * 57 })), nos = M.objs.filter(o => o.tipo === 'espelhoLuz'), cad = [[0, 1, 2, 3], [0, 1, 2, 3], [0, 1, 2], [0, 1, 2, 3, 4]][M.i % 4]; for (let k = 0; k < cad.length; k++) { const o = nos[cad[k]], pr = k + 1 < cad.length ? nos[cad[k + 1]] : D.b; if (o.dir !== dirPara(o, pr)) return { p: o, bate: o }; } return { p: L }; }
      if (D.tipo === 'corrida') { const o = M.objs.slice().sort((a, b) => dist(a, L) - dist(b, L))[0]; return { p: o || L, corre: true }; }
      if (perto) return { p: perto, bate: perto }; return { p: L };
    }
    const c = M.chefe; if (c && c.esc) { if (!c.esc.runa && c.esc.q && S.ec !== c.esc.q) { S.ec = c.esc.q; S.eo = CRI.responde(c.esc.h || 'matematica', c.esc.q.txt, 1, 4); } if (CRI.pensa > 0) return { p: L }; const o = M.objs.find(q => q.doChefe && (c.esc.runa ? true : (q.valor === c.esc.q.certa) === S.eo)); if (o) return { p: o, bate: o }; }
    if (CRI.pensa > 0) return { p: L }; if (perto) return { p: perto, bate: perto };
    if (c) return { p: c, bate: c };
    if (M.alma) return { p: M.alma };
    if (M.raide) { const m = ini.slice().sort((a, b) => dist(a, L) - dist(b, L))[0]; return m ? { p: m, bate: m } : { p: { x: PORTAS[M.raide.lado].x - PORTAS[M.raide.lado].nx * 90, y: PORTAS[M.raide.lado].y - PORTAS[M.raide.lado].ny * 90 } }; }
    if (M.lugar) return { p: L };
    if (M.i < 0) { const tr = M.monstros.find(m => m.treino); return tr ? { p: tr, bate: tr } : { p: L }; }
    const ach = M.itens.filter(i => i.tipo === 'achado').sort((a, b) => dist(a, L) - dist(b, L))[0]; if (ach && (M.passeio || dist(ach, L) < 420)) return { p: ach }; if (M.cela) return { p: { x: 0, y: M.grade.y + 90 }, abre: 'cela' }; if (M.passeio) return { p: M.saida, abre: 'saida' };
    if (S.it && (!M.itens.includes(S.it) || (S.itT -= .1) < 0)) S.it = null;
    const it = S.it || M.itens.find(i => i.voa && i !== S.itN && dist(i, L) < 200 && !(i.tipo === 'pocao' && J.pocoes >= maxPocoes())); if (it) { if (S.it !== it) { S.it = it; S.itT = 9; } if (S.itT < .3) { S.itN = it; S.it = null; } else return { p: it }; }
    if (L.vida < vidaMax() * .5 && M.fonte && dist(M.fonte, L) < 500) return { p: M.fonte };
    const bau = M.itens.find(i => i.tipo === 'bau' && !i.aberto); if (bau && fechadasAqui() >= 1) return { p: bau, abre: 'bau' };
    if (M.jaula && !M.jaula.aberta) return M.monstros.some(m => m.jaula) || dist(M.jaula, L) > 60 ? { p: M.monstros.find(m => m.jaula) || M.jaula, bate: M.monstros.find(m => m.jaula) } : { p: M.jaula, abre: 'jaula' };
    if (!J.tenentes[M.i] && fechadasAqui() >= 2) return { p: M.meio };
    const b = M.brechas.find(q => !q.fechada); if (b) return { p: b, abre: 'brecha' };
    return { p: M.toca };
  }
  function joga(dt) {
    const L = M.luis; S.pensa -= dt;
    /* 3D: a pergunta do escudo responde-se em botões, com o tempo parado (pergunta3.js) */
    if (alvoGlobal.PERG3 && alvoGlobal.PERG3.aberta()) { const c = M.chefe, q = c.esc.q, R = alvoGlobal.PERG3.RESP, C9 = alvoGlobal.CRI; if (S.pq !== q) { S.pq = q; S.pt = 0; S.pok = C9 ? C9.responde(c.esc.h || 'matematica', q.txt, 1, R.bs.length) : Math.random() < 0.6 + S.jeito * 0.4; } S.pt += dt; if (C9 ? C9.pensa <= 0 : S.pt > 0.8) { const certa = String(q.certa); alvoGlobal.PERG3.responde(S.pok ? certa : R.bs.map(b => b.textContent).find(o => o !== certa)); } return (S.cmd = { x: 0, y: 0, ataca: false }); }
    const p = perigo(L);
    if (p) { const n = Math.hypot(p.x, p.y) || 1; S.cmd = { x: p.x / n, y: p.y / n, ataca: false }; if (p.urg >= 1 && L.esqCd <= 0 && !L.golpe) esquivar(S.cmd); return S.cmd; }
    if (S.pensa > 0) return S.cmd; S.pensa = CRI.RT * (0.55 + Math.random() * 0.8);
    if (L.vida < vidaMax() * .38 && J.pocoes) bebePocao(); if (typeof come === 'function' && J.lanche) { if (J.fome < 36 && Math.random() < .08) come(); if (J.sede < 36 && Math.random() < .08) bebe(); if (M.chefe && J.pocSel && Math.random() < S.jeito * .05) bebeEspecial(); }
    const pert = inimigos().filter(m => dist(m, L) < 160), aperto = pert.length > 2 || (M.chefe && !M.chefe.esc && pert.length);
    if (L.dragao > 0) { if (Math.random() < S.jeito + .1 && pert.length) { const k = [0, 2, 1].find(z => !(L.cdsD[ORDEM_D[z]] > 0)); if (k !== undefined) usaPoder(k); } } else if (Math.random() < S.jeito + .2) for (let k = 0; k < 3; k++) { const q = J.equip[k]; if (!q || L.cds[q] > 0) continue; if (q === 'cura' ? L.vida < vidaMax() * .5 : ['escudo', 'gigante', 'clone', 'tempo', 'dragao'].includes(q) ? aperto : aperto || pert.length > 1) { usaPoder(k); break; } }
    const o = meta(L), d = dist(o.p, L), A9 = L.dragao > 0 ? ARMAS.espada : ARMAS[J.arma], peca = o.bate && typeof o.bate.bate === 'function', alc = (o.p.r || 0) + (A9.tipo === 'corte' || peca ? 30 : Math.min(190, A9.alc * .6)); let x = 0, y = 0;
    if (o.bate ? d > alc : d > (o.abre ? 50 : 7)) { const q = M.anel && !(M.desafio && ['ordem', 'soma', 'luz'].includes(M.desafio.tipo)) ? o.p : caminho(L, o.p), n = dist(q, L) || 1; x = (q.x - L.x) / n; y = (q.y - L.y) / n; if (M.anel || M.desafio) { const b = M.desafio && M.desafio.b; if (b && b !== o.p && !M.desafio.luz9 && Math.hypot(L.x - b.x, L.y - b.y) < 36) { const f = 1.2; x += (L.x - b.x) / 36 * f; y += (L.y - b.y) / 36 * f; } } }
    if (o.bate && !x && !y) { x = (o.p.x - L.x) / (d || 1) * .3; y = (o.p.y - L.y) / (d || 1) * .3; }
    if (S.descansa > 0) S.descansa--; else if (Math.random() > S.jeito * .5 + .55) S.descansa = Math.round(1 + Math.random() * 4 * (1.2 - S.jeito));   // as pessoas não atacam sem parar
    S.cmd = { x, y, ataca: !!(o.bate && d < alc + (A9.tipo === 'corte' || peca ? 34 : 110)) && !(S.descansa > 0) }; S.abre = o.abre && d < 62 ? o.abre : null; return S.cmd;
  }
  alvoGlobal.ROBO = { novo, joga, get estado() { return S; } };
})(typeof window !== 'undefined' ? window : globalThis);
