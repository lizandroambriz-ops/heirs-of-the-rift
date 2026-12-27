/* =====================================================================
   2. MUNDO: mapas, inimigos, luta e desafios  (aqui também não se desenha)
   ===================================================================== */
let contador = 0;

/* ---------- Terreno ---------- */
function bordaEm(m, ang) {
  const n = 3.2, c = Math.abs(Math.cos(ang)) / m.A, s = Math.abs(Math.sin(ang)) / m.B;
  const r = Math.pow(Math.pow(c, n) + Math.pow(s, n), -1 / n);
  return r * (1 + 0.03 * Math.sin(ang * 5 + m.fase) + 0.02 * Math.sin(ang * 11 + m.fase * 2));
}
function prende(m, e, raio) {
  const a = Math.atan2(e.y, e.x), b = bordaEm(m, a) - raio, d = Math.hypot(e.x, e.y);
  if (d > b) { e.x = Math.cos(a) * b; e.y = Math.sin(a) * b; return true; }
  return false;
}
function livre(m, x, y, raio) {
  if (Math.hypot(x, y) > bordaEm(m, Math.atan2(y, x)) - raio) return false;
  return m.obst.every(o => Math.hypot(o.x - x, o.y - y) > o.r + raio);
}
function espalha(m, rnd, quantos, tipos, rmin, rmax, folga, evita, lista) {
  lista = lista || m.obst;
  for (let i = 0; i < 1400 && quantos > 0; i++) {
    const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B, r = rmin + rnd() * (rmax - rmin);
    if (Math.hypot(x, y) > bordaEm(m, Math.atan2(y, x)) - r - 40) continue;
    if (evita.some(e => Math.hypot(e.x - x, e.y - y) < e.r + r)) continue;
    if (m.obst.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r + folga)) continue;
    if (lista !== m.obst && lista.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r + folga * 2)) continue;
    lista.push({ x, y, r, tipo: tipos[Math.floor(rnd() * tipos.length)], v: rnd() });
    quantos--;
  }
}
const novoCorpo = () => ({
  x: 0, y: 0, vx: 0, vy: 0, ex: 0, ey: 0, vira: 1, dx: 0, dy: 1, passo: 0, anda: 0, vida: vidaMax(), invul: 0, lento: 0, forte: 0,
  golpe: null, combo: 0, comboT: 0, fila: false, esq: null, esqCd: 0, cds: {}, armaCd: 0, recarga: 0, mira: 0, estrela: 0, gigante: 0, sopro: 0, soproT: 0, passoG: 0, dragao: 0, corD: 'fogo', cdsD: { sopro: 0, rugido: 0, mergulho: 0 }, soproD: 0, merg: null, alt: 0, efeito: {}, soma: 0, somaN: 0,
});
function base(i, A, B, fase) {
  return {
    i, A, B, fase, obst: [], lagos: [], enfeites: [], brechas: [], itens: [], monstros: [], tiros: [], marcas: [], ondas: [], armadilhas: [],
    grupos: [], objs: [], luis: novoCorpo(), entrada: { x: 0, y: 0 }, parado: null, fim: false, tempo: 0, pausaT: 0, azar: 0,
    desafio: null, anel: null, chefe: null, contexto: null, alma: null, fomeT: 12, avisoT: 0, pedras: [], clones: [], ventos: [], meteoros: [], paraT: 0, amigos: [],
  };
}

function criarFenda(i) {
  if (i === TORRE) return criarTopo(); if (i === CORACAO) return criarCoracao();
  const F = FENDAS[i], rnd = semente(F.semente), m = base(i, 760, 1080, F.semente), s = i % 2 ? -1 : 1, volta = i < J.fechadas;      // volta = já está fechada, vai só explorar
  M = m; m.passeio = volta; if (volta) m.saida = { x: 108 * s, y: m.B - 186, r: 30 };
  m.entrada = { x: 0, y: m.B - 170 };
  m.renasce = { ...m.entrada };
  m.toca = { x: 0, y: -m.B + 290, r: 222 };
  m.meio = { x: 0, y: 10, r: 205 };
  const feitas = J.brechas[i] || (J.brechas[i] = [0, 0, 0, 0]);
  m.brechas = [[-0.56, 0.44], [0.57, 0.2], [-0.56, -0.22], [0.5, -0.45]].map(([x, y], k) => ({ x: x * s * m.A, y: y * m.B, r: 24, k, tipo: F.desafios[k], fechada: volta || !!feitas[k], t: 9, raio: 172 }));
  const bau = { x: -0.73 * s * m.A, y: 105 }, canto = { x: 0.73 * s * m.A, y: -135 };
  m.fonte = { x: -92 * s, y: m.B - 205, r: 26, t: 0 };
  const jaFez = J.pedras[i] || (J.pedras[i] = [0, 0]);
  m.pedras = [[250, 640], [-50, -392]].map(([x, y], k) => ({ x: x * s, y, r: 20, k, tipo: PEDRAS[i][k], feita: !!jaFez[k], t: 9 }));
  const evita = [{ ...m.entrada, r: 165 }, { ...m.toca, r: 240 }, { ...m.meio, r: 214 }, { ...bau, r: 100 }, { ...canto, r: 112 }, { ...m.fonte, r: 70 }, ...m.brechas.map(b => ({ x: b.x, y: b.y, r: 184 })), ...m.pedras.map(b => ({ x: b.x, y: b.y, r: 92 }))];
  for (const q of m.pedras) m.obst.push({ x: q.x, y: q.y, r: 19, tipo: 'nada' });

  if (F.id === 'gelo') for (const [x, y, r] of [[60, 385, 96], [-235, 610, 84], [215, -240, 82], [-205, -505, 84]]) m.lagos.push({ x, y, r });
  if (F.id === 'mar') for (const [x, y, r] of [[70, 390, 100], [-240, 600, 88], [225, -235, 86], [-200, -510, 88], [330, 610, 64]]) m.lagos.push({ x, y, r, agua: true });
  if (F.id === 'fogo') espalha(m, rnd, 7, ['lava'], 38, 58, 92, evita);
  espalha(m, rnd, 15, ['grande'], 26, 35, 84, evita);
  espalha(m, rnd, 20, ['medio'], 17, 24, 74, evita);
  espalha(m, rnd, 18, ['pote'], 11, 12, 34, evita);

  // Armadilhas: avisam sempre antes de magoar
  const sitios = [];
  espalha(m, rnd, F.armadilha === 'lamina' ? 9 : 17, [F.armadilha], 32, 33, 26, evita.concat({ ...m.entrada, r: 240 }), sitios);
  for (const a of sitios) {
    const q = { tipo: a.tipo, x: a.x, y: a.y, r: a.r, f: rnd() * 3, t: 0, fase: 'dorme' };
    if (a.tipo === 'lamina') {
      const an = rnd() < 0.5 ? 0 : Math.PI / 2, L2 = 95; q.r = 19;
      q.x1 = a.x - Math.cos(an) * L2; q.y1 = a.y - Math.sin(an) * L2; q.x2 = a.x + Math.cos(an) * L2; q.y2 = a.y + Math.sin(an) * L2;
      if (!livre(m, q.x1, q.y1, 20) || !livre(m, q.x2, q.y2, 20)) continue;
    }
    m.armadilhas.push(q);
  }
  for (let k = 0; k < 170; k++) {
    const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B;
    if (livre(m, x, y, 14)) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.6 });
  }

  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.invul = 1.5;
  if (!J.baus[i]) {
    m.itens.push({ tipo: 'bau', x: bau.x, y: bau.y, r: 20, t: 0 });
    criarBicho(F.especies[2], F.nasce[1] + 3, bau.x + 70 * s, bau.y + 24, { elite: true });
  }
  m.canto = canto;
  if (i === 0) {                                                   // a jaula da Inês
    m.jaula = { x: canto.x, y: canto.y, r: 30, aberta: J.ines > 0 };
    m.obst.push({ x: canto.x, y: canto.y, r: 26, tipo: 'nada' });
    if (!m.jaula.aberta) for (const [a, b] of [[-80, 40], [10, 84], [-60, -58]]) criarBicho('faca', inteiro(2, 3), canto.x + a * s, canto.y + b, { jaula: true });
  } else if (F.espelho && !J.feitos['espelho' + i]) criarBicho('espelho', 1, canto.x, canto.y);

  // Grupos de inimigos espalhados pelo mapa: os fracos perto da entrada
  const lugares = [];
  espalha(m, rnd, 10, ['g'], 40, 41, 30, evita.map(e => ({ ...e, r: e.r + 8 })).concat({ ...m.entrada, r: 270 }), lugares);
  lugares.sort((a, b) => b.y - a.y);
  const ordem = ['crias', 'crias', 'misto', 'bando', 'misto', 'crias', 'veteranos', 'bando', 'misto', 'veteranos'];
  m.grupos = lugares.map((p, k) => ({ x: p.x, y: p.y, tipo: ordem[k], espera: 0 }));
  m.grupos.forEach(povoa);

  poeAchados(m, i, rnd); if (volta) return m;
  const g = criarBicho(F.guarda.esp, F.guarda.nivel, m.toca.x, m.toca.y - 30, { chefe: true, dorme: true, golpes: F.guarda.golpes, vidaMax: F.guarda.vida * dif().chefe, cria: F.guarda.cria, nome: F.guarda.nome, murro: F.guarda.murro || 1 });
  m.guarda = g;
  if (F.id === 'final') m.princesa = { x: m.toca.x, y: m.toca.y - 175 };
  return m;
}
/* Se alguém pediu para procurar coisas, elas estão espalhadas pela fenda */
function poeAchados(m, i, rnd) {
  for (const id of ativas()) { const [t, que, n] = MISSOES[id].alvo; if (t !== 'acha') continue; const falta2 = n - (J.missoes[id].n || 0), l = []; espalha(m, rnd, falta2, ['x'], 18, 19, 150, [{ ...m.entrada, r: 260 }, { ...m.toca, r: 250 }, { ...m.meio, r: 170 }], l); for (const p of l) m.itens.push({ tipo: 'achado', que, id, x: p.x, y: p.y, r: 16, t: Math.random() * 5 }); }
}
/* O topo da Torre dos Dragões: só uma arena, a gaiola dos pais e o dragão */
function criarTopo() {
  const F = FENDAS[TORRE], m = base(TORRE, 450, 500, F.semente), rnd = semente(F.semente);
  M = m; m.entrada = { x: 0, y: 380 }; m.renasce = { ...m.entrada }; m.toca = { x: 0, y: -50, r: 268 }; m.meio = { x: 0, y: 9999, r: 1 };
  J.tenentes[TORRE] = 1; m.fonte = { x: -210, y: 330, r: 26, t: 0 };
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k + 0.5) / 10 * TAU, b = bordaEm(m, a) - 62; if (Math.sin(a) > 0.8 || Math.abs(Math.cos(a)) < 0.4) continue; m.obst.push({ x: Math.cos(a) * b, y: Math.sin(a) * b, r: 27, tipo: 'grande', v: rnd() }); }
  for (const [x, y] of [[-120, 415], [125, 410], [-300, 215], [305, 210]]) m.obst.push({ x, y, r: 11, tipo: 'pote', v: rnd() });
  for (let k = 0; k < 60; k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B; if (livre(m, x, y, 14)) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.6 }); }
  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.invul = 1.5; m.gaiola = { x: 0, y: -372, r: 40 }; m.obst.push({ x: 0, y: -376, r: 38, tipo: 'nada' });
  m.guarda = criarBicho(F.guarda.esp, F.guarda.nivel, m.toca.x, m.toca.y - 96, { chefe: true, dorme: true, golpes: F.guarda.golpes, vidaMax: F.guarda.vida * dif().chefe, cria: F.guarda.cria, nome: F.guarda.nome, murro: F.guarda.murro });
  return m;
}
function povoa(g) {
  const F = FENDAS[M.i], [a, b, c] = F.especies, lista = [];
  const forte = () => F.nasce[1] + inteiro(0, 2), cria = () => inteiro(F.nasce[0], F.nasce[1]);
  const bandido = () => (F.bando === 'misto' ? escolhe(['faca', 'arco', 'bomba', 'escudo']) : Math.random() < 0.3 && M.i > 0 ? 'escudo' : F.bando);
  if (g.tipo === 'crias') for (let k = 0; k < 4 + Math.min(2, M.i); k++) lista.push([a, cria()]);
  else if (g.tipo === 'misto') lista.push([a, cria()], [a, cria()], [b, forte()]);
  else if (g.tipo === 'veteranos') lista.push([c, forte()], [b, forte()]);
  else for (let k = 0; k < 2 + (M.i > 1 ? 1 : 0); k++) lista.push([k ? bandido() : F.bando === 'misto' ? 'escudo' : F.bando, F.nasce[1] + inteiro(0, 1)]);
  lista.forEach(([esp, n], k) => { const an = k / lista.length * TAU + g.x; criarBicho(esp, n, g.x + Math.cos(an) * 30, g.y + Math.sin(an) * 26, { grupo: g }); });
}

