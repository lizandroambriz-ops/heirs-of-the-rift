/* =====================================================================
   2i. OS SÍTIOS NOVOS DOS CAPÍTULOS 5 A 20: o Grande Coliseu e as salas
   das ruínas  (aqui não se desenha nada)
   M.lugar = nome do sítio, M.sala = em que sala está. LUGAR[nome] tem:
     passo(dt)      o que se mexe;
     contexto(op)   o que se pode fazer com o botão de ação.
   O ecrã (8k) junta-lhe o desenho, as setas, a música e os cartões.
   ===================================================================== */
const LUGAR = {};
/* Uma sala vazia. op = { sala, A, B, semente, entrada, saida, dz, pele, enf, obst, pessoas } */
function criarLugar(nome, op) {
  const m = base(0, op.A, op.B, op.semente || 40), rnd = semente(op.semente || 40); M = m; m.lugar = nome; m.sala = op.sala || 0; m.passeio = true; m.dz = zonaCap(op.dz || 0); m.brechas = []; m.pele = op.pele || nome; m.enfT = op.enf || 'ruina';
  m.toca = { x: 0, y: 9999, r: 1 }; m.meio = { x: 0, y: 9999, r: 1 }; m.entrada = { ...op.entrada }; m.renasce = { ...op.entrada }; if (op.saida) m.saida = { ...op.saida, r: 30 };
  for (const o of op.obst || []) m.obst.push({ v: 0.1, ...o }); m.pessoas = (op.pessoas || []).map(([q, x, y, mais]) => novoAluno(q, x, y, 0, { fixo: 1, ...mais }));
  for (let k = 0; k < (op.nEnf === undefined ? 70 : op.nEnf); k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B; if (livre(m, x, y, 12) && !(op.limpo && Math.hypot(x - op.limpo.x, y - op.limpo.y) < op.limpo.r)) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.5 }); }
  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.dy = -1; L.invul = 1; return m;
}
/* As pessoas que estão numa sala: viram-se para o herói quando ele se aproxima */
function passoPessoas(dt) { const L = M.luis; for (const p of M.pessoas) { const d = dist(p, L); p.t += dt; if (p.pulo > 0) p.pulo -= dt; if (p.vai) { const n = dist(p, p.vai) || 1, v = Math.min(n, (p.vel || 150) * dt); p.x += (p.vai.x - p.x) / n * v; p.y += (p.vai.y - p.y) / n * v; p.anda = 1; if (Math.abs(p.vai.x - p.x) > 2) p.vira = p.vai.x < p.x ? -1 : 1; if (n < 3) { p.vai = null; p.anda = 0; } continue; } p.anda = 0; if (d < 150) p.vira = L.x < p.x ? -1 : 1; if (p.claque && (M.chefe || M.peleja) && !(p.pulo > 0) && Math.random() < dt * 0.4) p.pulo = 0.5; } }
const pertoP = (op, txt, extra) => { const L = M.luis; for (const p of M.pessoas) if (!p.claque) op.push([dist(p, L) - 62, typeof txt === 'function' ? txt(p) : txt || 'Falar', { t: 'lugar', a: 'pessoa', p, ...extra }]); };
/* Uma porta de pedra ao fundo da sala: fica fechada até M.aberta */
const poePortaS = (m, x, y, larg) => { m.porta = { x, y, r: 44 }; const l = larg || m.A; for (let q = -l; q <= l; q += 40) if (Math.abs(q) > 50) m.obst.push({ x: x + q, y: y - 4, r: 26, tipo: 'nada', muro: 1 }); m.trinco = { x, y: y - 2, r: 46, tipo: 'nada', muro: 1 }; m.obst.push(m.trinco); };
function abrePortaS() { M.aberta = true; M.portaT = 0; M.obst = M.obst.filter(o => o !== M.trinco); diz('portaS', { x: M.porta.x, y: M.porta.y }); }
const contextoPorta = (op, txt) => { if (!M.porta) return; const L = M.luis; if (!M.aberta) { if (txt) op.push([Math.hypot(M.porta.x - L.x, M.porta.y + 40 - L.y) - 78, txt, { t: 'lugar', a: 'porta' }]); } };
const passaPorta = () => { const L = M.luis; if (M.aberta && !M.passou && Math.abs(L.x - M.porta.x) < 44 && L.y < M.porta.y + 14) { M.passou = true; M.parado = 'fala'; diz('passouPorta', { sala: M.sala }); } };

