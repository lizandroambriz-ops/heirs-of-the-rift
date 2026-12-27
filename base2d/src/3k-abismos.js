/* =====================================================================
   3k. DESENHOS DO ESCONDERIJO DOS SETE ABISMOS, dos suspeitos, do Malakar e
   do mapa dos sete reinos  (0,0) é o chão entre os pés
   ===================================================================== */
/* O que os espiões e os suspeitos levam na mão */
const LEVA_D = {
  lanterna: () => { linha(0, -16, 0, -11, '#7a4a35', 2.4); F('M-5 -11 H5 V3 H-5Z', '#8a6242'); if (!passe) { e(0, -4, 3.4, 5, '#ffe27a'); e(0, -3, 1.6, 2.6, '#ffffff'); } },
  mapa: () => { F('M-8 -9 L-3 -11 L3 -9 L8 -11 V5 L3 7 L-3 5 L-8 7Z', '#f3e2c4'); D('M-3 -11 L3 -9 V7 L-3 5Z', '#dcc69c'); d('M-6 -2 L-1 -5 L4 0', '#d0304a', 1.8); },
  corda: () => { T('M7 5 C14 5 14 11 9 11', '#d1a56a', 3.4); for (const y of [5, 0.6, -3.8]) { E(0, y, 9.4, 4.6, '#d1a56a'); if (!passe) d(`M-8.6 ${y + 1} C-5 ${y + 5} 5 ${y + 5} 8.6 ${y + 1}`, '#a87c44', 1.8); } if (!passe) e(0, -4.4, 5, 1.8, '#5a3c22'); },
  livro: () => { F('M-8 -10 H8 V6 H-8Z', '#7c3b46'); D('M2 -10 H8 V6 H2Z', '#5a2630'); D('M-8 3 H8 V6 H-8Z', '#f0dcb0'); if (!passe) e(-2, -4, 2.6, 2.6, '#ffd23c'); },
};
/* Uma pessoa de capa e capuz. cor e cor2 = a capa; leva = o que tem na mão; vista = já se lhe vê a cara */
const espiao = (t, o) => {
  const c = o.cor || '#5a3a86', c2 = o.cor2 || '#3c2460', k = o.anda || 0, s = Math.sin(t), b = Math.sin(t * 2) * 0.5; for (const p of [-1, 1]) { const px = p * 4 + s * p * k * 4; E(px + 1, -2.4, 4.8, 2.8, '#2c1e2a'); }
  g.save(); g.translate(0, b * 0.4); F('M-13 -3 C-16 -13 -13 -23 -8 -28 H8 C13 -23 16 -13 13 -3 C9 -0.6 5 -3 0 -1.4 C-5 -3 -9 -0.6 -13 -3Z', c); D('M4 -28 H8 C13 -23 16 -13 13 -3 C10.6 -1.4 8 -1.8 5.4 -2 C9 -11 8.6 -20 4 -28Z', c2);
  if (o.leva) { linha(8, -20, 13, -13, c, 5); E(14, -12, 2.6, 2.6, '#a8683f'); grupo(17, -10, 0, 0.9, 0.9, LEVA_D[o.leva]); } else linha(8, -20, 11, -11, c, 5); linha(-8, -20, -11, -11, c2, 5);
  F('M-13.6 -25 C-17 -42 -9 -53 1 -55 C-0.6 -52.4 3 -51 7 -48.6 C14 -44 16.6 -35 13.6 -25 C7 -20 -7 -20 -13.6 -25Z', c); D('M4 -50 C5 -49.4 6 -49 7 -48.6 C14 -44 16.6 -35 13.6 -25 C11.6 -23.4 8.6 -22.4 5.6 -21.8 C11 -30 11 -42 4 -50Z', c2);
  if (o.vista) { E(1, -35, 8.6, 9, '#e2b483'); if (!passe) { olhos(2, -35.4, 4, 2.6, { ...o, humor: o.humor || 'medo' }, '#e2b483'); d('M-1 -29.4 C1 -28.4 4 -28.4 5.6 -29.6', TINTA, 1.4); d('M-3 -31.6 C0 -33.4 4 -33.4 7 -31.6', '#5a3322', 2.6); } } else { E(1, -34.6, 8.4, 9, '#150a20'); if (!passe) for (const p of [-1, 1]) { e(2.2 + p * 3.4, -35.4, 2.1, o.humor === 'medo' ? 2.8 : 2.2, '#ffe27a'); e(2.2 + p * 3.4 + (o.ox || 0) * 0.7, -35.2, 0.9, 1.2, TINTA); } }
  g.restore();
};
/* O Vigia: um guarda enorme, de máscara, com um só olho que vê tudo */
const vigia = (t, o) => {
  const c = '#3a2a5c', c2 = '#251940', luz = '#ffd84a', k = o.anda || 0, s = Math.sin(t), b = Math.sin(t * 1.8) * 0.8, bz = braco(o, t, 0.3), mau = o.humor === 'raiva', brilho = 0.8 + 0.2 * Math.sin(t * 5); for (const p of [-1, 1]) { const px = p * 9 + s * p * k * 5; E(px + 1.6, -3.4, 7.6, 4.4, '#1c1320'); }
  g.save(); g.translate(0, b * 0.4); F('M-21 -4 C-27 -20 -23 -40 -14 -50 H14 C23 -40 27 -20 21 -4 L14 -8 L8 -1 L1 -7 L-6 -1 L-13 -8Z', c); D('M6 -50 H14 C23 -40 27 -20 21 -4 L14 -8 L9 -2 C15 -18 14 -36 6 -50Z', c2); T('M-20 -24 C-8 -18 8 -18 20 -24', '#8a6242', 5); F('M-5 -26 H5 V-16 H-5Z', '#d8b45a');
  linha(-14, -42, -23, -28, c2, 9); E(-24.4, -26, 4.6, 4.6, '#6d5a8f');
  F('M-21 -46 C-27 -72 -12 -88 2 -90 C0 -86 6 -84 12 -80 C22 -73 25 -60 20 -46 C10 -38 -10 -38 -21 -46Z', c); D('M8 -83 C9.4 -82 10.8 -81 12 -80 C22 -73 25 -60 20 -46 C17 -43.6 13 -42 9 -41 C17 -54 17 -70 8 -83Z', c2); E(0, -61, 14.6, 15.4, '#e8dcc0'); D('M5 -75.6 C11.6 -73 14.6 -68 14.6 -61 C14.6 -53 10 -47 3 -45.8 C10 -53 11.6 -66 5 -75.6Z', '#c4b08c');
  if (!passe) { e(0, -62, 9.6, o.humor === 'tonto' ? 2 : mau ? 7.6 : 9.2, '#ffffff'); g.globalAlpha = brilho; e((o.ox || 0) * 3, -62 + (o.oy || 0) * 2, 6, o.humor === 'tonto' ? 1.4 : 6, luz); g.globalAlpha = 1; e((o.ox || 0) * 3.4, -62 + (o.oy || 0) * 2, 2.6, o.humor === 'tonto' ? 1 : 3.4, TINTA); if (mau) { g.fillStyle = '#e8dcc0'; g.beginPath(); g.moveTo(-13, -72); g.lineTo(13, -72); g.lineTo(11, -68.4); g.lineTo(0, -65.6); g.lineTo(-11, -68.4); g.fill(); d('M-10.6 -68.6 L0 -65.8 L10.6 -68.6', TINTA, 2); } d('M-5 -50 h10', '#8a7550', 2); }
  grupo(14, -42, bz, 1, 1, () => { linha(0, 0, 11, 8, c, 9); grupo(14, 10, 0.55, 1, 1, () => { linha(0, 26, 0, -40, '#7a4a35', 4.4); T('M0 -38 C0 -50 14 -50 14 -40', '#8d8799', 3.4); F('M7 -40 H21 L23 -20 H5Z', '#8a6242'); if (!passe) { e(14, -29, 5.6, 7, luz); e(14, -28, 2.8, 4, '#ffffff'); } }); E(14, 10, 4.8, 4.8, '#6d5a8f'); }); g.restore();
};
/* O Malakar. bom = depois de libertado: sem capuz, com os olhos dele; novo = quando era aluno */
const malakar = (t, o) => {
  const B = o.bom, c = B ? '#4a5a8f' : '#3a2a5c', c2 = B ? '#33406b' : '#251940', c3 = '#150d28', luz = B ? '#c9d6ff' : '#8f6bd6', rosa = '#ff2e7e', b = Math.sin(t * 1.6) * 0.8, pele = '#d9b99b', luta = o.fase !== undefined || o.armado, bz = braco(o, t, 0.3);
  if (!passe && !B) { for (let k = 0; k < 6; k++) { const a = -20 + k * 8, w = Math.sin(t * 2 + k) * 2; g.globalAlpha = 0.6; T(`M${a} -2 C${a - 4 + w} -10 ${a + 5 + w} -14 ${a + w} -22`, c3, 5); g.globalAlpha = 1; } }
  F('M-10 -50 C-18 -34 -23 -16 -26 -1 L-20 -4 L-16 1 L-10 -4 L-5 2 L0 -4 L6 2 L11 -4 L16 1 L20 -4 L26 -1 C23 -16 18 -34 10 -50Z', c); D('M3 -50 L10 -50 C18 -34 23 -16 26 -1 L20 -4 L16 1 L11 -4 L6 2 C9 -16 8 -34 3 -50Z', c2); D('M-7 -48 C-11 -32 -13 -16 -14 -2 L-10 -4 C-9 -18 -7 -32 -3 -47Z', luz); F('M-6 -46 L0 -40 L6 -46 L5 -30 L0 -26 L-5 -30Z', '#d8c7a0'); D('M0 -40 L6 -46 L5 -30 L0 -26Z', '#a9946a');
  T('M-13 -21 C-6 -16 6 -16 13 -21', '#8d8799', 2.6); grupo(9, -15, 0.16, 1, 1, () => { F('M-8 -8 H8 V11 H-8Z', '#7c3b46'); D('M2 -8 H8 V11 H2Z', '#5a2630'); D('M-8 8 H8 V11 H-8Z', '#f0dcb0'); if (!B) d('M-8 -3 H8 M-1 -8 V11', '#b8b2c4', 2.4); });
  linha(-11, -44, -19, -30, c2, 6.4); E(-20, -27, 3.8, 3.8, B ? pele : c3); if (luta) grupo(11, -44, bz, 1, 1, () => { linha(0, 0, 9, 7, c, 6.4); if (!passe && !B) { e(14, 11, 11, 11, 'rgba(255,46,126,.35)'); e(14, 11, 6.4, 6.4, rosa); e(13, 10, 2.8, 2.6, '#ffd3e4'); } E(11, 9, 4, 4, B ? pele : c3); }); else { linha(11, -44, 18, -31, c, 6.4); E(19, -28, 3.8, 3.8, B ? pele : c3); }
  g.save(); g.translate(0, b * 0.4);
  if (B) { E(0, -58, 13, 13.6, pele); D('M4 -70.6 C10 -68 13 -64 13 -58 C13 -51 8 -45.6 2 -44.6 C8 -51 8.6 -63 4 -70.6Z', '#bf9a7a'); for (const p of [-1, 1]) E(p * 12.4, -57, 2.6, 3.4, pele); F('M-13.4 -56 C-18 -70 -8 -78 1 -78 C12 -78 18 -68 13.4 -56 C12 -62 9 -66 5 -67.4 C0 -64 -8 -64 -11 -62Z', o.novo ? '#3b2b52' : '#ddd6e6'); D('M5 -77.6 C14 -75 17 -66 13.4 -56 C12 -62 9 -66 5 -67.4 C8 -70 8 -74 5 -77.6Z', o.novo ? '#271a3a' : '#b8aecb'); olhos(1.4, -57, 5, 3, { ...o, humor: o.humor || 'calmo' }, pele); if (!passe) { linha(-7, -62, -2, -61.4, o.novo ? '#271a3a' : '#b8aecb', 1.8); linha(5, -61.4, 10, -62, o.novo ? '#271a3a' : '#b8aecb', 1.8); d('M-2 -49.4 C1 -47.4 4 -47.6 6 -49.6', TINTA, 1.6); } }
  else { F('M-15 -47 C-21 -60 -17 -78 0 -84 C17 -78 21 -60 15 -47 C10 -42 -10 -42 -15 -47Z', c); D('M3 -83 C17 -77 21 -60 15 -47 C12.6 -44.6 8 -43.4 4 -43 C12 -54 12 -70 3 -83Z', c2); F('M-10.6 -49 C-14 -60 -10 -70 0 -72 C10 -70 14 -60 10.6 -49 C6 -45 -6 -45 -10.6 -49Z', c3);
    if (!passe) { g.save(); g.beginPath(); g.ellipse(0, -57, 9, 10, 0, 0, TAU); g.clip(); g.fillStyle = pele; g.fillRect(-12, -70, 12.6, 26); g.fillStyle = '#1a0f30'; g.fillRect(0.6, -70, 12, 26); g.restore(); d('M0.6 -67 L-1 -62 L1.6 -59 L-0.6 -54 L1.2 -50 L0.2 -47', rosa, 1.8); e(-4.2, -57.6, 2.6, 2.7, '#fff'); e(-3.8, -57.4, 1.5, 1.7, TINTA); linha(-7.6, -61.6, -1.8, -60.4, '#cfc8d8', 1.6); e(4.8, -57.6, 3.2, 3, rosa); e(4.8, -57.6, 1.6, 1.6, '#ffd3e4'); d('M-5.6 -51 C-3 -52.4 -1 -52 0.6 -51.4', TINTA, 1.4); d('M1.6 -51.4 l2 1.4 l1.6 -1.6 l2 1.2', '#ff8fc0', 1.3); }
    F('M-10 -62 C-11 -68 -6 -72 0 -72 C-4 -68 -6 -63 -7.4 -56 C-8.6 -58 -9.6 -60 -10 -62Z', '#ddd6e6'); for (const [x, y, r] of [[-9, -81, -0.35], [0, -86, 0], [9, -81, 0.35]]) grupo(x, y, r, 1, 1, () => { F('M-3.4 5 L0 -9 L3.4 5Z', luz); D('M0 -9 L3.4 5 H0Z', '#5f3fa6'); }); }
  g.restore();
};
Object.assign(BICHOS, { vigia, espiao, malakar }); Object.assign(NOMES, { vigia: 'o Vigia', espiao: 'um espião', malakar: 'Malakar' });