/* ---------- Inimigos ---------- */
const DUREZA = [1.5, 2.4, 3, 3.7, 4.1, 5.6, 7.1, 8], MURRO = [1.46, 1.98, 2.12, 2.45, 2.8, 3.4, 4.1, 4.75];   // com três poderes, os inimigos têm de aguentar mais
/* Quem ainda ganhou poucos poderes encontra inimigos mais fracos: os enigmas ajudam, mas nunca são obrigatórios */
const ESPERADO = [6, 13, 20, 27, 33, 40, 46, 52];
/* Num ataque à vila, os bandidos são tão duros como os da fenda onde a história já vai */
const zona = () => (M.dz !== undefined ? M.dz : M.i >= 0 ? M.i : M.raide ? Math.min(DUREZA.length - 1, J.fechadas) : 0);
const preparo = () => lim(J.poderes.reduce((a, p) => a + grauDe(p), 0) / ESPERADO[zona()], 0, 1.35);
const dureza = () => DUREZA[zona()] * (M.raide ? 0.62 : 1) * (0.62 + 0.38 * preparo()), murroAqui = () => (M.i < 0 && !M.raide ? 1 : MURRO[zona()] * (M.raide ? 0.56 : 1) * (0.7 + 0.3 * preparo())), durezaChefe = () => (M.i < 0 ? 1 : 0.7 + 0.3 * preparo());
function criarBicho(esp, nivel, x, y, op) {
  const C = CORPOS[esp], D2 = dif();
  const m = {
    id: ++contador, esp, nivel: Math.max(1, Math.round(nivel)), x, y, casa: { x, y }, vx: 0, vy: 0, ex: 0, ey: 0, vira: Math.random() < 0.5 ? -1 : 1, r: C.r, vida: 1,
    vidaMax: C.vida * D2.vida * dureza(), frio: 0, vel: C.vel * entre(0.93, 1.07), perto: C.perto, peso: C.peso, golpes: C.golpes, voa: C.voa, bloqueia: C.bloqueia, gente: C.gente, ritmo: D2.ritmo,
    t: Math.random() * 9, humor: 'calmo', ox: 0, oy: 0, visao: 225, alerta: false, tonto: 0, gelado: 0, dor: 0, cd: entre(0.5, 1.5), acao: null, ultimo: null, lado: Math.random() < 0.5 ? -1 : 1,
    ladoT: 0, desvio: -1, muda: 0, rumo: null, nasce: 0, alt: 0, pop: 0, ladrao: 0, some: 0, esc: null, fase: 0, morto: false, anda: 0, alvo: null,
  };
  Object.assign(m, op);
  if (m.elite) { m.r *= 1.28; m.vidaMax *= 2.3; m.peso *= 2; }
  m.vida = m.vidaMax;
  M.monstros.push(m);
  return m;
}
const vivo = m => !m.morto && !(m.nasce > 0) && !(m.chefe && m.dorme);
const inimigos = () => M.monstros.filter(m => vivo(m) && m.esp !== 'espelho' && !(m.some > 0) && !m.aliado);
const chefao = m => m.chefe || m.tenente || m.lutador || m.cerco || m.prova || m.pel;
function alarma(m) {
  if (m.alerta || m.tocha || m.esp === 'espelho') return;
  m.alerta = true; diz('alerta', { m });
  for (const o of M.monstros) if (o !== m && !o.alerta && !o.dorme && !o.tocha && ((m.grupo && o.grupo === m.grupo) || (m.jaula && o.jaula) || dist(o, m) < 120)) { o.alerta = true; o.cd = entre(0.7, 1.9); }
}

function pensar(m, dt) {
  m.t += dt; if (m.pop > 0) m.pop -= dt; if (m.dor > 0) m.dor -= dt; if (m.fraco > 0) m.fraco -= dt;
  if (m.nasce > 0) { m.nasce -= dt; return; }
  if (m.pel && passoLutador(m, dt)) return;                      // lutas de equipas e todos contra todos: ver 2h
  const L = alvoDe(m), dx = L.x - m.x, dy = L.y - m.y, d = Math.hypot(dx, dy) || 1;
  if (d < 380) { m.ox = dx / d; m.oy = dy / d; } else { m.ox = m.vira; m.oy = 0; }
  if (m.esp === 'espelho') { m.nivel = forca(); m.vira = dx < 0 ? -1 : 1; if (d < 34 && !M.parado && !M.desafio) { M.parado = 'duelo'; diz('empate', { m, N: forca() }); } return; }
  if (m.dorme) { m.humor = 'dorme'; return; }
  if (m.ex || m.ey) {                                            // empurrão de um golpe
    m.x += m.ex * dt; m.y += m.ey * dt; const q = Math.exp(-dt * 9); m.ex *= q; m.ey *= q; if (Math.hypot(m.ex, m.ey) < 6) m.ex = m.ey = 0; aperta(m);
  }
  if (m.frio > 0) { m.frio -= dt; dt *= 0.5; }
  if (m.gelado > 0) { m.gelado -= dt; m.vx = m.vy = 0; m.humor = 'medo'; return; }
  if (m.tonto > 0) { m.tonto -= dt; m.vx = m.vy = 0; m.alt = Math.max(0, m.alt - dt * 200); m.humor = 'tonto'; return; }
  if (m.acao) { agir(m, dt, d); return; }
  let ux = 0, uy = 0, v = 0;
  if (!m.alerta) {
    m.humor = 'calmo';
    if (!M.fim && L.invul < 1.2 && d < m.visao && !M.desafio && !(M.chefe && M.chefe !== m) && !(M.raide && !m.voa && separados(m, L))) alarma(m);
    if (m.saque) { const w = M.muro && !m.voa && !m.saque.porta ? caminhoV(m, m.saque.x, m.saque.y + 26, false, M.raide && m.porL && M.raide.portas[m.porL] <= 0 ? m.porL : null) : null, X = w ? w.x : m.saque.x, Y = w ? w.y : m.saque.y + 26, e = Math.hypot(X - m.x, Y - m.y) || 1; if (w || e > (m.saque.porta ? 62 : 44)) { ux = (X - m.x) / e; uy = (Y - m.y) / e; v = m.vel * 0.72; } else { m.saqueia = true; } }
    else if (m.alvo) { const a = m.alvo, e = dist(m, a) || 1; if (a.morto || a.alerta || (m.alvoT -= dt) < 0) m.alvo = null; else { ux = (a.x - m.x) / e; uy = (a.y - m.y) / e; v = 92; m.humor = 'raiva'; if (e < m.r + a.r - 6) comer(m, a); } }
    else {
      m.muda -= dt; if (m.muda <= 0) { m.muda = entre(1.2, 3.2); m.rumo = dist(m, m.casa) > 60 ? Math.atan2(m.casa.y - m.y, m.casa.x - m.x) : Math.random() < 0.45 ? null : Math.random() * TAU; }
      if (m.rumo !== null) { ux = Math.cos(m.rumo); uy = Math.sin(m.rumo); v = 30; }
    }
  } else {
    m.humor = 'raiva'; m.saqueia = false;
    if ((d > 540 && !chefao(m) && !m.preso) || (M.anel && !m.preso && !chefao(m)) || (M.raide && !m.voa && !chefao(m) && separados(m, L))) { m.alerta = false; return; }
    m.ladoT -= dt; if (m.ladoT <= 0) { m.ladoT = entre(1.2, 3); m.lado = Math.random() < 0.5 ? -1 : 1; }
    const f = lim((d - m.perto) / 45, -1, 1), k = m.voa ? 0.75 : 0.5; ux = dx / d * f - dy / d * m.lado * k; uy = dy / d * f + dx / d * m.lado * k;
    const n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n; v = m.vel * (Math.abs(f) > 0.3 ? 1 : 0.55);
    m.cd -= dt * m.ritmo;
    if (m.cd <= 0 && L.vida > 0) { const g = escolheGolpe(m, d); if (g) { inicia(m, g); return; } m.cd = 0.15; }
  }
  if (m.desvio > 0) { m.desvio -= dt; const c = Math.cos(1.15 * m.lado), s = Math.sin(1.15 * m.lado), a = ux; ux = ux * c - uy * s; uy = a * s + uy * c; }
  const k = Math.min(1, dt * 7); m.vx += (ux * v - m.vx) * k; m.vy += (uy * v - m.vy) * k; m.anda = Math.min(1, Math.hypot(m.vx, m.vy) / 60);
  if (m.alerta) m.vira = dx < 0 ? -1 : 1; else if (Math.abs(m.vx) > 5) m.vira = m.vx < 0 ? -1 : 1;
  m.x += m.vx * dt; m.y += m.vy * dt;
  if (aperta(m) && v > 0) { if (!(m.desvio > -0.6)) m.lado = Math.random() < 0.5 ? -1 : 1; m.desvio = 0.4; } else if (m.desvio > -1) m.desvio -= dt;
}
function aperta(m) {                                             // não atravessar paredes, árvores nem o anel
  let b = false; if (!m.voa) b = empurra(m, m.r * 0.7); if (M.muro && !m.voa && !m.cerco) b = trava(m, m.r * 0.7, false) || b; b = prende(M, m, m.r * 0.8 + 6) || b;
  if (M.anel) {
    const d = dist(m, M.anel) || 1, dentro = m.preso || chefao(m);
    if (dentro && d > M.anel.r - m.r * 0.7) { const q = (M.anel.r - m.r * 0.7) / d; m.x = M.anel.x + (m.x - M.anel.x) * q; m.y = M.anel.y + (m.y - M.anel.y) * q; b = true; }
    if (!dentro && d < M.anel.r + m.r) { const q = (M.anel.r + m.r) / d; m.x = M.anel.x + (m.x - M.anel.x) * q; m.y = M.anel.y + (m.y - M.anel.y) * q; }
  }
  return b;
}
function comer(quem, presa) {                                    // os monstros também lutam entre si
  presa.morto = true; quem.alvo = null; quem.nivel++; quem.vidaMax *= 1.15; quem.vida = quem.vidaMax; quem.pop = 0.5; diz('comeu', { quem, presa });
}

function escolheGolpe(m, d) {
  if (m.esc) return m.gente ? 'tiro3' : 'leque';
  let l = m.golpes.filter(g => d <= GOLPES[g].alc + (chefao(m) ? 60 : 0) && d >= (GOLPES[g].min || 0));
  if (l.length > 1) l = l.filter(g => g !== m.ultimo).length ? l.filter(g => g !== m.ultimo) : l;
  if (!l.length) return null;
  if (!chefao(m)) {                                              // não atacam todos ao mesmo tempo
    const longe = ['tiro', 'marca', 'feixe'].includes(GOLPES[l[0]].modo), ativos = M.monstros.filter(o => o.acao && o.acao.fase !== 'rec' && !chefao(o) && ['tiro', 'marca', 'feixe'].includes(o.acao.G.modo) === longe).length;
    if (ativos >= Math.max(1, dif().fichas - (longe ? 1 : 0))) return null;
  }
  if (m.gente && !chefao(m) && M.monstros.length > 14 && l.includes('invoca')) l = l.filter(g => g !== 'invoca');
  return escolhe(l);
}
function inicia(m, nome, rapido) {
  const G = GOLPES[nome], L = alvoDe(m), dx = L.x - m.x, dy = L.y - m.y, d = Math.hypot(dx, dy) || 1;
  m.ultimo = nome; m.vx = m.vy = 0; m.anda = 0; m.vira = dx < 0 ? -1 : 1;
  m.acao = { nome, G, fase: 'prep', t: 0, dur: G.prep * (rapido || 1) / m.ritmo, dx: dx / d, dy: dy / d, x: L.x, y: L.y, vez: 0, deu: false, n: 0 };
  if (G.modo === 'salta') { m.acao.x = L.x + L.vx * 0.3; m.acao.y = L.y + L.vy * 0.3; }
  diz('prepara', { m, nome });
}
function agir(m, dt, d) {
  const a = m.acao, G = a.G, L = alvoDe(m), dano = G.dano; a.t += dt; m.humor = 'raiva';
  if (a.fase === 'prep') {
    m.vx = m.vy = 0; const f = a.t / a.dur;
    if (f < 0.62) {                                              // aponta até quase ao fim, depois já não corrige
      const n = Math.hypot(L.x - m.x, L.y - m.y) || 1; a.dx = (L.x - m.x) / n; a.dy = (L.y - m.y) / n; m.vira = a.dx < 0 ? -1 : 1;
      if (G.modo === 'salta' && f < 0.45) { a.x = L.x + L.vx * 0.3; a.y = L.y + L.vy * 0.3; }
    }
    if (a.t >= a.dur) { a.fase = 'ativo'; a.t = 0; a.dur = G.dur; a.deu = false; dispara(m, a, d); }
    return;
  }
  if (a.fase === 'ativo') {
    const f = lim(a.t / a.dur, 0, 1);
    if (G.modo === 'pulo') { m.x = lerp(a.x0, a.x, f); m.y = lerp(a.y0, a.y, f); m.alt = Math.sin(f * Math.PI) * 34; if (!a.deu && f > 0.4 && dist(m, L) < m.r + 15) a.deu = acerta(L, dano, m); }
    else if (G.modo === 'investe') { m.vx = a.dx * G.vel; m.vy = a.dy * G.vel; m.x += m.vx * dt; m.y += m.vy * dt; if (!a.deu && dist(m, L) < m.r + 15) a.deu = acerta(L, dano, m, 1.4); if (aperta(m) && a.t > 0.08) { a.t = a.dur; if (m.chefe) { m.tonto = 1.1; diz('aterra', { m }); m.acao = null; m.cd = 0.5; return; } } }
    else if (G.modo === 'salta') { m.x = lerp(a.x0, a.x, f); m.y = lerp(a.y0, a.y, f); m.alt = Math.sin(f * Math.PI) * 78; }
    else if (G.modo === 'corte') { if (!a.deu && noArco(m, a, G.raio, G.arco)) a.deu = acerta(L, dano, m, 1.2); }
    else if (G.modo === 'gira') { m.x += a.dx * G.vel * dt; m.y += a.dy * G.vel * dt; const n = d || 1; a.dx += ((L.x - m.x) / n - a.dx) * dt * 2.2; a.dy += ((L.y - m.y) / n - a.dy) * dt * 2.2; aperta(m); if (d < G.raio + 8) acerta(L, dano, m, 1.3); }
    else if (G.modo === 'feixe') { const px = L.x - m.x, py = L.y - 14 - (m.y - 14), ao = px * a.dx + py * a.dy, fora = Math.abs(px * a.dy - py * a.dx); if (!a.deu && ao > 0 && ao < G.longo && fora < G.larg + 9) a.deu = acerta(L, dano, m); }
    else if (G.modo === 'marca' && G.segue) { a.n += dt; if (a.n > G.segue && a.vezM < G.n) { a.n = 0; a.vezM++; poeMarca(m, G, L.x + L.vx * 0.3, L.y + L.vy * 0.3); } }
    else if (G.modo === 'sopro') { const at = Math.atan2(a.dy, a.dx), df = ((Math.atan2(L.y - m.y, L.x - m.x) - at + Math.PI * 3) % TAU) - Math.PI, nv = at + lim(df, -G.gira * dt, G.gira * dt); a.dx = Math.cos(nv); a.dy = Math.sin(nv); if (Math.abs(a.dx) > 0.15) m.vira = a.dx < 0 ? -1 : 1; if (noArco(m, a, G.raio, G.arco)) acerta(L, dano, m, 1.1); }
    else if (G.modo === 'some') { m.some = 0.1; }
    if (a.t < a.dur) return;
    if (G.modo === 'pulo' || G.modo === 'salta') { m.alt = 0; aperta(m); if (G.modo === 'salta') { if (dist(m, L) < m.r + 30) acerta(L, dano, m, 1.4); diz('aterra', { m }); } }
    if (G.modo === 'some') { m.some = 0; const s = L.vira; m.x = L.x - (L.dx || s) * 56; m.y = L.y - (L.dy || 0) * 56; aperta(m); m.acao = null; diz('aparece', { m }); inicia(m, G.segue, 0.95); return; }
    if (a.vez + 1 < (G.vezes || 1)) { a.vez++; a.fase = 'prep'; a.t = 0; a.dur = G.prep * 0.6 / m.ritmo; return; }
    a.fase = 'rec'; a.t = 0; a.dur = G.rec / m.ritmo; m.vx = m.vy = 0; return;
  }
  m.humor = 'cansado'; if (a.t >= a.dur) { m.acao = null; m.cd = chefao(m) ? entre(0.2, 0.6) : entre(0.6, 1.4); }
}
function dispara(m, a, d) {
  const G = a.G, L = alvoDe(m); diz('dispara', { m, nome: a.nome });
  if (G.modo === 'pulo') { const n = Math.min(d, G.vai); a.x0 = m.x; a.y0 = m.y; a.x = m.x + a.dx * n; a.y = m.y + a.dy * n; }
  else if (G.modo === 'salta') { a.x0 = m.x; a.y0 = m.y; }
  else if (G.modo === 'nuvem') { if (d < G.raio + 8) acerta(L, G.dano, m, 0.8); diz('nuvem', { m, raio: G.raio }); }
  else if (G.modo === 'tiro') { const n = G.n || 1, ang = Math.atan2(a.dy, a.dx) + (G.n > 8 && a.vez ? G.abre / 2 : 0); for (let k = 0; k < n; k++) atira(m, ang + (n > 8 ? k * G.abre : (k - (n - 1) / 2) * G.abre), G); }
  else if (G.modo === 'marca') {
    if (G.segue) { a.n = 9; a.vezM = 0; return; }
    for (let k = 0; k < G.n; k++) { const an = Math.random() * TAU, q = k ? entre(52, G.n > 5 ? 185 : 96) : 0; poeMarca(m, G, L.x + (k ? 0 : L.vx * 0.35) + Math.cos(an) * q, L.y + (k ? 0 : L.vy * 0.35) + Math.sin(an) * q, k * (G.n > 5 ? 0.09 : 0.05)); }
  } else if (G.modo === 'onda') { M.ondas.push({ x: m.x, y: m.y, r: m.r * 0.6, vel: G.vel, max: G.longo, dano: G.dano, m, deu: false }); diz('aterra', { m }); }
  else if (G.modo === 'invoca') { const n = Math.min(G.n, 13 - M.monstros.length); for (let k = 0; k < n; k++) { const an = k / n * TAU + m.t, F = FENDAS[Math.max(0, M.i)]; criarBicho(m.cria || F.especies[0], inteiro(F.nasce[0], F.nasce[1]), m.x + Math.cos(an) * (m.r + 34), m.y + Math.sin(an) * (m.r + 34), { preso: true, alerta: true, nasce: 0.7 }); } diz('invoca', { m }); }
}
function atira(m, ang, G) {
  const y = m.y - m.r * 0.5; M.tiros.push({ x: m.x + Math.cos(ang) * m.r * 0.7, y: y + Math.sin(ang) * m.r * 0.7, vx: Math.cos(ang) * G.vel, vy: Math.sin(ang) * G.vel, r: G.bala === 'neve' ? 10 : 7, dano: G.dano, bala: G.bala, vida: 2.6, m });
}
function poeMarca(m, G, x, y, espera) { const p = { x, y }; if (M.anel) { const d = dist(p, M.anel); if (d > M.anel.r - 10) { p.x = M.anel.x + (x - M.anel.x) / d * (M.anel.r - 12); p.y = M.anel.y + (y - M.anel.y) / d * (M.anel.r - 12); } } M.marcas.push({ x: p.x, y: p.y, raio: G.raio, t: -(espera || 0), atraso: G.atraso / m.ritmo, dano: G.dano, tipo: G.tipo, m, foi: false }); }
function noArco(m, a, raio, arco) { const L = alvoDe(m), dx = L.x - m.x, dy = L.y - m.y, d = Math.hypot(dx, dy) || 1; if (d > raio + 8) return false; const c = (dx * a.dx + dy * a.dy) / d; return Math.acos(lim(c, -1, 1)) < arco / 2; }

