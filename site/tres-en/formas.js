/* =====================================================================
   FORMAS: tudo o que se vê é feito de esferas, caixas e cones pintados.
   Um Molde junta muitas peças numa só malha. Cada peça pode ficar presa
   a um osso, para mexer. O contorno de tinta é a mesma malha, um
   bocadinho maior e virada do avesso.
   ===================================================================== */
import { T, TAU, TINTA } from './base.js';

const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _n3 = new T.Matrix3(), _v = new T.Vector3(), _c = new T.Color(), _c2 = new T.Color();
const guardadas = new Map();
/* Uma forma simples, com normais arredondadas à parte (para o contorno não abrir nas esquinas) */
function forma(chave, faz) {
  let f = guardadas.get(chave); if (f) return f;
  const g = faz(), pos = g.attributes.position, nor = g.attributes.normal, n = pos.count, soma = new Map(), sua = new Float32Array(n * 3);
  const k = i => `${Math.round(pos.getX(i) * 500)},${Math.round(pos.getY(i) * 500)},${Math.round(pos.getZ(i) * 500)}`;
  for (let i = 0; i < n; i++) { const q = k(i), a = soma.get(q) || [0, 0, 0]; a[0] += nor.getX(i); a[1] += nor.getY(i); a[2] += nor.getZ(i); soma.set(q, a); }
  for (let i = 0; i < n; i++) { const a = soma.get(k(i)), d = Math.hypot(...a) || 1; sua[i * 3] = a[0] / d; sua[i * 3 + 1] = a[1] / d; sua[i * 3 + 2] = a[2] / d; }
  const idx = g.index ? Array.from(g.index.array) : Array.from({ length: n }, (_, i) => i);
  f = { pos: pos.array, nor: nor.array, sua, idx, n }; guardadas.set(chave, f); return f;
}
export const FORMAS = {
  esfera: (a = 10, b = 7) => forma(`e${a},${b}`, () => new T.SphereGeometry(1, a, b)),
  meia: (a = 14, b = 6) => forma(`m${a},${b}`, () => new T.SphereGeometry(1, a, b, 0, TAU, 0, Math.PI / 2)),
  caixa: () => forma('c', () => new T.BoxGeometry(1, 1, 1)),
  cil: (r = 1, s = 9) => forma(`l${r.toFixed(2)},${s}`, () => new T.CylinderGeometry(r, 1, 1, s, 1)),
  cone: (s = 8) => forma(`k${s}`, () => new T.ConeGeometry(1, 1, s, 1)),
  toro: (r = 0.25, a = 5, b = 14, arco = TAU) => forma(`t${r},${a},${b},${arco.toFixed(2)}`, () => new T.TorusGeometry(1, r, a, b, arco)),
  gema: d => forma(`g${d || 0}`, () => new T.OctahedronGeometry(1, d || 0)),
  pedra: () => forma('p', () => new T.DodecahedronGeometry(1, 0)),
  prisma: () => forma('r', () => { const g = new T.CylinderGeometry(1, 1, 1, 3, 1); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI); return g; }),
  capsula: (l = 1, r = 0.5) => forma(`s${l.toFixed(2)},${r.toFixed(3)}`, () => new T.CapsuleGeometry(r, l, 2, 8)),
};

