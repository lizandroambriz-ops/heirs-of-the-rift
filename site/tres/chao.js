/* =====================================================================
   CHÃO: a terra de cada lugar. As contas do jogo são todas num plano, em
   pontos (40 pontos = 1 metro); aqui o plano ganha relevo, beira e cores.
   h(x, y) diz a que altura, em metros, fica o chão nesse ponto.
   ===================================================================== */
import { T, G, TAU, lim, lerp, suave, passa, semente, ruido2 } from './base.js';
import { LUZES, NUVENS_GL, ONDA_GL, COR_FURA, COR_MUNDO, materialTinta, larga } from './formas.js';

export const U = 1 / 40;
/* ---------- Riscos do chão: um azulejo pequeno, repetido ---------- */
const riscos = new Map();
function azulejo(tipo) {
  if (riscos.has(tipo)) return riscos.get(tipo); const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = semente(tipo.length * 31 + 7); g.fillStyle = '#000'; g.fillRect(0, 0, S, S); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round';
  const roda = fn => { const x = r() * S, y = r() * S, a = [r(), r(), r()]; for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (x + ox < -90 || x + ox > S + 90 || y + oy < -90 || y + oy > S + 90) continue; g.save(); g.translate(x + ox, y + oy); fn(a); g.restore(); } };
  if (tipo === 'erva') { g.lineWidth = 5; for (let i = 0; i < 46; i++) roda(([a, b]) => { const l = 13 + a * 12; g.beginPath(); g.moveTo(-9, 0); g.lineTo(-13, -l * 0.8); g.moveTo(0, 0); g.lineTo(b * 4 - 2, -l); g.moveTo(9, 0); g.lineTo(13, -l * 0.8); g.stroke(); }); }
  else if (tipo === 'gelo') { g.lineWidth = 5; for (let i = 0; i < 26; i++) roda(([a, b, q]) => { g.rotate(q * 3); g.beginPath(); g.moveTo(-18 - a * 26, 0); g.quadraticCurveTo(0, -9, 18 + b * 26, 0); g.stroke(); }); }
  else if (tipo === 'racha') { g.lineWidth = 5; for (let i = 0; i < 17; i++) roda(([a, b, q]) => { g.rotate(q * 6); g.beginPath(); g.moveTo(-40, 0); g.lineTo(-14, 10 * a); g.lineTo(6, -12 * b); g.lineTo(38, 6); g.moveTo(6, -12 * b); g.lineTo(14, -34); g.stroke(); }); }
  else if (tipo === 'areia') { for (let i = 0; i < 90; i++) roda(([a, b]) => { g.beginPath(); g.ellipse(0, 0, 3 + a * 3, 2 + b * 2, 0, 0, TAU); g.fill(); }); g.lineWidth = 4; for (let i = 0; i < 12; i++) roda(([a]) => { g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-17, -9 - a * 5, 0, 0); g.quadraticCurveTo(17, 9 + a * 5, 34, 0); g.stroke(); }); }
  else if (tipo === 'tabuas') { const l = 64; for (let y = 0, k = 0; y < S; y += l, k++) { g.lineWidth = 6; g.beginPath(); g.moveTo(0, y); g.lineTo(S, y); const x = (k * 197) % S; g.moveTo(x, y); g.lineTo(x, y + l); g.stroke(); g.lineWidth = 2.5; for (let i = 0; i < 3; i++) { const x0 = r() * S, w = 50 + r() * 90, y0 = y + 14 + i * 16; for (const ox of [-S, 0]) { g.beginPath(); g.moveTo(x0 + ox, y0); g.quadraticCurveTo(x0 + ox + w / 2, y0 + 5, x0 + ox + w, y0); g.stroke(); } } for (const q of [8, -8]) { g.beginPath(); g.arc((x + q + S) % S, y + l / 2, 3, 0, TAU); g.fill(); } } }
  else { g.lineWidth = 7; const l = 128; for (let y = 0, k = 0; y < S; y += l, k++) { g.beginPath(); g.moveTo(0, y); g.lineTo(S, y); for (let x = (k % 2) * 85; x < S; x += 170.67) { g.moveTo(x, y); g.lineTo(x, y + l); } g.stroke(); } }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; riscos.set(tipo, t); return t;
}
const RISCO = { vila: 'erva', academia: 'erva', raizes: 'erva', gelo: 'gelo', fogo: 'racha', final: 'laje', torre: 'laje', mar: 'areia', tempestade: 'racha', coracao: 'racha', coliseu: 'areia', ruinas: 'laje', abismos: 'laje', cela: 'laje' };

