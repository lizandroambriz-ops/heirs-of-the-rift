/* =====================================================================
   MOTOR: o ecrã onde se desenha em 3D, a câmara e a qualidade da imagem.
   Por cima há uma tela transparente (a do 2D) para números e avisos.
   ===================================================================== */
import { T, G, TAU, lim, lerp, chega, difAng, suave } from './base.js';
import { LUZES } from './formas.js';
import { fazAr, segueAr, AR, LONGE } from './ceu.js';
import { POS, desenhaPos, largaPos } from './pos3.js';
import { ERVA, temErva } from './erva3.js';

export const ECRA = { W: 1, H: 1, alto: true, dpr: 1, max: 2, lentos: 0, sombras: true };
export function fazMotor(c) {
  const r = G.render = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor('#2b1642', 1); r.info.autoReset = false;
  G.cena = new T.Scene(); G.camara = new T.PerspectiveCamera(56, 1, 0.15, LONGE); G.cena.add(G.camara); fazAr(G.cena); tamanho();
}
export function tamanho() {
  const c = G.render.domElement, w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight; ECRA.W = w; ECRA.H = h; ECRA.alto = w < h; ECRA.dpr = Math.min(ECRA.max, window.devicePixelRatio || 1); G.render.setPixelRatio(ECRA.dpr); G.render.setSize(w, h, false); G.camara.aspect = w / h; CAM.fov0 = ECRA.alto ? 60 : 44; G.camara.fov = CAM.fov0; G.camara.updateProjectionMatrix(); document.documentElement.classList.toggle('deitado', !ECRA.alto);
}
/* Se o aparelho não acompanhar: primeiro sem o brilho, depois menos erva, menos pontos e, no fim, sem sombras */
export function vigiaRitmo(dt) { if (dt > 0.25) return; ECRA.lentos = dt > 0.03 ? ECRA.lentos + 1 : Math.max(0, ECRA.lentos - 1.5); if (ECRA.lentos < 80) return; ECRA.lentos = 0; if (POS.on && !POS.falhou) { POS.on = false; largaPos(); return; } if (ERVA.q > 0.5 && temErva()) { ERVA.q = 0.45; return; } if (ECRA.dpr > 1.35) { ECRA.max = Math.max(1, ECRA.dpr - 0.35); tamanho(); } else if (ERVA.q && temErva()) ERVA.q = 0; else if (ECRA.dpr > 1.01) { ECRA.max = Math.max(1, ECRA.dpr - 0.35); tamanho(); } else if (ECRA.sombras) { ECRA.sombras = false; G.render.shadowMap.enabled = false; G.render.info.render.frame++; G.cena.traverse(o => { if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true; }); } }

