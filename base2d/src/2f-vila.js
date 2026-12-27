/* =====================================================================
   2f. A FORTALEZA E O POVO NO MUNDO: muralha à volta da aldeia, portões,
   guardas, habitantes que andam e trabalham  (aqui também não se desenha)
   ===================================================================== */
/* A muralha é um anel largo, quase um retângulo de cantos redondos */
const ANEL_V = { x: 0, y: 60, a: 940, b: 500, n: 5 }, GROSSO = 13;
/* m = meia largura da passagem; t = a que distância do meio fica cada torre. Os portões dos lados são mais largos, para se verem bem */
const PORTAS = { N: { x: 0, y: -440, nx: 0, ny: -1, m: 46, t: 68 }, L: { x: 940, y: -90, nx: 1, ny: 0, m: 68, t: 92 }, S: { x: 0, y: 560, nx: 0, ny: 1, m: 46, t: 68 }, O: { x: -940, y: 205, nx: -1, ny: 0, m: 68, t: 92 } };
/* Onde se podem construir casas novas, por ordem */
const LARES = [[-300, -310], [-140, 432], [300, -310], [140, 440], [-160, -338], [-300, 452], [440, 446], [160, -338]].map(([x, y], k) => ({ x, y, v: k % 3 }));

/* A que distância está da muralha (negativo = dentro) e para que lado fica a rua */
function muroEm(x, y) {
  const n = ANEL_V.n, dx = x - ANEL_V.x, dy = y - ANEL_V.y, u = Math.abs(dx) / ANEL_V.a, v = Math.abs(dy) / ANEL_V.b, s = Math.pow(Math.pow(u, n) + Math.pow(v, n), 1 / n); if (s < 0.2) return { d: -999, nx: 0, ny: 1 };
  const k = Math.pow(s, 1 - n), gx = k * Math.pow(u, n - 1) / ANEL_V.a * Math.sign(dx), gy = k * Math.pow(v, n - 1) / ANEL_V.b * Math.sign(dy), gl = Math.hypot(gx, gy) || 1e-9; return { d: (s - 1) / gl, nx: gx / gl, ny: gy / gl };
}
const temMuro = () => !!M && M.i < 0 && J.obras.muralha > 0;
const dentroV = p => muroEm(p.x, p.y).d < 0;
/* De que portão está perto: [lado, desvio para o lado, distância à porta] */
function portaEm(x, y, folga) { for (const l of NOMES_L) { const P = PORTAS[l], dx = x - P.x, dy = y - P.y, t = dx * -P.ny + dy * P.nx, d = dx * P.nx + dy * P.ny; if (Math.abs(t) < P.m + folga && Math.abs(d) < 70) return [l, t, d]; } return null; }
const vidaPorta = l => (M.raide ? M.raide.portas[l] : MURO_N[J.obras.muralha].vida * J.vila.lados[l].v), portaPartida = l => vidaPorta(l) <= 0;
/* Ninguém atravessa a muralha. Os da aldeia passam nos portões; os bandidos só quando o portão está partido */
function trava(e, raio, amigo) {
  if (!temMuro()) return false; const q = muroEm(e.x, e.y); if (Math.abs(q.d) >= GROSSO + raio) return false;
  const p = portaEm(e.x, e.y, raio);
  if (p && (amigo || portaPartida(p[0]))) { const P = PORTAS[p[0]], max = P.m - raio * 0.6; if (Math.abs(p[1]) <= max) return false; if (Math.abs(q.d) < GROSSO) { const f = p[1] - Math.sign(p[1]) * max; e.x -= f * -P.ny; e.y -= f * P.nx; return true; } }
  if (p && amigo) { const P = PORTAS[p[0]], z = -Math.sign(p[1]) * 2.4; e.x += -P.ny * z; e.y += P.nx * z; }      // à beira do portão, escorrega para o meio
  const falta2 = (GROSSO + raio) * (q.d < 0 ? -1 : 1) - q.d; e.x += q.nx * falta2; e.y += q.ny * falta2; return true;
}
/* Há muralha entre os dois? */
const separados = (a, b) => temMuro() && dentroV(a) !== dentroV(b);
/* Se a muralha está no caminho, diz por onde se passa: primeiro a boca do portão, depois o outro lado */
function caminhoV(e, ax, ay, amigo, so) {
  if (!temMuro()) return null; const da = muroEm(e.x, e.y).d, fora = da > 0; if (fora === (muroEm(ax, ay).d > 0) && Math.abs(da) > 4) return null;
  const l = so || NOMES_L.filter(k => amigo || portaPartida(k)).sort((a, b) => Math.hypot(PORTAS[a].x - e.x, PORTAS[a].y - e.y) + Math.hypot(PORTAS[a].x - ax, PORTAS[a].y - ay) - Math.hypot(PORTAS[b].x - e.x, PORTAS[b].y - e.y) - Math.hypot(PORTAS[b].x - ax, PORTAS[b].y - ay))[0]; if (!l) return null;
  const P = PORTAS[l], s = fora ? 1 : -1, t = (e.x - P.x) * -P.ny + (e.y - P.y) * P.nx, d = ((e.x - P.x) * P.nx + (e.y - P.y) * P.ny) * s; if (d > 14 && Math.abs(t) > P.m * 0.55) return { x: P.x + P.nx * s * 56, y: P.y + P.ny * s * 56, l }; return { x: P.x - P.nx * s * 60, y: P.y - P.ny * s * 60, l };
}

