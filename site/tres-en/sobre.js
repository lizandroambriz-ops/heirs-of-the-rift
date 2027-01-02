/* =====================================================================
   SOBRE: tudo o que se escreve por cima do mundo 3D: números, nomes,
   letreiros, balões de fala, setas e a borda vermelha de quando dói.
   Usa a tela e os carimbos de letras do 2D.
   ===================================================================== */
import { G, TAU, lim as limT, lerp } from './base.js';
import { ECRA, CAM, noEcra } from './motor3.js';
import { U } from './chao.js';

const lista = []; let ALTO = () => 0;
export const poeAltura = fn => { ALTO = fn; };
/* Um texto preso a um sítio do mundo. (x, y) em pontos; alto em metros acima do chão */
export const rotulo = (txt, x, y, alto, tam, cor, k = 1, coroa, el) => { lista.push({ txt, x, y, alto, tam, cor, k, coroa, el }); };
/* o nível do herói: um alfinete azul com a ponta virada para a cabeça dele. forte = com beira dourada; eu = o que diz por cima («És tu!») */
export const alfinete = (txt, x, y, alto, k = 1, forte = false, eu = '') => { lista.push({ x, y, alto, k, heroi: 1, fn: () => {
  const w = 9 + String(txt).length * 6, h = 13, forma = e => { g.beginPath(); g.moveTo(-w - e + 6, -h - e); g.lineTo(w + e - 6, -h - e); g.quadraticCurveTo(w + e, -h - e, w + e, -h - e + 6); g.lineTo(w + e, h - 6); g.quadraticCurveTo(w + e, h + e * 0.6, w - 4, h + e * 0.8); g.lineTo(6 + e * 0.6, h + e * 0.9); g.lineTo(0, h + 9 + e * 1.4); g.lineTo(-6 - e * 0.6, h + e * 0.9); g.lineTo(-w + 4, h + e * 0.8); g.quadraticCurveTo(-w - e, h + e * 0.6, -w - e, h - 6); g.lineTo(-w - e, -h - e + 6); g.quadraticCurveTo(-w - e, -h - e, -w - e + 6, -h - e); g.closePath(); };
  g.save(); g.translate(0, -h - 3); if (forte) { forma(6.5); g.fillStyle = TINTA; g.fill(); forma(4.5); g.fillStyle = '#ffd23c'; g.fill(); } forma(2.6); g.fillStyle = TINTA; g.fill(); forma(0); g.fillStyle = '#2f72d8'; g.fill(); escreve(String(txt), 0, 0, 23, '#ffffff', 1); if (eu) escreve(eu, 0, -h - 21, 25, '#ffe27a', 1); g.restore();
} }); };
/* Um desenho qualquer preso a um sítio: fn(g) desenha à volta de (0,0), em pontos do ecrã */
export const desenhoEm = (x, y, alto, fn, k = 1) => { lista.push({ fn, x, y, alto, k }); };
export const limpaRotulos = () => { lista.length = 0; };
/* no jogo a dois a câmara está muito alta: aí as letras têm sempre o mesmo tamanho */
export const LETRA = { fixa: 0 };
export const escalaD = d => LETRA.fixa || limT(9.4 / Math.max(2, d), 0.52, 1.3);

