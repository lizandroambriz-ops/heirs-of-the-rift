/* =====================================================================
   3m. DESENHOS DOS CAPÍTULOS 17 A 20: a escola velha, as memórias, as
   sombras, as cinco portas e a Fenda Sem Fim  (0,0) é o chão
   ===================================================================== */
/* A Mestra Aurora quando era aluna */
PESSOAS.auroraN = { ...PESSOAS.mestra, cabelo: '#3b2430', cabelo2: '#25141d', roupa: '#8166b8', roupa2: '#5f4a92' };
/* O Malakar aluno: o mesmo rapaz do espelho e das memórias */
const malaNovo = (t, o) => malakar(t, { ...o, bom: 1, novo: 1 });

/* ---------- As sombras da memória ---------- */
const sombraM = (t, o) => { const b = Math.sin(t * 6) * 1.6, c = '#2a1546', c2 = '#170a2b', w = (o.fase === 'ativo' ? 3 : 0); F(`M-15 0 C-20 -10 -17 -26 -8 -31 C-9 -38 -4 -41 0 ${-36 - b} C4 -41 9 -38 8 -31 C17 -26 20 -10 15 0 L9 ${-3 + w} L4 1 L-1 -3 L-6 1 L-11 -3Z`, c); D(`M4 ${-36 - b * 0.6} C8 -38 9 -36 8 -31 C17 -26 20 -10 15 0 L9 -3 L5 0 C11 -12 11 -26 4 -34Z`, c2); if (!passe) { const h = o.humor; for (const p of [-1, 1]) { e(p * 5 + (o.ox || 0), -21, 3.6, h === 'tonto' ? 1.2 : 3.8, '#ff2e7e'); e(p * 5 + (o.ox || 0) * 1.4, -20.6, 1.6, h === 'tonto' ? 0.7 : 1.9, '#ffd3e4'); } d('M-5 -12 L-2 -9.6 L0 -12 L2 -9.6 L5 -12', '#ff8fc0', 1.6); } };
/* A sombra grande, com muitos olhos. É do tamanho de uma casa */
const sombraG = (t, o) => { const c = '#241140', c2 = '#120722', b = Math.sin(t * 1.7) * 2.4, abre9 = o.fase === 'ativo' ? 1 : o.humor === 'raiva' ? 0.6 : 0.35; for (let k = 0; k < 7; k++) { const a = -66 + k * 22, w = Math.sin(t * 2 + k) * 6; T(`M${a} -4 C${a - 10 + w} -18 ${a + 12 + w} -24 ${a + w} -42`, c2, 13); }
  F(`M-62 0 C-84 -34 -70 -92 -38 -106 C-42 -128 -22 -140 -8 ${-126 - b} C0 -146 26 -142 30 -120 C62 -112 82 -46 62 0 L46 -8 L30 2 L14 -8 L0 2 L-16 -8 L-32 2 L-46 -8Z`, c); D(`M14 ${-134 - b} C26 -136 31 -128 30 -120 C62 -112 82 -46 62 0 L46 -8 L30 2 L22 -3 C46 -36 46 -96 14 -118Z`, c2);
  if (!passe) { for (const [x, y, r] of [[-18, -84, 11], [20, -86, 12], [2, -106, 6], [-40, -62, 5], [44, -60, 6]]) { const p = Math.sin(t * 1.3 + x) > -0.9 ? 1 : 0.12; e(x, y, r, r * p, '#ff2e7e'); e(x + (o.ox || 0) * r * 0.3, y + (o.oy || 0) * r * 0.2, r * 0.5, r * 0.6 * p, '#ffd3e4'); } const m = 10 + abre9 * 16; g.fillStyle = '#ff2e7e'; g.beginPath(); g.moveTo(-34, -52); for (let k = 0; k < 9; k++) g.lineTo(-34 + (k + 0.5) * 7.6, -52 + (k % 2 ? 0 : m * 0.4)); g.lineTo(34, -52); g.lineTo(26, -52 + m); for (let k = 0; k < 7; k++) g.lineTo(26 - (k + 0.5) * 7.4, -52 + m - (k % 2 ? 0 : m * 0.4)); g.lineTo(-26, -52 + m); g.closePath(); g.fill(); } };
Object.assign(BICHOS, { sombraM, sombraG }); Object.assign(NOMES, { sombraM: 'uma sombra', sombraG: 'A Sombra' });