/* ---------- O esconderijo ---------- */
const VILAO7 = ['machadao', 'flecha', 'polvora', 'barao', 'barbatana', 'trovoada'];
const cadeiraA = vazia => { F('M-17 2 V-52 L-11 -66 L0 -56 L11 -66 L17 -52 V2Z', vazia ? '#ffc92e' : '#4d3a86'); D('M4 -58.600 L11 -66 L17 -52 V2 H5Z'.replace('.600', '.6'), vazia ? '#e39a12' : '#33255f'); F('M-20 -8 H20 V4 H-20Z', vazia ? '#e39a12' : '#2b1d4a'); if (!passe) { if (vazia) { e(0, -40, 7, 7, '#1c1320'); e(0, -40, 4.4, 4.4, '#ff2e7e'); } else for (const p of [-1, 1]) e(p * 6, -50, 2, 2, '#8f6bd6'); } };
Object.assign(COISAS, {
  'abismo.coluna': [90, 158, 14, () => { F('M-22 6 H22 V-6 H-22Z', '#2b1d4a'); F('M-15 -6 L-12 -104 H12 L15 -6Z', '#4d3a86'); D('M4 -104 H12 L15 -6 H4Z', '#33255f'); d('M-8 -90 L-9 -14 M-2 -96 V-12', '#6a52ac', 2.4); F('M-21 -104 H21 V-116 H-21Z', '#5c469c'); D('M5 -104 H21 V-116 H5Z', '#33255f'); F('M-9 -116 C-14 -130 -4 -134 0 -146 C4 -134 14 -130 9 -116Z', '#ff2e7e'); D('M-4 -116 C-7 -124 -1 -128 0 -134 C3 -128 6 -124 4 -116Z', '#ffd3e4'); }],
  'abismo.orla': [150, 132, 22, v => { F('M-62 12 C-68 -14 -58 -34 -44 -40 L-38 -62 L-22 -44 L-6 -84 L10 -46 L26 -66 L34 -38 C56 -34 68 -10 62 12Z', '#2b1d4a'); D('M10 -46 L26 -66 L34 -38 C56 -34 68 -10 62 12 H22 C36 -8 30 -32 10 -46Z', '#1b1030'); d('M-44 -14 l14 -10 l8 12 M2 -22 l12 8 l10 -8', '#463270', 2.6); if (v > 0.6) { E(-30, -22, 6, 7, '#8f6bd6'); e(-31, -24, 2.4, 2.6, '#ecdcff'); } }],
  'abismo.cadeira': [60, 90, 10, () => cadeiraA(false)], 'abismo.cadeiraV': [60, 90, 10, () => cadeiraA(true)],
});
/* O cone de luz de uma lanterna no chão, com a sombra das colunas a cortar a luz */
function coneLuz(q, t) {
  const a0 = q.a - ABI.arco / 2, n = 16, pts = []; for (let k = 0; k <= n; k++) { const a = a0 + ABI.arco * k / n; let r = ABI.alc; for (const o of M.obst) if (o.nome === 'abismo.coluna') { const dx = o.x - q.x, dy = o.y - q.y, p = dx * Math.cos(a) + dy * Math.sin(a), f = Math.abs(dx * Math.sin(a) - dy * Math.cos(a)); if (p > 0 && p < r && f < o.r - 3) r = Math.max(12, p - Math.sqrt(Math.max(0, (o.r - 3) ** 2 - f * f))); } pts.push([q.x + Math.cos(a) * r, q.y + Math.sin(a) * r]); }
  const lz = g.createRadialGradient(q.x, q.y, 8, q.x, q.y, ABI.alc), c = q.ve ? '255,90,70' : '255,226,122', b = 0.52 + 0.05 * Math.sin(t * 6 + q.y); lz.addColorStop(0, `rgba(${c},${b + 0.2})`); lz.addColorStop(1, `rgba(${c},.12)`); g.fillStyle = lz; g.strokeStyle = `rgba(${c},.75)`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(q.x, q.y); for (const [x, y] of pts) g.lineTo(x, y); g.closePath(); g.fill(); g.stroke();
}
/* A mesa redonda, com o sinal dos Sete Abismos no meio */
const mesaA = (r, t) => { e(0, 9, r + 4, (r + 4) * 0.56, 'rgba(0,0,0,.4)'); contorna(() => { E(0, 6, r, r * 0.54, '#2b1d4a'); E(0, -4, r, r * 0.54, '#5c469c'); }); e(0, -4, r * 0.86, r * 0.45, '#4d3a86'); const p = 0.7 + 0.3 * Math.sin(t * 3); g.globalAlpha = p; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU - Math.PI / 2; e(Math.cos(a) * r * 0.62, -4 + Math.sin(a) * r * 0.33, r * 0.075, r * 0.045, k === 0 ? '#ffc92e' : '#ff2e7e'); } g.globalAlpha = 1; grupo(0, -4, 0, r / 58, r / 100, () => rasgo(0, 0, 9, 24, t, 41, true)); };

