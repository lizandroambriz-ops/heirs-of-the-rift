/* =====================================================================
   MURALHA: a defesa da aldeia. Está lá desde o primeiro minuto: primeiro as
   ruínas da muralha antiga, depois paliçada, madeira, pedra, muralha alta e
   fortaleza. Os sítios (M.muro, PORTAS) e as regras são os do jogo; aqui
   está a forma, o que se vê a crescer e os guardas que andam em cima dela.
     poeMuro(lotes)    todos os troços, uma vez por cada mudança
     torres3, portoes  a cada quadro
     ergue(ms)         os troços sobem do chão, em roda, a partir de um lado
   ===================================================================== */
import { TAU, TINTA, lim, lerp, suave, semente } from './base.js';
import { U } from './chao.js';
import { FORMAS } from './formas.js';
import { GENTE as G3 } from './gente.js';
import { bandeira } from './cenario.js';
import { FX, grao3 } from './efeitos3.js';
import { MUNDO } from './mundo3.js';
import { pessoa3, PULA } from './vivos.js';
import { rotulo, desenhoEm } from './sobre.js';
import { cena, podeCena, CENA } from './cena3.js';
import { ECRA, CAM } from './motor3.js';

const H = (x, y) => FX.H(x, y), PD = FORMAS.pedra(), GM = FORMAS.gema(), L1 = { luz: 1, fino: 1 }, JAN = { luz: 0.8, fino: 1 };
/* altura do muro e do chão das torres (onde os arqueiros estão), por nível; o nível 0 são as ruínas */
export const ALTO_M = [1.4, 2.15, 2.6, 3.0, 3.6, 4.2], TORRE3 = [2.4, 3.0, 3.6, 4.2, 5.0, 5.9];
const PEDRA3 = { 3: ['#6d6878', '#b9b3c4', '#dcd7e3'], 4: ['#7a7390', '#c9c2d2', '#ece7f2'], 5: ['#b09a72', '#f0e6d2', '#fffaf0'] }, VELHA = ['#6f645c', '#94877a', '#b3a697', '#c9bfae'];
const COR_T = n => (n > 4 ? '#c8323f' : '#2d6fd2'), estrela = (m, x, y, z, c, k = 1, s = 1) => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; m.cone(x + Math.sin(a) * 0.1 * k, y + Math.cos(a) * 0.1 * k, z, 0.07 * k, 0.2 * k, c, { r: [0, 0, -a], s: 4, rz: 0.04 * s, luz: 0.4 }); } };
const hera = (m, r, y0, n, z) => { for (let i = 0; i < n; i++) m.esf(-0.42 + r() * 0.84, y0 + r() * 0.8, z, [0.16 + r() * 0.12, 0.13 + r() * 0.08, 0.07], i % 2 ? '#4c8a3e' : '#6fae4c'); };

/* ---------- As ruínas: c = 0 entulho, 1 baixo, 2 meio, 3 pico que ficou de pé ---------- */
export const ALTO_R = [0.28, 0.95, 1.55, 2.95], PADRAO_R = [0, 1, 2, 3, 2, 1, 1, 2, 3, 3, 2, 0];
const ruina = (c, v) => m => {
  const r = semente(c * 31 + v * 7 + 3); for (let i = 0; i < (c ? 4 : 7); i++) m.junta(PD, [-0.5 + r(), 0.1 + r() * 0.08, (i % 2 ? 1 : -1) * (0.35 + r() * 0.5)], 0.15 + r() * 0.17, VELHA[i % 3], { r: [r() * 3, r() * 3, 0] }); if (!c) { m.cx(-0.1, 0.12, 0, 0.8, 0.26, 0.7, [VELHA[0], VELHA[1]], { r: [0, 0.12, 0.05] }); return; }
  const h = ALTO_R[c], fi = Math.round(h / 0.42); m.cx(0, 0.18, 0, 1.06, 0.4, 0.94, [VELHA[0], VELHA[1]]); for (let i = 1; i < fi; i++) { const y = 0.18 + i * 0.41, topo = i >= fi - (c > 2 ? 2 : 1), l = i % 2 ? [[-0.27, 0.5], [0.27, 0.5]] : [[-0.4, 0.24], [0.02, 0.54], [0.42, 0.24]]; l.forEach(([x, w], j) => { if (topo && j === (i + v) % l.length) return; m.cx(x, y, (r() - 0.5) * 0.06, w, 0.39, 0.74, [VELHA[(i + j + v) % 2], VELHA[1 + (i * 2 + j + v) % 3]], { r: [0, (r() - 0.5) * 0.06, (r() - 0.5) * (topo ? 0.16 : 0.03)] }); }); }
  hera(m, r, 0.3, c + 1, 0.39); hera(m, r, 0.3, c + 1, -0.39);
};
const torreR = m => { const r = semente(11), hs = [2.5, 2.9, 2.75, 2.1, 1.5, 0.9, 0.7, 1.1, 1.7, 2.3, 2.95, 2.8]; m.cil(0, 0.2, 0, 0.78, 0.4, [VELHA[0], VELHA[1]], { s: 12 }); hs.forEach((h, i) => { const a = i / 12 * TAU, n = Math.round(h / 0.45); for (let k = 0; k < n; k++) m.cx(Math.sin(a) * 0.55, 0.25 + k * 0.45, Math.cos(a) * 0.55, 0.33, 0.44, 0.24, VELHA[(i + k * 2) % 4], { r: [0, a, (r() - 0.5) * 0.06] }); }); for (let i = 0; i < 6; i++) { const a = -0.4 + r() * 3.4, d = 0.75 + r() * 0.4; m.junta(PD, [Math.sin(a) * d, 0.12, Math.cos(a) * d], 0.16 + r() * 0.16, VELHA[i % 3], { r: [r() * 3, r() * 3, 0] }); } hera(m, r, 0.5, 4, 0.7); };

/* ---------- Troços inteiros. Cada um mede 1 m ao longo de x, com a rua para +z e o passadiço para -z ----------
   n = nível, z = estragado (0 a 2), k = feitio: 2 estandarte, 5 fresta, os outros lisos */
