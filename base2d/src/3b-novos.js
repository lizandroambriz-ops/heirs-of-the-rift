/* =====================================================================
   3b. ARMAS, PODERES, O DRAGÃO E O LUÍS VISTO DE COSTAS
   ===================================================================== */

/* ---------- As armas na mão (o punho fica em 0,0) ---------- */
const ARTE_ARMA = {
  pistola: { pinta: () => {
    F('M-4 -3.4 L14 -4.4 V0.8 L5.4 1.2 C4 4 1.4 8.4 -2.6 9.4 L-6.8 7.4 C-4.4 4 -5 0 -4 -3.4Z', '#a4663a'); D('M5.4 1.2 C4 4 1.4 8.4 -2.6 9.4 L-4.4 8.6 C-1 6 1 3 1.4 0.4 L14 -1.4 V0.8Z', '#7d4a2c');
    F('M1 -7 H20 V-2 H1Z', '#c3ced9'); D('M1 -4 H20 V-2 H1Z', '#8fa0b0'); F('M18.4 -8.2 H22.6 V-0.8 H18.4Z', '#ffc22e'); F('M2 -7 L-0.6 -11.4 L5.6 -8.6Z', '#ffc22e'); e(8, -0.6, 1.5, 1.5, '#ffd84a');
  } },
  canhao: { pinta: () => {
    linha(-3, 5, -5.4, 12, '#7a4a35', 4.6); F('M-13 -8.4 H15 C18.4 -8.4 18.4 6.6 15 6.6 H-13 C-17.6 4 -17.6 -5.6 -13 -8.4Z', '#56607a'); D('M-15.6 0.6 H17 C17 4 16.4 6.6 15 6.6 H-13 C-15 5.4 -16 3 -15.6 0.6Z', '#3b4358');
    D('M-7.4 -8.4 h4 v15 h-4Z M5 -8.4 h4 v15 h-4Z', '#ffc22e'); F('M14.6 -10.4 H22.4 V8.6 H14.6Z', '#7b88a4'); D('M14.6 1 H22.4 V8.6 H14.6Z', '#56607a'); e(22.4, -0.9, 2.6, 7, TINTA); T('M-14 -6 C-19 -9 -18 -13 -14 -14', '#e8c08a', 2);
  } },
  arco: { pinta: () => { T('M4 -19 C18 -11 18 11 4 19', '#6fc7f2', 4.4); d('M6 -16.6 C15.6 -9 15.6 9 6 16.6', '#e9fbff', 1.7); d('M4 -19 L-4 0 L4 19', '#ffffff', 1.3); linha(-4, 0, 20, 0, '#e9fbff', 2.2); F('M19 -4 L27.6 0 L19 4Z', '#4ba3de'); } },
  bumerangue: { pinta: () => { F('M-2 -15 C2 -18.4 7.6 -16 8 -10.6 L9.4 2 C9 5 7 6.4 4.4 7.6 L-6 14.4 C-10.6 16.4 -14.4 12 -12 8 L-1.4 -0.4Z', '#ffb52e'); D('M8 -10.6 L9.4 2 C9 5 7 6.4 4.4 7.6 L-6 14.4 L-7.6 11 L4 1Z', '#d98414'); d('M-1.4 -11 L7.4 -9 M-9.4 6.6 L-5.4 12.6', '#e2503a', 3); } },
  machado: { cima: true, pinta: () => {
    linha(0, 9, 0, -33, '#8a5a3c', 4.4); F('M1.6 -36 C12 -46 25 -41 26.6 -29.6 C25 -18 12 -13.6 1.6 -21.4Z', '#cfd8e2'); D('M17 -40.6 C23 -38 26 -34 26.6 -29.6 C25 -20 17 -16 9 -17.4 C18 -21 21 -32 17 -40.6Z', '#93a0b6');
    F('M-1.6 -36 C-12 -46 -25 -41 -26.6 -29.6 C-25 -18 -12 -13.6 -1.6 -21.4Z', '#cfd8e2'); D('M-14 -40 C-20 -38.6 -25 -35 -26 -30 C-22 -33 -17 -34 -11 -33Z', '#f4f8fc'); F('M-5 -36.6 H5 V-20.6 H-5Z', '#ffc22e'); e(0, -28.6, 2.6, 2.6, '#e2503a'); E(0, 10, 2.4, 2.4, '#ffc22e');
  } },
};
/* Ícones para os botões e para a mochila, centrados em 0,0 e com uns 50 de lado */
const ESCALA_ARMA = { pistola: [1.5, -11, 3, -0.35], canhao: [1.24, -3, 2, -0.45], arco: [1.2, -11, 0, -0.5], bumerangue: [1.62, 1, 1.4, 0.2], machado: [0.98, 0, 14, 0.42] };
function iconeArma(a, lam) { if (a === 'espada') { grupo(-1, 11, 0.66, 0.92, 0.92, () => desenhaEspada(lam || LAMINAS[0])); return; } const [k, x, y, r] = ESCALA_ARMA[a]; grupo(x, y, r, k, k, ARTE_ARMA[a].pinta); }

