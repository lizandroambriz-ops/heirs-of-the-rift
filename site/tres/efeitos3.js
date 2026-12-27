/* =====================================================================
   EFEITOS: as faíscas, os anéis, as explosões, o fogo, os relâmpagos e o
   rasto da espada. O jogo pede-os com as palavras do 2D (faiscas, anel,
   enf, letreiro) e em pontos do mapa; aqui ganham altura.
   ===================================================================== */
import { T, G, TAU, lim, lerp, suave, semente, TINTA } from './base.js';
import { U } from './chao.js';
import { FORMAS } from './formas.js';

export const FX = { F: null, H: () => 0, grao: [], mantas: null };
const H = (x, y) => FX.H(x, y);
/* ---------- A que altura? ----------
   No 2D, «em cima» e «para norte» são o mesmo sentido. Quando um efeito nasce por cima de
   alguém, procura-se quem é, para o pôr à altura certa em vez de o pôr atrás */
export function raiz(x, y) {
  let q = null, melhor = 90; const ve = o => { if (!o || o.x === undefined) return; const dx = Math.abs(o.x - x), dy = o.y - y; if (dx > 28 || dy < -16 || dy > 290) return; const v = dx * 3 + Math.abs(dy) * 0.2; if (v < melhor) { melhor = v; q = o; } };
  if (M) { ve(M.luis); for (const l of [M.monstros, M.gente, M.objs, M.brechas, M.itens, M.tropa, M.guardas, M.bichosV, M.alunos, M.pessoas, M.clones, M.portais]) if (l) for (const o of l) ve(o); for (const o of [M.fonte, M.jaula, M.princesa, M.gaiola, M.alma, M.amigo, M.elemental, M.guarda]) ve(o); }
  return q ? { x, y: q.y, alto: Math.max(0, (q.y - y) * U + (q.alt || 0) * U) } : { x, y: y + 12, alto: 0.32 };
}
/* ---------- Faíscas ---------- */
const MAX = 260;
export function faiscas3(x, y, n, cores, vel, tam) { const r = raiz(x, y), X = r.x * U, Y = H(r.x, r.y) + Math.min(r.alto, 3.2) + 0.12, Z = r.y * U, v0 = (vel || 150) * U * 0.95; for (let i = 0; i < n && FX.grao.length < MAX; i++) { const a = Math.random() * TAU, e = Math.random() * 1.35 - 0.2, v = v0 * (0.35 + Math.random() * 0.8); FX.grao.push({ x: X, y: Y, z: Z, vx: Math.cos(a) * Math.cos(e) * v, vy: Math.sin(e) * v + v0 * 0.42, vz: Math.sin(a) * Math.cos(e) * v, t: 0, d: 0.35 + Math.random() * 0.45, r: (tam || 4) * 0.021 * (0.55 + Math.random() * 0.8), c: cores[i % cores.length], p: 8.5 }); } }
export const grao3 = (x, y, z, vy, d, r, c, p = 0) => { if (FX.grao.length < MAX) FX.grao.push({ x, y, z, vx: (Math.random() - 0.5) * 0.4, vy, vz: (Math.random() - 0.5) * 0.4, t: 0, d, r, c, p }); };
export function passaGraos(dt) { const f = Math.exp(-dt * 2.4); for (const p of FX.grao) { p.t += dt; p.vy -= p.p * dt; p.vx *= f; p.vz *= f; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; } FX.grao = FX.grao.filter(p => p.t < p.d); }
export function desenhaGraos() { const F = FX.F; for (const p of FX.grao) { const k = 1 - Math.pow(p.t / p.d, 2), r = p.r * k; F.gota(p.x, p.y, p.z, r, p.c); } }

/* ---------- Anéis no chão ---------- */
export function anel3(x, y, r1, cor, vida, w) { const r = raiz(x, y); aneis.push({ x: r.x, y: r.y, r1, cor, vida: vida || 0.5, max: vida || 0.5, w: w || 6 }); if (aneis.length > 14) aneis.shift(); }
export function desenhaAneis() { for (const q of aneis) { const f = 1 - q.vida / q.max, r = q.r1 * Math.sqrt(f); FX.mantas.anel(FX.H, q.x, q.y, Math.max(2, r), (q.w * (1 - f) + 2) * 2.2, { cor: q.cor, cor2: '#ffffff', op: (1 - f) * 1.1, y: 0.09, ordem: 3 }); } }

