/* =====================================================================
   MANTO: a capa do herói é pano a sério. Uma rede de pontos presa aos
   ombros, com peso, vento e travão do ar: abre-se a correr, enrola-se a
   virar, cai quando ele para e sobe quando ele salta. Cresce com o herói:
   curta e rasgada no aprendiz, comprida e com orla de ouro no campeão.
     passaManto(H, b, dt, op)   um passo e um desenho (H = onde se guarda)
     acabaMantos()              esconde as que não se usaram neste quadro
   ===================================================================== */
import { T, G, lim, lerp } from './base.js';
import { materialCor, materialTinta } from './formas.js';
import { FX } from './efeitos3.js';

const NC = 7, NL = 8, N = NC * NL, _m = new T.Matrix4(), _i = new T.Matrix4(), _v = new T.Vector3(), LISTA = [];
/* por nível da armadura: comprimento, largura em baixo, dentes (rasgada), orla */
const FEITIO = [{ comp: 0.44, fundo: 0.52, dentes: 0.5 }, { comp: 0.56, fundo: 0.62, dentes: 0.38 }, { comp: 0.66, fundo: 0.75, orla: '#e6ecf6' }, { comp: 0.73, fundo: 0.88, orla: '#ffd23c' }];
class Manto {
  constructor(chave, cor, cor2, nivel, rei) {
    const F = FEITIO[lim(nivel, 0, 3)]; this.chave = chave; this.F = F; this.p = new Float32Array(N * 3); this.a = new Float32Array(N * 3); this.n = new Float32Array(N * 3); this.fix = new Float32Array(NC * 3); this.novo = 1; this.t = Math.random() * 9;
    // linhas do desenho: a última faixa repete-se para a orla ter a sua cor, sem se misturar
    this.lin = []; for (let r = 0; r < NL; r++) { if (r === NL - 1) this.lin.push([r - 1, 1]); this.lin.push([r, r === NL - 1 ? 1 : 0]); } const R = this.lin.length, nv = R * NC * 2, g = this.g = new T.BufferGeometry(), at = (n, k) => { const a = new T.BufferAttribute(new Float32Array(nv * k), k); a.setUsage(T.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.pos = at('position', 3); this.nor = at('normal', 3); this.sua = at('sua', 3); const co = at('color', 3), lz = at('luz', 1); void lz; const c1 = new T.Color(cor), c2 = new T.Color(cor2), co3 = new T.Color(F.orla || cor2), x = new T.Color(), dentro = c2.clone().multiplyScalar(0.62); if (rei) co3.set('#ffffff');
    for (let l = 0; l < 2; l++) this.lin.forEach(([r, o], j) => { for (let c = 0; c < NC; c++) { const i = (l * R + j) * NC + c; if (o && F.orla) x.copy(co3); else if (l) x.copy(dentro); else x.copy(c1).lerp(c2, lim((r / (NL - 1) - 0.35) / 0.65, 0, 1)); co.setXYZ(i, x.r, x.g, x.b); } });
    const id = [], V = (l, j, c) => (l * R + j) * NC + c; for (let j = 0; j < R - 1; j++) { if (this.lin[j][0] === this.lin[j + 1][0]) continue; for (let c = 0; c < NC - 1; c++) { id.push(V(0, j, c), V(0, j + 1, c), V(0, j, c + 1), V(0, j, c + 1), V(0, j + 1, c), V(0, j + 1, c + 1)); id.push(V(1, j, c), V(1, j, c + 1), V(1, j + 1, c), V(1, j, c + 1), V(1, j + 1, c + 1), V(1, j + 1, c)); } for (const [c, s] of [[0, 1], [NC - 1, 0]]) { const a = V(0, j, c), b = V(0, j + 1, c), d = V(1, j, c), e = V(1, j + 1, c); if (s) id.push(a, d, b, b, d, e); else id.push(a, b, d, b, e, d); } }
    for (let c = 0; c < NC - 1; c++) { const a = V(0, R - 1, c), b = V(0, R - 1, c + 1), d = V(1, R - 1, c), e = V(1, R - 1, c + 1); id.push(a, d, b, b, d, e); const f = V(0, 0, c), h = V(0, 0, c + 1), i = V(1, 0, c), k = V(1, 0, c + 1); id.push(f, h, i, h, k, i); } g.setIndex(id);
    this.R = R; this.mat = materialCor(); this.m = new T.Mesh(g, this.mat); this.m.castShadow = true; this.m.receiveShadow = false; this.m.frustumCulled = false; this.m.renderOrder = 2; this.c = new T.Mesh(g, materialTinta(0.02)); this.c.frustumCulled = false; this.c.renderOrder = 2; this.o = new T.Group(); this.o.add(this.m, this.c); G.cena.add(this.o); LISTA.push(this);
  }
  /* onde os ombros seguram a capa, agora */
  prende(b, w) { const O = b.ossos.tronco; b.updateMatrixWorld(true); _m.copy(O.matrixWorld); for (let c = 0; c < NC; c++) { const u = c / (NC - 1) * 2 - 1, an = u * 1.22; _v.set(Math.sin(an) * 0.192 * w, 0.325 - 0.012 * u * u, -Math.cos(an) * 0.17 - 0.012).applyMatrix4(_m); this.fix[c * 3] = _v.x; this.fix[c * 3 + 1] = _v.y; this.fix[c * 3 + 2] = _v.z; } this.e = _m.getMaxScaleOnAxis(); }
  poeDireita(b) { const an = b.rotation.y, s = Math.sin(an), c9 = Math.cos(an), L = this.F.comp / (NL - 1) * this.e; for (let r = 0; r < NL; r++) for (let c = 0; c < NC; c++) { const i = (r * NC + c) * 3, u = c / (NC - 1) * 2 - 1, k = r / (NL - 1); this.p[i] = this.a[i] = this.fix[c * 3] - s * 0.03 * r + c9 * u * k * 0.06; this.p[i + 1] = this.a[i + 1] = this.fix[c * 3 + 1] - L * r; this.p[i + 2] = this.a[i + 2] = this.fix[c * 3 + 2] - c9 * 0.03 * r - s * u * k * 0.06; } }
  passo(h, b, chao, vento, fx, fy, fz) {
    const p = this.p, a = this.a, F = this.F, e = this.e, dr = Math.pow(0.964, h * 60), t = this.t += h; for (let c = 0; c < NC; c++) { const i = c * 3; a[i] = p[i]; a[i + 1] = p[i + 1]; a[i + 2] = p[i + 2]; p[i] += fx[c]; p[i + 1] += fy[c]; p[i + 2] += fz[c]; }
    for (let r = 1; r < NL; r++) for (let c = 0; c < NC; c++) { const i = (r * NC + c) * 3, x = p[i], y = p[i + 1], z = p[i + 2], q = Math.sin(t * 2.1 + r * 0.7 + c * 0.35) + Math.sin(t * 4.7 + c * 0.9 - r * 0.6) * 0.6, k = r / NL; p[i] += (x - a[i]) * dr + (vento[0] * (0.6 + 0.4 * q) + q * 0.35) * k * h * h; p[i + 1] += (y - a[i + 1]) * dr + (-7.6 + Math.abs(vento[1]) * k * q) * h * h; p[i + 2] += (z - a[i + 2]) * dr + (vento[2] * (0.6 + 0.4 * q) + Math.cos(t * 1.7 + c) * 0.3) * k * h * h; a[i] = x; a[i + 1] = y; a[i + 2] = z; }
    const Lv = F.comp / (NL - 1) * e, topo = 0.076 * e, fundo = F.fundo / (NC - 1) * e, liga = (i, j, d0, fi) => { i *= 3; j *= 3; const dx = p[j] - p[i], dy = p[j + 1] - p[i + 1], dz = p[j + 2] - p[i + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, f = (d - d0) / d; if (fi) { p[j] -= dx * f; p[j + 1] -= dy * f; p[j + 2] -= dz * f; } else { const g9 = f * 0.5; p[i] += dx * g9; p[i + 1] += dy * g9; p[i + 2] += dz * g9; p[j] -= dx * g9; p[j + 1] -= dy * g9; p[j + 2] -= dz * g9; } };
    _i.copy(_m).invert(); const E = _i.elements, M9 = _m.elements;
    for (let n = 0; n < 3; n++) {
      for (let r = 1; r < NL; r++) { const lh = lerp(topo, fundo, r / (NL - 1)); for (let c = 0; c < NC; c++) { const i = r * NC + c, dente = F.dentes && r === NL - 1 && c % 2 ? F.dentes : 1; liga(i - NC, i, Lv * dente, r === 1); if (c < NC - 1) { liga(i, i + 1, lh, 0); liga(i - NC, i + 1, Math.hypot(Lv, lh) * 1.02, r === 1); } if (c) liga(i - NC, i - 1, Math.hypot(Lv, lh) * 1.02, r === 1); } }
      // as costas e as pernas não se atravessam; o chão também não
      for (let r = 1; r < NL; r++) for (let c = 0; c < NC; c++) { const i = (r * NC + c) * 3, x = p[i], y = p[i + 1], z = p[i + 2], lx = E[0] * x + E[4] * y + E[8] * z + E[12], ly = E[1] * x + E[5] * y + E[9] * z + E[13], lz = E[2] * x + E[6] * y + E[10] * z + E[14], ax = Math.abs(lx); if (ax < 0.36) { const zb = -(ly > -0.02 ? 0.205 : 0.225) * Math.sqrt(Math.max(0.05, 1 - (ax / 0.38) * (ax / 0.38))) - 0.012 * r; if (lz > zb) { const d = (zb - lz) * 0.8; p[i] += M9[8] * d; p[i + 1] += M9[9] * d; p[i + 2] += M9[10] * d; } } if (p[i + 1] < chao + 0.035) p[i + 1] = chao + 0.035; const teto = p[c * 3 + 1] - 0.016 * r * e; if (p[i + 1] > teto) p[i + 1] += (teto - p[i + 1]) * 0.45; }      // a voar, a capa não tapa a cabeça
    }
  }
  desenha() {
    const { p, n, R } = this, P = this.pos.array, Q = this.nor.array, S = this.sua.array; for (let r = 0; r < NL; r++) for (let c = 0; c < NC; c++) { const i = (r * NC + c) * 3, l = (r * NC + Math.max(0, c - 1)) * 3, d = (r * NC + Math.min(NC - 1, c + 1)) * 3, u = (Math.max(0, r - 1) * NC + c) * 3, w = (Math.min(NL - 1, r + 1) * NC + c) * 3, ax = p[d] - p[l], ay = p[d + 1] - p[l + 1], az = p[d + 2] - p[l + 2], bx = p[w] - p[u], by = p[w + 1] - p[u + 1], bz = p[w + 2] - p[u + 2]; let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax; const q = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; n[i] = nx / q; n[i + 1] = ny / q; n[i + 2] = nz / q; }
    const g9 = 0.011 * this.e; for (let l = 0; l < 2; l++) { const s = l ? -1 : 1; for (let j = 0; j < R; j++) { const r = this.lin[j][0]; for (let c = 0; c < NC; c++) { const i = (r * NC + c) * 3, o = ((l * R + j) * NC + c) * 3, nx = n[i] * s, ny = n[i + 1] * s, nz = n[i + 2] * s; P[o] = p[i] + nx * g9; P[o + 1] = p[i + 1] + ny * g9; P[o + 2] = p[i + 2] + nz * g9; Q[o] = nx; Q[o + 1] = ny; Q[o + 2] = nz; const v = r === NL - 1 ? i - NC * 3 : r === 0 ? -1 : -2; let sx = nx, sy = ny, sz = nz; if (v >= 0) { const dx = p[i] - p[v], dy = p[i + 1] - p[v + 1], dz = p[i + 2] - p[v + 2], q = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; sx += dx / q; sy += dy / q; sz += dz / q; } if (c === 0 || c === NC - 1) { const k = (r * NC + (c ? NC - 2 : 1)) * 3, dx = p[i] - p[k], dy = p[i + 1] - p[k + 1], dz = p[i + 2] - p[k + 2], q = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; sx += dx / q; sy += dy / q; sz += dz / q; } S[o] = sx; S[o + 1] = sy; S[o + 2] = sz; } } }
    this.pos.needsUpdate = this.nor.needsUpdate = this.sua.needsUpdate = true;
  }
  larga() { this.o.removeFromParent(); this.g.dispose(); this.mat.dispose(); const i = LISTA.indexOf(this); if (i >= 0) LISTA.splice(i, 1); }
}
const dX = new Float32Array(NC), dY = new Float32Array(NC), dZ = new Float32Array(NC), VENTO = [0, 0.4, 0];
/* op = { cor, cor2, nivel, rei, chao, w } */
export function passaManto(H, b, dt, op) {
  const ch = `${op.cor}${op.cor2}${op.nivel}${op.rei ? 1 : 0}`; let m = H.manto; if (!m || m.chave !== ch) { if (m) m.larga(); m = H.manto = new Manto(ch, op.cor, op.cor2, op.nivel, op.rei); m.H = H; } m.q = FX.q; m.o.visible = true; m.prende(b, op.w || 1); const t = G.relogio; VENTO[0] = Math.sin(t * 0.31) * 1.5 + 0.7; VENTO[2] = Math.cos(t * 0.23) * 1.1;
  const f = m.fix, p = m.p; let salto = 0; if (!m.novo) salto = Math.hypot(f[9] - p[9], f[10] - p[10], f[11] - p[11]); if (m.novo) { m.novo = 0; m.poeDireita(b); for (let c = 0; c < NC; c++) dX[c] = dY[c] = dZ[c] = 0; for (let k = 0; k < 24; k++) m.passo(1 / 60, b, op.chao, VENTO, dX, dY, dZ); } else if (salto > 1.1) { const x = f[9] - p[9], y = f[10] - p[10], z = f[11] - p[11]; for (let i = 0; i < N * 3; i += 3) { p[i] += x; m.a[i] += x; p[i + 1] += y; m.a[i + 1] += y; p[i + 2] += z; m.a[i + 2] += z; } }
  if (dt > 0) { const n = lim(Math.round(dt * 60), 1, 5), h = Math.min(dt, 0.09) / n; for (let c = 0; c < NC; c++) { dX[c] = (f[c * 3] - p[c * 3]) / n; dY[c] = (f[c * 3 + 1] - p[c * 3 + 1]) / n; dZ[c] = (f[c * 3 + 2] - p[c * 3 + 2]) / n; } for (let k = 0; k < n; k++) m.passo(h, b, op.chao, VENTO, dX, dY, dZ); } m.desenha();
  if (b.mat) { m.mat.userData.uDor.value = b.mat.userData.uDor.value; m.mat.userData.uDorCor.value.copy(b.mat.userData.uDorCor.value); } return m;
}
export const acabaMantos = () => { for (const m of LISTA.slice()) { m.o.visible = m.q === FX.q; if (FX.q - m.q > 240) { if (m.H && m.H.manto === m) m.H.manto = null; m.larga(); } } };
/* quando o herói deixa de existir (jogo novo, duas pessoas no mesmo ecrã...) */
export const largaManto = H => { if (H.manto) { H.manto.larga(); H.manto = null; } };