const ESTRELA5 = (() => { let s = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 11.5 : 26, a = -Math.PI / 2 + i * Math.PI / 5; s += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; } return s + 'Z'; })();
const iconePoder = p => {
  if (ICONES_LONGE[p]) ICONES_LONGE[p](); else if (p === 'dragao') iconeDragao(J.corD);
  else if (p === 'terra') for (const [x, a, s] of [[-14, -0.35, 0.8], [13, 0.3, 0.86], [0, 0, 1.15]]) grupo(x, 18, a, s, s, () => { F('M-7 0 C-8 -14 -3 -26 3 -38 C5 -26 9 -12 7 0Z', '#c58a45'); D('M2 -34 L3 -38 C5 -26 9 -12 7 0 H2Z', '#96622a'); });
  else if (p === 'agua') { F('M0 -26 C9 -10 16 -2 16 8 C16 19 8 24 0 24 C-8 24 -16 19 -16 8 C-16 -2 -9 -10 0 -26Z', '#38a5ea'); D('M4 -18 C11 -7 16 0 16 8 C16 19 8 24 1 24 C10 14 10 0 4 -18Z', '#1f7fc0'); e(-6, 6, 4, 7, '#d6f5ff', 0.3); d('M0 -8 V8 M-7 -4 L7 4 M7 -4 L-7 4', '#ffffff', 2); }
  else if (p === 'sol') { g.save(); for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); F('M-5 -15 L0 -27 L5 -15Z', '#ff8a1f'); } g.restore(); E(0, 0, 15, 15, '#ffc022'); e(-4, -5, 6, 5, '#fff3a8'); }
  else if (p === 'raio') { F('M6 -27 L-15 4 H-2 L-8 26 L16 -7 H3Z', '#f2e14a'); D('M6 -27 L3 -7 H16 L-8 26 L-2 4 L2 -8Z', '#cdb41f'); }
  else if (p === 'escudo') { F(ESTRELA5, '#ffc022'); D('M0 -26 L6.8 -9.3 L24.7 -8 L10.9 3.6 L15.3 21 L0 11.5Z', '#f09a12'); if (!passe) for (const x of [-5, 5]) e(x, -1, 2.2, 4, TINTA); D('M-10 -10 L-3 -16 L-4 -9Z', '#fff6c9'); }
  else if (p === 'vento') { for (const [y, w, c] of [[-20, 24, '#bff5ea'], [-9, 18, '#8fe8d8'], [2, 12, '#5fd6c0'], [12, 7, '#3fb8a4'], [21, 3.4, '#2a9686']]) { E(y * 0.12, y, w, 6.4, c); e(y * 0.12 + w * 0.2, y + 1, w * 0.62, 2.4, 'rgba(20,90,84,.35)'); } }
  else if (p === 'clone') for (const [x, y, c] of [[9, -4, '#a9b8ff'], [-8, 5, '#ffffff']]) { F(`M${x - 13} 24 C${x - 13} ${y + 8} ${x + 13} ${y + 8} ${x + 13} 24Z`, c === '#ffffff' ? '#2d6fd2' : '#6f8cff'); E(x, y - 4, 11, 10.6, c === '#ffffff' ? '#b9774c' : c); F(`M${x - 12} ${y - 5} C${x - 13} ${y - 18} ${x + 13} ${y - 18} ${x + 12} ${y - 5} C${x + 5} ${y - 11} ${x - 5} ${y - 11} ${x - 12} ${y - 5}Z`, c === '#ffffff' ? '#2a1a1c' : '#5a6fd8'); if (!passe) for (const q of [-4, 4]) e(x + q, y - 3, 1.9, 2.6, TINTA); }
  else if (p === 'gigante') { F('M0 -27 L23 -3 H11 V24 H-11 V-3 H-23Z', '#6fd05a'); D('M0 -27 L23 -3 H11 V24 H1 V-3 L1 -26Z', '#439a33'); D('M-14 -6 L0 -20 L-2 -10 L-7 -5Z', '#dcffc9'); }
  else if (p === 'tempo') { E(0, 0, 24, 24, '#b07cf0'); e(0, 0, 18, 18, '#f6efff'); if (!passe) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; e(Math.cos(a) * 14.6, Math.sin(a) * 14.6, i % 3 ? 1 : 1.9, i % 3 ? 1 : 1.9, '#5b2f96'); } linha(0, 0, 0, -10.6, TINTA, 3.4); linha(0, 0, 7.4, 4.6, TINTA, 3.4); e(0, 0, 2.6, 2.6, '#ff2e7e'); } }
  else if (p === 'cura') { F('M0 24 C-32 5 -29 -22 -13 -23 C-5 -23 -1.6 -18 0 -13 C1.6 -18 5 -23 13 -23 C29 -22 32 5 0 24Z', '#ffc022'); D('M13 -23 C29 -22 32 5 0 24 C18 6 20 -10 13 -23Z', '#e8920f'); D('M-4 -9 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7Z', '#ff3f5e'); e(-14, -13, 4.6, 3.4, '#fff3bf', -0.6); }
  else if (p === 'meteoro') { if (!passe) for (const [w, c] of [[13, '#ff7fd0'], [7, '#ffd9f1']]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(20, -21); g.lineTo(-3, 5); g.stroke(); } else linha(20, -21, -3, 5, TINTA, 13); grupo(-6, 7, -0.3, 0.72, 0.72, () => { F(ESTRELA5, '#ffe27a'); D('M0 -26 L6.8 -9.3 L24.7 -8 L10.9 3.6 L15.3 21 L0 11.5Z', '#ffc022'); }); e(14, 14, 2.4, 2.4, '#fff'); e(-20, -16, 2, 2, '#fff'); }
  else if (p === 'soma') { for (const [x, h, c, c2] of [[-26, 14, '#7fe6d8', '#4fc3b4'], [-9, 26, '#3fcaba', '#1f9e90'], [8, 40, '#17a99b', '#0b7a70']]) { F(`M${x} 23 V${23 - h} H${x + 17} V23Z`, c); D(`M${x + 11} 23 V${23 - h} H${x + 17} V23Z`, c2); } F('M-21 -24 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8Z', '#ffffff'); }
  else if (p === 'sopro') { F('M-2 26 C-20 24 -24 8 -15 -5 C-13 2 -9 3 -8 -1 C-10 -13 -2 -22 6 -28 C4 -17 12 -13 15 -4 C17 -7 17 -10 16 -13 C24 -2 24 22 -2 26Z', '#e2503a'); D('M-1 25 C-12 23 -14 12 -7 3 C-5 8 -2 8 -1 4 C-2 -4 3 -9 7 -12 C6 -4 13 1 12 11 C11 21 6 25 -1 25Z', '#ff9d2e'); D('M1 24 C-5 21 -5 14 0 9 C2 12 5 9 5 6 C10 13 9 22 1 24Z', '#fff0a3'); }
};

