/* =====================================================================
   DESTAQUE: o herói vê-se sempre, mesmo no meio de muitos monstros.
   - uma silhueta dourada quando há um monstro, uma árvore ou uma casa à
     frente dele (é a mesma malha, desenhada só onde está tapada)
   - o nível dele vai num alfinete azul, como o do canto do ecrã, que
     aponta para a cabeça; os números dos monstros continuam soltos
   - um anel dourado aos pés quando há perigo, mais forte se está rodeado
   - quando se começa a jogar num sítio a câmara parte de perto dele, e na
     primeira luta aparece «És tu!»
   - os monstros pequenos não ficam em cima dele: depois de atacarem dão
     um passo atrás (os chefes não)
     DEST.chega(s, eu)     câmara de perto durante s segundos
     marca9(...)           o alfinete e o anel (chamada por vivos.js)
   ===================================================================== */
import { T, G, TAU, lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { CAM } from './motor3.js';
import { CENA } from './cena3.js';
import { alfinete } from './sobre.js';

export const DEST = { M: null, perto: 0, dura: 1.6, eu: 0, novo: 0, cheio: 0, tapa: 0, op: 0, on: 1 };
/* a câmara começa junto ao herói e afasta-se; eu = segundos com «És tu!» */
export const chegaPerto = (s = 1.6, eu = 0) => { DEST.perto = DEST.dura = s; DEST.eu = Math.max(DEST.eu, eu); DEST.novo = Math.max(DEST.novo, eu, 3); };
export const zoom9 = () => (DEST.perto > 0 ? lerp(0.5, 1, suave(1 - DEST.perto / DEST.dura)) : 1);

/* ---------- A silhueta ---------- */
let SIL = null;
function matSil() {
  if (SIL) return SIL; SIL = new T.MeshBasicMaterial({ color: '#ffd75e', depthFunc: T.GreaterDepth, depthWrite: false, fog: false, toneMapped: false }); SIL.onBeforeCompile = s => {
    /* os pés metidos na terra não contam, e só se pinta um ponto em cada dois: vê-se o herói e o que está à frente dele */
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vAlt9;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlt9 = position.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAlt9;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vAlt9 < 0.2 || mod(floor(gl_FragCoord.x * 0.5) + floor(gl_FragCoord.y * 0.5), 2.0) > 0.5) discard;');
  }; SIL.customProgramCacheKey = () => 'sil9'; return SIL;
}
/* põe a silhueta num boneco com ossos; tudo o que é dele passa a desenhar-se depois dela */
export function silhueta(b) {
  if (b.sil || !b.malha || !b.malha.isSkinnedMesh) return; const c = new T.SkinnedMesh(b.malha.geometry, matSil()); c.bind(b.malha.skeleton, b.malha.bindMatrix); c.frustumCulled = false; c.castShadow = c.receiveShadow = false; c.renderOrder = 1; c.userData.partilhada = 1; b.sil = c; b.add(c);
}
export const ordena9 = b => b.traverse(o => { if (o.isMesh && o !== b.sil && o.renderOrder < 2) o.renderOrder = 2; });

/* ---------- O anel, o alfinete e os monstros à volta ---------- */
export function marca9(L, z, t, dt, alto, txt) {
  if (DEST.M !== M) { DEST.M = M; DEST.novo = Math.max(DEST.novo, 3); DEST.cheio = 0; if (!CENA.on && DEST.perto <= 0) chegaPerto(1.5); }
  if (!M.parado && !CENA.on) { DEST.novo = Math.max(0, DEST.novo - dt); DEST.eu = Math.max(0, DEST.eu - dt); }
  let per = 0, ch = 0, tp = 0; const sx = Math.sin(CAM.yaw), sy = Math.cos(CAM.yaw); for (const m of M.monstros) { if (m.morto || m.dorme || m.nasce > 0.4 || !m.alerta) continue; const dx = m.x - L.x, dy = m.y - L.y, d = Math.hypot(dx, dy); if (d < 330) per++; if (d < 92 + m.r) ch++; const f = dx * sx + dy * sy, a = Math.abs(dx * sy - dy * sx); if (f > 4 && f < 100 + m.r && a < m.r + 8) tp++; }
  const k = Math.min(1, dt * 6), quer = DEST.novo > 0 ? 0.95 : ch > 2 || tp ? 0.9 : per ? 0.55 : 0; DEST.op += (quer - DEST.op) * k; DEST.cheio += ((ch > 2 || tp ? 1 : 0) - DEST.cheio) * k;
  if (DEST.op > 0.03 && !(L.dragao > 0)) FX.mantas.anel(FX.H, L.x, L.y, (21 + Math.sin(t * 5) * 1.2 * DEST.cheio) * z, 5.5, { cor: '#ffd23c', cor2: '#fff6c9', op: DEST.op });
  const f = Math.max(DEST.cheio, DEST.novo > 0 ? 1 : 0); alfinete(txt, L.x, L.y, alto + 0.05 + (f > 0.05 ? Math.abs(Math.sin(t * 4.2)) * 0.12 * f : 0), 1 + 0.22 * f, f > 0.4, DEST.eu > 0 ? 'That\'s you!' : '');
}
/* um passo atrás: ninguém fica dentro do herói, sobretudo do lado da câmara */
export function espaco9(dt) {
  if (!M || M.parado || M.multi || DOIS || !DEST.on) return; const L = M.luis, sx = Math.sin(CAM.yaw), sy = Math.cos(CAM.yaw); if (L.dragao > 0) return;
  for (const m of M.monstros) { if (m.morto || m.dorme || !m.alerta || m.nasce > 0 || m.preso || chefao(m) || m.r > 40 || (m.acao && m.acao.fase === 'ativo') || m.alt > 6) continue; const dx = m.x - L.x, dy = m.y - L.y, d = Math.hypot(dx, dy) || 1, q = m.r + 27 + (dx * sx + dy * sy > 0 ? 12 : 0); if (d >= q) continue; const s = Math.min(q - d, 170 * dt); m.x += dx / d * s; m.y += dy / d * s; }
}
{ const a0 = avanca; avanca = dt => { a0(dt); if (estado === 'jogo' && !pausado && dt > 0) { espaco9(Math.min(dt, 0.05)); if (DEST.perto > 0 && !CENA.on) DEST.perto = Math.max(0, DEST.perto - Math.min(dt, 0.05)); } }; }
window.DEST3 = { DEST, chegaPerto }; void TAU; void U; void G; void lim;
