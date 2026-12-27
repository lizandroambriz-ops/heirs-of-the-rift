/* =====================================================================
   ÚLTIMOS: os sítios e os seres dos capítulos 17 a 20. A escola velha, a
   memória do Malakar, as cinco portas e a Fenda Sem Fim.
   ===================================================================== */
import { T, G, TAU, TINTA, lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { Molde, boneco, FORMAS } from './formas.js';
import { FAZ, MEXE, O1, PERTENCE_PESSOA, criaBicho, animaBicho, olhosB as olhos } from './bichos.js';
import { GENTE } from './gente.js';
import { ALTO3, RAIO3, pede } from './elenco.js';
import { PECAS } from './pecas.js';
import { SITIOS3, MUNDO } from './mundo3.js';
import { TEMAS as T3 } from './ceu.js';
import { FX, viraCam, grao3 } from './efeitos3.js';
import { vidro } from './fila.js';
import { pessoa3, quemFala, aFalar } from './vivos.js';
import * as C3 from './coisas3.js';
import { rotulo } from './sobre.js';
import { ECRA, noEcra } from './motor3.js';
import { pessoaL, portaPedra, paredes, MURO_S } from './lugares3.js';
import { azr3 } from './aldeia3.js';

const H = (x, y) => FX.H(x, y), GM = FORMAS.gema(), PD = FORMAS.pedra(), L1 = { luz: 1, fino: 1 }, ROSA = '#ff2e7e', ROSA2 = '#ffd3e4';

/* ---------- As sombras da memória ---------- */
Object.assign(FAZ, {
  sombraM() {
    const m = new Molde(), c = '#4a2a7c', c2 = '#1d0f3a'; m.o(1).esf(0, 0.56, 0, [0.35, 0.42, 0.31], [c2, c], { s: [14, 10] }).cil(0, 0.3, 0, 0.37, 0.34, c2, { k: 0.92, s: 12, rz: 0.33 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; m.cone(Math.sin(a) * 0.3, 0.09, Math.cos(a) * 0.27, 0.11, 0.24 + (i % 2) * 0.1, c2, { r: [Math.PI, 0, 0], s: 5 }); } for (const p of [-1, 1]) m.cone(p * 0.16, 1.0, -0.02, 0.09, 0.28, c, { r: [0, 0, -p * 0.3], s: 6 });
    for (const p of [-1, 1]) m.esf(p * 0.13, 0.64, 0.27, [0.085, 0.09, 0.05], ROSA, L1).esf(p * 0.12, 0.645, 0.312, [0.035, 0.045, 0.02], ROSA2, L1); for (let i = 0; i < 4; i++) m.cone(-0.12 + i * 0.08, 0.43, 0.295, 0.035, 0.075, '#ff8fc0', { ...L1, r: [i % 2 ? Math.PI : 0, 0, 0], s: 4 }); for (const [p, b] of [[1, 2], [-1, 3]]) m.o(b).rolo([p * 0.3, 0.56, 0.05], [p * 0.5, 0.34, 0.2], 0.065, c).cone(p * 0.53, 0.29, 0.25, 0.05, 0.15, c2, { r: [2.2, 0, -p * 0.5], s: 5 });
    return boneco(m, O1(['raiz', null, [0, 0, 0]], ['corpo', 'raiz', [0, 0.1, 0]], ['bE', 'corpo', [0.3, 0.56, 0.03]], ['bD', 'corpo', [-0.3, 0.56, 0.03]]));
  },
  /* a sombra grande, com muitos olhos. É do tamanho de uma casa */
  sombraG() {
    const m = new Molde(), c = '#3f2269', c2 = '#170a2c', c3 = '#5a3392'; m.o(1).esf(0, 1.2, -0.1, [1.42, 1.25, 1.02], [c2, c], { s: [18, 12] }).esf(0, 2.45, 0.02, [1.0, 0.95, 0.8], [c, c3], { s: [16, 11] }).esf(0.75, 1.95, -0.15, [0.6, 0.7, 0.6], c).esf(-0.75, 1.95, -0.15, [0.6, 0.7, 0.6], c); for (const [x, y, z, a, h] of [[-0.55, 3.35, -0.1, 0.35, 0.75], [0.6, 3.3, -0.1, -0.4, 0.7], [0, 3.55, -0.2, 0, 0.6]]) m.cone(x, y, z, 0.22, h, c3, { r: [-0.2, 0, a], s: 6 });
    m.o(3); for (const [x, y, z, r] of [[-0.42, 2.45, 0.78, 0.25], [0.45, 2.5, 0.78, 0.28], [0.03, 2.98, 0.68, 0.14], [-0.85, 1.95, 0.52, 0.12], [0.92, 2.0, 0.5, 0.14]]) m.esf(x, y, z, [r, r, r * 0.5], ROSA, L1).esf(x * 0.97, y, z + r * 0.4, [r * 0.42, r * 0.55, r * 0.25], ROSA2, L1);
    m.o(2).esf(0, 1.52, 0.72, [0.78, 0.27, 0.32], ROSA, { luz: 0.9, fino: 1 }).esf(0, 1.52, 0.86, [0.6, 0.15, 0.2], '#8f1145', L1); for (let i = 0; i < 8; i++) { const x = -0.62 + i * 0.178, z = 0.98 - Math.abs(x) * 0.28; m.cone(x, 1.71 - Math.abs(x) * 0.1, z, 0.085, 0.24, c2, { r: [Math.PI, 0, 0], s: 4, fino: 1 }).cone(x + 0.08, 1.33 + Math.abs(x) * 0.08, z, 0.085, 0.24, c2, { s: 4, fino: 1 }); }
    for (const [p, b] of [[1, 4], [-1, 5]]) { m.o(b).rolo([p * 1.05, 1.95, 0.1], [p * 1.75, 1.2, 0.55], 0.27, c).rolo([p * 1.75, 1.2, 0.55], [p * 1.6, 0.45, 1.05], 0.24, [c2, c]); for (const q of [-1, 0, 1]) m.cone(p * 1.6 + q * 0.16, 0.22, 1.22, 0.09, 0.42, c3, { r: [2.0, 0, q * 0.3], s: 5 }); }
    for (let i = 0; i < 6; i++) { const a = -1.75 + i * 0.7, x = Math.sin(a), z = Math.cos(a); m.o(6 + i % 3).rolo([x * 1.0, 0.35, z * 0.75], [x * 1.65, 0.12, z * 1.3], 0.24, c2).rolo([x * 1.65, 0.12, z * 1.3], [x * 2.0, 0.32, z * 1.6], 0.14, c2).cone(x * 2.08, 0.52, z * 1.66, 0.11, 0.3, c, { r: [0, 0, 0], s: 5 }); }
    return boneco(m, O1(['raiz', null, [0, 0, 0]], ['corpo', 'raiz', [0, 0.4, 0]], ['boca', 'corpo', [0, 1.52, 0.7]], ['olhos', 'corpo', [0, 2.45, 0.7]], ['bE', 'corpo', [1.05, 1.95, 0]], ['bD', 'corpo', [-1.05, 1.95, 0]], ['t0', 'raiz', [0, 0.3, 0]], ['t1', 'raiz', [0, 0.3, 0]], ['t2', 'raiz', [0, 0.3, 0]]));
  },
});
Object.assign(MEXE, {
  sombraM(O, t, e) { const a = e.anda || 0, p = e.prepara || 0, s = Math.sin(e.passo || 0); O.corpo.position.y = 0.1 + Math.abs(s) * 0.12 * a + Math.sin(t * 3) * 0.02 + p * 0.1; O.corpo.rotation.set(0.12 * a - p * 0.35 + (e.ataca ? 0.5 : 0), 0, Math.sin(t * 5) * 0.06); O.corpo.scale.set(1 + p * 0.1, 1 - p * 0.16 + Math.sin(t * 6) * 0.03 + (e.ar ? 0.15 : 0), 1 + p * 0.1); const l = e.ataca ? -1.5 : -p * 2.2 + Math.sin(t * 4) * 0.2; O.bE.rotation.x = l; O.bD.rotation.x = l; },
  sombraG(O, t, e) { const p = e.prepara || 0, g = e.ataca || 0, s = Math.sin(t * 1.7); O.corpo.position.y = 0.4 + s * 0.05 + p * 0.25; O.corpo.rotation.set(-p * 0.12 + (g ? 0.22 : 0), 0, Math.sin(t * 0.9) * 0.05); O.corpo.scale.set(1 + s * 0.015, 1 - s * 0.02 + p * 0.06, 1 + s * 0.015); O.boca.scale.y = (e.humor === 'calmo' ? 0.55 : 0.8) + p * 0.8 + (e.fala ? Math.abs(Math.sin(t * 9)) * 0.8 : Math.sin(t * 2.2) * 0.12); O.olhos.scale.y = Math.sin(t * 1.3) > -0.97 ? 1 : 0.12; const l = g ? lerp(-2.4, 0.35, suave(g * 2)) : -p * 2.4 + Math.sin(t * 1.3) * 0.12; O.bE.rotation.set(l, 0, 0); O.bD.rotation.set(g ? l : -p * 2.4 - Math.sin(t * 1.5) * 0.12, 0, 0); for (let i = 0; i < 3; i++) O['t' + i].rotation.set(0, Math.sin(t * 1.4 + i * 2) * 0.12, 0); },
});
Object.assign(ALTO3, { sombraM: 1.12, sombraG: 3.75 }); Object.assign(RAIO3, { sombraM: 15, sombraG: 44 });
/* O Malakar quando era aluno: o mesmo rapaz do espelho e das memórias. E a Mestra Aurora, quando era aluna */
GENTE.malakarN = { ...GENTE.malakarB, cabelo: '#3b2b52', cabelo2: '#271a3a', sobr: '#271a3a', brilho: '#5f4a80', alto: 1.18, largo: 1 }; for (const k of ['malakarB', 'malakarN']) PERTENCE_PESSOA[k] = 1;
GENTE.auroraN = { ...GENTE.mestra, nome: 'Aurora', cabelo: '#3b2430', cabelo2: '#25141d', sobr: '#25141d', brilho: '#5f3d4c' };

/* ---------- Os móveis da escola velha ---------- */
const hera3 = (m, l) => { for (const [x, y, z, r] of l) m.esf(x, y, z, [r, r * 0.8, r * 0.5], ['#3f7a3a', '#6fae4c'], { s: [8, 6] }); }, risco3 = (m, x0, y0, x1, y1, z, c = '#f4f7ee', w = 0.035) => m.rolo([x0, y0, z], [x1, y1, z], w, c, L1);
Object.assign(PECAS, {
  'velha.mesa': (m, v) => { const c = ['#7f5535', '#a4714a'], e = '#5a3a26'; m.cx(0, 0.78, 0, 1.5, 0.1, 0.78, c).cx(0, 0.62, -0.05, 1.34, 0.24, 0.6, '#7f5535'); for (const x of [-0.62, 0.62]) for (const z of [-0.28, 0.28]) m.cx(x, 0.36, z, 0.1, 0.72, 0.1, e); for (const x of [-0.62, 0.62]) m.cx(x, 0.18, 0, 0.08, 0.08, 0.6, e); if (v) m.cx(-0.25, 0.87, 0.08, 0.5, 0.09, 0.38, '#7c3b46', { r: [0, 0.35, 0] }).cx(-0.25, 0.875, 0.1, 0.46, 0.05, 0.37, '#f0dcb0', { r: [0, 0.35, 0] }).cil(0.45, 0.9, -0.15, 0.08, 0.14, '#33406b', { s: 8 }); else m.cx(0.28, 0.835, 0.05, 0.42, 0.015, 0.34, '#f0e6cc', { r: [0, -0.3, 0], fino: 1 }).cil(-0.4, 0.86, -0.1, 0.025, 0.36, '#ffc022', { s: 5, r: [Math.PI / 2, 0, 0.7] }); },
  'velha.banco': m => { m.cx(0, 0.42, 0, 1.15, 0.1, 0.6, ['#7f5535', '#a4714a']); for (const x of [-0.45, 0.45]) m.cx(x, 0.2, 0, 0.12, 0.4, 0.46, '#5a3a26'); m.cx(0, 0.56, 0, 0.62, 0.18, 0.46, '#33203f').cx(0, 0.56, 0.02, 0.57, 0.11, 0.46, '#e0c8a0').cx(0, 0.66, 0, 0.64, 0.03, 0.48, '#4a2f5c'); for (const r of [0.6, -0.6]) { for (let i = -3; i <= 3; i++) m.junta(FORMAS.toro(0.3, 4, 8), [i * 0.11 * Math.cos(r), 0.7, i * 0.11 * Math.sin(r)], 0.065, '#b8b2c4', { r: [i % 2 ? Math.PI / 2 : 0.4, 0, r] }); } m.esf(0, 0.73, 0, 0.09, '#ffc022'); },
  'velha.quadro': m => { for (const x of [-1.5, 1.5]) m.cx(x, 0.55, 0, 0.18, 1.1, 0.24, '#5a3a26').cx(x, 0.06, 0.12, 0.22, 0.12, 0.7, '#5a3a26'); m.cx(0, 2.05, 0, 3.9, 2.35, 0.2, ['#7f5535', '#a4714a']).cx(0, 2.1, 0.08, 3.5, 1.95, 0.1, ['#264a3d', '#2f5a4a'], { fino: 1 }).cx(0, 0.92, 0.2, 2.1, 0.09, 0.26, '#7f5535').cx(-0.5, 1.0, 0.22, 0.3, 0.06, 0.07, '#ffffff', { fino: 1 }).cx(0.35, 1.02, 0.22, 0.3, 0.1, 0.13, '#c98a4a'); const y = 2.42, z = 0.145, a = 0.24; const X = x => { risco3(m, x - a * 0.7, y - a, x + a * 0.7, y + a, z); risco3(m, x + a * 0.7, y - a, x - a * 0.7, y + a, z); }, V = x => { risco3(m, x - a * 0.7, y + a, x, y - a, z); risco3(m, x + a * 0.7, y + a, x, y - a, z); }; X(-1.25); risco3(m, -0.9, y, -0.6, y, z); risco3(m, -0.75, y - 0.15, -0.75, y + 0.15, z); V(-0.25); risco3(m, 0.12, y + 0.07, 0.42, y + 0.07, z); risco3(m, 0.12, y - 0.09, 0.42, y - 0.09, z); X(0.8); V(1.22); risco3(m, -1.3, 1.78, 0.4, 1.78, z, '#9fc4ae', 0.025); risco3(m, -1.3, 1.52, -0.2, 1.52, z, '#9fc4ae', 0.025); },
  'velha.estante': (m, v) => { m.cx(0, 1.65, -0.06, 1.9, 3.3, 0.5, ['#5a3a26', '#7f5535']).cx(0, 1.62, 0.13, 1.62, 3.0, 0.2, '#2c1a10', { fino: 1 }).cx(0, 3.36, 0, 2.1, 0.2, 0.68, '#a4714a'); const cs = ['#d0304a', '#2f7fe0', '#3fa84f', '#ffc022', '#8a5cd0', '#e0862a']; for (let p = 0; p < 3; p++) { const y = 0.28 + p * 1.0; m.cx(0, y - 0.05, 0.14, 1.66, 0.1, 0.4, '#a4714a'); let x = -0.76; for (let k = 0; k < 9 - p * 2; k++) { const w = 0.13 + (k * 7 + p + v) % 4 * 0.022, h = 0.56 + (k * 5 + p * 3) % 5 * 0.045, tomba = k === 5 ? 0.22 : 0; m.cx(x + w / 2 + tomba * 0.4, y + h / 2, 0.16, w - 0.015, h, 0.3, cs[(k + p * 2 + v) % 6], { r: [0, 0, -tomba] }); x += w + 0.008; } } hera3(m, [[0.9, 2.5, 0.22, 0.2], [0.94, 2.1, 0.2, 0.17], [0.9, 2.9, 0.22, 0.17], [-0.93, 3.2, 0.24, 0.17]]); },
});
const DISCO_M = c => m => { m.junta(FORMAS.toro(0.16, 6, 20), [0, 0, 0], 0.4, '#6e614c').cil(0, 0, -0.04, 0.38, 0.06, c ? c[0] : '#4a4032', { r: [Math.PI / 2, 0, 0], s: 18, luz: c ? 0.85 : 0, fino: 1 }); if (c) m.esf(0, 0, 0.0, [0.17, 0.17, 0.07], c[1], L1); }, MURAL = espelho => m => {
  const [a, b, c] = ['#6e614c', '#c4b694', '#97896a']; for (const s of [-1, 1]) m.cx(s * 1.32, 1.25, 0, 0.42, 2.5, 0.62, [a, b]).cx(s * 1.32, 0.14, 0.05, 0.6, 0.28, 0.8, c); for (let i = 0; i < 9; i++) { const q = Math.PI * (i + 0.5) / 9; m.cx(-Math.cos(q) * 1.3, 2.5 + Math.sin(q) * 0.72, 0, 0.5, 0.44, 0.62, i % 2 ? b : c, { r: [0, 0, Math.PI / 2 - q] }); } if (!espelho) m.cx(0, 1.45, -0.1, 2.35, 2.9, 0.3, [c, '#b3a583']).cil(0, 2.7, -0.1, 1.15, 0.28, '#b3a583', { r: [Math.PI / 2, 0, 0], s: 20, rz: 0.55 }); else m.cx(0, 1.4, -0.28, 2.3, 2.8, 0.06, '#1d3550', { fino: 1 }); hera3(m, [[-1.35, 2.4, 0.28, 0.24], [-1.2, 2.85, 0.28, 0.2], [1.3, 2.6, 0.28, 0.22], [1.4, 1.5, 0.28, 0.17]]);
};
/* um bocadinho de memória a flutuar: cada um tem a cor da sua matéria */
function memoria3(q, k, t) {
  const F = FX.F, [c, l] = COR_MEM[k], x = q.x * U, z = q.y * U, y = H(q.x, q.y), b = Math.sin(t * 2.4 + k) * 0.12; F.sombra(x, y, z, 0.36, 0.25); F.usa('memP' + k, m => m.junta(GM, [0, 0, 0], [0.27, 0.44, 0.17], [c, l], { luz: 0.65 }).junta(GM, [0.05, 0.07, 0.09], [0.12, 0.2, 0.09], '#ffffff', L1), x, y + 1.0 + b, z, t * 1.1 + k, 1, { rz: Math.sin(t * 1.4 + k) * 0.25 }); F.veu(x, y + 1.0 + b, z, 0.72 + Math.sin(t * 3 + k) * 0.05, c, 0.24); F.veu(x, y + 1.0 + b, z, 1.05, c, 0.1); FX.mantas.disco(FX.H, q.x, q.y, 26, { cor: c, cor2: l, op: 0.3, y: 0.04 }); for (let i = 0; i < 3; i++) { const a = t * 1.7 + i * 2.1; F.gota(x + Math.cos(a) * 0.55, y + 1.0 + Math.sin(t * 2.6 + i * 2) * 0.4, z + Math.sin(a) * 0.55, 0.045, l); }
  if (dist(q, M.luis) < 150) rotulo('Memory', q.x, q.y, 1.75, 17, '#ffffff'); else marcas4.push(['novo', q.x, q.y, 1.9]);
}
const NOESPELHO = {}; function mural3(V, t) {
  const o = M.muralT, F = FX.F, x = o.x * U, z = (o.y - 14) * U, y = H(o.x, o.y), n = memoriasN(), aceso = passo18() > 1; F.usa('mural' + (aceso ? 1 : 0), MURAL(aceso), x, y, z, 0, 1, { tinta: 0.035, fura: 1 });
  if (aceso) { if (passo18() < 3) pessoa3(V, NOESPELHO, 'malakarN', { x: o.x, y: o.y - 17, rumo: Math.sin(t * 0.7) * 0.2, e: 0.98, anda: 0, humor: 'calmo', acena: Math.sin(t * 0.5) > 0.86, sombra: 0 }); F.usa('vidroM', m => m.cx(0, 1.35, 0, 2.25, 2.7, 0.03, '#ffffff', L1).cil(0, 2.62, 0, 1.12, 0.03, '#ffffff', { ...L1, r: [Math.PI / 2, 0, 0], s: 20, rz: 0.5 }), x, y, z + 0.1, 0, 1, { mat: vidro('#8fd4ee', 0.34), tinta: 0, ordem: 4 }); for (let k = 0; k < 3; k++) { const f = (t * 0.16 + k * 0.33) % 1, X = x - 1.0 + f * 1.9; F.sopa.risca(X - 0.25, y + 0.25, z + 0.14, X + 0.25, y + 2.5, z + 0.14, 0.12, '#ffffff', 0.34 * Math.sin(f * Math.PI)); } F.veu(x, y + 1.4, z + 0.3, 1.5, '#a0e2ff', 0.13 + Math.sin(t * 3) * 0.03, 1.9); }
  else for (let k = 0; k < 4; k++) { const on = k < n; F.usa('discoM' + (on ? k : 'x'), DISCO_M(on ? COR_MEM[k] : null), x + (k % 2 ? 0.55 : -0.55), y + (k > 1 ? 0.95 : 1.95), z + 0.12, 0, 1); if (on) F.veu(x + (k % 2 ? 0.55 : -0.55), y + (k > 1 ? 0.95 : 1.95), z + 0.25, 0.5, COR_MEM[k][0], 0.28); }
  if (dist(o, M.luis) < 200) rotulo(aceso ? 'A mirror' : 'The mural', o.x, o.y, 3.7, 17, '#ffffff'); if (n > 3 && passo18() < 3) marcas4.push(['novo', o.x, o.y, 4.15]);
}

/* ---------- A escola velha e a memória ---------- */
T3.velha = { ceu: ['#17121c', '#2e2430', '#6a5038'], hemi: ['#ffecd0', '#5a463a', 1.5], sol: ['#ffe4ac', 2.0, [-0.55, 1, 0.42]], nevoa: ['#3a2e2c', 15, 42], chao: ['#96714d', '#886544', '#a47e58'], trilho: ['#b08c62', '#5a4330'], risco: '#5f4630', rocha: ['#2a2422', '#5a4a3a'], mar: ['#0f0c14', '#1a1620', '#2a2430'], borda: '#ffe2b0', dentro: 1, nuvens: 0 };
T3.memoria = { ceu: ['#08040f', '#1c0d30', '#5a2a70'], hemi: ['#dcc6ff', '#331b54', 1.5], sol: ['#e6d0ff', 1.7, [-0.35, 1, 0.45]], nevoa: ['#1c0d30', 12, 36], chao: ['#33204f', '#2a1843', '#3d2660'], trilho: ['#57358a', '#1a0c33'], rocha: ['#120722', '#2b1846'], mar: ['#08040f', '#170a2b', '#3a1a55'], borda: '#ff9cd0', lajes: 1, dentro: 1, nuvens: 0.15, estrelas: 0.8 };
SITIOS3.velha = {
  chao: { folga: 46, onda: 0, alt: 3, risco: () => (M.sala ? 'laje' : 'tabuas'), forcaR: 0.75, escR: 0.21 }, cores: () => (M.sala ? T3.memoria : T3.velha),
  tinta(P) { if (M.sala) { const A9 = VEL.arena; P.disco('t', A9.x, A9.y, A9.r + 8, 14, (A9.r + 8) * 0.95); return; } for (const o of M.obst) if (o.nome) P.sombra(o.x, o.y, o.r * 1.7, 0.5); for (const [x, y, r] of [[-120, 170, 40], [250, 170, 34], [-20, -110, 30], [130, -20, 26]]) P.sombra(x, y, r * 1.6, 0.35); },
  camara(o) { if (M.mem) { o.dist = ECRA.alto ? 15.5 : 12; o.pitch = 0.84; o.yaw = 0; o.kYaw = 1.5; } },
  quadro(t, dt, V, Fz, ve) {
    const F = FX.F; if (M.sala) { const A9 = VEL.arena; for (const k of [0.82, 0.5]) FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * k, 7, { ry: A9.r * k * 0.95, cor: '#8f6bd6', cor2: '#8f6bd6', op: 0.8, y: 0.04 }); FX.mantas.disco(FX.H, A9.x, A9.y, 60, { ry: 56, cor: ROSA, cor2: '#8f6bd6', op: 0.16 + 0.05 * Math.sin(t * 2), y: 0.05 }); }
    else { VEL.pedacos.forEach((q, k) => { if (!temMemoria(k)) memoria3(q, k, t); }); mural3(V, t); /* a luz entra por duas janelas que já não existem */ for (const [x, y] of [[-150, -40], [150, 40]]) { const X = x * U, Z = y * U, Y = H(x, y); F.sopa.quad([X - 3.2, Y + 6.5, Z - 3.4], [X - 1.9, Y + 6.5, Z - 3.4], [X + 1.5, Y + 0.05, Z + 0.4], [X - 0.6, Y + 0.05, Z + 0.4], '#ffe9b8', 0.02, 0.13); FX.mantas.disco(FX.H, x + 16, y + 14, 46, { ry: 30, cor: '#ffe9b8', cor2: '#fff6dc', op: 0.16, y: 0.045 }); } }
    for (const o of M.pessoas) if (ve(o)) pessoaL(V, o, t, M.luis); azr3(V, t, dt);
  },
  /* à volta dele, a escuridão vai-se fechando */
  antes() { if (!M.mem) return; const Q = M.mem, f = lim(Q.fase * 0.25 + Q.t / 60, 0, 0.6), L = M.luis, p = noEcra(L.x * U, H(L.x, L.y) + 0.9, L.y * U), r0 = 90 * U * p.k, r1 = 440 * U * p.k, lz = g.createRadialGradient(p.x, p.y, r0, p.x, p.y, r1); lz.addColorStop(0, 'rgba(18,7,34,0)'); lz.addColorStop(1, `rgba(18,7,34,${0.35 + f})`); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.fillStyle = lz; g.fillRect(0, 0, W, ECRA.H); },
};

/* ---------- As cinco portas ---------- */
T3.portas = { ceu: ['#0c0812', '#241b30', '#54465e'], hemi: ['#ece4fa', '#433850', 1.45], sol: ['#ffeacc', 1.8, [0.4, 1, 0.5]], nevoa: ['#251d32', 14, 42], chao: ['#5f5768', '#554e5e', '#6b6276'], trilho: ['#83788f', '#3a3346'], rocha: ['#1c1722', '#443b4e'], mar: ['#0c0812', '#17101f', '#2c2436'], borda: '#e2d4ff', lajes: 1, dentro: 1, nuvens: 0 };
const escurece = (c, f, d = '#1c1320') => '#' + new T.Color(c).lerp(new T.Color(d), f).getHexString();
SITIOS3.portas = {
  chao: { folga: 50, onda: 0, alt: 3, risco: () => 'laje' }, cores: () => { const [lz, lz2] = M.sala > 4 ? ['#ff9cc8', '#7a4f9c'] : COR_G[GUARDA19[M.sala]]; return { ...T3.portas, extra: [escurece(lz2, 0.3), escurece(lz2, 0.62)], borda: lz }; },
  tinta(P) { const A9 = POR.arena; if (M.porta) P.traco('e', q => { q.moveTo(0, M.entrada.y); q.lineTo(0, M.porta.y + 20); }, 78, 12); P.disco('t', A9.x, A9.y, A9.r + 8, 14, (A9.r + 8) * 0.95); if (M.porta) { P.disco('e', A9.x, A9.y, A9.r * 0.42, 8, A9.r * 0.4); } },
  poe() { if (M.porta) paredes('r', MURO_S('r')); },
  camara(o) { if (M.peleja) { o.dist = ECRA.alto ? 13 : 11; o.pitch = 0.86; } },
  quadro(t, dt, V, Fz, ve) {
    const F = FX.F, L = M.luis, A9 = POR.arena; if (M.porta) {
      const o = M.porta, k = M.sala, h = materia19(k), [lz, lz2] = COR_G[GUARDA19[k]], x = o.x * U, z = o.y * U, y = H(o.x, o.y); portaPedra(o, 3, M.aberta ? (M.portaT || 0) * 1.4 : 0, t, 'r'); F.usa('medal' + k, m => m.junta(FORMAS.toro(0.2, 7, 22), [0, 0, 0], 0.62, lz2).cil(0, 0, -0.04, 0.56, 0.12, '#3a3048', { r: [Math.PI / 2, 0, 0], s: 20 }), x, y + 4.35, z + 0.3, 0, 1, { tinta: 0.03 }); F.veu(x, y + 4.35, z + 0.4, 1.0 + Math.sin(t * 3 + k) * 0.06, lz, 0.22); const estrela = k > 3 && !J.fraca; C3.cromo3('simbP.' + (estrela ? 'x' : h), 46, 46, 23, estrela ? () => F2('estrela') : SIMB_M[h], x, y + 4.35, z + 0.62, 1.0);
      if (M.aberta) rotulo('Come in!', o.x, o.y + 10, 1.5, 21, '#8fe05a', 1 + 0.05 * Math.sin(t * 6)); for (const kk of [0.82]) FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * kk, 6, { ry: A9.r * kk * 0.95, cor: lz, cor2: lz2, op: 0.7, y: 0.04 });
    } else { for (const kk of [0.82, 0.5]) FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * kk, 6, { ry: A9.r * kk * 0.95, cor: '#8f6bd6', cor2: '#8f6bd6', op: 0.75, y: 0.04 }); if (passo19() < 6) FX.mantas.disco(FX.H, 0, -90, 92, { ry: 76, cor: ROSA, cor2: '#8f6bd6', op: 0.2 + 0.09 * Math.sin(t * 4), y: 0.05 }); }
    for (const o of M.pessoas) if (ve(o)) { if (o.guarda19) guarda3(V, o, t, L, dt); else if (o.preso19) preso3(V, o, t, L); else pessoaL(V, o, t, L); } azr3(V, t, dt);
  },
};
const F2 = () => { F(ESTRELA5.replace(/-?\d+(\.\d+)?/g, v => (v * 0.36).toFixed(1)), '#ffc92e'); };
/* O guardião espera de pé, diante da porta. De longe, parece que dorme */
function guarda3(V, o, t, L, dt) { const k = (+String(o.q).slice(1) || 0) % 5, v = V.de(o, 'guarda.' + k, () => pede('b.guardiaoP.' + k, () => criaBicho('guardiaoP', { k }))); if (!v) return; const per = dist(o, L) < 240; V.poe(v, o.x, o.y, Math.atan2(L.x - o.x, L.y - o.y) * (per ? 0.5 : 0), 1.0, 0, 3); animaBicho(v.b, dt, { dorme: !per, fala: quemFala() === o.q && aFalar(), anda: 0 }); FX.F.sombra(o.x * U, H(o.x, o.y), o.y * U, 0.95, 0.32); if (!conversa) { rotulo(`Guardian of ${NOME_G[M.sala]()}`, o.x, o.y, 3.05, 17, '#ffffff'); if (!M.chefe) marcas4.push(['novo', o.x, o.y, 3.55]); } }
/* O Darian de joelhos, com as correntes de Caos à volta */
export function correntes3(x, y, t, e = 1) { const S = FX.F.sopa, X = x * U, Z = y * U, Y = H(x, y); for (let k = 0; k < 5; k++) { const a = t * 1.3 + k * TAU / 5, r = (1.05 + Math.sin(t * 3 + k) * 0.14) * e, incl = Math.PI / 2 + Math.sin(t + k * 1.7) * 0.5, c = k % 2 ? ROSA : '#8f6bd6'; S.arco(X, Y + (0.45 + k * 0.22) * e, Z, r - 0.09, r + 0.02, a, 0, 1.7, incl, c, 0.9, 0.35, 10); FX.F.gota(X + Math.cos(a + 1.7) * r, Y + (0.45 + k * 0.22) * e, Z + Math.sin(a + 1.7) * r, 0.075, c); } FX.F.veu(X, Y + 0.8 * e, Z, 1.25 * e, ROSA, 0.13 + Math.sin(t * 5) * 0.03); if (Math.random() < 0.25) grao3(X + (Math.random() - 0.5) * 1.4, Y + 0.2, Z + (Math.random() - 0.5) * 1.4, 1.5, 0.6, 0.06, ROSA); }
function preso3(V, o, t, L) { pessoa3(V, o, 'darian', { caos: 1, armado: 1, para: L, humor: 'medo', senta: 1, anda: 0, voz: 'darianC', kr: 3 }); correntes3(o.x, o.y, t); if (!conversa) { rotulo('Darian', o.x, o.y, 1.9, 18, '#ffd3e4'); if (!M.chefe) marcas4.push(['novo', o.x, o.y, 2.45]); } }

