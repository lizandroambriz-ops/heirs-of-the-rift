/* =====================================================================
   2d. A SEGUNDA PARTE NO MUNDO: a cela, o elemental, os dragões que ajudam,
   o cerco à vila e o Coração das Fendas  (aqui também não se desenha)
   ===================================================================== */
Object.assign(ARMAS_M, { ancora: { cad: 0.8, larg: 0.44, mult: 2.7, fura: 99, vel: 1, longe: 0.5 }, lanca: { cad: 0.36, larg: 0.08, mult: 1.3, fura: 99, vel: 2, longe: 1 } });
/* Quantos portais já se veem na vila. Os novos só aparecem quando a história lá chega */
const portaisAbertos = () => (J.fechadas <= TORRE ? J.fechadas + 1 : J.fechadas === MAR ? (J.sangue ? 6 : 5) : J.fechadas === TEMPESTADE ? (J.elemental ? 7 : 6) : J.feitos.cerco ? 8 : 7);

/* ---------- Desafio dos múltiplos: rebentar só as bolhas certas ---------- */
function novasBolhas(d) {
  d.q = perguntaMultiplos(M.i); d.espera = 0.35;
  M.objs = d.q.bolhas.map(([v, certo], k) => ({ tipo: 'bolha', valor: v, certo, a: k / 7 * TAU, R: k % 2 ? 66 : 122, vel: (k % 2 ? 0.34 : -0.22) * (1 + d.ronda * 0.35), x: 0, y: 0, r: 19, t: Math.random() * 6, bate: o => {
    if (d.espera > 0) return;
    if (!o.certo) { afina('matematica', false); d.espera = 0.7; rodaDe(o.x, o.y, 6); erra(o); return; }
    M.objs = M.objs.filter(q => q !== o); acertou('matematica', o.x, o.y); d.q.faltam--; diz('bolha', { x: o.x, y: o.y }); if (d.q.faltam) return;
    d.ronda++; M.objs = []; diz('certo', { x: o.x, y: o.y, n: d.ronda }); d.q = null; if (d.ronda >= d.rondas) acabaDesafio(); else setTimeoutJogo(0.9, () => M.desafio === d && novasBolhas(d));
  } })); mexeBolhas(d, 0);
}
function mexeBolhas(d, dt) { for (const o of M.objs) if (o.tipo === 'bolha') { o.a += o.vel * dt; o.x = d.b.x + Math.cos(o.a) * o.R; o.y = d.b.y + Math.sin(o.a) * o.R * 0.92; } }

/* ---------- Meio dragão: ao esquivar deixa fogo no chão ---------- */
function fogoNosPes() { const L = M.luis, el = coresD().includes(J.corD) ? J.corD : 'fogo'; diz('chamaEsq', { x: L.x, y: L.y, el }); for (const m of inimigos()) if (dist(m, L) < m.r + 62) { fereBicho(m, 1.1, { dx: m.x - L.x, dy: m.y - L.y, el, leve: true }); if (M.parado) return; } }

/* ---------- O elemental: anda à volta dele e luta sozinho ---------- */
function chamaElemental() { M.elemental = J.elemental ? { x: M.luis.x + 36, y: M.luis.y + 6, t: 0, golpeT: 1, escT: 7, gesto: 0, vira: 1 } : null; }
function passoElemental(dt) {
  const c = M.elemental, q = J.elemental, E9 = ELEMENTAIS[q], L = M.luis; c.t += dt; c.golpeT -= dt; if (c.gesto > 0) c.gesto -= dt;
  const a = c.t * 0.9, k = 1 - Math.exp(-dt * 5); c.x += (L.x + Math.cos(a) * 42 - c.x) * k; c.y += (L.y + 4 + Math.sin(a) * 20 - c.y) * k; if (c.gesto <= 0) c.vira = L.vira;
  if (q === 'terra') { c.escT -= dt; if (c.escT <= 0 && !L.pedraE) { L.pedraE = true; c.escT = 14; diz('escudoPedra', {}); } }
  if (c.golpeT > 0 || L.vida <= 0) return; let al = null, md = 275; for (const m of inimigos()) { if (m.esc || !(m.alerta || m.preso || M.raide)) continue; const d = dist(m, c) - m.r; if (d < md) { md = d; al = m; } } if (!al) return;
  c.golpeT = E9.cad; c.gesto = 0.3; c.vira = al.x < c.x ? -1 : 1; const el = q === 'infinito' ? contraQue(elemDe(al))[0] || null : E9.el, mult = q === 'terra' ? 2.5 : q === 'raio' ? 1.9 : 1.75;
  diz('elemental', { q, el, x0: c.x, y0: c.y - 24, x: al.x, y: al.y - 14 }); if (q === 'terra' && !chefao(al)) al.tonto = Math.max(al.tonto, 0.9); fereBicho(al, mult, { dx: al.x - c.x, dy: al.y - c.y, el, leve: true });
}