/* Fogo em leque: usa-se para o dragão e para o Luís. an = direção, arco = abertura, y0 = altura da boca */
function desenhaFogo(x, y, y0, an, arco, longo, t, cores) {
  const onda = (k, f) => 0.86 + 0.09 * Math.sin(t * 23 + k * 2.1 + f) + 0.07 * Math.sin(t * 37 + k * 4.7);
  for (const [i, cor] of cores.entries()) {
    const L2 = longo * [1, 0.8, 0.52][i], A2 = arco * [1, 0.74, 0.46][i] / 2, n = 11; g.fillStyle = cor; g.globalAlpha = [0.86, 0.92, 0.95][i]; g.beginPath(); g.moveTo(x, y - y0 + 4);
    for (let k = 0; k <= n; k++) { const a = an - A2 + 2 * A2 * k / n, r = L2 * onda(k, i) * (k === 0 || k === n ? 0.62 : k % 2 ? 1 : 0.86), r1 = L2 * 0.5, a1 = a - (k ? A2 / n : 0); g.quadraticCurveTo(x + Math.cos(a1) * r1, y - y0 * 0.5 + Math.sin(a1) * r1, x + Math.cos(a) * r, y - 8 + Math.sin(a) * r); }
    g.closePath(); g.fill();
  }
  g.globalAlpha = 0.9; for (let k = 0; k < 16; k++) { const q = (k / 16 + t * 1.9) % 1, a = an + Math.sin(k * 2.7 + t * 3) * arco * 0.46, r = 24 + q * (longo - 26), w = (3 + q * 11) * (0.8 + 0.2 * Math.sin(t * 31 + k)); e(x + Math.cos(a) * r, y - y0 * (1 - q) - 8 * q + Math.sin(a) * r, w, w, cores[k % 3]); } g.globalAlpha = 1;
}
const iconeMochila = () => { T('M-9 -14 C-9 -25 9 -25 9 -14', '#7d4a2c', 4.4); F('M-17 -10 C-17 -18 17 -18 17 -10 V14 C17 21 -17 21 -17 14Z', '#c9843a'); D('M6 -15.6 C13 -15 17 -13 17 -10 V14 C17 18 11 19.4 5 19.6Z', '#a4662a'); F('M-17 -9 C-10 -2 10 -2 17 -9 V-2 C10 6 -10 6 -17 -2Z', '#e0a050'); F('M-11 7 H11 V16 H-11Z', '#e0a050'); D('M3 7 H11 V16 H3Z', '#b8782f'); F('M-4 -1 H4 V6 H-4Z', '#ffc022'); };

