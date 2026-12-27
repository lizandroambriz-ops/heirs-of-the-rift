/* =====================================================================
   SALTO: saltar, saltar outra vez no ar, pisar a cabeça dos inimigos e
   cair com força. O salto passa por cima do que está no chão: potes,
   pedras baixas, lava, armadilhas, marcas vermelhas e ondas.
     saltar()            botão «Saltar», ou espaço no computador
     atacar no ar        o golpe do meteoro: cai a pique e a pancada apanha
                         toda a gente à volta
     cair num inimigo    pisa-o e salta outra vez
   Os cogumelos saltitões atiram-no para muito alto, onde há moedas.
   As contas fazem-se em metros (y) e em segundos, dentro de moveLuis, e
   por isso servem também para o jogo a dois: cada herói tem o seu salto.
   ===================================================================== */
import { G, TAU, lim, lerp } from './base.js';
import { U } from './chao.js';
import { FORMAS } from './formas.js';
import { FX, grao3 } from './efeitos3.js';

const SOBE = 19, DESCE = 25, V1 = 7.5, V2 = 7.2, PICA9 = -17, H = (x, y) => FX.H(x, y);
const novo = () => ({ y: 0, vy: 0, n: 0, t: 0, pica: 0, y0: 0, cadeia: 0, volta: 1, quer: 0, bateu: 0, alto: 0, poisou: 9 });
export const SALTO = novo(); const DELES = new WeakMap();
/* o salto de cada corpo. Na aventura há um só, e é este */
export const saltoDe = L => { if (!DOIS) return SALTO; let s = DELES.get(L); if (!s) DELES.set(L, s = novo()); return s; };
export const noAr9 = (L, y = 0.35) => saltoDe(L).y > y;
const zera9 = S => { Object.assign(S, novo()); };

/* ---------- Os sons, feitos na hora ---------- */
export function som9(nome, k = 1) {
  const S = window.SOM3, A = S && S.ctx(); if (!A || A.state !== 'running' || !Som.ligado || !S.P.efe) return; const t = A.currentTime, g = A.createGain(), nota = (tipo, f0, f1, dura, v, em = 0) => { const o = A.createOscillator(), q = A.createGain(); o.type = tipo; o.frequency.setValueAtTime(f0, t + em); o.frequency.exponentialRampToValueAtTime(f1, t + em + dura); q.gain.setValueAtTime(0, t + em); q.gain.linearRampToValueAtTime(v, t + em + 0.012); q.gain.exponentialRampToValueAtTime(0.001, t + em + dura); o.connect(q); q.connect(g); o.start(t + em); o.stop(t + em + dura + 0.02); }; g.gain.value = 0.5 * S.P.efe; g.connect(S.saida());
  if (nome === 'salta') nota('triangle', 260 * k, 620 * k, 0.16, 0.34); else if (nome === 'mola') { nota('sine', 150, 720, 0.34, 0.6); nota('triangle', 300, 1240, 0.3, 0.2, 0.03); } else if (nome === 'pisa') { nota('square', 300 * k, 90 * k, 0.11, 0.2); nota('sine', 520 * k, 960 * k, 0.14, 0.34, 0.05); } else if (nome === 'pica') nota('sawtooth', 900, 160, 0.22, 0.13);
}

