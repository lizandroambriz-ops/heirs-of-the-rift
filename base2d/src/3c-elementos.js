/* =====================================================================
   3c. ELEMENTOS E O LUÍS TRANSFORMADO EM DRAGÃO
   ===================================================================== */

/* Cada símbolo tem a forma de fora e os pormenores. Serve para o canvas e para os cartões (SVG). */
const ARTE_ELEM = {
  fogo: ['M1 -13 C3 -7 10 -4 10 4 C10 10 5 13 0 13 C-6 13 -10 9.6 -10 4 C-10 0 -8 -3 -6 -5.4 C-5.4 -2 -4 -1 -2.4 -1 C-3.4 -6 -2 -10 1 -13Z', '#ff5a1f', [['M0 12 C-4.4 12 -5.6 8 -4 4.6 C-3 7 -1 7 -1 5 C-1 2 1 0.6 2 -1.6 C3 2.6 6 4 5.4 8 C4.8 11 2.4 12 0 12Z', '#ffd24a']]],
  agua: ['M0 -13 C5 -5 9.4 -1 9.4 5 C9.4 10 5 13 0 13 C-5 13 -9.4 10 -9.4 5 C-9.4 -1 -5 -5 0 -13Z', '#2f8fe0', [['M-5.4 3.6 C-6 8 -3 10.6 0 10.6 C-2.6 8.6 -3.6 6.4 -3.2 2.4Z', '#c9ecff']]],
  gelo: ['M0 -13.4 L3.2 -5.8 L11.4 -6.8 L6.6 0 L11.4 6.8 L3.2 5.8 L0 13.4 L-3.2 5.8 L-11.4 6.8 L-6.6 0 L-11.4 -6.8 L-3.2 -5.8Z', '#8fdcf7', [['M-0.9 -9.6 H0.9 V9.6 H-0.9Z M-8.7 -4 L-7.8 -5.6 L8.7 4 L7.8 5.6Z M7.8 -5.6 L8.7 -4 L-7.8 5.6 L-8.7 4Z', '#ffffff']]],
  terra: ['M-10.4 11 C-14 -4 -2 -13 12.4 -12 C13.4 2 6 13 -6 11.4 L-10 13.6Z', '#6bab34', [['M-9 11.6 C-6 3 0 -3.4 8 -8 C2 -1.6 -3 4 -6.6 11.4Z', '#dcf5a8']]],
  raio: ['M4.4 -13.4 L-8.4 2 H-1.2 L-4.4 13.4 L9 -4.2 H1.8Z', '#ffd21c', [['M4.4 -13.4 L-1 -3 L-6 1 H-8.4Z', '#fff6b0']]],
  sombra: ['M5.4 -12.4 C-6 -13 -12.6 -4 -10.4 4 C-8.4 12.4 2 15 9.4 9 C1 9.4 -4 4 -3 -3 C-2.4 -7 1 -11 5.4 -12.4Z', '#8a5cd0', [['M6 -5 L7.2 -2 L10.2 -0.8 L7.2 0.4 L6 3.4 L4.8 0.4 L1.8 -0.8 L4.8 -2Z', '#e6d4ff']]],
  luz: ['M0 -13.6 L3.4 -4.6 L9.6 -9.6 L4.8 -2.6 L13.6 0 L4.8 2.6 L9.6 9.6 L3.4 4.6 L0 13.6 L-3.4 4.6 L-9.6 9.6 L-4.8 2.6 L-13.6 0 L-4.8 -2.6 L-9.6 -9.6 L-3.4 -4.6Z', '#ff9be0', [['M0 -4.6 a4.6 4.6 0 1 0 .01 0Z', '#ffffff']]],
};
const iconeElem = el => { const a = ARTE_ELEM[el]; if (!a) return; F(a[0], a[1]); for (const [s, c] of a[2]) D(s, c); };
const svgElem = (el, tam) => { const a = ARTE_ELEM[el]; return a ? `<svg class="elS" viewBox="-17 -17 34 34" width="${tam || 26}" height="${tam || 26}" role="img" aria-label="${ELEM[el].nome}"><path d="${a[0]}" fill="${a[1]}" stroke="${TINTA}" stroke-width="4.6" stroke-linejoin="round" paint-order="stroke"/>${a[2].map(([s, c]) => `<path d="${s}" fill="${c}"/>`).join('')}</svg>` : ''; };
const marcaElem = (el, x, y, k) => { if (ARTE_ELEM[el]) poe(carimbo('elem.' + el, 36, 36, 18, () => iconeElem(el)), x, y, k || 0.8); };