/* ---------- O Luís ---------- */
const GOLPES_LUIS = [{ dur: 0.27, ini: 0.22, fim: 0.7, alc: 48, arco: 2.4, mult: 1 }, { dur: 0.27, ini: 0.22, fim: 0.7, alc: 48, arco: 2.4, mult: 1 }, { dur: 0.42, ini: 0.24, fim: 0.72, alc: 60, arco: TAU, mult: 1.9 }];
function alvos() { return inimigos().concat(M.objs.filter(o => o.bate && !o.foi), M.obst.filter(o => o.tipo === 'pote')); }
const armaAtual = () => ARMAS[J.arma] || ARMAS.espada;
const vira = (x, y) => { const L = M.luis, d = Math.hypot(x, y) || 1; L.dx = x / d; L.dy = y / d; if (Math.abs(L.dx) > 0.1) L.vira = L.dx < 0 ? -1 : 1; };
function atacar() {
  const L = M.luis, A = armaAtual(); if (M.parado || L.esq || L.vida <= 0) return false;
  if (L.dragao > 0) return garrada();
  // com armas de tiro, as peças dos puzzles batem-se à mão, para não acertar na errada
  if (A.tipo !== 'corte' && !M.objs.some(o => o.bate && !o.foi && dist(o, L) < o.r + 46)) return disparaArma(A);
  if (L.golpe) { if (L.golpe.t > L.golpe.dur * 0.45) L.fila = true; return false; }
  const Gs = A.golpes || GOLPES_LUIS; L.combo = L.comboT > 0 ? (L.combo + 1) % Gs.length : 0;
  let alvo = null, melhor = 1e9;
  for (const o of alvos()) { const dx = o.x - L.x, dy = o.y - L.y, c = Math.hypot(dx, dy) || 1, d = c - o.r; if (d > (o.tipo === 'pote' ? 50 : A.longo ? 136 : 88)) continue; const v = d - (dx * L.dx + dy * L.dy) / c * 26 + (o.tipo === 'pote' ? 40 : 0); if (v < melhor) { melhor = v; alvo = o; } }
  if (alvo) { const d = dist(alvo, L) || 1; vira(alvo.x - L.x, alvo.y - L.y); if (d - alvo.r > (A.longo ? 66 : 26)) { L.ex += L.dx * 230; L.ey += L.dy * 230; } }
  const G = Gs[L.combo], gi = L.gigante > 0 ? 1.55 : 1; L.golpe = { ...G, n: G.n === undefined ? L.combo : G.n, alc: G.alc * gi, t: 0, feridos: new Set() }; L.fila = false; diz('ataca', { n: L.golpe.n, pesado: !!A.golpes && !A.longo });
  return true;
}
/* ---------- O Luís transformado em dragão ---------- */
const GARRAS = [{ dur: 0.28, ini: 0.16, fim: 0.72, alc: 84, arco: 2.5, mult: 2.1 }, { dur: 0.28, ini: 0.16, fim: 0.72, alc: 84, arco: 2.5, mult: 2.1 }, { dur: 0.44, ini: 0.2, fim: 0.76, alc: 104, arco: TAU, mult: 3.4 }];
const forcaD = () => (0.92 + 0.13 * (Math.max(1, grauDe('dragao')) - 1)) * (J.sangue === 'inteiro' ? 1.22 : 1);
function garrada() {
  const L = M.luis; if (L.merg || L.soproD > 0) return false; if (L.golpe) { if (L.golpe.t > L.golpe.dur * 0.45) L.fila = true; return false; }
  L.combo = L.comboT > 0 ? (L.combo + 1) % 3 : 0; let alvo = null, melhor = 1e9;
  for (const o of alvos()) { const dx = o.x - L.x, dy = o.y - L.y, c = Math.hypot(dx, dy) || 1, d = c - o.r; if (d > (o.tipo === 'pote' ? 60 : 150)) continue; const v = d - (dx * L.dx + dy * L.dy) / c * 40 + (o.tipo === 'pote' ? 60 : 0); if (v < melhor) { melhor = v; alvo = o; } }
  if (alvo) { const d = dist(alvo, L) || 1; vira(alvo.x - L.x, alvo.y - L.y); if (d - alvo.r > 44) { const f = Math.min(620, (d - alvo.r - 30) * 9); L.ex += L.dx * f; L.ey += L.dy * f; } }
  const G = GARRAS[L.combo]; L.golpe = { ...G, mult: G.mult * forcaD(), n: L.combo, t: 0, feridos: new Set(), garra: true }; L.fila = false; diz('garra', { n: L.combo }); return true;
}
function viraDragao() {
  const L = M.luis; L.dragao = L.dragaoMax = duraDragao(); L.corD = coresD().includes(J.corD) ? J.corD : 'fogo'; L.gigante = L.sopro = 0; L.golpe = null; L.lento = 0; L.invul = Math.max(L.invul, 1.1); L.cdsD = { sopro: 0, rugido: 0, mergulho: 0 };
  for (const m of inimigos()) if (dist(m, L) < 170 + m.r) { fereBicho(m, 2.2 * forcaD(), { dx: m.x - L.x, dy: m.y - L.y, el: L.corD }); if (!chefao(m)) m.tonto = Math.max(m.tonto, 1.1); if (M.parado) return; }
}
/* Os três poderes de dragão: q = 0 sopro, 1 rugido, 2 mergulho */
function poderDragao(q) {
  const L = M.luis, p = ORDEM_D[q]; if (!p || L.cdsD[p] > 0 || L.merg) return false; const f = forcaD(); L.cdsD[p] = PODERES_D[p].cd; diz('poderD', { p, el: L.corD });
  if (p === 'sopro') { L.soproD = 1.15; L.soproT = 0; L.golpe = null; }
  if (p === 'rugido') { for (const m of inimigos()) { const d = dist(m, L); if (d < 250 + m.r) { fereBicho(m, 1.7 * f, { dx: m.x - L.x, dy: m.y - L.y, el: L.corD }); if (M.parado) return true; if (!chefao(m)) { m.tonto = Math.max(m.tonto, 2.1); m.ex *= 1.8; m.ey *= 1.8; m.acao = null; } else { m.tonto = Math.max(m.tonto, 0.55); if (m.acao && m.acao.fase === 'prep') m.acao = null; } } } M.tiros = M.tiros.filter(b => b.bem || dist(b, L) > 260); }
  if (p === 'mergulho') { const al = miraEm(380, true), x = al ? al.x : L.x + L.dx * 190, y = al ? al.y + 6 : L.y + L.dy * 190; if (al) vira(al.x - L.x, al.y - L.y); L.golpe = null; L.merg = { t: 0, dur: 0.62, x0: L.x, y0: L.y, x, y }; L.invul = Math.max(L.invul, 0.9); }
  return true;
}
function passoDragao(dt) {
  const L = M.luis; if (!(L.dragao > 0)) { if (L.alt > 0) L.alt = Math.max(0, L.alt - dt * 60); return; }
  L.dragao -= dt; for (const k in L.cdsD) if (L.cdsD[k] > 0) L.cdsD[k] -= dt; const f = forcaD();
  if (L.merg) {
    const q = L.merg; q.t += dt; const k = lim(q.t / q.dur, 0, 1); L.x = lerp(q.x0, q.x, k); L.y = lerp(q.y0, q.y, k); L.vx = L.vy = 0; L.alt = 16 + Math.sin(k * Math.PI) * 96; L.invul = Math.max(L.invul, 0.2);
    if (k >= 1) { L.merg = null; prende(M, L, RAIO_LUIS + 4); diz('mergulhou', { x: L.x, y: L.y, el: L.corD }); for (const m of inimigos()) { const d = dist(m, L); if (d < 128 + m.r) { fereBicho(m, 5.2 * f * (d < 60 + m.r ? 1 : 0.7), { dx: m.x - L.x, dy: m.y - L.y, el: L.corD }); if (M.parado) return; if (!chefao(m)) m.tonto = Math.max(m.tonto, 1.2); } } for (const o of M.obst.filter(z => z.tipo === 'pote' && dist(z, L) < 120)) partePote(o); }
  } else L.alt += (15 + Math.sin(M.tempo * 5) * 4 - L.alt) * Math.min(1, dt * 7);
  if (L.soproD > 0) {
    L.soproD -= dt; L.soproT -= dt; const al = miraEm(300, true); if (al) vira(al.x - L.x, al.y - L.y);
    if (L.soproT <= 0) { L.soproT = 0.14; diz('labareda', {}); for (const m of inimigos()) { const dx = m.x - L.x, dy = m.y - L.y, d = Math.hypot(dx, dy) || 1; if (d < 262 + m.r && (d < m.r + 40 || Math.acos(lim((dx * L.dx + dy * L.dy) / d, -1, 1)) < 0.52)) { fereBicho(m, 1.25 * f, { dx, dy, leve: true, el: L.corD }); if (L.corD === 'agua' && !chefao(m)) m.frio = 1.2; if (M.parado) return; } } }
  }
  if (L.dragao <= 0) { L.dragao = 0; L.golpe = null; L.soproD = 0; L.merg = null; L.invul = Math.max(L.invul, 1); diz('acabou', { p: 'dragao' }); }
}
/* Armas de tiro: escolhem sozinhas o inimigo mais perto, de preferência à frente */
function miraEm(alc, soBichos) {
  const L = M.luis; let alvo = null, melhor = 1e9;
  for (const o of soBichos ? inimigos() : inimigos().concat(M.obst.filter(q => q.tipo === 'pote'))) { const dx = o.x - L.x, dy = o.y - L.y, c = Math.hypot(dx, dy) || 1, d = c - o.r; if (d > alc) continue; const v = d - (dx * L.dx + dy * L.dy) / c * 60 + (o.tipo === 'pote' ? 240 : 0) + (o.esc ? 200 : 0); if (v < melhor) { melhor = v; alvo = o; } }
  return alvo;
}
function disparaArma(A) {
  const L = M.luis; if (L.armaCd > 0 || L.recarga > 0 || (A.tipo === 'volta' && M.tiros.some(b => b.volta))) return false;
  const al = miraEm(A.alc), y = L.y - 15, gi = L.gigante > 0 ? 1.7 : 1; if (al) vira(al.x - L.x, al.y - L.y);
  const a = al ? Math.atan2(al.y - (al.tipo ? 6 : 12) - y, al.x - L.x) : Math.atan2(L.dy, L.dx), c = Math.cos(a), q = Math.sin(a);
  M.tiros.push({ x: L.x + c * 20, y: y + q * 14, vx: c * A.vel, vy: q * A.vel, r: A.r * gi, bala: A.bala, bem: true, arma: true, mult: A.mult, vida: A.tipo === 'volta' ? 3 : A.alc / A.vel * 1.15, t: 0, vai: A.alc / A.vel, volta: A.tipo === 'volta', fura: !!A.fura, frio: A.frio || 0, raio: A.raio ? A.raio * gi : 0, el: elemArma(), segue: !!A.segue, foram: new Set() });
  L.armaCd = A.cad / (L.efeito.pressa > 0 ? 1.35 : 1); L.mira = 0.24; if (A.coice) { L.ex -= c * A.coice; L.ey -= q * A.coice; }
  if (A.carga) { L.balas = (L.balas > 0 ? L.balas : A.carga) - 1; if (L.balas <= 0) L.recarga = A.recarga; }
  diz('atira', { a: J.arma, x: L.x + c * 30, y: y + q * 22, ang: a }); return true;
}
function explode(b) { if (b.foi) return; b.foi = true; b.vida = 0; diz('explode', { x: b.x, y: b.y + 8, r: b.raio }); for (const m of inimigos()) { const d = Math.hypot(m.x - b.x, m.y - 10 - b.y); if (d < b.raio + m.r) fereBicho(m, b.mult * (d < b.raio * 0.5 + m.r ? 1 : 0.7), { dx: m.x - b.x, dy: m.y - b.y, el: b.el, arma: true }); } for (const o of M.obst.filter(q => q.tipo === 'pote' && Math.hypot(q.x - b.x, q.y - b.y) < b.raio)) partePote(o); }
function esquivar(cmd) {
  const L = M.luis; if (M.parado || L.esq || L.esqCd > 0 || L.vida <= 0) return false;
  const n = Math.hypot(cmd.x, cmd.y), dx = n > 0.15 ? cmd.x / n : L.dx, dy = n > 0.15 ? cmd.y / n : L.dy;
  L.esq = { t: 0.2, dx, dy }; L.esqCd = 0.62; L.invul = Math.max(L.invul, 0.27); L.golpe = null; L.ex = L.ey = 0; if (Math.abs(dx) > 0.1) L.vira = dx < 0 ? -1 : 1; diz('esquiva'); if (J.sangue === 'meio') fogoNosPes(); return true;
}
function golpeia(dt) {
  const L = M.luis, G = L.golpe; if (!G) return; G.t += dt * (L.efeito.pressa > 0 ? 1.35 : 1); const f = G.t / G.dur;
  if (f > G.ini && f < G.fim) {
    const noAlcance = o => { const dx = o.x - L.x, dy = o.y - L.y, d = Math.hypot(dx, dy) || 1; return d < G.alc + o.r + 6 && (G.arco >= TAU || d < o.r + 10 || Math.acos(lim((dx * L.dx + dy * L.dy) / d, -1, 1)) < G.arco / 2); };
    const objs = M.objs.filter(o => o.bate && !o.foi && noAlcance(o)).sort((a, b) => dist(a, L) - dist(b, L));
    if (objs.length && !G.tocou) { G.tocou = true; objs[0].bate(objs[0]); if (M.parado) return; }              // num puzzle, cada golpe só mexe numa peça
    for (const o of alvos()) if (!o.bate && !G.feridos.has(o) && !(o.alt > 40) && noAlcance(o)) { G.feridos.add(o); if (o.tipo === 'pote') partePote(o); else fereBicho(o, G.mult, { dx: o.x - L.x, dy: o.y - L.y, espada: !G.garra, el: G.garra ? L.corD : elemArma(), arma: true }); if (M.parado) return; if (o.id && !G.garra && armaAtual().choque && G.feridos.size === 1) choque(o); if (M.parado) return; }
    for (const t of M.tiros) if (!t.bem && t.bala !== 'bomba' && Math.hypot(t.x - L.x, t.y - (L.y - 14)) < G.alc + 12 && ((t.x - L.x) * L.dx + (t.y - L.y) * L.dy > -8 || G.arco >= TAU)) { t.vida = 0; diz('defende', { x: t.x, y: t.y }); }
  }
  if (G.t >= G.dur) { L.golpe = null; L.comboT = 0.4; if (L.fila) atacar(); }
}
/* O Martelo do Trovão: o raio salta do primeiro inimigo para os que estão ao lado */
function choque(o) { for (const m of inimigos().filter(q => q !== o && dist(q, o) < 170 + q.r).sort((a, b) => dist(a, o) - dist(b, o)).slice(0, 3)) { diz('faiscaR', { x0: o.x, y0: o.y - 16, x: m.x, y: m.y - 16 }); fereBicho(m, 1.2, { dx: m.x - o.x, dy: m.y - o.y, el: 'raio', arma: true, leve: true }); if (!M || M.parado) return; if (!chefao(m)) m.tonto = Math.max(m.tonto, 0.4); } }
function fereBicho(m, mult, op) {
  if (m.morto || m.dorme) return; op = op || {}; const L = M.luis; if (DOIS && !m.rival) mult *= duplo2(m);
  alarma(m);
  if (m.esc) { if (!op.leve) diz('tlim', { m }); return; }
  const n = Math.hypot(op.dx || 0, op.dy || 0) || 1, fr = m.fraco > 0 || m.gelado > 0 || m.tonto > 0.6;
  if (m.bloqueia && op.espada && !fr && !(m.acao && m.acao.fase !== 'prep') && mult < 1.5) { mult *= 0.22; diz('tlim', { m }); }
  const ef = eficacia(op.el, elemDe(m), op.arma); if (ef !== 1) diz('eficaz', { m, ef, leve: op.leve });
  const u = mult * ef * (op.espada && J.arma === 'espada' && J.espada ? 1 + (J.espada.nivel - 1) * 0.02 : 1) * (J.sangue === 'meio' ? 1.12 : 1) * (1 + J.obras.forja * 0.15) * (L.forte > 0 ? 1.25 : 1) * (L.efeito.forca > 0 ? 1.5 : 1) * (J.rei ? 1.1 : 1) * (L.gigante > 0 ? 0.9 + poderio('gigante') : 1) * (L.soma > 0 ? 1 + 0.13 * L.somaN * poderio('soma') : 1) * (fr ? 1.3 : 1) * (M.mem ? 7 : 1) * (m.chefe ? 1 + (J.bonus[M.i] || 0) * 0.1 : 1) / pesoVida(m.nivel, chefao(m));
  m.vida -= u; if (m.nunca && m.vida < m.vidaMax * m.nunca) m.vida = m.vidaMax * m.nunca; m.dor = 0.14; m.pop = 0.12; if (L.soma > 0 && op.arma && L.somaN < 8) { L.somaN++; diz('somou', { m, n: L.somaN }); }
  if (!m.chefe) { const k = (mult > 1.5 ? 330 : op.leve ? 60 : 190) / m.peso; m.ex += (op.dx || 0) / n * k; m.ey += (op.dy || 0) / n * k; }
  if (!chefao(m) && (m.peso < 1.5 || mult > 1.5) && !(m.acao && m.acao.fase === 'ativo') && (!m.elite || mult > 1.5)) { m.acao = null; m.tonto = Math.max(m.tonto, mult > 1.5 ? 0.4 : op.leve ? 0.07 : 0.2); m.cd = Math.max(m.cd, 0.5); m.alt = 0; }
  if (!op.leve) M.pausaT = Math.max(M.pausaT, mult > 1.5 ? 0.07 : 0.03);
  diz('golpe', { m, num: Math.max(1, Math.round(u * 10)), forte: mult > 1.5, leve: op.leve });
  if (m.vida <= 0 && m.mem) { caiSombra(m); return; } if (m.vida <= 0) { if (m.esp === 'barao' && !m.duelou) { m.vida = 0.01; m.nivel = forca(); m.acao = null; M.parado = 'duelo'; M.tiros = []; M.marcas = []; diz('empate', { m, N: forca(), final: true }); } else vence(m); return; }
  if (chefao(m) && !m.mem) fasesDoChefe(m);
}
function fasesDoChefe(m) {
  const f = m.vida / m.vidaMax, cortes = m.cortes ? m.cortes : m.esp === 'besta' ? [0.8, 0.6, 0.4, 0.2] : m.esp === 'barao' || m.cerco ? [0.68, 0.36] : m.chefe || m.esp === 'devorador' ? [0.64, 0.3] : [0.5];
  if (m.fase >= cortes.length || f > cortes[m.fase]) return;
  m.fase++; m.ritmo *= 1.12; m.acao = null; m.alt = 0; m.cd = 0.8;
  if (m.esp === 'dragaoG') m.golpes = [null, ['leque', 'onda', 'chuva', 'sopro'], ['feixe', 'roda', 'salta', 'sopro', 'investe']][m.fase] || m.golpes;
  if (m.esp === 'besta') { m.golpes = GOLPES_BESTA[m.fase]; m.ritmo /= 1.07; }
  if (m.aoMudar) { m.aoMudar(m); return; } if (m.lutador || m.prova || m.pel) return;
  if (m.cerco) { for (let k = 0; k < 3; k++) if (M.monstros.length < 13) criarBicho(['espectro', 'olho', 'cavaleiro'][k], 65, m.x + Math.cos(k * 2.1) * 90, m.y + Math.sin(k * 2.1) * 60, { ladraoVila: true, alerta: true, nasce: 0.7 }); m.golpes = m.golpes.concat(['chuva', 'roda'][m.fase - 1] || []); diz('enfurece', { m }); return; }
  if (m.chefe || m.esp === 'devorador') { if (m.esp === 'barao' && m.fase === 1) { M.monstros.length < 12 && ['faca', 'escudo', 'arco'].forEach((e, k) => criarBicho(e, 33, m.x + Math.cos(k * 2.1) * 90, m.y + Math.sin(k * 2.1) * 90, { preso: true, alerta: true, nasce: 0.7 })); m.golpes = m.golpes.concat('chuva', 'roda'); diz('enfurece', { m }); } else poeEscudo(m); }
  else { const e = FENDAS[M.i].bando; for (let k = 0; k < 2; k++) criarBicho(e === 'misto' ? 'faca' : e, FENDAS[M.i].nasce[1], m.x + (k ? 70 : -70), m.y + 30, { preso: true, alerta: true, nasce: 0.7 }); diz('enfurece', { m }); }
}
/* Que matéria pergunta o escudo: contas, quase sempre. A Besta e alguns chefes dos capítulos misturam as três */
const materiaEsc = m => (m.materias ? m.materias[(m.fase - 1 + m.materias.length) % m.materias.length] : m.esp === 'besta' ? ['matematica', 'ingles', 'cultura', 'matematica'][(m.fase - 1 + 4) % 4] : 'matematica');
function poeEscudo(m) {
  const h = materiaEsc(m), cp = m.capQ || CAP_DA_FENDA[M.i] || 20; m.usadasQ = m.usadasQ || [];      // a pergunta é do tema do capítulo; quem se engana recebe uma mais fácil
  m.esc = { h, q: (h === 'matematica' && (M.i < 1 && !m.capQ || m.errou > 1) ? null : cristalDe(cp, h, grauLicao(cp, h) - (m.errou || 0), m.usadasQ)) || conta(grauConta() - (m.errou || 0)), t: 0 };
  diz('escudo', { m });
  const A2 = M.anel || { x: m.casa.x, y: m.casa.y, r: 200 }, ops = m.esc.q.opcoes.slice(0, 4), a0 = Math.PI / 4 + entre(-0.25, 0.25);
  M.objs = M.objs.filter(o => !o.doChefe);
  ops.forEach((v, k) => { const an = a0 + k / ops.length * TAU; M.objs.push({ tipo: 'cristal', doChefe: true, valor: v, x: A2.x + Math.cos(an) * A2.r * 0.64, y: A2.y + Math.sin(an) * A2.r * 0.6, r: 16, t: 0, bate: o => {
    if (!m.esc) return; const certo = o.valor === m.esc.q.certa; M.objs = M.objs.filter(q => !q.doChefe);
    if (certo) { acertou(m.esc.h, o.x, o.y); m.esc = null; m.acao = null; m.tonto = 3.4; m.fraco = 3.4; diz('escudoCai', { m, o }); if (m.esp === 'besta') pedeSocorro(m); }
    else { afina(m.esc.h, false); m.errou = Math.min(3, (m.errou || 0) + 1); diz('errado', { x: o.x, y: o.y }); rodaDe(o.x, o.y, 8, m); setTimeoutJogo(1.1, () => { if (!m.morto && m.esc) poeEscudo(m); }); }
  } }); });
}
const rodaDe = (x, y, n, m) => { for (let k = 0; k < n; k++) { const a = k / n * TAU + Math.random() * 0.3; M.tiros.push({ x, y: y - 14, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, r: 7, dano: 12, bala: 'padrao', vida: 2, m: m || { nivel: forca() } }); } };
const setTimeoutJogo = (s, fn) => { (M.agenda = M.agenda || []).push({ t: s, fn }); };