/* ---------- Mandar saltar ---------- */
const po9 = (L, n, v, cor) => { const x = L.x * U, z = L.y * U, y = H(L.x, L.y) + 0.08; for (let i = 0; i < n; i++) { const a = Math.random() * TAU; FX.grao.push({ x: x + Math.cos(a) * 0.2, y, z: z + Math.sin(a) * 0.2, vx: Math.cos(a) * v, vy: 0.4 + Math.random() * 0.8, vz: Math.sin(a) * v, t: 0, d: 0.3 + Math.random() * 0.25, r: 0.07 + Math.random() * 0.05, c: cor || G.po9 || '#e8dcc0', p: 1.6 }); } };
export function saltar() {
  const L = M && M.luis; if (!L || M.parado || conversa || L.vida <= 0 || L.merg || M.mem) return false; const S = saltoDe(L); if (L.dragao > 0) return false; if (S.pica) return false;
  if (S.y <= 0.02) { S.vy = V1; S.y = 0.03; S.n = 1; S.t = 0; S.volta = 1; S.cadeia = 0; po9(L, 7, 1.3); som9('salta'); }
  else if (S.n < 2) { S.vy = V2; S.n = 2; S.t = 0; S.volta = 0; po9(L, 0, 0); for (let i = 0; i < 8; i++) grao3(L.x * U + (Math.random() - 0.5) * 0.6, H(L.x, L.y) + S.y + 0.1, L.y * U + (Math.random() - 0.5) * 0.6, 0.8, 0.35, 0.09, i % 2 ? '#ffffff' : '#bfe6ff', -1); som9('salta', 1.4); }
  else { S.quer = 0.16; return false; } if (L.esq) L.esq.t = Math.min(L.esq.t, 0.08); if (!DOIS && J && J.feitos) J.feitos.saltou = (J.feitos.saltou || 0) + 1; return true;
}
/* atacar no ar é cair a pique em cima deles */
function pica9(L, S) {
  if (S.pica || S.y < 0.25) return; S.pica = 1; S.y0 = S.y; S.vy = Math.min(S.vy, 1.6); S.t = 0; L.golpe = null; L.fila = false; som9('pica'); let al = null, md = 150; for (const m of inimigos()) { const d = dist(m, L) - m.r; if (d < md) { md = d; al = m; } } if (al) { vira(al.x - L.x, al.y - L.y); const d = dist(al, L) || 1, f = Math.min(560, Math.max(0, d - al.r * 0.5) * 6.5); L.ex += (al.x - L.x) / d * f; L.ey += (al.y - L.y) / d * f; }
}
const altoM = m => (ALTURA[m.esp] || 60) * escala(m) * U;
function estoira(L, S) {
  const k = lim(S.y0 / 1.6, 0.6, 3), R = 74 + 26 * k; S.pica = 0; S.bateu = 1; M.pausaT = Math.max(M.pausaT, 0.05); diz('meteoro9', { x: L.x, y: L.y, r: R, k });
  for (const m of inimigos()) { const d = dist(m, L); if (d < R + m.r && !(m.alt > 40)) { fereBicho(m, (1.7 + 0.55 * k) * (d < R * 0.5 + m.r ? 1 : 0.72), { dx: m.x - L.x, dy: m.y - L.y, espada: true, el: elemArma(), arma: true }); if (!M || M.parado) return; if (!chefao(m)) { m.tonto = Math.max(m.tonto, 0.55); m.alt = Math.max(m.alt || 0, 1); } } }
  for (const o of M.obst.filter(q => q.tipo === 'pote' && dist(q, L) < R)) partePote(o);
}
function pisa9(L, S) {
  for (const m of inimigos()) {
    const h = altoM(m) + (m.alt || 0) * U, d = dist(m, L), grande = chefao(m) || h > 2.2; if (m.dorme || m.nasce > 0 || d > m.r * (grande ? 1 : 0.9) + 13) continue; if (grande ? S.y < 0.55 : S.y > h + 0.3 || S.y < h * 0.3) continue;
    S.cadeia++; S.n = 1; S.t = 0; S.vy = Math.min(9.4, 7.2 + S.cadeia * 0.35); S.volta = S.cadeia > 1 ? 0 : 1; S.y = Math.max(S.y, 0.3); L.invul = Math.max(L.invul, 0.25); if (grande) { const n = d || 1; L.ex += (L.x - m.x) / n * 260; L.ey += (L.y - m.y) / n * 260; }
    fereBicho(m, 1.7 + Math.min(1.2, S.cadeia * 0.2), { dx: L.dx, dy: L.dy, espada: true, el: elemArma(), arma: true }); diz('pisao9', { m, n: S.cadeia, x: m.x, y: m.y }); if (!M || M.parado) return; if (!chefao(m)) m.tonto = Math.max(m.tonto, 0.7); return;
  }
}

