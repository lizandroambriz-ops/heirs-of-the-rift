/* =====================================================================
   FILA: o que se desenha «na hora». A cada quadro diz-se o que há e onde;
   no fim esconde-se o que sobrou. Assim o 3D mostra sempre o que as contas
   do jogo dizem, sem ter de se lembrar de criar e de apagar.
     usa(chave, faz, x,y,z, ry, e)   peças com contorno (feitas uma só vez)
     gota(x,y,z, r, cor)             bolas lisas: chamas, faíscas, luzes
     veu(x,y,z, r, cor, alfa)        bolas que se veem através
     sombra(x,y,z, r)                manchas escuras no chão
     sopa                            triângulos soltos: rastos, raios, feixes
   As medidas são metros.
   ===================================================================== */
import { T, G, TAU } from './base.js';
import { COR_MUNDO, COR_FURA, LUZES, materialTinta } from './formas.js';
import { geometriaDe } from './pecas.js';

const _c = new T.Color(), LIDAS = new Map();
export const cor3 = c => { let v = LIDAS.get(c); if (!v) { _c.set(c); LIDAS.set(c, v = [_c.r, _c.g, _c.b]); } return v; };

/* ---------- Muitas bolas numa só malha ---------- */
class Bolas {
  constructor(pai, max, geo, op) {
    this.max = max; this.n = 0; const g = geo.clone(); this.c = new Float32Array(max * 4); this.ac = new T.InstancedBufferAttribute(this.c, 4); g.setAttribute('cor4', this.ac);
    const m = new T.ShaderMaterial({ uniforms: { uPos: LUZES.uPos }, transparent: !!op.veu, depthWrite: !op.veu, side: op.dois ? T.DoubleSide : T.FrontSide, polygonOffset: !!op.chao, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: 'attribute vec4 cor4; varying vec4 vC; varying float vS; void main(){ vC = cor4; vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vS = normalize(mat3(instanceMatrix) * normal).y; gl_Position = projectionMatrix * p; }',
      fragmentShader: `varying vec4 vC; varying float vS; uniform float uPos; void main(){ gl_FragColor = vec4(vC.rgb * (${op.chao ? '1.0' : '0.88 + 0.12 * step(-0.25, vS)'}), vC.a);\n#include <colorspace_fragment>\n${op.veu ? '' : 'float br = max(vC.r, max(vC.g, vC.b)), sa = br - min(vC.r, min(vC.g, vC.b)); gl_FragColor.a = 1.0 - uPos * 0.62 * smoothstep(0.3, 0.75, sa) * smoothstep(0.6, 0.9, br);'}}` });
    this.m = new T.InstancedMesh(g, m, max); this.m.frustumCulled = false; this.m.count = 0; this.m.renderOrder = op.ordem || 0; this.a = this.m.instanceMatrix.array; pai.add(this.m);
  }
  poe(x, y, z, rx, ry, rz, cor, alfa) { if (this.n >= this.max) return; const i = this.n++ * 16, a = this.a, c = cor3(cor), j = i / 4; a[i] = rx; a[i + 5] = ry; a[i + 10] = rz; a[i + 1] = a[i + 2] = a[i + 3] = a[i + 4] = a[i + 6] = a[i + 7] = a[i + 8] = a[i + 9] = a[i + 11] = 0; a[i + 12] = x; a[i + 13] = y; a[i + 14] = z; a[i + 15] = 1; this.c[j] = c[0]; this.c[j + 1] = c[1]; this.c[j + 2] = c[2]; this.c[j + 3] = alfa; }
  acaba() { this.m.count = this.n; this.m.visible = this.n > 0; if (this.n) { this.m.instanceMatrix.needsUpdate = this.ac.needsUpdate = true; } this.n = 0; }
}

/* ---------- Triângulos soltos ---------- */
class Sopa {
  constructor(pai, max) {
    this.max = max * 3; this.n = 0; const g = new T.BufferGeometry(); this.p = new Float32Array(this.max * 3); this.c = new Float32Array(this.max * 4); g.setAttribute('position', this.ap = new T.BufferAttribute(this.p, 3)); g.setAttribute('cor4', this.ac = new T.BufferAttribute(this.c, 4)); this.g = g;
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: 'attribute vec4 cor4; varying vec4 v; void main(){ v = cor4; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec4 v; void main(){ gl_FragColor = v;\n#include <colorspace_fragment>\n}' })); this.m.frustumCulled = false; this.m.renderOrder = 6; pai.add(this.m);
  }
  v(x, y, z, c, a) { const i = this.n * 3, j = this.n * 4; this.p[i] = x; this.p[i + 1] = y; this.p[i + 2] = z; this.c[j] = c[0]; this.c[j + 1] = c[1]; this.c[j + 2] = c[2]; this.c[j + 3] = a; this.n++; }
  /* quatro pontos [x,y,z], cada par com a sua transparência */
  quad(a, b, c, d, cor, a0, a1 = a0) { if (this.n + 6 > this.max) return; const k = cor3(cor); this.v(...a, k, a0); this.v(...b, k, a0); this.v(...c, k, a1); this.v(...a, k, a0); this.v(...c, k, a1); this.v(...d, k, a1); }
  tri(a, b, c, cor, al) { if (this.n + 3 > this.max) return; const k = cor3(cor); this.v(...a, k, al); this.v(...b, k, al); this.v(...c, k, al); }
  /* uma risca de A a B, sempre de frente para quem olha */
  risca(ax, ay, az, bx, by, bz, w, cor, a0 = 1, a1 = a0, w2 = w) {
    const C = G.camara.position, dx = bx - ax, dy = by - ay, dz = bz - az, mx = C.x - (ax + bx) / 2, my = C.y - (ay + by) / 2, mz = C.z - (az + bz) / 2; let sx = dy * mz - dz * my, sy = dz * mx - dx * mz, sz = dx * my - dy * mx; const n = Math.hypot(sx, sy, sz) || 1; sx /= n * 2; sy /= n * 2; sz /= n * 2;
    this.quad([ax - sx * w, ay - sy * w, az - sz * w], [ax + sx * w, ay + sy * w, az + sz * w], [bx + sx * w2, by + sy * w2, bz + sz * w2], [bx - sx * w2, by - sy * w2, bz - sz * w2], cor, a0, a1);
  }
  /* um pedaço de anel à volta de (x,y,z): a frente é ang (no chão), incl deita-o de lado. fim fica transparente se for pedido */
  arco(x, y, z, r0, r1, ang, a0, a1, incl, cor, al0, al1, n = 16) {
    const fx = Math.cos(ang), fz = Math.sin(ang), ci = Math.cos(incl), si = Math.sin(incl), P = (a, r) => { const c = Math.cos(a) * r, s = Math.sin(a) * r; return [x + fx * c - fz * s * ci, y + s * si, z + fz * c + fx * s * ci]; }; for (let i = 0; i < n; i++) { const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n, p = al0 + (al1 - al0) * i / n, q = al0 + (al1 - al0) * (i + 1) / n; this.quad(P(u, r0), P(u, r1), P(v, r1), P(v, r0), cor, p, q); }
  }
  acaba() { this.g.setDrawRange(0, this.n); this.m.visible = this.n > 0; if (this.n) { this.ap.needsUpdate = this.ac.needsUpdate = true; } this.n = 0; }
}

