/* =====================================================================
   3f. PERSONAGENS DA SEGUNDA PARTE: mar, tempestade, a Besta, os elementais
   e o Luís meio dragão
   ===================================================================== */
const prepD = o => (o.fase === 'prep' ? Math.min(1, (o.f || 0) * 1.5) : 0), ativoD = o => (o.fase === 'ativo' ? 1 : 0);

/* ---------- Fenda do Mar ---------- */
function caranguejo(t, o) {
  const s = Math.sin(t * 9) * (0.35 + (o.anda || 0)), pr = prepD(o), at = ativoD(o), b = Math.sin(t * 3) * 0.7;
  for (const p of [-1, 1]) for (const k of [0, 1, 2]) T(`M${p * (9 + k * 4)} -8 L${p * (17 + k * 4)} ${-13 + k * 3} L${p * (20 + k * 4 + s * (k % 2 ? 2 : -2))} ${-1 + k * 0.6}`, '#c4392c', 3.2);
  for (const p of [-1, 1]) grupo(p * (16 + pr * 5), -17 + b - pr * 9, p * (0.1 + pr * 0.22 - at * 0.7 + Math.sin(t * 3 + p) * 0.06), p, 1, () => { T('M-3 4 L6 -4', '#e8543a', 5); F('M3 -5 C0 -18 7 -27 16 -28 C12 -21 14 -17 18 -15 C18 -21 21 -25 25 -24 C28 -12 19 -1 7 0Z', '#ff7d50'); D('M18 -15 C18 -21 21 -25 25 -24 C28 -12 19 -1 7 0 C15 -4 19 -9 18 -15Z', '#d64e33'); e(8, -15, 2.4, 4, '#ffb596', 0.3); });
  for (const p of [-1, 1]) linha(p * 6, -24, p * 7, -33 + b, '#ff7d50', 3.4);
  F('M-21 -8 C-24 -21 -11 -28 0 -28 C11 -28 24 -21 21 -8 C15 -1 -15 -1 -21 -8Z', '#ff7d50'); D('M8 -27.2 C18 -25 23.4 -18 21 -8 C16 -2.6 7 -2.6 1 -2.7 C13 -8 16 -19 8 -27.2Z', '#d64e33'); D('M-20 -7 C-12 -2 12 -2 20 -7 C14 -10 -14 -10 -20 -7Z', '#ffd2a8');
  for (const [x, y, r] of [[-12, -21, 3], [-4, -24, 2.2], [13, -19, 2.4]]) e(x, y, r, r * 0.7, '#ffb596');
  olhos(0, -35 + b, 7, 4.6, o, '#ff7d50'); boca(0, -13, 9, o); suor(18, -32, t, o);
}
function alforreca(t, o) {
  const s = Math.sin(t * 3.2), y = -19 + s * 2.4, el = o.nome === 'descarga' ? prepD(o) : 0;
  for (const [x, f, c] of [[-11, 0, '#a85fd6'], [11, 3, '#a85fd6'], [-4, 1, '#f0b6ff'], [4, 2, '#f0b6ff']]) T(`M${x} ${y - 5} C${(x + Math.sin(t * 4 + f) * 5).toFixed(1)} ${y + 2} ${(x - Math.sin(t * 4 + f) * 6).toFixed(1)} ${y + 8} ${(x + Math.sin(t * 4 + f + 1) * 4).toFixed(1)} ${y + 16}`, c, 3.4);
  grupo(0, y, 0, 1 + s * 0.05 + el * 0.1, 1 - s * 0.05, () => {
    F('M-20 -4 C-24 -26 -11 -36 0 -36 C11 -36 24 -26 20 -4 C16 -8 13 0 9 -3 C6 -6 3 1 0 -2 C-3 1 -6 -6 -9 -3 C-13 0 -16 -8 -20 -4Z', '#d98af5'); D('M6 -35.2 C17 -32 23.4 -23 20 -4 C17.6 -6.4 15.4 -4.6 13 -2.8 C17 -16 15 -28 6 -35.2Z', '#b066de'); D('M-19 -8 C-8 -13 8 -13 19 -8 L20 -4 C16 -8 13 0 9 -3 C6 -6 3 1 0 -2 C-3 1 -6 -6 -9 -3 C-13 0 -16 -8 -20 -4Z', '#a85fd6');
    e(-9, -27, 5.4, 3.4, '#f8e2ff', -0.5); e(-2, -31.6, 2, 1.4, '#f8e2ff'); olhos(0, -18, 6.4, 4.2, o, '#d98af5'); boca(0, -10.6, 7, o);
  });
  if (el && !passe) for (let i = 0; i < 5; i++) { const a = i * 1.26 + t * 9; d(`M${Math.cos(a) * 18} ${y - 16 + Math.sin(a) * 16} l4 -4 l-1 5 l5 -3`, '#fff06a', 2.2); } suor(18, -48, t, o);
}
function tubarao(t, o) {
  const s = Math.sin(t * 8) * (o.anda || 0), pr = prepD(o), ab = o.humor === 'raiva' || pr ? 4 : 1.6;
  F(`M-11 -13 C-22 -13 -29 -19 ${-36 - s} -29 C-34 -18 -36 -9 ${-41 - s} -1 C-30 -4 -20 -4 -9 -5Z`, '#3a7197'); pernas(t, o, '#3a7197', '#1d3a4d', 6, 9);
  F('M-13 -40 L-30 -53 C-24 -55 -12 -56 -3 -53Z', '#3a7197');
  F('M-16 -6 C-21 -24 -18 -44 -4 -54 C5 -61 17 -59 25 -50 C30 -45 35 -42 40 -40 C35 -33 27 -31 21 -31 C22 -20 19 -10 14 -5 C4 -1 -9 -1 -16 -6Z', '#58a0cd'); D('M8 -6.4 C3 -14 4 -24 9 -33 C19 -33 31 -36 40 -40 C35 -33 27 -31 21 -31 C22 -20 19 -10 14 -5 C11 -3.8 8 -3 5 -2.6Z', '#eef6fb'); D('M-16 -6 C-21 -24 -18 -44 -4 -54 C-10 -40 -10 -20 -3 -2.4 C-8 -2.6 -13 -4 -16 -6Z', '#3f82ae');
  if (!passe) { g.fillStyle = '#5a1326'; g.beginPath(); g.moveTo(37, -39); g.quadraticCurveTo(25, -36, 12, -35); g.quadraticCurveTo(20, -35 + ab * 3, 34, -36); g.closePath(); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); for (const x of [15, 20, 25, 30]) { g.moveTo(x - 2.4, -36.4); g.lineTo(x, -31.6); g.lineTo(x + 2.4, -36.6); } g.fill(); }
  d('M1 -40 C-2 -36 -2 -32 1 -28 M-4 -40 C-7 -36 -7 -32 -4 -28', '#2f6487', 2); olhoMau(16, -46.6, 4, o, '#ffe27a');
  grupo(4, -23, braco(o, t, 0.55), 1, 1, () => { F('M-4 -4 C6 -6 15 -1 20 8 C12 9 2 6 -4 3Z', '#3f82ae'); }); D('M-15 -16 C-6 -12 8 -12 17 -15 L16 -10 C8 -7.6 -6 -7.6 -15 -11Z', '#c98a3a'); e(3, -11.4, 2.8, 2.8, '#ffd23c'); suor(10, -62, t, o);
}
function barbatana(t, o) {                                    // capitão pirata, com uma âncora
  const s = Math.sin(t * 8) * (o.anda || 0), roda = o.nome === 'gira' && o.fase === 'ativo'; if (roda) g.scale(Math.cos(t * 26) > 0 ? 1 : -1, 1);
  for (const p of [-1, 1]) { linha(p * 7, -14, p * 8 + s * p * 4, -5, '#2b2430', 9); E(p * 8 + s * p * 4 + 1.6, -3, 7, 4, '#1c1320'); }
  linha(-16, -38, -23, -23, '#1f5a78', 9); E(-23, -20, 5, 5, '#c08a68');
  F('M-19 -45 C-23 -30 -25 -12 -27 -4 L-14 -8 L0 -5 L14 -8 L25 -4 C24 -14 23 -30 19 -45 C10 -51 -10 -51 -19 -45Z', '#2a7396'); D('M7 -48.8 C12 -48.4 16 -47 19 -45 C23 -30 24 -14 25 -4 L14 -8 L6 -6.4 C14 -18 14 -36 7 -48.8Z', '#1b5470');
  F('M-6 -47 L7 -47 L10 -12 L-9 -12Z', '#efe6d4'); D('M-7.6 -30 h16.6 v4 h-17Z M-8.4 -21 h18 v4 h-18.4Z M-6.8 -39 h15 v4 h-15.4Z', '#d0304a'); D('M-22 -20 C-8 -15.6 8 -15.6 22.6 -20 L22 -14 C8 -10 -8 -10 -22.4 -14Z', '#1c1320'); F('M-5 -20 h10 v8 h-10Z', '#ffc22e');
  F('M-20 -47 C-10 -41 10 -41 20 -47 C21 -41 14 -36 0 -36 C-14 -36 -21 -41 -20 -47Z', '#d0304a');
  F('M-14 -54 C-16 -68 -7 -74 1 -73 C11 -72 16 -64 14 -53 C10 -45 -10 -44 -14 -54Z', '#3b3550'); D('M4 -72.8 C13 -70 16 -63 14 -53 C12.6 -50 9 -47.8 6 -47 C11 -54 10 -66 4 -72.8Z', '#2a2640');
  F('M-5 -60 C1 -66 9 -65 13 -60 C18 -57 23 -53 28 -46 C20 -48 14 -47.6 9 -48 C2 -47.6 -5 -52 -5 -60Z', '#efe6d4'); D('M14 -55 C19 -52 24 -49 28 -46 C20 -48 14 -47.6 9 -48 C12 -50 13.4 -52.4 14 -55Z', '#c9b99c'); olhoMau(5.6, -57, 4.2, o, '#5fe0ff');
  F('M-23 -65 C-12 -73 14 -73 25 -64 C18 -61 -14 -61 -23 -65Z', '#1b3f55'); F('M-17 -66 C-17 -78 -4 -83 -1 -96 C10 -88 17 -78 18 -66 C8 -69 -8 -69 -17 -66Z', '#3a7197'); D('M-1 -96 C10 -88 17 -78 18 -66 C13 -67.4 8 -68 4 -68.2 C8 -78 6 -88 -1 -96Z', '#28546f'); d('M-10 -70 C-6 -74 -2 -78 0 -84', '#28546f', 2); e(1, -67, 3, 3, '#ffc22e');
  grupo(16, -38, roda ? 1.4 : braco(o, t, 0.3), 1, 1, () => { linha(0, 0, 13, 7, '#1f5a78', 9); grupo(15, 8, 0.9, 1, 1, DESENHO_ANCORA); E(15, 8, 5, 5, '#c08a68'); });
}
const DESENHO_ANCORA = () => { linha(0, 9, 0, -36, '#8fa0b0', 5.4); T('M-9 -10 H9', '#8fa0b0', 4.4); E(0, 12, 4.4, 4.4, '#c3ced9'); e(0, 12, 2, 2, TINTA); F('M-22 -30 C-19 -44 -9 -48 0 -48 C9 -48 19 -44 22 -30 L16 -33 C12 -39 6 -41 0 -41 C-6 -41 -12 -39 -16 -33Z', '#c3ced9'); D('M4 -47.8 C12 -47 19.6 -42 22 -30 L16 -33 C13 -37.6 9 -40 4 -40.8Z', '#8fa0b0'); F('M-26 -28 L-19 -40 L-13 -29Z', '#c3ced9'); F('M26 -28 L19 -40 L13 -29Z', '#8fa0b0'); };
function kraken(t, o) {
  const s = Math.sin(t * 1.8), rai = o.humor === 'raiva', pr = prepD(o), c = '#a653cf', c2 = '#7b35a6', ven = '#f3b6ff';
  for (const [x, w, f, k] of [[-20, -1, 0, 1], [20, 1, 1.4, 1], [-12, -1, 2.6, 0.7], [12, 1, 3.8, 0.7]]) { const q = Math.sin(t * 2.1 + f) * 5, x2 = x + w * 22 * k, y2 = -22 - q - pr * 16; T(`M${x * 0.6} -10 C${x + w * 6} 0 ${x2 + w * 8} 0 ${x2} ${y2.toFixed(1)}`, c2, 8.4); E(x2, y2 - 1, 4.6, 5.4, c2); }
  F('M-20 -10 C-35 -34 -23 -66 0 -66 C23 -66 35 -34 20 -10 C12 -3 -12 -3 -20 -10Z', c); D('M7 -65 C26 -60 33 -33 20 -10 C15 -5.6 8 -4.4 2 -4.2 C18 -20 20 -48 7 -65Z', c2); D('M-21 -42 C-20 -54 -11 -61 -2 -62 C-10 -57 -15 -50 -17 -40Z', '#c987ea'); for (const [x, y, r] of [[-3, -56, 3.4], [7, -58, 2.4], [13, -50, 3]]) e(x, y, r, r * 0.8, ven);
  F('M-12 -62 L-15 -77 L-7 -70 L0 -81 L7 -70 L15 -77 L12 -62 C5 -66 -5 -66 -12 -62Z', '#ffc22e'); D('M0 -81 L7 -70 L15 -77 L12 -62 C8 -64.4 4 -65 0 -65Z', '#d18f14'); e(0, -68, 2.4, 2.6, '#ff2e7e');
  if (!passe) {
    if (o.humor === 'dorme') { for (const x of [-10, 10]) d(`M${x - 6} -33 q6 5 12 0`, '#3a1550', 2.6); }
    else for (const x of [-10, 10]) { e(x, -34, 8, 8.6, TINTA); e(x, -34, 6.8, 7.4, '#ffe27a'); e(x + (o.ox || 0) * 2.4, -34 + (o.oy || 0) * 2.4, 2, 5.4, TINTA); if (rai) linha(x - 8 * Math.sign(x), -39, x + 8 * Math.sign(x), -44, '#3a1550', 3.4); }
    const ab = rai ? 7 + s : 4; g.fillStyle = '#3a0f4a'; g.beginPath(); g.moveTo(-9, -21); g.quadraticCurveTo(0, -25, 9, -21); g.quadraticCurveTo(6, -21 + ab * 1.5, 0, -20 + ab * 1.5); g.quadraticCurveTo(-6, -21 + ab * 1.5, -9, -21); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-6, -22.4); g.lineTo(-3.4, -17); g.lineTo(-1, -23); g.moveTo(1, -23); g.lineTo(3.4, -17); g.lineTo(6, -22.4); g.fill();
  }
  for (const [x, w, f] of [[-17, -1, 0.7], [17, 1, 2], [-6, -1, 3.2], [6, 1, 4.6]]) { const q = Math.sin(t * 2.4 + f) * 4, x2 = x + w * 15; T(`M${x * 0.8} -9 C${x} 2 ${x2} 5 ${(x2 + w * 6).toFixed(1)} ${(-3 + q).toFixed(1)}`, c, 7.4); if (!passe) for (const k of [0.45, 0.72, 0.95]) e(x * 0.85 + (x2 - x * 0.7) * k, -2 + k * 1.6 + (k > 0.9 ? q * 0.6 : 0), 1.7, 1.4, ven); }
}