/* ---------- O corpo ---------- */
function passo9(L, dt) {
  const S = saltoDe(L); if (S.quer > 0) S.quer -= dt; if (S.poisou < 9) S.poisou += dt; if (L.dragao > 0 || L.vida <= 0) { if (S.y) zera9(S); return; }
  if (S.y > 0 || S.vy > 0) {
    S.t += dt; if (S.volta < 1) S.volta = Math.min(1, S.volta + dt / 0.46);
    if (S.pica) S.vy = S.t < 0.1 ? S.vy - SOBE * dt : Math.max(PICA9, S.vy - 130 * dt); else S.vy -= (S.vy > 0 ? SOBE : DESCE) * dt; if (L.esq && S.vy < 0 && !S.pica) S.vy = Math.max(S.vy, -0.8); S.y += S.vy * dt; S.alto = Math.max(S.alto, S.y);
    if (S.vy < 0 && !S.pica && S.y > 0) pisa9(L, S); if (!M || M.parado) return;
    if (S.y <= 0) { const forte = S.pica, a = S.alto; S.y = 0; S.vy = 0; S.n = 0; S.volta = 1; S.alto = 0; S.poisou = 0; S.cadeia = 0; if (forte) estoira(L, S); else if (!mola9(L, S)) { empurra(L, 11); if (a > 2.6) { treme(5); Som.toca('aterra'); } if (S.quer > 0) { S.quer = 0; saltar(); } } }
  } else mola9(L, S);
}
/* o que é baixo passa-se por cima. Muito alto (de um cogumelo saltitão), passa-se até por cima das árvores */
const BAIXO = { pote: 0.28, lava: 0.02, pedra: 0.6, cristal: 0.9, faisca: 0.4 };
const passaPor = (o, y) => { const h = BAIXO[o.tipo]; return h !== undefined ? y > h : o.tipo === 'arvore' || o.tipo === 'grande' ? y > 3.1 : false; };
{
  const e0 = empurra; empurra = (e, r) => { if (!M || e !== M.luis) return e0(e, r); const y = saltoDe(e).y; if (y < 0.05) return e0(e, r); const o9 = M.obst; M.obst = o9.filter(o => !passaPor(o, y)); try { return e0(e, r); } finally { M.obst = o9; } };
  const m0 = moveLuis; moveLuis = (dt, cmd) => { const L = M.luis, S = saltoDe(L); if (S.y > 0.05) { const l9 = M.lagos, g9 = L.golpe; M.lagos = []; L.golpe = null; const v = 1.14; try { m0(dt, { ...cmd, x: cmd.x * v, y: cmd.y * v }); L.x += L.vx * dt * 0.14; L.y += L.vy * dt * 0.14; } finally { M.lagos = l9; L.golpe = g9; } } else m0(dt, cmd); passo9(L, dt); };
  /* no ar, o que bate no chão não o apanha. Os gigantes chegam lá acima, e os tiros só passam por baixo quando vai alto */
  let tiros9 = 0; const b0 = balas; balas = dt => { tiros9 = 1; try { b0(dt); } finally { tiros9 = 0; } };
  const f0 = fereLuis; fereLuis = (dano, m, emp) => { const L = M && M.luis, y = L ? saltoDe(L).y : 0; if (y > 0.4 && (tiros9 ? y > 0.75 : !(m && m.esp && altoM(m) > 2.2 && y < altoM(m) * 0.8))) return false; const r = f0(dano, m, emp); if (r && L && y > 0) { const S = saltoDe(L); S.pica = 0; } return r; };
  let botao = 0; const t0 = ataque; ataque = baixo => { botao = baixo ? 1 : 0; try { t0(baixo); } finally { botao = 0; } };
  const a0 = atacar; atacar = () => { const L = M && M.luis; if (L && !(L.dragao > 0)) { const S = saltoDe(L); if (S.y > 0.05) { if (M.parado || L.vida <= 0) return false; if (botao || S.vy < 0.5) pica9(L, S); return false; } } return a0(); };
  if (typeof garrada === 'function') { /* em dragão continua tudo na mesma */ }
}
Object.assign(REACOES, {
  meteoro9({ x, y, r, k }) { anel(x, y, r * 1.15, '#fff3c0', 0.4, 14); anel(x, y, r * 0.7, '#ffb52e', 0.32, 9); enf('bum', x, y, 0.32, { r: r * 0.8, c: ['#ffb52e', '#fff3c0'] }); faiscas(x, y - 4, 14 + Math.round(10 * k), ['#ffe27a', '#ffffff', '#d8cbbd'], 240 + 60 * k, 6); treme(7 + 5 * k); Som.toca('aterra'); if (k > 0.9) Som.toca('bum'); },
  pisao9({ m, n }) { som9('pisa', 1 + Math.min(8, n) * 0.09); const y = m.y - (ALTURA[m.esp] || 60) * escala(m) - 18; letreiro(n > 1 ? `Stomp x${n}!` : 'Stomp!', m.x, y, n > 2 ? '#ffd23c' : '#ffffff', 22 + Math.min(12, n * 3), 0.8); anel(m.x, m.y, 44, '#ffffff', 0.25, 6); if (n > 1 && !DOIS) soltaMoedas(m.x, m.y, Math.min(4, n - 1)); },
  mola9({ q }) { som9('mola'); anel(q.x, q.y, 60, '#ffffff', 0.3, 7); },
});

