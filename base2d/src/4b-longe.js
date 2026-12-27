/* =====================================================================
   4b. CENÁRIO DA SEGUNDA PARTE: praia e corais, ilhas da tempestade, o
   Coração das Fendas, a cela, o palácio e as armadilhas novas
   ===================================================================== */
Object.assign(TEMAS, {
  mar: { chao: '#ecd9a6', m1: '#e2cb91', m2: '#f5e6bd', fora: '#2787b3', borda: '#c9a866', luz: '#fff4d2', ar: 'bolha' },
  tempestade: { chao: '#6d7fb5', m1: '#6174a9', m2: '#7a8cc2', fora: '#252c56', borda: '#454f86', luz: '#a4b5e6', ar: 'chuva' },
  coracao: { chao: '#efe3dc', m1: '#e5d5cd', m2: '#f8f0eb', fora: '#b3125a', borda: '#ff2e7e', luz: '#ffffff', ar: 'estrela' },
});
const coral = (c, c2, l) => { T('M0 2 V-30 M0 -14 C-10 -18 -18 -24 -20 -40 M-18 -32 C-26 -36 -30 -42 -30 -52 M0 -26 C10 -30 18 -38 20 -56 M18 -46 C27 -48 32 -56 33 -66 M0 -30 C-2 -44 -5 -56 -3 -74 M-3 -56 C-10 -60 -13 -68 -13 -78', c2, 11); d('M-1 0 V-30 M-1 -15 C-10 -19 -18 -25 -20 -40 M-18 -33 C-26 -37 -30 -43 -30 -52 M0 -27 C9 -31 17 -39 19 -56 M18 -47 C26 -49 31 -57 32 -66 M-1 -30 C-3 -44 -6 -56 -4 -74 M-4 -56 C-11 -60 -14 -68 -14 -78', c, 7); for (const [x, y] of [[-20, -40], [-30, -52], [20, -56], [33, -66], [-3, -74], [-13, -78]]) e(x - 1, y, 3, 3, l); };
Object.assign(COISAS, {
  'mar.grande': [96, 112, 14, v => { F('M-20 5 C-20 -4 -9 -8 0 -8 C9 -8 20 -4 20 5 C10 10 -10 10 -20 5Z', '#b89a62'); if (v) coral('#ff7fa8', '#d64f86', '#ffd3e4'); else coral('#ff9a4d', '#d9652c', '#ffe0b0'); }],
  'mar.medio': [84, 72, 12, v => {
    if (v) { F('M-27 3 C-33 -18 -18 -40 0 -44 C18 -40 33 -18 27 3 C12 9 -12 9 -27 3Z', '#f7b7a3'); D('M8 -41 C21 -34 31 -16 27 3 C19 6.4 11 7.6 3 7.6 C14 -8 16 -26 8 -41Z', '#e08b7a'); d('M0 -40 V6 M-7 -38 C-12 -24 -13 -8 -11 5 M7 -38 C12 -24 13 -8 11 5 M-14 -31 C-20 -20 -23 -8 -21 3 M14 -31 C20 -20 23 -8 21 3', '#c96f62', 2.2); F('M-9 6 C-9 0 9 0 9 6 C5 10 -5 10 -9 6Z', '#ffe0d0'); }
    else { F('M-22 4 C-26 -10 -26 -24 -20 -36 C-8 -41 8 -41 20 -36 C26 -24 26 -10 22 4 C10 9 -10 9 -22 4Z', '#a4663a'); D('M8 -39.6 C13 -39 17 -37.6 20 -36 C26 -24 26 -10 22 4 C16 6.6 10 7.6 4 7.8 C12 -8 13 -26 8 -39.6Z', '#7d4a2c'); d('M-9 -38 C-12 -24 -12 -10 -9 7 M4 -39 C6 -24 6 -10 4 8', '#7d4a2c', 1.8); D('M-24 -29 C-8 -24.4 8 -24.4 24 -29 L25 -23.6 C8 -19 -8 -19 -25 -23.6Z M-24.4 -8 C-8 -3.4 8 -3.4 24.4 -8 L23.6 -2.6 C8 2 -8 2 -23.6 -2.6Z', '#9aa3b3'); E(0, -37, 19, 5, '#c98a5a'); }
  }],
  'mar.orla': [150, 146, 28, v => {
    if (v) { F('M-54 12 C-58 -14 -40 -40 -14 -44 C6 -58 36 -44 42 -24 C58 -20 64 0 56 12 C24 22 -30 22 -54 12Z', '#7f97a3'); D('M20 -47 C32 -42 40 -34 42 -24 C58 -20 64 0 56 12 C38 17 18 18 6 17.6 C30 0 34 -26 20 -47Z', '#5c7480'); D('M-50 0 C-48 -18 -36 -32 -18 -36 C-30 -24 -34 -10 -32 6Z', '#a9bdc6'); for (const [x, h] of [[-40, 44], [-28, 58], [48, 40]]) T(`M${x} 12 C${x - 8} ${-h * 0.3} ${x + 8} ${-h * 0.6} ${x - 2} ${-h}`, '#2f9a72', 6); }
    else { linha(-6, 12, 10, -96, '#8a6242', 8); F('M8 -92 C28 -84 46 -70 50 -46 L14 -40Z', '#efe6d4'); D('M20 -86 C36 -76 47 -64 50 -46 L34 -43 C36 -58 32 -74 20 -86Z', '#d3c4a6'); F('M10 -96 L30 -108 L14 -84Z', '#d0304a'); F('M-58 14 C-46 -10 -20 -18 4 -14 C30 -18 50 -6 60 14 C24 24 -30 24 -58 14Z', '#8a5a3c'); D('M10 -14.4 C32 -16 50 -6 60 14 C42 19 22 21 4 21 C22 10 24 -4 10 -14.4Z', '#66412c'); d('M-46 6 C-20 -2 20 -2 48 6', '#66412c', 2.4); E(-22, 4, 6, 6, '#3a2a2b'); E(0, 2, 6, 6, '#3a2a2b'); }
  }],
  'tempestade.grande': [104, 142, 14, v => {
    const c = v ? '#3f3a6e' : '#4a3f7a', c2 = v ? '#2b2750' : '#332b5a'; F('M-15 4 C-9 0 -8 -14 -8 -26 L-9 -52 L9 -52 L8 -26 C8 -14 9 0 16 3 C7 8 -7 8 -15 4Z', c); D('M3 -52 L9 -52 L8 -26 C8 -14 9 0 16 3 C11 6 6 7 1 7 C5 -12 5 -34 3 -52Z', c2);
    T('M-2 -48 C-12 -58 -24 -62 -30 -78 M-18 -62 C-26 -62 -34 -58 -40 -60 M2 -48 C12 -60 22 -70 26 -88 M16 -66 C24 -68 32 -66 38 -72 M0 -48 C-2 -66 2 -84 -4 -104', c, 6); for (const [x, y, r] of [[-31, -82, 9], [-42, -60, 6.6], [27, -93, 9], [40, -74, 6.6], [-4, -110, 10]]) { E(x, y, r, r, '#ffe04a'); e(x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.3, '#fffbe0'); }
  }],
  'tempestade.medio': [84, 92, 26, v => {
    if (v) { for (const [x, y, r] of [[-16, -9, 13], [14, -8, 14], [0, -21, 15]]) E(x, y, r, r * 0.86, '#d5ddf3'); e(2, -5, 22, 8, '#aebbe0'); e(17, -6, 9, 7, '#aebbe0'); e(-6, -26, 6, 4, '#ffffff'); F('M4 2 L-4 13 H1 L-2 22 L9 9 H4 L8 2Z', '#ffe04a'); }
    else { F('M-19 5 L-16 -4 H16 L19 5 C10 9 -10 9 -19 5Z', '#c9d2ea'); F('M-12 -4 V-46 L-6 -52 L0 -45 L7 -56 L12 -42 V-4Z', '#aab6d8'); D('M3 -4 V-49 L7 -56 L12 -42 V-4Z', '#8492bd'); d('M-6 -8 V-42 M0 -8 V-40', '#8492bd', 2); F('M20 8 L24 -4 L36 -1 L38 8Z', '#aab6d8'); }
  }],
  'tempestade.orla': [160, 146, 50, v => {
    const c = v ? '#4b5690' : '#56619c', l = v ? '#8a97cf' : '#98a5da'; for (const [x, y, r] of [[-46, -6, 26], [46, -8, 27], [-20, -32, 30], [22, -36, 28], [0, -2, 34]]) E(x, y, r, r * 0.84, c); e(6, -2, 56, 18, mistura(c, '#1b2148', 0.35)); e(42, -8, 18, 16, mistura(c, '#1b2148', 0.35)); e(-26, -42, 16, 10, l, -0.3); e(18, -48, 12, 7, l, -0.2); e(-54, -12, 10, 7, l); if (v) { F('M-4 8 L-16 30 H-7 L-13 48 L8 22 H-2 L5 8Z', '#ffe04a'); }
  }],
  'coracao.grande': [92, 150, 18, v => {
    e(0, 4, 26, 8, 'rgba(80,10,50,.25)'); F('M-17 -10 L-24 -70 L-8 -112 L4 -128 L18 -92 L24 -46 L15 -6 L0 4Z', '#ff5fa2'); D('M4 -128 L18 -92 L24 -46 L15 -6 L0 4 L8 -58Z', '#c92c78'); D('M-24 -70 L-8 -112 L4 -128 L2 -86 L-10 -56Z', '#ffb7d3'); D('M-6 -20 L-10 -56 L2 -86 L8 -58 L2 -14Z', '#ffe6f0'); if (v) { F('M20 4 L22 -22 L32 -38 L38 -14 L32 5Z', '#ff86b4'); D('M32 -38 L38 -14 L32 5 L27 4Z', '#d14a86'); } else { F('M-24 6 L-34 -12 L-28 -32 L-18 -16 L-14 5Z', '#ff86b4'); D('M-28 -32 L-18 -16 L-14 5 L-20 5.6Z', '#d14a86'); }
  }],
  'coracao.orla': [150, 140, 24, v => {
    F(v ? 'M-56 12 L-50 -30 L-32 -58 L-18 -26 L-4 -84 L12 -100 L22 -46 L38 -70 L56 -22 L58 12 Q0 24 -56 12Z' : 'M-58 12 L-46 -52 L-30 -72 L-20 -30 L2 -54 L16 -92 L32 -62 L38 -28 L52 -40 L60 12 Q0 24 -58 12Z', '#e0408c'); D(v ? 'M12 -100 L22 -46 L38 -70 L56 -22 L58 12 Q30 18 8 18 L14 -30Z' : 'M16 -92 L32 -62 L38 -28 L52 -40 L60 12 Q34 18 12 18 L18 -30Z', '#a81a62'); D(v ? 'M-50 -30 L-32 -58 L-28 -40 L-40 -8Z M-4 -84 L12 -100 L4 -50 L-8 -40Z' : 'M-46 -52 L-30 -72 L-28 -44 L-40 -14Z M2 -54 L16 -92 L10 -44 L0 -30Z', '#ff9cc2');
  }],
});
COISAS['coracao.medio'] = COISAS['coracao.grande'];
Object.assign(ENFEITES, {
  mar: [() => { D('M-9 1 C-9 -7 9 -7 9 1Z', '#f7b7a3'); d('M-4 0 L-2 -5 M0 0 V-6 M4 0 L2 -5', '#d98070', 1.4); }, () => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; linha(0, -4, Math.cos(a) * 7, -4 + Math.sin(a) * 6, '#ff9a4d', 4); } e(0, -4, 3, 3, '#ffc08a'); }, () => d('M-9 0 q4.5 -5 9 0 q4.5 5 9 0', '#d2b577', 2.6)],
  tempestade: [() => d('M-7 0 C-6 -6 -9 -9 -11 -11 M0 0 V-13 M7 0 C6 -6 9 -9 11 -11', '#8fa4e0', 2.6), () => D('M2 -10 L-5 -2 H0 L-3 4 L6 -4 H1 L4 -10Z', '#ffe04a'), () => { D('M-9 1 L-6 -6 L2 -7 L8 1Z', '#98a5da'); D('M2 -7 L8 1 H0Z', '#5a659f'); }],
  coracao: [() => d('M-13 2 L-5 -3 L1 2 L7 -4 L13 -1', '#ff5fa2', 2.8), () => D('M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z', '#ff86b4'), () => { D('M-7 1 L-3 -8 L4 -6 L6 1Z', '#ff86b4'); D('M4 -6 L6 1 H1Z', '#d14a86'); }],
});