/* ---------- Os dragões amigos passam a voar e ajudam ---------- */
const AJUDA_BESTA = [[0, 8], [4, 6], [3, 5], [2, 1, 7]];               // em cada fase vêm os dragões do elemento certo
function pedeSocorro(m) { M.socorro = { ks: AJUDA_BESTA[lim((m.fase || 1) - 1, 0, 3)], t: 0, foi: 0, m }; }
function passoSocorro(dt) {
  const s = M.socorro, j = s.foi; s.t += dt;
  if (j < s.ks.length && s.t > 0.62 + j * 0.5) {
    s.foi++; const al = s.m && !s.m.morto ? s.m : inimigos().sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0]; if (al) {
      diz('socorro', { k: s.ks[j], x: al.x, y: al.y }); const el = contraQue(elemDe(al))[0] || null;
      if (al.esp === 'besta' && !s.meu) { al.vida = Math.max(1, al.vida - al.vidaMax * 0.022); al.dor = 0.2; diz('golpe', { m: al, num: 60, forte: true }); M.luis.vida = Math.min(vidaMax(), M.luis.vida + vidaMax() * 0.1); }
      else for (const m of inimigos()) if (dist(m, al) < 96 + m.r) { fereBicho(m, (chefao(m) ? 4.6 : 7) * (s.f || 1), { dx: m.x - al.x, dy: m.y - al.y, el, leve: true }); if (M.parado) return; }
    }
  }
  if (s.t > 1.5 + s.ks.length * 0.5) M.socorro = null;
}

/* ---------- A cela dos nove dragões, no fundo do castelo ---------- */
function criarCela() {
  const m = base(3, 450, 480, 23), rnd = semente(23); M = m; m.dz = 4; m.cela = { fase: 'espera', leva: 0, foram: [] }; m.grade = { x: 0, y: -268 }; m.passeio = true;
  m.entrada = { x: 0, y: 330 }; m.renasce = { ...m.entrada }; m.toca = { x: 0, y: 9999, r: 1 }; m.meio = { x: 0, y: 9999, r: 1 }; m.fonte = { x: -190, y: 330, r: 26, t: 0 }; m.saida = { x: 190, y: 336, r: 30 };
  for (let x = -270; x <= 270; x += 54) m.obst.push({ x, y: -262, r: 38, tipo: 'nada' });
  for (const [x, y] of [[-370, -60], [372, -40], [-352, 150], [356, 160]]) m.obst.push({ x, y, r: 28, tipo: 'grande', v: rnd() }); for (const [x, y] of [[-320, 268], [318, 262], [-396, 40], [398, 60]]) m.obst.push({ x, y, r: 11, tipo: 'pote', v: rnd() });
  for (let k = 0; k < 54; k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B; if (livre(m, x, y, 14)) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.6 }); }
  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.invul = 1.5; return m;
}
const GOLPES_NOVE = [['leque', 'salta', 'roda'], ['rasante', 'raios1'], ['feixe', 'tiro3'], ['investe', 'onda'], ['bolhas', 'rasante'], ['roda', 'salta'], ['bolaNeve', 'tiro3'], ['some', 'corte2'], ['salta', 'tiro3']];
GOLPES.raios1 = { ...GOLPES.raios, n: 3, dano: 15 };
/* Lutar com os nove: vêm três de cada vez, e o Sol fica para o fim */
function comecaNove() { const C2 = M.cela; C2.fase = 'luta'; C2.espera = 0.5; C2.veio = undefined; M.anel = { x: 0, y: 40, r: 238 }; const L = M.luis; L.invul = 1.4; const d = dist(L, M.anel); if (d > 200) { L.x = (L.x - 0) / d * 190; L.y = 40 + (L.y - 40) / d * 190; } }
function passoCela(dt) {
  const C2 = M.cela; if (C2.fase !== 'luta' || M.monstros.some(m => m.preso)) return; C2.espera -= dt; if (C2.espera > 0) return;
  if (C2.leva >= 3) { C2.fase = 'fim'; M.anel = null; M.tiros = []; M.marcas = []; M.ondas = []; diz('nove', {}); return; }
  if (C2.veio === C2.leva) { C2.leva++; C2.espera = 1; if (C2.leva < 3) diz('leva', { n: C2.leva + 1, de: 3 }); return; }
  const cansaco = 1 - Math.min(7, M.azar) * 0.075;                  // cada vez que ele cai, os dragões voltam mais cansados
  C2.veio = C2.leva; C2.espera = 0.4; LEVAS_NOVE[C2.leva].filter(k => !C2.foram.includes(k)).forEach((k, j) => { const N = NOVE[k], sol = k === 0; criarBicho('dragaoP', sol ? 46 : 43, (j - 1) * 120, -120 + (j === 1 ? -26 : 0), { nove: k, preso: true, alerta: true, nasce: 0.8, cd: entre(0.9, 2), cor: N.cor, luz: N.luz, elem: N.el, nome: `Dragão ${['Terra', 'Água'].includes(N.nome) ? 'da' : 'do'} ${N.nome || '?'}`, golpes: GOLPES_NOVE[k], r: sol ? 36 : k > 5 ? 26 : 30, vidaMax: (sol ? 66 : k > 5 ? 34 : 42) * dif().vida * dureza() * cansaco, murro: cansaco }); });
}