/* ---------- Letreiros ---------- */
export function letreiro3(txt, x, y, cor, tam, vida) { txt = adapta(txt); if (letreiros.length > 26) letreiros.shift(); const r = raiz(x, y); letreiros.push({ txt, x: r.x, y: r.y, alto: lim(r.alto, 0.6, 5.2) + 0.15, cor: cor || '#ffffff', tam: tam || 20, vida: vida || 1.1, max: vida || 1.1 }); }

/* ---------- Fogo que sai da boca ---------- */
const caos = semente(9), SORTE = Array.from({ length: 64 }, () => caos());
/* de (x, y) e altura h (metros), para o lado an, com a abertura arco e o alcance raio (em pontos) */
export function fogo3(x, y, h, an, arco, raio, t, cores, n = 34) { const F = FX.F, L = raio * U; for (let i = 0; i < n; i++) { const s = SORTE[i % 64], s2 = SORTE[(i * 7 + 3) % 64], k = (t * 1.9 + i / n) % 1, d = 0.35 + k * L, a = an + (s - 0.5) * arco * (0.45 + k * 0.62), X = x * U + Math.cos(a) * d, Z = y * U + Math.sin(a) * d, r = 0.1 + Math.sin(Math.min(1, k * 1.15) * Math.PI) * 0.42 * (0.7 + s2 * 0.5), c = k < 0.3 ? cores[2] : k < 0.68 ? cores[1] : cores[0]; F.gota(X, lerp(H(x, y) + h, H(X / U, Z / U) + 0.42, suave(k * 1.3)) + (s2 - 0.5) * 0.5 * k, Z, r, c); } FX.F.veu(x * U + Math.cos(an) * L * 0.5, H(x, y) + 0.6, y * U + Math.sin(an) * L * 0.5, L * 0.42, cores[0], 0.12, 0.6); }

/* ---------- Relâmpago de cima ou de um ponto a outro ---------- */
export function relampago3(ax, ay, az, bx, by, bz, s, larg = 0.16, al = 1, n = 8) { const z = semente(s), S = FX.F.sopa; let p = [ax, ay, az]; for (let i = 1; i <= n; i++) { const f = i / n, k = i < n ? 0.55 * Math.hypot(bx - ax, by - ay, bz - az) / n * 0.7 : 0, q = [lerp(ax, bx, f) + (z() - 0.5) * k * 2, lerp(ay, by, f) + (z() - 0.5) * k, lerp(az, bz, f) + (z() - 0.5) * k * 2]; S.risca(...p, ...q, larg * 2.6, '#fff06a', al * 0.4); S.risca(...p, ...q, larg * 1.25, '#fff06a', al); S.risca(...p, ...q, larg * 0.5, '#ffffff', al); p = q; } }

