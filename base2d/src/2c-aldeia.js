/* =====================================================================
   2c. A ALDEIA NO MUNDO: mapa, vizinhos que andam, soldados, amigos e
   ataques dos bandidos  (aqui também não se desenha)
   ===================================================================== */
const LUGARES = {
  torre: { x: 0, y: -196 }, casa: { x: -165, y: 205 }, forja: { x: 178, y: 190 }, botica: { x: -262, y: -20 }, muralha: { x: 0, y: 560 }, arena: { x: 262, y: -38 },
  horta: { x: -640, y: -92 }, quinta: { x: -640, y: 318 }, escola: { x: -500, y: -262 }, mercado: { x: 560, y: 96 }, armaria: { x: 540, y: -200 }, quartel: { x: 640, y: 292 },
  povo: { x: -182, y: -204 }, jardim: { x: 188, y: -214 }, poco: { x: 0, y: -10 },
};
const CANTEIROS = Array.from({ length: 15 }, (_, k) => ({ x: -502 - (k % 5) * 82, y: -10 + (k / 5 | 0) * 78 }));      // três filas de cinco, a começar do lado da vila
const CURRAL = { x0: -776, x1: -506, y0: 356, y1: 480 }, meioCurral = { x: (CURRAL.x0 + CURRAL.x1) / 2, y: (CURRAL.y0 + CURRAL.y1) / 2 };
const PARADA = k => ({ x: 548 + (k % 5) * 44, y: 356 + (k / 5 | 0) * 46 });               // onde cada soldado fica em formatura
/* As fendas ficam do lado de fora da muralha: passa-se pelo portão norte. O Coração fica a sul */
const PORTAIS_XY = [[-330, -590], [-130, -650], [130, -650], [330, -590], [0, -748], [-640, -590], [640, -590], [0, 735]];
/* raio = até onde passeia; quando = a partir de que altura da história aparece */
const PESSOAL = [
  { quem: 'mestra', x: 78, y: -162, nivel: 45, raio: 0 }, { quem: 'ferreira', x: 92, y: 250, nivel: 8, raio: 34 }, { quem: 'guarda', x: 66, y: 478, nivel: 6, raio: 0 }, { quem: 'menina', x: -70, y: 74, nivel: 1, raio: 78 },
  { quem: 'avo', x: -430, y: 24, nivel: 6, raio: 22 }, { quem: 'padeiro', x: 440, y: 160, nivel: 3, raio: 46 }, { quem: 'ines', x: -182, y: 26, nivel: 2, raio: 40, quando: () => J.ines === 1 }, { quem: 'princesa', x: -182, y: 26, nivel: 18, raio: 46, quando: () => J.ines === 3 },
  { quem: 'kiala', x: -446, y: 392, nivel: 5, raio: 34, quando: () => J.fechadas >= 1 }, { quem: 'nzinga', x: -404, y: -196, nivel: 30, raio: 38, quando: () => J.fechadas >= 1 }, { quem: 'cacador', x: 330, y: 372, nivel: 8, raio: 60, quando: () => J.fechadas >= 1 },
  { quem: 'marinheira', x: 420, y: -196, nivel: 10, raio: 48, quando: () => J.fechadas >= 1 }, { quem: 'gigante', x: 120, y: 74, nivel: 13, raio: 40, quando: () => J.fechadas >= 1 },
  { quem: 'mae', x: -222, y: 272, nivel: 4, raio: 34, quando: () => J.feitos.pais }, { quem: 'pai', x: -96, y: 282, nivel: 5, raio: 34, quando: () => J.feitos.pais },
];
/* A Mira monta uma banca ao pé do mercado, a partir do capítulo 5 */
PESSOAL.push({ quem: 'mira', x: 486, y: 222, nivel: 14, raio: 0, quando: () => !!(J.feitos.cap5v || J.feitos.cap5) });
const PLACA_XY = { x: -112, y: 128 };                                    // a placa com o nome da aldeia, no largo do poço
const CABRAS_XY = [[-1050, -120], [1050, 110], [-250, 690]];

