/* =====================================================================
   OLHO: a câmara que não bate nas casas. Uma grelha guarda a altura do que
   está parado (casas, árvores, muralha, pedras) e, a cada quadro, vê-se até
   onde é que o caminho do herói para a câmara está livre. Se houver uma casa
   no meio, a câmara chega-se à frente ou espreita por cima do telhado.
   ===================================================================== */
import { G, lim, lerp, chega } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { MUNDO } from './mundo3.js';

const CEL = 0.5, Q = { M: null, t: 0, n: 0, x0: 0, z0: 0, nx: 0, nz: 0, a: null, c: 0 };
export const EXTRA_OLHO = [];      // casas e outras malhas que não estão nos lotes: [malha, escala]
function poeCaixa9(bb, x, y, z, ry, e) {
  const ex = typeof e === 'number' ? e : e[0], ey = typeof e === 'number' ? e : e[1], ez = typeof e === 'number' ? e : e[2], alto = y + bb.max.y * ey, base = FX.H(x / U, z / U); if (alto - base < 1.35) return; const x0 = bb.min.x * ex, x1 = bb.max.x * ex, z0 = bb.min.z * ez, z1 = bb.max.z * ez, r = Math.hypot(Math.max(-x0, x1), Math.max(-z0, z1)), c = Math.cos(ry), s = Math.sin(ry); if (r > 14) return;
  for (let i = Math.max(0, Math.floor((x - r - Q.x0) / CEL)); i <= Math.min(Q.nx - 1, Math.ceil((x + r - Q.x0) / CEL)); i++) for (let j = Math.max(0, Math.floor((z - r - Q.z0) / CEL)); j <= Math.min(Q.nz - 1, Math.ceil((z + r - Q.z0) / CEL)); j++) { const dx = Q.x0 + i * CEL - x, dz = Q.z0 + j * CEL - z, u = dx * c - dz * s, v = dx * s + dz * c; if (u < x0 || u > x1 || v < z0 || v > z1) continue; const k = i + j * Q.nx; if (Q.a[k] < alto) Q.a[k] = alto; }
}
const caixa = g => { if (!g.boundingBox) g.computeBoundingBox(); return g.boundingBox; };
function fazGrelha() {
  const hx = (M.A + 330) * U, hz = (M.B + 330) * U; Q.x0 = -hx; Q.z0 = -hz; Q.nx = Math.ceil(hx * 2 / CEL) + 1; Q.nz = Math.ceil(hz * 2 / CEL) + 1; const n = Q.nx * Q.nz; if (!Q.a || Q.a.length < n) Q.a = new Float32Array(n); Q.a.fill(-99);
  for (const l of MUNDO.lotes.t.values()) { const b = caixa(l.g); if (b.max.y < 1) continue; for (const p of l.l) if (!p.some) poeCaixa9(b, p.x, p.y, p.z, p.ry, p.e); }
  for (const o of EXTRA_OLHO) o((g, x, y, z, ry, e) => poeCaixa9(caixa(g), x, y, z, ry, e));
  for (const l of FX.F.t.values()) for (const r of l.l) if (r.visible && r.fura9) poeCaixa9(caixa(r.m.geometry), r.position.x, r.position.y, r.position.z, r.rotation.y, [r.scale.x, r.scale.y, r.scale.z]);
}
const alto = (x, z) => { const i = Math.round((x - Q.x0) / CEL), j = Math.round((z - Q.z0) / CEL); return i < 0 || j < 0 || i >= Q.nx || j >= Q.nz ? -99 : Q.a[i + j * Q.nx]; };
/* até onde vai o caminho livre, do herói para a câmara */
function livre(x, y, z, yaw, pitch, dist) { const sx = Math.sin(yaw) * Math.cos(pitch), sz = Math.cos(yaw) * Math.cos(pitch), sy = Math.sin(pitch); for (let d = 1.1; d < dist + 0.7; d += 0.35) if (y + sy * d < alto(x + sx * d, z + sz * d) + 0.3) return d; return 99; }
const ST = { p: 0, d: 0 }, SOBES = [0, 0.1, 0.22, 0.36, 0.52, 0.7], RODAS = [0, 0.3, -0.3, 0.62, -0.62, 0.95, -0.95, 1.3, -1.3], MELHOR = { c: 0, s: 0, d: 0 };
/* a melhor inclinação e distância para este lado, e quanto custa (quanto menos, melhor) */
function melhor(o, yaw, mini, q) { let mc = 1e9; for (const s of SOBES) { const p = Math.min(1.12, o.pitch + s), f = livre(o.x, o.y + 0.15, o.z, yaw, p, o.dist), d = Math.min(o.dist, f - 0.55), c = s * 5.4 + (o.dist - d) * 0.95 + (d < mini ? 6 + (mini - d) * 3 : 0) + Math.abs(s - ST.p) * 0.8; if (c < mc) { mc = c; q.s = s; q.d = Math.max(d, mini * 0.72); } if (p >= 1.12) break; } return q.c = mc; }
/* o = o que a câmara queria; muda-lhe a inclinação e a distância. mini = o mais perto que gosta de chegar. Devolve para que lado convém rodar (0 = está bem) */
export function desviaOlho(o, yaw, dt, mini = 5, roda = 1) {
  if (!MUNDO.lotes || !M) return 0; Q.t -= dt || 0; if (Q.M !== M || Q.t <= 0 || !Q.a) { const novo = Q.M !== M; Q.M = M; Q.t = novo ? 0.5 : 3; fazGrelha(); if (novo) ST.p = ST.d = 0; }
  let m = 0, mc = 1e9; if (roda) for (const a of RODAS) { const c = melhor(o, yaw + a, mini, MELHOR) + Math.abs(a) * 2.3; if (c < mc - 0.4) { mc = c; m = a; } if (!a && c < 1.2) break; } if (!dt && m) yaw += m; melhor(o, yaw, mini, MELHOR);
  const k = dt ? chega(dt, 5) : 1; ST.p = lerp(ST.p, MELHOR.s, k); const e = MELHOR.d - o.dist; ST.d = lerp(ST.d, e, dt ? chega(dt, e < ST.d ? 9 : 2.2) : 1); o.pitch += ST.p; o.dist += ST.d; if (ST.d < -1.5 && o.sobe) o.sobe *= lim(1 + (ST.d + 1.5) * 0.16, 0.45, 1); o.perto = 1; return m;
}
void G;