const RUIDO_GL = 'float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float rd(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }';
function materialChao(C, masc, risco, op) {
  const cor = v => ({ value: new T.Color(v) }), m = new T.MeshToonMaterial({ gradientMap: COR_MUNDO.gradientMap });
  m.userData.u = { cA: cor(C.chao[0]), cB: cor(C.chao[1]), cC: cor(C.chao[2]), cT: cor(C.trilho[0]), cU: cor(C.trilho[1]), cE: cor(C.extra ? C.extra[0] : C.trilho[0]), cF: cor(C.extra ? C.extra[1] : C.trilho[1]), cR: cor(op.risco || C.chao[1]), uMasc: { value: masc }, uRisco: { value: risco }, uRk: { value: new T.Vector2(op.escR || 0.21, op.forcaR === undefined ? 0.5 : op.forcaR) }, uBorda: LUZES.uBorda, uTempo: LUZES.uTempo, uNuvS: LUZES.uNuvS, uOnda: LUZES.uOnda };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 masc; varying vec2 vM, vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM = masc; vXZ = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vM, vXZ; uniform vec3 cA, cB, cC, cT, cU, cE, cF, cR; uniform sampler2D uMasc, uRisco; uniform vec2 uRk; uniform float uTempo, uNuvS; ${RUIDO_GL} ${NUVENS_GL} ${ONDA_GL}`).replace('#include <opaque_fragment>', 'if (uNuvS > 0.0) outgoingLight *= mix(vec3(1.0), vec3(0.3, 0.42, 0.68), nuvS(vXZ, uTempo) * uNuvS); outgoingLight = ondaC(outgoingLight, vXZ);\n#include <opaque_fragment>').replace('#include <color_fragment>', `#include <color_fragment>
      { float n = rd(vXZ * 0.33) * 0.64 + rd(vXZ * 0.95 + 9.0) * 0.36, w = fwidth(n) * 0.8; vec3 k = mix(cA, cB, smoothstep(0.585 - w, 0.585 + w, n)); k = mix(cC, k, smoothstep(0.375 - w, 0.375 + w, n));
        vec4 q = texture2D(uMasc, vM); vec4 f = fwidth(q) * 0.75 + 0.012; float ri = texture2D(uRisco, vXZ * uRk.x).r * uRk.y;
        float t0 = smoothstep(0.22 - f.r, 0.22 + f.r, q.r), t1 = smoothstep(0.7 - f.r, 0.7 + f.r, q.r), e0 = smoothstep(0.22 - f.g, 0.22 + f.g, q.g), e1 = smoothstep(0.7 - f.g, 0.7 + f.g, q.g);
        k = mix(k, cR, ri * (1.0 - max(t0, e0))); k = mix(k, cU, t0); k = mix(k, cT * (0.965 + 0.07 * step(0.5, rd(vXZ * 1.7))), t1); k = mix(k, cF, e0); k = mix(k, cE * (0.965 + 0.07 * step(0.5, rd(vXZ * 1.3 + 4.0))), e1); k *= 1.0 - q.b * 0.34; diffuseColor.rgb = k; }`);
  }; m.customProgramCacheKey = () => 'chao'; return m;
}

/* ---------- Um pedaço de terra ----------
   o = { borda(ang) em pontos, folga (o que sobra para lá da borda), onda (altura do relevo, em metros), planos: [{x,y,r,f,h}], tema, id, tinta(g, X, k) pinta a máscara, alt: grossura } */
export class Chao {
  constructor(o) { this.o = o; this.onda = o.onda === undefined ? 0.45 : o.onda; this.planos = o.planos || []; this.fase = (o.fase || 0) * 1.37; this.g = new T.Group(); this.beira = o.folga === undefined ? 62 : o.folga; }
  /* a altura pergunta-se milhares de vezes por quadro: guarda-se numa grelha de 12 em 12 pontos, à medida que é precisa */
  h(x, y) {
    if (!this.onda && !this.planos.length) return 0; const D = 12, N = 400, u = x / D + N / 2, v = y / D + N / 2; if (!(u > 1 && v > 1 && u < N - 2 && v < N - 2)) return this.h0(x, y); const G2 = this.gr || (this.gr = new Float32Array(N * N).fill(NaN)), i = Math.floor(u), j = Math.floor(v), f = u - i, k = v - j, n = j * N + i; let a = G2[n], b = G2[n + 1], c = G2[n + N], d = G2[n + N + 1];
    if (a !== a) a = G2[n] = this.h0((i - N / 2) * D, (j - N / 2) * D); if (b !== b) b = G2[n + 1] = this.h0((i + 1 - N / 2) * D, (j - N / 2) * D); if (c !== c) c = G2[n + N] = this.h0((i - N / 2) * D, (j + 1 - N / 2) * D); if (d !== d) d = G2[n + N + 1] = this.h0((i + 1 - N / 2) * D, (j + 1 - N / 2) * D); return (a + (b - a) * f) * (1 - k) + (c + (d - c) * f) * k;
  }
  h0(x, y) {
    if (!this.onda && !this.planos.length) return 0; const o = this.fase, u = x * U, v = y * U; let h = this.onda ? ((ruido2(u * 0.115 + o, v * 0.115 + 3 + o) - 0.5) * 1.5 + (ruido2(u * 0.27 + 5, v * 0.27 + o) - 0.5) * 0.5) * this.onda : 0;
    for (const p of this.planos) { const d = p.l ? Math.max(Math.abs(x - p.x) - p.l, 0, Math.abs(y - p.y) - p.a) : Math.hypot(x - p.x, y - p.y) - p.r, f = suave(1 - d / (p.f || 90)); if (f > 0) h = lerp(h, p.h || 0, f); } return h;
  }
  faz() {
    const { borda, tema: C, id, alt = 5 } = this.o, B = this.beira, sg = this.o.lados || 104, an = this.o.aneis || 26, pos = [], uv = [], idx = [], R = [], ang = j => j / sg * TAU; let X0 = 0, Y0 = 0; for (let j = 0; j < sg; j++) { R.push(borda(ang(j)) + B); X0 = Math.max(X0, Math.abs(Math.cos(ang(j)) * R[j])); Y0 = Math.max(Y0, Math.abs(Math.sin(ang(j)) * R[j])); } this.X0 = X0; this.Y0 = Y0;
    const poe = (x, y, d) => { pos.push(x * U, this.h(x, y) - 0.2 * suave(passa(0.93, 1, d)), y * U); uv.push(x / (2 * X0) + 0.5, 0.5 - y / (2 * Y0)); }; poe(0, 0, 0);
    for (let k = 1; k <= an; k++) for (let j = 0; j < sg; j++) { const d = Math.pow(k / an, 0.9), r = R[j] * d; poe(Math.cos(ang(j)) * r, Math.sin(ang(j)) * r, d); }
    for (let j = 0; j < sg; j++) idx.push(0, 1 + (j + 1) % sg, 1 + j); for (let k = 1; k < an; k++) for (let j = 0; j < sg; j++) { const a = 1 + (k - 1) * sg + j, b = 1 + (k - 1) * sg + (j + 1) % sg, c = a + sg, d = b + sg; idx.push(a, b, c, b, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('masc', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const S = this.o.tex || 1024, c = document.createElement('canvas'); c.width = S; c.height = Math.round(S * lim(Y0 / X0, 0.5, 2)); this.tela = c; const tx = this.tx = new T.CanvasTexture(c); tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; tx.anisotropy = 4; this.pinta();
    this.mat = materialChao(C, tx, azulejo(this.o.risco || RISCO[id] || 'erva'), { risco: C.risco || C.chao[1], escR: this.o.escR, forcaR: this.o.forcaR }); const m = this.malha = new T.Mesh(g, this.mat); m.receiveShadow = true; m.userData.meu = true; m.renderOrder = -2; this.g.add(m);
    if (this.o.baixo !== false) {                                 // a rocha por baixo, a afinar
      const v = [], cor = [], ix = [], ca = new T.Color(C.rocha[1]), cb = new T.Color(C.rocha[0]), er = new T.Color(C.chao[1]), N = [[1.004, -0.2], [1.016, -0.55], [0.985, -1.0], [0.9, -2.0], [0.68, -3.8], [0.4, -alt * 1.1], [0.02, -alt * 1.5]], s = this.fase;
      N.forEach(([k, h], q) => { for (let j = 0; j < sg; j++) { const a = ang(j), tr = q > 1 ? 1 + 0.045 * Math.sin(a * 17 + q * 1.9 + s) + 0.03 * Math.sin(a * 31 + q) : 1, r = R[j] * k * tr, x = Math.cos(a) * r, y = Math.sin(a) * r, y0 = q < 2 ? this.h(Math.cos(a) * R[j], Math.sin(a) * R[j]) + h : h + (q > 2 ? Math.sin(a * 13 + q * 3) * 0.35 : 0); v.push(x * U, y0, y * U); const co = q < 2 ? er : ca.clone().lerp(cb, passa(1, 5, q + (j % 3) * 0.4)); cor.push(co.r, co.g, co.b); } });
      for (let q = 0; q < N.length - 1; q++) for (let j = 0; j < sg; j++) { const a = q * sg + j, b = q * sg + (j + 1) % sg, d = a + sg, e = b + sg; ix.push(a, b, d, b, e, d); }
      const gb = new T.BufferGeometry(); gb.setAttribute('position', new T.Float32BufferAttribute(v, 3)); gb.setAttribute('color', new T.Float32BufferAttribute(cor, 3)); gb.setAttribute('luz', new T.Float32BufferAttribute(new Float32Array(v.length / 3), 1)); gb.setIndex(ix); gb.computeVertexNormals(); gb.setAttribute('sua', gb.attributes.normal.clone()); this.g.add(new T.Mesh(gb, COR_FURA), new T.Mesh(gb, materialTinta(0.06, undefined, true)));
    } return this;
  }
  /* A máscara: vermelho = trilhos, verde = outra terra, azul = sombra. As linhas de fora ficam a meio tom, para se ver a beira */
  pinta() {
    const c = this.tela, g = c.getContext('2d'), kx = c.width / (2 * this.X0), ky = c.height / (2 * this.Y0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.setTransform(kx, 0, 0, ky, c.width / 2, c.height / 2); g.lineCap = g.lineJoin = 'round';
    const canal = { t: ['rgb(115,0,0)', 'rgb(255,0,0)'], e: ['rgb(0,115,0)', 'rgb(0,255,0)'], s: ['rgb(0,0,60)', 'rgb(0,0,150)'] };
    /* faixa('t', fn, larg, beira): pinta por fora a beira e por dentro a cor. fn(g) faz o caminho */
    g.globalCompositeOperation = 'lighten'; const P = { g, traco(k, fn, w, b = 9) { for (const [i, z] of [[0, w + b], [1, w]]) { g.strokeStyle = canal[k][i]; g.lineWidth = z; g.beginPath(); const p = fn(g); p ? g.stroke(p) : g.stroke(); } }, cheio(k, fn, b = 9) { for (const i of [0, 1]) { g.fillStyle = canal[k][i]; g.strokeStyle = canal[k][i]; g.lineWidth = b; g.beginPath(); const p = fn(g); if (!i) p ? g.stroke(p) : g.stroke(); p ? g.fill(p) : g.fill(); } }, disco(k, x, y, r, b, ry) { P.cheio(k, q => { q.ellipse(x, y, r, ry || r, 0, 0, TAU); }, b); }, sombra(x, y, r, f = 0.6) { g.globalCompositeOperation = 'lighten'; const q = g.createRadialGradient(x, y, r * 0.35, x, y, r); q.addColorStop(0, `rgb(0,0,${Math.round(255 * f)})`); q.addColorStop(1, 'rgb(0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } }; if (this.o.tinta) this.o.tinta(P);
    if (this.tx) this.tx.needsUpdate = true;
  }
  poeCores(C) { const u = this.mat.userData.u; u.cA.value.set(C.chao[0]); u.cB.value.set(C.chao[1]); u.cC.value.set(C.chao[2]); u.cT.value.set(C.trilho[0]); u.cU.value.set(C.trilho[1]); if (C.extra) { u.cE.value.set(C.extra[0]); u.cF.value.set(C.extra[1]); } u.cR.value.set(C.risco || C.chao[1]); }
  larga() { if (this.tx) this.tx.dispose(); larga(this.g); }
}

/* ---------- Mantas: marcas que se deitam no chão, com o relevo dele ----------
   Uma grelha de pontos em leque (círculo ou fatia) ou em tira. A altura de cada ponto vem de h(x, y) */
const VS = 'attribute vec2 uv2m; varying vec2 v; void main(){ v = uv2m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const FS = `varying vec2 v; uniform float f, k, op; uniform vec3 c, c2; void main(){ float q, b;
  if (k < 0.5) { q = v.x; b = max(smoothstep(0.9, 0.925, v.x) * (1.0 - smoothstep(0.99, 1.0, v.x)), 0.0); } else if (k < 1.5) { q = v.x; b = max(smoothstep(0.93, 0.95, v.x), smoothstep(0.93, 0.955, abs(v.y))); } else if (k < 2.5) { q = v.x; b = max(smoothstep(0.8, 0.86, abs(v.y)), smoothstep(0.965, 0.98, v.x)); } else if (k < 3.5) { q = 2.0; b = 0.0; float a = smoothstep(0.0, 0.12, v.x) * (1.0 - smoothstep(0.7, 1.0, v.x)); gl_FragColor = vec4(mix(c, c2, smoothstep(0.35, 0.8, v.x)), a * op); return; }
  else { gl_FragColor = vec4(mix(c, c2, smoothstep(f - 0.02, f + 0.02, v.x)), op); return; }
  float e = step(q, f); gl_FragColor = vec4(mix(c, c2, b), (0.2 + e * 0.3 + b * 0.55) * op); }`;
export class Mantas {
  constructor(pai) { this.g = new T.Group(); pai.add(this.g); this.l = []; this.n = 0; }
  /* no princípio de cada quadro todas ficam por usar; no fim esconde-se o que sobrou */
  comeca() { this.n = 0; }
  acaba() { for (let i = this.n; i < this.l.length; i++) this.l[i].visible = false; }
  pega() { let m = this.l[this.n]; if (!m) { const NA = 5, NB = 28, g = new T.BufferGeometry(), ix = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array((NA + 1) * (NB + 1) * 3), 3)); g.setAttribute('uv2m', new T.BufferAttribute(new Float32Array((NA + 1) * (NB + 1) * 2), 2)); for (let a = 0; a < NA; a++) for (let b = 0; b < NB; b++) { const p = a * (NB + 1) + b, q = p + NB + 1; ix.push(p, p + 1, q, p + 1, q + 1, q); } g.setIndex(ix); m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: VS, fragmentShader: FS, uniforms: { f: { value: 0 }, k: { value: 0 }, op: { value: 1 }, c: { value: new T.Color() }, c2: { value: new T.Color() } }, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 })); m.frustumCulled = false; m.renderOrder = 2; m.NA = NA; m.NB = NB; m.userData.meu = true; this.g.add(m); this.l.push(m); } this.n++; m.visible = true; return m; }
  poe(m, h, fn, op) { const P = m.geometry.attributes.position, V = m.geometry.attributes.uv2m; let i = 0; for (let a = 0; a <= m.NA; a++) for (let b = 0; b <= m.NB; b++, i++) { const q = fn(a / m.NA, b / m.NB); P.setXYZ(i, q[0] * U, h(q[0], q[1]) + (op.y || 0.05), q[1] * U); V.setXY(i, q[2], q[3]); } P.needsUpdate = V.needsUpdate = true; const u = m.material.uniforms; u.f.value = op.f === undefined ? 1 : op.f; u.op.value = op.op === undefined ? 1 : op.op; u.c.value.set(op.cor || '#ff2a3c'); u.c2.value.set(op.cor2 || op.cor || '#ff6a6a'); u.k.value = op.k; m.renderOrder = op.ordem || 2; return m; }
  /* círculo de raio r; ry para o achatar */
  circulo(h, x, y, r, op = {}) { const ry = op.ry || r; return this.poe(this.pega(), h, (a, b) => { const n = b * TAU; return [x + Math.cos(n) * r * a, y + Math.sin(n) * ry * a, a, 0]; }, { ...op, k: 0 }); }
  /* disco de cor cheia: cor por dentro, cor2 na beira, a partir de f */
  disco(h, x, y, r, op = {}) { const ry = op.ry || r; return this.poe(this.pega(), h, (a, b) => { const n = b * TAU; return [x + Math.cos(n) * r * a, y + Math.sin(n) * ry * a, a, 0]; }, { f: 0.84, ...op, k: 4 }); }
  /* fatia: ang = para onde aponta, arco = abertura */
  fatia(h, x, y, r, ang, arco, op = {}) { return this.poe(this.pega(), h, (a, b) => { const n = ang + (b - 0.5) * arco; return [x + Math.cos(n) * r * a, y + Math.sin(n) * r * a, a, (b - 0.5) * 2]; }, { ...op, k: 1 }); }
  /* tira direita, de (x, y) para a frente */
  tira(h, x, y, longo, larg, ang, op = {}) { const c = Math.cos(ang), s = Math.sin(ang); return this.poe(this.pega(), h, (a, b) => { const u = b * longo, v = (a - 0.5) * 2 * larg; return [x + c * u - s * v, y + s * u + c * v, b, (a - 0.5) * 2]; }, { ...op, k: 2 }); }
  /* anel: onda no chão, de raio r e largura w */
  anel(h, x, y, r, w, op = {}) { const ry = op.ry || r; return this.poe(this.pega(), h, (a, b) => { const n = b * TAU, q = r - w / 2 + a * w; return [x + Math.cos(n) * q, y + Math.sin(n) * q * (ry / r), a, 0]; }, { ...op, k: 3 }); }
}