/* ---------- Os troços da muralha, por ordem à volta da aldeia ---------- */
function fazMuro() {
  const l = [], n = ANEL_V.n, em = a => { const c = Math.cos(a), s = Math.sin(a), r = Math.pow(Math.pow(Math.abs(c) / ANEL_V.a, n) + Math.pow(Math.abs(s) / ANEL_V.b, n), -1 / n); return [ANEL_V.x + c * r, ANEL_V.y + s * r]; };
  let ant = em(0), acc = 0, k = 0; const passos = 5200;
  for (let i = 1; i <= passos; i++) {
    const p = em(i / passos * TAU); acc += Math.hypot(p[0] - ant[0], p[1] - ant[1]); ant = p; const q = muroEm(p[0], p[1]), deitado = Math.abs(q.ny) > 0.62; if (acc < (deitado ? 35 : 21)) continue; acc = 0;
    if (portaEm(p[0], p[1], deitado ? 34 : 26)) continue; const lado = deitado ? (q.ny < 0 ? 'N' : 'S') : q.nx > 0 ? 'L' : 'O'; l.push({ x: p[0], y: p[1], lado, dt: deitado ? 1 : 0, k: k++ });
  }
  const torres = []; for (const c of NOMES_L) { const P = PORTAS[c]; for (const s of [-1, 1]) torres.push({ x: P.x + -P.ny * s * P.t, y: P.y + P.nx * s * P.t, lado: c, s, porta: 1 }); }
  for (const [x, y, lado] of [[1, -1, 'N'], [1, 1, 'S'], [-1, 1, 'S'], [-1, -1, 'N']]) { const [a, b] = em(Math.atan2(y * ANEL_V.b, x * ANEL_V.a)); torres.push({ x: a, y: b, lado, s: x, porta: 0 }); }
  return { l, torres };
}