/* ---------- Explosões, raízes, tentáculos, rasgões... (enfs do 2D) ---------- */
const RAIZ = m => { for (const [x, z, a, s] of [[0, 0, 0, 1], [0.34, 0.1, -0.35, 0.75], [-0.33, -0.05, 0.35, 0.78], [0.05, 0.3, 0.1, 0.55]]) m.cone(x, 0.6 * s, z, 0.17 * s, 1.35 * s, ['#5a3628', '#b0794c'], { r: [z, 0, a], s: 6 }); }, TENT = m => { let p = [0, 0, 0]; for (let i = 1; i < 8; i++) { const q = [Math.sin(i * 0.7) * 0.2, i * 0.24, Math.cos(i * 0.8) * 0.12 - 0.12]; m.rolo(p, q, 0.24 - i * 0.024, i % 2 ? '#a653cf' : '#8a3fb4'); m.esf(q[0] * 0.5 + p[0] * 0.5, (q[1] + p[1]) / 2, (p[2] + q[2]) / 2 + 0.2 - i * 0.02, 0.055, '#f3b6ff', { fino: 1 }); p = q; } };
export const FENDINHA = m => { const z = [[0, 1.5], [0.26, 1.0], [0.14, 0.75], [0.45, 0.15], [0.28, -0.3], [0.36, -0.65], [0, -1.5], [-0.32, -0.6], [-0.24, -0.15], [-0.46, 0.3], [-0.16, 0.8], [-0.24, 1.05]]; for (const [k, c, d] of [[1.28, TINTA, 0], [1.12, '#c4175a', 0.015], [0.86, '#ff2e7e', 0.03], [0.52, '#ffb3d2', 0.045], [0.26, '#ffffff', 0.06]]) m.leque([[0, 0, d], ...z.map(([x, y]) => [x * k, y * (k * 0.45 + 0.55), d]), [z[0][0] * k, z[0][1] * (k * 0.45 + 0.55), d]], c, { luz: 1, fino: 1 }); };
/* roda à volta do eixo de pé até ficar de frente para quem olha */
export const viraCam = (x, z) => Math.atan2(G.camara.position.x - x, G.camara.position.z - z);
export function desenhaEnfs(t) {
  const F = FX.F; for (const q of enfs) {
    const f = 1 - q.vida / q.max, tem = q.alto3 !== undefined, r = tem ? null : raiz(q.x, q.y); if (!tem) { q.alto3 = q.tipo === 'fogo' || q.tipo === 'nuvem' ? Math.min(1.4, r.alto) : 0; q.y3 = q.tipo === 'fogo' || q.tipo === 'nuvem' ? r.y : q.y; } const X = q.x * U, Z = q.y3 * U, Y = H(q.x, q.y3);
    if (q.tipo === 'raiz') { const h = Math.sin(Math.min(1, f * 1.8) * Math.PI); F.usa('fx.raiz', RAIZ, X, Y - 0.1, Z, (q.s || 0) % 6, [1, Math.max(0.05, h), 1]); }
    else if (q.tipo === 'tentaculo') { const h = Math.sin(Math.min(1, f * 1.7) * Math.PI); F.usa('fx.tent', TENT, X, Y - 0.15, Z, viraCam(X, Z) + Math.sin(t * 8) * 0.2, [1, Math.max(0.05, h), 1]); FX.mantas.circulo(FX.H, q.x, q.y3, 24, { cor: '#2f93c4', cor2: '#bdeeff', op: 1 - f, f: 1 }); }
    else if (q.tipo === 'raio') { relampago3(X + ((q.s || 1) % 7) * 0.2 - 0.6, Y + 9.5, Z, X, Y + 0.05, Z, q.s || 1, 0.17, 1 - f * f); F.veu(X, Y + 0.3, Z, 0.7 * (1 + f), '#fff06a', 0.5 * (1 - f)); }
    else if (q.tipo === 'bum') { const R = q.r * U * (0.5 + 0.55 * Math.sqrt(f)), c = q.c || ['#ff7a1f', '#ffd24a'], a = 1 - f; F.veu(X, Y + 0.3, Z, R, c[0], 0.55 * a, R * 0.72); F.veu(X, Y + 0.34, Z, R * 0.74, c[1], 0.7 * a, R * 0.6); if (f < 0.55) F.gota(X, Y + 0.36, Z, R * 0.45 * (1 - f * 1.6), '#ffffff', R * 0.4 * (1 - f * 1.6)); for (let i = 0; i < 7; i++) { const an = i * 0.9 + (q.s || 0) % 6, d = R * (0.5 + f * 0.75); F.gota(X + Math.cos(an) * d, Y + 0.25 + f * 0.9 * SORTE[i], Z + Math.sin(an) * d, R * 0.24 * a, c[i % 2]); } }
    else if (q.tipo === 'fogo') { const k = q.r * U * 1.4, d = k * 0.7, y = Y + q.alto3; F.gota(X + Math.cos(q.ang) * d, y, Z + Math.sin(q.ang) * d, k * (1 - f), '#ff8a1f'); F.gota(X + Math.cos(q.ang) * d * 1.1, y, Z + Math.sin(q.ang) * d * 1.1, k * 0.62 * (1 - f), '#fff0a3'); }
    else if (q.tipo === 'nuvem') { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, d = q.r * U * (0.3 + f * 0.65), rr = 0.42 * (1 - f * 0.55); F.veu(X + Math.cos(a) * d, Y + 0.45 + SORTE[i] * 0.5, Z + Math.sin(a) * d, rr, i % 2 ? '#c493e6' : '#d9f27a', 0.75 * (1 - f)); } }
    else if (q.tipo === 'racha') { const h = Math.sin(Math.min(1, f * 2.2) * Math.PI / 2) * (f > 0.8 ? 1 - (f - 0.8) * 5 : 1), k = q.r * U * 0.85; F.usa('fx.racha', FENDINHA, X, Y + k * 1.2 * h, Z, viraCam(X, Z), [k, k * Math.max(0.04, h), k], { tinta: 0, sombra: false }); }
    else if (OUTROS[q.tipo]) OUTROS[q.tipo](q, f, X, Y, Z, t);
  }
}
/* outros módulos juntam aqui os efeitos deles: foto, salto */
export const OUTROS = {};

