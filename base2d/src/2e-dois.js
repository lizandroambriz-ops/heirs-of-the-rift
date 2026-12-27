/* =====================================================================
   2e. A DOIS: dois jogadores na mesma arena  (aqui não se desenha nada)
   Em todo o jogo, «o Luís» são duas coisas: J (a ficha) e M.luis (o corpo).
   Aqui há dois de cada, e vez(k, ...) põe no lugar os do jogador k. Assim
   as armas, os poderes e os inimigos são exatamente os mesmos da aventura.
   ===================================================================== */
const RAIO_2 = 214, MEIO_2 = 240;                          // a arena, e metade do quadrado que se vê sempre
const TUDO_VISTO = new Proxy({}, { get: () => 1, set: () => true });
const PODERES_2 = ['terra', 'sol', 'escudo', 'cura', 'raio', 'agua', 'vento', 'clone', 'soma', 'gigante', 'meteoro', 'sopro'];
const LIVRES_2 = { armas: ['espada', 'pistola', 'machado'], poderes: ['terra', 'sol', 'escudo', 'cura'] };      // estes há sempre; os outros ganham-se na aventura
/* Cada nível do jogo a dois: a região, o chefe e se ele é tenente ou guardião */
const NIVEIS_2 = [[0, 'tenente'], [1, 'tenente'], [2, 'tenente'], [3, 'tenente'], [5, 'tenente'], [6, 'tenente'], [0, 'guarda'], [1, 'guarda'], [2, 'guarda'], [3, 'guarda'], [5, 'guarda'], [6, 'guarda'], [4, 'guarda']];
const nivel2 = n => NIVEIS_2[(n - 1) % NIVEIS_2.length], nivelDeles = n => 1 + (n - 1) * 4;
/* Perguntas ao gosto de cada um: fácil, médio, difícil e muito difícil */
const GRAUS_2 = ['Fácil', 'Médio', 'Difícil', 'Muito difícil'], GRAU_CONTA_2 = [0, 2, 4, 7], GRAU_SABER_2 = [0, 1, 2, 4];