const novoSoldado = k => ({ k, ...PARADA(k), t: Math.random() * 6, vira: -1, anda: 0, arco: k % 3 === 2, vida: 9, caido: false, golpeT: Math.random(), gesto: 0 });
const novoBicho = a => ({ a, x: entre(CURRAL.x0 + 26, CURRAL.x1 - 26), y: entre(CURRAL.y0 + 22, CURRAL.y1 - 12), t: Math.random() * 9, vira: Math.random() < 0.5 ? -1 : 1, anda: 0, espera: entre(0, 3), alvo: null });
const cabrasSoltas = () => (estadoM('cabras') === 1 && J.cabrasF ? CABRAS_XY.map(([x, y], k) => ({ x, y, k, t: k })).filter(c => !J.cabrasF[c.k]) : []);
const ARVORES_V = [[-338, -140, 25], [462, 520, 24], [80, 330, 24], [-66, 336, 22], [-745, -290, 26], [715, -320, 27], [850, 120, 26], [845, -230, 25], [250, 300, 22], [-860, -130, 25], [396, -330, 24], [-420, 510, 22], [790, 200, 24], [-810, 300, 24],
  [-1070, 40, 27], [-1050, -330, 26], [-900, -590, 28], [-1010, 470, 27], [-760, 680, 26], [-470, 740, 25], [-300, 660, 24], [250, 690, 25], [520, 730, 27], [830, 650, 26], [1050, 380, 27], [1070, -240, 26], [910, -580, 27], [460, -560, 24], [-470, -550, 24], [230, -770, 25], [-230, -770, 25], [780, -700, 26], [-790, -720, 26], [1020, 560, 25], [-1080, 250, 25]];
function criarVila() {
  const m = base(-1, 1180, 860, 3); M = m; m.entrada = { x: 0, y: 150 }; m.renasce = { ...m.entrada }; Object.assign(m.luis, { x: 0, y: 150 });
  arrumaHorta(); const D9 = J.vila.danos, predio = (k, x, y, op) => ({ x, y, k, fogo: 0, ardido: !!D9[k], ...op });
  m.predios = ['casa', 'forja', 'botica', 'escola', 'mercado', 'armaria', 'quartel', 'quinta', 'horta'].filter(k => k === 'botica' || J.obras[k] || obraAberta(k)).map(k => predio(k, LUGARES[k].x, LUGARES[k].y)); if (J.vila.aberta) m.predios.push(predio('povo', LUGARES.povo.x, LUGARES.povo.y));
  m.casas = [{ x: -385, y: 250, v: 0 }, { x: 392, y: 262, v: 1 }, { x: -372, y: 105, v: 2 }, { x: 412, y: 40, v: 0 }]; m.predios.push(...m.casas.map((c, k) => predio('vizinho' + k, c.x, c.y, { v: c.v })), ...LARES.slice(0, J.vila.casas).map((c, k) => predio('lar' + k, c.x, c.y, { v: c.v })));
  for (const c of m.predios) poeObstPredio(c);
  m.obst.push({ x: PLACA_XY.x, y: PLACA_XY.y - 2, r: 11, tipo: 'nada' }); if (temAcademia()) for (const s of [-46, 46]) m.obst.push({ x: ARCO_A.x + s, y: ARCO_A.y - 2, r: 13, tipo: 'nada' });
  m.obst.push({ x: 0, y: -10, r: 25, tipo: 'poco', v: 0 }, { x: 0, y: LUGARES.torre.y - 12, r: 46, tipo: 'nada' }); if (J.vila.jardim) m.obst.push({ x: LUGARES.jardim.x, y: LUGARES.jardim.y - 4, r: 22, tipo: 'nada' });
  for (const [x, y, r] of ARVORES_V) m.obst.push({ x, y, r, tipo: 'arvore', v: (Math.abs(x * 7 + y * 3) % 1000) / 1000 });
  m.gente = PESSOAL.filter(p => !p.quando || p.quando()).map(p => ({ ...p, cx: p.x, cy: p.y, t: Math.random() * 9, vira: 1, anda: 0, humor: 'calmo', espera: entre(1, 4), alvo: null, ola: 0, fora: false }));
  if (J.feitos.pais) { m.amigo = { x: 268, y: 394 }; m.obst.push({ x: 268, y: 388, r: 46, tipo: 'nada' }); }
  m.portais = PORTAIS_XY.slice(0, Math.max(4, portaisAbertos())).map(([x, y], i) => ({ x, y, i, r: 30 })); if (m.portais[TORRE]) m.obst.push({ x: 0, y: PORTAIS_XY[TORRE][1] - 28, r: 44, tipo: 'nada' });
  m.tropa = Array.from({ length: J.tropa }, (_, k) => novoSoldado(k));
  m.bichosV = Object.keys(ANIMAIS).flatMap(a => Array.from({ length: J.bichos[a] || 0 }, () => novoBicho(a)));
  m.cabras = cabrasSoltas();
  m.fonte = { x: 0, y: 40, r: 30, t: 0, poco: true };
  m.muro = fazMuro(); for (const t of m.muro.torres) if (J.obras.muralha) m.obst.push({ x: t.x, y: t.y, r: 21, tipo: 'nada', torre: 1 }); m.guardas = []; poeGuardas(); m.povo = []; poePovo();
  const rnd = semente(5); for (let k = 0; k < 380; k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B; if (livre(m, x, y, 12) && !(x < -455 && y > -70 && y < 490 && x > -910) && Math.abs(muroEm(x, y).d) > 30) m.enfeites.push({ x, y, v: rnd(), e: 0.7 + rnd() * 0.6 }); }
  return m;
}

