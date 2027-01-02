/* =====================================================================
   O DIA E A NOITE, na aldeia e na Academia (veio da versão 15 do 2D).
   Um dia dura sete minutos de jogo e a noite leva dois. Ao fim da tarde o
   céu fica cor de laranja; à noite há lua, estrelas, candeeiros acesos,
   janelas com luz e pirilampos, e ouvem-se os grilos. No primeiro dia,
   enquanto se aprende a jogar, é sempre dia. Só muda o que se vê e ouve.
   ===================================================================== */
import { T, TAU, lim, lerp, suave } from './base.js';
import { G } from './base.js';
import { AR } from './ceu.js';
import { LUZES } from './formas.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { MUNDO } from './mundo3.js';
import { PALCO } from './palco3.js';
import { brilho } from './cinema3.js';
import { CENA } from './cena3.js';

const CICLO = 420; export const DIA = { n: 0, vez: -1, f: -1, forca: null, voo: 0 }; let ultimaM = null;
/* 0 = dia, 1 = noite. As contas são as do 2D */
export function noiteDe(s) { const f = (s % CICLO) / CICLO; return f < 0.6 ? 0 : f < 0.7 ? (f - 0.6) / 0.1 : f < 0.92 ? 1 : 1 - (f - 0.92) / 0.08; }
const haDia = () => !!(M && !DOIS && estado === 'voo' && DIA.voo) || !!(M && !DOIS && estado === 'jogo' && (M.i < 0 || M.academia) && !M.lugar && !M.mem && !M.cela);
const agora9 = () => (DIA.forca !== null ? DIA.forca : !haDia() || !J.feitos.treino || primeiroDia() ? 0 : noiteDe(J.tempo));

const TARDE = { ceu: ['#3a4ca8', '#ee8a5e', '#ffd08a'], hemi: ['#ffdcc2', '#946f7e', 1.3], sol: ['#ff9e54', 2.6, [-0.92, 0.38, 0.22]], nevoa: ['#f0b690', 60, 380], mar: ['#2f63b4', '#e58e6c', '#ffeccc'], raso: '#ffb890', borda: '#ffdcae', nv: '#ffcfa6', ns: '#b8667e', est: 0.12, luaF: 0.5, solf: 1 };
const NOITE = { ceu: ['#0b1240', '#26408f', '#5f7fd0'], hemi: ['#aebfff', '#4c4478', 1.32], sol: ['#b8cbff', 1.35, [0.5, 0.62, -0.6]], nevoa: ['#3f569e', 44, 270], mar: ['#0f2e6a', '#1f5298', '#e4edff'], raso: '#46a6ca', borda: '#bccfff', nv: '#6a83c8', ns: '#2a3c80', est: 1, luaF: 1, solf: 0 };
const A9 = new T.Color(), B9 = new T.Color(), V1 = new T.Vector3(), V2 = new T.Vector3();
function poe9(n) {
  const C = MUNDO.C, op = MUNDO.arOp || {}; if (!C || !C.ceu) return; const k = n < 0.5 ? n * 2 : n * 2 - 1, X = n < 0.5 ? null : TARDE, Y = n < 0.5 ? TARDE : NOITE, cor = (alvo, dia, q, i) => { const a = X ? (i === undefined ? X[q] : X[q][i]) : dia, b = i === undefined ? Y[q] : Y[q][i]; alvo.copy(A9.set(a).lerp(B9.set(b), k)); }, num = (dia, q, i) => lerp(X ? (i === undefined ? X[q] : X[q][i]) : dia, i === undefined ? Y[q] : Y[q][i], k);
  const u = AR.uCeu, m = AR.uMar, ceu = op.ceu || C.ceu, h = op.hemi || C.hemi, s = op.sol || C.sol, nv = op.nevoa || C.nevoa, mar = op.mar || C.mar;
  cor(u.a.value, ceu[0], 'ceu', 0); cor(u.b.value, ceu[1], 'ceu', 1); cor(u.c.value, ceu[2], 'ceu', 2); cor(u.nv.value, op.nuvem || C.nuvem || '#ffffff', 'nv'); cor(u.ns.value, C.nuvemS || ceu[1], 'ns'); u.est.value = num(0, 'est'); u.luf.value = num(C.luaF === undefined ? 0.9 : C.luaF, 'luaF'); u.solf.value = num(1, 'solf'); cor(u.cs.value, s[0], 'sol', 0);
  cor(m.a.value, mar[0], 'mar', 0); cor(m.b.value, mar[1], 'mar', 1); cor(m.c.value, mar[2], 'mar', 2); cor(m.raso.value, C.raso || mar[1], 'raso'); m.topo.value.copy(u.b.value); m.h.value.copy(u.c.value).lerp(u.b.value, 0.42);
  cor(AR.hemi.color, h[0], 'hemi', 0); cor(AR.hemi.groundColor, h[1], 'hemi', 1); AR.hemi.intensity = num(h[2], 'hemi', 2); cor(AR.sol.color, s[0], 'sol', 0); AR.sol.intensity = num(s[1], 'sol', 1);
  V1.set(...(X ? X.sol[2] : s[2])).normalize(); V2.set(...Y.sol[2]).normalize(); AR.dir.copy(V1.lerp(V2, suave(k))); AR.dir.y = Math.max(AR.dir.y, 0.34); AR.dir.normalize(); u.sol.value.copy(AR.dir); cor(G.cena.fog.color, nv[0], 'nevoa', 0); G.cena.fog.near = num(nv[1], 'nevoa', 1); G.cena.fog.far = num(nv[2], 'nevoa', 2); cor(LUZES.uBorda.value, C.borda, 'borda');
}
/* a cada quadro, antes de desenhar o mundo */
export function passaDia(dt) {
  if (PALCO.id) return; const alvo = agora9(); if (ultimaM !== M) { ultimaM = M; DIA.n = alvo; } else DIA.n += lim(alvo - DIA.n, -(dt || 0) * 0.4, (dt || 0) * 0.4); if (!haDia()) { DIA.f = -1; return; } if (AR.vez === DIA.vez && Math.abs(DIA.n - DIA.f) < 0.003) return; if (DIA.n < 0.003 && DIA.f < 0.003 && AR.vez === DIA.vez) return; poe9(DIA.n); DIA.f = DIA.n; DIA.vez = AR.vez;
}