const madeira = (n, z, k) => m => {
  const h = ALTO_M[n], r = semente(n * 17 + k * 3 + z), a = n > 1 ? '#7a4f31' : '#8a5f3e', b = n > 1 ? '#b07a4c' : '#a97c52', R = n > 1 ? 0.19 : 0.175; m.cx(0, 0.16, 0, 1.04, 0.34, 0.72, [VELHA[0], VELHA[1]]);
  for (const [q, x] of [[0, -0.34], [1, 0], [2, 0.34]]) { const f = z > 1 ? [0.35, 0.62, 0.48][q] : z && q === k % 3 ? 0.78 : 1, y = h * f + (r() - 0.5) * 0.12; m.cil(x, y / 2, 0, R, y, [a, b], { s: 7, k: 0.94 }).cone(x, y + 0.15, 0, R * 0.95, 0.32, n > 1 ? '#c98a5a' : '#c79a6c', { s: 7 }); if (z > 1) m.rolo([x, 0.12, 0.6 + q * 0.12], [x + 0.55, 0.14, 0.75 - q * 0.1], 0.1, a); }
  if (z > 1) return; for (const y of [0.62, h - 0.42]) { m.cx(0, y, 0.21, 1.03, 0.14, 0.09, '#5a3a2a').cx(0, y, -0.21, 1.03, 0.14, 0.09, '#5a3a2a'); if (n > 1) for (const x of [-0.34, 0, 0.34]) m.esf(x, y, 0.27, 0.035, '#9aa3b3', { fino: 1 }).esf(x, y, -0.27, 0.035, '#9aa3b3', { fino: 1 }); }
  if (k % 3 === 0) m.rolo([0, 0.1, -1.0], [0, h * 0.72, -0.24], 0.075, '#6b4630'); if (n > 1) { m.cx(0, h - 0.95, -0.62, 1.03, 0.1, 0.72, '#8a5a3c'); if (k % 2) m.cil(0, (h - 0.95) / 2, -0.88, 0.07, h - 0.95, '#6b4630', { s: 6 }); }
  if (k === 2) for (const s of [1, -1]) m.cil(0, h * 0.6, s * 0.27, 0.27, 0.07, n > 1 ? '#2d6fd2' : '#c4553f', { r: [Math.PI / 2, 0, 0], s: 12 }).cil(0, h * 0.6, s * 0.3, 0.19, 0.05, '#f0dfbf', { r: [Math.PI / 2, 0, 0], s: 12, fino: 1 }).esf(0, h * 0.6, s * 0.34, 0.075, '#ffc22e');
};
const pedra = (n, z, k) => m => {
  const [a, b, c] = PEDRA3[n], h = ALTO_M[n], r = semente(n * 17 + z * 5 + k * 3 + 1); m.cx(0, 0.26, 0, 1.03, 0.56, 1.02, a); if (z > 1) { for (const [x, f] of [[-0.35, 0.46], [0, 0.3], [0.35, 0.6]]) m.cx(x, h * f / 2, 0, 0.36, h * f, 0.74, [a, b], { r: [0, 0, (r() - 0.5) * 0.06] }); for (let i = 0; i < 7; i++) m.junta(PD, [-0.45 + r() * 0.9, 0.14, (i % 2 ? 1 : -1) * (0.55 + r() * 0.45)], 0.17 + r() * 0.15, i % 2 ? a : b, { r: [r() * 3, r() * 3, 0] }); return; }
  m.cx(0, h / 2, 0, 1.02, h, 0.74, [a, b]).cx(0, h - 0.02, 0.02, 1.03, 0.14, 0.94, n > 4 ? '#e0b24a' : c); m.cx(0, h - 0.7, -0.6, 1.03, 0.11, 0.56, n > 4 ? '#c9a878' : '#8a5a3c'); if (k % 2) m.cx(0, h - 0.95, -0.52, 0.12, 0.42, 0.36, n > 4 ? a : '#5a3a2a', { r: [0.5, 0, 0] });
  for (const x of [-0.26, 0.26]) if (!(z && x > 0 && k % 2)) m.cx(x, h + 0.3, 0.3, 0.33, 0.52, 0.3, b).cx(x, h + 0.58, 0.3, 0.38, 0.08, 0.36, c); for (const s of [1, -1]) for (let i = 0; i < 4; i++) m.cx(-0.34 + r() * 0.68, 0.72 + i * (h - 1.35) / 3.4 + r() * 0.12, s * 0.375, 0.28 + r() * 0.14, 0.2, 0.035, i % 2 ? a : c, { fino: 1 });
  if (z) for (const s of [1, -1]) m.cx(0.12, h * 0.55, s * 0.385, 0.07, h * 0.6, 0.03, TINTA, { fino: 1, r: [0, 0, 0.3] }).cx(-0.06, h * 0.72, s * 0.385, 0.06, h * 0.34, 0.03, TINTA, { fino: 1, r: [0, 0, -0.55] }); if (n < 4 && k % 3 === 0) hera(m, r, 0.35, 3, 0.4);
  if (k === 5) for (const s of [1, -1]) m.cx(0, h * 0.56, s * 0.385, 0.24, 0.8, 0.03, a, { fino: 1 }).cx(0, h * 0.56, s * 0.4, 0.1, 0.62, 0.03, TINTA, { fino: 1 }); if (k === 2) for (const s of [1, -1]) { const y1 = h - 0.32, y0 = h * 0.34, cor = COR_T(n); m.cx(0, y1, s * 0.46, 0.66, 0.07, 0.07, '#8a5a3c').cx(0, (y1 + y0) / 2, s * 0.45, 0.54, y1 - y0, 0.04, cor); m.leque([[-0.27, y0, s * 0.45], [0.27, y0, s * 0.45], [0, y0 - 0.26, s * 0.45]], cor); m.cx(0, y0 + 0.1, s * 0.475, 0.54, 0.06, 0.02, '#ffd86a', { fino: 1 }); estrela(m, 0, (y1 + y0) / 2 + 0.08, s * 0.48, '#ffe27a', 1.25, s); }
};
export const troco = (n, z, k) => (n < 3 ? madeira(n, z, k) : pedra(n, z, k));
/* tochas do lado de dentro: de noite e ao fim da tarde são elas que se veem */
const tocha = n => m => { m.rolo([0, 1.25, -0.42], [0, 1.62, -0.68], 0.045, '#4a3428').cil(0, 1.66, -0.7, 0.09, 0.12, n > 3 ? '#e0b24a' : '#5a5366', { k: 1.3, s: 7 }).cone(0, 1.86, -0.7, 0.1, 0.34, '#ff8a2e', { s: 6, ...L1 }).cone(0, 1.8, -0.7, 0.055, 0.2, '#fff0a3', { s: 6, ...L1 }); };

