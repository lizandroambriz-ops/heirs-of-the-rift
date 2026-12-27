/* =====================================================================
   TRAVESSIA: passar de um mundo para outro é voar por dentro de um rasgão.
   Um túnel de cristais com as cores do sítio para onde se vai tapa o ecrã
   enquanto o mundo novo se prepara, e abre-se a partir do meio.
   ===================================================================== */
import { T, G, lim } from './base.js';
import { LUZES } from './formas.js';
import { AR } from './ceu.js';

export const TUNEL = { t: 9, dura: 1.35, tapa: false, m: null, M: null, id: undefined };
const FS = `varying vec2 p; uniform float buraco, t, uPos; uniform vec3 a, b, c; float hs(vec2 q){ q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
void main(){ float r = length(p), an = atan(p.y, p.x) / 6.2831853 + 0.5, den = abs(fract(an * 9.0 + 0.3) - 0.5) * 2.0, den2 = abs(fract(an * 23.0) - 0.5) * 2.0, bd = buraco * (0.8 + 0.14 * den + 0.06 * den2); if (r < bd) discard;
  float z = 0.5 / max(r, 0.015) + t * 4.4, gi = an + z * 0.028 + t * 0.05, N = 14.0, s = gi * N, is = mod(floor(s), N), fs = fract(s), zz = z * 0.85 + hs(vec2(is, 2.7)), k = floor(zz), fz = fract(zz), h = hs(vec2(is * 1.7 + 0.3, mod(k, 97.0))), gl = 0.0;
  vec3 q = mix(a, b, smoothstep(0.15, 0.85, h)); q *= fs + fz * 0.55 < 0.72 ? 1.12 : 0.82; float luzC = step(0.88, h), rosa = step(h, 0.13); q = mix(q, c, luzC * 0.85); q = mix(q, vec3(1.0, 0.027, 0.21), rosa * 0.8); gl += luzC * 0.35 + rosa * 0.3;
  float larg = 6.2831853 * r / N, da = min(fs, 1.0 - fs) * larg, dz = min(fz, 1.0 - fz) * r * r / (0.5 * 0.85), tin = 1.0 - smoothstep(0.006 + r * 0.012, 0.011 + r * 0.016, min(da, dz)); q = mix(q, vec3(0.013, 0.005, 0.022), tin * smoothstep(0.1, 0.28, r));
  float f9 = floor(gi * 130.0), ris = step(0.93, hs(vec2(f9, 5.1))) * step(0.45, hs(vec2(f9, floor(z * 0.55 + t * 5.0)))); q = mix(q, vec3(1.0, 0.98, 0.94), ris * smoothstep(0.12, 0.5, r) * 0.85); gl += ris * 0.5 * smoothstep(0.12, 0.5, r);
  float fundo = smoothstep(0.34, 0.02, r); q = mix(q, mix(c, vec3(1.0), 0.65), fundo); gl += fundo * 0.55; if (buraco > 0.0) { float ab = r - bd, g2 = smoothstep(0.17, 0.0, ab); q = mix(q, c, g2 * 0.75); if (ab < 0.035) q = vec3(1.0, 0.99, 0.95); gl = max(gl, g2 * 0.7); }
  gl_FragColor = vec4(q, 1.0 - uPos * clamp(gl, 0.0, 0.9));
  #include <colorspace_fragment>
}`;
function faz() {
  const u = { buraco: { value: 0 }, t: { value: 0 }, asp: { value: new T.Vector2(1, 1) }, uPos: LUZES.uPos, a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() } };
  const m = TUNEL.m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.NoBlending, fog: false, uniforms: u, vertexShader: 'varying vec2 p; uniform vec2 asp; void main(){ p = position.xy * asp; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FS })); m.frustumCulled = false; m.renderOrder = 9999; m.visible = false; m.castShadow = m.receiveShadow = false; m.userData.larga = largaTunel; G.tunel = m; G.cena.add(m); return m;
}
/* começa a travessia, com as cores do céu do mundo novo */
export function atravessa() { if (calmo) return; const u = (TUNEL.m || faz()).material.uniforms, C = AR.uCeu, branco = new T.Color('#ffffff'); u.a.value.copy(C.a.value).lerp(C.b.value, 0.42); u.b.value.copy(C.b.value).lerp(C.c.value, 0.22); u.c.value.copy(C.c.value).lerp(branco, 0.25); TUNEL.t = 0; TUNEL.tapa = true; }
/* a cada quadro na aldeia, numa fenda ou num lugar: quando o mundo muda, atravessa-se */
export function passaTunel(dt, id) {
  G.tunelVez = 1;   if (TUNEL.M !== M) { const velho = TUNEL.id; TUNEL.M = M; TUNEL.id = id; if (velho !== id && (velho !== undefined || J.feitos.treino)) { atravessa(); dt = 0; } } const m = TUNEL.m; if (!m) return; if (TUNEL.t >= TUNEL.dura) { m.visible = TUNEL.tapa = false; return; }
  TUNEL.t += Math.min(dt, 0.05); const f = lim(TUNEL.t / TUNEL.dura, 0, 1), w = G.camara.aspect, k = lim((f - 0.5) / 0.5, 0, 1), u = m.material.uniforms; u.asp.value.set(w > 1 ? w : 1, w > 1 ? 1 : 1 / w); u.t.value = TUNEL.t; const canto = Math.hypot(u.asp.value.x, u.asp.value.y) * 1.3; u.buraco.value = k * k * (0.35 + 0.65 * k) * canto; m.visible = f < 1; TUNEL.tapa = k < 0.62;
}
/* se a meio se levanta voo, se abre a capa ou se entra noutra cena, o túnel acaba logo (motor3.js) */
export const largaTunel = () => { TUNEL.t = 9; TUNEL.tapa = false; if (TUNEL.m) TUNEL.m.visible = false; };