function fereLuis(dano, m, forcaEmp) {
  if (m && m.aliado) return false; const L = M.luis, gi = L.gigante > 0 || L.dragao > 0; if (L.invul > 0 || L.estrela > 0 || L.esq || M.parado || L.vida <= 0) return false;
  if (L.pedraE) { L.pedraE = false; L.invul = 0.9; diz('pedraParte', {}); return false; }      // a pedra do elemental leva o golpe por ele
  const folga = 1 - Math.min(5, M.azar) * 0.06;                  // quem já caiu várias vezes nesta fenda leva menos dano
  const v = Math.max(1, Math.round(dano * folga * (gi ? 0.5 : 1) * (L.efeito.pedra > 0 ? 0.5 : 1) * murroAqui() * (m ? pesoDano(m.nivel, m.chefao || chefao(m)) : 1) * dif().dano * (m && m.elite ? 1.15 : 1) * ((m && m.murro) || 1)));
  L.vida = M.mem ? Math.max(1, L.vida - v) : L.vida - v; L.invul = 0.8; L.golpe = null; L.fila = false;
  if (m && m.x !== undefined && !gi) { const d = dist(m, L) || 1; L.ex += (L.x - m.x) / d * 240 * (forcaEmp || 1); L.ey += (L.y - m.y) / d * 240 * (forcaEmp || 1); }
  M.pausaT = Math.max(M.pausaT, 0.06); diz('dor', { v });
  if (L.vida <= 0) cai(m);
  return true;
}
function vence(m) {
  if (DOIS) { venceu2(m); return; }
  const ganho = pontosLuta(m) + (m.ladrao || 0); let subiu = 0, arma = null;
  const da = a => { if (a && !J.armas.includes(a)) { J.armas.push(a); arma = a; } };
  // a espada também evolui: 5, 4 ou 2 pontos por vitória, conforme o nível do outro. Cada 60 pontos são um nível
  if (J.espada && !m.amigo) { const q = m.nivel - forca(), e2 = J.espada; e2.pts = (e2.pts || 0) + (chefao(m) ? 20 : q > 0 ? 5 : q > -4 ? 4 : q > -9 ? 2 : 0); while (e2.pts >= 60) { e2.pts -= 60; e2.nivel++; subiu++; } }
  J.vitorias++; m.morto = true; if (M.cela && m.nove !== undefined) M.cela.foram.push(m.nove); if (!m.lutador && !m.treino && !m.prova && !m.pel) conta1('vence', 'bichos', 1); M.monstros = M.monstros.filter(o => o !== m);
  const L = M.luis;
  if (m.tenente) { J.tenentes[M.i] = 1; da(ARMA_DO_TENENTE[M.i]); soltaMoedas(m.x, m.y, 40); acabaChefe(); }
  else if (m.chefe) { M.fim = true; J.fechadas = Math.max(J.fechadas, M.i + 1); soltaMoedas(m.x, m.y, 60); acabaChefe(); }
  else if (m.cerco) { soltaMoedas(m.x, m.y, 60); acabaChefe(); }
  else if (m.prova) { M.sobrou = L.vida; L.vida = vidaMax(); acabaChefe(); }                // uma luta a brincar: quem trata do resto é 8j
  else if (m.pel) { if (!restamPel()) acabaPeleja(true); }                // caiu um dos lutadores: ver 2h
  else if (m.lutador) { soltaMoedas(m.x, m.y, m.premio); J.arena = Math.max(J.arena, m.k + 1); if (m.k === 2) da('bumerangue'); L.vida = vidaMax(); acabaChefe(); }
  else { soltaMoedas(m.x, m.y, m.elite ? 12 : m.gente ? 3 : inteiro(1, 2)); if (Math.random() < (L.vida < vidaMax() * 0.5 ? 0.24 : 0.1)) solta('coracao', m.x, m.y); if (m.elite && Math.random() < 0.6) solta('pocao', m.x, m.y); if (Math.random() < (m.esp === 'javali' || m.esp === 'yeti' ? 0.4 : J.fome < 40 && M.i >= 0 ? 0.14 : 0.03)) solta('comida', m.x, m.y, m.esp === 'javali' || m.esp === 'yeti' ? 'carne' : escolhe(['banana', 'milho', 'pao'])); }
  diz('vitoria', { m, ganho, subiu, arma }); ganha('forca', ganho);
}
function acabaChefe() { M.anel = null; M.chefe = null; M.tiros = []; M.marcas = []; M.ondas = []; M.objs = M.objs.filter(o => !o.doChefe); for (const o of M.monstros) if (o.preso) { o.vida = 0; o.morto = true; diz('foge', { m: o }); } M.monstros = M.monstros.filter(o => !o.morto); }