/* ---------- O rasto da espada e das garras ---------- */
export function corte3(L, alto, escala, corDe) {
  const G2 = L.golpe; if (!G2) return; const S = FX.F.sopa, an = Math.atan2(L.dy, L.dx), X = L.x * U, Z = L.y * U, Y = H(L.x, L.y) + alto;
  if (G2.garra) { const f = lim((G2.t / G2.dur - 0.12) / 0.7, 0, 1); if (f <= 0 || f >= 1) return; const [c, luz] = corDe, ab = G2.n === 2 ? 2.7 : 1.05, s = G2.n === 1 ? -1 : 1; for (const [i, r] of [[0, 0.62], [1, 0.82], [2, 1.02]]) { const R = G2.alc * U * r, a0 = -ab * s, a1 = ab * s, ini = lerp(a0, a1, lim(f * 1.5 - 0.5, 0, 1)), fim = lerp(a0, a1, lim(f * 1.6, 0, 1)), y = Y + 0.3 - i * 0.22; S.arco(X, y, Z, R - 0.14, R + 0.14, an, ini, fim, G2.n === 2 ? 0.08 : 0.35 * s, c, 0.1, (1 - f) * 1.1); S.arco(X, y, Z, R - 0.05, R + 0.05, an, ini, fim, G2.n === 2 ? 0.08 : 0.35 * s, luz, 0.2, (1 - f) * 1.2); } return; }
  const A9 = armaAtual(), pes = !!A9.golpes && !A9.longo, ini = pes ? 0.4 : 0.12, f = lim((G2.t / G2.dur - ini) / (pes ? 0.44 : 0.68), 0, 1); if (f <= 0 || f >= 1) return; const r1 = (G2.alc + 12) * U, r0 = r1 * (pes ? 0.42 : 0.55), al = Math.min(1, (1 - f) * 2.6) * 0.92; let a0, a1, inc;
  if (G2.n === 2) { a0 = -2.4 + f * 7; a1 = a0 - Math.min(5.2, f * 9); inc = 0.06; } else { const s = G2.n ? -1 : 1; a0 = s * (-1.35 + f * 2.7); a1 = s * -1.35 - 0.05 * s + s * Math.max(0, f - 0.5) * 2.6; inc = 0.32 * s; }
  S.arco(X, Y, Z, r0, r1, an, a1, a0, inc, corDe, al * 0.05, al, 22); S.arco(X, Y + 0.01, Z, r1 - (pes ? 0.42 : 0.26), r1 - 0.04, an, a1, a0, inc, '#ffffff', al * 0.1, al, 22);
}
/* ---------- Feixe direito (o Olho, os chefes) ---------- */
export function feixe3(x, y, h, dx, dy, longo, larg, t, prep, f) { const X = x * U, Z = y * U, Y = H(x, y) + h, X2 = X + dx * longo * U, Z2 = Z + dy * longo * U, S = FX.F.sopa, W = larg * U * 2; if (prep) { S.risca(X, Y, Z, X2, Y, Z2, 0.05 + f * 0.1, '#ff6a6a', 0.5 + f * 0.4); return; } const b = 1 + Math.sin(t * 60) * 0.08; S.risca(X, Y, Z, X2, Y, Z2, W * 1.5 * b, '#ff2e7e', 0.45); S.risca(X, Y, Z, X2, Y, Z2, W * 0.95 * b, '#ff6b9c', 0.95); S.risca(X, Y, Z, X2, Y, Z2, W * 0.45, '#ffffff', 1); FX.F.gota(X, Y, Z, W * 0.6, '#ffd3e4'); }
/* Bolas de luz que voam de quem perdeu para o herói */
export function desenhaOrbes(L) { const F = FX.F; for (const q of orbes) { if (q.t < 0) continue; if (q.y3 === undefined) { const r = raiz(q.x, q.y); q.y3 = r.y; } const f = q.t / q.dura, k = f * f, s = Math.sin(f * Math.PI), x = lerp(q.x, L.x, k) + s * q.cx, y = lerp(q.y3, L.y, k) + s * q.cy; F.gota(x * U, H(x, y) + lerp(0.4, 0.9, k) + s * 1.1, y * U, 0.115, q.cor); } }