/* ---------- Os jogadores ---------- */
function ficha2(q, nivel, grau) {
  const j = novoLuis(); Object.assign(j, { nome: q.nome, heroi: { p: q.p, c: q.c, f: '' }, arma: q.arma, armas: [q.arma], dicas: TUDO_VISTO, fome: 100, sede: 100, pocoes: 0, novos: [] });
  j.espada = { nome: FENDAS[lim(Math.floor(nivel / 8), 0, 6)].espada.nome, nivel: 1 + Math.floor(nivel / 4), pts: 0 }; j.xp = { forca: (nivel - 1) * PONTOS, logica: 0, matematica: 0, ingles: 0, cultura: 0 }; j.feitos = { chegada: 1, treino: 1 };
  for (const p of q.poderes) if (PODERES[p]) { j.poderes.push(p); j.grau[p] = lim(grau, 1, GRAU_MAX); } j.equip = [q.poderes[0] || null, q.poderes[1] || null, null]; j.obras.casa = q.vida || 0; return j;
}
const bonecoDe = k => ({ id: 900001 + k, rival: true, k, esp: 'lutador', nome: '', nivel: 1, x: 0, y: 0, r: 15, vida: 1e6, vidaMax: 1e6, peso: 1, ex: 0, ey: 0, tonto: 0, gelado: 0, frio: 0, fraco: 0, dor: 0, pop: 0, cd: 0, alt: 0, nasce: 0, some: 0, esc: null, fase: 0, alerta: true, acao: null, casa: { x: 0, y: 0 } });
const novoJogador = (k, q) => ({ k, q, j: null, L: null, clones: [], ventos: [], meteoros: [], socorro: null, rasto: [], boneco: bonecoDe(k), pts: 0, certas: 0, venceu: 0, caido: 0, ajuda: 0, longe: !!q.longe });
const vivos2 = () => DOIS.ps.filter(P => P.L && !P.caido && P.L.vida > 0);
/* Faz qualquer coisa como se fosse o jogador k */
function vez(k, fn) {
  const D = DOIS, P = D.ps[k], a = [J, M.luis, M.clones, M.ventos, M.meteoros, M.socorro, D.k]; J = P.j; M.luis = P.L; M.clones = P.clones; M.ventos = P.ventos; M.meteoros = P.meteoros; M.socorro = P.socorro; D.k = k;
  try { return fn(P); } finally {
    P.L = M.luis; P.clones = M.clones; P.ventos = M.ventos; P.meteoros = M.meteoros; P.socorro = M.socorro; for (const l of [M.tiros, M.ondas]) for (const b of l) if (b.bem && b.dono === undefined) b.dono = k;
    J = a[0]; M.luis = a[1]; M.clones = a[2]; M.ventos = a[3]; M.meteoros = a[4]; M.socorro = a[5]; D.k = a[6];
  }
}
/* Na luta de um contra o outro, o rival aparece na lista de inimigos como um boneco; o que lhe acontecer passa para o jogador a sério */
function comRival(P, fn) {
  if (DOIS.modo !== 'contra') { fn(); return; } const R = DOIS.ps[1 - P.k], b = R.boneco, L = R.L; Object.assign(b, { x: L.x, y: L.y, nivel: forca(), vida: 1e6, ex: 0, ey: 0, tonto: 0, gelado: 0, frio: 0, acao: null, morto: false, alt: 0 });
  const dentro = DOIS.fase === 'luta' && L.vida > 0 && !(L.invul > 0) && !L.esq && !(L.estrela > 0); if (dentro) M.monstros.push(b); try { fn(); } finally { M.monstros = M.monstros.filter(m => m !== b); }
  const u = 1e6 - b.vida; if (dentro && u > 0) vez(R.k, () => levaDoRival(P, u, b));
}
/* Um contra o outro tem de ser justo: umas armas batem menos, outras mais */
const JUSTO_2 = { espada: 1.3, pistola: 1.3, machado: 1, bumerangue: 1.4, arco: 0.9, canhao: 0.6, chicote: 1.3, tridente: 1.1, varinha: 1, martelo: 1, ancora: 0.92, lanca: 0.75 };
function levaDoRival(P, u, b) {
  const L = M.luis, gi = L.gigante > 0 || L.dragao > 0, v = Math.max(1, Math.round(lim(u * 3.9 * (JUSTO_2[P.j.arma] || 1) * (P.L.gigante > 0 ? 0.66 : 1), 2, 15) * (gi ? 0.6 : 1))); L.vida -= v; L.invul = 0.42; L.golpe = null; L.fila = false; if (!gi) { L.ex += b.ex * 1.1; L.ey += b.ey * 1.1; }
  if (b.gelado > 0) L.lento = Math.max(L.lento, 1.7); else if (b.tonto > 0.3 || b.frio > 0) L.lento = Math.max(L.lento, 0.8); M.pausaT = Math.max(M.pausaT, 0.04); diz('dor', { v }); if (L.vida <= 0) caiu2(P);
}

/* ---------- A arena ---------- */
function criarDois(modo, qs, op) {
  DOIS = Object.assign({ modo, ps: qs.map((q, k) => novoJogador(k, q)), nivel: 1, grauQ: 1, k: 0, fase: 'entra', t: 0, vaga: 0, ronda: 1, q: null, usadas: [], quem: 0, tema: inteiro(0, 2), erros: 0, espera: 0, duplos: 0, perdas: 0, contagem: 0, deitado: false, ganhos: { forca: 0, matematica: 0, ingles: 0, cultura: 0 }, moedas: 0 }, op); arena2();
}
function arena2() {
  const D = DOIS, i = D.modo === 'contra' ? [0, 5, 1, 3, 2, 6][(D.ronda - 1) % 6] : nivel2(D.nivel)[0], m = base(i, 285, 285, FENDAS[i].semente + 9), rnd = semente(FENDAS[i].semente + 9); M = m; m.dz = 0; m.dois = true; m.azar = D.perdas; m.anel = { x: 0, y: 0, r: RAIO_2 }; m.toca = m.meio = { ...m.anel }; m.renasce = m.entrada;
  for (let k = 0; k < 46; k++) { const x = (rnd() * 2 - 1) * 270, y = (rnd() * 2 - 1) * 270; if (livre(m, x, y, 14)) m.enfeites.push({ x, y, v: rnd(), e: 0.7 + rnd() * 0.5 }); }
  const nv = D.modo === 'contra' ? 10 : nivelDeles(D.nivel) + 1; for (const P of D.ps) { P.j = ficha2(P.q, nv, D.modo === 'contra' ? 2 : 1 + Math.floor(D.nivel / 2)); P.L = null; P.clones = []; P.ventos = []; P.meteoros = []; P.socorro = null; P.caido = 0; P.ajuda = 0; vez(P.k, () => { M.luis = novoCorpo(); }); poeNoSitio(P); } m.luis = D.ps[0].L;
  Object.assign(D, { fase: 'entra', t: 0, vaga: 0, q: null, erros: 0, espera: 7, contagem: 0 });
}
function poeNoSitio(P) { const L = P.L, s = P.k ? -1 : 1; if (DOIS.deitado) { L.x = -s * 118; L.y = 0; } else { L.x = 0; L.y = s * 118; } L.dx = DOIS.deitado ? s : 0; L.dy = DOIS.deitado ? 0 : -s; L.vira = DOIS.deitado ? s : P.k ? -1 : 1; L.vx = L.vy = L.ex = L.ey = 0; }