/* ---------- Os arqueiros contratados, em cima das torres ---------- */
const ALTO_T = () => [0, 40, 62, 74, 92, 104][J.obras.muralha];
function sitioGuarda(l, k) { const t = M.muro.torres.filter(q => q.lado === l && q.porta), P = PORTAS[l]; if (k < 2) return { x: t[k].x, y: t[k].y, alto: ALTO_T() }; const c = M.muro.torres.find(q => !q.porta && q.lado === (l === 'N' || l === 'L' ? 'N' : 'S') && Math.sign(q.x) === (l === 'O' || l === 'S' ? -1 : 1)) || t[0]; void P; return { x: c.x, y: c.y, alto: ALTO_T() }; }
function poeGuardas() { const antes = M.guardas || []; M.guardas = []; if (!temMuro()) return; for (const l of NOMES_L) for (let k = 0; k < Math.min(3, J.vila.lados[l].a); k++) M.guardas.push(antes.find(q => q.l === l && q.k === k) || { l, k, ...sitioGuarda(l, k), t: Math.random() * 6, vira: l === 'O' ? -1 : 1, golpeT: Math.random() * 1.6, gesto: 0 }); }
function passoGuardas(dt) {
  const maus = M.raide ? inimigos().filter(m => m.ladraoVila) : []; for (const s of M.guardas) { s.t += dt; if (s.gesto > 0) s.gesto -= dt; if (!maus.length) continue; s.golpeT -= dt; if (s.golpeT > 0) continue; let al = null, md = 400; for (const m of maus) { const d = dist(m, s) - (m.tocha ? 60 : 0); if (d < md) { md = d; al = m; } } if (!al) { s.golpeT = 0.3; continue; }
    s.golpeT = 1.5; s.gesto = 0.3; s.vira = al.x < s.x ? -1 : 1; const y = s.y - s.alto - 18, d = Math.hypot(al.x - s.x, al.y - y) || 1; M.tiros.push({ x: s.x, y, vx: (al.x - s.x) / d * 360, vy: (al.y - y) / d * 360, r: 8, bala: 'flecha', bem: true, vida: 2.2, alvo: al, mult: 1.35 + 0.12 * J.obras.muralha }); diz('arqueiro', { x: s.x, y }); }
}

