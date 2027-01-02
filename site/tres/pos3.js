/* =====================================================================
   POS: o brilho. O mundo desenha-se primeiro numa imagem à parte; o que dá
   luz (lava, fogo, janelas, rasgões, estrelas, sol) deixa lá uma marca na
   transparência. Essa parte é desfocada em três tamanhos e somada, e no fim
   acertam-se as cores e escurecem-se um bocadinho os cantos.
   Se o aparelho for lento, é a primeira coisa a desligar-se.
   ===================================================================== */
import { T, G } from './base.js';
import { LUZES } from './formas.js';

export const POS = { on: true, forca: 1, w: 0, h: 0, r: null, b: [], falhou: false };
const VS9 = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), cena = new T.Scene(); quad.frustumCulled = false; cena.add(quad);
const mat = (fs, un) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, blending: T.NoBlending, uniforms: un, vertexShader: VS9, fragmentShader: fs }), tx = () => ({ value: null }), v2 = () => ({ value: new T.Vector2() });
/* só o que brilha: a marca está na transparência (1 = nada, 0 = muito) */
const M1 = mat(`varying vec2 u; uniform sampler2D a; uniform vec2 p; vec3 luz(vec2 q){ vec4 c = texture2D(a, q); float l = max(c.r, max(c.g, c.b)); return c.rgb * ((1.0 - c.a) * 1.15 + smoothstep(0.93, 1.0, l) * 0.05); } void main(){ gl_FragColor = vec4((luz(u + p * vec2(-1.0, -1.0)) + luz(u + p * vec2(1.0, -1.0)) + luz(u + p * vec2(-1.0, 1.0)) + luz(u + p)) * 0.25, 1.0); }`, { a: tx(), p: v2() });
const M2 = mat('varying vec2 u; uniform sampler2D a; uniform vec2 d; void main(){ vec3 c = texture2D(a, u).rgb * 0.227; c += (texture2D(a, u + d * 1.385).rgb + texture2D(a, u - d * 1.385).rgb) * 0.316; c += (texture2D(a, u + d * 3.231).rgb + texture2D(a, u - d * 3.231).rgb) * 0.0705; gl_FragColor = vec4(c, 1.0); }', { a: tx(), d: v2() });
const M3 = mat(`varying vec2 u; uniform sampler2D a, b1, b2, b3; uniform float f, dor, viva; uniform vec3 canto, ra, rb; /* as cores que a Rainha levou: ra = azul, verde, amarelo; rb = vermelho, laranja, roxo */ float jan(float h, float a, float b){ return smoothstep(a - 0.018, a + 0.018, h) * (1.0 - smoothstep(b - 0.018, b + 0.018, h)); } vec3 rouba(vec3 c){ float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), d = mx - mn; if (d < 0.02) return c; float h = mx == c.r ? mod((c.g - c.b) / d, 6.0) : mx == c.g ? (c.b - c.r) / d + 2.0 : (c.r - c.g) / d + 4.0; h /= 6.0; float s = d / max(mx, 0.001); float k = ra.x * jan(h, 0.465, 0.7) + ra.y * jan(h, 0.2, 0.465) * (1.0 - smoothstep(0.7, 0.84, s) * smoothstep(0.72, 0.88, mx)) /* o rio verde é verde a correr: muito vivo, vê-se */ + ra.z * jan(h, 0.118, 0.2) * smoothstep(0.35, 0.6, s) + rb.x * max(jan(h, -0.1, 0.036), jan(h, 0.93, 1.1)) * smoothstep(0.5, 0.72, s) + rb.y * jan(h, 0.036, 0.118) * smoothstep(0.62, 0.85, s) + rb.z * jan(h, 0.7, 0.93); float l = dot(c, vec3(0.3, 0.59, 0.11)); return mix(c, vec3(1.0, 0.985, 0.96) * (0.16 + l * 0.9), clamp(k, 0.0, 1.0) * smoothstep(0.02, 0.12, d) * 0.94); } void main(){ vec3 c = texture2D(a, u).rgb, b = texture2D(b1, u).rgb * 0.75 + texture2D(b2, u).rgb * 0.85 + texture2D(b3, u).rgb * 0.95; c += b * f * (1.0 - c * 0.55); float l = dot(c, vec3(0.3, 0.59, 0.11)); if (ra.x + ra.y + ra.z + rb.x + rb.y + rb.z > 0.001) c = rouba(c); c = mix(vec3(l), c, 1.09 + viva); c = mix(c, c * c * (3.0 - 2.0 * c), 0.16); vec2 q = u - 0.5; float r = dot(q, q) * 2.0; c = mix(c, c * canto, smoothstep(0.35, 1.05, r) * 0.42); gl_FragColor = vec4(c, 1.0); }`, { a: tx(), b1: tx(), b2: tx(), b3: tx(), f: { value: 0.9 }, dor: { value: 0 }, viva: { value: 0 }, ra: { value: new T.Vector3() }, rb: { value: new T.Vector3() }, canto: { value: new T.Color(0.5, 0.45, 0.62) } });
function passe(r, m, alvo) { quad.material = m; r.setRenderTarget(alvo); r.render(cena, cam); }
function prepara(w, h) {
  if (POS.r && POS.w === w && POS.h === h) return; larga(); POS.w = w; POS.h = h; const R = POS.r = new T.WebGLRenderTarget(w, h, { samples: 4, depthBuffer: true, stencilBuffer: false, type: T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false }); R.texture.colorSpace = T.SRGBColorSpace; R.texture.internalFormat = 'RGBA8'; R.isXRRenderTarget = true;      // assim as cores vão já prontas para o ecrã, sem se perderem tons
  for (const k of [4, 8, 16]) { const q = () => { const a = new T.WebGLRenderTarget(Math.max(4, Math.round(w / k)), Math.max(4, Math.round(h / k)), { depthBuffer: false, type: T.UnsignedByteType, generateMipmaps: false }); a.texture.colorSpace = T.NoColorSpace; return a; }; POS.b.push([q(), q()]); }
}
function larga() { if (POS.r) POS.r.dispose(); for (const [a, b] of POS.b) { a.dispose(); b.dispose(); } POS.r = null; POS.b = []; }
/* desenha a cena com brilho. Devolve false se este aparelho não deixar */
export function desenhaPos(r, cena9, cam9) {
  if (!POS.on || POS.falhou) return false; const d = r.domElement; try { prepara(d.width, d.height); } catch (x) { POS.falhou = true; return false; }
  LUZES.uPos.value = 1; r.setRenderTarget(POS.r); r.clear(); r.render(cena9, cam9); LUZES.uPos.value = 0; const sombra = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; let de = POS.r.texture; M1.uniforms.p.value.set(1 / POS.w, 1 / POS.h);
  POS.b.forEach(([a, b], i) => { if (i === 0) { M1.uniforms.a.value = de; passe(r, M1, b); } else { M2.uniforms.a.value = de; M2.uniforms.d.value.set(0, 0); passe(r, M2, b); } M2.uniforms.a.value = b.texture; M2.uniforms.d.value.set(1 / a.width, 0); passe(r, M2, a); M2.uniforms.a.value = a.texture; M2.uniforms.d.value.set(0, 1 / a.height); passe(r, M2, b); de = b.texture; });
  const u = M3.uniforms; u.a.value = POS.r.texture; u.b1.value = POS.b[0][1].texture; u.b2.value = POS.b[1][1].texture; u.b3.value = POS.b[2][1].texture; u.f.value = 0.9 * POS.forca; passe(r, M3, null); r.shadowMap.autoUpdate = sombra; return true;
}
export const largaPos = larga, CORES_U = M3.uniforms;
/* põe uma marca de brilho num material liso */
export const brilha = (m, k) => { m.onBeforeCompile = s => { s.uniforms.uPos = LUZES.uPos; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPos;').replace('#include <opaque_fragment>', `#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - uPos * ${k.toFixed(2)};`); }; m.customProgramCacheKey = () => 'br' + k; return m; };
void G;