/* ---------- Os vizinhos: passeiam, cumprimentam, e quando há perigo fogem para casa ---------- */
function passoGente(dt) {
  const L = M.luis;
  for (const p of M.gente) {
    p.t += dt; if (p.fora) continue; const vai = (x, y, v) => { const d = Math.hypot(x - p.x, y - p.y) || 1; p.x += (x - p.x) / d * Math.min(d, v * dt); p.y += (y - p.y) / d * Math.min(d, v * dt); if (Math.abs(x - p.x) > 2) p.vira = x < p.x ? -1 : 1; p.anda = 1; return d; };
    if (M.raide) {                                                  // o guarda fica; os outros escondem-se
      if (p.quem === 'guarda') { p.humor = 'raiva'; continue; } p.humor = 'medo'; if (!p.abrigo) p.abrigo = M.predios.filter(q => q.k !== 'horta').sort((a, b) => dist(a, p) - dist(b, p))[0]; if (vai(p.abrigo.x, p.abrigo.y + 22, 135) < 12) { p.fora = true; p.anda = 0; } continue;
    }
    p.humor = 'calmo'; const d = dist(p, L); if (d < 92) { p.anda = 0; p.vira = L.x < p.x ? -1 : 1; if (!p.ola) { p.ola = 1; diz('ola', { p }); } continue; } if (d > 300) p.ola = 0;
    if (p.alvo) { if (vai(p.alvo.x, p.alvo.y, 36) < 3) { p.alvo = null; p.espera = entre(1.4, 5); } } else { p.anda = 0; p.espera -= dt; if (p.espera <= 0 && p.raio) { const a = Math.random() * TAU, r = Math.random() * p.raio, x = p.cx + Math.cos(a) * r, y = p.cy + Math.sin(a) * r * 0.7; p.espera = 0.4; if (livre(M, x, y, 15)) p.alvo = { x, y }; } }
  }
  for (const b of M.bichosV) {
    b.t += dt; if (b.alvo) { const d = dist(b, b.alvo); if (d < 4) { b.alvo = null; b.espera = entre(1, 5); } else { b.x += (b.alvo.x - b.x) / d * 24 * dt; b.y += (b.alvo.y - b.y) / d * 24 * dt; b.vira = b.alvo.x < b.x ? -1 : 1; } b.anda = 1; } else { b.anda = 0; b.espera -= dt; if (b.espera <= 0) b.alvo = { x: entre(CURRAL.x0 + 26, CURRAL.x1 - 26), y: entre(CURRAL.y0 + 22, CURRAL.y1 - 12) }; }
  }
  for (const c of M.cabras) { c.t += dt; if (dist(c, L) < 46) { c.foi = true; J.cabrasF[c.k] = 1; diz('cabra', { x: c.x, y: c.y }); conta1('cabras', '', 1); } } M.cabras = M.cabras.filter(c => !c.foi);
  // colhe-se a passar por cima; os ovos e o leite apanham-se ao chegar ao curral
  if (!M.raide) { for (let k = 0; k < canteiros(); k++) if (Math.hypot(L.x - CANTEIROS[k].x, L.y - CANTEIROS[k].y) < 44) colhe(k); passoSemear(); if (Math.hypot(L.x - meioCurral.x, (L.y - meioCurral.y) * 1.4) < 190) for (const a in ANIMAIS) if (J.prontos[a] > 0) { const n = J.prontos[a]; J.prontos[a] = 0; guardaBem(ANIMAIS[a].da, n); diz('recolheu', { a, b: ANIMAIS[a].da, n }); } }
}