/* ---------- O Grande Coliseu: arena grande, bancadas cheias e uma bandeira por reino ---------- */
const COLI = { A: 470, B: 440, arena: { x: 0, y: -36, r: 208 } };
function criarColiseu(op) {
  op = op || {}; const m = criarLugar('coliseu', { A: COLI.A, B: COLI.B, semente: 77, entrada: { x: 0, y: 318 }, saida: { x: -150, y: 330 }, dz: op.dz === undefined ? 3 : op.dz, pele: 'coliseu', nEnf: 0, pessoas: [['mestra', 118, 262, {}]].concat(op.pessoas || []) }); m.evento = op.evento || 'equipas'; return m;
}
LUGAR.coliseu = { passo(dt) { passoPessoas(dt); }, contexto(op) { if (!M.peleja && !M.chefe) pertoP(op, p => (p.q === 'mestra' ? 'Torneio' : 'Falar')); } };

/* ---------- As ruínas dos Guardiões, por baixo da Academia: cinco salas ----------
   0 = os três olhos; 1 = o relógio de sol; 2 = a parede das estátuas; 3 = às escuras; 4 = a arena dos Guardiões */
const RUI = { rel: { x: 0, y: 6, r: 158 }, cam: { s: 72, cols: 5, linhas: 6, y0: -166 }, arena: { x: 0, y: -20, r: 196 } };
function criarRuinas(sala) {
  const colunas = l => l.map(([x, y]) => ({ x, y, r: 21, tipo: 'coisa', nome: 'ruina.coluna' }));
  const S = [
    { A: 400, B: 350, entrada: { x: 0, y: 236 }, obst: colunas([[-300, 110], [300, 110], [-210, 220], [210, 220]]), pessoas: [['darian', -196, -96], ['mira', 196, -96]] },
    { A: 400, B: 400, entrada: { x: 0, y: 292 }, obst: colunas([[-318, 40], [318, 40], [-240, 250], [240, 250]]), pessoas: [['darian', -92, 262], ['mira', 92, 262]] },
    { A: 420, B: 340, entrada: { x: 0, y: 226 }, obst: [...colunas([[-320, 120], [320, 120]]), { x: -214, y: -148, r: 30, tipo: 'coisa', nome: 'ruina.farao' }, { x: 214, y: -148, r: 30, tipo: 'coisa', nome: 'ruina.grega' }, { x: -322, y: -60, r: 30, tipo: 'coisa', nome: 'ruina.congo' }, { x: 322, y: -60, r: 30, tipo: 'coisa', nome: 'ruina.congo' }], pessoas: [['darian', -112, -52], ['mira', 116, -46]] },
    { A: 330, B: 420, entrada: { x: 0, y: 296 }, obst: [], pessoas: [['mira', 0, -272, { lanterna: 1, perto: 1 }]] },
    { A: 430, B: 400, entrada: { x: 0, y: 300 }, obst: colunas([[-330, 170], [330, 170], [-330, -190], [330, -190]]), pessoas: [['darian', -70, 268], ['mira', 70, 268]] },
  ][sala];
  const m = criarLugar('ruinas', { ...S, sala, semente: 60 + sala, saida: sala === 3 ? null : { x: -S.A * 0.5, y: S.entrada.y - 6 }, dz: 3, pele: 'ruina', nEnf: sala === 3 ? 0 : 60, limpo: sala === 1 ? RUI.rel : null });
  if (sala < 3) { poePortaS(m, 0, [-250, -300, -236][sala]); if (passo8() > sala + 2) { m.aberta = true; m.portaT = 9; m.obst = m.obst.filter(o => o !== m.trinco); } }
  if (sala === 1) comecaRelogioS(m); if (sala === 3) comecaCaminho(m); return m;
}
/* ---------- O relógio de sol: pisa-se a pedra das horas e depois a dos minutos ---------- */
function comecaRelogioS(m) { m.rel = { ronda: 0, rondas: 3, fase: 0, h: 12, m: 0, erros: 0, pisa: null, alvo: null, vivo: false, espera: 0 }; m.pedrasR = Array.from({ length: 12 }, (_, k) => { const a = -Math.PI / 2 + (k + 1) / 12 * TAU; return { n: k + 1, x: RUI.rel.x + Math.cos(a) * RUI.rel.r, y: RUI.rel.y + Math.sin(a) * RUI.rel.r * 0.94, r: 27 }; }); }
function novaHoraS() {
  const R = M.rel, gr = grauLicao(8, 'matematica'), ms = [[0, 30], [0, 15, 30], [15, 30, 10, 20, 5]][gr]; let h, m9; do { h = inteiro(1, 12); m9 = R.ronda < 1 && gr < 2 ? ms[0] : escolhe(ms); } while (R.alvo && R.alvo[0] === h); R.alvo = [h, m9]; R.fase = 0; R.vivo = true; R.espera = 0.3; diz('horaS', { h, m: m9 });
}
/* Que pedra se tem de pisar agora: as horas e, depois, os minutos (12 = nenhum, 3 = quinze, 6 = trinta...) */
const pedraCerta = () => { const [h, m9] = M.rel.alvo; return M.rel.fase < 1 ? h : m9 / 5 || 12; };
function passoRelogioS(dt) {
  const R = M.rel, L = M.luis; if (!R || !R.vivo) return; if (R.espera > 0) { R.espera -= dt; return; }
  const em = M.pedrasR.find(o => Math.hypot(o.x - L.x, (o.y - L.y) * 1.1) < o.r) || null; if (em === R.pisa) return; R.pisa = em; if (!em) return;
  if (em.n !== pedraCerta()) { R.erros++; R.fase = 0; afina('matematica', false); L.ex += (RUI.rel.x - L.x) * 1.6; L.ey += (RUI.rel.y - L.y) * 1.6; diz('errado', { x: em.x, y: em.y }); diz('horaErro', { n: em.n, vezes: R.erros }); return; }
  if (R.fase < 1) { R.h = em.n; R.fase = 1; diz('nota', { k: 3 }); diz('horaMeio', {}); return; }
  R.m = R.alvo[1]; R.ronda++; R.vivo = false; R.erros = 0; acertou('matematica', em.x, em.y); diz('certo', { x: em.x, y: em.y, n: R.ronda }); if (R.ronda >= R.rondas) setTimeoutJogo(0.9, () => diz('horaFim', {})); else setTimeoutJogo(1.1, () => novaHoraS());
}
/* ---------- O caminho às escuras: só a Mira o vê, e ela só fala inglês ----------
   passos = [{ en, dx, dy, n }] ou [{ en: 'Wait!', espera }] ; casas = por onde se tem de passar, por ordem */