/* ---------- O cerco: o Barão volta, feito de sombra ---------- */
function comecaCerco() {
  comecaRaide(Math.max(3, J.raides)); const R = M.raide; R.cerco = true; R.levas = 4; R.quantos = 11 + Math.ceil(J.tropa / 4); R.dragaoT = 6; R.plano = [['S'], ['O', 'L'], ['N', 'S'], ['S', 'O', 'L', 'N']]; R.tipos = ['faca', 'centelha', 'arco', 'tubarao', 'escudo', 'olho', 'bomba', 'armadura', 'faca', 'aguia', 'espectro', 'escudo']; if (juntaCampeoes()) R.quantos += 4; chamaElemental();
}
function chefeDoCerco() {
  M.raide.lado = 'S'; M.raide.lados = ['S']; const P = PORTAS.S; if (temMuro()) { M.raide.portas.S = 0; diz('portaCai', { l: 'S', x: P.x, y: P.y, chefe: 1 }); } const m = criarBicho('baraoS', J.feitos.cap16 ? nivelCap(74, 4, 3) : 68, P.x - P.nx * 70, P.y - P.ny * 70, { cerco: true, ladraoVila: true, alerta: true, nome: 'Barão das Sombras', golpes: ['corte2', 'some', 'leque', 'gira'], vidaMax: 470 * dif().chefe, murro: 0.95, cd: 1.6, nasce: 0.8 }); m.saque = alvoCasa(M.raide); M.raide.boss = m; M.chefe = m; M.tiros = []; diz('chefe', { m });
}
function passoCerco(dt) {
  const R = M.raide, b = R.boss; if (b && !b.morto && M.chefe !== b && M.monstros.includes(b)) { M.chefe = b; b.vidaMax *= 0.9; b.vida = b.vidaMax; b.murro *= 0.9; }      // quem cai e volta encontra-o mais cansado
  R.dragaoT -= dt; if (R.dragaoT <= 0 && !M.socorro) { const l = M.monstros.filter(m => m.ladraoVila && vivo(m)); if (l.length) { R.dragaoT = 10; M.socorro = { ks: [inteiro(0, 8)], t: 0, foi: 0, m: escolhe(l) }; } }
}

/* ---------- O Coração das Fendas: a última arena ---------- */
function criarCoracao() {
  const F = FENDAS[CORACAO], m = base(CORACAO, 500, 540, F.semente), rnd = semente(F.semente);
  M = m; m.entrada = { x: 0, y: 420 }; m.renasce = { ...m.entrada }; m.toca = { x: 0, y: -40, r: 300 }; m.meio = { x: 0, y: 9999, r: 1 }; J.tenentes[CORACAO] = 1; m.fonte = { x: -220, y: 372, r: 26, t: 0 };
  for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + (k + 0.5) / 12 * TAU, b = bordaEm(m, a) - 58; if (Math.sin(a) > 0.8) continue; m.obst.push({ x: Math.cos(a) * b, y: Math.sin(a) * b, r: 28, tipo: 'grande', v: rnd() }); }
  for (const [x, y] of [[-130, 455], [135, 450], [-330, 250], [335, 245]]) m.obst.push({ x, y, r: 11, tipo: 'pote', v: rnd() });
  for (let k = 0; k < 70; k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B; if (livre(m, x, y, 14)) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.6 }); }
  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.invul = 1.5;
  m.guarda = criarBicho(F.guarda.esp, F.guarda.nivel, m.toca.x, m.toca.y - 90, { chefe: true, dorme: true, golpes: F.guarda.golpes, vidaMax: F.guarda.vida * dif().chefe, cria: F.guarda.cria, nome: F.guarda.nome, murro: F.guarda.murro }); return m;
}

function passoLonge(dt) {
  if (M.elemental) passoElemental(dt); if (M.parado) return; if (M.socorro) passoSocorro(dt); if (M.parado) return;
  if (M.desafio && M.desafio.tipo === 'multiplos') mexeBolhas(M.desafio, dt); if (M.cela) passoCela(dt); if (M.raide && M.raide.cerco) passoCerco(dt);
}
/* Os nove dragões dão-lhe três níveis cada um: nove vezes três são vinte e sete */
const DOBROS = 9, CADA_DRAGAO = 3;