/* ---------- O palácio do rei: a Casa do Luís nos níveis 4 e 5 ---------- */
const torreP = (x, alt, l, cor, cor2, fl) => { F(`M${x - l} 6 V${-alt} H${x + l} V6Z`, '#efe3cf'); D(`M${x + l * 0.2} 6 V${-alt} H${x + l} V6Z`, '#cdbb9c'); F(`M${x - l - 6} ${-alt + 3} L${x} ${-alt - l * 2.5} L${x + l + 6} ${-alt + 3}Z`, cor); D(`M${x} ${-alt - l * 2.5} L${x + l + 6} ${-alt + 3} H${x + l * 0.3}Z`, cor2); F(`M${x - 6} ${-alt + 24} C${x - 6} ${-alt + 13} ${x + 6} ${-alt + 13} ${x + 6} ${-alt + 24} V${-alt + 36} H${x - 6}Z`, '#ffd062'); linha(x, -alt - l * 2.5, x, -alt - l * 2.5 - 20, '#7a4a35', 3); F(`M${x + 1} ${-alt - l * 2.5 - 19} L${x + 23} ${-alt - l * 2.5 - 13} L${x + 1} ${-alt - l * 2.5 - 6}Z`, fl); };
for (const n of [4, 5]) COISAS['casaL.' + n] = [n > 4 ? 250 : 224, n > 4 ? 262 : 236, 16, () => {
  if (n > 4) { torreP(-86, 88, 17, '#2d6fd2', '#1f4fa0', '#ffc22e'); torreP(86, 88, 17, '#2d6fd2', '#1f4fa0', '#ffc22e'); }
  torreP(-54, 118, 19, '#c4553f', '#983a31', '#ffc22e'); torreP(54, 118, 19, '#c4553f', '#983a31', '#ffc22e'); if (n > 4) torreP(0, 152, 22, '#ffc22e', '#d18f14', '#ff2e7e');
  F('M-48 6 V-84 H48 V6Z', '#f7ecd8'); D('M14 6 V-84 H48 V6Z', '#d9c8a8'); F('M-54 -82 V-98 H-42 V-90 H-30 V-98 H-18 V-90 H-6 V-98 H6 V-90 H18 V-98 H30 V-90 H42 V-98 H54 V-82Z', '#efe3cf');
  for (const x of [-32, 32]) { F(`M${x - 8} -46 C${x - 8} -60 ${x + 8} -60 ${x + 8} -46 V-30 H${x - 8}Z`, '#8fdcf7'); d(`M${x} -56 V-30 M${x - 8} -42 H${x + 8}`, '#7a4a35', 1.8); }
  F('M-17 6 V-28 C-17 -46 17 -46 17 -28 V6Z', '#8a4a35'); D('M3 6 V-41 C11 -40 17 -36 17 -28 V6Z', '#6b3427'); d('M0 6 V-41', '#4a2018', 2); e(-4, -14, 2, 2, '#ffc22e'); e(4, -14, 2, 2, '#ffc22e'); D('M-22 6 h44 l5 7 h-54Z', '#c4175a'); grupo(0, -62, 0, 1.05, 1.05, COROA);
}];