/* ---------- Os inimigos ---------- */
/* Cada vez que perdem um nível, da vez seguinte ele fica um bocadinho mais fácil */
const forca2 = () => { const n = DOIS.nivel, k = 1 - Math.min(5, DOIS.perdas) * 0.09; return { vida: (1.3 + 0.24 * n) * k, murro: Math.min(1.35, 0.56 + 0.055 * n) * k, ritmo: 1 + Math.min(0.3, n * 0.022), chefe: (90 + 34 * n) * k }; };
function sitioLivre2(longe) { for (let k = 0; k < 40; k++) { const a = Math.random() * TAU, r = RAIO_2 * (0.35 + Math.random() * 0.5), p = { x: Math.cos(a) * r, y: Math.sin(a) * r }; if (vivos2().every(P => dist(P.L, p) > longe) && M.monstros.every(m => dist(m, p) > 34)) return p; } const a = Math.random() * TAU; return { x: Math.cos(a) * 160, y: Math.sin(a) * 160 }; }
function nasce2(esp, nv, op) { const f = forca2(), p = sitioLivre2(105); return vez(0, () => criarBicho(esp, nv, p.x, p.y, Object.assign({ vidaMax: CORPOS[esp].vida * f.vida, murro: f.murro, ritmo: f.ritmo, nasce: 0.9 + Math.random() * 0.5, alerta: true, preso: true }, op))); }
/* Um grupo: começa com os mais fracos da região; a partir do segundo já vêm bandidos, e às vezes um dourado */
function vaga2() {
  const D = DOIS, F = FENDAS[M.i], [a, b, c] = (F.especies || FENDAS[3].especies), n = 3 + Math.min(3, Math.floor((D.nivel + D.vaga) / 2)), nv = nivelDeles(D.nivel), bando = F.bando === 'misto' || !F.bando ? escolhe(['faca', 'arco', 'bomba', 'escudo']) : F.bando;
  for (let k = 0; k < n; k++) nasce2(k % 5 === 4 ? c : k % 3 === 2 ? (D.vaga > 1 ? bando : b) : k % 2 && D.vaga > 1 ? b : a, nv + inteiro(0, 1 + D.vaga), { elite: D.vaga === 3 && k === 2 && D.nivel > 1 });
}
function chefe2() {
  const D = DOIS, [i, que] = nivel2(D.nivel), Q = FENDAS[i][que], f = forca2(), m = vez(0, () => criarBicho(Q.esp, nivelDeles(D.nivel) + 5, 0, 0, { [que === 'guarda' ? 'chefe' : 'tenente']: true, golpes: Q.golpes, vidaMax: f.chefe * (Q.esp === 'dragaoG' ? 0.95 : 1), cria: Q.cria, nome: Q.nome, murro: f.murro * 0.92, ritmo: f.ritmo, nasce: 1.2, alerta: true, preso: true, duelou: true, cd: 1.6 })); M.chefe = m;
  for (const P of vivos2()) if (dist(P.L, m) < 90) { const d = dist(P.L, m) || 1; P.L.x = P.L.x / d * 120 || 0; P.L.y = P.L.y / d * 120 || 120; } diz('chefe2', { m });
}
/* Cada inimigo escolhe um dos dois: o mais perto, com um bocadinho de teimosia */
function alvo2(m) { const l = vivos2(); if (!l.length) return DOIS.ps[0]; let P = l.find(q => q.k === m.alvoP); m.trocaT = (m.trocaT || 0) - 1 / 60; if (!P || m.trocaT <= 0) { m.trocaT = entre(1.2, 2.6); P = l.reduce((a, b) => (dist(a.L, m) * (a.k === m.alvoP ? 0.8 : 1) <= dist(b.L, m) * (b.k === m.alvoP ? 0.8 : 1) ? a : b)); m.alvoP = P.k; } return P; }
/* O golpe era para um, mas quem estiver no vermelho também leva */
function tambemApanha(m, dt) {
  const a = m.acao, L = M.luis; if (!a || L.vida <= 0) return; const G = a.G, d = dist(m, L); if (a.fase === 'rec') { if (G.modo === 'salta' && a.t === 0 && d < m.r + 30) fereLuis(G.dano, m, 1.4); return; } if (a.fase !== 'ativo' || (a.deu2 && G.modo !== 'gira' && G.modo !== 'sopro')) return; let ok = false, f = 1.1;
  if (G.modo === 'pulo') ok = a.t / a.dur > 0.4 && d < m.r + 15; else if (G.modo === 'investe') { ok = d < m.r + 15; f = 1.4; } else if (G.modo === 'corte' || G.modo === 'sopro') ok = noArco(m, a, G.raio, G.arco); else if (G.modo === 'gira') ok = d < G.raio + 8; else if (G.modo === 'nuvem') ok = a.t < dt * 1.5 && d < G.raio + 8;
  else if (G.modo === 'feixe') { const px = L.x - m.x, py = L.y - m.y, ao = px * a.dx + py * a.dy; ok = ao > 0 && ao < G.longo && Math.abs(px * a.dy - py * a.dx) < G.larg + 9; } if (ok && fereLuis(G.dano, m, f)) a.deu2 = true;
}
/* Um à frente e outro atrás: se os dois baterem no mesmo inimigo de lados opostos, o golpe quase dobra */
function duplo2(m) {
  const D = DOIS, k = D.k, L = D.ps[k].L, b = m.bate2 || (m.bate2 = [null, null]), a = Math.atan2(m.y - L.y, m.x - L.x), o = b[1 - k]; b[k] = { t: M.tempo, a }; if (!o || M.tempo - o.t > 1.1 || Math.abs(((a - o.a + Math.PI * 5) % TAU) - Math.PI) < 1.9) return 1;
  if (!(M.tempo - m.duploT < 1.2)) { m.duploT = M.tempo; D.duplos++; diz('duplo2', { m }); } return 1.8;
}
function venceu2(m) {
  const D = DOIS, P = D.ps[D.k], n = m === M.chefe ? 25 : m.elite ? 8 : 3; m.morto = true; M.monstros = M.monstros.filter(o => o !== m); P.pts += n; D.ganhos.forca += m === M.chefe ? 10 : 1; diz('vence2', { m, n, k: D.k, chefe: m === M.chefe });
  if (m === M.chefe) { M.chefe = null; M.tiros = M.tiros.filter(b => b.bem); M.marcas = []; M.ondas = M.ondas.filter(o => o.bem); M.objs = []; for (const o of M.monstros) { o.morto = true; diz('foge', { m: o }); } M.monstros = []; M.agenda = []; D.q = null; D.fase = 'venceu'; D.t = 0; }
  else if (Math.random() < 0.18) solta('coracao', m.x, m.y);
}
function caiu2() {
  const D = DOIS, P = D.ps[D.k], L = M.luis; if (P.caido) return; Object.assign(L, { vida: 0, golpe: null, dragao: 0, gigante: 0, estrela: 0, sopro: 0, soproD: 0, merg: null, alt: 0, esq: null, vx: 0, vy: 0 }); M.clones = []; P.caido = 1; P.ajuda = 0; diz('caiu2', { k: P.k, x: L.x, y: L.y });
  if (D.modo === 'contra') { const R = D.ps[1 - P.k]; R.venceu++; D.fase = R.venceu > 2 ? 'fim' : 'ponto'; D.t = 0; D.ultimo = R.k; M.tiros = []; M.ondas = []; M.objs = []; D.q = null; diz('ponto2', { k: R.k }); } else if (D.ps.every(q => q.caido)) { D.fase = 'perdeu'; D.t = 0; }
}