/* ---------- O povo: pessoas que passeiam, trabalham, adoecem e pedem ajuda ---------- */
const MAX_VISTA = 13, CRIANCAS = [2, 3, 8];                              // aspetos que são de crianças
const PONTOS_V = [[40, 70], [-60, 40], [500, 150], [600, 160], [-420, -190], [-560, -190], [470, -140], [-100, -130], [190, -130], [-230, 60], [-300, 330], [330, 340], [60, 420], [-60, 440], [-380, 200], [420, 110], [-420, 260], [0, -330], [-420, 420], [250, 470], [700, 60], [-250, -240], [250, -250]];
const novaPessoa = (ap, op) => { const p = escolhe(PONTOS_V); return { ap, x: p[0] + entre(-24, 24), y: p[1] + entre(-18, 18), t: Math.random() * 9, vira: 1, anda: 0, espera: entre(0, 5), alvo: null, preso: 0, vel: entre(34, 46), povo: true, ...op }; };
const TRAB_XY = { vendedor: { x: 508, y: 134 }, tratador: { x: -560, y: 340 }, enfermeira: { x: -128, y: -158 }, pedreiro: { x: -60, y: 470 }, semeador: { x: -470, y: 60 }, colhedora: { x: -470, y: 130 } };
/* Põe na rua os trabalhadores e parte dos outros habitantes, sem mexer em quem já lá anda */
function poePovo() {
  const V = J.vila, antes = M.povo || []; M.povo = []; if (!V.aberta) return; for (const k in TRAB_V) for (let j = 0; j < temTrab(k); j++) M.povo.push(antes.find(p => p.trab === k && p.j === j) || novaPessoa(k, { trab: k, j, x: TRAB_XY[k].x + j * 26, y: TRAB_XY[k].y + j * 12, vel: 62 }));
  const n = lim(V.povo - empregados(), 3, MAX_VISTA - Math.min(5, M.povo.length)), velhos = antes.filter(p => !p.trab).slice(0, n); M.povo.push(...velhos); for (let k = velhos.length; k < n; k++) M.povo.push(novaPessoa(k % 10, { j: k })); poeDoentes();
}
function poeDoentes() { const l = M.povo.filter(p => !p.trab); let n = Math.min(J.vila.doentes, l.length); for (const p of l) if (p.mal) { if (n > 0) n--; else p.mal = false; } for (const p of l) if (n > 0 && !p.mal && !p.quer) { p.mal = true; p.alvo = null; n--; } for (const p of l) if (p.mal && !p.quer) p.quer = { t: 'doente' }; else if (!p.mal && p.quer && p.quer.t === 'doente') p.quer = null; }
/* Para onde vai cada trabalhador: ao sítio da tarefa seguinte */
function tarefaV(p) {
  if (p.trab === 'semeador' || p.trab === 'colhedora') { const f = p.trab === 'semeador' ? vazio : maduro; let v = p.j; for (let k = 0; k < canteiros(); k++) if (f(k) && v-- <= 0) return { x: CANTEIROS[k].x + 16, y: CANTEIROS[k].y + 22 }; return TRAB_XY[p.trab]; }
  if (p.trab === 'pedreiro') { const q = Object.keys(J.vila.danos)[0], c = q && M.predios.find(x => x.k === q); if (c) return { x: c.x + 52, y: c.y + 26 }; const l = NOMES_L.filter(a => J.vila.lados[a].v < 1)[0]; if (l) return { x: PORTAS[l].x - PORTAS[l].nx * 60 + PORTAS[l].ny * 70, y: PORTAS[l].y - PORTAS[l].ny * 60 + PORTAS[l].nx * 70 }; }
  if (p.trab === 'enfermeira') { const d = M.povo.find(x => x.mal); if (d) return { x: d.x + 26, y: d.y + 4 }; } return TRAB_XY[p.trab];
}
function passoPovo(dt) {
  const L = M.luis, vai = (p, x, y, v) => { const c = caminhoV(p, x, y, true), X = c ? c.x : x, Y = c ? c.y : y, d = Math.hypot(X - p.x, Y - p.y) || 1, q = Math.min(d, v * dt); const x0 = p.x, y0 = p.y; p.x += (X - p.x) / d * q; p.y += (Y - p.y) / d * q; if (empurra(p, 9)) { p.preso += dt; p.x += (Y - p.y) / d * v * dt * 0.8 * p.ladoP; p.y -= (X - p.x) / d * v * dt * 0.8 * p.ladoP; } trava(p, 9, true); if (Math.abs(X - x0) > 2) p.vira = X < x0 ? -1 : 1; p.anda = Math.hypot(p.x - x0, p.y - y0) > 0.05 ? 1 : 0; return Math.hypot(x - p.x, y - p.y); };
  for (const p of M.povo) {
    p.t += dt; if (!p.ladoP) p.ladoP = Math.random() < 0.5 ? -1 : 1; if (p.ola > 0) p.ola -= dt;
    if (M.raide) { if (p.fora) continue; p.humor = 'medo'; if (!p.abrigo) p.abrigo = M.predios.filter(q => q.k !== 'horta' && !q.ardido).sort((a, b) => dist(a, p) - dist(b, p))[0]; if (!p.abrigo || vai(p, p.abrigo.x, p.abrigo.y + 24, 130) < 14 || (p.fuga = (p.fuga || 0) + dt) > 9) { p.fora = true; p.anda = 0; } continue; }
    if (p.fora) { p.fora = false; p.abrigo = null; p.fuga = 0; p.humor = 'calmo'; }
    if (p.salta > 0) { p.salta -= dt; p.anda = 0; p.humor = 'calmo'; continue; }
    p.humor = p.mal ? 'tonto' : 'calmo'; if (dist(p, L) < 74 && !p.trab) { p.anda = 0; p.vira = L.x < p.x ? -1 : 1; if (!p.ola || p.ola <= 0) { p.ola = 22; if (!p.quer) diz('olaPovo', { p }); } continue; }
    if (p.trab) { const c = tarefaV(p); if (Math.hypot(c.x - p.x, c.y - p.y) > 9) { vai(p, c.x, c.y, p.vel * (p.preso > 3 ? 1.4 : 1)); if (p.preso > 6) { p.x = c.x; p.y = c.y; p.preso = 0; } } else { p.anda = 0; p.preso = 0; } continue; }
    if (p.mal) { p.anda = 0; continue; }
    if (p.alvo) { if (vai(p, p.alvo.x, p.alvo.y, p.vel) < 12 || p.preso > 2.5) { p.alvo = null; p.preso = 0; p.ladoP *= -1; p.espera = entre(2, 9); } } else { p.anda = 0; p.espera -= dt; if (p.espera <= 0) { const q = PONTOS_V.filter(z => Math.hypot(z[0] - p.x, z[1] - p.y) < 460), z = escolhe(q.length ? q : PONTOS_V); p.alvo = { x: z[0] + entre(-26, 26), y: z[1] + entre(-18, 18) }; } }
  }
  // de vez em quando, alguém pede ajuda
  if (M.raide || !J.vila.aberta) return; M.pedeT = (M.pedeT === undefined ? 7 : M.pedeT) - dt; if (M.pedeT > 0) return; M.pedeT = entre(16, 30); if (M.povo.filter(p => p.quer && !p.mal).length >= 3) return; const l = M.povo.filter(p => !p.trab && !p.quer && !p.mal); if (!l.length) return;
  const p = l.filter(q => dist(q, L) < 420)[0] || escolhe(l), t = escolhe(PEDIDOS.filter(q => q !== 'doente')); if (t === 'comida') { const b = Object.keys(BENS).filter(q => J.bens[q] > 0); p.quer = b.length ? { t, b: escolhe(b) } : { t: 'pergunta' }; } else p.quer = { t }; diz('pede', { p });
}
/* Depois de comprar ou de contratar, põe tudo no sítio sem recriar a vila */
function refazPovo() {
  if (!M || M.i >= 0) return; poePovo(); poeGuardas(); for (let k = 0; k < J.vila.casas; k++) if (!M.predios.some(p => p.k === 'lar' + k)) { const c = { ...LARES[k], k: 'lar' + k, fogo: 0, ardido: false }; M.predios.push(c); poeObstPredio(c); } for (const p of M.predios) { p.ardido = !!J.vila.danos[p.k]; if (!p.ardido && !M.raide) p.fogo = 0; }
}
function poeObstPredio(c) { if (c.k === 'horta') M.obst.push({ x: c.x, y: c.y - 10, r: 34, tipo: 'nada' }); else M.obst.push({ x: c.x - 24, y: c.y - 14, r: 31, tipo: 'nada' }, { x: c.x + 24, y: c.y - 14, r: 31, tipo: 'nada' }); }