/* ---------- A escola velha ---------- */
const teia = (x, y, r) => { if (passe) return; g.strokeStyle = 'rgba(255,255,255,.32)'; g.lineWidth = 1.2; g.beginPath(); for (let k = 0; k < 4; k++) { const a = k / 3 * Math.PI / 2; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } for (const q of [0.4, 0.7, 1]) g.arc(x, y, r * q, 0, Math.PI / 2); g.stroke(); };
Object.assign(COISAS, {
  'velha.mesa': [76, 70, 12, v => { for (const x of [-22, 18]) F(`M${x} 4 V-20 H${x + 5} V4Z`, '#5a3a26'); F('M-30 -20 L-24 -34 H26 L31 -20 V-13 H-30Z', '#a4714a'); D('M8 -34 H26 L31 -20 V-13 H10Z', '#7f5535'); d('M-22 -27 h20 M-18 -23 h26', '#7f5535', 1.8); if (v < 0.5) { F('M-12 -33 L-9 -39 H6 L8 -33Z', '#7c3b46'); D('M-10 -34 H7 L6.6 -36 H-9.4Z', '#f0dcb0'); } }],
  'velha.banco': [60, 60, 12, () => { F('M-20 4 V-14 H20 V4 H13 V-6 H-13 V4Z', '#5a3a26'); F('M-24 -14 L-19 -24 H20 L25 -14 V-9 H-24Z', '#a4714a'); D('M7 -24 H20 L25 -14 V-9 H9Z', '#7f5535'); }],
  'velha.quadro': [170, 150, 14, () => { for (const x of [-62, 56]) F(`M${x} 6 V-40 H${x + 8} V6Z`, '#5a3a26'); F('M-76 -34 V-124 H76 V-34Z', '#a4714a'); D('M40 -124 H76 V-34 H46Z', '#7f5535'); D('M-68 -42 V-116 H68 V-42Z', '#2f5a4a'); D('M20 -116 H68 V-42 H30Z', '#264a3d'); if (!passe) { g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '800 23px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('X + V = XV', -4, -88); d('M-50 -66 h62 M-50 -56 h40', 'rgba(255,255,255,.4)', 2.4); } F('M-40 -34 H40 V-27 H-40Z', '#7f5535'); teia(-76, -124, 24); }],
  'velha.estante': [96, 158, 14, () => { F('M-38 6 V-132 H38 V6Z', '#7f5535'); D('M-31 -4 V-124 H31 V-4Z', '#3a2418'); const cs = ['#d0304a', '#2f7fe0', '#3fa84f', '#ffc022', '#8a5cd0', '#e0862a']; for (let p = 0; p < 3; p++) { const y = -10 - p * 40; F(`M-31 ${y + 4} H31 V${y} H-31Z`, '#a4714a'); let x = -28; for (let k = 0; k < 7 - p; k++) { const w = 5 + (k * 7 + p) % 4, h = 22 + (k * 5 + p * 3) % 9; F(`M${x} ${y} V${y - h} H${x + w} V${y}Z`, cs[(k + p * 2) % 6]); x += w + 0.6; } } F('M-42 -130 H42 V-140 H-42Z', '#a4714a'); teia(-31, -124, 26); hera([[36, -96, 7], [38, -80, 6], [36, -112, 6]]); }],
});
/* Um bocadinho de memória a flutuar: cada um tem a cor da sua matéria */
const COR_MEM = [['#ffb45a', '#fff0c8'], ['#5fe0d0', '#e0fffa'], ['#6fb4ff', '#e2f1ff'], ['#c08cff', '#f3e6ff']];
function pedacoM(x, y, k, t) { const [c, l] = COR_MEM[k], b = Math.sin(t * 2.4 + k) * 5; e(x, y + 4, 15, 5, 'rgba(12,6,16,.3)'); const Y = y - 32 + b; for (const [r, a] of [[34, 0.16], [24, 0.24]]) { g.globalAlpha = a; e(x, Y, r, r, c); } g.globalAlpha = 1; g.save(); g.translate(x, Y); g.rotate(Math.sin(t * 1.4 + k) * 0.25); contorna(() => { F('M-10 6 L-6 -14 L5 -17 L12 -2 L5 14 L-5 13Z', c); D('M5 -17 L12 -2 L5 14 L0 0Z', l); D('M-6 -14 L5 -17 L0 0Z', 'rgba(255,255,255,.65)'); }); g.restore(); }
/* O mural da parede do fundo: quatro buracos que se enchem com as memórias. aceso = já está por ordem, e vê-se o espelho */
function muralM(x, y, n, aceso, t) {
  g.save(); g.translate(x, y); e(0, 8, 66, 11, 'rgba(12,6,16,.28)'); contorna(() => { F('M-60 6 V-96 C-60 -122 60 -122 60 -96 V6Z', PEDRA_G[0]); D('M20 -114 C46 -112 60 -106 60 -96 V6 H28Z', PEDRA_G[1]); if (aceso) { F('M-38 -4 V-84 C-38 -104 38 -104 38 -84 V-4Z', '#8fd4ee'); D('M6 -98 C26 -98 38 -94 38 -84 V-4 H12Z', '#5fb0d8'); } else F('M-46 -6 V-84 C-46 -100 46 -100 46 -84 V-6Z', '#8d8066'); });
  if (aceso) { for (let k = 0; k < 3; k++) { g.globalAlpha = 0.4; d(`M${-26 + k * 16} -12 L${-10 + k * 16} -84`, '#ffffff', 4); } g.globalAlpha = 1; e(0, -48, 44 + Math.sin(t * 3) * 3, 56, 'rgba(160,226,255,.16)'); } else for (let k = 0; k < 4; k++) { const X = k % 2 ? 20 : -20, Y = k > 1 ? -28 : -64, on = k < n; e(X, Y, 15, 15, TINTA); e(X, Y, 12, 12, on ? COR_MEM[k][0] : '#5c5040'); if (on) e(X, Y, 6, 6, COR_MEM[k][1]); }
  hera([[-58, -96, 8], [-52, -108, 7], [56, -100, 8]]); g.restore();
}

/* ---------- As cinco portas ---------- */
/* O símbolo de cada matéria: peça, contas, letras, mundo e estrela */
const SIMB_M = {
  logica: () => { F('M-12 -10 H-4 C-7 -16 7 -16 4 -10 H12 V-3 C18 -6 18 8 12 5 V12 H-12 V5 C-6 8 -6 -6 -12 -3Z', '#cdb0ff'); }, matematica: () => { d('M-9 -8 V4 M-15 -2 H-3 M4 -7 L14 3 M14 -7 L4 3 M-12 11 H-4 M5 9 H14 M5 13 H14', '#7ff0e0', 4); },
  ingles: () => { F('M-15 -11 H15 V6 H0 L-7 13 V6 H-15Z', '#9fd0ff'); letraS('Hi!', 0, -2.4, 14, TINTA); }, cultura: () => { E(0, 0, 13.4, 13.4, '#5fb8f0'); D('M-9 -8 C-3 -12 1 -8 -1 -3 C-4 2 -9 1 -11 -2Z M3 0 C9 -3 12 2 8 8 C4 11 1 6 3 0Z', '#57a35a'); if (!passe) d('M-13 0 H13 M0 -13 C-7 -5 -7 5 0 13 M0 -13 C7 -5 7 5 0 13', 'rgba(28,19,32,.35)', 1.4); },
};
function portaG(x, y, k, abre9, t) {
  const h = materia19(k), [lz, lz2] = COR_G[GUARDA19[k]]; portaRuina(x, y, 3, abre9, t, 0); g.save(); g.translate(x, y - 137); for (const [r, a] of [[30, 0.2], [24, 0.3]]) { g.globalAlpha = a; e(0, 0, r + Math.sin(t * 3 + k) * 2, r, lz); } g.globalAlpha = 1; contorna(() => { E(0, 0, 21, 21, lz2); E(0, 0, 16.6, 16.6, '#3a3048'); }); g.save(); g.scale(0.82, 0.82); contorna(() => (k > 3 && !J.fraca ? F(ESTRELA5.replace(/-?\d+(\.\d+)?/g, v => (v * 0.36).toFixed(1)), '#ffc92e') : SIMB_M[h]())); g.restore(); g.restore();
}
/* As correntes de Caos à volta do Darian */
function correntesC(x, y, t) { for (let k = 0; k < 5; k++) { const a = t * 1.3 + k * TAU / 5, r = 46 + Math.sin(t * 3 + k) * 6; g.globalAlpha = 0.85; g.strokeStyle = k % 2 ? '#ff2e7e' : '#8f6bd6'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, y - 28, r, r * 0.42, Math.sin(t + k) * 0.5, a, a + 1.5); g.stroke(); } g.globalAlpha = 1; }