export function limpaTela() { g = pincel; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, tela.width, tela.height); g.setTransform(DPR, 0, 0, DPR, 0, 0); passe = 0; g.lineJoin = 'round'; }
export function desenhaRotulos() {
  const E = LETRA.fixa ? ESC : Math.min(1.15, ESC), l = []; for (const q of lista) { const p = noEcra(q.x * U, ALTO(q.x, q.y) + q.alto, q.y * U); if (p.atras || p.x < -120 || p.x > ECRA.W + 120 || p.y < -60 || p.y > ECRA.H + 60 || p.d > (LETRA.fixa ? 60 : 34)) continue; l.push([p, q]); } l.sort((a, b) => b[0].d - a[0].d);
  for (const [p, q] of l) { const s = escalaD(p.d) * E; if (p.d > 26 && !LETRA.fixa) g.globalAlpha = limT((34 - p.d) / 8, 0, 1); if (q.fn) { g.save(); g.translate(p.x, p.y); g.scale(s * q.k, s * q.k); q.fn(g); g.restore(); } else { const lg = escreve(q.txt, p.x, p.y, q.tam, q.cor, q.k * s); if (q.el) marcaElem(q.el, p.x - lg / 2 - q.tam * 0.18 * s, p.y + q.tam * 0.56 * s, q.tam / 26 * s); if (q.coroa) grupo(p.x, p.y - q.tam * 0.62 * s, 0, 0.9 * s, 0.9 * s, () => { passe = 1; largLinha = 4; COROA(); passe = 0; COROA(); }); } g.globalAlpha = 1; } lista.length = 0;
}
/* ---------- Letreiros que sobem e desaparecem ---------- */
export function desenhaLetreiros() {
  for (const q of letreiros) { const f = 1 - q.vida / q.max, h = q.alto === undefined ? 1.5 : q.alto, p = noEcra(q.x * U, ALTO(q.x, q.y) + h, q.y * U); if (p.atras) continue; const s = (LETRA.fixa || limT(9.4 / Math.max(2, p.d), 0.62, 1.12)) * Math.min(1.15, ESC), larg = q.txt.length * q.tam * s * 0.27; let k = f < 0.12 ? 0.6 + f * 4 : 1.08; if (larg * 2 > ECRA.W - 16) k *= (ECRA.W - 16) / (larg * 2); g.globalAlpha = limT(q.vida * 3, 0, 1); escreve(q.txt, limT(p.x, Math.min(larg + 6, ECRA.W / 2), Math.max(ECRA.W - larg - 6, ECRA.W / 2)), limT(p.y, 60, ECRA.H - 40) - 40 * Math.sqrt(f), q.tam, q.cor, k * s); } g.globalAlpha = 1;
}
/* ---------- Balões: o que diz quem passa ---------- */
export function desenhaBaloes3() {
  if (!baloes.length) return; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 17px Grenze, Georgia, serif';
  for (const b of baloes) { if (b.p.fora || b.p.caido) continue; const p = noEcra(b.p.x * U, ALTO(b.p.x, b.p.y) + (b.p.quem === 'gigante' || b.p.q === 'gigante' ? 2.75 : 2.1), b.p.y * U); if (p.atras || p.d > 22) continue; const a = limT(b.vida * 4, 0, 1) * limT((b.max - b.vida) * 7, 0, 1), w = g.measureText(b.txt).width + 22, x = limT(p.x, w / 2 + 6, Math.max(w / 2 + 6, ECRA.W - w / 2 - 6)), y = p.y - 22; g.globalAlpha = a; g.fillStyle = TINTA; g.beginPath(); g.roundRect(x - w / 2 - 3, y - 17, w + 6, 34, 16); g.fill(); g.beginPath(); g.moveTo(p.x - 10, y + 13); g.lineTo(p.x, y + 27); g.lineTo(p.x + 10, y + 13); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x - w / 2, y - 14, w, 28, 13); g.fill(); g.beginPath(); g.moveTo(p.x - 6, y + 12); g.lineTo(p.x, y + 21); g.lineTo(p.x + 6, y + 12); g.fill(); g.fillStyle = TINTA; g.fillText(b.txt, x, y + 1); } g.globalAlpha = 1;
}
/* Os sinais por cima das pessoas («!», visto, prato vazio): os do 2D, no sítio certo */
export function desenhaSinais(t) { const l = marcas4; marcas4 = []; for (const [s, x, y, alto] of l) { const p = noEcra(x * U, ALTO(x, y) + (alto || 2.2), y * U); if (p.atras || p.d > 40) continue; const k = limT(9.4 / Math.max(2, p.d), 0.6, 1.25); marcas4 = [[s, 0, 0]]; g.save(); g.translate(p.x, p.y); g.scale(k, k); desenhaMarcas4(t); g.restore(); } marcas4 = []; }

/* ---------- Setas: para onde ir e de onde vem o perigo ----------
   Dentro do ecrã e longe, um bico a apontar para baixo; fora do ecrã, uma seta à beira */
/* Na aldeia, em sossego, há uma seta só: a da história. As outras coisas têm o seu sinal por cima da pessoa, e estão no mapa.
   A ordem: um ataque que aí vem (um aviso antigo, de quando já não há ataques, não conta); quem tem a história para contar; a Academia, o capítulo ou a fenda a seguir; e só depois o resto */