/* Quem perde renasce com metade da barra da Força. Os pontos perdidos podem recuperar-se! */
function cai(m) {
  if (DOIS) { caiu2(m); return; } if (M.peleja) { M.luis.vida = 0; M.luis.golpe = null; acabaPeleja(false); return; }
  const L = M.luis, perdido = Math.floor(restoH('forca') / 2); L.vida = 0; L.golpe = null; J.derrotas++; M.azar++;
  if (M.chefe && !M.chefe.amigo) { const q = M.tentativas = M.tentativas || {}; q[M.chefe.esp] = (q[M.chefe.esp] || 0) + 1; }
  if (M.desafio) { const q = M.tentB = M.tentB || {}, k = M.desafio.b.k; q[k] = (q[k] || 0) + 1; }      // cada batalha perdida fica um pouco mais fácil da próxima vez
  if (m && m.amigo) { const q = M.tentativas = M.tentativas || {}; q['arena' + m.k] = (q['arena' + m.k] || 0) + 1; M.parado = 'morto'; diz('derrota', { m, amigo: true }); return; }
  J.xp.forca -= perdido; M.parado = 'morto';
  const ladrao = m && m.id && !chefao(m) && !m.morto && !m.preso && M.i >= 0;
  if (ladrao) {                                                   // da primeira vez fica mais forte; depois cansa-se, para ninguém ficar preso
    m.vezes = (m.vezes || 0) + 1; m.vidaMax *= m.vezes > 1 ? 0.78 : 1.15; if (m.vezes > 1) m.murro = (m.murro || 1) * 0.84;
    m.nivel++; m.ladrao += perdido; m.vida = m.vidaMax; m.pop = 0.5;
  }
  else if (perdido) { const A2 = M.anel, r = M.renasce, p = { x: L.x, y: L.y }; if (A2) { const d = dist(A2, r) || 1; p.x = A2.x + (r.x - A2.x) / d * (A2.r + 52); p.y = A2.y + (r.y - A2.y) / d * (A2.r + 52); } empurra(p, 20); prende(M, p, 30); M.alma = { x: p.x, y: p.y, valor: (M.alma ? M.alma.valor : 0) + perdido, t: 0 }; }
  diz('derrota', { m, perdido, ladrao });
}
function sorte() {
  return baralha([{ tipo: 'pontos', valor: 10 + 4 * Math.min(4, M.azar) }, { tipo: 'moedas', valor: 15 + M.i * 5 + 5 }, J.pocoes < maxPocoes() ? { tipo: 'pocao' } : { tipo: 'moedas', valor: 10 }]);
}
function renascer(p) {
  if (p && p.tipo === 'pontos') ganha('forca', p.valor); if (p && p.tipo === 'moedas') J.moedas += p.valor; if (p && p.tipo === 'pocao') J.pocoes = Math.min(maxPocoes(), J.pocoes + 1);
  const L = M.luis; J.pocoes = Math.max(1, J.pocoes);
  Object.assign(L, novoCorpo(), { x: M.renasce.x, y: M.renasce.y, invul: 2.6 }); for (const c of M.amigos) { c.x = L.x - 40; c.y = L.y + 12; } J.fome = Math.max(J.fome, 30); J.sede = Math.max(J.sede, 30);
  M.tiros = []; M.marcas = []; M.ondas = []; M.objs = []; M.desafio = null; M.anel = null; M.clones = []; M.ventos = []; M.meteoros = []; M.paraT = 0;
  M.monstros = M.monstros.filter(m => !m.preso && !m.tenente && !m.lutador);
  for (const m of M.monstros) { m.alerta = false; m.acao = null; m.alt = 0; m.some = 0; m.tonto = 0; if (m.chefe) { m.vida = m.vidaMax; m.dorme = true; m.fase = 0; m.esc = null; m.x = m.casa.x; m.y = m.casa.y; m.ritmo = dif().ritmo; m.golpes = FENDAS[M.i].guarda.golpes; } else { m.vida = m.vidaMax; if (dist(m, L) < 330 && !m.ladrao) { m.x = m.casa.x; m.y = m.casa.y; } if (dist(m, L) < 240 && m.esp !== 'espelho') { const a = Math.atan2(m.y - L.y, m.x - L.x) || -1.5; m.x = L.x + Math.cos(a) * 260; m.y = L.y + Math.sin(a) * 260; aperta(m); } } }
  M.chefe = null; M.parado = null; M.socorro = null; if (M.cela && M.cela.fase === 'luta') M.cela.fase = 'espera'; diz('renasceu', {});
}