/* ---------- A Fenda Sem Fim ---------- */
T3.semfim = { ceu: ['#0a0418', '#2f1452', '#a83f94'], hemi: ['#e6d0ff', '#33195a', 1.55], sol: ['#ffd8f0', 1.9, [-0.4, 1, 0.5]], nevoa: ['#331650', 18, 54], chao: ['#432862', '#392055', '#4f3172'], trilho: ['#5d3a8c', '#1e1440'], rocha: ['#1a0c33', '#3f2366'], mar: ['#14062a', '#3a1255', '#b04a9c'], borda: '#ff9cd0', lajes: 1, estrelas: 1, nuvens: 0.25 };
SITIOS3.semfim = {
  chao: { folga: 56, onda: 0, alt: 6, risco: () => 'laje' }, tinta(P) { const A9 = SF.arena; P.disco('t', A9.x, A9.y, A9.r + 8, 14, (A9.r + 8) * 0.95); P.traco('t', q => { q.moveTo(M.entrada.x, M.entrada.y); q.lineTo(0, A9.y + A9.r); }, 60, 12); },
  camara(o) { if (M.peleja) { o.dist = ECRA.alto ? 13.4 : 11; o.pitch = 0.86; } },
  quadro(t, dt, V, Fz, ve) {
    const F = FX.F, A9 = SF.arena, y9 = A9.y - A9.r - 40; for (const k of [0.82, 0.5]) FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * k, 7, { ry: A9.r * k * 0.95, cor: '#a06ce0', cor2: '#7a4fb8', op: 0.8, y: 0.04 }); for (let k = 0; k < 7; k++) { const a = t * 0.12 + k / 7 * TAU, x = A9.x + Math.cos(a) * A9.r * 0.66, y = A9.y + Math.sin(a) * A9.r * 0.63, c = COR_R[k][0]; FX.mantas.disco(FX.H, x, y, 11, { cor: c, cor2: '#ffffff', op: 0.85, y: 0.05 }); F.veu(x * U, H(x, y) + 0.12, y * U, 0.42, c, 0.3, 0.3); }
    C3.rasgao3(SF.arena, 0, y9, 2.9, 1.85, t); F.veu(0, H(0, y9) + 2.6, y9 * U, 2.7, '#ff5fa2', 0.14 + 0.03 * Math.sin(t * 2), 3.1); for (let i = 0; i < 5; i++) { const f = (t * 0.25 + i / 5) % 1, a = i * 2.3 + t * 0.4; F.usa('pedraSF', m => m.junta(PD, [0, 0, 0], [0.3, 0.24, 0.27], ['#2b1846', '#7a4fb8']), Math.cos(a) * 2.6, H(0, y9) + 0.6 + f * 4.6, y9 * U + Math.sin(a) * 0.7, a, 0.5 + 0.5 * Math.sin(f * Math.PI)); } void viraCam;
    for (const o of M.pessoas || []) if (ve(o)) pessoaL(V, o, t, M.luis); azr3(V, t, dt);
  },
};
void G; void MUNDO; void olhos; void TINTA; void lim;
export { MURAL };