/* ---------- Torres: c = canto (mais larga). O arqueiro fica em pé no chão de cima, debaixo do telhado ---------- */
const telhadoT = (m, h, R, cor, n) => { for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + Math.PI / 4; m.cil(Math.sin(a) * R * 0.86, h + 0.85, Math.cos(a) * R * 0.86, 0.06, 1.7, '#7a4f31', { s: 6 }); } m.cone(0, h + 2.4, 0, R * 1.5, 1.5 + n * 0.1, [cor, cor], { s: n < 3 ? 6 : 12 }).cil(0, h + 1.68, 0, R * 1.5, 0.08, n > 4 ? '#ffc22e' : '#5a3a2a', { s: n < 3 ? 6 : 12 }).esf(0, h + 3.2 + n * 0.05, 0, 0.1, '#ffc22e'); };
export const torreM = (n, c) => m => {
  if (!n) { torreR(m); return; } const h = TORRE3[n], R = (c ? 0.92 : 0.62) + (n > 3 ? 0.03 : 0), pd = n > 2, [a, b, d] = pd ? PEDRA3[n] : ['#7a4f31', '#a97c52', '#c98a5a'];
  if (n === 1) { for (const x of [-R, R]) for (const z of [-R, R]) m.rolo([x, 0, z], [x * 0.86, h, z * 0.86], 0.1, b); for (const s of [-1, 1]) m.rolo([-R, 0.3, s * R], [R * 0.9, h - 0.4, s * R * 0.9], 0.055, a).rolo([s * R, 0.3, -R], [s * R * 0.9, h - 0.4, R * 0.9], 0.055, a); m.cx(0, h, 0, R * 2.3, 0.14, R * 2.3, d); for (const s of [-1, 1]) m.cx(s * R * 1.08, h + 0.36, 0, 0.07, 0.5, R * 2.1, b).cx(0, h + 0.36, s * R * 1.08, R * 2.1, 0.5, 0.07, b); telhadoT(m, h, R, '#c8a05a', 1); return; }
  if (!pd) { m.cx(0, h / 2, 0, R * 2, h, R * 2, [a, b]); for (const y of [0.5, h * 0.5, h - 0.35]) m.cx(0, y, 0, R * 2.1, 0.14, R * 2.1, '#5a3a2a'); m.cx(0, h, 0, R * 2.45, 0.16, R * 2.45, d); for (const s of [-1, 1]) m.cx(s * R * 1.14, h + 0.38, 0, 0.09, 0.56, R * 2.3, b).cx(0, h + 0.38, s * R * 1.14, R * 2.3, 0.56, 0.09, b); for (const s of [1, -1]) m.cx(0, h * 0.66, s * (R + 0.01), 0.26, 0.5, 0.05, '#ffd062', JAN); telhadoT(m, h, R, '#8a3f34', 2); bandeira(m, 0, h + 3.2, 0, 0.9, '#2d6fd2'); return; }
  m.cil(0, 0.3, 0, R * 1.2, 0.64, a, { s: 14 }).cil(0, h / 2, 0, R * 1.04, h, [a, b], { s: 14, k: 0.95 }).cil(0, h - 0.2, 0, R * 0.98, 0.42, b, { s: 14, k: 1.24 }).cil(0, h + 0.02, 0, R * 1.24, 0.1, n > 4 ? '#e0b24a' : d, { s: 14 }); for (let i = 0; i < 8; i++) { const q = i / 8 * TAU + 0.39; m.cx(Math.sin(q) * R * 1.12, h + 0.32, Math.cos(q) * R * 1.12, R * 0.52, 0.5, 0.2, b, { r: [0, q, 0] }); }
  for (const [q, y] of [[0, 0.5], [Math.PI, 0.5], [Math.PI / 2, 0.72], [-Math.PI / 2, 0.72]]) m.em([Math.sin(q) * R * 1.0, h * y, Math.cos(q) * R * 1.0], [0, q, 0], 1, z => z.cx(0, 0, 0, 0.32, 0.68, 0.1, d).cx(0, -0.01, 0.04, 0.19, 0.5, 0.06, '#ffd062', JAN)); if (n > 4) for (const y of [0.9, h - 0.55]) m.cil(0, y, 0, R * 1.05, 0.1, '#e0b24a', { s: 14 }); telhadoT(m, h, R, COR_T(n), n); bandeira(m, 0, h + 3.35, 0, n > 4 ? 1.3 : 1.05, n > 4 ? '#ffc22e' : '#ff5a4d');
};
/* ---------- O portão: 0 aberto, 1 fechado, 2 partido. w = meia largura da passagem ---------- */
export const portao = (n, f, w) => m => {
  if (!n) {      // o que ficou do arco antigo: dois pilares, um pedaço de curva e a porta caída
    for (const [s, k] of [[-1, 6], [1, 4]]) { for (let i = 0; i < k; i++) m.cx(s * (w + 0.12), 0.25 + i * 0.46, 0, 0.5, 0.45, 0.8, VELHA[(i + (s > 0 ? 1 : 0)) % 4], { r: [0, (i % 3 - 1) * 0.05, 0] }); } for (const [x, y, r] of [[-w + 0.12, 2.98, 0.5], [-w + 0.46, 3.2, 0.85], [-w + 0.86, 3.3, 1.2]]) m.cx(x, y, 0, 0.42, 0.5, 0.76, VELHA[2], { r: [0, 0, -r] }); m.cx(w * 0.86, 0.12, 0.75, 0.9, 0.12, 0.5, ['#5a3a2a', '#7a4f31'], { r: [0, 0.5, 0.08] }).junta(PD, [w * 0.7, 0.2, -0.7], 0.3, VELHA[1], { r: [1, 0.5, 0] }).junta(PD, [w * 0.95, 0.16, -0.95], 0.22, VELHA[2], { r: [0.3, 1.5, 0] }); for (const q of [-1, 1]) for (let i = 0; i < 4; i++) m.esf(q * (w + 0.12) + (i % 2 ? 0.12 : -0.1), 0.45 + i * 0.36, 0.42, [0.17, 0.14, 0.07], i % 2 ? '#4c8a3e' : '#6fae4c'); return;
  }
  const h = [0, 2.0, 2.3, 2.5, 2.9, 3.3][n], [a, b] = n > 4 ? ['#66261f', '#8a3a30'] : ['#66402a', '#8a5a3c'], fe = n > 2 ? '#9aa3b3' : '#5a3a2a', T9 = Math.max(0.5, w * 0.5); if (f === 1) { const k = Math.round(w * 2 / 0.32); for (let i = 0; i < k; i++) m.cx(-w + (i + 0.5) * w * 2 / k, h / 2, 0, w * 2 / k * 0.94, h, 0.18, i % 2 ? b : a); for (const y of [0.45, h * 0.55, h - 0.35]) m.cx(0, y, 0.12, w * 2, 0.15, 0.06, fe).cx(0, y, -0.12, w * 2, 0.15, 0.06, fe); m.cx(0, h * 0.5, 0.13, 0.08, h, 0.06, TINTA, { fino: 1 }); for (const x of [-0.18, 0.18]) for (const z of [-0.17, 0.17]) m.esf(x, h * 0.45, z, 0.08, '#ffc22e'); m.cx(0, h * 0.42, -0.24, w * 1.7, 0.2, 0.14, '#7a4f31'); }
  else if (f === 0) for (const s of [-1, 1]) m.em([s * w, 0, 0], [0, s * 1.28, 0], 1, q => { q.cx(-s * w * 0.44, h / 2, 0, w * 0.88, h, 0.16, [a, b]); for (const y of [0.45, h - 0.4]) q.cx(-s * w * 0.44, y, 0.1, w * 0.88, 0.14, 0.05, fe).cx(-s * w * 0.44, y, -0.1, w * 0.88, 0.14, 0.05, fe); q.esf(-s * w * 0.76, h * 0.45, 0.13, 0.07, '#ffc22e'); });
  else m.cx(-w * 0.8, h * 0.3, 0, 0.32, h * 0.6, 0.17, a, { r: [0, 0, 0.12] }).cx(w * 0.85, h * 0.2, 0, 0.28, h * 0.4, 0.17, b, { r: [0, 0, -0.15] }).cx(-0.3, 0.1, 0.45, 1.2, 0.11, 0.34, a, { r: [0, 0.6, 0.05] }).cx(0.45, 0.1, 0.7, 1.1, 0.11, 0.3, b, { r: [0, -0.5, 0] }).cx(0.1, 0.12, -0.55, 1.0, 0.11, 0.3, a, { r: [0, 1.2, 0] });
  if (n < 3) { m.cx(0, h + 0.42, 0, w * 2 + 1.0, 0.34, 0.42, ['#6b4630', '#8a5a3c']).cx(0, h + 0.7, 0, w * 2 + 1.3, 0.16, 0.6, '#5a3a2a'); m.cil(0, h + 0.55, 0.28, 0.36, 0.09, '#2d6fd2', { r: [Math.PI / 2, 0, 0], s: 14 }).cil(0, h + 0.55, -0.28, 0.36, 0.09, '#2d6fd2', { r: [Math.PI / 2, 0, 0], s: 14 }); for (const s of [1, -1]) estrela(m, 0, h + 0.55, s * 0.36, '#ffe27a', 1.5, s); }
  else { const [p1, p, q] = PEDRA3[n]; m.cx(0, h + 0.62, 0, w * 2 + 0.7, 1.0, 1.1, [p1, p]).cx(0, h + 0.12, 0, w * 2 + 0.1, 0.12, 1.14, q).cx(0, h + 1.14, 0, w * 2 + 0.8, 0.12, 1.24, n > 4 ? '#e0b24a' : q); const k = w > 1.4 ? 3 : 2; for (let i = -k; i <= k; i++) for (const s of [1, -1]) m.cx(i * (w + 0.2) / k, h + 1.42, s * 0.44, 0.34, 0.46, 0.26, p); for (const s of [1, -1]) { m.junta(GM, [0, h + 0.64, s * 0.6], [0.34, 0.42, 0.09], COR_T(n)); estrela(m, 0, h + 0.68, s * 0.69, '#ffe27a', 1.35, s); } if (f < 2) for (let i = 0; i < Math.round(w * 2 / 0.3); i++) m.cone(-w + 0.18 + i * 0.3, h - 0.18, 0, 0.05, 0.5, '#8794aa', { r: [Math.PI, 0, 0], s: 5 }); }
  for (const s of [-1, 1]) { m.rolo([s * (w + 0.12), h * 0.66, -0.4], [s * (w + 0.06), h * 0.72, -0.72], 0.04, '#4a3428').cx(s * (w + 0.06), h * 0.66, -0.76, 0.2, 0.28, 0.2, '#ffd062', JAN).cx(s * (w + 0.06), h * 0.66 + 0.18, -0.76, 0.26, 0.07, 0.26, '#4a3428'); } void T9;
  if (w > 1.3) for (let i = 0; i < 11; i++) { const x = -w + (i + 0.5) * w * 2 / 11, y = h + 0.1 - Math.sin((i + 0.5) / 11 * Math.PI) * 0.34; m.cone(x, y - 0.14, -0.62, 0.11, 0.27, ['#ff5a8f', '#ffd23c', '#5fd0ff'][i % 3], { r: [Math.PI, 0, 0], s: 3, rz: 0.02 }); }
};

