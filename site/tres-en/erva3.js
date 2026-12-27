/* =====================================================================
   ERVA: relva a sério, que mexe com o vento e se afasta quando o herói
   passa. É só um tapete de tufos à volta de quem olha: anda com a câmara e
   cada tufo sabe, pelo sítio onde está, se nasce, para que lado cai e de
   que cor é. A altura do chão e os caminhos vêm em duas imagens pequenas.
   ===================================================================== */
import { T, semente } from './base.js';
import { LUZES, NUVENS_GL, ONDA_GL } from './formas.js';
import { U } from './chao.js';

const N = 58, CEL = 0.34, S = 144; let E9 = null;
/* quanta erva se desenha: 1 = toda, 0 = nenhuma. Os aparelhos lentos ficam com menos */
export const ERVA = { q: 1 };
/* que lugares têm erva: [quanta, altura, quantas flores] */
const ONDE = { vila: [0.62, 1, 1], academia: [0.7, 0.9, 1.4], raizes: [0.72, 1.35, 0.35], mar: [0.16, 1.5, 0] };
function geo() {
  const g = new T.InstancedBufferGeometry(), p = [], c = [], ix = []; for (let k = 0; k < 4; k++) { const a = k * 1.7 + 0.3, dx = Math.cos(a), dz = Math.sin(a), ox = Math.cos(a * 2.3) * 0.07, oz = Math.sin(a * 2.3) * 0.07, h = [1, 0.74, 0.88, 0.62][k], inc = 0.1 + k * 0.025, b = p.length / 3; for (const [f, w] of [[0, 0.03], [0.55, 0.022], [1, 0]]) for (const s of w ? [-1, 1] : [0]) { p.push(ox + dx * inc * f * f + -dz * w * s, f * h * 0.3, oz + dz * inc * f * f + dx * w * s); c.push(f, k); } ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2, b + 2, b + 3, b + 4); }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('fk', new T.Float32BufferAttribute(c, 2)); g.setIndex(ix); const q = new Float32Array(N * N * 2); const l = Array.from({ length: N * N }, (_, i) => i), z = semente(77); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(z() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } for (let i = 0; i < N * N; i++) { q[i * 2] = (l[i] % N) - N / 2; q[i * 2 + 1] = Math.floor(l[i] / N) - N / 2; } g.setAttribute('cel', new T.InstancedBufferAttribute(q, 2)); g.instanceCount = Math.round(N * N * ERVA.q); return g;
}
const VS = `attribute vec2 fk, cel; uniform vec2 uMeio, uMeia; uniform vec3 uOnde, uH; uniform float uTempo, uNuvS; uniform sampler2D uMasc, uAlt; varying float vF, vNu, vS; varying vec2 vPg; varying vec3 vCor; uniform vec3 cA, cB, cC;
float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } ${NUVENS_GL}
void main(){ vec2 k = floor(uMeio / ${CEL}) + cel; float a = hs(k), b = hs(k + 17.3), c = hs(k + 41.7), d9 = hs(k + 5.9); vec2 p = (k + 0.5 + (vec2(a, b) - 0.5) * 0.95) * ${CEL}, uv9 = vec2(p.x / (2.0 * uMeia.x) + 0.5, 0.5 - p.y / (2.0 * uMeia.y)); vec4 m = texture2D(uMasc, uv9); float h = texture2D(uAlt, vec2(uv9.x, 1.0 - uv9.y)).r, moita = rdN(p * 0.42) * 0.7 + rdN(p * 1.3) * 0.3, nasce = step(1.0 - uOnde.x, moita * 0.75 + c * 0.42) * step(max(m.r, m.g), 0.12) * step(-4.0, h), longe = length(p - uMeio) / ${(N / 2 * CEL).toFixed(2)}, e = nasce * uOnde.y * (0.62 + 0.75 * d9) * smoothstep(1.0, 0.72, longe) * (1.0 - m.b * 0.5);
  float flor = step(1.0 - 0.035 * uOnde.z, hs(k + 77.1)) * step(fk.y, 0.5), an = a * 6.283; mat2 r = mat2(cos(an), sin(an), -sin(an), cos(an)); vec3 q = position; q.xz = r * q.xz * (1.0 + flor * fk.x * 0.2); q *= e * (1.0 + flor * 0.35);
  float vento = sin(uTempo * 1.7 + p.x * 0.7 + p.y * 0.45) * 0.5 + sin(uTempo * 3.1 + p.x * 1.9 - p.y * 1.2) * 0.22, raj = smoothstep(0.45, 0.75, rdN(p * 0.12 - uTempo * vec2(0.42, 0.2))); q.xz += vec2(0.9, 0.42) * (vento * 0.055 + raj * 0.11) * fk.x * fk.x * e; vec2 af = p - uH.xy; float da = length(af); q.xz += af / max(da, 0.05) * smoothstep(0.75, 0.1, da) * 0.24 * fk.x * uH.z; q.y *= 1.0 - smoothstep(0.7, 0.1, da) * 0.62 * uH.z;
  vF = fk.x; vPg = p; vS = 1.0 - m.b * 0.42; vNu = uNuvS > 0.0 ? nuvS(p, uTempo) * uNuvS : 0.0; vec3 ch = mix(cC, mix(cA, cB, step(0.585, rdN(p * 0.33) * 0.64 + rdN(p * 0.95 + 9.0) * 0.36)), step(0.375, rdN(p * 0.33) * 0.64 + rdN(p * 0.95 + 9.0) * 0.36)); vec3 po = ch * mix(vec3(1.12, 1.16, 0.92), vec3(1.42, 1.32, 0.8), d9 * d9); vec3 fl = b < 0.33 ? vec3(1.0, 0.36, 0.55) : b < 0.66 ? vec3(1.0, 0.82, 0.2) : vec3(1.0, 1.0, 0.98); vCor = mix(mix(ch * 0.86, po, fk.x), fl, flor * step(0.9, fk.x)); vCor *= 1.0 + raj * 0.12 * fk.x;
  vec4 mv = viewMatrix * vec4(p.x + q.x, h + q.y - 0.02, p.y + q.z, 1.0); gl_Position = projectionMatrix * mv; if (e < 0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`;
