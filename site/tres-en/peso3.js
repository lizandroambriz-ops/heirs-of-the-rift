/* =====================================================================
   PESO: as lutas com mais força. Cada golpe abre uma estrela no sítio onde
   bateu e dá um empurrão à câmara; o último inimigo de um grupo e os chefes
   caem em câmara lenta. As regras não mudam: só muda o que se vê e o tempo.
   ===================================================================== */
import { G, TAU, lim, lerp } from './base.js';
import { U } from './chao.js';
import { FX, OUTROS } from './efeitos3.js';
import { alto3, semCor } from './vivos.js';
import { CAM } from './motor3.js';
import { FORMAS } from './formas.js';

export const PESO = { lento: 0, k: 1, soco: 0, sx: 0, sz: 0, zoom: 0 };
/* a estrela do golpe: bicos brancos e da cor da arma, sempre virada para quem olha */
const ESTRELA = n => m => { for (let i = 0; i < n; i++) { const a = i / n * TAU + (i % 2) * 0.2, L = i % 2 ? 0.55 : 1; m.junta(FORMAS.gema(), [Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.5, 0], [0.1, L * 0.62, 0.05], i % 2 ? '#ffe27a' : '#ffffff', { r: [0, 0, a - Math.PI / 2], luz: 1, fino: 1 }); } m.esf(0, 0, 0, [0.26, 0.26, 0.1], '#ffffff', { luz: 1, fino: 1 }); };
OUTROS.embate = (q, f, X, Y, Z) => { const k = q.r * (f < 0.3 ? 0.5 + f * 2.2 : 1.16 * (1 - (f - 0.3) * 1.15)), c = CAM; if (k <= 0.03) return; FX.F.usa('fx.embate' + (q.forte ? 1 : 0), ESTRELA(q.forte ? 14 : 9), X, Y + q.h, Z, c.yaw, [k, k, k], { rx: -c.pitch * 0.9, tinta: 0, sombra: false, rz: q.g }); if (q.forte && f < 0.6) FX.F.veu(X, Y + q.h, Z, q.r * (0.5 + f * 1.3), q.cor, 0.4 * (1 - f * 1.6)); };
const EL = { fogo: '#ff8a2e', agua: '#5fc8ff', terra: '#9adf5a', raio: '#ffe84a', luz: '#fff2b0' };
const golpe0 = REACOES.golpe; REACOES.golpe = ev => {
  golpe0(ev); const { m, forte, leve } = ev; if (leve || !M || !M.luis || estado !== 'jogo') return; const L = M.luis, dx = m.x - L.x, dy = m.y - L.y, n = Math.hypot(dx, dy) || 1, x = m.x - dx / n * m.r * 0.55, y = m.y - dy / n * m.r * 0.55, h = Math.min(2.6, alto3(m) * 0.55 + (m.alt || 0) * U), cor = L.dragao > 0 ? EL[L.corD] || EL.fogo : J.arma === 'espada' ? semCor().sombra || '#ffd24a' : '#ffd24a';
  enf('embate', x, y, forte ? 0.26 : 0.17, { r: (forte ? 1.25 : 0.72) * (m.r > 34 ? 1.35 : 1), h, g: Math.random() * TAU, forte, cor }); const q = enfs[enfs.length - 1]; if (q) { q.y3 = y; q.alto3 = 0; }
  const N9 = forte ? 9 : 4; for (let i = 0; i < N9; i++) { const a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.5, v = (forte ? 5.5 : 3.6) * (0.5 + Math.random()); FX.grao.push({ x: x * U, y: FX.H(x, y) + h, z: y * U, vx: Math.cos(a) * v, vy: 1.2 + Math.random() * 2.6, vz: Math.sin(a) * v, t: 0, d: 0.3 + Math.random() * 0.25, r: 0.07 + Math.random() * 0.06, c: i % 2 ? '#ffffff' : cor, p: 9 }); }
  PESO.soco = Math.max(PESO.soco, forte ? 1 : 0.42); PESO.sx = dx / n; PESO.sz = dy / n; if (forte) PESO.zoom = 1;
};
/* um chefe caído merece ser visto: câmara lenta e a imagem aproxima-se um instante */
const vitoria0 = REACOES.vitoria; REACOES.vitoria = ev => { vitoria0(ev); const m = ev.m; if (estado !== 'jogo' || !M || !m || !(m.chefe || m.tenente)) return; PESO.lento = 0.9; PESO.zoom = 2.4; PESO.soco = 1; PESO.chefe = 1; clarao = Math.min(clarao, 0.5); };
/* câmara lenta: o último de um grupo ou um chefe */
let grupo = 0; export function passaPeso(dt) {
  if (estado !== 'jogo' || !M || conversa || M.parado && !PESO.chefe) { PESO.lento = PESO.chefe = 0; PESO.k = 1; grupo = 0; PESO.soco = PESO.zoom = 0; acertaCam(G.camara); return dt; } let n = 0; const L = M.luis; for (const m of M.monstros) if (m.alerta && !m.amigo && Math.hypot(m.x - L.x, m.y - L.y) < 420) n++; if (n > grupo) grupo = n; if (!n && grupo > 2 && PESO.soco > 0.2) { PESO.lento = 0.5; PESO.zoom = 1.6; grupo = 0; } else if (!n && PESO.soco <= 0.2) grupo = 0;
  if (PESO.lento > 0) { clarao = Math.max(0, clarao - dt * 2.2); PESO.lento -= dt; if (PESO.lento <= 0) PESO.chefe = 0; } const k = PESO.lento > 0 ? 0.28 : 1; PESO.k = lerp(PESO.k, k, k < PESO.k ? 1 : Math.min(1, dt * 7)); PESO.soco *= Math.exp(-dt * 9); PESO.zoom *= Math.exp(-dt * 3.4); if (PESO.soco < 0.01) PESO.soco = 0; if (PESO.zoom < 0.01) PESO.zoom = 0; return dt * PESO.k;
}
/* o empurrão na câmara, chamado depois de ela estar no sítio */
export function socoCam(c) { if (!PESO.soco && !PESO.zoom) return; c.position.x += PESO.sx * PESO.soco * 0.2; c.position.z += PESO.sz * PESO.soco * 0.2; c.position.y -= PESO.soco * 0.05; if (PESO.zoom) { const f = lim(1 - PESO.zoom * 0.045, 0.85, 1), e = c.projectionMatrix.elements; e[0] /= f; e[5] /= f; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); PESO.mexeu = 1; } }
export function acertaCam(c) { if (PESO.mexeu) { PESO.mexeu = 0; c.updateProjectionMatrix(); } }