/* ---------- O dragão inteiro: guarda da torre e raptor dos pais ---------- */
const TONS_DRAGAO = [['#e2503a', '#ffd9a8'], ['#3f9fe6', '#dff6ff'], ['#f0b61c', '#fff6c9']];
function dragaoG(t, o) {
  const [c, luz] = o.cor ? [o.cor, o.luz || '#fff0d0'] : TONS_DRAGAO[(o.tom || 0) % 3], c2 = mistura(c, '#1c0a18', 0.34), c3 = mistura(c, '#1c0a18', 0.55), voa = !!o.voa, s = Math.sin(t * 2), an = o.anda || 0, bate = Math.sin(t * (voa ? 6 : 2.2)) * (voa ? 0.42 : 0.1) + (o.fase === 'prep' ? -0.28 * (o.f || 0) : 0), fogo = o.fase === 'prep' && ['sopro', 'feixe', 'leque', 'roda'].includes(o.nome);
  // cauda
  const w = Math.sin(t * 2.4) * 5; T(`M12 -10 C34 -2 ${(48 + w * 0.4).toFixed(1)} -8 ${(46 + w).toFixed(1)} -30`, c2, 9); grupo(46 + w, -32, 0.2 + w * 0.03, 1, 1, () => { F('M-8 4 L0 -16 L9 4 L0 0Z', c3); });
  // asas
  for (const p of [-1, 1]) grupo(p * 14, -46, 0, p, 1, () => { g.rotate(bate); F('M-4 8 C2 -14 22 -34 54 -42 C50 -32 52 -24 62 -16 C51 -16 46 -10 47 2 C38 -4 29 -1 26 11 C17 5 7 7 -4 8Z', c3); D('M2 2 C12 -16 28 -30 52 -40 C44 -22 40 -8 45 1 C38 -4 29 -1 26 10 C24 -2 16 2 2 2Z', mistura(c, '#ffffff', 0.16)); d('M0 2 C14 -14 32 -30 54 -41 M12 -6 C24 -14 40 -18 58 -17 M10 0 C22 -4 34 -4 45 0', c3, 2.6); e(54, -42, 2.6, 2.6, luz); });
  // pernas
  for (const p of [-1, 1]) { const y = voa ? 4 : -Math.max(0, Math.sin(t * 7) * p) * 5 * an; F(`M${p * 13 - 9} -14 C${p * 13 - 12} ${-4 + y} ${p * 13 - 11} ${y} ${p * 13 - 10} ${y} H${p * 13 + 11} C${p * 13 + 12} ${-4 + y} ${p * 13 + 11} -10 ${p * 13 + 8} -15Z`, c2); D(`M${p * 13 - 9} ${y} l3 -5 l3 5 M${p * 13 - 2} ${y} l3 -5 l3 5 M${p * 13 + 5} ${y} l3 -5 l3 5Z`, luz); }
  g.save(); g.translate(0, s * 1.2);
  // corpo
  F('M-22 -9 C-29 -28 -21 -47 0 -47 C21 -47 29 -28 22 -9 C13 -1 -13 -1 -22 -9Z', c); D('M8 -46 C23 -43 28 -27 22 -9 C16 -4 8 -2.6 3 -2.8 C17 -14 18 -33 8 -46Z', c2);
  F('M-12 -6 C-17 -22 -12 -38 0 -38 C12 -38 17 -22 12 -6 C6 -2.6 -6 -2.6 -12 -6Z', luz); d('M-12.6 -12 C-4 -9 4 -9 12.6 -12 M-13.6 -20 C-4 -17 4 -17 13.6 -20 M-11.6 -28 C-4 -25.4 4 -25.4 11.6 -28', mistura(luz, c, 0.45), 2);
  for (const p of [-1, 1]) grupo(p * 20, -33, p * (0.35 + s * 0.05 + (o.fase === 'ativo' ? -0.5 : 0)), p, 1, () => { linha(0, 0, 7, 10, c2, 8); E(8, 11.6, 4.6, 4.6, c2); D('M4 15 l1.6 5 l2.4 -4 l1.8 4.6 l2 -5Z', luz); });
  // coleira mágica
  if (!o.livre) { F('M-15 -50 C-8 -43.6 8 -43.6 15 -50 L14.4 -42 C8 -36 -8 -36 -14.4 -42Z', '#6d6878'); D('M4 -45.6 C9 -46 12.6 -48 15 -50 L14.4 -42 C11 -39 7 -37.6 3 -37.4Z', '#4d4958'); E(0, -41, 4.6, 5, '#ff2e7e'); e(-1.4, -43, 1.5, 1.6, '#ffd3e4'); if (!passe) { g.globalAlpha = 0.25 + 0.2 * Math.sin(t * 5); e(0, -41, 10, 10, '#ff2e7e'); g.globalAlpha = 1; } }
  // cabeça
  g.translate(0, fogo ? -3 * (o.f || 0) : 0);
  for (const p of [-1, 1]) { F(`M${p * 9} -84 C${p * 13} -96 ${p * 22} -98 ${p * 21} -112 C${p * 33} -101 ${p * 28} -84 ${p * 17} -76Z`, luz); D(`M${p * 21} -112 C${p * 33} -101 ${p * 28} -84 ${p * 17} -76 L${p * 15} -79 C${p * 23} -88 ${p * 25} -100 ${p * 21} -112Z`, mistura(luz, c, 0.42)); F(`M${p * 18} -74 C${p * 28} -78 ${p * 35} -74 ${p * 38} -68 C${p * 32} -68 ${p * 32} -62 ${p * 26} -62 C${p * 22} -60 ${p * 18} -62 ${p * 17} -66Z`, c3); }
  F('M-20 -66 C-22 -82 -12 -89 0 -89 C12 -89 22 -82 20 -66 C20 -58 17 -51 11 -48.6 C5 -45.6 -5 -45.6 -11 -48.6 C-17 -51 -20 -58 -20 -66Z', c); D('M7 -88 C17 -85 21.6 -77 20 -66 C20 -58 17 -51 11 -48.6 C8 -47 5 -46.4 2 -46.3 C14 -56 15 -74 7 -88Z', c2);
  for (const [x, y] of [[-4, -90], [4, -90], [0, -93]]) F(`M${x - 4} ${y + 5} L${x} ${y - 5} L${x + 4} ${y + 5}Z`, c3);
  F('M-13 -58 C-13 -64 -7 -66 0 -66 C7 -66 13 -64 13 -58 C13 -51 8 -47 0 -47 C-8 -47 -13 -51 -13 -58Z', mistura(c, '#ffffff', 0.24)); for (const p of [-1, 1]) e(p * 4.6, -61, 1.7, 1.3, c3);
  if (!passe) {
    if (fogo || (o.fase === 'ativo' && o.nome === 'sopro')) { const ab = 4 + (o.f || 0) * 4; e(0, -53, 8.6, ab, '#3a0a14'); e(0, -52, 6, ab * 0.7, '#ff7a1f'); e(0, -51.4, 3.2, ab * 0.4, '#fff0a3'); }
    else if (o.humor === 'raiva') { g.fillStyle = '#3a0a14'; g.beginPath(); g.moveTo(-10, -56); g.quadraticCurveTo(0, -52, 10, -56); g.quadraticCurveTo(7, -48.6, 0, -48.6); g.quadraticCurveTo(-7, -48.6, -10, -56); g.fill(); g.fillStyle = '#fff'; g.beginPath(); for (const x of [-7, -2.4, 2.4, 7]) { const y = -55.4 + (1 - Math.abs(x) / 10) * 1.5; g.moveTo(x - 1.9, y); g.lineTo(x, y + 4); g.lineTo(x + 1.9, y); } g.fill(); }
    else d(o.humor === 'medo' ? 'M-5 -51 C-2 -54 2 -54 5 -51' : 'M-7 -54.6 C-3 -51 3 -51 7 -54.6', c3, 2.2);
  }
  olhos(0, -73, 8.6, 4.8, o, c); g.restore();
}
/* A gaiola voadora onde os dragões prenderam os pais */
function gaiola(t, o) {
  const abre = o.aberta || 0; F('M-44 4 V-5 H44 V4 C24 12 -24 12 -44 4Z', '#6d6878'); D('M6 -5 H44 V4 C32 8.6 18 10 6 10.2Z', '#4d4958');
  if (!abre) { const q = passe; grupo(-17, -5, 0, 0.92, 0.92, () => gente(t, { quem: 'mae', humor: o.humor || 'calmo', ox: 0.5, oy: 0.1, vira: 1 })); grupo(18, -5, 0, -0.95, 0.95, () => gente(t + 2, { quem: 'pai', humor: o.humor || 'calmo', ox: 0.5, oy: 0.1, vira: 1 })); passe = q; }
  for (const x of abre ? [-40, 40] : [-40, -26.6, -13.3, 0, 13.3, 26.6, 40]) linha(x, -2, x, -62, '#a9b2c4', 3.4);
  F('M-46 -60 C-32 -86 32 -86 46 -60 L43 -54 H-43Z', '#8791a6'); D('M8 -79 C24 -78 38 -73 46 -60 L43 -54 H14Z', '#626c80'); E(0, -83, 6.4, 6.4, '#a9b2c4'); e(0, -83, 3, 3, TINTA); E(0, -58, 5.4, 6, '#ff2e7e'); e(-1.6, -60, 1.6, 1.8, '#ffd3e4');
}
/* O Luís visto de costas, a correr pela estrada (só na multidão) */
function luisCostas(t, o) {
  const c = paleta(o.h, o.prata), nv = o.patamar || 0, s = Math.sin(t), k = o.anda === undefined ? 1 : o.anda, pulo = Math.abs(Math.cos(t)) * 2.6 * k, Ar = ARTE_ARMA[o.arma];
  for (const p of [-1, 1]) { const y = Math.max(0, s * p) * 7 * k; linha(p * 4, -11 - pulo, p * 4.4, -4 - y, c.calca, 5.6); E(p * 4.4, -2.4 - y, 4.6, 3.4, c.bota); }
  g.save(); g.translate(0, -pulo);
  const mao = [12.4, -22 + (o.coice || 0) * 4]; linha(-8, -21, -12, -13 + s * 3 * k, c.roupa2, 4.8); E(-12, -12 + s * 3 * k, 2.7, 2.7, c.pele2);
  if (Ar) grupo(mao[0], mao[1], Ar.cima ? 0.12 : -Math.PI / 2, 1, 1, Ar.pinta); else { const L = o.espada || LAMINAS[0]; grupo(mao[0], mao[1], 0.12 + (o.coice || 0) * 1.6, 1.12, 1.12, () => { F('M-1.9 -4 L-2.4 -23 L0 -28 L2.4 -23 L1.9 -4Z', L.lamina); D('M0 -28 L2.4 -23 L1.9 -4 L0 -4Z', L.sombra); F('M-6 -4.6 h12 v2.8 h-12Z', L.punho); linha(0, -1, 0, 3, L.cabo, 2.6); }); }
  linha(8, -21, mao[0], mao[1] + 1, c.roupa, 4.8); E(mao[0], mao[1] + 1, 2.8, 2.8, c.pele);
  F('M-9 -24 C-10 -16 -10.4 -11 -10 -8 C-4 -6 4 -6 10 -8 C10.4 -11 10 -16 9 -24Z', nv > 2 ? '#f4c653' : nv > 1 ? '#aeb9cb' : c.roupa);
  const v = Math.sin(t * 0.9) * 2, cl = nv ? 3 : 7; F(`M-8.4 -25 C-12 -16 ${(-14 + v).toFixed(1)} -10 ${(-13.4 + v).toFixed(1)} ${-cl} L${(-6 + v).toFixed(1)} ${-cl - 2.4} L${(v * 0.8).toFixed(1)} ${-cl + 1} L${(6.4 + v).toFixed(1)} ${-cl - 2.4} L${(13.4 + v * 0.5).toFixed(1)} ${-cl} C${(14 + v * 0.5).toFixed(1)} -10 12 -16 8.4 -25Z`, c.capa); D(`M2 -25 L8.4 -25 C12 -16 ${(14 + v * 0.5).toFixed(1)} -10 ${(13.4 + v * 0.5).toFixed(1)} ${-cl} L${(6.4 + v).toFixed(1)} ${-cl - 2.4} C8 -12 6 -19 2 -25Z`, c.capa2);
  F('M-9.4 -26.6 C-5 -23 5 -23 9.4 -26.6 C9.6 -23 7 -20.4 0 -20 C-7 -20.4 -9.6 -23 -9.4 -26.6Z', c.capa);
  if (nv > 0) for (const p of [-1, 1]) { E(p * 9.6, -23.4, 4.6, 4, nv > 2 ? '#ffd97a' : '#c5cedd'); e(p * 9.6 - 1, -24.8, 2, 1.2, '#eef3fa'); }
  for (const p of [-1, 1]) E(p * 11, -34, 2.6, 3.4, p < 0 ? c.pele2 : c.pele); E(0, -35.5, 11.4, 11, c.pele2);
  cabeloCostas(c, t); if (nv > 2 && !o.prata) D('M-12.4 -42 C-6 -45 6 -45 12.4 -42 L12.2 -39 C6 -42 -6 -42 -12.2 -39Z', '#ffd45a');
  g.restore();
}