/* ---------- Pôr tudo no sítio ---------- */
/* SM.v = o nível que se vê. Quando a muralha melhora, fica o antigo até haver calma: depois a nova cresce à vista de todos */
const SM = { chave: '', pecas: [], velhas: [], er: null, M: null, v: 0 }; export const ERGUE = SM;
const nivelM = () => J.obras.muralha, nivelV = () => (SM.M === M ? SM.v : nivelM()), chaveM = () => nivelV() + NOMES_L.map(l => (nivelV() ? estragoM(vMuro(l)) : 0)).join('');
/* que pedaço de ruína está em cada troço */
export const classeR = q => PADRAO_R[(q.k + (q.k / 12 | 0) * 5) % 12];
function poeNivel(L0, n, pre, inteira, outra) {
  const l = [], OP = { fura: 1 }; for (const q of M.muro.l) {
    const nm = muroEm(q.x, q.y), ry = Math.atan2(nm.nx, nm.ny), e = [q.dt ? 0.94 : 0.62, 1, 1], x = q.x * U, z = q.y * U, y = H(q.x, q.y) - 0.12, an = Math.atan2(q.x, -q.y); let ch, faz; if (!n) { const c = classeR(q), v = q.k % 3; ch = `0.${c}.${v}`; faz = ruina(c, v); } else { const d = inteira ? 0 : estragoM(vMuro(q.lado)), k = q.k % 6; ch = `${n}.${d}.${k}`; faz = troco(n, d, k); } if (outra) [ch, faz] = outra(q);
    l.push([L0.poe(pre + ch, faz, x, y, z, ry, e, OP), e[0], an, x, y, z]); if (n > 1 && !outra && q.k % 7 === 3 && (inteira || vMuro(q.lado) > 0.25)) l.push([L0.poe(pre + 't.' + n, tocha(n), x, y, z, ry, 1, { sombra: false, tinta: 0.03 }), 1, an, x, y, z]);
  } return l;
}
const limpaL = (L0, pre) => { for (const k of [...L0.t.keys()]) if (k.startsWith(pre)) L0.tira(k); };
export function poeMuro(L0) { if (SM.M !== M) { SM.M = M; SM.v = nivelM(); SM.er = null; SM.velhas = []; limpaL(L0, 'muv.'); } SM.chave = chaveM(); limpaL(L0, 'mur.'); SM.pecas = poeNivel(L0, SM.v, 'mur.'); if (SM.er) passaErgue(0, L0); }
/* a muralha nova sobe do chão, em roda, e a velha desaparece à passagem. lado = de onde começa; depois() é chamado no fim */
export function ergue(dura = 3.2, lado = 'S', depois) { const P = PORTAS[lado], L0 = MUNDO.lotes, de = SM.v; if (SM.M !== M || !L0) return; limpaL(L0, 'muv.'); SM.v = nivelM(); SM.er = { t: 0, dura, a0: Math.atan2(P.x, -P.y), depois, som: 0, de }; SM.velhas = poeNivel(L0, de, 'muv.', 1); poeMuro(L0); }
const volta = (a, b) => { let d = Math.abs(a - b) % TAU; if (d > Math.PI) d = TAU - d; return d / Math.PI; }, faseE = an => { const E = SM.er; return E ? lim((E.t - volta(an, E.a0) * E.dura * 0.72) / (E.dura * 0.28), 0, 1) : 1; }, cresce = f => (f >= 1 ? 1 : f <= 0.2 ? 0.001 : (q => 1 - Math.pow(1 - q, 3) + Math.sin(q * Math.PI) * 0.18)((f - 0.2) / 0.8)), encolhe = f => Math.max(0.001, 1 - f / 0.42);
function acabaErgue() { const E = SM.er; SM.er = null; if (MUNDO.lotes) { limpaL(MUNDO.lotes, 'muv.'); for (const q of SM.pecas) { q[0].f9 = undefined; q[0].e = [q[1], 1, 1]; MUNDO.lotes.muda(q[0]); } } SM.velhas = []; if (E && E.depois) E.depois(); }
export const pressaMuro = () => { if (SM.er) acabaErgue(); if (SM.M === M && SM.v !== nivelM() && MUNDO.lotes) { SM.v = nivelM(); poeMuro(MUNDO.lotes); } };
/* ---------- Capítulo 22: a muralha partida sobe um quarto por cada resposta certa ----------
   q = 0 partida, 1 a 3 quartos já feitos, 4 inteira. Fica assim até fimObra() (ou até se mudar de sítio) */