/* ---------- Os cristais com perguntas ---------- */
function pergunta2(grau, tema, usadas) { const g2 = lim(grau, 0, 3), q = tema === 0 ? conta(GRAU_CONTA_2[g2]) : tema === 1 ? perguntaPalavra(usadas, GRAU_SABER_2[g2]) : perguntaMundo(usadas, GRAU_SABER_2[g2]); q.h = ['matematica', 'ingles', 'cultura'][tema]; q.t2 = q.cru || q.txt.includes('=') ? q.txt : q.txt + ' = ?'; return q; }
function cristais2() {
  const D = DOIS; D.quem = 1 - D.quem; D.tema = (D.tema + 1) % 3; const q = pergunta2((D.ps[D.quem].q.grau || 0) - D.erros, D.tema, D.usadas), l = q.opcoes.slice(0, 4), a0 = Math.PI / 4 + entre(-0.2, 0.2); D.q = q; M.objs = M.objs.filter(o => !o.deDois);
  l.forEach((v, k) => { const a = a0 + k / l.length * TAU; M.objs.push({ tipo: 'cristal', deDois: true, valor: v, x: Math.cos(a) * RAIO_2 * 0.68, y: Math.sin(a) * RAIO_2 * 0.66 + 10, r: 16, t: 0, bate: responde2 }); }); diz('cristais2', { k: D.quem });
}
const PREMIOS_2 = { vida: 'Mais vida!', forca: 'Super força!', pressa: 'Super rápido!', dragao: 'Virou dragão!' };
function responde2(o) {
  const D = DOIS, P = D.ps[D.k], L = M.luis, certo = o.valor === D.q.certa, h = D.q.h; M.objs = M.objs.filter(q => !q.deDois); let premio = null;
  if (certo) {
    P.certas++; P.pts += 5; D.ganhos[h] += 5; D.erros = 0;
    if (D.modo === 'contra') { premio = !D.online && Math.random() < 0.22 ? 'dragao' : escolhe(L.vida < vidaMax() * 0.6 ? ['vida', 'vida', 'forca'] : ['forca', 'pressa', 'vida']); if (premio === 'vida') L.vida = Math.min(vidaMax(), L.vida + 32); else if (premio === 'dragao') { L.dragao = L.dragaoMax = 8; L.corD = P.q.c === 1 || P.q.c === 4 ? 'fogo' : P.q.c === 2 ? 'terra' : P.q.c === 0 ? 'agua' : 'raio'; L.gigante = L.sopro = 0; L.golpe = null; L.invul = 0.8; L.cdsD = { sopro: 0, rugido: 0, mergulho: 0 }; } else L.efeito[premio] = 9; }
    else { premio = 'todos'; for (const Q of D.ps) { if (Q.caido) levanta2(Q); vez(Q.k, () => { M.luis.vida = Math.min(vidaMax(), M.luis.vida + vidaMax() * 0.4); M.luis.cds = {}; }); } }
  } else { D.erros++; if (D.modo === 'contra') { L.vida = Math.max(1, L.vida - 8); L.lento = Math.max(L.lento, 1.2); } }
  diz('resposta2', { certo, x: o.x, y: o.y, k: P.k, premio, certa: D.q.certa, h }); D.q = null; D.espera = certo || D.erros > 1 ? (D.modo === 'contra' ? entre(9, 13) : 0) : 1.1; if (D.erros > 1) D.erros = 0; if (D.modo === 'juntos' && !(D.espera > 0)) { D.fase = 'pausa'; D.t = 0; }
}
function levanta2(P) { P.caido = 0; P.ajuda = 0; vez(P.k, () => { M.luis.vida = Math.max(M.luis.vida, Math.round(vidaMax() * 0.45)); M.luis.invul = 2; M.luis.golpe = null; }); diz('levanta2', { k: P.k, x: P.L.x, y: P.L.y }); }