/* ---------- Cogumelos saltitões e moedas no ar ---------- */
const MOLA = m => { m.cil(0, 0.17, 0, 0.17, 0.34, ['#d9c7ae', '#fff3dc'], { k: 1.2 }); for (let i = 0; i < 3; i++) m.cil(0, 0.1 + i * 0.1, 0, 0.235, 0.045, '#8a94a6', { s: 14 }); m.junta(FORMAS.esfera(16, 9), [0, 0.36, 0], [0.62, 0.3, 0.62], ['#c4205a', '#ff4f8c']).cil(0, 0.36, 0, 0.6, 0.06, '#ffe3ee', { s: 20 }); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3; m.esf(Math.cos(a) * 0.4, 0.52, Math.sin(a) * 0.4, 0.09, '#ffffff'); } m.esf(0, 0.64, 0, 0.12, '#ffffff'); };
const MOEDA9 = m => m.cil(0, 0, 0, 0.17, 0.05, ['#e09a12', '#ffd84a'], { r: [Math.PI / 2, 0, 0], s: 16 }).cil(0, 0, 0, 0.1, 0.062, '#fff0a3', { r: [Math.PI / 2, 0, 0], s: 12 });
function livre9(x, y, r) { const longe = (p, d) => !p || Math.hypot(p.x - x, p.y - y) > d; if (Math.hypot(x, y) > bordaEm(M, Math.atan2(y, x)) - 70) return false; if (M.obst.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r)) return false; if ((M.lagos || []).some(o => Math.hypot(o.x - x, o.y - y) < o.r + 26) || (M.armadilhas || []).some(o => Math.hypot(o.x - x, o.y - y) < 70)) return false; if ((M.predios || []).some(o => Math.hypot(o.x - x, o.y - y) < 92) || (M.portais || []).some(o => Math.hypot(o.x - x, o.y - y) < 110) || (M.brechas || []).some(o => Math.hypot(o.x - x, o.y - y) < 90)) return false; return longe(M.toca, M.toca ? (M.toca.r || 60) + 40 : 0) && longe(M.entrada, 70) && longe(M.fonte, 70) && longe(M.saida, 70) && longe(M.jaula, 80) && longe(M.luis, 60) && !(M.gente || []).some(o => Math.hypot(o.x - x, o.y - y) < 50) && !(M.pedras || []).some(o => Math.hypot(o.x - x, o.y - y) < 60); }
export { livre9 };
export function poeMolas() {
  M.molas = []; M.ceu9 = []; if (DOIS || M.academia || M.lugar || M.mem || M.cela) return; const n = M.i < 0 ? 4 : 6, B = M.B || 700; for (let k = 0, v = 0; k < n && v < 260; v++) { const a = Math.random() * TAU, r = (0.22 + Math.random() * 0.62) * Math.min(B, bordaEm(M, a)), x = Math.cos(a) * r, y = Math.sin(a) * r; if (!livre9(x, y, 34) || M.molas.some(q => Math.hypot(q.x - x, q.y - y) < 190)) continue; k++; const q = { x, y, t: 9, f: Math.random() * 6 }; M.molas.push(q); poeMoedas(q); }
}
const poeMoedas = q => { q.vazio = 0; for (let i = 0; i < 4; i++) M.ceu9.push({ q, x: q.x, y: q.y, h: 1.7 + i * 0.95 }); };
/* pisar a mola: do chão ou a cair-lhe em cima */
function mola9(L, S) { const q = M.molas && M.molas.find(o => Math.hypot(o.x - L.x, o.y - L.y) < 21); if (!q || q.t < 0.25) return false; q.t = 0; S.vy = 13.6; S.y = 0.35; S.n = 1; S.t = 0; S.volta = 0; S.pica = 0; S.alto = 0; L.ex *= 0.3; L.ey *= 0.3; diz('mola9', { q }); return true; }
function apanha9(L, S) { if (!M.ceu9 || !M.ceu9.length) return; const h = S.y + 0.8; for (const c of M.ceu9) if (!c.foi && Math.abs(c.h - h) < 0.75 && Math.hypot(c.x - L.x, c.y - L.y) < 30) { c.foi = 1; J.moedas += 1; Som.toca('moeda', 4 - Math.round((c.h - 1.7) / 0.95)); letreiro('+1', L.x, L.y - 60 - c.h * 20, '#ffd23c', 17, 0.5); for (let i = 0; i < 6; i++) grao3(c.x * U + (Math.random() - 0.5) * 0.3, H(c.x, c.y) + c.h, c.y * U + (Math.random() - 0.5) * 0.3, 1.4, 0.4, 0.07, '#ffe27a', 2); } if (M.ceu9.some(c => c.foi)) { const qs = new Set(M.ceu9.filter(c => c.foi).map(c => c.q)); M.ceu9 = M.ceu9.filter(c => !c.foi); for (const q of qs) if (!M.ceu9.some(c => c.q === q)) q.vazio = 45; } }
export function passaMolas(dt) { if (!M || !M.molas || DOIS) return; if (M.parado) return; for (const q of M.molas) { q.t += dt; if (q.vazio > 0 && (q.vazio -= dt) <= 0) poeMoedas(q); } if (SALTO.y > 0.3) apanha9(M.luis, SALTO); }
/* a cada quadro */
export function pintaMolas(t) {
  if (!M || !M.molas) return; const L = M.luis, F = FX.F; for (const q of M.molas) { const d = Math.hypot(q.x - L.x, q.y - L.y); if (d > 1300) continue; const y = H(q.x, q.y), s = q.t < 0.8 ? Math.cos(q.t * 22) * Math.exp(-q.t * 5) * 0.42 : Math.sin(t * 2.6 + q.f) * 0.035; F.usa('mola9', MOLA, q.x * U, y, q.y * U, q.f, [1 + s * 0.5, 1 - s, 1 + s * 0.5], { tinta: 0.024 }); F.sombra(q.x * U, y, q.y * U, 0.62, 0.3); if (d < 420 && Math.sin(t * 3 + q.f) > 0.2) F.veu(q.x * U, y + 0.5, q.y * U, 0.7, '#ff9cc2', 0.1); }
  if (M.ceu9) for (const c of M.ceu9) { if (Math.abs(c.x - L.x) + Math.abs(c.y - L.y) > 900) continue; const y = H(c.x, c.y) + c.h + Math.sin(t * 2.2 + c.h) * 0.06; F.usa('moeda9', MOEDA9, c.x * U, y, c.y * U, t * 2.6 + c.h, 1.25, { tinta: 0.02, sombra: false }); }
}

/* ---------- Botão e teclado ---------- */
const el = id => document.getElementById(id); window.SALTAR3 = () => { if (estado !== 'jogo' || pausado || !M) return false; return saltar(); };
{ const b = el('bSaltar'); if (b) { b.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); window.SALTAR3(); }); b.addEventListener('click', ev => { if (ev.detail === 0) window.SALTAR3(); }); } }
{ const e0 = enfeita; enfeita = () => { e0(); zera9(SALTO); poeMolas(); }; }
window.SALTO9 = { SALTO, saltoDe, saltar, poeMolas, livre9, passaPor }; void lerp;