const FS = 'varying float vF, vNu, vS; varying vec2 vPg; varying vec3 vCor; uniform vec3 uLuz; ' + ONDA_GL + ' void main(){ vec3 k = vCor * uLuz * vS * mix(vec3(1.0), vec3(0.3, 0.42, 0.68), vNu); gl_FragColor = vec4(ondaC(k, vPg), 1.0);\n#include <colorspace_fragment>\n}';
/* chamado quando se constrói um lugar: ch = o Chao, id = que lugar é */
export function poeErva(ch, id, pai) {
  E9 = null; const o = ONDE[id]; if (!o) return; const d = new Float32Array(S * S); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const x = ((i + 0.5) / S - 0.5) * 2 * ch.X0, y = ((j + 0.5) / S - 0.5) * 2 * ch.Y0, b = ch.o.borda(Math.atan2(y, x)) + ch.beira * 0.72; d[j * S + i] = Math.hypot(x, y) > b ? -9 : ch.h(x, y); }
  const h16 = new Uint16Array(S * S); for (let i = 0; i < d.length; i++) h16[i] = T.DataUtils.toHalfFloat(d[i]); const alt = new T.DataTexture(h16, S, S, T.RedFormat, T.HalfFloatType); alt.minFilter = alt.magFilter = T.LinearFilter; alt.needsUpdate = true; const u = ch.mat.userData.u;
  const m = new T.Mesh(geo(), new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: VS, fragmentShader: FS, uniforms: { uMeio: { value: new T.Vector2() }, uMeia: { value: new T.Vector2(ch.X0 * U, ch.Y0 * U) }, uOnde: { value: new T.Vector3(...o) }, uH: { value: new T.Vector3(0, 0, 0) }, uTempo: LUZES.uTempo, uNuvS: LUZES.uNuvS, uOnda: LUZES.uOnda, uMasc: { value: ch.tx }, uAlt: { value: alt }, cA: u.cA, cB: u.cB, cC: u.cC, uLuz: { value: new T.Color(1, 1, 1) } } })); m.frustumCulled = false; m.renderOrder = 3; m.userData.meu = true; m.renderOrder = -1; pai.add(m); E9 = { m, alt }; m.userData.alt = alt; m.geometry.addEventListener('dispose', () => alt.dispose());
}
/* a cada quadro: o tapete fica à frente da câmara, e o herói abre caminho */
export function passaErva(x, z, hx, hz, pisa) { if (!E9) return; if (!ERVA.q) { E9.m.visible = false; return; } E9.m.geometry.instanceCount = Math.round(N * N * ERVA.q); const u = E9.m.material.uniforms; u.uMeio.value.set(x, z); u.uH.value.set(hx, hz, pisa ? 1 : 0); E9.m.visible = true; }
export const escondeErva = () => { if (E9) E9.m.visible = false; }; export const temErva = () => !!E9;
