/* =====================================================================
   VIDA À VOLTA (veio da versão 15 do 2D, feita em três dimensões):
   borboletas de dia, bandos de pássaros, fumo nas chaminés, folhas e
   pétalas a cair, trovoada na tempestade, dragões a passar por cima da
   Torre, peixes a saltar no mar. Só se vê e se ouve: não muda nada no jogo.
   Num telemóvel lento, ou com «menos movimento», há menos coisas a mexer.
   ===================================================================== */
import { G, TAU, lim, lerp } from './base.js';
import { AR } from './ceu.js';
import { CAM, ECRA } from './motor3.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { CENA } from './cena3.js';
import { DIA } from './dia3.js';

const V = { M: null, s: '', aves: null, aveT: 6, raio: 0, raioT: 5, peixe: null, peixeT: 4, folhas: [], hemi: 0 }, rnd = (a, b) => a + Math.random() * (b - a);
const sitio = () => (!M || DOIS || estado !== 'jogo' ? '' : M.mem || M.cela ? '' : M.academia ? 'academia' : M.lugar ? M.lugar : M.i < 0 ? 'aldeia' : FENDAS[M.i].id), poucos = () => ECRA.lentos > 40 || G.calmo;

/* ---------- Modelos pequenos ---------- */
const COR_B = ['#ffd84a', '#ff8fc0', '#8fd6ff', '#ffffff', '#ff9a5a'];
const borboleta = c => m => { for (const s of [-1, 1]) m.esf(s * 0.075, 0, -0.02, [0.075, 0.008, 0.06], c, { luz: 0.35, fino: 1 }).esf(s * 0.055, 0, 0.055, [0.05, 0.008, 0.045], c, { luz: 0.35, fino: 1 }); m.esf(0, 0, 0.01, [0.014, 0.014, 0.07], '#3a2a3a', { fino: 1 }); };
/* as asas estão levantadas em V: a escala em y põe-nas para cima e para baixo */
const ave = c => m => { m.esf(0, 0, 0, [0.09, 0.075, 0.26], c, { fino: 1 }).esf(0, 0.03, 0.27, [0.065, 0.06, 0.07], c, { fino: 1 }).cone(0, 0.02, 0.38, 0.03, 0.1, '#ffb347', { r: [Math.PI / 2, 0, 0], s: 5, fino: 1 }); for (const s of [-1, 1]) m.cx(s * 0.27, 0.13, 0.02, 0.44, 0.02, 0.17, c, { r: [0, 0, s * 0.5], fino: 1 }).cx(s * 0.6, 0.3, -0.02, 0.34, 0.018, 0.11, c, { r: [0, 0, s * 0.45], fino: 1 }); };
const dragaoLonge = c => m => { m.esf(0, 0, 0, [0.42, 0.36, 1.15], c, { fino: 1 }).rolo([0, 0.05, 0.9], [0, 0.42, 1.9], 0.17, c, { fino: 1 }).esf(0, 0.5, 2.05, [0.2, 0.18, 0.34], c, { fino: 1 }).rolo([0, 0, -0.9], [0, 0.1, -2.5], 0.12, c, { fino: 1 }); for (const s of [-1, 1]) m.cx(s * 1.15, 0.5, 0.1, 1.9, 0.05, 1.0, c, { r: [0, 0, s * 0.42], fino: 1 }).cx(s * 2.55, 1.18, -0.1, 1.5, 0.04, 0.66, c, { r: [0, s * 0.25, s * 0.5], fino: 1 }); };
const peixe = c => m => { m.esf(0, 0, 0, [0.07, 0.12, 0.24], [c, '#ffffff']).cone(0, 0, -0.28, 0.12, 0.16, c, { r: [Math.PI / 2, 0, 0], s: 4 }).esf(0.05, 0.03, 0.15, 0.02, '#1c1320').esf(-0.05, 0.03, 0.15, 0.02, '#1c1320'); };
const PASSA = { aldeia: ['ave', 5.2, [4, 7]], academia: ['ave', 5.2, [4, 7]], raizes: ['ave', 4.6, [3, 5]], mar: ['ave', 5.6, [3, 6]], torre: ['drag', 7.5, [1, 1]], tempestade: ['drag', 9, [1, 1]] };
const FOLHA = { raizes: ['#8fd678', '#e0c14c', '#c98a3a'], academia: ['#ffd3e4', '#ffffff', '#bfe88a'], aldeia: ['#ffd3e4', '#ffffff', '#bfe88a'], coracao: ['#ff9cc2', '#ffffff', '#ff5fa2'], tempestade: ['#8a9bd8', '#c9d8ff', '#ffe27a'], ruinas: ['#8fbf5a', '#c9a24c', '#7d9a4a'] };