const meia = (n, q, k) => m => {
  const r = semente(n * 31 + q * 7 + k), h = ALTO_M[n] * q / 4, pau = n < 3, [a, b] = pau ? ['#7a4f31', '#b07a4c'] : PEDRA3[n]; m.cx(0, 0.2, 0, 1.03, 0.42, pau ? 0.72 : 1.0, pau ? [VELHA[0], VELHA[1]] : a);
  if (pau) for (const x of [-0.34, 0, 0.34]) { const y = h + 0.1 + (r() - 0.5) * 0.24; m.cil(x, y / 2, 0, 0.18, y, [a, b], { s: 7, k: 0.96 }).cil(x, y + 0.01, 0, 0.15, 0.03, '#e3b878', { s: 7 }); } else { m.cx(0, h / 2, 0, 1.02, h, 0.74, [a, b]); for (const x of [-0.34, 0, 0.34]) if (r() < 0.62) m.cx(x, h + 0.13, 0, 0.3, 0.26, 0.66, [b, PEDRA3[n][2]], { r: [0, (r() - 0.5) * 0.1, 0] }); for (const s of [1, -1]) for (let i = 0; i < 2 + q; i++) m.cx(-0.34 + r() * 0.68, 0.3 + r() * h * 0.8, s * 0.375, 0.3, 0.18, 0.03, i % 2 ? a : PEDRA3[n][2], { fino: 1 }); }
  if (k % 3 === 0) { for (const x of [-0.42, 0.42]) m.cil(x, (h + 1.0) / 2, -0.72, 0.045, h + 1.0, '#c98a5a', { s: 6 }); m.cx(0, Math.max(0.5, h - 0.35), -0.66, 1.05, 0.07, 0.4, '#e3b878'); }
};
export function obraMuro(q, ja) { const L0 = MUNDO.lotes; if (!L0 || !M || M.i >= 0 || !M.muro) return; if (SM.M !== M) poeMuro(L0); if (SM.er) acabaErgue(); const n = Math.max(1, nivelM()), antes = SM.ob ? SM.ob.q : 0; limpaL(L0, 'mur.'); SM.ob = { q, n, t: ja ? 9 : 0, de: q > 0 && q > antes ? antes / q : 1, som: 0 }; SM.chave = '';
  SM.pecas = q > 3 ? poeNivel(L0, n, 'mur.', 1) : poeNivel(L0, n, 'mur.', 0, o => (q > 0 ? [`o${n}.${q}.${o.k % 6}`, meia(n, q, o.k % 6)] : nivelM() ? [`${n}.2.${o.k % 6}`, troco(n, 2, o.k % 6)] : [`0.${classeR(o)}.${o.k % 3}`, ruina(classeR(o), o.k % 3)])); passaObra(0, L0); }
export const fimObra = () => { if (!SM.ob) return; SM.ob = null; SM.chave = ''; if (SM.M === M) SM.v = nivelM(); };
/* quanto já se fez, guardado com a história */
const feitoS = () => (J.saga && J.saga.c === 22 && !J.saga.p && J.livro ? J.saga.m || 0 : 0);
function passaObra(dt, L0) { const O = SM.ob; if (!O || O.t > 2.2) return; O.t += dt; const P = PORTAS.S, a0 = Math.atan2(P.x + 130, -P.y); for (const q of SM.pecas) { const [p, ex, an, x, y, z] = q, v = Math.min(1, Math.abs(Math.atan2(Math.sin(an - a0), Math.cos(an - a0))) / Math.PI), f = lim((O.t - v * 0.9) / 0.55, 0, 1), s = lerp(O.de, 1, 1 - Math.pow(1 - f, 3)) + (O.de < 1 ? Math.sin(f * Math.PI) * 0.1 : 0); if (p.f9 === s) continue; if (O.de < 1 && f > 0 && f < 0.5 && Math.random() < 0.14) grao3(x + (Math.random() - 0.5), y + 0.4 + Math.random(), z + (Math.random() - 0.5), 0.8 + Math.random() * 1.6, 0.7, 0.14, Math.random() < 0.5 ? '#d8cbbd' : '#ffe9b0', 3); p.f9 = s; p.e = [ex, Math.max(0.001, s), 1]; L0.muda(p); } if (O.de < 1 && O.t - O.som > 0.26 && O.t < 1.1) { O.som = O.t; Som.toca('obra'); treme(2); } }
function passaErgue(dt, L0) {
  const E = SM.er; if (!E) return; E.t += dt; for (const [l, fn] of [[SM.velhas, encolhe], [SM.pecas, cresce]]) for (const q of l) { const [p, ex, an, x, y, z] = q, f = faseE(an), s = fn(f); if (p.f9 === s) continue; if (fn === cresce && s > 0.001 && !(p.f9 > 0.001) && Math.random() < 0.7) for (let i = 0; i < 3; i++) grao3(x + (Math.random() - 0.5), y + 0.2, z + (Math.random() - 0.5), 1 + Math.random() * 1.8, 0.8, 0.18, i ? '#d8cbbd' : '#ffe9b0', 3); p.f9 = s; p.e = [ex, s, 1]; L0.muda(p); }
  if (E.t - E.som > 0.24 && E.t < E.dura) { E.som = E.t; Som.toca('obra'); treme(2.5); } if (E.t > E.dura * 1.03) acabaErgue();
}

/* ---------- A cada quadro: torres, portões, arqueiros e a ronda ---------- */
const RONDA = []; export function muralha3(t, dt, V, ve, L) {
  if (SM.ob && SM.M !== M) SM.ob = null; if (!SM.ob && feitoS() && !CENA.on) obraMuro(feitoS(), 1); if (SM.ob) passaObra(dt, MUNDO.lotes); else { if (SM.v !== nivelM() && !SM.er && (M.raide || nivelM() < SM.v || estado !== 'jogo')) pressaMuro(); if (SM.M !== M || SM.chave !== chaveM()) poeMuro(MUNDO.lotes); } const n = nivelV(), F = FX.F, E = SM.er;
  const poeT = (o, n9, s) => { if (s < 0.01) return; const P = PORTAS[o.lado]; F.usa(`torreM.${n9}.${o.porta ? 0 : 1}`, torreM(n9, !o.porta), o.x * U, H(o.x, o.y) - 0.06, o.y * U, !n9 ? o.x * 0.7 + o.y : o.porta ? Math.atan2(P.nx, P.ny) : 0, [1, s, 1], { tinta: 0.045, fura: 1 }); };
  for (const o of M.muro.torres) if (ve(o, 26)) { const f = faseE(Math.atan2(o.x, -o.y)); poeT(o, n, cresce(f)); if (E) poeT(o, E.de, encolhe(f)); }
  for (const l of NOMES_L) if (ve(PORTAS[l], 26)) portao3(l, n, t, L); if (!n || E) return;
  for (const s of M.guardas) if (ve(s, 6)) pessoa3(V, s, 'arqueiro', { armado: 1, alto: TORRE3[n] + 0.08, e: 0.92, rumo: s.gesto > 0 && s.mira3 ? s.mira3 : Math.atan2(PORTAS[s.l].nx, PORTAS[s.l].ny), golpe: s.gesto > 0 ? { n: 4, f: 1 - s.gesto / 0.3 } : undefined, humor: M.raide ? 'raiva' : 'calmo', anda: 0, sombra: 0 });
  if (n > 1 && !M.raide && !E) {      // a ronda: guardas que andam para cá e para lá em cima da muralha
    if (RONDA.M !== M) { RONDA.M = M; RONDA.length = 0; for (const l of n > 3 ? ['N', 'S', 'L', 'O'] : ['N', 'S']) { const q = M.muro.l.filter(z => z.lado === l && Math.abs(l === 'N' || l === 'S' ? z.x : z.y - 60) > 130); for (const lado of [-1, 1]) { const r = q.filter(z => Math.sign(l === 'N' || l === 'S' ? z.x : z.y - 60) === lado).sort((a, b) => (l === 'N' || l === 'S' ? a.x - b.x : a.y - b.y)); if (r.length > 5) RONDA.push({ r, p: r.length * 0.4, d: lado, pausa: 0, x: r[0].x, y: r[0].y }); } } }
    for (const g of RONDA) { if (g.pausa > 0) g.pausa -= dt; else { g.p += g.d * dt * 1.25; if (g.p <= 0 || g.p >= g.r.length - 1) { g.p = lim(g.p, 0, g.r.length - 1); g.d *= -1; g.pausa = 1.5 + Math.random() * 3; } } const i = Math.min(g.r.length - 2, Math.floor(g.p)), f = g.p - i, a = g.r[i], b = g.r[i + 1], nm = muroEm(a.x, a.y); g.x = lerp(a.x, b.x, f) - nm.nx * 23; g.y = lerp(a.y, b.y, f) - nm.ny * 23; if (ve(g, 6)) pessoa3(V, g, 'soldado', { armado: 1, alto: ALTO_M[n] - (n < 3 ? 0.88 : 0.64) - 0.12, e: 0.92, anda: g.pausa > 0 ? 0 : 0.62, rumo: g.pausa > 0 ? Math.atan2(nm.nx, nm.ny) : undefined, sombra: 0, humor: 'calmo' }); }
  }
}
function portao3(l, n, t, L) {
  const P = PORTAS[l], v = n ? vMuro(l) : 0, fechado = v > 0 && (M.raide || (J.vila.avisou && J.vila.ladoAt === l)), f = !n ? 0 : v <= 0 ? 2 : fechado ? 1 : 0, w = P.m * U + 0.05, fs = faseE(Math.atan2(P.x, -P.y)), po = (n9, f9, s) => { if (s > 0.01) FX.F.usa(`pt.${n9}.${f9}.${P.nx ? 1 : 0}`, portao(n9, f9, w), P.x * U, H(P.x, P.y) - 0.04, P.y * U, Math.atan2(P.nx, P.ny), [1, s, 1], { tinta: 0.04, fura: 1 }); }; po(n, f, cresce(fs)); if (SM.er) po(SM.er.de, 0, encolhe(fs)); if (SM.er || CENA.on) return;
  const alto = [2.7, 3.15, 3.45, 4.35, 4.75, 5.15][n]; if (n && M.raide && M.raide.lados.includes(l) && M.raide.portaMax) desenhoEm(P.x, P.y, alto, g => { g.fillStyle = TINTA; g.beginPath(); g.roundRect(-45, -8, 90, 16, 8); g.fill(); if (v > 0) { g.fillStyle = v > 0.5 ? '#8fe05a' : v > 0.25 ? '#ffc22e' : '#ff5a4d'; g.beginPath(); g.roundRect(-42, -5, Math.max(6, 84 * v), 10, 5); g.fill(); } escreve(v > 0 ? 'Portão' : 'Portão partido!', 0, -19, 17, v > 0 ? '#ffffff' : perdes, 1); });
  else if (!M.raide && dist(P, L) < 230) { rotulo(`Portão ${LADOS[l]}`, P.x, P.y, alto, 17, '#ffffff'); if (n && v < 0.99) rotulo(`${Math.round(v * 100)}%`, P.x, P.y, alto - 0.34, 15, v > 0.5 ? '#ffe27a' : perdes); } void t;
}