/* ---------- Fenda da Tempestade ---------- */
const PATH_CENTELHA = (() => { let s = ''; for (let i = 0; i < 16; i++) { const r = i % 2 ? 13.5 : i % 4 ? 20 : 24, a = -Math.PI / 2 + i * Math.PI / 8; s += `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; } return s + 'Z'; })();
function centelha(t, o) {
  const b = Math.abs(Math.sin(t * 6)) * 4, y = -20 - b; for (const p of [-1, 1]) linha(p * 6, y + 13, p * (7 + Math.sin(t * 12) * p * 2), -2, '#c98312', 3.4);
  if (!passe) { g.globalAlpha = 0.3; e(0, y, 27 + Math.sin(t * 21) * 3, 27, '#fff06a'); g.globalAlpha = 1; }
  grupo(0, y, Math.sin(t * 5) * 0.16, 1, 1, () => { F(PATH_CENTELHA, '#ffdc3f'); D('M4 -14 L9 -18 L12.5 -5 L24 0 L12.5 5 L14 14 L5 12.5 L0 24 L-3 14 C9 9 12 -3 4 -14Z', '#f2ab1d'); e(-6, -7, 5, 3.4, '#fff9d0', -0.6); }); olhos(0, y - 1, 5.8, 4.1, o, '#ffdc3f'); boca(0, y + 6.6, 7.4, o);
  if (!passe && Math.sin(t * 17) > 0) for (const p of [-1, 1]) d(`M${p * 23} ${y - 12} l${p * 4} 5 l${-p * 4} 2 l${p * 5} 6`, '#fffbe0', 2.2); suor(20, y - 14, t, o);
}
function aguia(t, o) {
  const s = Math.sin(t * 9), pr = prepD(o), y = -6 + s * 2;
  for (const p of [-1, 1]) grupo(p * 8, -25 + y, 0, p, 1, () => { g.rotate(-0.16 + s * 0.42 - pr * 0.4); F('M-4 -3 C8 -16 25 -22 43 -19 L34 -13 L41 -8 L30 -5 L34 2 L22 0 L21 7 C12 8 3 7 -4 4Z', '#4a6cba'); D('M-2 4 C10 0 20 -5 34 2 L22 0 L21 7 C12 8 3 7 -2 4Z', '#2f4b93'); d('M6 -4 L15 -11 L14 -5 L27 -13', '#ffe27a', 2.8); });
  F(`M-6 ${-13 + y} L-11 ${1 + y} L-4 ${-3 + y} L0 ${4 + y} L4 ${-3 + y} L11 ${1 + y} L6 ${-13 + y}Z`, '#2f4b93'); F(`M-11 ${-29 + y} C-13 ${-16 + y} -7 ${-8 + y} 0 ${-8 + y} C7 ${-8 + y} 13 ${-16 + y} 11 ${-29 + y}Z`, '#5b80cf'); D(`M4 ${-29 + y} L11 ${-29 + y} C13 ${-16 + y} 7 ${-8 + y} 1 ${-8 + y} C7 ${-14 + y} 7 ${-22 + y} 4 ${-29 + y}Z`, '#3f60ab'); D(`M-6 ${-24 + y} q3 4 6 0 q3 4 6 0 M-4 ${-17 + y} q2 3 4 0 q2 3 4 0`, '#e6eefc'); d(`M-6 ${-23 + y} q3 4 6 0 q3 4 6 0 M-4 ${-16 + y} q2 3 4 0 q2 3 4 0`, '#dbe6fb', 1.8);
  for (const p of [-1, 1]) d(`M${p * 4} ${-7 + y} v5 m0 0 l-2.4 2.4 m2.4 -2.4 l2.4 2.4`, '#ffb52e', 2);
  F(`M-7 ${-43 + y} L-16 ${-50 + y} L-5 ${-49 + y} L-6 ${-59 + y} L3 ${-50 + y} L8 ${-56 + y} L9 ${-43 + y}Z`, '#ffe27a'); E(1, -36 + y, 11, 10, '#f6f8fc'); D(`M5 ${-45 + y} C10 ${-43 + y} 12 ${-40 + y} 12 ${-36 + y} C12 ${-31 + y} 8 ${-27 + y} 3 ${-26 + y} C7 ${-32 + y} 8 ${-39 + y} 5 ${-45 + y}Z`, '#cfd9ea'); F(`M8 ${-39 + y} C15 ${-41 + y} 20 ${-37 + y} 19 ${-30 + y} C16 ${-33 + y} 12 ${-33 + y} 8 ${-32 + y}Z`, '#ffb52e'); olhoMau(5, -38 + y, 3.6, o, '#ff8a1f'); suor(14, -52, t, o);
}
function armadura(t, o) {                                     // uma armadura vazia, cheia de relâmpagos
  const s = Math.sin(t * 7) * (o.anda || 0), c = '#5a6fae', c2 = '#3d4e85', our = '#ffc22e';
  for (const p of [-1, 1]) { const x = p * 7 + s * p * 4, y = -Math.max(0, s * p) * 4; F(`M${x - 6} -14 L${x - 6} ${-4 + y} L${x - 7} ${1 + y} H${x + 8} L${x + 6} ${-5 + y} L${x + 6} -14Z`, c2); }
  F('M-16 -40 C-19 -28 -16 -16 -12 -10 C-4 -6 5 -6 12 -10 C17 -16 19 -28 16 -40 C6 -46 -6 -46 -16 -40Z', c); D('M5 -44 C9 -43.6 13 -42 16 -40 C19 -28 17 -16 12 -10 C9 -8.4 6 -7.4 3 -7.2 C11 -18 12 -33 5 -44Z', c2); F('M2 -37 L-7 -24 H-1 L-4 -13 L7 -27 H1Z', '#fff06a'); D('M-13 -14 C-4 -10 5 -10 13.4 -14 L12 -10 C5 -6 -4 -6 -12 -10Z', our);
  for (const p of [-1, 1]) { F(`M${p * 13} -45 C${p * 24} -47 ${p * 29} -38 ${p * 26} -29 C${p * 20} -28 ${p * 14} -32 ${p * 12} -37Z`, p < 0 ? c : c2); D(`M${p * 14} -42 C${p * 21} -43 ${p * 25} -38 ${p * 25} -33 L${p * 22} -33 C${p * 22} -37 ${p * 19} -39.6 ${p * 14} -39.4Z`, our); }
  F('M-12 -45 C-14 -60 -7 -66 1 -66 C9 -66 15 -60 13 -45 C6 -41 -6 -41 -12 -45Z', c); D('M4 -65.8 C11 -64 15 -58 13 -45 C10 -43.2 7 -42.4 4 -42.2 C9 -50 9 -59 4 -65.8Z', c2); F('M-2 -65 L1 -80 L4 -73 L9 -80 L7 -64Z', '#fff06a'); D('M-9 -57 H12 L10 -47 H-7Z', '#141a33');
  if (!passe) { const ti = o.humor === 'tonto'; for (const x of [-3.4, 6]) if (ti) { linha(x - 2, -54, x + 2, -50, '#fff06a', 1.6); linha(x + 2, -54, x - 2, -50, '#fff06a', 1.6); } else { g.globalAlpha = 0.4; e(x, -52, 5, 4.4, '#fff06a'); g.globalAlpha = 1; e(x + (o.ox || 0), -52 + (o.oy || 0) * 0.6, 2.6, o.pisca ? 0.5 : 2.4, '#fffbe0'); } }
  grupo(15, -30, braco(o, t, 0.4), 1, 1, () => { linha(0, 0, 9, 4, c2, 6); grupo(11, 5, 0.95, 1, 1, () => { F('M-2.6 -3 L-5 -18 L1 -20 L-2 -36 L6 -20 L1 -17 L3 -3Z', '#fff06a'); F('M-6 -4 h12 v3 h-12Z', our); linha(0, 0, 0, 5, '#2b2430', 3); }); E(10, 5, 3.6, 3.6, c); });
  const b = o.fase ? -6 : 0; F(`M${b - 24} -36 C${b - 16} -39 ${b - 9} -37 ${b - 5} -34 C${b - 5} -21 ${b - 9} -12 ${b - 15} -7 C${b - 22} -13 ${b - 25} -23 ${b - 24} -36Z`, '#8ea2dc'); D(`M${b - 14} -37.4 C${b - 10} -37 ${b - 7} -35.6 ${b - 5} -34 C${b - 5} -21 ${b - 9} -12 ${b - 15} -7Z`, '#6a7fc0'); D(`M${b - 13} -32 L${b - 20} -22 H${b - 15} L${b - 18} -13 L${b - 9} -24 H${b - 14}Z`, our); suor(16, -64, t, o);
}
function trovoada(t, o) {                                     // capitã com cabelo de relâmpago e uma lança
  const s = Math.sin(t * 9) * (o.anda || 0), p = o.fase === 'prep' ? Math.min(1, o.f * 1.4) : 0; pernas(t, o, '#3a2a5c', '#1c1320', 4, 13);
  F(`M-9 -31 C-17 -20 ${-21 - s * 2} -8 ${-23 - s * 2} 1 L-15 -4 L-11 2 L-5 -4 L0 1 L10 -30Z`, '#6a4fc0'); D('M3 -31 L10 -31 L0 1 L-3 -2 C3 -12 5 -22 3 -31Z', '#4a3592'); d(`M-14 -12 l4 4 l-5 1 l4 5`, '#ffe27a', 2);
  F('M-7 -31 C-8 -22 -8 -15 -7 -11 C-2 -9 4 -9 8 -11 C9 -16 9 -24 8 -31Z', '#2f2a4a'); D('M3 -31 L8 -31 C9 -24 9 -16 8 -11 C6 -10 4 -9.6 2 -9.5 C5 -16 5 -24 3 -31Z', '#1f1b36'); D('M-8 -17 h16.6 v3.4 h-16.6Z', '#ffc22e'); D('M2 -29 L-3 -22 H0 L-2 -17 L4 -24 H1Z', '#ffe27a');
  F('M-12 -41 L-22 -46 L-13 -49 L-21 -58 L-9 -56 L-11 -67 L-1 -59 L4 -70 L8 -58 L17 -61 L13 -49 L12 -38 C6 -33 -8 -33 -12 -41Z', '#ffe04a'); D('M4 -70 L8 -58 L17 -61 L13 -49 L12 -38 C10 -36.4 8 -35.4 5 -35 C10 -46 9 -58 4 -70Z', '#efae1d');
  E(3, -43, 8, 8, '#d99a72'); F('M-5 -46 C0 -50 8 -50 12 -45 C16 -43 20 -40 23 -35 C17 -37 12 -36.4 9 -37 C2 -37 -4 -40 -5 -46Z', '#efe6d4'); D('M12 -42 C16 -40.6 20 -38 23 -35 C17 -37 12 -36.4 9 -37 C11 -38.4 12 -40 12 -42Z', '#c9b99c'); olhoMau(5.4, -43.6, 3.3, o, '#b07cf0');
  grupo(8, -25, 0, 1, 1, () => { linha(0, 0, 10, 3, '#3a2a5c', 4.8); grupo(11, 4, o.fase ? 1.45 - p * 0.5 : 0.35, 1, 1, () => DESENHO_LANCA(1)); E(11, 4, 3, 3, '#d99a72'); });
}
const DESENHO_LANCA = k => { linha(0, 18, 0, -24, '#6a4fc0', 3.2); F('M0 -50 L6 -36 L2 -37 L5 -25 L-5 -35 L-1 -35 L-6 -39Z', '#ffe04a'); D('M0 -50 L6 -36 L2 -37 L5 -25 L0 -30Z', '#efae1d'); if (!passe && k) { g.globalAlpha = 0.3; e(0, -37, 11, 14, '#fff06a'); g.globalAlpha = 1; } };
function tita(t, o) {                                         // um gigante feito de nuvens
  const s = Math.sin(t * 1.7), pr = prepD(o), rai = o.humor === 'raiva', n = '#7f8fc4', n2 = '#5a69a3', nl = '#aebbe4', at = ativoD(o);
  for (const [x, y, r] of [[-24, -4, 11], [24, -4, 11], [-13, 0, 10], [13, 0, 10], [0, 1, 11]]) E(x + Math.sin(t * 1.4 + x) * 1.6, y, r, r * 0.62, n2);
  for (const p of [-1, 1]) grupo(p * 23, -42, p * (0.12 + s * 0.05 - pr * 0.9 + at * 0.5), p, 1, () => { T('M0 0 C12 2 19 12 18 24', n2, 13); E(18, 26, 9.4, 9, n); for (const x of [13, 18, 23]) E(x, 32, 3.4, 4, n); d('M4 6 l6 4 l-4 3 l7 6', '#fff06a', 2.6); });
  F('M-26 -8 C-34 -22 -31 -46 -19 -52 C-8 -57 8 -57 19 -52 C31 -46 34 -22 26 -8 C15 0 -15 0 -26 -8Z', n); D('M9 -55 C13 -54.4 16 -53.4 19 -52 C31 -46 34 -22 26 -8 C19 -3.6 11 -2.4 4 -2.2 C22 -14 24 -38 9 -55Z', n2); D('M-23 -20 C-29 -30 -26 -44 -18 -48 C-22 -40 -22 -30 -18 -20Z', nl); F('M3 -46 L-11 -27 H-3 L-8 -9 L12 -30 H4 L9 -46Z', '#fff06a'); D('M4 -46 H9 L4 -30 H12 L-8 -9 L-2 -27 H-5Z', '#f2bd2c');
  g.save(); g.translate(0, s);
  F('M-17 -54 C-26 -58 -27 -68 -20 -72 C-22 -82 -11 -88 -4 -83 C2 -91 14 -88 15 -80 C24 -81 28 -70 21 -65 C25 -57 18 -51 11 -52 C6 -46 -10 -46 -17 -54Z', nl); D('M4 -87 C10 -88 14.6 -85 15 -80 C24 -81 28 -70 21 -65 C25 -57 18 -51 11 -52 C9 -50 6 -48.8 3 -48.4 C16 -60 15 -78 4 -87Z', '#8c9bd0');
  F('M-14 -56 C-19 -45 -12 -36 -7 -32 L-4 -39 L0 -30 L4 -39 L8 -32 C14 -37 19 -46 14 -56 C6 -50 -6 -50 -14 -56Z', '#f4f6ff'); D('M6 -53 C9 -53.4 12 -54.4 14 -56 C19 -46 14 -37 8 -32 L4 -39 L2 -34 C8 -40 9 -47 6 -53Z', '#c6d0ee');
  F('M-20 -76 L-26 -90 L-13 -83 L-6 -96 L0 -84 L8 -96 L13 -83 L26 -90 L20 -75 C8 -81 -8 -81 -20 -76Z', '#ffc22e'); D('M0 -84 L8 -96 L13 -83 L26 -90 L20 -75 C13 -78.6 6 -79.6 0 -79.8Z', '#d18f14');
  if (!passe) { if (o.humor === 'dorme') for (const x of [-8, 8]) d(`M${x - 5} -65 q5 4 10 0`, '#33407a', 2.6); else for (const x of [-8, 8]) { g.globalAlpha = 0.4; e(x, -66, 8, 7, '#fff06a'); g.globalAlpha = 1; e(x, -66, 5.4, rai ? 4 : 5, '#fffbe0'); e(x + (o.ox || 0) * 1.8, -66 + (o.oy || 0) * 1.6, 1.9, 2.4, '#33407a'); if (rai) linha(x - 6 * Math.sign(x), -69.6, x + 6 * Math.sign(x), -73.4, '#33407a', 3); } g.fillStyle = '#33407a'; g.beginPath(); g.ellipse(0, -55, 6 + pr * 2, rai ? 3.6 + s * 0.6 : 2, 0, 0, TAU); g.fill(); }
  g.restore();
}

/* ---------- A Besta das Fendas: muda de cor com o elemento ---------- */
const CORES_BESTA = { terra: ['#7fd14a', '#efffc0'], gelo: ['#5fcdf5', '#ffffff'], fogo: ['#ff7a2a', '#fff0a3'], raio: ['#ffd92e', '#fffbe0'], sombra: ['#ff2e8e', '#ffd3e8'] };
function besta(t, o) {
  const el = FASES_BESTA[Math.min(4, o.faseB || 0)], [c, luz] = CORES_BESTA[el], s = Math.sin(t * 1.5), pr = prepD(o), at = ativoD(o), rai = o.humor === 'raiva', n = '#2b1440', n2 = '#1a0a2b', n3 = '#4a2468', br = 0.5 + 0.5 * Math.sin(t * 4);
  // cristas de luz atrás das costas
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.08 + 0.84 * i / 8), r = 58 + (i % 2 ? 12 : 0) + Math.sin(t * 3 + i) * 3; grupo(Math.cos(a) * 22, -40 + Math.sin(a) * 18, a + Math.PI / 2, 1, 1, () => { F(`M-7 0 L-2 ${-r * 0.62} L7 0Z`, i % 2 ? c : n3); if (i % 2) D(`M1 0 L-2 ${-r * 0.62} L7 0Z`, mistura(c, '#1c0a18', 0.35)); }); }
  // cauda com um rasgo na ponta
  T(`M16 -8 C38 0 ${(54 + s * 4).toFixed(1)} -6 ${(52 + s * 5).toFixed(1)} -28`, n2, 11); grupo(52 + s * 5, -32, 0.3 + s * 0.1, 1, 1, () => F('M-9 5 L-3 -8 L-6 -20 L2 -14 L8 -26 L9 4 L1 0Z', c));
  // braços com garras de luz
  for (const p of [-1, 1]) grupo(p * 26, -40, p * (0.1 + s * 0.04 - pr * 0.8 + at * 0.55), p, 1, () => { F('M-10 -10 C6 -18 24 -6 26 14 C27 24 25 32 22 38 L6 38 C9 26 6 14 -4 6 C-12 0 -14 -6 -10 -10Z', n); D('M12 -10 C22 -4 27 8 26 20 C25 28 24 34 22 38 L16 38 C20 22 18 4 12 -10Z', n2); d('M0 -6 l9 6 l-3 6 l10 8 l-2 8', c, 2.8); for (const x of [8, 15, 22]) F(`M${x - 4.4} 35 L${x - 1} 51 L${x + 4.4} 35Z`, luz); });
  // pernas
  for (const p of [-1, 1]) { F(`M${p * 14 - 12} -14 C${p * 14 - 14} -4 ${p * 14 - 13} 0 ${p * 14 - 14} 2 H${p * 14 + 14} C${p * 14 + 13} -4 ${p * 14 + 12} -10 ${p * 14 + 10} -16Z`, n2); for (const x of [-8, 0, 8]) D(`M${p * 14 + x - 3.4} 2 l3.4 -7 l3.4 7Z`, luz); }
  // corpo aberto por uma fenda
  F('M-30 -8 C-40 -30 -34 -58 -16 -64 C-6 -68 6 -68 16 -64 C34 -58 40 -30 30 -8 C18 0 -18 0 -30 -8Z', n); D('M12 -65.6 L16 -64 C34 -58 40 -30 30 -8 C22 -3 12 -2 4 -2 C24 -18 26 -46 12 -65.6Z', n2);
  if (!passe) { g.globalAlpha = 0.28 + br * 0.2; e(0, -30, 20, 28, c); g.globalAlpha = 1; } F('M0 -56 L5 -44 L12 -38 L7 -28 L11 -16 L2 -8 L-3 -15 L-10 -19 L-6 -30 L-11 -40 L-4 -45Z', c); D('M0 -48 L3 -40 L6 -36 L3 -28 L5 -18 L1 -14 L-4 -20 L-2 -30 L-5 -38 L-2 -42Z', luz); d('M-28 -30 l8 4 l-2 6 l7 3 M28 -34 l-8 5 l3 6 l-7 4 M-20 -50 l5 5', c, 2.4);
  // cabeça
  g.save(); g.translate(0, s * 1.4 + pr * -3);
  for (const p of [-1, 1]) { F(`M${p * 14} -88 C${p * 22} -98 ${p * 38} -96 ${p * 44} -114 C${p * 52} -96 ${p * 42} -80 ${p * 20} -76Z`, n3); D(`M${p * 44} -114 C${p * 52} -96 ${p * 42} -80 ${p * 20} -76 L${p * 18} -80 C${p * 36} -86 ${p * 44} -98 ${p * 44} -114Z`, c); F(`M${p * 7} -94 L${p * 12} -114 L${p * 19} -90Z`, n3); }
  F('M-28 -76 C-32 -94 -16 -102 0 -102 C16 -102 32 -94 28 -76 C28 -62 20 -50 9 -46 C4 -44 -4 -44 -9 -46 C-20 -50 -28 -62 -28 -76Z', '#351a4e'); D('M10 -101 C24 -98 31 -90 28 -76 C28 -62 20 -50 9 -46 C7 -45 4 -44.6 2 -44.5 C20 -56 24 -82 10 -101Z', n);
  if (!passe) {
    const vx = (o.ox || 0) * 2, vy = (o.oy || 0) * 2; if (o.humor === 'dorme') { for (const p of [-1, 1]) d(`M${p * 6} -78 L${p * 21} -83`, c, 3.4); d('M-4 -92 H4', c, 3); }
    else { for (const p of [-1, 1]) { g.fillStyle = luz; g.beginPath(); g.moveTo(p * 5, -76); g.quadraticCurveTo(p * 13, -90, p * 25, -89); g.quadraticCurveTo(p * 24, -75, p * 13, -72); g.closePath(); g.fill(); e(p * 15 + vx, -80 + vy, 3.2, 5, c); e(p * 15 + vx, -80 + vy, 1.4, 3.6, TINTA); e(p * 24, -69, 2.4, 2, luz); } g.fillStyle = luz; g.beginPath(); g.moveTo(0, -99); g.quadraticCurveTo(6, -92, 0, -85); g.quadraticCurveTo(-6, -92, 0, -99); g.fill(); e(vx * 0.4, -92, 1.4, 3.4, TINTA); }
    const ab = rai ? 11 + s * 2 + pr * 4 : 6; g.fillStyle = '#0d0416'; g.beginPath(); g.moveTo(-19, -66); g.quadraticCurveTo(0, -60, 19, -66); g.quadraticCurveTo(15, -62 + ab, 0, -60 + ab); g.quadraticCurveTo(-15, -62 + ab, -19, -66); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(0, -61 + ab * 0.62, 9, 2.6 + pr * 2, 0, 0, TAU); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); for (let i = -3; i <= 3; i++) { const x = i * 5, y = -63.4 - Math.abs(i) * 0.5; g.moveTo(x - 2.4, y); g.lineTo(x, y + 6.4); g.lineTo(x + 2.4, y); } g.fill();
  }
  g.restore();
}
function baraoS(t, o) {                                       // o Barão feito de sombra
  if (passe) return barao(t, o); g.save(); for (let i = 0; i < 9; i++) { const k = (t * 0.55 + i / 9) % 1, x = Math.sin(i * 2.4 + t) * (13 + k * 9); g.globalAlpha = Math.sin(k * Math.PI) * 0.5; e(x, -6 - k * 76, 12 * (1 - k * 0.5), 14 * (1 - k * 0.5), i % 2 ? '#8a3fd0' : '#3d1466'); } g.globalAlpha = 1; g.restore(); barao(t, o);
  d('M-6 -36 l5 6 l-4 5 l6 7 M8 -30 l-4 6 l4 5', '#c07cff', 2.2); g.globalAlpha = 0.34 + 0.16 * Math.sin(t * 5); e(6, -58.6, 9, 8, '#c07cff'); g.globalAlpha = 1;
}
const dragaoP = (t, o) => dragaoG(t, { ...o, livre: 1, cor: o.cor || '#e2503a', luz: o.luz || '#ffd9a8' });

/* ---------- Os elementais ---------- */
function elemental(t, o) {
  const b = Math.sin(t * 3.4) * 2.6, z = o.gesto ? 1.16 : 1; g.save(); g.translate(0, -20 + b); g.scale(z, z);
  if (o.q === 'raio') { if (!passe) { g.globalAlpha = 0.28; e(0, 0, 19, 21, '#fff06a'); g.globalAlpha = 1; } F('M5 -23 L-13 3 H-3 L-8 20 L14 -6 H4 L11 -23Z', '#ffdc3f'); D('M7 -23 L11 -23 L4 -6 H14 L-8 20 L-1 1 H-5Z', '#f2ab1d'); olhos(0.6, -5, 4, 3, { ...o, humor: o.humor || 'calmo' }, '#ffdc3f'); boca(0.6, 0.6, 5, { humor: 'calmo' }); }
  else if (o.q === 'terra') { F('M-14 11 C-19 0 -15 -12 -5 -15 L4 -14 C14 -12 18 0 14 11 C6 16 -6 16 -14 11Z', '#9aa37a'); D('M4 -14 C14 -12 18 0 14 11 C9 14 5 14.6 1 14.6 C11 6 11 -6 4 -14Z', '#6f7a54'); T('M0 -14 C0 -19 2 -22 4 -24', '#4fae57', 2.6); F('M4 -23 C10 -30 18 -27 20 -21 C14 -16 7 -18 4 -23Z', '#6fce66'); F('M2 -20 C-4 -27 -12 -25 -14 -19 C-9 -15 -2 -16 2 -20Z', '#4fae57'); for (const p of [-1, 1]) E(p * 17, 4 + Math.sin(t * 4 + p) * 2, 4.4, 5, '#6f7a54'); olhos(0, -2, 5, 3.5, { ...o, humor: o.humor || 'calmo' }, '#9aa37a'); boca(0, 5, 6, { humor: 'calmo' }); }
  else { if (!passe) { g.globalAlpha = 0.26; e(0, 0, 25, 17, '#ff9cc2'); g.globalAlpha = 1; } T('M0 0 C-7 -11 -20 -10 -20 0 C-20 10 -7 11 0 0 C7 -11 20 -10 20 0 C20 10 7 11 0 0', '#ff5fa2', 9); d('M-16 -4 C-13 -8 -8 -7 -4 -4 M4 5 C8 8 13 8 16 4', '#ffd3e8', 2.6); for (const p of [-1, 1]) { E(p * 11.4, 0, 5, 5.4, '#ffffff'); if (!passe) e(p * 11.4 + (o.ox || 0) * 1.4, (o.oy || 0), 2, o.pisca ? 0.4 : 2.7, TINTA); } if (!passe) for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; e(Math.cos(a) * 25, Math.sin(a) * 13, 1.7, 1.7, '#ffffff'); } }
  g.restore();
}

/* ---------- Meio dragão: cornos, asas e cauda no Luís de sempre ---------- */
function asasMeio(t, o, k, pulo) {
  const [c, luz] = CORES_D[o.meio] || CORES_D.fogo, c2 = mistura(c, '#1c0a18', 0.38), b = Math.sin(t * 0.7) * 0.1 - k * 0.12; g.save(); g.translate(0, -pulo);
  T(`M-4 -10 C-14 -4 ${(-24 - k * 4).toFixed(1)} -4 ${(-25 - k * 5 + Math.sin(t * 0.8) * 2).toFixed(1)} -14`, c2, 5); grupo(-25 - k * 5 + Math.sin(t * 0.8) * 2, -16, -0.4, 1, 1, () => F('M-5 3 L0 -8 L5 3Z', luz));
  for (const p of [-1, 1]) grupo(p * 5, -22, 0, p, 1, () => { g.rotate(b - 0.08); F('M-1 2 C2 -10 12 -20 27 -23 C24 -17 26 -13 31 -9 C25 -9 22 -6 23 1 C17 -3 11 0 9 5Z', c); D('M3 2 C10 -8 17 -15 26 -21 C23 -13 21 -6 22.6 0 C17 -3 11 0 9 5Z', c2); d('M2 0 C9 -10 17 -17 26 -22', luz, 1.5); }); g.restore();
}
function cornosMeio(o, y) { const [c, luz] = CORES_D[o.meio] || CORES_D.fogo; void c; for (const p of [-1, 1]) F(`M${p * 5} ${y} C${p * 7} ${y - 7} ${p * 13} ${y - 8} ${p * 13} ${y - 16} C${p * 19} ${y - 8} ${p * 16} ${y} ${p * 10} ${y + 4}Z`, luz); }

Object.assign(BICHOS, { caranguejo, alforreca, tubarao, barbatana, kraken, centelha, aguia, armadura, trovoada, tita, besta, baraoS, dragaoP });
Object.assign(NOMES, { caranguejo: 'um Caranguejo', alforreca: 'uma Alforreca', tubarao: 'um Tubarão', barbatana: 'o Capitão Barbatana', kraken: 'o Kraken', centelha: 'uma Centelha', aguia: 'uma Águia do Trovão', armadura: 'uma Armadura Vazia', trovoada: 'a Capitã Trovoada', tita: 'o Titã da Tempestade', besta: 'a Besta das Fendas', baraoS: 'o Barão das Sombras', dragaoP: 'um dragão' });

/* As armas novas na mão */
ARTE_ARMA.ancora = { cima: true, pinta: () => grupo(0, 0, 0, 0.92, 0.92, DESENHO_ANCORA) }; ARTE_ARMA.lanca = { pinta: () => grupo(6, 0, Math.PI / 2, 0.86, 0.86, () => DESENHO_LANCA(1)) };
ESCALA_ARMA.ancora = [0.94, 0, 15, 0.4]; ESCALA_ARMA.lanca = [0.96, -8, 9, -0.72];
LAMINAS[4] = LAMINAS[3]; LAMINAS[5] = { lamina: '#7fe6e0', sombra: '#2a9bb8', punho: '#ff7d50', cabo: '#1b5470' }; LAMINAS[6] = LAMINAS[7] = { lamina: '#fff3a0', sombra: '#f2ab1d', punho: '#6a4fc0', cabo: '#2f2a4a' };

/* Ícones dos dois poderes novos */
const ICONES_LONGE = {
  nove: () => { for (const [x, y, k, c, l] of [[-13, -9, 0.3, '#38a5ea', '#d6f5ff'], [13, -9, 0.3, '#6bab34', '#e9f7c0'], [0, 24, 0.44, '#ffb020', '#fff3a8']]) grupo(x, y, 0, k, k, () => dragaoG(0.4, { livre: 1, cor: c, luz: l, humor: 'raiva', ox: 0, oy: 0.2, vira: 1, anda: 0 })); },
  infinito: () => { T('M0 0 C-9 -15 -24 -13 -24 0 C-24 13 -9 15 0 0 C9 -15 24 -13 24 0 C24 13 9 15 0 0', '#ff5fa2', 10); d('M-19 -5 C-15 -10 -9 -9 -4 -4 M5 6 C10 10 16 10 20 5', '#ffd3e8', 3); if (!passe) for (const [x, y] of [[0, -19], [-17, 19], [18, 19]]) D(`M${x} ${y - 6} l1.7 4.3 l4.3 1.7 l-4.3 1.7 l-1.7 4.3 l-1.7 -4.3 l-4.3 -1.7 l4.3 -1.7Z`, '#ffffff'); },
};