/* ---------- Um passo do mundo, com os dois ---------- */
const vazio2 = { x: 0, y: 0, ataca: false };
/* fala = depois de cada vez, para mostrar no ecrã o que aconteceu a esse jogador */
function passo2(dt, cmds, fala2) {
  const D = DOIS, trata9 = fala2 || (() => {}); if (!M || !D) return; if (M.pausaT > 0) { M.pausaT -= dt * (D.online ? 9 : 2); return; } M.tempo += dt; D.t += dt; const parados = D.fase === 'entra' || D.fase === 'ponto' || D.fase === 'fim';
  if (M.agenda && M.agenda.length) vez(0, () => { for (const a of M.agenda) a.t -= dt; const ja = M.agenda.filter(a => a.t <= 0); M.agenda = M.agenda.filter(a => a.t > 0); ja.forEach(a => a.fn()); trata9(); });
  for (const P of D.ps) { if (P.caido) continue; vez(P.k, () => { const L = M.luis, c = parados ? vazio2 : cmds[P.k] || vazio2; relogiosLuis(L, dt); if (P.longe) seguePosicao2(P, dt); else moveLuis(dt, c); comRival(P, () => { golpeia(dt); if (c.ataca && !L.golpe) atacar(); passoDragao(dt); poderesAtivos(dt); }); trata9(); }); }
  separa2(); for (const m of M.monstros.slice()) if (!m.morto) { const P = alvo2(m); vez(P.k, () => { pensar(m, dt); trata9(); }); const R = D.ps[1 - P.k]; if (m.acao && !m.morto && !R.caido) vez(R.k, () => { tambemApanha(m, dt); trata9(); }); }
  separar(); balas2(dt, trata9); marcas2(dt, trata9); coisas2(dt, trata9); D.modo === 'contra' ? regraContra(dt) : regraJuntos(dt); if (DOIS) vez(0, () => trata9());
}
function separa2() { const [A, B] = DOIS.ps; if (A.caido || B.caido || A.L.alt > 20 || B.L.alt > 20) return; const d = dist(A.L, B.L) || 1, f = 22 - d; if (f <= 0) return; const ux = (B.L.x - A.L.x) / d || 0, uy = (B.L.y - A.L.y) / d || 1; if (!A.longe) { A.L.x -= ux * f / 2; A.L.y -= uy * f / 2; } if (!B.longe) { B.L.x += ux * f / 2; B.L.y += uy * f / 2; } }
function balas2(dt, trata9) {
  const todas = M.tiros, ficam = [];
  for (const P of DOIS.ps) { const meus = todas.filter(b => b.bem && b.dono === P.k); if (!meus.length) continue; M.tiros = meus; vez(P.k, () => { comRival(P, () => balas(dt)); trata9(); }); ficam.push(...M.tiros); }
  M.tiros = todas.filter(b => !b.bem); for (const b of M.tiros) { b.vida -= dt; b.x += b.vx * dt; b.y += b.vy * dt; if (Math.hypot(b.x, b.y) > RAIO_2 + 8) b.vida = 0; for (const P of vivos2()) if (b.vida > 0 && Math.hypot(b.x - P.L.x, b.y - (P.L.y - 14)) < b.r + 11 && !P.L.esq) vez(P.k, () => { const L = M.luis; if (L.estrela > 0) { b.vida = 0; diz('defende', { x: b.x, y: b.y }); } else if (fereLuis(b.dano, b.m)) { b.vida = 0; if (b.bala === 'neve') L.lento = 1.4; } trata9(); }); }
  M.tiros = M.tiros.filter(b => b.vida > 0).concat(ficam);
}
function marcas2(dt, trata9) {
  for (const q of M.marcas) { q.t += dt; if (q.foi || q.t < q.atraso) continue; q.foi = true; diz('rebenta', q); for (const P of vivos2()) if (Math.hypot(q.x - P.L.x, (q.y - P.L.y) * 1.15) < q.raio + 7) vez(P.k, () => { fereLuis(q.dano, { nivel: q.m.nivel, x: q.x, y: q.y, murro: q.m.murro, chefao: chefao(q.m) }); trata9(); }); } M.marcas = M.marcas.filter(q => q.t < q.atraso + 0.35);
  const todas = M.ondas, marcas = M.marcas, ficam = []; for (const P of DOIS.ps) { const minhas = todas.filter(o => o.bem && o.dono === P.k); if (!minhas.length) continue; M.ondas = minhas; M.marcas = []; vez(P.k, () => { comRival(P, () => marcasEOndas(dt)); trata9(); }); ficam.push(...M.ondas); }
  M.marcas = marcas; M.ondas = todas.filter(o => !o.bem); for (const o of M.ondas) { o.r += o.vel * dt; o.deuA = o.deuA || [0, 0]; for (const P of vivos2()) if (!o.deuA[P.k] && Math.abs(dist(P.L, o) - o.r) < 15) vez(P.k, () => { if (fereLuis(o.dano, { nivel: o.m.nivel, x: o.x, y: o.y, murro: o.m.murro, chefao: chefao(o.m) })) o.deuA[P.k] = 1; trata9(); }); } M.ondas = M.ondas.filter(o => o.r < o.max).concat(ficam);
}
function coisas2(dt, trata9) {
  for (const it of M.itens) { it.t += dt; it.x += (it.vx || 0) * dt; it.y += (it.vy || 0) * dt; const q = Math.exp(-dt * 5); it.vx *= q; it.vy *= q; const r = Math.hypot(it.x, it.y); if (r > RAIO_2 - 16) { it.x *= (RAIO_2 - 16) / r; it.y *= (RAIO_2 - 16) / r; } if (it.t > 14) it.foi = true; if (it.t < 0.35) continue; for (const P of vivos2()) if (!it.foi && dist(it, P.L) < 26) vez(P.k, () => { it.foi = true; if (it.tipo === 'coracao') { M.luis.vida = Math.min(vidaMax(), M.luis.vida + 20); diz('cura', { v: 20 }); } trata9(); }); } M.itens = M.itens.filter(i => !i.foi);
}