/* Uma bolinha no canto do botão mostra o elemento */
const selo = (el, x, y, k) => { if (!el) return; grupo(x, y, 0, k, k, () => { e(0, 0, 17, 17, TINTA); iconeElem(el); }); };
const iconePoderE = p => { iconePoder(p); selo(p === 'dragao' ? { fogo: 'fogo', agua: 'agua', raio: 'raio', terra: 'terra', luz: 'luz' }[J.corD] : PODERES[p].elem, 19, 19, 0.72); };
const iconeArmaE = (a, lam) => { iconeArma(a, lam); selo(a === 'espada' ? elemEspada() : ARMAS[a].elem, 19, 19, 0.72); };
const listaE = l => l.map(q => `${svgElem(q, 21)} ${ELEM[q].nome.toLowerCase()}`).join(' e ');
/* «Forte contra o fogo. Fraco contra a água e o gelo.» */
const textoElem = el => (!el || !VENCE[el] ? '' : `<span class="elT"><b class="bom">Forte</b> contra ${listaE(VENCE[el])}<br><b class="mal">Fraco</b> contra ${listaE(PERDE[el])}</span>`);

/* O botão «Virar Dragão» e os três poderes de quando já é dragão */
const iconeDragao = el => { const [c, luz] = CORES_D[el || 'fogo'] || CORES_D.fogo; grupo(0, 25, 0, 0.47, 0.47, () => { const l = largLinha; largLinha = 8; dragaoG(1, { livre: 1, cor: c, luz, humor: 'raiva', ox: 0, oy: 0, vira: 1 }); largLinha = l; }); };
function iconePoderD(p, el) {
  const [c, luz] = CORES_D[el] || CORES_D.fogo, c2 = mistura(c, '#1c0a18', 0.25);
  if (p === 'sopro') { F('M-26 2 C-12 -4 -6 -24 24 -25 C16 -17 27 -13 25 -5 C20 -5 27 3 24 11 C19 8 22 18 13 21 C10 15 -10 20 -26 2Z', c); D('M-20 2 C-8 -2 -2 -15 15 -16 C10 -9 18 -6 16 0 C12 0 17 6 13 11 C8 8 -8 13 -20 2Z', mistura(c, '#ffffff', 0.45)); D('M-14 2 C-5 0 0 -7 8 -8 C5 -3 10 -1 8 3 C2 6 -6 7 -14 2Z', luz); }
  else if (p === 'rugido') { for (const [r, w, k] of [[25, 6, c2], [16.4, 6, c]]) { if (passe) { g.strokeStyle = corLinha; g.lineWidth = w + 5; } else { g.strokeStyle = k; g.lineWidth = w; } g.lineCap = 'round'; for (const s of [-1, 1]) { g.beginPath(); g.arc(0, 0, r, s > 0 ? -0.72 : Math.PI - 0.72, s > 0 ? 0.72 : Math.PI + 0.72); g.stroke(); } } F('M-9.6 -8 C-6 -15 6 -15 9.6 -8 C11 4 6 13 0 13 C-6 13 -11 4 -9.6 -8Z', luz); D('M-6 -5 C-3 -8 3 -8 6 -5 C7 3 4 9 0 9 C-4 9 -7 3 -6 -5Z', '#3a0a14'); D('M-6 -5 L-3 0 L-1 -6.4Z M6 -5 L3 0 L1 -6.4Z', '#ffffff'); }
  else { F('M-9 -27 H9 V-3 H20 L0 19 L-20 -3 H-9Z', c); D('M1 -27 H9 V-3 H20 L0 19Z', c2); for (const [x, y, r] of [[-22, 18, 0.5], [22, 18, -0.5], [-11, 25, 0.2], [11, 25, -0.2]]) grupo(x, y, r, 1, 1, () => F('M-3.4 4 L0 -7 L3.4 4Z', luz)); }
}

const iconeGarra = el => { const [c, luz] = CORES_D[el] || CORES_D.fogo; for (const [x, k] of [[-12, 0.84], [0, 1.06], [12, 0.84]]) grupo(x, -2, 0.22, k, k, () => { F('M-4 24 C-9 6 -5 -12 4 -27 C6 -10 7 8 3 24Z', luz); D('M4 -27 C6 -10 7 8 3 24 H0.4 C4 8 4 -8 4 -27Z', c); }); };