/* ---------- Candeeiros, janelas e pirilampos ---------- */
const L1 = { luz: 1, fino: 1 }, POSTE = [[-66, 96], [66, 96], [-72, 268], [72, 268], [-92, -66], [96, -66], [-236, 40], [236, 6]], POSTE_A = [[-120, 250], [120, 250], [-210, 110], [210, 110]];
const candeia = aceso => m => { m.cil(0, 0.06, 0, 0.15, 0.12, '#6b6059', { s: 8 }).rolo([0, 0.08, 0], [0, 1.28, 0], 0.052, '#5a3d33').cil(0, 1.3, 0, 0.13, 0.05, '#7a4a35', { s: 8 }); m.cil(0, 1.48, 0, 0.105, 0.3, aceso ? '#ffdf8a' : '#cfe0dc', { s: 6, k: 1.2, ...(aceso ? L1 : {}) }); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.78; m.rolo([Math.cos(a) * 0.12, 1.32, Math.sin(a) * 0.12], [Math.cos(a) * 0.15, 1.64, Math.sin(a) * 0.15], 0.016, '#5a3d33'); } m.cone(0, 1.74, 0, 0.23, 0.2, '#7a4a35', { s: 8 }).esf(0, 1.87, 0, 0.035, '#5a3d33'); };
const VAGA = Array.from({ length: 16 }, (_, i) => ({ a: i * 2.4, b: i * 1.7 + 0.6, r: 2.2 + (i * 0.77) % 5.4, h: 0.5 + (i * 0.37) % 1.5 }));
export function pintaDia(t, ve) {
  if (!haDia() || CENA.on === undefined) return; const n = DIA.n, F = FX.F, H = FX.H, aceso = n > 0.32, post = M.academia ? POSTE_A : POSTE;
  for (const [x, y] of post) { if (!ve({ x, y }, 3) || (M.obst || []).some(o => Math.hypot(o.x - x, o.y - y) < o.r + 8)) continue; const X = x * U, Z = y * U, Y = H(x, y); { const c = G.camara.position, hx = M.luis.x * U - c.x, hz = M.luis.y * U - c.z, l2 = hx * hx + hz * hz || 1, k = ((X - c.x) * hx + (Z - c.z) * hz) / l2; if (k > 0.02 && k < 0.94 && Math.hypot(X - c.x - hx * k, Z - c.z - hz * k) < 0.5) continue; /* à frente do herói não se vê o candeeiro */ } F.sombra(X, Y, Z, 0.24, 0.3); F.usa(aceso ? 'candeiaA' : 'candeia', candeia(aceso), X, Y, Z, x, 1.12, { tinta: 0.03 }); if (aceso) { const k = lim((n - 0.32) * 2.4, 0, 1) * (1 + Math.sin(t * 7 + x) * 0.04); brilho(X, Y + 1.68, Z, 1.25 * k, '#ffcb70', 0.8 * k); F.veu(X, Y + 0.05, Z, 2.3 * k, '#ffc060', 0.13 * k, 0.12); } }
  if (n > 0.3) for (const p of M.predios || []) if (!p.ardido && ve(p, 8)) { const k = lim((n - 0.3) * 2, 0, 1), X = p.x * U, Z = (p.y + 16) * U; brilho(X, H(p.x, p.y) + 0.95, Z, 1.7, '#ffb347', 0.3 * k); F.veu(X, H(p.x, p.y + 30) + 0.05, Z + 0.7, 1.7, '#ffb850', 0.12 * k, 0.12); }
  if (n > 0.55 && !M.raide) { const k = lim((n - 0.55) * 3, 0, 1), L = M.luis; for (const q of VAGA) { const x = L.x * U + Math.cos(q.a + t * 0.11) * q.r + Math.sin(t * 0.7 + q.b) * 0.6, z = L.y * U + Math.sin(q.a + t * 0.11) * q.r + Math.cos(t * 0.6 + q.a) * 0.6, y = H(x / U, z / U) + q.h + Math.sin(t * 1.1 + q.b * 3) * 0.3, p = lim(Math.sin(t * 1.9 + q.b * 5) * 1.4, 0, 1) * k; if (p > 0.05) { F.gota(x, y, z, 0.038, '#f2ffb0'); brilho(x, y, z, 0.42 * p, '#d9ff7a', 0.85 * p); } } }
}
FX.passaDia = passaDia; FX.pintaDia = pintaDia; window.DIA3 = { DIA, noiteDe, poe9 };