/* ---------- Soldados: formam no quartel e correm para os bandidos ---------- */
const forcaSoldado = () => (0.55 + 0.12 * J.obras.quartel) * (J.trab.guarda ? 1.5 : 1);
function passoTropa(dt) {
  const maus = M.raide && !J.tropaFome ? inimigos().filter(m => m.ladraoVila) : [], conta3 = new Map();
  for (const s of M.tropa) {
    s.t += dt; if (s.caido) continue; s.golpeT -= dt; if (s.gesto > 0) s.gesto -= dt; let al = null, md = 1e9; for (const m of maus) { const d = dist(m, s) + (conta3.get(m) || 0) * 90; if (d < md) { md = d; al = m; } } if (al) conta3.set(al, (conta3.get(al) || 0) + 1);
    const alvo = al || PARADA(s.k), alc = al ? (s.arco ? 190 : al.r + 24) : 5, d = dist(alvo, s) || 1;
    if (d > alc) { const v = (al ? 178 : 80) * dt, c = caminhoV(s, alvo.x, alvo.y, true) || alvo, d9 = dist(c, s) || 1; s.x += (c.x - s.x) / d9 * Math.min(v, d9); s.y += (c.y - s.y) / d9 * Math.min(v, d9); empurra(s, 9); trava(s, 9, true); s.anda = 1; if (Math.abs(alvo.x - s.x) > 3) s.vira = alvo.x < s.x ? -1 : 1; } else { s.anda = 0; if (!al) s.vira = -1; else s.vira = al.x < s.x ? -1 : 1; }
    if (al && d <= alc + 6 && s.golpeT <= 0) {
      s.golpeT = s.arco ? 1.25 : 0.85; s.gesto = 0.24; const f = forcaSoldado(); if (s.arco) M.tiros.push({ x: s.x, y: s.y - 22, vx: (al.x - s.x) / d * 330, vy: (al.y - s.y) / d * 330, r: 7, bala: 'flecha', bem: true, vida: 1.4, alvo: al, mult: 1.5 * f }); else { fereBicho(al, 1.7 * f, { dx: al.x - s.x, dy: al.y - s.y, leve: true }); if (M.parado) return; if (!al.morto && Math.random() < 0.16) { s.vida--; if (s.vida <= 0) { s.caido = true; diz('soldadoCai', { s }); } } }
    }
  }
}

/* ---------- O amigo que vai com ele ---------- */
function chamaAmigo() { chamaElemental(); if (J.amigo === 'darian' && darianFora()) J.amigo = null; const q = J.amigo, A = AMIGOS[q]; M.amigos = A && amigosDe().includes(q) ? [{ q, x: M.luis.x - 40, y: M.luis.y + 14, vira: 1, t: 0, anda: 0, golpeT: 1, gesto: 0 }] : []; }
const postoAmigo = c => { const ls = M.raide.lados, P = PORTAS[ls[Math.max(0, M.amigos.indexOf(c)) % ls.length]], s = amigoF(c.q).longe ? -44 : 44; return { x: P.x - P.nx * 70 + -P.ny * s, y: P.y - P.ny * 70 + P.nx * s }; };
function passoAmigos(dt) {
  const L = M.luis;
  for (const c of M.amigos) {
    const A = amigoF(c.q); c.t += dt; c.golpeT -= dt; if (c.gesto > 0) c.gesto -= dt; let al = null, md = M.raide ? 1200 : 270; for (const m of inimigos()) { if (m.esc || !(m.alerta || m.preso || M.raide)) continue; const d = dist(m, c) - m.r; if (d < md && (M.raide || dist(m, L) < 340)) { md = d; al = m; } }
    if (!M.raide && dist(c, L) > 620) { c.x = L.x - 40; c.y = L.y + 12; } const alvo = al || (M.raide ? postoAmigo(c) : { x: L.x - L.vira * 42, y: L.y + 12 }), alc = al ? (A.longe ? A.longe : al.r + (A.alc || 26)) : 16, d = dist(alvo, c) || 1;
    if (d > alc) { const v = Math.min(al ? A.vel || 190 : 260, d * 5) * dt, w = M.i < 0 && caminhoV(c, alvo.x, alvo.y, true) || alvo, d9 = dist(w, c) || 1; c.x += (w.x - c.x) / d9 * Math.min(v, d9); c.y += (w.y - c.y) / d9 * Math.min(v, d9); empurra(c, 9); trava(c, 9, true); prende(M, c, 16); c.anda = 1; } else c.anda = 0; if (Math.abs(alvo.x - c.x) > 4) c.vira = alvo.x < c.x ? -1 : 1; if (M.anel) { const e2 = dist(c, M.anel); if (e2 > M.anel.r - 16) { c.x = M.anel.x + (c.x - M.anel.x) / e2 * (M.anel.r - 16); c.y = M.anel.y + (c.y - M.anel.y) / e2 * (M.anel.r - 16); } }
    if (A.cura && al && L.vida < vidaMax() * 0.75 && L.vida > 0) L.vida = Math.min(vidaMax(), L.vida + A.cura * dt);
    if (al && d <= alc + 6 && c.golpeT <= 0) { c.golpeT = A.cad; c.gesto = 0.26; if (A.bala) M.tiros.push({ x: c.x, y: c.y - 20, vx: (al.x - c.x) / d * 340, vy: (al.y - c.y) / d * 340, r: 7, bala: A.bala, bem: true, vida: 1.3, alvo: al, mult: A.mult, el: A.cura ? 'luz' : null }); else { fereBicho(al, A.mult, { dx: al.x - c.x, dy: al.y - c.y, leve: A.mult < 1.5 }); if (M.parado) return; } }
  }
}