/* ---------- Câmara: x, y, z = para onde olha; yaw = de que lado está; pitch = de que altura ---------- */
export const CAM = { yaw: 0, pitch: 0.6, dist: 9, d: 9, x: 0, y: 1, z: 0, livre: 0, fov0: 56, treme: 0, corte: 1, cena: null, volta: null, longe: 1.5 };      // longe = 1 perto, 1,5 média, 2 longe: ver opcoes3.js
const _a = new T.Vector3(), _b = new T.Vector3(), _v = new T.Vector3();
export const rodaCam = (dx, dy) => { CAM.yaw -= dx; CAM.pitch = lim(CAM.pitch + dy, 0.2, 1.25); CAM.livre = 2.4; };
/* o = { x, y, z, dist, pitch, yaw (se definido, vira-se para lá), kYaw, vx, vz, fura } em metros */
export function segueCam(o, dt) {
  const c = G.camara, salta = CAM.corte || !dt, k = salta ? 1 : chega(dt, o.k || 7); if (CAM.livre > 0) CAM.livre -= dt; CAM.x = lerp(CAM.x, o.x, k); CAM.z = lerp(CAM.z, o.z, k); CAM.y = lerp(CAM.y, o.y, salta ? 1 : chega(dt, 5));
  if (o.fixa) { CAM.yaw += difAng(CAM.yaw, o.yaw || 0) * (salta ? 1 : chega(dt, 4)); CAM.pitch = lerp(CAM.pitch, o.pitch, salta ? 1 : chega(dt, 3)); }
  else if (CAM.livre <= 0) {
    if (o.yaw !== undefined) CAM.yaw += difAng(CAM.yaw, o.yaw) * (salta ? 1 : chega(dt, o.kYaw || 2)); else { const v = Math.hypot(o.vx || 0, o.vz || 0); if (v > 0.9) { const d = difAng(CAM.yaw, Math.atan2(-o.vx, -o.vz)); CAM.yaw += Math.sin(d) * Math.min(1, v / 4) * dt * 1.25 * (Math.abs(d) > 2.7 ? 0 : 1); } }
    CAM.pitch = lerp(CAM.pitch, o.pitch, salta ? 1 : chega(dt, o.perto ? 2.4 : 1.4));
  }
  CAM.d = lerp(CAM.d, o.dist, salta ? 1 : chega(dt, o.perto && o.dist < CAM.d ? 7 : 2.6)); CAM.dist = o.dist; CAM.corte = 0; poe(c, o, dt);
}
function poe(c, o, dt) {
  const cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch), D = CAM.d; _a.set(CAM.x + Math.sin(CAM.yaw) * cp * D, CAM.y + sp * D, CAM.z + Math.cos(CAM.yaw) * cp * D); _b.set(CAM.x, CAM.y + (o.sobe || 0), CAM.z);
  if (CAM.volta) { const q = CAM.volta; q.t += dt / (q.s || 0.8); const f = suave(q.t); _a.lerpVectors(q.p, _a, f); _b.lerpVectors(q.a, _b, f); if (q.t >= 1) CAM.volta = null; } fecha(c, o.fov || CAM.fov0, dt);
}
function fecha(c, fov, dt) { if (Math.abs(c.fov - fov) > 0.05) { c.fov = lerp(c.fov, fov, dt ? chega(dt, 5) : 1); c.updateProjectionMatrix(); } const t = CAM.treme; c.position.copy(_a); c.lookAt(_b); if (t > 0.001) c.position.add(_v.set((Math.random() - 0.5) * t, (Math.random() - 0.5) * t, (Math.random() - 0.5) * t)); CAM.olha = CAM.olha || new T.Vector3(); CAM.olha.copy(_b); c.updateMatrixWorld(); }
/* Um plano de cinema: de = onde está, para = o que olha, s = segundos a lá chegar */
export function plano(de, para, s, dt, fov) { const c = G.camara, q = CAM.cena; const ch = de.concat(para).map(v => v.toFixed(2)).join(); if (!q || q.ch !== ch) CAM.cena = { ch, p0: c.position.clone(), a0: (CAM.olha || new T.Vector3()).clone(), t: 0, s }; const n = CAM.cena; n.t += dt; const f = n.s ? suave(n.t / n.s) : 1; _a.set(...de); _b.set(...para); _a.lerpVectors(n.p0, _v.copy(_a), f); _b.lerpVectors(n.a0, _v.copy(_b), f); fecha(c, fov || CAM.fov0, n.s ? dt : 0); }
export const largaPlano = s => { if (!CAM.cena) return; CAM.volta = { p: G.camara.position.clone(), a: CAM.olha.clone(), t: 0, s: s || 0.7 }; CAM.cena = null; };
/* O buraco por onde se vê o herói quando há alguma coisa à frente (r em metros; 0 fecha-o) */
export function furo2(x, y, z, r) { if (!r) { LUZES.uFuro2.value.w = 0; return; } _v.set(x, y, z).applyMatrix4(G.camara.matrixWorldInverse); LUZES.uFuro2.value.set(_v.x, _v.y, _v.z, r); }
export const fechaFuro = () => LUZES.uFuro.value.set(0, 0, -2, 0);
export function furo(x, y, z, r) { _v.set(x, y, z).applyMatrix4(G.camara.matrixWorldInverse); LUZES.uFuro.value.set(_v.x, _v.y, _v.z, r); }
export function desenha(foco, raio) { if (G.tunel && !G.tunelVez) G.tunel.userData.larga(); G.tunelVez = 0; G.camara.updateMatrixWorld(); segueAr(foco, raio || 15); LUZES.uTempo.value = G.relogio; const r = G.render; if (!G.furo2) LUZES.uFuro2.value.w = 0; G.furo2 = 0; r.info.reset(); r.setScissorTest(false); r.setViewport(0, 0, ECRA.W, ECRA.H); r.setClearColor('#2b1642', 1); if (!desenhaPos(r, G.cena, G.camara)) r.render(G.cena, G.camara); }
/* De um ponto do mundo para o ecrã. k = quantos pontos do ecrã vale 1 metro àquela distância; d = distância */
export function noEcra(x, y, z) { const e = G.camara.matrixWorldInverse.elements, d = -(e[2] * x + e[6] * y + e[10] * z + e[14]), p = G.camara.projectionMatrix.elements, vx = e[0] * x + e[4] * y + e[8] * z + e[12], vy = e[1] * x + e[5] * y + e[9] * z + e[13], w = Math.max(0.05, d); return { x: ((p[0] * vx / w - p[8]) * 0.5 + 0.5) * ECRA.W, y: (0.5 - (p[5] * vy / w - p[9]) * 0.5) * ECRA.H, d, k: p[5] * ECRA.H * 0.5 / w, atras: d < 0.3 }; }
/* De um ponto do ecrã para o chão (altura y) */
export function noChao(sx, sy, y = 0) { _v.set(sx / ECRA.W * 2 - 1, 1 - sy / ECRA.H * 2, 0.5).unproject(G.camara).sub(G.camara.position).normalize(); if (_v.y > -0.02) return null; const t = (y - G.camara.position.y) / _v.y; return { x: G.camara.position.x + _v.x * t, z: G.camara.position.z + _v.z * t }; }
export { AR };