/* O dragão em que o Luís se transforma: o mesmo corpo, com o cachecol dele ao pescoço */
function dragaoLuis(t, o) {
  const [c, luz] = CORES_D[o.el] || CORES_D.fogo; dragaoG(t, { ...o, cor: c, luz, livre: 1, voa: 1 }); const v = Math.sin(t * 5) * 3;
  T(`M-13 -47 C-24 -44 ${-30 - v} -38 ${-38 - v} ${-41 + v}`, '#e39a12', 6.4); F('M-17 -52 C-9 -44.4 9 -44.4 17 -52 C18 -46 15 -41.6 10 -40 C4 -37.6 -4 -37.6 -10 -40 C-15 -41.6 -18 -46 -17 -52Z', '#ffc22e'); D('M-12 -42 C-5 -39 5 -39 12 -42 C6 -36.6 -6 -36.6 -12 -42Z', '#e39a12');
  if (o.rei) { F('M-12 -88 L-15 -101 L-7 -95 L0 -106 L7 -95 L15 -101 L12 -88 C5 -91 -5 -91 -12 -88Z', '#ffd23c'); D('M0 -106 L7 -95 L15 -101 L12 -88 C8 -89.6 4 -90.2 0 -90.3Z', '#e39a12'); e(0, -95, 2.2, 2.4, '#ff2e7e'); }
}
/* Visto de costas, para a estrada da multidão */
function dragaoCostas(t, o) {
  const [c, luz] = CORES_D[o.el] || CORES_D.fogo, c2 = mistura(c, '#1c0a18', 0.3), c3 = mistura(c, '#1c0a18', 0.52), bate = Math.sin(t * 0.9) * 0.4, s = Math.sin(t * 0.45) * 3;
  for (const p of [-1, 1]) grupo(p * 11, -42, 0, p, 1, () => { g.rotate(bate - 0.12); F('M-4 8 C2 -14 22 -34 56 -40 C52 -30 54 -22 64 -14 C53 -14 48 -8 49 4 C40 -2 31 1 28 13 C18 7 7 8 -4 8Z', c2); D('M2 3 C12 -14 28 -28 53 -38 C46 -20 42 -6 47 3 C40 -2 31 1 28 12 C25 0 16 3 2 3Z', c3); d('M0 3 C14 -12 32 -28 56 -39 M12 -5 C24 -12 42 -16 60 -15 M10 1 C22 -3 36 -2 47 2', c2, 2.6); e(56, -40, 2.6, 2.6, luz); });
  for (const p of [-1, 1]) F(`M${p * 8 - 5} -14 L${p * 9 - 4} 1 H${p * 9 + 7} L${p * 8 + 6} -14Z`, c2);
  F('M-20 -12 C-25 -30 -18 -48 0 -49 C18 -48 25 -30 20 -12 C12 -4 -12 -4 -20 -12Z', c); D('M7 -48 C20 -45 25 -29 20 -12 C15 -7 8 -5 2 -5.4 C14 -16 15 -34 7 -48Z', c2);
  for (const y of [-44, -33, -22]) F(`M-5 ${y + 6} L0 ${y - 5} L5 ${y + 6}Z`, c3);
  T(`M0 -12 C${s} -2 ${-s * 2} 6 ${s * 2.4} 15`, c, 10); grupo(s * 2.4, 17, 0, 1, 1, () => F('M-9 -1 L0 13 L9 -1 L0 3Z', c3));
  for (const p of [-1, 1]) { F(`M${p * 9} -80 C${p * 13} -92 ${p * 22} -94 ${p * 21} -108 C${p * 33} -97 ${p * 28} -80 ${p * 17} -72Z`, luz); F(`M${p * 17} -72 C${p * 27} -76 ${p * 34} -72 ${p * 37} -66 C${p * 31} -66 ${p * 31} -60 ${p * 25} -60 C${p * 21} -58 ${p * 17} -60 ${p * 16} -64Z`, c3); }
  F('M-19 -64 C-21 -80 -12 -87 0 -87 C12 -87 21 -80 19 -64 C19 -54 11 -47 0 -47 C-11 -47 -19 -54 -19 -64Z', c); D('M6 -86 C16 -83 20.6 -75 19 -64 C19 -55 12 -48 3 -47 C12 -57 13 -73 6 -86Z', c2); for (const y of [-80, -68, -57]) F(`M-4.6 ${y + 6} L0 ${y - 5} L4.6 ${y + 6}Z`, c3);
  F('M-16 -52 C-8 -45 8 -45 16 -52 C17 -45 13 -41 0 -40 C-13 -41 -17 -45 -16 -52Z', '#ffc22e');
}