function fazCaminho(gr) {
  const C = RUI.cam, passos = [], ate = gr < 1 ? 1 : 2; let c = 2; for (let r = C.linhas - 1; r >= 0; r--) {      // sobe uma casa e, às vezes, anda para o lado
    passos.push({ dx: 0, dy: -1, n: 1 }); let q = 0; for (let v = 0; v < 9 && !q; v++) { const d9 = inteiro(-ate, ate); if (c + d9 >= 0 && c + d9 < C.cols && (d9 || Math.random() < 0.3)) q = d9 || 9; } if (q && q !== 9) { passos.push({ dx: Math.sign(q), dy: 0, n: Math.abs(q) }); c += q; }
  } passos.push({ dx: 0, dy: -1, n: 1 });
  const onde = baralha([...passos.keys()].slice(2, -1)).slice(0, 2).sort((a, b) => b - a); for (const k of onde) passos.splice(k, 0, { espera: 1.5 }); return passos.map(p => ({ ...p, en: p.espera ? 'Wait!' : p.dx ? `Go ${p.dx < 0 ? 'left' : 'right'}${p.n > 1 ? ', two steps' : ''}!` : 'Go up!', pt: p.espera ? 'Espera!' : p.dx ? `Vai para a ${p.dx < 0 ? 'esquerda' : 'direita'}${p.n > 1 ? ', dois passos' : ''}!` : 'Vai para cima!' }));
}
function comecaCaminho(m) { m.cam = { passos: fazCaminho(grauLicao(8, 'ingles')), k: 0, feito: 0, no: [2, RUI.cam.linhas], falta: 0, vivo: false, pisadas: [], quedas: 0, mau: null, mauT: 0, vezes: 0 }; }
const casaXY = (c, r) => ({ x: (c - 2) * RUI.cam.s, y: RUI.cam.y0 + r * RUI.cam.s });
const passoCam = () => M.cam.passos[M.cam.k];
function dizPasso() { const C = M.cam, p = passoCam(); if (!p) return; C.falta = p.espera || 0; C.feito = 0; diz('ordemEn', { p, k: C.k }); }
/* A próxima casa certa: [coluna, linha] */
const casaCerta = () => { const C = M.cam, p = passoCam(); return !p || p.espera ? C.no : [C.no[0] + p.dx, C.no[1] + p.dy]; };
function passoCaminho(dt) {
  const C = M.cam, L = M.luis, S = RUI.cam; if (!C) return; M.olha = { x: 0, y: L.y - 96, t: 1 }; if (!C.vivo) return; if (C.mauT > 0) { C.mauT -= dt; return; } const p = passoCam();
  if (!p) { if (L.y < S.y0 - S.s * 0.6) { C.vivo = false; diz('caminhoFim', { quedas: C.quedas }); } return; }
  if (p.espera) { C.falta -= dt; if (C.falta <= 0) { C.k++; diz('nota', { k: 2 }); dizPasso(); return; } }
  const c = Math.round(L.x / S.s) + 2, r = Math.round((L.y - S.y0) / S.s), q = casaXY(c, r); if (r >= S.linhas || Math.abs(L.x - q.x) > 27 || Math.abs(L.y - q.y) > 27 || (c === C.no[0] && r === C.no[1])) return;
  const [cc, cr] = casaCerta(); if (!p.espera && c === cc && r === cr) { C.no = [c, r]; C.pisadas.push([c, r]); C.feito++; C.vezes = 0; L.vx *= 0.35; L.vy *= 0.35; diz('nota', { k: C.pisadas.length % 7 }); if (C.feito >= p.n) { C.k++; acertouPasso(); dizPasso(); } return; }
  if (r < 0 && C.no[1] > 0 && r < -1) return; C.quedas++; C.vezes++; C.mau = [c, r]; C.mauT = 0.75; afina('ingles', false); diz('pedraCai', { x: q.x, y: q.y }); const v = C.no[1] >= S.linhas ? { x: 0, y: S.y0 + S.linhas * S.s + 14 } : casaXY(...C.no); setTimeoutJogo(0.5, () => { Object.assign(M.luis, { x: v.x, y: v.y, vx: 0, vy: 0, ex: 0, ey: 0, esq: null }); if (M.cam === C) { C.mau = null; diz('ordemEn', { p, k: C.k, outra: 1 }); } });
}
const acertouPasso = () => { if (M.cam.k % 3 === 0) acertou('ingles', M.luis.x, M.luis.y); };

LUGAR.ruinas = {
  passo(dt) { passoPessoas(dt); passoRelogioS(dt); passoCaminho(dt); if (M.portaT !== undefined && M.aberta) M.portaT += dt; if (M.porta) passaPorta(); },
  contexto(op) { if (M.sala === 0) contextoPorta(op, 'Abrir'); if (M.sala === 1 && !M.aberta && !M.rel.vivo && M.rel.ronda < 1) op.push([dist(RUI.rel, M.luis) - 60, 'Começar', { t: 'lugar', a: 'relogio' }]); if (M.sala === 2) contextoPorta(op, 'Responder'); if (M.sala === 4 && !M.peleja && !M.chefe && passo8() < 7) op.push([dist(RUI.arena, M.luis) - 110, 'Lutar', { t: 'lugar', a: 'guardioes' }]); if (M.sala !== 3 && !M.peleja) pertoP(op); },
};