/* ---------- Coisas no chão ---------- */
function solta(tipo, x, y, valor) { const a = Math.random() * TAU, v = entre(60, 150); M.itens.push({ tipo, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 9, t: 0, valor: valor || 1, voa: true }); }
function soltaMoedas(x, y, n) { const cada = n > 24 ? 5 : n > 10 ? 2 : 1; for (let k = 0; k < Math.ceil(n / cada); k++) solta('moeda', x, y, Math.min(cada, n - k * cada)); }
function partePote(o) { M.obst = M.obst.filter(q => q !== o); if (M.fixos) M.fixos = M.fixos.filter(q => q !== o); M.pausaT = Math.max(M.pausaT, 0.03); diz('pote', { x: o.x, y: o.y }); soltaMoedas(o.x, o.y, inteiro(1, 3)); const r = Math.random(); if (r < 0.16) solta('coracao', o.x, o.y); else if (r < 0.21) solta('pocao', o.x, o.y); else if (r > (J.fome < 50 || J.lanche.length < 1 ? 0.62 : 0.88)) solta('comida', o.x, o.y, escolhe(['banana', 'tomate', 'milho', 'pao'])); }
function bebePocao() {
  const L = M && M.luis; if (!M || M.parado || J.pocoes < 1 || L.vida <= 0 || L.forte > 5) return false;
  J.pocoes--; L.vida = Math.min(vidaMax(), L.vida + curaPocao()); L.forte = 8; diz('bebeu'); return true;
}
/* ---------- Os doze poderes. k = 0, 1 ou 2: qual dos três que ele leva ---------- */
function usaPoder(k) {
  const L = M && M.luis; if (M && !M.parado && L.dragao > 0 && L.vida > 0) return poderDragao(k); const p = J.equip[k]; if (!M || M.parado || !p || L.cds[p] > 0 || L.vida <= 0) return false;
  if (p === 'cura' && L.vida >= vidaMax()) { diz('cheio', {}); return false; }
  const f = poderio(p), gr = grauDe(p), perto = r => inimigos().filter(m => dist(m, L) < r + m.r).sort((a, b) => dist(a, L) - dist(b, L));
  L.cds[p] = esperaDe(p); L.invul = Math.max(L.invul, 0.4); diz('poder', { p });
  if (p === 'dragao') { L.cds[p] += duraDragao(); viraDragao(); return true; }
  if (p === 'terra') for (const m of perto(156 + gr * 9)) { fereBicho(m, 5.5 * f, { dx: m.x - L.x, dy: m.y - L.y, el: 'terra' }); if (!chefao(m)) m.tonto = 1.3; diz('raiz', { x: m.x, y: m.y }); }
  if (p === 'agua') M.ondas.push({ x: L.x, y: L.y, r: 10, vel: 420, max: 214 + gr * 11, bem: true, frio: f, foram: new Set() });
  if (p === 'sol') { const al = perto(340), n = 4 + gr; for (let q = 0; q < n; q++) { const a = Math.atan2(L.dy, L.dx) + (q - (n - 1) / 2) * 0.4; M.tiros.push({ x: L.x, y: L.y - 16, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, r: 9, bala: 'sol', bem: true, vida: 1.8, alvo: al.length ? al[q % al.length] : null }); } }
  if (p === 'raio') for (const m of perto(280).slice(0, 6 + gr)) { fereBicho(m, 6 * f, { dx: m.x - L.x, dy: m.y - L.y, el: 'raio' }); if (!chefao(m)) m.tonto = 1; diz('relampago', { x: m.x, y: m.y }); }
  if (p === 'escudo') { L.estrela = 2.75 + gr * 0.25; L.lento = 0; }
  if (p === 'vento') M.ventos.push({ x: L.x + L.dx * 40, y: L.y + L.dy * 40, vx: L.dx * 90, vy: L.dy * 90, t: 0, dura: 3.2 + gr * 0.3, tique: 0, f });
  if (p === 'clone') M.clones = [-1, 1].map(q => ({ x: L.x + q * 34, y: L.y + 8, vira: q, t: 6 + gr * 0.8, golpeT: 0.2 + (q > 0 ? 0.2 : 0), gesto: 0, passo: 0, anda: 0, f }));
  if (p === 'gigante') { L.gigante = 5 + gr * 0.8; L.passoG = 0; }
  if (p === 'tempo') M.paraT = 2.5 + gr * 0.3;
  if (p === 'cura') { const v = Math.round(vidaMax() * (0.38 + gr * 0.05)); L.vida = Math.min(vidaMax(), L.vida + v); L.lento = 0; diz('cura', { v }); }
  if (p === 'meteoro') { const al = perto(330), n = 6 + gr * 2; for (let q = 0; q < n; q++) { const o = al.length ? al[q % al.length] : null, a = Math.random() * TAU, d = o ? entre(0, 26) : entre(50, 170); M.meteoros.push({ x: (o || L).x + Math.cos(a) * d, y: (o || L).y + Math.sin(a) * d, alvo: q < al.length ? o : null, t: -q * 0.16, cai: 0.5, raio: 48, mult: 3 * f }); } }
  if (p === 'sopro') { L.sopro = 1.9 + gr * 0.2; L.soproT = 0; }
  if (p === 'soma') { L.soma = 6 + gr * 0.6; L.somaN = 0; }
  if (p === 'nove') { const al = perto(420); M.socorro = { ks: baralha([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3 + (gr > 2 ? 1 : 0) + (gr > 4 ? 1 : 0)), t: 0, foi: 0, m: al.find(chefao) || al[0] || null, f, meu: true }; }
  if (p === 'infinito') { L.infinito = 3.6 + gr * 0.4; for (const q in L.cds) if (q !== p && q !== 'dragao') L.cds[q] = 0; }
  return true;
}
function poderesAtivos(dt) {
  const L = M.luis; for (const p in L.cds) if (L.cds[p] > 0) L.cds[p] -= dt * (L.efeito.energia > 0 ? 2 : 1) * (M.elemental && J.elemental === 'infinito' ? 1.2 : 1); for (const k in L.efeito) { L.efeito[k] -= dt; if (L.efeito[k] <= 0) { delete L.efeito[k]; diz('acabou', { p: 'poc' }); } }
  if (L.estrela > 0) {
    L.estrela -= dt; L.invul = Math.max(L.invul, 0.12);
    for (const m of inimigos()) if (dist(m, L) < m.r + 24 && !(m.queima > M.tempo)) { m.queima = M.tempo + 0.4; fereBicho(m, 2.4 * poderio('escudo'), { dx: m.x - L.x, dy: m.y - L.y, leve: chefao(m), el: 'luz' }); if (!chefao(m)) { m.ex *= 2; m.ey *= 2; } if (M.parado) return; }
    if (L.estrela <= 0) diz('acabou', { p: 'escudo' });
  }
  if (L.soma > 0) { L.soma -= dt; if (L.soma <= 0) { L.somaN = 0; diz('acabou', { p: 'soma' }); } }
  if (L.infinito > 0) { L.infinito -= dt; for (const q in L.cds) if (q !== 'infinito' && q !== 'dragao' && L.cds[q] > 0.5) L.cds[q] = 0.5; if (L.infinito <= 0) diz('acabou', { p: 'infinito' }); }
  if (L.gigante > 0) { L.gigante -= dt; L.passoG -= dt; if (L.anda > 0.4 && L.passoG <= 0) { L.passoG = 0.4; diz('pisada', {}); for (const m of inimigos()) if (dist(m, L) < m.r + 56) { fereBicho(m, 0.8 * poderio('gigante'), { dx: m.x - L.x, dy: m.y - L.y, leve: true }); if (M.parado) return; } } if (L.gigante <= 0) diz('acabou', { p: 'gigante' }); }
  if (L.sopro > 0) {
    L.sopro -= dt; const al = miraEm(210, true); if (al) vira(al.x - L.x, al.y - L.y); L.soproT -= dt;
    if (L.soproT <= 0) { L.soproT = 0.16; diz('labareda', {}); for (const m of inimigos()) { const dx = m.x - L.x, dy = m.y - L.y, d = Math.hypot(dx, dy) || 1; if (d < 205 + m.r && (d < m.r + 24 || Math.acos(lim((dx * L.dx + dy * L.dy) / d, -1, 1)) < 0.5)) { fereBicho(m, 1.05 * poderio('sopro'), { dx, dy, leve: true, el: 'fogo' }); if (M.parado) return; } } }
  }
  for (const c of M.clones) {                                      // os gémeos lutam sozinhos
    c.t -= dt; c.golpeT -= dt; if (c.gesto > 0) c.gesto -= dt; let al = null, md = 250; for (const m of inimigos()) { const d = dist(m, c) - m.r; if (d < md && !m.esc && dist(m, L) < 330) { md = d; al = m; } }
    const alvo = al || { x: L.x + (c === M.clones[0] ? -36 : 36), y: L.y + 10, r: 0 }, d = dist(alvo, c) || 1, vai = al ? d > al.r + 26 : d > 14; c.anda = vai ? 1 : 0;
    if (vai) { const v = Math.min(235, d * 6); c.x += (alvo.x - c.x) / d * v * dt; c.y += (alvo.y - c.y) / d * v * dt; empurra(c, 9); prende(M, c, 16); c.passo += dt * 12; } if (Math.abs(alvo.x - c.x) > 4) c.vira = alvo.x < c.x ? -1 : 1;
    if (al && !vai && c.golpeT <= 0) { c.golpeT = 0.46; c.gesto = 0.24; fereBicho(al, 1.15 * c.f, { dx: al.x - c.x, dy: al.y - c.y, leve: true }); if (M.parado) return; }
  }
  if (M.clones.length) { const antes2 = M.clones.length; M.clones = M.clones.filter(c => c.t > 0); if (M.clones.length < antes2) diz('acabou', { p: 'clone' }); }
  for (const v of M.ventos) {
    v.t += dt; v.tique -= dt; const l = inimigos().filter(m => dist(m, v) < 330).sort((a, b) => dist(a, v) - dist(b, v)); if (l[0]) { const d = dist(l[0], v) || 1; v.vx += ((l[0].x - v.x) / d * 120 - v.vx) * dt * 2.5; v.vy += ((l[0].y - v.y) / d * 120 - v.vy) * dt * 2.5; } v.x += v.vx * dt; v.y += v.vy * dt; prende(M, v, 50);
    for (const m of l) { const d = dist(m, v); if (d > 128 + m.r || chefao(m) || m.esp === 'espelho') continue; const k = dt * 3.2; m.x += (v.x - m.x) * k - (m.y - v.y) * k * 1.3; m.y += (v.y - m.y) * k + (m.x - v.x) * k * 1.3; m.tonto = Math.max(m.tonto, 0.25); m.acao = null; }
    if (v.tique <= 0) { v.tique = 0.3; for (const m of l) if (dist(m, v) < 74 + m.r) { fereBicho(m, 1.05 * v.f, { dx: v.x - m.x, dy: v.y - m.y, leve: true }); if (M.parado) return; } }
  }
  M.ventos = M.ventos.filter(v => v.t < v.dura);
  for (const q of M.meteoros) { q.t += dt; if (q.alvo && !q.alvo.morto && q.t < q.cai * 0.5) { q.x = q.alvo.x; q.y = q.alvo.y; } if (!q.foi && q.t >= q.cai) { q.foi = true; diz('estrelaCai', q); for (const m of inimigos()) if (dist(m, q) < q.raio + m.r) { fereBicho(m, q.mult, { dx: m.x - q.x, dy: m.y - q.y, leve: true, el: 'luz' }); if (M.parado) return; } } }
  M.meteoros = M.meteoros.filter(q => !q.foi);
}

/* ---------- Um passo do mundo ---------- */
function empurra(e, raio) {
  let bateu = false;
  for (const o of M.obst) { const dx = e.x - o.x, dy = e.y - o.y, min = o.r + raio, d2 = dx * dx + dy * dy; if (d2 < min * min) { const d = Math.sqrt(d2) || 1; e.x = o.x + dx / d * min; e.y = o.y + dy / d * min; bateu = true; } }
  return bateu;
}
function passo(dt, cmd) {
  if (!M || M.parado) return;
  if (M.pausaT > 0) { M.pausaT -= dt; return; }
  M.tempo += dt; J.tempo += dt; const L = M.luis;
  relogiosLuis(L, dt);
  if (M.paraT > 0) { M.paraT -= dt; if (M.paraT <= 0) diz('acabou', { p: 'tempo' }); } const parados = M.paraT > 0;
  if (M.avisoT > 0) M.avisoT -= dt;
  if (M.agenda) { for (const a of M.agenda) a.t -= dt; const ja = M.agenda.filter(a => a.t <= 0); M.agenda = M.agenda.filter(a => a.t > 0); ja.forEach(a => a.fn()); }
  moveLuis(dt, cmd); golpeia(dt); if (cmd.ataca && !L.golpe) atacar();

  passoDragao(dt); if (M.parado) return; poderesAtivos(dt); if (M.parado) return;
  for (const m of M.monstros.slice()) if (!m.morto) { if (parados) { if (m.pop > 0) m.pop -= dt; if (m.dor > 0) m.dor -= dt; if (m.nasce > 0) m.nasce -= dt; } else pensar(m, dt); if (M.parado) return; }
  separar(); balas(dt); if (M.parado) return;
  marcasEOndas(dt); if (M.parado) return;
  if (!parados) armadilhas(dt); if (M.parado) return;
  coisas(dt);
  M.vilaT = (M.vilaT || 0) - dt; if (M.vilaT <= 0) { M.vilaT = 0.7; confereAldeia(); }
  passoAldeia(dt); if (M.amigos.length) passoAmigos(dt); if (M.parado) return;
  passoLonge(dt); if (M.parado) return;
  if (M.i < 0) { passoGente(dt); passoPovo(dt); if (M.tropa.length) passoTropa(dt); if (M.guardas.length) passoGuardas(dt); if (M.parado) return; }
  if (M.desafio) passoDesafio(dt);
  if (M.raide) passoRaide(dt); if (M.academia) passoAcademia(dt); if (M.lugar) LUGAR[M.lugar].passo(dt); if (M.parado) return; if (M.azr) passoAz(dt);
  if (M.i >= 0 && !M.fim) grupos(dt);
  contexto();
  gatilhos();
}
/* O Luís anda, desliza no gelo, esquiva e não sai do mapa nem do anel */
const relogiosLuis = (L, dt) => { for (const k of ['invul', 'lento', 'forte', 'esqCd', 'armaCd', 'recarga', 'mira', 'comboT']) if (L[k] > 0) L[k] -= dt; };
function moveLuis(dt, cmd) {
  const L = M.luis, n = Math.hypot(cmd.x, cmd.y);
  if (L.esq) { L.esq.t -= dt; L.vx = L.esq.dx * 460; L.vy = L.esq.dy * 460; if (L.esq.t <= 0) { L.esq = null; L.vx *= 0.35; L.vy *= 0.35; } }
  else {
    const k = n > 1 ? 1 / n : 1, vel = 172 * (M.muro && !M.raide && !M.anel ? 1.18 : 1) * (L.lento > 0 ? 0.55 : 1) * (L.golpe ? armaAtual().golpes ? armaAtual().anda : 0.42 : L.mira > 0 ? armaAtual().anda || 1 : 1) * (L.estrela > 0 ? 1.2 : 1) * (L.efeito.pressa > 0 ? 1.28 : 1) * (L.dragao > 0 ? (L.soproD > 0 ? 0.6 : L.golpe ? 1.9 : 1.42) : J.sangue === 'meio' ? 1.08 : 1), poca = L.dragao > 0 ? null : M.lagos.find(o => dist(o, L) < o.r - 6), gelo = poca && !poca.agua, a = 1 - Math.exp(-(gelo ? 1.9 : 14) * dt);
    const v2 = vel * (poca && poca.agua ? 0.74 : 1); L.vx += (cmd.x * k * v2 - L.vx) * a; L.vy += (cmd.y * k * v2 - L.vy) * a;
    if (n > 0.2 && !L.golpe && !(L.mira > 0) && !(L.sopro > 0) && !(L.soproD > 0)) { L.dx = cmd.x / n; L.dy = cmd.y / n; if (Math.abs(L.dx) > 0.12) L.vira = L.dx < 0 ? -1 : 1; }
  }
  L.x += (L.vx + L.ex) * dt; L.y += (L.vy + L.ey) * dt; const q = Math.exp(-dt * 10); L.ex *= q; L.ey *= q;
  if (!(L.dragao > 0)) { empurra(L, RAIO_LUIS * 0.8); if (M.muro) trava(L, RAIO_LUIS * 0.8, true); } prende(M, L, RAIO_LUIS + 4);      // um dragão voa por cima de tudo
  if (M.anel) { const d = dist(L, M.anel), r = M.anel.r - 14; if (d > r) { L.x = M.anel.x + (L.x - M.anel.x) / d * r; L.y = M.anel.y + (L.y - M.anel.y) / d * r; } }
  L.anda = Math.min(1, Math.hypot(L.vx, L.vy) / 120); L.passo += dt * (3 + L.anda * 9);
}
function separar() {
  const ms = M.monstros;
  for (let i = 0; i < ms.length; i++) { const a = ms[i]; if (a.morto || a.nasce > 0 || a.alt > 0 || a.some > 0) continue; for (let j = i + 1; j < ms.length; j++) { const b = ms[j]; if (b.morto || b.nasce > 0 || b.alt > 0 || b.some > 0) continue; const d = dist(a, b) || 1, min = (a.r + b.r) * 0.92; if (d >= min) continue; const f = (min - d) * 0.5, ux = (b.x - a.x) / d, uy = (b.y - a.y) / d, fa = a.chefe || a.esp === 'espelho', fb = b.chefe || b.esp === 'espelho'; if (!fa) { a.x -= ux * f; a.y -= uy * f; } if (!fb) { b.x += ux * f; b.y += uy * f; } } }
  if (ms.some(m => m.morto)) M.monstros = ms.filter(m => !m.morto);
}
function balas(dt) {
  const L = M.luis, parados = M.paraT > 0;
  for (const b of M.tiros) {
    if (parados && !b.bem) continue; b.vida -= dt;
    if (b.arma) { balaArma(b, dt); if (M.parado) return; continue; }
    if (b.bem && b.alvo && !b.alvo.morto) { const d = Math.hypot(b.alvo.x - b.x, b.alvo.y - 14 - b.y) || 1, k = Math.min(1, dt * 7); b.vx += ((b.alvo.x - b.x) / d * 330 - b.vx) * k; b.vy += ((b.alvo.y - 14 - b.y) / d * 330 - b.vy) * k; }
    b.x += b.vx * dt; b.y += b.vy * dt; if (b.m && b.m.pel) balaPel(b);
    if (b.bem) { for (const m of inimigos()) if (Math.hypot(m.x - b.x, m.y - 12 - b.y) < m.r + b.r) { b.vida = 0; fereBicho(m, b.mult || 2.6 * (b.bala === 'sol' ? poderio('sol') : 1), { dx: b.vx, dy: b.vy, el: b.el || (b.bala === 'sol' ? 'fogo' : null), leve: !!b.mult && b.mult < 1.4 }); diz('chamusca', { x: b.x, y: b.y }); if (M.parado) return; break; } }
    else if (b.vida > 0 && !(b.m && b.m.aliado) && Math.hypot(b.x - L.x, b.y - (L.y - 14)) < b.r + 11 && !L.esq) { if (L.estrela > 0) { b.vida = 0; diz('defende', { x: b.x, y: b.y }); } else if (fereLuis(b.dano, b.m)) { b.vida = 0; if (b.bala === 'neve') { L.lento = 1.4; diz('nevada', {}); } if (M.parado) return; } }
    if (M.obst.some(o => o.r > 20 && o.tipo !== 'lava' && Math.hypot(o.x - b.x, o.y - b.y - 10) < o.r * 0.8)) b.vida = 0;
    if (M.anel && !b.bem && dist(b, M.anel) > M.anel.r + 6) b.vida = 0;
  }
  M.tiros = M.tiros.filter(b => b.vida > 0);
}
/* As balas do Luís: faíscas, flechas de gelo, bolas de canhão e o bumerangue */
function balaArma(b, dt) {
  const L = M.luis; b.t += dt;
  if (b.volta) { if (!b.vem && b.t > b.vai) { b.vem = true; b.foram = new Set(); } if (b.vem) { const dx = L.x - b.x, dy = L.y - 15 - b.y, d = Math.hypot(dx, dy) || 1; b.vx = dx / d * 560; b.vy = dy / d * 560; if (d < 26) { b.vida = 0; return; } } }
  if (b.segue) { let al = null, md = 210; for (const m of inimigos()) { const d = Math.hypot(m.x - b.x, m.y - 12 - b.y); if (d < md && !b.foram.has(m)) { md = d; al = m; } } if (al) { const v = Math.hypot(b.vx, b.vy), d = md || 1, k = Math.min(1, dt * 9); b.vx += ((al.x - b.x) / d * v - b.vx) * k; b.vy += ((al.y - 12 - b.y) / d * v - b.vy) * k; } }
  b.x += b.vx * dt; b.y += b.vy * dt;
  for (const m of inimigos()) if (!b.foram.has(m) && Math.hypot(m.x - b.x, m.y - 12 - b.y) < m.r + b.r) {
    b.foram.add(m); if (b.raio) { explode(b); return; } if (b.frio && !chefao(m)) m.frio = Math.max(m.frio, b.frio);
    fereBicho(m, b.mult, { dx: b.vx, dy: b.vy, espada: b.mult < 1.5, leve: b.mult < 1, el: b.el, arma: true }); if (M.parado) return; if (!b.fura && !b.volta) { b.vida = 0; return; }
  }
  for (const o of M.obst) { const d = Math.hypot(o.x - b.x, o.y - b.y - 10); if (o.tipo === 'pote' && d < o.r + b.r + 8) { if (b.raio) { explode(b); return; } partePote(o); if (!b.fura && !b.volta) { b.vida = 0; return; } } else if (!b.volta && o.r > 20 && o.tipo !== 'lava' && d < o.r * 0.8) { if (b.raio) explode(b); b.vida = 0; return; } }
  if (b.vida <= 0 && b.raio) explode(b);
}
/* De quem é a culpa de um golpe que ficou no chão. Nas lutas a brincar tem de se saber quem foi, para o herói não perder pontos */
const culpado = (m, x, y) => (m.amigo ? { ...m, x, y } : { nivel: m.nivel, x, y, murro: m.murro, chefao: chefao(m) });
function marcasEOndas(dt) {
  const L = M.luis;
  const parados = M.paraT > 0;
  if (!parados) for (const q of M.marcas) { q.t += dt; if (!q.foi && q.t >= q.atraso) { q.foi = true; diz('rebenta', q); if (q.m.pel) marcaPel(q); if (!q.m.aliado && Math.hypot(q.x - L.x, (q.y - L.y) * 1.15) < q.raio + 7) { fereLuis(q.dano, culpado(q.m, q.x, q.y)); if (M.parado) return; } } }
  M.marcas = M.marcas.filter(q => q.t < q.atraso + 0.35);
  for (const o of M.ondas) {
    if (parados && !o.bem) continue; o.r += o.vel * dt;
    if (o.bem) { for (const m of inimigos()) if (!o.foram.has(m) && dist(m, o) < o.r + m.r) { o.foram.add(m); fereBicho(m, 2.6 * o.frio, { dx: m.x - o.x, dy: m.y - o.y, el: 'agua' }); m.gelado = (chefao(m) ? 1 : 2.8) * o.frio; m.acao = chefao(m) ? m.acao : null; diz('gela', { m }); } M.tiros = M.tiros.filter(b => b.bem || dist(b, o) > o.r); }
    else { if (o.m.pel) ondaPel(o); if (!o.deu && !o.m.aliado && Math.abs(dist(L, o) - o.r) < 15) { if (fereLuis(o.dano, culpado(o.m, o.x, o.y))) o.deu = true; if (M.parado) return; } }
  }
  M.ondas = M.ondas.filter(o => o.r < o.max);
}
function armadilhas(dt) {
  const L = M.luis, voa = L.dragao > 0;
  for (const a of M.armadilhas) {
    a.t += dt; let mau = false; const perto = voa ? 9999 : Math.hypot(a.x - L.x, a.y - L.y);
    if (a.tipo === 'espinhos') { const c = (a.t + a.f) % 2.8; a.fase = c < 1.6 ? 'dorme' : c < 2.05 ? 'avisa' : 'ativo'; mau = a.fase === 'ativo' && perto < a.r - 2; }
    else if (a.tipo === 'geiser') { const c = (a.t + a.f) % 3.6; a.fase = c < 2 ? 'dorme' : c < 2.85 ? 'avisa' : 'ativo'; if (a.fase === 'ativo' && !a.som) { a.som = 1; if (perto < 300) diz('geiser', a); } if (a.fase === 'dorme') a.som = 0; mau = a.fase === 'ativo' && perto < a.r + 2; }
    else if (a.tipo === 'estalactite') { if (a.fase === 'dorme' && perto < 78 && a.t > 0) { a.fase = 'avisa'; a.q = 0; } else if (a.fase === 'avisa') { a.q += dt; if (a.q > 0.62) { a.fase = 'ativo'; a.q = 0; diz('estala', a); mau = perto < a.r + 6; } } else if (a.fase === 'ativo') { a.q += dt; if (a.q > 0.6) { a.fase = 'dorme'; a.t = -3.5; } } }
    else if (a.tipo === 'remoinho') { const c = (a.t + a.f) % 4.2; a.fase = c < 1.9 ? 'dorme' : c < 2.7 ? 'avisa' : 'ativo'; if (a.fase === 'ativo' && perto < 96 && !L.esq) { const f = 150 * (1 - perto / 130) * dt, n = perto || 1; L.x += (a.x - L.x) / n * f + (a.y - L.y) / n * f * 0.8; L.y += (a.y - L.y) / n * f - (a.x - L.x) / n * f * 0.8; mau = perto < 19; } }
    else if (a.tipo === 'trovao') { const c = (a.t + a.f) % 3.4; a.fase = c < 2.05 ? 'dorme' : c < 2.85 ? 'avisa' : 'ativo'; if (a.fase === 'ativo' && !a.som) { a.som = 1; if (perto < 330 || voa) diz('trovaoT', a); mau = perto < a.r + 4; } if (a.fase === 'dorme') a.som = 0; }
    else if (a.tipo === 'lamina') { const k = 0.5 - 0.5 * Math.cos((a.t * 1.25 + a.f)); a.x = lerp(a.x1, a.x2, k); a.y = lerp(a.y1, a.y2, k); mau = !voa && Math.hypot(a.x - L.x, a.y - L.y) < a.r + 9; }
    if (mau && fereLuis(13, { nivel: forca(), x: a.x, y: a.y })) { umaArmadilha(a); if (M.parado) return; }
  }
}
const umaArmadilha = a => diz('armadilha', { a });
function coisas(dt) {
  const L = M.luis;
  for (const it of M.itens) {
    it.t += dt;
    if (it.voa) { it.x += it.vx * dt; it.y += it.vy * dt; const q = Math.exp(-dt * 5); it.vx *= q; it.vy *= q; empurra(it, 8); prende(M, it, 14); const d = dist(it, L); if (it.t > 0.4 && d < 96) { const v = 330; it.x += (L.x - it.x) / d * v * dt; it.y += (L.y - it.y) / d * v * dt; } if (it.t > 0.3 && d < 22) { if (it.tipo === 'moeda') { J.moedas += it.valor; it.foi = true; diz('moeda', { v: it.valor }); } else if (it.tipo === 'coracao') { L.vida = Math.min(vidaMax(), L.vida + 18); it.foi = true; diz('cura', { v: 18 }); } else if (it.tipo === 'pocao' && J.pocoes < maxPocoes()) { J.pocoes++; it.foi = true; diz('pocao', { x: it.x, y: it.y }); } else if (it.tipo === 'comida') { it.foi = true; if (M.i >= 0 && J.lanche.length < mala().lanche) J.lanche.push(it.valor); else guardaBem(it.valor, 1); diz('apanhou', { b: it.valor }); } } }
    if (it.tipo === 'achado' && dist(it, L) < 34) { it.foi = true; diz('achou', { que: it.que, x: it.x, y: it.y }); conta1('acha', it.que, 1); }
  }
  M.itens = M.itens.filter(i => !i.foi);
  if (M.alma) { M.alma.t += dt; if (dist(M.alma, L) < 34) { const a = M.alma; M.alma = null; diz('alma', { v: a.valor, x: a.x, y: a.y }); ganha('forca', a.valor); } }
  if (M.fonte && dist(M.fonte, L) < M.fonte.r + 26 && L.vida < vidaMax() && !M.chefe) { L.vida = Math.min(vidaMax(), L.vida + dt * 42); M.fonte.t += dt; if (M.fonte.t > 0.35) { M.fonte.t = 0; diz('fonte', {}); } }
}
function grupos(dt) {
  const L = M.luis;
  for (const g of M.grupos) if (!M.monstros.some(m => m.grupo === g)) { g.espera += dt; if (g.espera > 50 && dist(g, L) > 640 && (M.passeio || M.brechas.some(b => !b.fechada))) { g.espera = 0; g.tipo = g.tipo === 'veteranos' ? 'misto' : g.tipo; povoa(g); } }
  M.fomeT -= dt;
  if (M.fomeT <= 0) {
    M.fomeT = entre(9, 16); const l = M.monstros.filter(m => m.grupo && !m.alerta && !m.gente && !m.alvo), c = l[inteiro(0, l.length - 1)];
    if (c) { const o = l.filter(q => q !== c && q.nivel < c.nivel && dist(q, c) < 420).sort((a, b) => dist(a, c) - dist(b, c))[0]; if (o) { c.alvo = o; c.alvoT = 9; } }
  }
}

/* ---------- O que se pode fazer aqui? (botão de ação) ---------- */
function contexto() {
  const L = M.luis; M.contexto = null; if (M.desafio || M.anel || M.raide || M.pista || M.fim && !M.princesa && !M.gaiola) return;
  if (inimigos().some(m => m.alerta && dist(m, L) < 190)) return;
  const op = [];
  for (const b of M.brechas) if (!b.fechada) op.push([dist(b, L) - 66, 'Fechar', { t: 'brecha', b }]);
  for (const p of M.pedras) if (!p.feita) op.push([dist(p, L) - 60, 'Enigma', { t: 'pedra', p }]);
  if (M.cela && M.cela.fase === 'espera') op.push([Math.hypot(L.x, L.y - M.grade.y - 60) - 96, M.cela.foram.length ? 'Lutar' : 'Cela', { t: 'cela' }]);
  if (M.i < 0) contextoVila(op); if (M.academia) contextoAca(op); if (M.lugar) LUGAR[M.lugar].contexto(op); if (M.saida) op.push([dist(M.saida, L) - 62, 'Voltar', { t: 'saida' }]);
  if (M.gaiola && M.fim) op.push([dist(M.gaiola, L) - 92, 'Libertar', { t: 'gaiola' }]);
  if (M.jaula && !M.jaula.aberta && !M.monstros.some(m => m.jaula)) op.push([dist(M.jaula, L) - 66, 'Abrir', { t: 'jaula' }]);
  for (const it of M.itens) if (it.tipo === 'bau' && !it.aberto) op.push([dist(it, L) - 56, 'Abrir', { t: 'bau', it }]);
  if (M.princesa && M.fim) op.push([dist(M.princesa, L) - 80, 'Salvar', { t: 'princesa' }]);
  const b = op.filter(o => o[0] < 0).sort((x, y) => x[0] - y[0])[0]; if (b) M.contexto = { txt: b[1], ...b[2] };
}
const trancas = () => (M && M.i >= 0 ? M.brechas.filter(b => !b.fechada).length + (J.tenentes[M.i] ? 0 : 1) : 0);
const fechadasAqui = () => M.brechas.filter(b => b.fechada).length;
function gatilhos() {
  const L = M.luis;
  if (M.i >= 0 && !M.chefe && !M.desafio && !M.fim) {
    if (!M.passeio && !J.tenentes[M.i] && fechadasAqui() >= 2 && dist(L, M.meio) < 150) { M.parado = 'fala'; diz('tenente', {}); return; }
    if (!M.passeio && trancas() === 0 && dist(L, M.toca) < 165) { M.parado = 'fala'; diz('guarda', {}); return; }
  }
  if (M.jaula && !M.jaula.aberta && !M.jaula.falou && dist(M.jaula, L) < 260) { M.jaula.falou = true; M.parado = 'fala'; diz('jaula', {}); return; }
  if (M.portais && !M.raide && !M.anel) for (const p of M.portais) { const perto = Math.hypot(L.x - p.x, L.y - lim(L.y, p.y - 62, p.y)) < p.r + 8 && !(L.dragao > 0); if (p.i === J.fechadas && J.feitos.treino && perto) { M.parado = 'portal'; diz('portal', { i: p.i }); return; } }
}
/* Começa a luta com um chefe, dentro de um anel de onde não se sai */
function chamaTenente() {
  const T1 = FENDAS[M.i].tenente, A2 = M.meio; afasta(A2);
  const m = criarBicho(T1.esp, T1.nivel, A2.x, A2.y - 90, { tenente: true, alerta: true, golpes: T1.golpes, vidaMax: T1.vida * dif().chefe, cria: T1.cria, nome: T1.nome, cd: 1.1, murro: T1.murro || 1 });
  cansa(m);
  M.chefe = m; M.anel = { ...A2 }; M.parado = null; M.luis.invul = 1; diz('chefe', { m }); return m;
}
function chamaGuarda() { const m = M.guarda; afasta(M.toca); m.dorme = false; m.alerta = true; m.cd = 1.2; cansa(m); M.chefe = m; M.anel = { ...M.toca }; M.parado = null; M.luis.invul = 1; diz('chefe', { m }); return m; }
/* Cada derrota contra um chefe deixa-o mais cansado: quem insiste acaba por vencer */
function cansa(m) {
  const n = Math.min(6, (M.tentativas = M.tentativas || {})[m.esp] || 0), F = FENDAS[M.i], T1 = m.tenente ? F.tenente : F.guarda;
  m.vidaMax = m.vida = T1.vida * dif().chefe * durezaChefe() * (1 - n * 0.075); m.murro = (T1.murro || 1) * (1 - n * 0.07); m.cansadoDe = n;
}
function afasta(A2) { for (const o of M.monstros) if (!o.chefe && dist(o, A2) < A2.r + 40 && o.esp !== 'espelho') { const a = Math.atan2(o.y - A2.y, o.x - A2.x); o.x = A2.x + Math.cos(a) * (A2.r + 60); o.y = A2.y + Math.sin(a) * (A2.r + 60); o.alerta = false; o.acao = null; prende(M, o, o.r + 8); } }

/* ---------- Desafios das brechas ---------- */
function comecaDesafio(b) {
  const D3 = M.desafio = { tipo: b.tipo, b, t: 0, ronda: 0, rondas: 3, tiroT: 2.4, espera: 0.8 }; M.objs = []; M.tiros = []; afasta({ x: b.x, y: b.y, r: b.raio });
  if (b.tipo !== 'corrida') { M.anel = { x: b.x, y: b.y, r: b.raio }; const L = M.luis, d = dist(L, b) || 1; if (d < 44) { L.x = b.x + (L.x - b.x) / d * 50; L.y = b.y + (L.y - b.y) / d * 50 + 1; } }
  M.contexto = null; MONTA[b.tipo](D3); diz('desafio', { tipo: b.tipo, b });
}
const emVolta = (b, k, n, r, a0) => { const a = (a0 === undefined ? -Math.PI / 2 : a0) + k / n * TAU; return { x: b.x + Math.cos(a) * r, y: b.y + Math.sin(a) * r * 0.92 }; };
const erra = (o, dano) => { const L = M.luis; diz('errado', { x: o.x, y: o.y }); L.invul = 0; fereLuis(dano || 8, { nivel: forca(), x: o.x, y: o.y }, 0.6); };
const MONTA = {
  onda(d) {
    const F = FENDAS[M.i], [a, b2, c] = F.especies, x = F.bando === 'misto' ? 'faca' : F.bando, y = F.bando === 'misto' ? 'bomba' : F.bando;
    d.ondas = [[a, a, a, a], [b2, b2, x], M.i > 1 ? [c, y, 'escudo', a] : [c, y, a]]; d.rondas = 3; d.ronda = -1;
  },
  contas(d) { d.rondas = 3; novaConta(d); }, palavras(d) { d.rondas = 3; d.usadas = []; novaConta(d); }, mundo(d) { d.rondas = 3; d.usadas = []; novaConta(d); }, padrao(d) { d.rondas = 3; novaConta(d); },
  multiplos(d) { d.rondas = 2; novasBolhas(d); },
  memoria(d) { d.rondas = 3; d.n = M.i > 1 ? 4 : 3; d.seq = Array.from({ length: d.n + 2 }, () => inteiro(0, 3)); d.fase = 'mostra'; d.pos = -1; d.passoT = 1; for (let k = 0; k < 4; k++) M.objs.push({ tipo: 'pilar', k, ...emVolta(d.b, k, 4, 106, -Math.PI / 4), r: 15, brilho: 0, bate: o => bateMemoria(d, o) }); },
  ordem(d) { d.rondas = 2; novaOrdem(d); },
  soma(d) { d.rondas = 2; novaSoma(d); },
  corrida(d) { d.rondas = 1; d.tempo = 27; d.total = 6; const sit = []; for (let v = 0; v < 900 && sit.length < 6; v++) { const a = Math.random() * TAU, r = entre(150, 430), x = d.b.x + Math.cos(a) * r, y = d.b.y + Math.sin(a) * r; if (livre(M, x, y, 26) && sit.every(s => Math.hypot(s.x - x, s.y - y) > 120) && Math.hypot(x - M.toca.x, y - M.toca.y) > 250) sit.push({ x, y }); } d.total = sit.length; for (const s of sit) M.objs.push({ tipo: 'faisca', ...s, r: 14, t: Math.random() * 5 }); },
  luz(d) {
    d.rondas = 1; const g = 57, L3 = LUZES[M.i % LUZES.length], p = ([x, y]) => ({ x: d.b.x + x * g, y: d.b.y + y * g }); d.fonte = { ...p(L3.de), dir: L3.dir };
    M.objs.push({ tipo: 'emissor', ...p(L3.de), r: 12, dir: L3.dir }); for (const n of L3.nos) M.objs.push({ tipo: 'espelhoLuz', ...p(n), r: 15, dir: inteiro(0, 7), bate: o => { o.dir = (o.dir + 1) % 8; o.pop = 0.15; diz('roda', { o }); tracaLuz(d); } }); tracaLuz(d);
    if (d.acesa) { M.objs[1].dir = (M.objs[1].dir + 3) % 8; tracaLuz(d); }
  },
};
const LUZES = [
  { de: [-2, 2], dir: 0, nos: [[1, 2], [2, 1], [2, -2], [-2, -2]] }, { de: [2, 2], dir: 6, nos: [[2, -1], [1, -2], [-2, -2], [-2, 0]] },
  { de: [-2, -2], dir: 2, nos: [[-2, 1], [-1, 2], [2, 2], [2, -2]] }, { de: [2, -2], dir: 4, nos: [[-1, -2], [-2, -1], [-2, 2], [2, 2], [2, 0]] },
];
function tracaLuz(d) {
  const nos = M.objs.filter(o => o.tipo === 'espelhoLuz'), D8 = k => [Math.cos(k * Math.PI / 4), Math.sin(k * Math.PI / 4)]; let p = { x: d.fonte.x, y: d.fonte.y }, dir = d.fonte.dir; const pts = [{ ...p }], ja = new Set(); d.acesa = false; for (const o of nos) o.aceso = false;
  for (let v = 0; v < 12; v++) {
    const [ux, uy] = D8(dir); let m = null, md = 1e9;
    for (const o of nos.concat({ ...d.b, alvo: true })) { const dx = o.x - p.x, dy = o.y - p.y, a = dx * ux + dy * uy, f = Math.abs(dx * uy - dy * ux); if (a > 8 && f < 8 && a < md) { md = a; m = o; } }
    if (!m) { pts.push({ x: p.x + ux * 95, y: p.y + uy * 95 }); break; } pts.push({ x: m.x, y: m.y }); if (m.alvo) { d.acesa = true; break; } if (ja.has(m)) break; ja.add(m); m.aceso = true; p = m; dir = m.dir;
  }
  d.raio = pts; if (d.acesa && d.t > 0.2) setTimeoutJogo(0.6, () => { if (M.desafio === d) acabaDesafio(); });
}
function novaConta(d) { const hT = { palavras: 'ingles', mundo: 'cultura', contas: 'matematica' }[d.tipo]; d.usadas = d.usadas || []; d.q = (hT && cristalF(M.i, hT, d.errou || 0, d.usadas)) || (d.tipo === 'palavras' ? (M.i === 0 && !DOIS ? perguntaNatEn : perguntaPalavra)(d.usadas, grauH('ingles') + jeito('ingles') - (d.errou || 0)) : d.tipo === 'mundo' ? perguntaMundo(d.usadas, grauH('cultura') + jeito('cultura') - (d.errou || 0)) : d.tipo === 'padrao' ? perguntaPadrao(M.i) : conta(grauConta() - (d.errou || 0))); d.espera = 0.35; M.objs = d.q.opcoes.map((v, k) => ({ tipo: 'cristal', valor: v, ...emVolta(d.b, k, d.q.opcoes.length, 112, -Math.PI / 4), r: 16, t: 0, bate: o => {
  if (d.espera > 0) return; M.objs = [];
  if (o.valor === d.q.certa) { acertou(HAB_DESAFIO[d.tipo], o.x, o.y); d.ronda++; diz('certo', { x: o.x, y: o.y, n: d.ronda }); d.q = null; if (d.ronda >= d.rondas) acabaDesafio(); else setTimeoutJogo(0.8, () => M.desafio === d && novaConta(d)); }
  else { d.q = null; afina(HAB_DESAFIO[d.tipo], false); d.errou = Math.min(3, (d.errou || 0) + 1); rodaDe(o.x, o.y, 7); erra(o); setTimeoutJogo(1.2, () => M.desafio === d && novaConta(d)); }
} })); }
function bateMemoria(d, o) {
  if (d.fase !== 'repete') return; o.brilho = 0.35; diz('nota', { k: o.k });
  if (o.k !== d.seq[d.pos]) { d.fase = 'mostra'; d.pos = -1; d.passoT = 1.1; erra(o, 7); return; }
  d.pos++; if (d.pos >= d.n + d.ronda) { d.ronda++; diz('certo', { x: o.x, y: o.y, n: d.ronda }); if (d.ronda >= d.rondas) acabaDesafio(); else { d.fase = 'mostra'; d.pos = -1; d.passoT = 1.1; } }
}
function novaOrdem(d) {
  const n = 5, max = [30, 60, 100, 90][M.i], vs = new Set(); while (vs.size < n) vs.add(inteiro(2, max)); const l = [...vs].map(v => ({ v, txt: String(v) }));
  if (M.i === 3) { const usados = new Set(); l.forEach(q => { let p, k; do { p = inteiro(2, 9); k = inteiro(2, 9); } while (usados.has(p * k)); usados.add(p * k); q.v = p * k; q.txt = `${p}×${k}`; }); }
  d.certas = l.map(q => q.v).sort((a, b) => a - b); d.pos = 0; d.pisa = null; M.objs = l.map((q, k) => ({ tipo: 'placa', valor: q.v, txt: q.txt, ...emVolta(d.b, k, n, 108), r: 23 }));
}
function novaSoma(d) {
  const vs = new Set(); while (vs.size < 6) vs.add(inteiro(2, 12 + M.i * 6)); const l = [...vs], k = inteiro(2, 3); d.alvo = baralha(l).slice(0, k).reduce((a, b) => a + b, 0); d.soma = 0; d.pisa = null;
  M.objs = l.map((v, j) => ({ tipo: 'placa', valor: v, txt: String(v), ...emVolta(d.b, j, 6, 112), r: 23 }));
}
function passoDesafio(dt) {
  const d = M.desafio, L = M.luis, b = d.b; d.t += dt; if (d.espera > 0) d.espera -= dt; for (const o of M.objs) { if (o.t !== undefined) o.t += dt; if (o.brilho > 0) o.brilho -= dt; if (o.pop > 0) o.pop -= dt; }
  if (['contas', 'ordem', 'soma', 'luz', 'palavras', 'padrao', 'multiplos', 'mundo'].includes(d.tipo)) {                    // a brecha defende-se
    d.tiroT -= dt; if (d.tiroT <= 0) { d.tiroT = entre(2.1, 3.1) * (d.tipo === 'luz' || d.tipo === 'soma' ? 1.7 : 1) / dif().ritmo; const a = Math.atan2(L.y - b.y, L.x - b.x), n = 1 + (M.i > 1 ? 1 : 0) + (M.i > 4 ? 1 : 0); for (let k = 0; k < n; k++) { const q = a + (k - (n - 1) / 2) * 0.4; M.tiros.push({ x: b.x, y: b.y - 14, vx: Math.cos(q) * 150, vy: Math.sin(q) * 150, r: 7, dano: 10, bala: 'padrao', vida: 2, m: { nivel: forca() } }); } diz('brechaAtira', { b }); }
  }
  if (d.tipo === 'onda') {
    if (!M.monstros.some(m => m.preso) && d.espera <= 0) {
      d.ronda++; if (d.ronda >= d.rondas) { acabaDesafio(); return; } d.espera = 0.6; const F = FENDAS[M.i], n = Math.min(5, (M.tentB || {})[b.k] || 0), l = n > 2 && d.ondas[d.ronda].length > 2 ? d.ondas[d.ronda].slice(0, -1) : d.ondas[d.ronda]; diz('leva', { n: d.ronda + 1, de: d.rondas });
      l.forEach((esp, k) => { const p = emVolta(b, k, l.length, 100, Math.random()); criarBicho(esp, F.especies.indexOf(esp) === 0 ? inteiro(F.nasce[0], F.nasce[1]) : F.nasce[1] + inteiro(0, 2), p.x, p.y, { preso: true, alerta: true, nasce: 0.8, cd: entre(1, 2.2), murro: 1 - n * 0.09 }); if (n) { const m = M.monstros[M.monstros.length - 1]; m.vida = m.vidaMax *= 1 - n * 0.1; } });
    }
  } else if (d.tipo === 'memoria' && d.fase === 'mostra') {
    d.passoT -= dt; if (d.passoT <= 0) { d.pos++; if (d.pos >= d.n + d.ronda) { d.fase = 'repete'; d.pos = 0; diz('repete', {}); } else { const o = M.objs.find(q => q.k === d.seq[d.pos]); o.brilho = 0.42; d.passoT = 0.62 / dif().ritmo; diz('nota', { k: o.k }); } }
  } else if (d.tipo === 'ordem' || d.tipo === 'soma') {
    const em = M.objs.find(o => o.tipo === 'placa' && Math.hypot(o.x - L.x, (o.y - L.y) * 1.2) < o.r) || null;
    if (em !== d.pisa) { d.pisa = em; if (em && d.espera <= 0) {
      if (d.tipo === 'ordem') { if (!em.on) { if (em.valor === d.certas[d.pos]) { em.on = true; d.pos++; diz('nota', { k: d.pos }); if (d.pos >= d.certas.length) { d.ronda++; diz('certo', { x: em.x, y: em.y, n: d.ronda }); if (d.ronda >= d.rondas) acabaDesafio(); else { d.espera = 1; setTimeoutJogo(0.7, () => M.desafio === d && novaOrdem(d)); } } } else { for (const o of M.objs) o.on = false; d.pos = 0; erra(em); } } }
      else { em.on = !em.on; d.soma += em.on ? em.valor : -em.valor; diz('nota', { k: em.on ? 3 : 1 }); if (d.soma === d.alvo) { d.ronda++; diz('certo', { x: em.x, y: em.y, n: d.ronda }); if (d.ronda >= d.rondas) acabaDesafio(); else { d.espera = 1; setTimeoutJogo(0.7, () => M.desafio === d && novaSoma(d)); } } }
    } }
  } else if (d.tipo === 'corrida') {
    d.tempo -= dt; for (const o of M.objs) if (!o.foi && dist(o, L) < 32) { o.foi = true; diz('faisca', { x: o.x, y: o.y }); } M.objs = M.objs.filter(o => !o.foi);
    if (!M.objs.length) acabaDesafio(); else if (d.tempo <= 0) { M.desafio = null; M.objs = []; diz('falhou', { b }); }
  }
}
function acabaDesafio() {
  const d = M.desafio; if (!d) return; const b = d.b, i = M.i, F = FENDAS[i]; M.desafio = null; M.anel = null; M.objs = []; M.tiros = []; b.fechada = true; b.t = 0; J.brechas[i][b.k] = 1; M.renasce = { x: b.x, y: b.y + 46 };
  for (const m of M.monstros) if (m.preso) m.morto = true; M.monstros = M.monstros.filter(m => !m.morto);
  soltaMoedas(b.x, b.y, 22); solta(J.pocoes < maxPocoes() && b.k % 2 ? 'pocao' : 'coracao', b.x, b.y); let novo = null;
  if (F.poderEm === b.k) { recebePoder(F.poder); novo = F.poder; } else J.escolhas++;
  diz('brecha', { b, faltam: M.brechas.filter(q => !q.fechada).length, poder: novo }); ganha(HAB_DESAFIO[d.tipo] || 'logica', 22, b.x, b.y);
}

/* ---------- Arena: lutas amigáveis contra outras pessoas ---------- */
function comecaLuta(k) {
  const q = LUTADORES[k], A2 = { ...LUGARES.arena, r: 128 }; afasta(A2); const L = M.luis; L.x = A2.x; L.y = A2.y + 66; L.vida = vidaMax(); M.anel = A2;
  const m = criarBicho('lutador', Math.max(1, forca() + q.mais), A2.x, A2.y - 56, { lutador: true, amigo: true, alerta: true, golpes: q.golpes, vidaMax: q.vida * dif().chefe, quem: q.quem, nome: q.nome, premio: q.premio, k, cd: 1.2, perto: q.perto || 70, r: q.r || 18 });
  const n = Math.min(6, (M.tentativas || {})['arena' + k] || 0); m.vidaMax = m.vida = m.vidaMax * (1 - n * 0.08); m.murro = 1 - n * 0.08; m.cansadoDe = n;   // quem insiste acaba por vencer
  M.chefe = m; M.contexto = null; diz('chefe', { m }); return m;
}