export class Molde {
  constructor() { this.pos = []; this.nor = []; this.sua = []; this.cor = []; this.luz = []; this.osso = []; this.idx = []; this.b = 0; this.pilha = []; }
  /* Daqui para a frente, as peças prendem-se a este osso */
  o(b) { this.b = b; return this; }
  /* Tudo o que se junta dentro de fn fica deslocado, rodado e aumentado */
  em(p, r, e, fn) { const m = new T.Matrix4().compose(_p.set(...p), _q.setFromEuler(_e.set(...(r || [0, 0, 0]))), typeof e === 'number' ? _s.set(e, e, e) : _s.set(...(e || [1, 1, 1]))); this.pilha.push(this.pilha.length ? new T.Matrix4().multiplyMatrices(this.pilha[this.pilha.length - 1], m) : m); fn(this); this.pilha.pop(); return this; }
  /* cor pode ser uma cor ou duas (de baixo para cima). op: r = rotação, luz = brilha sozinho, fino = sem contorno */
  junta(f, p, e, cor, op = {}) {
    _m.compose(_p.set(...p), _q.setFromEuler(_e.set(...(op.r || [0, 0, 0]))), typeof e === 'number' ? _s.set(e, e, e) : _s.set(...e)); if (this.pilha.length) _m.premultiply(this.pilha[this.pilha.length - 1]); _n3.getNormalMatrix(_m);
    const b0 = this.pos.length / 3, duas = Array.isArray(cor), vira = _m.determinant() < 0; _c.set(duas ? cor[0] : cor); if (duas) _c2.set(cor[1]);
    for (let i = 0; i < f.n; i++) {
      const j = i * 3; _v.set(f.pos[j], f.pos[j + 1], f.pos[j + 2]); const y = _v.y; _v.applyMatrix4(_m); this.pos.push(_v.x, _v.y, _v.z);
      _v.set(f.nor[j], f.nor[j + 1], f.nor[j + 2]).applyMatrix3(_n3).normalize(); this.nor.push(_v.x, _v.y, _v.z);
      if (op.fino) this.sua.push(0, 0, 0); else { _v.set(f.sua[j], f.sua[j + 1], f.sua[j + 2]).applyMatrix3(_n3).normalize(); this.sua.push(_v.x, _v.y, _v.z); }
      if (duas) { const k = Math.min(1, Math.max(0, y * (op.meia ? 1 : 0.5) + (op.meia ? 0 : 0.5))); this.cor.push(_c.r + (_c2.r - _c.r) * k, _c.g + (_c2.g - _c.g) * k, _c.b + (_c2.b - _c.b) * k); } else this.cor.push(_c.r, _c.g, _c.b);
      this.luz.push(op.luz || 0); this.osso.push(op.osso === undefined ? this.b : op.osso);
    }
    if (vira) for (let i = 0; i < f.idx.length; i += 3) this.idx.push(b0 + f.idx[i], b0 + f.idx[i + 2], b0 + f.idx[i + 1]); else for (const i of f.idx) this.idx.push(b0 + i);
    return this;
  }
  /* as bolas pequenas têm menos faces: ninguém nota e o telemóvel agradece */
  esf(x, y, z, r, cor, op) { const R = typeof r === 'number' ? r : Math.max(r[0], r[1], r[2]); return this.junta(FORMAS.esfera(...((op && op.s) || (R < 0.06 ? [6, 4] : R < 0.13 ? [8, 5] : []))), [x, y, z], r, cor, op); }
  cx(x, y, z, l, a, f, cor, op) { return this.junta(FORMAS.caixa(), [x, y, z], [l, a, f], cor, op); }
  /* cilindro de raio r em baixo e k*r em cima */
  cil(x, y, z, r, a, cor, op = {}) { return this.junta(FORMAS.cil(op.k === undefined ? 1 : op.k, op.s || 9), [x, y, z], [r, a, op.rz || r], cor, op); }
  cone(x, y, z, r, a, cor, op = {}) { return this.junta(FORMAS.cone(op.s || 8), [x, y, z], [r, a, op.rz || r], cor, op); }
  /* um rolo arredondado de um ponto a outro: braços, caudas, ramos */
  rolo(a, b, r, cor, op = {}) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 0.001; _q.setFromUnitVectors(_v.set(0, 1, 0), new T.Vector3(dx / l, dy / l, dz / l)); const eu = new T.Euler().setFromQuaternion(_q);
    return this.junta(FORMAS.capsula(Math.round(l / r * 20) / 20, 1), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], r, cor, { ...op, r: [eu.x, eu.y, eu.z] });
  }
  /* triângulos soltos: asas, bandeiras, folhas. pts = lista de pontos em leque, visível dos dois lados */
  leque(pts, cor, op = {}) {
    const v = pts.map(p => new T.Vector3(...p)), n = new T.Vector3().subVectors(v[1], v[0]).cross(new T.Vector3().subVectors(v[2], v[0])).normalize(), pos = [], nor = [], idx = [], N = v.length;
    for (const s of [1, -1]) for (const q of v) { pos.push(q.x + n.x * 0.004 * s, q.y + n.y * 0.004 * s, q.z + n.z * 0.004 * s); nor.push(n.x * s, n.y * s, n.z * s); }
    for (let i = 1; i < N - 1; i++) { idx.push(0, i, i + 1); idx.push(N, N + i + 1, N + i); }
    const sua = []; const cx = v.reduce((a, q) => a.add(q), new T.Vector3()).multiplyScalar(1 / N); for (let s = 0; s < 2; s++) for (const q of v) { const d = new T.Vector3().subVectors(q, cx).normalize().addScaledVector(n, s ? -0.5 : 0.5).normalize(); sua.push(d.x, d.y, d.z); }
    return this.junta({ pos, nor, sua, idx, n: N * 2 }, [0, 0, 0], 1, cor, op);
  }
  /* Junta uma malha já feita (por exemplo, um mapa) */
  geo(g, p, e, cor, op) { const n = g.attributes.position.count, f = { pos: g.attributes.position.array, nor: g.attributes.normal.array, sua: g.attributes.normal.array, idx: g.index ? Array.from(g.index.array) : Array.from({ length: n }, (_, i) => i), n }; return this.junta(f, p, e, cor, op); }
  geometria(comOssos) {
    const g = new T.BufferGeometry(), A = (n, l, k) => g.setAttribute(n, new T.Float32BufferAttribute(l, k)); A('position', this.pos, 3); A('normal', this.nor, 3); A('sua', this.sua, 3); A('color', this.cor, 3); A('luz', this.luz, 1); g.setIndex(this.idx);
    if (comOssos) { const n = this.osso.length, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = this.osso[i]; sw[i * 4] = 1; } g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); }
    g.computeBoundingSphere(); return g;
  }
}

