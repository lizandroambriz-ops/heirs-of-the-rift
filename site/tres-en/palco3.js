/* =====================================================================
   PALCO: um segundo sítio, para o que não se passa no mapa: a estrada da
   multidão, o duelo, a corrida, a capa e a escolha da personagem. Tem os
   seus próprios bonecos; o mundo fica guardado, à espera, tal como estava.
   ===================================================================== */
import { T, G } from './base.js';
import { CAM, ECRA, desenha } from './motor3.js';
import { LUZES, larga } from './formas.js';
import { Mantas } from './chao.js';
import { Fila } from './fila.js';
import { FX, passaGraos } from './efeitos3.js';
import { Vivos } from './vivos.js';
import { acabaCromos } from './coisas3.js';
import { MUNDO } from './mundo3.js';
import { pintaAr } from './ceu.js';
import { Tropel } from './tropel.js';
import { escondeMundo, V } from './vista.js';

export const PALCO = { id: '', d: null, F: null, V: null, T: null, mantas: null, g: null };
let antes = null;
/* Entra no palco id (se já lá estiver, não faz nada). faz(P) constrói o que fica parado e devolve o que quiser guardar */
export function entra(id, faz) {
  if (PALCO.id === id) return PALCO; if (PALCO.id) sai(); const P = PALCO; if (!P.F) { P.F = new Fila(G.cena); P.mantas = new Mantas(G.cena); P.V = new Vivos(G.cena); P.T = new Tropel(G.cena); }
  escondeMundo(true); antes = { F: FX.F, mantas: FX.mantas, H: FX.H, grao: FX.grao, anelM: FX.anelM }; FX.F = P.F; FX.mantas = P.mantas; FX.H = () => 0; FX.grao = []; FX.anelM = null; for (const o of [P.F.g, P.mantas.g, P.V.g, P.T.g]) o.visible = true;
  P.g = new T.Group(); G.cena.add(P.g); P.id = id; CAM.cena = CAM.volta = null; LUZES.uFuro.value.set(0, 0, 0, 0); P.d = (faz && faz(P)) || {}; return P;
}
export function sai() {
  const P = PALCO; if (!P.id) return; P.id = ''; if (P.aoSair) { P.aoSair(); P.aoSair = null; } P.V.larga(); P.F.larga(); P.T.larga(); for (const o of P.g.children.slice()) larga(o); P.g.removeFromParent(); P.g = null; for (const o of [P.F.g, P.mantas.g, P.V.g, P.T.g]) o.visible = false; if (FX.anelM) FX.anelM.removeFromParent(); G.camara.clearViewOffset(); G.render.shadowMap.autoUpdate = true;
  Object.assign(FX, antes); antes = null; if (MUNDO.C) pintaAr(MUNDO.C, MUNDO.arOp || {}); V.teto = 40; CAM.corte = 1; if (Math.abs(G.camara.fov - CAM.fov0) > 0.01) { G.camara.fov = CAM.fov0; G.camara.updateProjectionMatrix(); }
}
export function comecaP(dt) { const P = PALCO; FX.q++; P.F.comeca(); P.mantas.comeca(); P.V.comeca(dt); P.V.teto = 40; P.T.comeca(); passaGraos(dt); return P; }
export function acabaP(dt) { const P = PALCO; P.V.acaba(dt); P.F.acaba(); P.mantas.acaba(); P.T.acaba(); acabaCromos(); if (FX.anelM && FX.anelUso !== FX.q) FX.anelM.visible = false; }
/* Põe a câmara do palco: onde está, para onde olha, abertura; (dx, dy) desloca a imagem no ecrã */
export function camaraP(de, para, fov, dx = 0, dy = 0) { const c = G.camara, f = fov || CAM.fov0; c.position.set(...de); if (Math.abs(c.fov - f) > 0.01) { c.fov = f; c.updateProjectionMatrix(); } if (dx || dy) c.setViewOffset(ECRA.W, ECRA.H, -dx, -dy, ECRA.W, ECRA.H); else if (c.view && c.view.enabled) c.clearViewOffset(); c.lookAt(...para); if (tremor > 0) { c.position.x += (Math.random() - 0.5) * tremor * 0.012; c.position.y += (Math.random() - 0.5) * tremor * 0.012; } c.updateMatrixWorld(); }
export { desenha };