/* ---------- Os sítios onde estavam os suspeitos ---------- */
const SITIO_D = {
  mercado: () => { linha(-15, 14, -15, -6, '#8a5a3c', 3.4); linha(15, 14, 15, -6, '#8a5a3c', 3.4); F('M-19 14 H19 V6 H-19Z', '#c98a4a'); for (let k = 0; k < 4; k++) F(`M${-20 + k * 10} -14 H${-10 + k * 10} V-5 C${-12 + k * 10} -1 ${-18 + k * 10} -1 ${-20 + k * 10} -5Z`, k % 2 ? '#ffffff' : '#e2503a'); },
  ponte: () => { if (!passe) { g.fillStyle = '#5fc0f5'; g.fillRect(-20, 6, 40, 9); } F('M-20 10 V-2 C-8 -12 8 -12 20 -2 V10 H12 C10 -1 -10 -1 -12 10Z', '#b9b3c4'); d('M-14 -4 v5 M-5 -8 v4 M5 -8 v4 M14 -4 v5', '#8d8799', 2); },
  moinho: () => { F('M-9 15 L-6 -8 H6 L9 15Z', '#fff3dc'); F('M-8 -7 L0 -16 L8 -7Z', '#e2434a'); for (let k = 0; k < 4; k++) grupo(0, -6, k * Math.PI / 2 + 0.4, 1, 1, () => { F('M-1.6 0 L-3.4 -17 H3.4 L1.6 0Z', '#8a5a3c'); }); E(0, -6, 2.6, 2.6, '#5a3426'); },
  poco: () => { F('M-13 15 V3 H13 V15Z', '#a9a3b3'); D('M4 3 H13 V15 H4Z', '#7d7689'); E(0, 3, 13, 4.4, '#7d7689'); if (!passe) e(0, 3, 9.6, 2.8, '#2f8fc4'); linha(-11, 2, -11, -11, '#8a5a3c', 3); linha(11, 2, 11, -11, '#8a5a3c', 3); F('M-16 -9 L0 -18 L16 -9Z', '#e2434a'); },
};