/* ---------- As regras de cada modo ---------- */
const VAGAS_2 = 4;
function regraJuntos(dt) {
  const D = DOIS; for (const P of D.ps) if (P.caido && D.fase !== 'perdeu') { const R = D.ps[1 - P.k]; if (!R.caido && dist(R.L, P.L) < 46) { P.ajuda += dt / 2; if (P.ajuda >= 1) levanta2(P); } else P.ajuda = Math.max(0, P.ajuda - dt * 0.4); }
  if (D.fase === 'entra') { if (D.t > 1.7) { D.fase = 'luta'; D.t = 0; D.vaga = 1; vaga2(); diz('vaga2', { n: 1 }); } }
  else if (D.fase === 'luta') { if (!M.monstros.length && D.t > 0.5) { D.t = 0; if (D.vaga > VAGAS_2) return; D.fase = 'cristais'; D.erros = 0; D.espera = 0.7; } }
  else if (D.fase === 'cristais') { if (D.q) { if (D.t > 34) { M.objs = M.objs.filter(o => !o.deDois); D.q = null; D.fase = 'pausa'; D.t = 0; } } else if ((D.espera -= dt) <= 0) { cristais2(); D.t = 0; } }
  else if (D.fase === 'pausa') { if (D.t > 1.3) { D.t = 0; D.vaga++; D.fase = 'luta'; if (D.vaga > VAGAS_2) chefe2(); else { vaga2(); diz('vaga2', { n: D.vaga }); } } }
}
function regraContra(dt) {
  const D = DOIS; if (D.fase === 'entra') { const n = 3 - Math.floor(D.t / 0.75); if (n !== D.contagem) { D.contagem = n; diz('conta2', { n }); } if (n <= 0) { D.fase = 'luta'; D.t = 0; } }
  else if (D.fase === 'luta') { if (!D.q && (D.espera -= dt) <= 0) { cristais2(); D.qT = 0; } else if (D.q && (D.qT += dt) > 20) { M.objs = M.objs.filter(o => !o.deDois); D.q = null; D.espera = 5; } }
  else if (D.fase === 'ponto' && D.t > 2.6) { D.ronda++; const v = D.ps.map(P => [P.venceu, P.pts, P.certas]); arena2(); D.ps.forEach((P, k) => { [P.venceu, P.pts, P.certas] = v[k]; }); diz('ronda2', {}); }
}
/* Os pontos que se ganham a dois ficam guardados para a aventura */
function ganha2(h, n) { DOIS.ganhos[h] = (DOIS.ganhos[h] || 0) + Math.max(0, Math.round(n)); }
/* Quem joga noutro aparelho manda a sua posição: aqui só se segue, sem saltos */
function seguePosicao2(P, dt) { const L = P.L, q = P.pos; if (!q) return; const k = 1 - Math.exp(-dt * 16), x = L.x, y = L.y; if (Math.hypot(q.x - x, q.y - y) > 150) { L.x = q.x; L.y = q.y; } else { L.x += (q.x - x) * k; L.y += (q.y - y) * k; } L.vx = (L.x - x) / dt; L.vy = (L.y - y) / dt; L.ex = L.ey = 0; if (L.esq) { L.esq.t -= dt; if (L.esq.t <= 0) L.esq = null; } if (!L.golpe) { L.dx = q.dx; L.dy = q.dy; if (Math.abs(q.dx) > 0.12) L.vira = q.dx < 0 ? -1 : 1; } L.anda = Math.min(1, Math.hypot(L.vx, L.vy) / 120); L.passo += dt * (3 + L.anda * 9); }