/* ---------- O que se pode fazer em cada sítio da vila ---------- */
const PERTO_OBRA = { horta: [0, 30, 58], quinta: [0, 34, 66], mercado: [0, 34, 74], armaria: [0, 32, 68], quartel: [0, 32, 72], escola: [0, 32, 68], casa: [0, 30, 62], forja: [0, 30, 62], botica: [0, 30, 62], povo: [0, 32, 70] };
const LETREIRO_OBRA = { povo: 'Povo', horta: 'Horta', quinta: 'Quinta', mercado: 'Vender', armaria: 'Armas', quartel: 'Tropa', escola: 'Aulas', botica: 'Poções' };
function contextoVila(op) {
  const L = M.luis; if (!J.feitos.treino) return; op.push([dist(PLACA_XY, L) - 46, 'Placa', { t: 'placaV' }]); if (temAcademia()) op.push([Math.hypot(ARCO_A.x - L.x, ARCO_A.y + 14 - L.y) - 78, 'Academia', { t: 'arcoA' }]);
  op.push([Math.hypot(LUGARES.torre.x - L.x, LUGARES.torre.y + 36 - L.y) - 56, 'Subir', { t: 'torre' }]); for (const p of M.gente) if (!p.fora) op.push([dist(p, L) - 56 - (missoesDe(p.quem).length ? 10 : 0), 'Falar', { t: 'gente', p }]); if (M.amigo) op.push([dist(M.amigo, L) - 92, 'Falar', { t: 'gente', p: { quem: 'dragaoL' } }]);
  for (const p of M.povo) if (!p.fora && p.quer) op.push([dist(p, L) - 62, p.quer.t === 'doente' ? 'Curar' : 'Ajudar', { t: 'pedido', p }]);
  for (const k of TODAS_OBRAS) { if (!obraAberta(k) || !PERTO_OBRA[k]) continue; const [dx, dy, r] = PERTO_OBRA[k], q = J.vila.danos[k]; op.push([Math.hypot(LUGARES[k].x + dx - L.x, LUGARES[k].y + dy - L.y) - r, q ? 'Erguer' : J.obras[k] && LETREIRO_OBRA[k] ? LETREIRO_OBRA[k] : 'Obras', { t: q ? 'arranja' : 'obra', k }]); }
  for (const p of M.predios) if (p.ardido && !TODAS_OBRAS.includes(p.k)) op.push([Math.hypot(p.x - L.x, p.y + 30 - L.y) - 60, 'Erguer', { t: 'arranja', k: p.k }]);
  if (J.vila.aberta && !J.vila.danos.povo) op.push([Math.hypot(LUGARES.povo.x - L.x, LUGARES.povo.y + 32 - L.y) - 70, 'Povo', { t: 'povo' }]);
  for (const l of NOMES_L) { const P = PORTAS[l], t = (L.x - P.x) * -P.ny + (L.y - P.y) * P.nx; if (Math.abs(t) > 30) op.push([Math.hypot(P.x - L.x, P.y - L.y) - 96, 'Muralha', { t: 'forte', l }]); }
  if (!M.saco) for (let k = 0; k < canteiros(); k++) if (vazio(k)) op.push([Math.hypot(L.x - CANTEIROS[k].x, L.y - CANTEIROS[k].y) - 40, 'Semear', { t: 'semear', k }]);
  if (J.feitos.arena) op.push([dist(LUGARES.arena, L) - 60, 'Lutar', { t: 'arena' }]); for (const p of M.portais) if (p.i < J.fechadas && p.i !== TORRE && p.i !== CORACAO) op.push([Math.hypot(p.x - L.x, p.y + 26 - L.y) - 48, 'Explorar', { t: 'explora', i: p.i }]);
}