/* ---------- O mapa dos sete reinos: 320 por 300, com o meio em (0,0) ----------
   Os sítios estão pela ordem de REINOS (1j) */
const REINO_XY = [[-96, -70], [-14, -112], [84, -84], [108, 4], [-106, 38], [56, 92], [-6, -14]];
const EMBLEMA_R = [
  () => { for (const [x, y, k] of [[-13, 6, 0.8], [13, 7, 0.8], [0, 10, 1.05]]) grupo(x, y, 0, k, k, () => { F('M-3 8 V-6 H3 V8Z', '#7d5443'); F('M-12 -4 C-16 -16 -6 -26 0 -26 C6 -26 16 -16 12 -4 C6 1 -6 1 -12 -4Z', '#57a35a'); D('M3 -25 C8 -24 15 -15 12 -4 C9 -1.500 5 -0.6 2 -0.6 C8 -8 8 -18 3 -25Z'.replace('1.500', '1.5'), '#3c7a42'); }); },
  () => { F('M-24 16 L-8 -18 L2 0 L9 -10 L24 16Z', '#8fbcd6'); D('M-8 -18 L2 0 L-2 16 H-10 C-6 4 -6 -8 -8 -18Z', '#6a9dbd'); F('M-14 -5 L-8 -18 L-1 -5 L-6 -8 L-9 -3Z', '#ffffff'); F('M4 -2 L9 -10 L15 1 L10 -2Z', '#ffffff'); },
  () => { F('M-24 16 L-9 -12 H9 L24 16Z', '#8c4a48'); D('M2 -12 H9 L24 16 H6 C10 4 8 -4 2 -12Z', '#6a3238'); F('M-10 -12 H10 C8 -4 5 -6 3 0 C1 -6 -2 -4 -4 2 C-6 -5 -8 -4 -10 -12Z', '#ff7a1f'); F('M-4 -13 C-9 -22 -1 -24 0 -32 C5 -25 9 -22 4 -13Z', '#ffc022'); },
  () => { F('M-18 16 V-10 H-10 V-4 H-5 V-18 H5 V-4 H10 V-10 H18 V16Z', '#5c469c'); D('M2 -18 H5 V-4 H10 V-10 H18 V16 H4Z', '#3a2a66'); for (const x of [-14, 0, 14]) F(`M${x - 6} ${x ? -9 : -17} L${x} ${x ? -20 : -30} L${x + 6} ${x ? -9 : -17}Z`, '#2a2038'); F('M-4 16 V6 C-4 1 4 1 4 6 V16Z', '#ffc022'); },
  () => { if (!passe) { e(0, 10, 26, 9, '#3fa9cf'); d('M-20 9 q5 -4 10 0 t10 0 t10 0', '#d9f6ff', 2.4); } F('M-15 6 H15 L10 14 H-10Z', '#a4663a'); linha(0, 6, 0, -22, '#7a4a35', 3); F('M2 -20 C13 -15 14 -4 12 2 H2Z', '#ffffff'); F('M-2 -16 C-9 -11 -10 -4 -9 2 H-2Z', '#ff8f3c'); },
  () => { F('M-20 2 H20 C16 12 6 18 0 18 C-6 18 -16 12 -20 2Z', '#8794c4'); D('M3 2 H20 C16 12 6 18 1 18 C8 12 8 6 3 2Z', '#5a6796'); F('M-20 2 C-14 -4 14 -4 20 2Z', '#6fae5a'); F('M-3 -30 L-10 -13 H-3 L-6 0 L9 -18 H1 L5 -30Z', '#ffe04a'); },
  () => { F('M-20 16 V-2 L-9 -12 L2 -2 V16Z', '#fff3dc'); F('M-23 -1 L-9 -14 L5 -1Z', '#e2434a'); F('M4 16 V2 L13 -6 L22 2 V16Z', '#ffe9c4'); F('M1 3 L13 -8 L25 3Z', '#2f7fe0'); F('M-12 16 V6 H-6 V16Z', '#8a5a3c'); if (!passe) { e(0, -26, 7, 7, '#ffc022'); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; linha(Math.cos(a) * 9.6, -26 + Math.sin(a) * 9.6, Math.cos(a) * 13, -26 + Math.sin(a) * 13, '#ffc022', 2.4); } } },
];
const ILHA_R = 'M-150 -58 C-156 -104 -112 -128 -78 -122 C-58 -146 -8 -150 22 -140 C58 -146 112 -138 128 -106 C156 -88 154 -34 146 -10 C156 26 130 54 112 66 C108 110 70 128 34 118 C0 130 -44 112 -62 92 C-104 96 -146 70 -140 30 C-158 6 -156 -32 -150 -58Z';
/* aberto(i) = o herói já lá pode ir; sel = o que está escolhido */
function mapaMundo(t, aberto, sel) {
  if (!passe) { g.fillStyle = '#3f9fd0'; g.beginPath(); g.roundRect(-168, -158, 336, 300, 22); g.fill(); g.strokeStyle = '#8fd3f2'; g.lineWidth = 2.6; g.lineCap = 'round'; const r = semente(4); g.beginPath(); for (let k = 0; k < 26; k++) { const x = -158 + r() * 300, y = -148 + r() * 280; g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - 4, x + 10, y); g.quadraticCurveTo(x + 15, y + 4, x + 20, y); } g.stroke(); }
  F(ILHA_R, '#f3e2b8'); if (passe) { for (const [x, y] of REINO_XY) E(x, y, 34, 30, '#fff'); return; }
  g.save(); g.beginPath(); g.fill(new Path2D()); g.clip(new Path2D(ILHA_R)); const cs = ['#a8d08a', '#dff0f6', '#e8a37a', '#b9a6d8', '#f0dca0', '#c2cbe6', '#cfe39a']; REINO_XY.forEach(([x, y], i) => { const z = g.createRadialGradient(x, y, 8, x, y, 74); z.addColorStop(0, cs[i]); z.addColorStop(1, 'rgba(243,226,184,0)'); g.fillStyle = z; g.fillRect(x - 80, y - 80, 160, 160); }); g.restore();
  g.strokeStyle = '#b98a4c'; g.lineWidth = 4; g.setLineDash([2, 9]); g.lineCap = 'round'; const [sx, sy] = REINO_XY[6]; g.beginPath(); REINO_XY.forEach(([x, y], i) => { if (i < 6) { g.moveTo(sx, sy); g.quadraticCurveTo((sx + x) / 2 + (y - sy) * 0.14, (sy + y) / 2 - (x - sx) * 0.14, x, y); } }); g.stroke(); g.setLineDash([]);
  REINO_XY.forEach(([x, y], i) => { const ok = aberto(i), [c, c2] = COR_R[i]; g.save(); g.translate(x, y); e(0, 3, 35, 31, 'rgba(28,19,32,.3)'); if (sel === i) e(0, 0, 38 + Math.sin(t * 5) * 1.5, 34 + Math.sin(t * 5) * 1.5, '#ffffff'); e(0, 0, 34, 30, TINTA); e(0, 0, 30.6, 26.6, ok ? c : '#8d8799'); e(0, 2, 27, 23, ok ? c2 : '#6d6878'); g.beginPath(); g.ellipse(0, 1, 28, 24.6, 0, 0, TAU); g.clip(); contorna(() => grupo(0, 6, 0, 0.92, 0.92, EMBLEMA_R[i])); if (!ok) { g.fillStyle = 'rgba(60,50,74,.55)'; g.fillRect(-40, -40, 80, 80); } g.restore(); if (!ok) { g.save(); g.translate(x, y); contorna(() => { T('M-6 -2 V-8 C-6 -16 6 -16 6 -8 V-2', '#c9bfd4', 4); F('M-10 -3 H10 V13 H-10Z', '#ffc022'); }); e(0, 4, 2.6, 2.8, TINTA); g.restore(); } });
}