/* ---------- Passar por cima das ruínas: quem as atravessa salta ---------- */
export function saltoMuro(x, y) {
  if (!M || M.i >= 0 || M.academia || M.lugar || !M.muro || nivelM()) return 0; const q = muroEm(x, y); if (Math.abs(q.d) > 34) return 0; if (portaEm(x, y, 18)) return 0; let p = null, md = 1e9; for (const o of M.muro.l) { const d = Math.abs(o.x - x) + Math.abs(o.y - y); if (d < md) { md = d; p = o; } } if (!p || md > 60) return 0; const h = Math.min(1.75, ALTO_R[classeR(p)] + 0.12), c = Math.cos(q.d / 34 * Math.PI / 2); return h * c * (2 - c);
}
PULA.f = saltoMuro;
/* o que não se atravessa: as torres partidas e os picos que ficaram de pé */
export const PICOS = m => m.muro.l.filter(q => classeR(q) === 3).map(q => ({ x: q.x, y: q.y, r: 17, tipo: 'nada', torre: 1 })).concat(m.muro.torres.map(q => ({ x: q.x, y: q.y, r: q.porta ? 21 : 28, tipo: 'nada', torre: 1 })));
/* as pedras das ruínas e as torres largas dos cantos também travam quem anda */
export function pedrasMuro() { const n = nivelM(); if (!n) { if (!M.obst.some(o => o.torre)) M.obst.push(...PICOS(M)); } else for (const q of M.muro.torres) if (!q.porta) for (const o of M.obst) if (o.torre && o.x === q.x && o.y === q.y) o.r = 34; }
{ const r0 = refazMuro; refazMuro = () => { if (!M || !M.muro) return; r0(); pedrasMuro(); }; }
/* alturas para o voo: [x, y, raio, altura] */
export const topoMuro = () => { const n = nivelM(), l = []; for (const q of M.muro.l) l.push([q.x, q.y, 40, n ? ALTO_M[n] + 0.7 : 1.9]); for (const q of M.muro.torres) l.push([q.x, q.y, 52, n ? TORRE3[n] + 3.2 : 2.9]); return l; };
/* ---------- A cena: a aldeia inteira levanta a muralha ---------- */
MURO_N[0].nome = 'Muralha em ruínas'; const NOMES9 = () => MURO_N[nivelM()].nome;
/* o ponto da muralha neste ângulo, em metros */
const noAnel = an => { let p = null, md = 9; for (const q of SM.pecas) { const d = Math.abs(Math.atan2(Math.sin(q[2] - an), Math.cos(q[2] - an))); if (d < md) { md = d; p = q; } } return p; };
export function cenaMuro(depois) {
  const L = M.luis, x = L.x * U, z = L.y * U, n = nivelM(), lado = L.y > 60 ? 'S' : 'N', P = PORTAS[lado], pz = P.y * U, k = lado === 'S' ? 1 : -1, ht = TORRE3[n], a0 = Math.atan2(P.x, -P.y), D = ECRA.alto ? 1.32 : 1, DUR = 5.4; let feito = 0; const levanta = () => { if (!feito) { feito = 1; ergue(DUR, lado); } }, trilho = f => a0 - k * Math.PI * lerp(0.45, 1.0, f), A = [0, 0, 0], B9 = [0, 0, 0], junto = (o, an, dentro, alto) => { const p = noAnel(an); if (!p) return o; const c = Math.hypot(p[3], p[5]) || 1, X = p[3] - p[3] / c * dentro, Z = p[5] - p[5] / c * dentro; const s = o.x9 === undefined ? 1 : 0.16; o.x9 = o.x9 === undefined ? X : lerp(o.x9, X, s); o.z9 = o.z9 === undefined ? Z : lerp(o.z9, Z, s); o[0] = o.x9; o[1] = alto; o[2] = o.z9; return o; };
  cena([
    { s: 2.2, corta: 1, de: f => (k > 0 ? [lerp(0.95, 0.35, f), lerp(0.75, 1.35, f), pz - lerp(6.6, 8.2, f)] : [lerp(-2.3, -1.5, f), lerp(0.8, 1.3, f), pz + lerp(3.9, 5.0, f)]), para: f => [0, lerp(1.2, ht * 0.62, f), pz], fov: 62, r: 0, faz: levanta },
    { s: 2.3, corta: 1, linear: 1, de: f => junto(A, trilho(f) + k * 0.16, 8.5, lerp(2.4, 4.6, f)), para: f => junto(B9, trilho(f) - k * 0.1, 0, 1.2), fov: 64, r: 0, longe: 52 },
    { s: 3.2, corta: 1, de: f => { const a = lerp(0.3, 1.5, f) + (k < 0 ? Math.PI : 0); return [Math.sin(a) * 37 * D, lerp(17, 23, f) * D, 1.5 + Math.cos(a) * 30 * D]; }, para: () => [0, 0, 1.5], fov: 54, r: 0, longe: 84, tit: NOMES9(), sub: '{V}', som: 'grande' },
    { s: 2.2, corta: 1, de: f => [x + lerp(1.9, 1.2, f), H(L.x, L.y) + 1.2, z + 3.3], para: () => [x, H(L.x, L.y) + 1.05, z], fov: 48, r: 1.2, heroi: () => ({ acena: 1, humor: 'feliz' }), faz: () => { L.dx = 0; L.dy = 1; Som.toca('evolui'); }, passa: (f, dt) => { for (let i = 0; i < 2; i++) if (Math.random() < dt * 40) grao3(x + (Math.random() - 0.5) * 3.4, H(L.x, L.y) + 2.9 + Math.random(), z - 0.6 + (Math.random() - 0.5) * 2.4, -0.4, 1.6, 0.045, ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a'][Math.floor(Math.random() * 4)], 1.1); } },
  ], { gente: () => ({ palmas: 1, humor: 'feliz' }), fim: () => { pressaMuro(); guarda(); if (depois) depois(); } });
}
/* ---------- As cenas do capítulo 22 ---------- */
const TR9 = an => { const p = noAnel(an), c = Math.hypot(p[3], p[5]) || 1; return [p[3], p[4] + 0.12, p[5], -p[3] / c, -p[5] / c]; };      // um troço e para que lado fica a aldeia
const PEDRA9 = m => m.cx(0, 0, 0, 0.52, 0.4, 0.5, ['#b9b3c4', '#ece7f2']), OBREIROS = [{}, {}, {}, {}, {}];
if (!G3.sombra22) G3.sombra22 = { nome: '', estilo: 'capuz', sombra: '#0c0614', roupa: '#2a2340', roupa2: '#14101f', pele: '#0c0614', luva: '#0c0614', saia: 1, cinto: '#5a4a80', alto: 1.15 };
const pov = (V, k, quem, p, s) => pessoa3(V, OBREIROS[k], quem, { anda: 0, kr: 14, x: p[0] / U, y: p[2] / U, alto: p[1] - H(p[0] / U, p[2] / U), ...s });
/* o sítio das cenas: a oeste do portão sul, entre as casas e longe das árvores. Quem por ali passeia sai da frente */
const X22 = -7.1, semGente = () => { const l = (M.gente || []).concat(M.povo || []).filter(p => !p.fora); for (const p of l) p.fora = true; return () => { for (const p of l) p.fora = false; }; };
/* 1. De noite, sem fazer barulho, as sombras passam e as pedras caem. 2. De manhã, a aldeia olha para o buraco */
export function cenaNoite22(depois) {
  const D9 = window.DIA3 && DIA3.DIA, f0 = D9 ? D9.forca : null, pz = PORTAS.S.y * U, y0 = H(0, PORTAS.S.y), X = X22, N = Array.from({ length: 9 }, (_, i) => [X - 1.9 + i * 0.5, 2.1 + (i % 3) * 0.5, pz - 0.1, -0.9 - (i * 7 % 5) * 0.55, 0.5 + (i * 5 % 4) * 0.5, (i * 3 % 5) * 0.09]); let caiu = 0;
  const volta9 = semGente(), cai = () => { if (caiu) return; caiu = 1; obraMuro(0); Som.toca('bum'); treme(12); for (let i = 0; i < 26; i++) grao3(X + (Math.random() - 0.5) * 6, y0 + Math.random() * 1.8, pz - Math.random() * 1.6, 0.8 + Math.random() * 2, 1.1, 0.26, i % 2 ? '#8d869c' : '#c9bfae', 1.6); };
  cena([
    { s: 1.9 / 0.66, corta: 1, fov: 54, r: 0, som: 'p_vento', de: f => [X - lerp(0.9, 0.4, f), y0 + 1.0, pz - lerp(8.0, 7.4, f)], para: f => [X - 0.1, y0 + lerp(2.5, 1.5, suave(f)), pz], faz: () => { if (D9) { D9.forca = 1; D9.n = 1; D9.f = -1; } obraMuro(4, 1); CAM.corte = 1; }, passa: f => { if (f > 0.5) cai(); },
      pinta: (f, t, dt, V) => { const q = CENA.t; for (const k of [0, 1, 2]) pov(V, k, k === 1 ? 'conde' : 'sombra22', [X - 1.9 + k * 1.5 + q * 0.5, y0 + Math.max(2.4, ALTO_M[Math.max(1, nivelM())] - 0.1) + 0.25 + Math.sin(q * 5 + k) * 0.12 + Math.max(0, f - 0.55) * 7, pz - 0.2], { rumo: 2.6, ar: 1, vy: -2, humor: 'raiva', aponta: k === 1 && f > 0.35 ? 1 : 0, sombra: 0 }); const c = Math.max(0, q - 0.96); if (c > 0) N.forEach(([x, y, z, vz, vx, at], i) => { const e = Math.max(0, c - at), yy = y0 + Math.max(0.2, y - 6.5 * e * e); FX.F.usa('m22.pedra', PEDRA9, x + vx * Math.min(e, 0.55), yy, z + vz * Math.min(e, 0.62), i + Math.min(e, 0.6) * 5, 0.8 + i % 3 * 0.15, { rx: Math.min(e, 0.6) * (3 + i % 4), tinta: 0.03 }); }); } },
    { s: 1.5 / 0.66, corta: 1, fov: 52, r: 0, som: 'sino', de: f => [X + 0.1, y0 + lerp(1.6, 2.0, f), pz - lerp(7.4, 7.9, f)], para: () => [X - 0.1, y0 + 1.15, pz + 0.4], faz: () => { cai(); if (D9) { D9.forca = D9.n = 0.42; D9.f = -1; } }, passa: f => { if (D9) D9.forca = D9.n = lerp(0.42, 0.12, f); }, heroi: () => ({ humor: 'medo' }),
      pinta: (f, t, dt, V) => { pov(V, 0, 'ferreira', [X - 1.35, y0, pz - 2.3], { rumo: 0.35, humor: 'medo', aponta: 0 }); pov(V, 1, 'guarda', [X + 1.1, y0, pz - 2.1], { rumo: -0.3, humor: 'medo', aponta: f > 0.25 ? 1 : 0 }); pov(V, 3, 'menina', [X - 0.1, y0, pz - 2.8], { rumo: 0.05, humor: 'triste' }); N.forEach(([x, y, z, vz, vx], i) => FX.F.usa('m22.pedra', PEDRA9, x + vx * 0.55, y0 + 0.2, z + vz * 0.62, i + 3, 0.8 + i % 3 * 0.15, { rx: 0.6 * (3 + i % 4), tinta: 0.03 })); } },
  ], { corte: 1, gente: o => (OBREIROS.includes(o) ? null : undefined), fim: () => { if (D9) { D9.forca = f0; D9.n = f0 === null ? DIA3.noiteDe(J.tempo) : f0; D9.f = -1; } volta9(); fimObra(); if (depois) depois(); } });
}
/* k quartos feitos: sobe mais um. No quarto, a câmara voa ao longo da muralha, e a criança põe a última pedra */
export function cenaQuarto(k, depois) {
  const pz = PORTAS.S.y * U, y0 = H(0, PORTAS.S.y), X = X22, n = Math.max(1, nivelM()), h = ALTO_M[n], L = M.luis, antes = [L.x, L.y, L.dx, L.dy], poeH = () => { L.x = (X - 1.4) / U; L.y = (pz - 1.9) / U; L.vx = L.vy = 0; L.dx = 0.5; L.dy = 0.86; }, gente = (V, festa) => { pov(V, 0, 'ferreira', [X - 0.3, y0, pz - 1.4], festa ? { rumo: 2.6, palmas: 1, humor: 'feliz' } : { rumo: 0.1, trabalha: 'martelo', humor: 'feliz' }); pov(V, 1, 'guarda', [X + 0.85, y0, pz - 1.6], festa ? { rumo: 3.1, festa: 1, humor: 'feliz' } : { rumo: -0.1, levanta: (CENA.t * 1.1) % 1, humor: 'feliz' }); pov(V, 3, 'menina', [X + 1.7, y0, pz - 2.4], festa ? { rumo: -2.6, festa: 1, humor: 'feliz' } : { rumo: -0.6, palmas: 1, humor: 'feliz' }); }, pe = TR9(Math.atan2(X, -pz)), volta9 = semGente();
  const voa = f => { const q = lim(f * 1.7, 0, 1), a = [X - 1.36, y0 + 2.15, pz - 1.75]; return [lerp(a[0], pe[0], q), lerp(a[1], y0 + h + 0.25, q) + Math.sin(q * Math.PI) * 1.2, lerp(a[2], pe[2], q)]; }, l = [
    { s: 1.35 / 0.66, corta: 1, fov: 52, r: 0, de: f => [X + lerp(0.2, 0.5, f), y0 + lerp(1.6, 1.9, f), pz - lerp(8.0, 7.6, f)], para: () => [X - 0.3, y0 + 1.5, pz - 0.6], faz: () => { poeH(); obraMuro(k); }, heroi: () => (CENA.t < 0.75 ? { levanta: lim(CENA.t / 0.75, 0.01, 1), humor: 'feliz' } : { humor: 'feliz', festa: 1 }), pinta: (f, t, dt, V) => gente(V, f > 0.75) }];
  if (k > 3) {
    l.push({ s: 1.9 / 0.66, corta: 1, fov: 58, r: 0, longe: 60, som: 'asa', de: f => [lerp(-4.3, X + 0.7, f), y0 + lerp(2.9, 2.0, f), pz - lerp(4.6, 7.2, f)], para: f => [lerp(-6.6, X - 0.1, f), y0 + lerp(1.8, 1.6, f), pz], pinta: (f, t, dt, V) => gente(V, 1) },
      { s: 0.9 / 0.66, corta: 1, fov: 46, r: 0, toca: 'Mais uma!', espera: () => !CENA.tocou, de: f => [X + 0.1, y0 + 1.6, pz - lerp(7.7, 7.3, f)], para: () => [X - 0.72, y0 + 1.7, pz - 0.5], heroi: () => ({ levanta: 0.6, humor: 'feliz' }), pinta: (f, t, dt, V) => { gente(V, 0); const p = voa(0); FX.F.usa('m22.pedra', PEDRA9, p[0], p[1] + Math.sin(t * 6) * 0.04, p[2], 0.4, 1, { tinta: 0.03 }); } },
      { s: 1.7 / 0.66, corta: 1, fov: 50, r: 0, de: f => [X + lerp(0.1, 0.3, f), y0 + lerp(1.6, 2.1, f), pz - lerp(7.4, 8.1, f)], para: f => [X - 0.45, y0 + lerp(1.75, 2.0, f), pz - 0.3], heroi: () => (CENA.t < 0.5 ? { golpe: { n: 2, f: lim(CENA.t / 0.4, 0, 1) }, humor: 'feliz' } : { festa: 1, humor: 'feliz' }), passa: f => { if (f > 0.6 && !l.pos) { l.pos = 1; Som.toca('encaixa'); treme(5); clareia(0.4, '#ffe27a'); for (let i = 0; i < 24; i++) grao3(pe[0] + (Math.random() - 0.5) * 2, y0 + h + 0.5, pe[2] + (Math.random() - 0.5), 1 + Math.random() * 2.4, 1, 0.1, ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a'][i % 4], 4); } }, pinta: (f, t, dt, V) => { gente(V, f > 0.6); const p = voa(f); FX.F.usa('m22.pedra', PEDRA9, p[0], p[1], p[2], 0.4 + f * 5, 1, { tinta: 0.03 }); } }); }
  cena(l, { corte: 1, gente: o => (OBREIROS.includes(o) ? null : undefined), fim: () => { volta9(); if (M && M.luis === L) [L.x, L.y, L.dx, L.dy] = antes; if (depois) depois(); } });
}
/* a cada passo: se a muralha melhorou e está tudo calmo, mostra-se */
export function vigiaMuro(dt) { if (SM.er) { if (SM.M === M && !pausado) passaErgue(dt, MUNDO.lotes); else if (SM.M !== M) SM.er = null; } if (!M || M.i >= 0 || M.academia || M.lugar || SM.M !== M || SM.er || SM.ob || SM.v >= nivelM() || M.raide || !podeCena()) return; cenaMuro(); }
/* ---------- A primeira paliçada: nasce no dia em que a aldeia ganha nome (ou quando se volta a uma aldeia sem muralha) ---------- */
function primeira(linhas, depois) { if (M.feito9m) { if (depois) depois(); return; } M.feito9m = 1; const m9 = M; fala(linhas, () => { if (M !== m9 || !M.muro) return; J.obras.muralha = Math.max(1, J.obras.muralha); for (const l of NOMES_L) J.vila.lados[l].v = 1; refazMuro(); confereAldeia(); guarda(); if (podeCena()) cenaMuro(() => { dica('A aldeia já tem muralha! Fala com o Guarda para a fazeres mais forte.', 6); if (depois) depois(); }); else if (depois) depois(); }); }
const semMuro = () => M && M.i < 0 && !M.academia && !M.lugar && !M.raide && !nivelM();
{ const p0 = placaNova; placaNova = () => { p0(); if (semMuro()) primeira(GUIAO.muro3a); }; const n0 = novidades; novidades = () => { if (semMuro() && J.feitos.vila4 && J.vila.nome && !M.feito9m && estado === 'jogo' && !conversa && !M.parado) { primeira(GUIAO.muro3b, () => quandoDer(novidades, 1)); return; } n0(); }; }
GUIAO.muro3a = [['guarda', 'Uma aldeia com nome merece uma muralha! A antiga caiu há muito tempo.'], ['luis', 'Então vamos levantar uma nova. Todos juntos!']];
GUIAO.muro3b = [['guarda', '{N}! Toda a gente se juntou para levantar a nossa muralha. Vem ver!'], ['luis', 'Todos juntos? Então vamos a isso!']];
/* frases novas, para a gravação das vozes (voz3/colhe3.cjs) */
window.TEXTOS3 = (window.TEXTOS3 || []).concat([...GUIAO.muro3a, ...GUIAO.muro3b].map(([q, t]) => [t, q]), MURO_N.map(n => [n.nome]), NOMES_L.map(l => [`Vêm pelo ${LADOS[l]}! A muralha está em ruínas: corre para as casas!`]), [['A aldeia já tem muralha! Fala com o Guarda para a fazeres mais forte.'], ['Muralha em ruínas: os bandidos entram por todo o lado']]);
window.MURO3 = { picos: PICOS, ergue, SM, cenaMuro, pressaMuro, obraMuro, fimObra, cenaNoite22, cenaQuarto };
export { ruina as ruina9 };