/* ---------- Materiais ---------- */
const degraus = (() => { const t = new T.DataTexture(new Uint8Array([96, 96, 178, 255]), 4, 1, T.RedFormat); t.minFilter = t.magFilter = T.NearestFilter; t.needsUpdate = true; return t; })();
/* Luz de contorno (muda em cada mundo) e tempo, partilhados por todos os materiais */
export const LUZES = { uBorda: { value: new T.Color('#ffffff') }, uBordaF: { value: 0.3 }, uTempo: { value: 0 }, uNuvS: { value: 0 }, uPos: { value: 0 }, uFuro: { value: new T.Vector4(0, 0, 0, 0) }, uFuro2: { value: new T.Vector4(0, 0, 0, 0) }, uOnda: { value: new T.Vector4(0, 0, 0, 0) } };
/* A onda de cor: quando uma fenda se fecha, a terra ganha cor a partir do sítio dela. uOnda = [x, z, raio, força]; para lá do raio está tudo seco */
export const ONDA_GL = 'uniform vec4 uOnda; vec3 ondaC(vec3 k, vec2 p){ if (uOnda.w <= 0.0) return k; float d = distance(p, uOnda.xy) - uOnda.z, s = smoothstep(-0.6, 0.6, d) * uOnda.w; k = mix(k, vec3(1.02, 0.89, 0.7) * dot(k, vec3(0.3, 0.59, 0.11)) * 0.9, s * 0.88); return k + vec3(1.0, 0.84, 0.42) * (1.0 - smoothstep(0.0, 1.4, abs(d))) * 0.55 * uOnda.w; }';
/* O que estiver entre a câmara e o herói desfaz-se em pontinhos, para nunca se perder o herói de vista. uFuro = onde ele está, visto da câmara, e o tamanho do buraco */
/* uFuro2 = um segundo buraco, só meio aberto: num ataque, veem-se os bandidos que estão do lado de fora do portão */
const FURO_GL = `uniform vec4 uFuro, uFuro2; float grao(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void furo(vec3 vp, float mg){ if (uFuro2.w > 0.0 && -vp.z - mg < -uFuro2.z - 0.6) { float r2 = length(vp.xy * (uFuro2.z / vp.z) - uFuro2.xy) / uFuro2.w; if (r2 < 1.0 && grao(gl_FragCoord.yx) > max(0.44, smoothstep(0.5, 1.0, r2))) discard; } float d = -vp.z, dn = max(1.7, -uFuro.z * (0.64 + clamp((-uFuro.z - 8.5) * 0.03, 0.0, 0.16))), dq = d - mg; if (dq < dn && grao(gl_FragCoord.xy) > smoothstep(dn * 0.88, dn, dq)) discard; if (uFuro.w <= 0.0) return; float dh = -uFuro.z; if (dq > dh - 0.75) return; float r = length(vp.xy * (dh / d) - uFuro.xy) / uFuro.w; if (r < 1.0 && grao(gl_FragCoord.xy) > smoothstep(0.42, 1.0, r)) discard; }`;
/* as sombras das nuvens, a passar pelo chão e pelas casas */
export const NUVENS_GL = 'float hsN(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float rdN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hsN(i), hsN(i + vec2(1.0, 0.0)), f.x), mix(hsN(i + vec2(0.0, 1.0)), hsN(i + vec2(1.0, 1.0)), f.x), f.y); } float nuvS(vec2 p, float t){ return smoothstep(0.5, 0.6, rdN(p * 0.043 + t * vec2(0.034, 0.02)) * 0.68 + rdN(p * 0.13 + t * vec2(0.05, 0.03)) * 0.32); }';
/* Cada boneco pode piscar quando leva um golpe, ou ficar gelado */
export function materialCor(op = {}) {
  const m = new T.MeshToonMaterial({ vertexColors: true, gradientMap: degraus, side: op.dois ? T.DoubleSide : T.FrontSide, transparent: !!op.transparente, opacity: op.opaco === undefined ? 1 : op.opaco });
  m.userData.uDor = { value: 0 }; m.userData.uDorCor = { value: new T.Color('#ffffff') };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, LUZES, { uDor: m.userData.uDor, uDorCor: m.userData.uDorCor });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float luz; varying float vLuz, vNu; varying vec2 vPx; uniform float uTempo, uNuvS;\n' + NUVENS_GL).replace('#include <begin_vertex>', '#include <begin_vertex>\nvLuz = luz;').replace('#include <project_vertex>', `#include <project_vertex>
      vNu = 0.0; { vec4 nw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        nw = instanceMatrix * nw;
      #endif
      nw = modelMatrix * nw; vPx = nw.xz; if (uNuvS > 0.0) vNu = nuvS(nw.xz, uTempo) * uNuvS; }`);
    if (op.furo) s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfuro(-vViewPosition, 0.0);').replace('#include <common>', '#include <common>\n' + FURO_GL);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLuz, vNu; varying vec2 vPx; uniform vec3 uBorda, uDorCor; uniform float uBordaF, uDor, uPos; ' + ONDA_GL)
      .replace('#include <opaque_fragment>', 'outgoingLight *= mix(vec3(1.0), vec3(0.3, 0.42, 0.68), vNu); outgoingLight = mix(outgoingLight, diffuseColor.rgb, vLuz); float bd = 1.0 - max(dot(normalize(vViewPosition), normal), 0.0); outgoingLight += uBorda * (diffuseColor.rgb * 1.5 + 0.04) * smoothstep(0.62, 0.74, bd) * uBordaF * (1.0 - vLuz); outgoingLight = ondaC(outgoingLight, vPx); outgoingLight = mix(outgoingLight, uDorCor, uDor);\n#include <opaque_fragment>\n' + (op.transparente ? '' : 'gl_FragColor.a = 1.0 - uPos * 0.95 * smoothstep(0.35, 1.0, vLuz);'));
  };
  m.customProgramCacheKey = () => (op.furo ? 'corF' : 'cor'); return m;
}
const contornos = new Map();
export function materialTinta(esp = 0.03, cor = TINTA, fura = false) {
  const k = esp + cor + (fura ? 'f' : ''); if (contornos.has(k)) return contornos.get(k);
  const m = new T.MeshBasicMaterial({ color: cor, side: T.BackSide }); m.onBeforeCompile = s => {
    s.uniforms.uEsp = { value: esp };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 sua; uniform float uEsp;').replace('#include <begin_vertex>', `
      vec4 pV = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        pV = instanceMatrix * pV;
      #endif
      float dV = -(modelViewMatrix * pV).z; vec3 transformed = position + sua * uEsp * clamp(dV / 9.0, 0.55, 3.2);`);
    if (fura) { s.uniforms.uFuro = LUZES.uFuro; s.uniforms.uFuro2 = LUZES.uFuro2; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vVp;').replace('#include <project_vertex>', '#include <project_vertex>\nvVp = mvPosition.xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vVp;\n' + FURO_GL).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfuro(vVp, 1.5);'); }
  }; m.customProgramCacheKey = () => (fura ? 'tintaF' : 'tinta'); contornos.set(k, m); return m;
}
/* Um material só para as coisas paradas de todos os mundos */
export const COR_MUNDO = materialCor(), COR_FURA = materialCor({ furo: true });
/* Malha parada, com contorno. Devolve um grupo */
export function malha(molde, op = {}) {
  const g = molde.geometria ? molde.geometria() : molde, r = new T.Group(), m = new T.Mesh(g, op.mat || (op.fura ? COR_FURA : COR_MUNDO)); m.castShadow = op.sombra !== false; m.receiveShadow = op.recebe !== false; r.add(m);
  if (op.tinta !== 0) { const c = new T.Mesh(g, materialTinta(op.tinta || 0.035, TINTA, op.fura)); r.add(c); r.tinta = c; } r.malha = m; return r;
}
/* Boneco com ossos. ossos = [[nome, pai, [x, y, z]], ...] em posição de repouso, no espaço do boneco */
export function boneco(molde, ossos, op = {}) {
  const g = molde.geometria(true), lista = ossos.map(([n, , p]) => { const b = new T.Bone(); b.name = n; b.userData.p = p; return b; }), r = new T.Group(), O = {};
  ossos.forEach(([n, pai, p], i) => { const b = lista[i], q = pai === null ? null : lista[ossos.findIndex(o => o[0] === pai)]; O[n] = b; if (q) { const a = q.userData.p; b.position.set(p[0] - a[0], p[1] - a[1], p[2] - a[2]); q.add(b); } else b.position.set(...p); b.userData.p0 = b.position.clone(); });
  const mat = materialCor(op), m = new T.SkinnedMesh(g, mat); m.add(lista[0]); r.add(m); m.updateMatrixWorld(true); const esq = new T.Skeleton(lista); m.bind(esq); m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false;
  if (op.tinta !== 0) { const c = new T.SkinnedMesh(g, materialTinta(op.tinta || 0.03)); c.bind(esq, m.bindMatrix); c.frustumCulled = false; r.add(c); r.tinta = c; }
  r.ossos = O; r.malha = m; r.mat = mat; return r;
}
/* Deita fora o que é só deste objeto (os materiais partilhados ficam) */
export function larga(o) { if (!o) return; if (o.parent) o.parent.remove(o); o.traverse(q => { if (q.geometry && !q.userData.partilhada) q.geometry.dispose(); if (q.isSkinnedMesh && q.skeleton) q.skeleton.dispose(); if (q.userData.meu && q.material) { if (q.material.map) q.material.map.dispose(); q.material.dispose(); } }); }