/* ---------- A fila ---------- */
const VIDROS = new Map();
/* Cor lisa que deixa ver através. Cada cor com a sua transparência tem um material só */
export function vidro(cor, alfa, dois) { const k = cor + alfa + (dois ? 'd' : ''); let m = VIDROS.get(k); if (!m) VIDROS.set(k, m = new T.MeshBasicMaterial({ color: cor, transparent: true, opacity: alfa, depthWrite: false, side: dois ? T.DoubleSide : T.FrontSide })); return m; }
export class Fila {
  constructor(pai) {
    this.g = new T.Group(); pai.add(this.g); this.t = new Map(); const E = new T.SphereGeometry(1, 10, 7), D = new T.CircleGeometry(1, 22); D.rotateX(-Math.PI / 2);
    this.bg = new Bolas(this.g, 620, E, {}); this.bv = new Bolas(this.g, 260, E, { veu: 1, ordem: 5 }); this.bs = new Bolas(this.g, 160, D, { veu: 1, ordem: 1, chao: 1, dois: 1 }); this.sopa = new Sopa(this.g, 5200);
  }
  comeca() { for (const l of this.t.values()) l.n = 0; }
  /* op: tinta (grossura do contorno, 0 = sem), mat, sombra (false = não faz), fura, rx, rz */
  usa(chave, faz, x, y, z, ry = 0, e = 1, op = {}) {
    let l = this.t.get(chave); if (!l) this.t.set(chave, l = { l: [], n: 0 }); let r = l.l[l.n]; if (!r) { const g = geometriaDe(chave, faz); r = new T.Group(); const m = new T.Mesh(g, op.mat || (op.fura ? COR_FURA : COR_MUNDO)); m.castShadow = op.sombra !== false && !op.mat; m.receiveShadow = !op.mat; r.add(m); r.m = m; if (op.tinta !== 0) { const c = new T.Mesh(g, materialTinta(op.tinta || 0.03, undefined, op.fura)); r.add(c); } if (op.ordem) m.renderOrder = op.ordem; r.fura9 = !!op.fura; r.rotation.order = 'YXZ'; this.g.add(r); l.l.push(r); } l.n++;
    r.visible = true; { const q = G.camara.position, gr = r.m.geometry.boundingSphere ? r.m.geometry.boundingSphere.radius * (typeof e === 'number' ? e : Math.max(e[0], e[1], e[2])) : 1, d = Math.hypot(q.x - x, q.y - y, q.z - z); if (r.children[1]) r.children[1].visible = d < 24 + gr * 3; if (op.sombra !== false && !op.mat) r.m.castShadow = d < 26 + gr; } r.position.set(x, y, z); r.rotation.set(op.rx || 0, ry, op.rz || 0); if (typeof e === 'number') r.scale.setScalar(e); else r.scale.set(e[0], e[1], e[2]); if (op.mat && r.m.material !== op.mat) r.m.material = op.mat; return r;
  }
  gota(x, y, z, r, cor, ry, rz) { this.bg.poe(x, y, z, r, ry || r, rz || r, cor, 1); }
  veu(x, y, z, r, cor, alfa = 0.35, ry, rz) { this.bv.poe(x, y, z, r, ry || r, rz || r, cor, alfa); }
  sombra(x, y, z, r, alfa = 0.3, cor = '#1c1030', rz) { this.bs.poe(x, y + 0.045, z, r, 1, rz || r, cor, alfa); }
  acaba() { for (const l of this.t.values()) for (let i = l.n; i < l.l.length; i++) l.l[i].visible = false; this.bg.acaba(); this.bv.acaba(); this.bs.acaba(); this.sopa.acaba(); }
  /* ao mudar de lugar, deita fora as malhas (as formas ficam guardadas) */
  larga() { for (const l of this.t.values()) for (const r of l.l) r.removeFromParent(); this.t.clear(); }
}