const PESO9 = ([, cor, txt]) => (txt === 'ataque' ? (podeAtacar() ? 0 : 6) : txt === 'Puzzles' ? 5 : cor === '#ffd84a' && txt !== 'mission' ? 1 : cor === '#cdb4ff' ? 2 : cor === '#ff9cc2' ? 3 : 4);
export const umaSeta = alvos => { if (alvos.length < 2 || !M || M.i >= 0 || M.lugar || M.academia || M.raide || M.treino) return alvos; const L = M.luis, d = o => Math.hypot(o.x - L.x, o.y - L.y); return [alvos.slice().sort((a, b) => PESO9(a) - PESO9(b) || d(a[0]) - d(b[0]))[0]]; };
/* os botões de lutar estão no canto de baixo, à direita: uma seta nunca fica por baixo deles */
let CANTO9 = null, tC9 = -9; const canto = () => { if (relogio - tC9 > 0.5 || relogio < tC9) { tC9 = relogio; CANTO9 = null; for (const b of document.querySelectorAll('#hud .acoes button')) { if (b.hidden) continue; const r = b.getBoundingClientRect(); if (!r.width) continue; CANTO9 = CANTO9 ? [Math.min(CANTO9[0], r.left), Math.min(CANTO9[1], r.top)] : [r.left, r.top]; } } return CANTO9; };
export function setas3(alvos) {
  alvos = umaSeta(alvos); const C9 = canto(), foge = (x, y) => (C9 && x > C9[0] - 22 && y > C9[1] - 26 ? C9[1] - 26 : y);
  const postas = [], c = Math.cos(CAM.yaw), s = Math.sin(CAM.yaw), L = M.luis, W1 = ECRA.W, H1 = ECRA.H, x0 = 34, x1 = W1 - 34, y0 = H1 < 480 ? 62 : dicaT > 0 ? 200 : 134, y1 = H1 - (ECRA.alto ? 40 : 30);
  for (const [o, cor, txt] of alvos) {
    const p = noEcra(o.x * U, ALTO(o.x, o.y) + 1.1, o.y * U), dx = (o.x - L.x) * U, dz = (o.y - L.y) * U, d = Math.hypot(dx, dz), q = Math.sin(relogio * 6) * 2.5; if (p.d > 0.5 && p.x > x0 - 8 && p.x < x1 + 8 && p.y > y0 - 60 && p.y < y1) {
      if (d < 6.5) continue; const t2 = noEcra(o.x * U, ALTO(o.x, o.y) + 2.6, o.y * U), k = limT(12 / d, 0.62, 1), y = foge(t2.x, Math.max(y0 - 40, t2.y)) + q; if (postas.some(z => Math.hypot(z[0] - t2.x, z[1] - y) < 40)) continue; postas.push([t2.x, y]); bico(t2.x, y, Math.PI / 2, cor, k); if (txt) numeroCena(txt, limT(t2.x, 40, W1 - 40), y - 26 * k, 16, cor); continue; }
    const rx = dx * c - dz * s, fz = dx * s + dz * c, n = Math.hypot(rx, fz) || 1, ux = rx / n, uy = fz / n, cx = W1 / 2, cy = (y0 + y1) / 2, k = Math.min((x1 - x0) / 2 / Math.abs(ux || 1e-3), (y1 - y0) / 2 / Math.abs(uy || 1e-3)), x = cx + ux * k, y = foge(x, cy + uy * k), an = Math.atan2(uy, ux); if (postas.some(z => Math.hypot(z[0] - x, z[1] - y) < 46)) continue; postas.push([x, y]); bico(x + Math.cos(an) * q, y + Math.sin(an) * q, an, cor, 1);
    if (txt) { g.font = '800 17px Grenze, Georgia, serif'; const w = g.measureText(txt).width / 2 + 6; numeroCena(txt, limT(x - Math.cos(an) * (18 + w), w + 4, W1 - w - 4), y - Math.sin(an) * 26, 17, cor); }
  }
}
function bico(x, y, an, cor, k) { g.save(); g.translate(x, y); g.rotate(an); g.scale(k, k); g.fillStyle = cor; g.strokeStyle = TINTA; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(15, 0); g.lineTo(-8, -13); g.lineTo(-3, 0); g.lineTo(-8, 13); g.closePath(); g.stroke(); g.fill(); g.restore(); }