/* ---------- Semear: uma vez com o saco na mão, basta passar por cima da terra ---------- */
const naHorta = p => p.x < -420 && p.x > -905 && p.y > -70 && p.y < 215;
function pegaSaco(p) { J.vila.semente = p || J.vila.semente; M.saco = J.vila.semente; diz('saco', { p: M.saco }); }
function passoSemear() {
  const L = M.luis; if (!M.saco) return; if (M.raide || !naHorta(L)) { M.saco = null; return; }
  for (let k = 0; k < canteiros(); k++) if (vazio(k) && Math.hypot(L.x - CANTEIROS[k].x, L.y - CANTEIROS[k].y) < 42) { if (!semeia(k, M.saco)) { M.saco = J.moedas < SEMENTE[M.saco] ? 'milho' : null; return; } }
}

/* ---------- Os bandidos: vêm de um lado, partem o portão e deitam fogo às casas ---------- */
const nivelRaide = () => { if (M.raide && M.raide.quatro) return nivelCap(13, 4) + inteiro(-1, 1); const F = FENDAS[M.raide && M.raide.cerco ? 6 : lim(J.fechadas, 1, 6)]; return F.nasce[0] + inteiro(-1, 2); };
const ALVOS_RAIDE = n => M.predios.filter(p => !p.ardido && (n < 3 ? ['casa', 'forja', 'botica', 'povo'].includes(p.k) || /^(vizinho|lar)/.test(p.k) : !['escola', 'armaria', 'horta'].includes(p.k)));
const MAX_ARDE = n => (n < 2 ? 2 : n < 3 ? 3 : 4);                       // nunca destroem a aldeia toda de uma vez
const bateDe = l => { const P = PORTAS[l]; return { x: P.x + P.nx * 34, y: P.y + P.ny * 34 - 26, porta: l }; };
/* De que lados vem cada grupo. No princípio, só de um; mais tarde, de dois ao mesmo tempo */
function planoRaide(n, l) { const o = escolhe(NOMES_L.filter(q => q !== l)), f = J.fechadas; return n < 3 ? [[l], [l], [l]] : f < 3 ? [[l], [l], [l, o]] : [[l], [l, o], [l, o]]; }
function comecaRaide(n, lado) {
  const l = n === 1 ? ['faca', 'faca', 'tocha', 'faca', 'arco', 'faca'] : ['faca', 'tocha', 'arco', 'escudo', 'faca', 'bomba', 'tocha', 'faca', 'arco', 'escudo', 'bomba'], levas = n === 1 ? 2 : 3, L9 = lado || 'S', vida = MURO_N[J.obras.muralha].vida;
  for (const p of M.predios) p.fogo = 0; for (const s of M.tropa) { s.vida = 9; s.caido = false; }
  M.raide = { n, lado: L9, lados: [L9], plano: planoRaide(n, L9), leva: 0, levas, tipos: l, quantos: n === 1 ? 5 : n === 2 ? 6 : 5 + Math.min(4, J.fechadas) + (J.tropa > 5 ? 1 : 0), espera: 1.6, alvos: ALVOS_RAIDE(n), portas: Object.fromEntries(NOMES_L.map(q => [q, vida * J.vila.lados[q].v])), portaMax: vida, bate: Object.fromEntries(NOMES_L.map(q => [q, bateDe(q)])), arderam: 0 };
  M.luis.vida = vidaMax(); J.pocoes = maxPocoes(); M.contexto = null; M.saco = null;
  M.amigos = amigosVila().map((q, k) => { const p = M.gente.find(x => x.quem === q); if (p) p.fora = true; return { q, x: p ? p.x : 40 * k, y: p ? p.y : 300, vira: 1, t: k, anda: 0, golpeT: 1, gesto: 0 }; });      // quem trabalha com ele também luta
  diz('raide', { n, lado: L9 });
}
/* Capítulo 5: quatro grupos, um por cada portão. Quem sabe os pontos cardeais chega primeiro */
function comecaQuatro() { comecaRaide(1, ORDEM_Q[0]); Object.assign(M.raide, { quatro: 1, plano: ORDEM_Q.map(l => [l]), levas: 4, quantos: 5, tipos: ['faca', 'faca', 'tocha', 'arco', 'faca', 'bomba', 'faca', 'escudo', 'tocha'], espera: 2.4 }); }
/* Escolhe uma casa por arder, das mais perto do portão por onde entraram */
const alvoCasa = (R, l) => { const P = PORTAS[l || R.lado], c = R.alvos.filter(p => !p.ardido).sort((a, b) => dist(a, P) - dist(b, P)); return R.arderam >= MAX_ARDE(R.n) ? null : escolhe(c.slice(0, 3)) || null; };
const TEMPO_ARDE = 7;                                               // segundos que uma casa aguenta com alguém a deitar-lhe fogo
function passoRaide(dt) {
  const R = M.raide, vivos = M.monstros.filter(m => m.ladraoVila);
  for (const m of vivos) {
    if (m.cerco) continue; const l = m.porL || R.lado, P = PORTAS[l], fechada = temMuro() && R.portas[l] > 0;
    if (fechada && !m.voa && !dentroV(m)) { if (m.saque !== R.bate[l]) { m.saque = R.bate[l]; m.saqueia = false; } if (!m.alerta && !(m.nasce > 0) && Math.hypot(m.x - P.x, m.y - P.y) < 84) { R.portas[l] -= dt * (1 + 0.13 * J.fechadas) * (m.tocha ? 1.5 : 1); m.bateP = (m.bateP || 0) + dt; if (m.bateP > 0.8) { m.bateP = 0; diz('batePorta', { x: P.x, y: P.y, m }); } if (R.portas[l] <= 0) { R.portas[l] = 0; diz('portaCai', { l, x: P.x, y: P.y }); } } continue; }
    if (!m.saque || m.saque.porta || m.saque.ardido || (m.saque.k && R.arderam >= MAX_ARDE(R.n))) { if (m.saque && m.saque.k && !m.saque.ardido) m.saque.fogo = 0; m.saque = alvoCasa(R, l) || { x: entre(-90, 90), y: entre(40, 130), praca: 1 }; m.saqueia = false; }
    if (m.saqueia && m.saque.k && !m.saque.ardido) { m.saque.fogo += dt / TEMPO_ARDE * (m.tocha ? 1.3 : 1); if (m.saque.fogo >= 1) { m.saque.ardido = true; R.arderam++; J.vila.danos[m.saque.k] = 1; diz('ardeu', { p: m.saque }); } }
  }
  if (vivos.length) return; R.espera -= dt; if (R.espera > 0) return;
  if (R.leva >= R.levas && R.cerco && !R.chefe) { R.chefe = 1; chefeDoCerco(); return; }
  if (R.leva >= R.levas) { acabaRaide(); return; }
  R.lados = R.plano[R.leva % R.plano.length]; R.lado = R.lados[0]; R.leva++; R.espera = 1.4; diz('leva', { n: R.leva, de: R.levas, lados: R.lados });
  const total = R.quantos + (R.leva > 1 ? 1 : 0) + (R.lados.length > 1 ? 1 : 0); let j = 0; for (const l of R.lados) { const P = PORTAS[l], n = R.lados.length < 2 ? total : l === R.lado ? Math.ceil(total * (R.lados.length > 2 ? 0.34 : 0.6)) : Math.floor(total * (R.lados.length > 2 ? 0.22 : 0.4)); for (let k = 0; k < n; k++) { const t = (k - (n - 1) / 2) * 44 + entre(-14, 14), f = 172 + entre(-16, 16) + (k % 2) * 22, tp = !J.obras.muralha && R.n > 2 && j % 3 === 2 ? (j++, 'tocha') : R.tipos[(j++ + R.leva) % R.tipos.length], toch = tp === 'tocha', m = criarBicho(toch ? 'faca' : tp, nivelRaide(), P.x + P.nx * f + -P.ny * t, P.y + P.ny * f + P.nx * t, { ladraoVila: true, porL: l, tocha: toch, visao: toch ? 0 : 190, nasce: 0.3 + k * 0.12 }); if (toch) { m.vel *= 1.3; m.vida = m.vidaMax *= 0.8; } } }
}
function acabaRaide() {
  const R = M.raide, V = J.vila, salvos = R.alvos.filter(p => !p.ardido).length, queimou = R.alvos.filter(p => p.ardido).map(p => p.k); if (R.portaMax) for (const l of NOMES_L) V.lados[l].v = lim(R.portas[l] / R.portaMax, 0, 1);
  M.raide = null; M.amigos = []; M.elemental = null; for (const p of M.gente) { p.fora = false; p.abrigo = null; p.alvo = { x: p.cx, y: p.cy }; } for (const s of M.tropa) s.caido = false; for (const p of M.predios) if (!p.ardido) p.fogo = 0;
  J.raides = Math.max(J.raides, R.n); J.ultRaide = J.tempo; if (R.n > 2) V.nAt++; if (V.aberta && podeAtacar()) marcaAtaque(); maisAlegria(queimou.length ? -6 * queimou.length : 10); V.ult = { l: R.lado, joga: 1, queimou };
  diz(R.cerco ? 'cercoFim' : R.quatro ? 'quatroFim' : 'raideFim', { n: R.n, salvos, total: R.alvos.length, queimou, lado: R.lado });
}