/* ---------- Armadilhas novas: o remoinho puxa, o trovão cai ---------- */
function desenhaArmadilhaLonge(a, t) {
  if (a.tipo === 'remoinho') {
    const f = a.fase === 'dorme' ? 0.55 : a.fase === 'avisa' ? 0.8 : 1, R = a.r * 1.28, v = a.fase === 'ativo' ? 7 : 1.6; e(0, 0, R * f, R * 0.78 * f, '#1f6f9c'); e(0, 0, R * 0.8 * f, R * 0.62 * f, '#2f93c4'); e(0, 0, 9 * f, 7 * f, '#0f3f60'); g.lineCap = 'round';
    for (let k = 0; k < 3; k++) { g.strokeStyle = k % 2 ? '#bdeeff' : '#ffffff'; g.lineWidth = 3; g.globalAlpha = 0.85; g.beginPath(); for (let i = 0; i <= 14; i++) { const q = i / 14, an = t * v + k * 2.09 + q * 3.4, r = R * f * (0.94 - q * 0.74); i ? g.lineTo(Math.cos(an) * r, Math.sin(an) * r * 0.78) : g.moveTo(Math.cos(an) * r, Math.sin(an) * r * 0.78); } g.stroke(); } g.globalAlpha = 1;
    if (a.fase === 'avisa') { g.strokeStyle = '#ff4a4a'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, R + 4, R * 0.78 + 4, 0, 0, TAU); g.stroke(); }
  } else {
    e(0, 0, a.r, a.r * 0.78, 'rgba(20,24,60,.45)'); e(0, 0, a.r * 0.72, a.r * 0.54, '#3a4478'); for (let i = 0; i < 4; i++) { const an = i * TAU / 4 + 0.4; e(Math.cos(an) * a.r * 0.8, Math.sin(an) * a.r * 0.62, 4, 3.2, a.fase === 'dorme' ? '#8a97cf' : '#ffe04a'); }
    if (a.fase === 'avisa') { const c = ((a.t + a.f) % 3.4 - 2.05) / 0.8; g.strokeStyle = '#ff4a4a'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, a.r + 3, a.r * 0.8 + 2, 0, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,60,60,.34)'; g.beginPath(); g.ellipse(0, 0, a.r * c, a.r * 0.8 * c, 0, 0, TAU); g.fill(); }
    if (a.fase === 'ativo') { const r = semente(Math.floor(t * 18) + Math.round(a.x)); for (const [w, c] of [[15, 'rgba(255,240,120,.45)'], [7, '#fff06a'], [3, '#ffffff']]) { const z = semente(Math.floor(t * 18) + Math.round(a.x)); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); g.moveTo(z() * 50 - 25, -380); for (let y = -320; y < 0; y += 54) g.lineTo((z() - 0.5) * 40, y); g.lineTo(0, 0); g.stroke(); } void r; e(0, 0, a.r * 0.8, a.r * 0.6, 'rgba(255,251,224,.7)'); }
  }
}
/* A cela, vista de perto: nove dragões atrás das grades */
const LUGAR_CELA = [[0, -14, 0.84], [-206, 0, 0.6], [206, 0, 0.6], [-148, -10, 0.64], [148, -10, 0.64], [-78, 2, 0.62], [78, 2, 0.56], [-262, 8, 0.52], [262, 8, 0.52]];
function desenhaCela(o, t) {
  const C2 = M.cela, fora = C2.foram.concat(M.monstros.filter(m => m.nove !== undefined).map(m => m.nove)), abre2 = J.cela || C2.fase === 'fim' ? 1 : 0; g.save(); g.translate(o.x, o.y);
  passe = 0; e(0, 12, 318, 26, 'rgba(12,6,16,.3)'); g.fillStyle = '#1b0a18'; g.beginPath(); g.moveTo(-304, 8); g.lineTo(-304, -86); g.quadraticCurveTo(0, -200, 304, -86); g.lineTo(304, 8); g.closePath(); g.fill(); g.strokeStyle = TINTA; g.lineWidth = 12; g.stroke(); g.strokeStyle = '#8d5f80'; g.lineWidth = 7; g.stroke();
  const gl = g.createRadialGradient(0, -40, 10, 0, -40, 260); gl.addColorStop(0, 'rgba(255,192,34,.4)'); gl.addColorStop(1, 'rgba(255,192,34,0)'); g.fillStyle = gl; g.fillRect(-300, -150, 600, 156); g.restore();
  LUGAR_CELA.forEach(([x, y, k], i) => { if (fora.includes(i)) return; const N = NOVE[i]; ator(dragaoG, o.x + x, o.y + y - 2, k, x > 0 ? -1 : 1, t + i * 1.7, { livre: 1, cor: N.nome || J.nomesD[i - 6] ? N.cor : '#6b6670', luz: N.nome || J.nomesD[i - 6] ? N.luz : '#dcd8e2', humor: abre2 ? 'calmo' : 'medo', anda: 0, ox: x > 0 ? 0.6 : 0.4, oy: 0.6, vira: 1, traco: 4 }); });
  if (!abre2) { g.save(); g.translate(o.x, o.y); for (let x = -288; x <= 288; x += 36) { const h = 92 + 88 * (1 - (x / 304) ** 2); g.fillStyle = TINTA; g.fillRect(x - 5, -h, 10, h + 12); g.fillStyle = '#9aa3b3'; g.fillRect(x - 3, -h, 6, h + 10); g.fillStyle = '#d5dce6'; g.fillRect(x - 3, -h, 2, h + 10); } for (const y of [-74, -10]) { g.fillStyle = TINTA; g.fillRect(-306, y - 6, 612, 13); g.fillStyle = '#7b8494'; g.fillRect(-304, y - 4, 608, 9); }
    g.translate(0, 0); g.scale(1.5, 1.5); g.lineJoin = 'round'; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 3.4; T('M-8 -4 C-8 -18 8 -18 8 -4', '#cdd5e0', 3.6); F('M-13 -5 H13 V14 C6 17 -6 17 -13 14Z', '#ffc022'); D('M4 -5 H13 V14 C10 15.4 7 16 4 16.2Z', '#d18f14'); } passe = 0; e(0, 3, 2.4, 2.4, TINTA); g.fillStyle = TINTA; g.fillRect(-1.1, 3, 2.2, 6); g.restore(); }
}
/* Um dragão amigo a passar a voar por cima de tudo */
function desenhaSocorro(s, t) {
  const alvo = s.m && !s.m.morto ? s.m : M.luis; s.ks.forEach((k, j) => { const f = (s.t - j * 0.5) / 1.24; if (f < 0 || f > 1) return; const lado = j % 2 ? -1 : 1, x = alvo.x + lado * lerp(-430, 430, f), y = alvo.y - 96 - Math.sin(f * Math.PI) * 40 + j * 14, N = NOVE[k]; e(x, alvo.y + 10, 44, 13, 'rgba(12,6,16,.2)');
    if (f > 0.3 && f < 0.7) desenhaFogo(x, y - 6, 26, Math.PI / 2 - lado * (0.5 - f) * 1.8, 0.7, 130, t, CORES_FOGO[N.el === 'gelo' ? 'agua' : N.el === 'sombra' ? 'luz' : N.el] || CORES_FOGO.fogo); ator(dragaoG, x, y, 1.05, lado, t * 1.4, { voa: 1, livre: 1, cor: N.cor, luz: N.luz, humor: 'raiva', anda: 0, ox: 0.6, oy: 0.6, vira: 1, halo: N.luz }); });
}
function desenhaElemental(c, t) { const E9 = ELEMENTAIS[J.elemental]; e(c.x, c.y + 2, 12, 4.6, 'rgba(12,6,16,.25)'); ator(elemental, c.x, c.y, 0.86, c.vira || 1, c.t, { q: J.elemental, gesto: c.gesto > 0, ox: 0.5, oy: 0.1, vira: 1, humor: c.gesto > 0 ? 'raiva' : 'calmo', pisca: c.t % 3.4 < 0.12, halo: E9.luz, traco: 4 }); }