export function pintaVida(t, dt, ve) {
  const s = sitio(); if (V.M !== M || V.s !== s) { V.M = M; V.s = s; V.aves = null; V.aveT = rnd(4, 9); V.raio = 0; V.raioT = rnd(3, 6); V.peixe = null; V.folhas = []; } if (!s || CENA.on && CENA.f === undefined) return; const F = FX.F, H = FX.H, L = M.luis, X = CAM.x, Z = CAM.z, dia = DIA.n < 0.4, pouco = poucos();
  /* borboletas */
  if (dia && (s === 'aldeia' && J.fechadas > 0 || s === 'academia' || s === 'raizes') && !M.raide) for (let i = 0; i < (pouco ? 3 : 7); i++) { const a = i * 2.1 + Math.floor(t / 40), r = 1.8 + (i * 1.3) % 4.4, x = X + Math.cos(a + t * 0.13) * r + Math.sin(t * 0.9 + i * 2) * 0.7, z = Z + Math.sin(a + t * 0.13) * r + Math.cos(t * 0.7 + i) * 0.7, y = H(x / U, z / U) + 0.65 + Math.sin(t * 1.3 + i * 1.7) * 0.32, q = Math.abs(Math.sin(t * 13 + i * 3)); F.usa('borb' + i % 5, borboleta(COR_B[i % 5]), x, y, z, Math.sin(t * 0.8 + i) * 2.4, [0.25 + q * 0.95, 1, 1.25], { tinta: 0, sombra: false }); }
  /* um bando a passar, ou um dragão ao longe */
  const P = PASSA[s]; if (P && !M.chefe && (P[0] === 'drag' || dia)) { if (!V.aves) { if ((V.aveT -= dt) <= 0) { const a = rnd(0, TAU), lado = rnd(-9, 9), n = Math.round(rnd(P[2][0], P[2][1])); V.aves = { t: 0, d: 62 / P[1], a, x: X - Math.sin(a) * 31 + Math.cos(a) * lado, z: Z - Math.cos(a) * 31 - Math.sin(a) * lado, y: P[0] === 'drag' ? rnd(9, 12) : rnd(6.5, 9.5), n, v: P[1], c: Math.random() < 0.5 ? '#ffffff' : '#46567c' }; if (P[0] === 'drag') Som.toca('asa'); } }
    else { const A = V.aves; A.t += dt; const sx = Math.sin(A.a), cz = Math.cos(A.a), k = A.t * A.v; if (A.t > A.d) { V.aves = null; V.aveT = rnd(13, 26); } else if (P[0] === 'drag') { const x = A.x + sx * k, z = A.z + cz * k, y = H(x / U, z / U) + A.y + Math.sin(t * 1.4) * 0.4, b = Math.sin(t * 5.2); F.usa('dragL' + s, dragaoLonge(s === 'torre' ? '#7a3a4a' : '#2c3468'), x, y, z, A.a, [1.15, 1.15 * (0.25 + b), 1.15], { tinta: 0.03, sombra: false }); const g = H(x / U, z / U); if (Math.hypot(x - X, z - Z) < 22) { F.sombra(x, g, z, 1.5, 0.22); F.sombra(x + cz * 2.1, g, z - sx * 2.1, 1.7 * Math.abs(0.6 + b * 0.3), 0.17); F.sombra(x - cz * 2.1, g, z + sx * 2.1, 1.7 * Math.abs(0.6 + b * 0.3), 0.17); } }
      else for (let i = 0; i < A.n; i++) { const l = Math.ceil(i / 2) * (i % 2 ? 1 : -1), tr = Math.ceil(i / 2) * 1.05, x = A.x + sx * (k - tr) + cz * l * 0.95, z = A.z + cz * (k - tr) - sx * l * 0.95, y = H(X / U, Z / U) + A.y + Math.sin(t * 1.2 + i) * 0.22, b = Math.sin(t * 9 + i * 1.3); F.usa(A.c === '#ffffff' ? 'aveB' : 'aveA', ave(A.c), x, y, z, A.a, [0.95, 0.95 * (0.35 + b * 1.1), 0.95], { tinta: 0.02, sombra: false }); } } }
  /* fumo nas chaminés */
  if (s === 'aldeia' && !M.raide) for (const p of M.predios) { const forja = p.k === 'forja'; if (!forja && p.k !== 'casa' && !/^vizinho/.test(p.k) || p.ardido || !ve(p, 6)) continue; const x = p.x * U + (forja ? 0.5 : -0.55), z = p.y * U - 0.75, y = H(p.x, p.y) + (forja ? 3.2 : 3.9); for (let i = 0; i < (pouco ? 2 : 4); i++) { const f = (t * 0.21 + i / (pouco ? 2 : 4) + p.x * 0.013) % 1; F.veu(x + f * 0.75 + Math.sin(t + i * 2) * 0.09, y + f * 1.9, z, 0.13 + f * 0.36, forja ? '#a79fb0' : '#f4eef6', 0.42 * (1 - f) * Math.min(1, f * 6)); } }
  /* folhas e pétalas, e na tempestade vão ao vento */
  const cs = FOLHA[s]; if (cs && !(s === 'aldeia' && J.fechadas < 2)) { const forte = s === 'tempestade', n = pouco ? 4 : forte ? 14 : 9; while (V.folhas.length < n) V.folhas.push([Math.random(), Math.random(), Math.random(), rnd(0.6, 1.3), rnd(0, 9)]); for (const [i, q] of V.folhas.entries()) { q[1] = (q[1] - dt * 0.075 * q[3] + 1) % 1; q[0] = (q[0] + dt * (forte ? 0.5 : 0.02) + 1) % 1; const R = 8, x = ((q[0] * 2 * R - X) % (2 * R) + 2 * R) % (2 * R) - R + X + Math.sin(t * 1.5 + q[4]) * 0.4, z = ((q[2] * 2 * R - Z) % (2 * R) + 2 * R) % (2 * R) - R + Z, y = CAM.y - 0.9 + q[1] * 5.6, b = Math.cos(t * 3 + q[4]), k9 = G.camara.position; if (Math.abs(x - k9.x) + Math.abs(y - k9.y) + Math.abs(z - k9.z) < 5.5) continue; F.gota(x, y, z, 0.075, cs[i % cs.length], 0.012 + 0.03 * Math.abs(b), 0.05); } }
  /* a trovoada ao longe: um clarão suave de cada vez, nunca a piscar */
  if (s === 'tempestade') { V.raioT -= dt; if (V.raio > 0) V.raio = Math.max(0, V.raio - dt * 1.7); if (V.raioT <= 0 && !conversa) { V.raioT = rnd(6, 12); V.raio = pouco ? 0.25 : 0.62; V.ra = rnd(0, TAU); setTimeout(() => { if (V.M === M && estado === 'jogo') Som.toca('trovao'); }, rnd(250, 1100)); } if (V.raio > 0.02) { const c = G.camara.position, a = CAM.yaw + Math.PI + (V.ra - Math.PI) * 0.16, dx = Math.sin(a), dz = Math.cos(a); let p = [c.x + dx * 34, 24, c.z + dz * 34]; const f = V.raio / 0.62; for (let i = 1; i <= 7; i++) { const q = [p[0] + Math.sin(V.ra * 7 + i * 2.7) * 1.9, 24 - i * 3.6, p[2] + Math.cos(V.ra * 5 + i * 1.9) * 1.9]; if (f > 0.3) { F.sopa.risca(p[0], p[1], p[2], q[0], q[1], q[2], 0.95, '#9db4ff', f * 0.45); F.sopa.risca(p[0], p[1], p[2], q[0], q[1], q[2], 0.34, '#ffffff', f); } p = q; } } }
  /* no mar, um peixe salta perto da praia */
  if (s === 'mar') { if (!V.peixe) { if ((V.peixeT -= dt) <= 0) { const a = Math.atan2(L.y, L.x) + rnd(-0.7, 0.7), b = (bordaEm(M, a) + 74) * U; V.peixe = { t: 0, x: Math.cos(a) * b, z: Math.sin(a) * b, a: rnd(0, TAU), c: ['#ff9a4d', '#ffd84a', '#ff7fa8'][Math.floor(Math.random() * 3)] }; } } else { const q = V.peixe; q.t += dt / 1.1; if (q.t >= 1) { V.peixe = null; V.peixeT = rnd(3, 7); } else { const f = q.t, x = q.x + Math.sin(q.a) * (f - 0.5) * 2.6, z = q.z + Math.cos(q.a) * (f - 0.5) * 2.6, y = -0.9 + Math.sin(f * Math.PI) * 1.9; F.usa('peixe' + q.c, peixe(q.c), x, y, z, q.a, 1.5, { rx: lerp(-1.1, 1.1, f), tinta: 0.03 }); if (f < 0.14 || f > 0.86) for (let i = 0; i < 5; i++) F.gota(x + Math.cos(i * 1.3) * 0.4, -0.8 + Math.random() * 0.4, z + Math.sin(i * 1.3) * 0.4, 0.07, '#ffffff'); } } }
}
/* o clarão mexe só na luz de cima, e volta sozinha ao que era */
export function passaTrovoada() { if (V.s !== 'tempestade' || !V.raio) { if (V.hemi) { AR.hemi.intensity = V.hemi; V.hemi = 0; } return; } if (!V.hemi) V.hemi = AR.hemi.intensity; AR.hemi.intensity = V.hemi * (1 + lim(V.raio, 0, 0.62) * 0.75); if (V.raio <= 0.02) { AR.hemi.intensity = V.hemi; V.hemi = 0; } }
FX.pintaVida = (t, dt, ve) => { pintaVida(t, dt, ve); passaTrovoada(); }; window.VIDA3 = { V };
