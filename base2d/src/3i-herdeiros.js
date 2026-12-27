/* =====================================================================
   3i. OS HERDEIROS: o Azrakh, o Darian, a Mira, os colegas, o Boneco de Pau
   e a Academia. Desenhados de raiz, com as mesmas ferramentas do jogo.
   (0,0) = chão entre os pés.
   ===================================================================== */
/* O dragão do Caos. voa = bate as asas; grande = asas abertas; come = boca aberta */
const azrakh = (t, o) => {
  const c = '#6f49c2', c2 = '#4c2d94', c3 = '#33195f', luz = '#ecdcff', rosa = '#ff5fa2', b = Math.sin(t * 2) * 0.8, bate = o.voa ? Math.sin(t * 6) * 0.3 - 0.12 : Math.sin(t * 2.2) * 0.08, gr = o.grande;
  T(`M10 -6 C24 -1 31 -9 28 -19 C27 -23 30 -26 33 -26`, c2, 5.4); F('M31 -21 C29 -29 34 -35 40 -37 C39 -32 43 -29 41 -23 C39 -18 33 -17 31 -21Z', rosa); D('M36 -23 C35 -27 37 -30 39.4 -32 C39 -28 41 -26 40 -23 C39 -21 37 -21 36 -23Z', '#ffd0e4');
  for (const p of [-1, 1]) grupo(p * 9, -21, 0, p * (gr ? 1.9 : 1), gr ? 1.9 : 1, () => { g.rotate(bate); F('M-3 4 C1 -8 9 -16 23 -18 C21 -13 22 -9 26 -5 C20 -6 17 -3 18 2 C13 -1 9 0 7 6 C3 3 0 3 -3 4Z', c3); D('M1 1 C5 -8 12 -14 21 -16.6 C18 -9 16 -4 17 0 C13 -2 9 0 7.4 4.6 C6 0 4 0 1 1Z', '#8d63dd'); d('M0 1 C6 -8 13 -14 22 -17 M5 -3 C11 -7 17 -8 23 -6.4', c3, 1.5); });
  for (const p of [-1, 1]) { F(`M${p * 6 - 5} -7 C${p * 6 - 7} -2 ${p * 6 - 6} 0 ${p * 6 - 5.4} 0 H${p * 6 + 5.4} C${p * 6 + 6} 0 ${p * 6 + 7} -2 ${p * 6 + 5} -7Z`, c2); D(`M${p * 6 - 5} 0 l1.7 -3 l1.7 3 M${p * 6 - 1.4} 0 l1.7 -3 l1.7 3 M${p * 6 + 2} 0 l1.7 -3 l1.7 3Z`, luz); }
  g.save(); g.translate(0, b * 0.5);
  F('M-12 -4 C-15 -14 -11 -24 0 -24 C11 -24 15 -14 12 -4 C7 0 -7 0 -12 -4Z', c); D('M4 -23.6 C12 -22 14.6 -13 12 -4 C9 -1.6 5 -1 1.6 -1.1 C9 -8 10 -17 4 -23.6Z', c2); F('M-6.6 -3 C-9 -11 -6 -18 0 -18 C6 -18 9 -11 6.6 -3 C3 -1 -3 -1 -6.6 -3Z', luz); d('M-7 -7 C-2 -5.4 2 -5.4 7 -7 M-7 -11.4 C-2 -10 2 -10 7 -11.4', '#c3a4ee', 1.3);
  if (o.come) { linha(-9, -17, -5, -23, c2, 4.6); linha(9, -17, 6.4, -23, c, 4.6); } else for (const p of [-1, 1]) { linha(p * 10, -16, p * 13, -9.6, p < 0 ? c2 : c, 4.6); }
  for (const p of [-1, 1]) { F(`M${p * 7} -50 C${p * 8} -58 ${p * 14} -60 ${p * 15} -68 C${p * 21} -61 ${p * 19} -51 ${p * 13} -45Z`, luz); D(`M${p * 15} -68 C${p * 21} -61 ${p * 19} -51 ${p * 13} -45 L${p * 11.6} -47 C${p * 16} -53 ${p * 17} -61 ${p * 15} -68Z`, '#bd9ce8'); F(`M${p * 14} -42 C${p * 22} -47 ${p * 27} -45 ${p * 30} -40 C${p * 25} -39.6 ${p * 25} -36 ${p * 20} -35 C${p * 17} -34 ${p * 15} -36 ${p * 14} -38Z`, c3); D(`M${p * 16} -40 C${p * 21} -43.4 ${p * 24} -42.6 ${p * 26} -40.6 C${p * 22.6} -39.6 ${p * 22} -37.6 ${p * 18.6} -36.8Z`, rosa); }
  F('M-18 -36 C-20 -48 -11 -55 0 -55 C11 -55 20 -48 18 -36 C17 -27 10 -22 0 -22 C-10 -22 -17 -27 -18 -36Z', c); D('M6 -54.4 C15 -52 19.6 -46 18 -36 C17 -28 11 -23 3 -22.2 C13 -30 14 -45 6 -54.4Z', c2); for (const [x, y, k] of [[0, -53, 1], [-5, -51.6, 0.7], [5, -51.6, 0.7]]) F(`M${x - 3 * k} ${y} L${x} ${y - 7 * k} L${x + 3 * k} ${y}Z`, rosa);
  F('M-9 -30 C-9 -34 -5 -35.6 0 -35.6 C5 -35.6 9 -34 9 -30 C9 -26 5 -23.6 0 -23.6 C-5 -23.6 -9 -26 -9 -30Z', '#9a76e0'); for (const p of [-1, 1]) e(p * 2.6, -33, 1.1, 0.8, c3);
  if (!passe) { for (const p of [-1, 1]) { const x = p * 8.6; e(x, -41, 6, 6.6, '#fff'); e(x + 0.7, -40.4, 4.7, 5.4, '#ff9d1f'); e(x + 0.9, -40, 2.9, 3.9, TINTA); e(x - 0.9, -42.6, 1.7, 1.9, '#fff'); e(x + 2.1, -38, 0.9, 1, '#fff'); if (o.humor === 'raiva') { g.fillStyle = c; g.beginPath(); g.moveTo(x - 7, -47 - p * 2.4); g.lineTo(x + 7, -47 + p * 2.4); g.lineTo(x + 7, -50); g.lineTo(x - 7, -50); g.fill(); linha(x - 6, -46.4 - p * 2, x + 6, -46.4 + p * 2, TINTA, 1.7); } }
    if (o.come) { e(0, -27.4, 4.6, 3.4, '#4a1030'); e(0, -26, 3, 1.6, rosa); } else { d('M-4 -28 C-2 -26 2 -26 4 -28', TINTA, 1.5); D('M-3.6 -27.4 l1.2 2.6 l1.4 -2Z M3.6 -27.4 l-1.2 2.6 l-1.4 -2Z', '#fff'); } for (const p of [-1, 1]) e(p * 13.4, -33.4, 2.6, 1.5, 'rgba(255,95,162,.55)'); }
  g.restore();
};
/* O melhor amigo. caos = quando a força já não é dele (só mais tarde na história); bracos = de braços cruzados */
const darian = (t, o) => {
  const K = o.caos, pele = K ? '#cdb0df' : '#e6ab80', pele2 = K ? '#9d7cba' : '#c98a5c', cab = K ? '#7c2f4c' : '#bf5226', cab2 = K ? '#531c34' : '#8c3517', bri = K ? '#c25a86' : '#ec8b4c', rou = K ? '#43306b' : '#2f7a54', rou2 = K ? '#2b1d4a' : '#1f573b', met = K ? '#8a63cf' : '#d59a3e', met2 = K ? '#5b3a9b' : '#9a681f', k = o.anda || 0, luta = o.fase !== undefined || o.armado, s = Math.sin(luta ? t * 9 : t), b = Math.sin(t * 2) * 0.5;
  if (o.nome === 'gira' && o.fase === 'ativo') g.scale(Math.cos(t * 26) > 0 ? 1 : -1, 1);
  const martelo = () => { linha(0, 8, 0, -30, '#7a4a35', 3.8); F('M-15 -47 H15 V-28 H-15Z', '#a4adbd'); D('M3 -47 H15 V-28 H3Z', '#727b8f'); D('M-15 -40.4 H15 V-34.6 H-15Z', met); D('M3 -40.4 H15 V-34.6 H3Z', met2); if (K) d('M-9 -46 l4 6 l-5 5 l4 6', '#ff5fa2', 2); };
  if (!o.semMartelo && !luta) grupo(-13, -20, -0.62, 1.05, 1.05, martelo);
  for (const p of [-1, 1]) { const a = s * p * k, px = p * 5 + a * 5; linha(p * 4.6, -11, px, -4, '#4d3b33', 6.8); E(px + 1.3, -2.7, 5.6, 3.4, '#2c1e1c'); }
  g.save(); g.translate(0, b * 0.4);
  linha(-11, -23, -15, -13, pele2, 7); linha(-14.6, -14.4, -15.4, -11.6, '#e9dcc6', 7); E(-15.6, -9.6, 3.2, 3.2, pele2);
  F('M-11.6 -26 C-13 -18 -13 -12 -12 -7.6 C-5 -5 5 -5 12 -7.6 C13 -12 13 -18 11.6 -26 C5 -29 -5 -29 -11.6 -26Z', rou); D('M4 -28 C8 -27.6 10 -27 11.6 -26 C13 -18 13 -12 12 -7.6 C9.6 -6.6 7 -6 4.4 -5.8 C6.6 -13 6.4 -21 4 -28Z', rou2); D('M-4 -28 L0 -21 L4 -28Z', pele2);
  D('M-12.4 -13.6 C-5 -11 5 -11 12.4 -13.6 L12.4 -10 C5 -7.4 -5 -7.4 -12.4 -10Z', '#4a2f22'); F('M-3 -13.4 h6 v5 h-6Z', met);
  F('M-18 -21 C-19 -28 -14 -32 -8 -30.4 C-5.4 -29 -5 -25 -6 -22 C-10 -19.4 -14 -19 -18 -21Z', met); D('M-9 -30.6 C-5.4 -29 -5 -25 -6 -22 C-8 -20.8 -10 -20.2 -12 -20 C-9 -23 -8.4 -27 -9 -30.6Z', met2); e(-14, -27, 1.5, 1.2, '#fff2c8');
  if (o.bracos) { linha(11, -23, 5, -16.4, pele, 7); linha(5.4, -16.6, -1.6, -17.4, '#e9dcc6', 6.4); E(-4, -17.4, 3.3, 3.3, pele); } else if (!luta) { linha(11, -23, 15, -13, pele, 7); linha(14.6, -14.4, 15.4, -11.6, '#e9dcc6', 7); E(15.6, -9.6, 3.2, 3.2, pele); }
  F('M-15 -34 C-22 -38 -19 -47 -15 -48 C-16 -56 -8 -59 -4 -56.6 C0 -62 8 -60 9 -56 C16 -58 20 -50 16.4 -46.4 C21 -42 19 -35 14.6 -33Z', cab);
  E(-11.6, -36, 2.8, 3.6, pele2); E(11.8, -36, 2.8, 3.6, pele); E(0, -37.6, 12.2, 11.6, pele); D('M4 -48.4 C10 -46 12.2 -42 12.2 -37.6 C12.2 -31.6 8 -27 2 -26 C7.6 -32 8.4 -41 4 -48.4Z', pele2);
  olhos(1.4, -36.4, 4.9, 3, { ...o, humor: K ? 'raiva' : o.humor || 'calmo' }, pele); if (!passe) { if (!K) { linha(-6.6, -41.4, -1.8, -40.2, cab2, 2.3); linha(4.8, -40.2, 9.6, -41.4, cab2, 2.3); } else for (const p of [-1, 1]) { e(1.4 + p * 4.9 + 0.6, -36, 1.8, 1.9, '#ff2e7e'); } for (const [x, y] of [[-6.6, -31.6], [-4.4, -30.4], [-8, -30], [7.6, -31.6], [9.4, -30.6], [6.6, -30]]) e(x, y, 0.62, 0.62, cab2); }
  if (!K) { F('M-2.4 -34 L4.6 -32.4 L4 -29.8 L-3 -31.4Z', '#f6ead2'); } if (K || o.humor === 'raiva') boca(1.6, -28.6, 6, { humor: 'raiva' }, 0); else d(o.humor === 'serio' ? 'M-1.4 -27.4 C1.4 -28.6 4 -28.4 6.2 -27' : 'M-1.6 -28.4 C1 -26.6 4.6 -27 6.4 -29', TINTA, 1.7);
  F('M-13 -36 C-17 -43 -14 -52 -6 -53 C-2 -57 6 -56 8 -52 C14 -51.6 16 -43 12.8 -36.6 C12 -40 10.6 -42 8.6 -43.4 C7.4 -41 4.6 -41 3.4 -43.6 C1.4 -41 -2 -41 -3.4 -43.6 C-5 -41 -8 -41.4 -9 -43 C-11 -41 -12.4 -39 -13 -36Z', cab); d('M-10 -46 C-8 -49.6 -5 -51 -2 -51.4 M2 -52 C5 -52 7 -50.6 8.6 -48.6', bri, 2.2); for (const [x, y] of [[-15.6, -43], [15, -44], [-8, -56], [3, -57.4], [12, -53]]) e(x, y, 2.6, 2.3, cab);
  if (luta) grupo(11, -23, o.nome === 'gira' && o.fase === 'ativo' ? 1.5 : braco(o, t, 0.35), 1, 1, () => { linha(0, 0, 7, 5, pele, 7); linha(6.4, 4.6, 9, 6.4, '#e9dcc6', 7); grupo(10, 7, 0.85, 0.9, 0.9, martelo); E(10, 7, 3.4, 3.4, pele); });
  if (K && !passe) d('M9 -46 l-2 6 l3 3 l-2 5', '#ff5fa2', 1.8);
  g.restore();
};
/* A amiga que veio do mar. acena = diz olá com a mão */
const mira = (t, o) => {
  const pele = '#7b472b', pele2 = '#5f341f', cab = '#17121f', bri = '#4a4166', rou = '#22a79c', rou2 = '#157a75', for2 = '#ff8f3c', k = o.anda || 0, luta = o.fase !== undefined || o.armado, s = Math.sin(luta ? t * 9 : t), b = Math.sin(t * 2 + 1) * 0.5;
  grupo(-9, -22, -0.5, 1, 1, () => { F('M-4 6 V-18 H4 V6Z', '#f0dcb0'); D('M0.6 6 V-18 H4 V6Z', '#d1b27a'); E(0, -18, 4, 1.8, '#fbeecb'); D('M-4 -8 H4 V-4.6 H-4Z', '#d0304a'); });
  for (const p of [-1, 1]) { const a = s * p * k, px = p * 4 + a * 5; linha(p * 3.6, -10, px, -4, '#3b3350', 5); F(`M${px - 3.6} -7 H${px + 3.4} V-3 C${px + 7} -3 ${px + 7} 0.4 ${px + 5.4} 0.4 H${px - 3.6}Z`, '#8a4a28'); D(`M${px - 3.6} -7 H${px + 3.4} V-5 H${px - 3.6}Z`, '#c98a5c'); }
  g.save(); g.translate(0, b * 0.4);
  linha(-7, -22, -11, -14, rou2, 5); E(-11.4, -12.8, 2.6, 2.6, pele2);
  F('M-8 -25 C-9.6 -18 -11.6 -11 -12.6 -6.4 C-8 -4 -4 -5.6 0 -4.8 C4 -5.6 8 -4 12.6 -6.4 C11.6 -11 9.6 -18 8 -25 C4 -27 -4 -27 -8 -25Z', rou); D('M2.6 -26.4 C5 -26.2 6.6 -25.6 8 -25 C9.6 -18 11.6 -11 12.6 -6.4 C9.6 -5 7 -5 4.4 -5 C5.4 -12 5 -20 2.6 -26.4Z', rou2); D('M-1.6 -25 L1.6 -25 L1.2 -4.9 L-1 -4.9Z', for2); for (const y of [-20, -15, -10]) e(-3.6, y, 1.2, 1.2, '#ffe9b0');
  T('M-8 -24 C-3 -18 4 -13 9 -11', '#7a4a35', 2.4); F('M5 -13 H15 V-4.6 C15 -3 5 -3 5 -4.6Z', '#a8643a'); D('M10.6 -13 H15 V-4.6 C15 -3.8 12.6 -3.4 10.6 -3.4Z', '#7d4526'); D('M5 -13 H15 V-9.4 C12 -8 8 -8 5 -9.4Z', '#c98a5c'); E(10, -8.6, 1.3, 1.3, '#ffd23c');
  F('M-8.6 -26.4 C-5 -23 5 -23 8.6 -26.4 L7.4 -21.6 C3 -19.4 -3 -19.4 -7.4 -21.6Z', for2);
  if (o.acena) { linha(7.4, -22, 13.6, -30, rou, 5); E(15, -32.6, 2.9, 2.9, pele); } else if (!luta) { linha(7.4, -22, 11, -14, rou, 5); E(11.4, -12.8, 2.6, 2.6, pele); }
  F('M-14.6 -27 C-19 -31 -18 -38 -15.6 -40 C-17 -47 -10 -53 -4 -52.6 C0 -55 7 -54.6 10 -51 C16 -50 18 -42 15.6 -39 C19 -35 18 -29 14 -26.6Z', cab);
  E(-10.4, -34.6, 2.4, 3.2, pele2); E(10.6, -34.6, 2.4, 3.2, pele); E(0, -36, 11.2, 10.8, pele); D('M4 -46 C9 -44.4 11.2 -40.6 11.2 -36 C11.2 -30.6 7.4 -26 2 -25.2 C7 -31 8 -39.4 4 -46Z', pele2); for (const p of [-1, 1]) E(p * 11.4, -30.4, 1.4, 1.9, '#ffd23c');
  olhos(1.4, -34.6, 4.7, 3, { ...o, humor: o.humor || 'calmo' }, pele); if (!passe) { linha(-6, -39.6, -2, -39.4, cab, 1.5); linha(4.8, -39.4, 8.8, -39.6, cab, 1.5); e(1.8, -28.4, 3.4, 2.5, '#4a1422'); e(1.8, -29.5, 2.8, 1.1, '#fff'); for (const p of [-1, 1]) e(1.4 + p * 7.6, -30.6, 2, 1.2, 'rgba(255,120,110,.4)'); }
  F('M-12 -33 C-15 -42 -10 -49.6 0 -49.4 C10 -49.6 15 -42 12 -33 C11 -36.6 9.6 -39 7.6 -40.6 C5.6 -38.4 3 -38.8 1.6 -41 C-0.6 -38.4 -4 -38.4 -5.4 -41 C-8 -39 -10.8 -37 -12 -33Z', cab); for (const [x, y] of [[-12, -46], [-6, -51], [1, -53], [8, -51], [13.4, -45], [-16, -36], [15.6, -34], [-15, -30], [14.6, -29]]) { E(x, y, 3.4, 3.1, cab); } for (const [x, y] of [[-7, -51.6], [2, -53.4], [-13, -46.6]]) e(x, y, 1.6, 0.9, bri, -0.3);
  T('M-12.4 -43 C-6 -46.4 6 -46.4 12.4 -43', '#7a4a35', 2.6); for (const p of [-1, 1]) { E(p * 5, -45.4, 4.4, 4, '#d59a3e'); e(p * 5, -45.4, 3, 2.7, '#8fe3ff'); e(p * 5 - 1, -46.4, 1.1, 0.9, '#fff'); }
  if (luta) grupo(7.6, -21, braco(o, t, 0.4), 1, 1, () => { linha(0, 0, 8, 4, rou, 5); grupo(9, 4.6, 0.95, 1, 1, () => { linha(0, 15, 0, -24, '#8a5a3c', 3.2); F('M-3 -22 C-7.6 -29 -7 -42 0 -46 C7 -42 7.6 -29 3 -22Z', '#e8c890'); D('M0 -46 C7 -42 7.6 -29 3 -22 H0Z', '#c99a5a'); D('M-6 -33 H6 V-29.6 H-6Z', '#d0304a'); }); E(8.6, 4.4, 2.8, 2.8, pele); });
  g.restore();
};
/* ---------- Os colegas da Academia: o corpo do herói, com a cara e a roupa de cada um ---------- */
const alunoC = (t, o) => { const q = colega(o.quem || 'c0'), luta = o.fase !== undefined || o.armado; luis(t, { ...o, h: { p: q.p, c: q.c }, patamar: 0, rei: 0, meio: null, espada: luta ? LAMINAS[0] : null, golpe: luta && o.fase ? braco(o, t, 0.62) : undefined, simples: 1 }); };
/* golias2 é o Golito, primo do Golias: luta na equipa dos Rochedos */
const quemC = (t, o) => (/^r\d$/.test(o.quem) ? campeao(t, o) : o.quem === 'golias2' ? grupo(0, 0, 0, 0.84, 0.84, () => gente(t, { ...o, quem: 'gigante' })) : o.quem === 'darian' ? darian(t, o) : o.quem === 'mira' ? mira(t, o) : alunoC(t, o));

/* ---------- O Boneco de Pau: um barril num eixo, com luvas nas pontas ---------- */
function bonecoPau(t, o) {
  const roda = o.fase === 'ativo' && o.nome === 'gira', h = o.humor || 'calmo', k = o.fase === 'prep' ? Math.min(1, (o.f || 0) * 1.4) : 0, bal = Math.sin(t * 3) * (o.anda ? 2.4 : 0.8);
  E(0, -4, 17, 6, '#6b4a30'); D('M4 -10 C12 -9 17 -7 17 -4 C17 0 9 2 2 2 C8 -1 9 -6 4 -10Z', '#4f3522'); linha(0, -5, 0, -16, '#8a5a3c', 7);
  g.save(); g.translate(bal * 0.4, 0); g.rotate(bal * 0.012);
  const ang = roda ? Math.cos(t * 26) : Math.cos(0.25 + Math.sin(t * 1.4) * 0.2 + k * 1.1);
  const luvas = l => { for (const p of l) { const x = p * 25 * ang; linha(0, -31, x, -31 + p * k * 5, p * ang > 0 ? '#a4663a' : '#7d4a2c', 6); E(x + p * 3 * ang, -31 + p * k * 5, 7.4, 7, p * ang > 0 ? '#e2434a' : '#b52c3a'); e(x + p * 3 * ang - 2, -33.6 + p * k * 5, 2.2, 1.6, 'rgba(255,255,255,.55)'); } };
  luvas([-1]);
  F('M-13 -42 C-18 -32 -18 -22 -13 -13 C-5 -9.6 5 -9.6 13 -13 C18 -22 18 -32 13 -42 C5 -45 -5 -45 -13 -42Z', '#c98a4a'); D('M5 -44 C8.6 -43.6 11 -43 13 -42 C18 -32 18 -22 13 -13 C10 -11.7 7 -11 4 -10.7 C9 -20 9 -34 5 -44Z', '#a4662a'); d('M-6 -43 C-9 -33 -9 -21 -6 -11.6 M6 -43.6 C8.6 -33 8.6 -21 6 -11.4', '#8a5426', 1.6);
  D('M-15.6 -38 C-6 -35 6 -35 15.6 -38 L16.4 -34.6 C6 -31.6 -6 -31.6 -16.4 -34.6Z M-16 -19.6 C-6 -16.4 6 -16.4 16 -19.6 L14.8 -16 C6 -13 -6 -13 -14.8 -16Z', '#7f8798');
  if (!passe) { e(0, -26.6, 7.4, 6.6, '#ffffff'); e(0, -26.6, 5, 4.4, '#e2434a'); e(0, -26.6, 2.3, 2, '#ffffff'); }
  for (const [x, y, r] of [[-9, -61, -0.5], [-4, -64, -0.2], [2, -65, 0.12], [8, -62, 0.5]]) grupo(x, y, r, 1, 1, () => F('M-2.6 5 L0 -8 L2.6 5Z', '#ffd45a'));
  E(0, -52, 13, 11.6, '#ead2a0'); D('M4 -63 C10 -61 13 -57 13 -52 C13 -46 8 -41.4 2 -40.6 C8 -46 9 -56 4 -63Z', '#cdb07a'); D('M-9 -42.6 C-4 -40 4 -40 9 -42.6 L8 -39.6 C3 -38 -3 -38 -8 -39.6Z', '#8a5a3c');
  olhos(0.6, -52, 5, 3, { ...o, humor: h === 'calmo' ? 'calmo' : h }, '#ead2a0'); if (!passe) { if (h === 'tonto') d('M-4 -45 l3 -2 l3 2 l3 -2', TINTA, 1.7); else d('M-5 -45.6 H7 M-3 -47 V-44 M1 -47 V-44 M5 -47 V-44', TINTA, 1.5); }
  luvas([1]); g.restore();
}

Object.assign(BICHOS, { aluno: quemC, bonecoP: bonecoPau });
Object.assign(NOMES, { aluno: 'um colega', bonecoP: 'o Boneco de Pau' });

/* ---------- A sombra do herói, quando o Azrakh já lá mora: asas, cornos, cauda e dois olhos ---------- */
function sombraAz(x, y, k, t, vira) {
  const b = Math.sin(t * 2.3), a = 1 + b * 0.1, pisca = (t * 0.6) % 4 < 0.16 ? 0.15 : 1; g.save(); g.translate(x, y); g.scale(k * (vira || 1), k * 0.52); g.fillStyle = 'rgba(38,14,66,.5)';
  g.beginPath(); g.ellipse(0, 0, 15, 12, 0, 0, TAU); g.fill();
  for (const p of [-1, 1]) { g.beginPath(); g.moveTo(p * 9, -7); g.bezierCurveTo(p * 18 * a, -22, p * 30 * a, -22, p * 38 * a, -11); g.bezierCurveTo(p * 32 * a, -10, p * 29 * a, -5, p * 29 * a, 1); g.bezierCurveTo(p * 24 * a, -3, p * 19 * a, 0, p * 17 * a, 7); g.quadraticCurveTo(p * 12, 3, p * 9, 6); g.fill(); }
  g.beginPath(); g.ellipse(0, 15, 11.5, 10, 0, 0, TAU); g.fill(); for (const p of [-1, 1]) { g.beginPath(); g.moveTo(p * 9.6, 17); g.quadraticCurveTo(p * 15, 22, p * 13, 34); g.quadraticCurveTo(p * 7, 29, p * 3.6, 23.6); g.fill(); }
  g.fillStyle = '#ffa22a'; for (const p of [-1, 1]) { g.beginPath(); g.ellipse(p * 4.6, 15, 2.9, 4.2 * pisca, p * 0.25, 0, TAU); g.fill(); } g.restore();
}

/* ---------- Prédios e coisas da Academia ---------- */
const letraS = (txt, x, y, tam, cor) => { if (passe) return; g.font = `800 ${tam}px Grenze, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = cor; g.fillText(txt, x, y); };
/* O símbolo de cada matéria, num escudo por cima da porta */
const SIMBOLO_S = {
  logica: () => { F('M0 -11 C7 -11 10 -6 10 -1 C10 4 6 6 5 10 H-5 C-6 6 -10 4 -10 -1 C-10 -6 -7 -11 0 -11Z', '#ffe27a'); D('M-4 11.4 H4 V14.6 H-4Z', '#c3ced9'); d('M-3.4 -1 L0 2.6 L3.4 -1 M0 2.6 V9', TINTA, 1.7); },
  matematica: () => { E(0, 1, 12.5, 12.5, '#ffffff'); d('M-8 -3 h6 M-5 -6 v6 M2.4 -3 h6 M-7.4 3.4 l4.8 4.8 M-2.6 3.4 l-4.8 4.8 M2.4 5.8 h6', '#0b7a70', 2.2); if (!passe) { e(5.4, 2.6, 1.2, 1.2, '#0b7a70'); e(5.4, 9, 1.2, 1.2, '#0b7a70'); } },
  ingles: () => { F('M-14 -9 H14 V7 H-2 L-8 14 V7 H-14Z', '#ffffff'); letraS('Hi!', 0, -0.4, 14, '#1f4fa0'); },
  cultura: () => { E(0, 1, 12.5, 12.5, '#5fc0f5'); D('M-7 -8 C-1 -10 1 -5 -3 -2 C-6 0 -5 5 -9 5 C-12 1 -11 -5 -7 -8Z M3 -5 C9 -7 12 -2 11 3 C8 7 6 11 3 10 C2 6 4 3 1 2 C-1 -1 0 -4 3 -5Z', '#5fc04c'); },
};
for (const h of SABERES) COISAS['sala.' + h] = [168, 168, 16, () => {
  const c = HAB[h].cor, c2 = mistura(c, '#1c1320', 0.32); casaV({ w: 50, h: 48, te: c, te2: c2, pa: '#f4e8cf', pa2: '#d9c6a0', vi: '#6b4a3a' }); portaV(0, 15, 37, '#7a4a35', '#5a3426'); e(9, -14, 1.7, 1.7, '#ffc22e'); janelaV(-34, -33); janelaV(34, -33);
  F('M-20 -88 H20 V-66 C20 -54 8 -49 0 -45 C-8 -49 -20 -54 -20 -66Z', '#fff6df'); D('M7 -88 H20 V-66 C20 -54 8 -49 1 -45.4 C9 -56 11 -76 7 -88Z', '#e8d5a8'); grupo(0, -70, 0, 1, 1, SIMBOLO_S[h]); linha(0, -98, 0, -122, '#7a4a35', 3); F('M1 -121 L23 -114 L1 -107Z', c);
}];
/* O edifício grande: duas alas, uma torre com relógio e a porta dos herdeiros */
COISAS.academia = [380, 326, 16, () => {
  for (const p of [-1, 1]) { F(`M${p * 58} 6 V-84 H${p * 150} V6Z`, p < 0 ? '#ead9b4' : '#d9c394'); if (p > 0) D('M122 6 V-84 H150 V6Z', '#c2a974'); F(`M${p * 50} -80 L${p * 72} -128 H${p * 142} L${p * 164} -80Z`, p < 0 ? '#6f55ae' : '#553f8a'); for (const x of [82, 108, 134]) { F(`M${p * x - 8} -28 V-52 C${p * x - 8} -63 ${p * x + 8} -63 ${p * x + 8} -52 V-28Z`, '#ffe08a'); d(`M${p * x} -58 V-28 M${p * x - 8} -42 H${p * x + 8}`, '#7a4a35', 2); } D(`M${p * 58} -8 H${p * 150} V6 H${p * 58}Z`, '#a98f62'); }
  F('M-60 6 V-150 H60 V6Z', '#f4e8cf'); D('M24 6 V-150 H60 V6Z', '#dccaa2'); F('M-72 -146 L0 -236 L72 -146 L60 -140 H-60Z', '#7a5fc0'); D('M0 -236 L72 -146 L60 -140 H22 C24 -176 14 -208 0 -236Z', '#5a4396');
  E(0, -156, 22, 22, '#ffc22e'); e(0, -156, 17, 17, '#fffaf0'); d('M0 -156 V-168 M0 -156 L8 -151', TINTA, 2.6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; e(Math.cos(a) * 14, -156 + Math.sin(a) * 14, 1.1, 1.1, TINTA); }
  F('M-34 6 V-62 C-34 -104 34 -104 34 -62 V6Z', '#8a6242'); F('M-26 6 V-60 C-26 -90 26 -90 26 -60 V6Z', '#a4724a'); d('M0 -83 V6 M-26 -34 H26', '#6b4a30', 2.6); e(-5, -26, 2.4, 2.4, '#ffc22e'); e(5, -26, 2.4, 2.4, '#ffc22e');
  F('M-22 -132 H22 V-116 C22 -104 9 -99 0 -95 C-9 -99 -22 -104 -22 -116Z', '#c4175a'); D('M8 -132 H22 V-116 C22 -104 9 -99 1 -95.4 C9 -106 11 -120 8 -132Z', '#96124a'); grupo(-6, -114, -0.5, 0.5, 0.5, () => desenhaEspada(LAMINAS[0])); grupo(8, -113, 0.12, 0.3, 0.3, FOTOS.livro[1]);
  linha(0, -236, 0, -272, '#7a4a35', 3.4); F('M1 -271 L36 -260 L1 -249Z', '#ffc22e'); for (const p of [-1, 1]) { linha(p * 107, -128, p * 107, -152, '#7a4a35', 3); F(`M${p * 107 + 1} -151 l22 6 l-22 7Z`, p < 0 ? '#2d6fd2' : '#e2434a'); }
}];
/* O arco que leva da aldeia à Academia, e a tabuleta do caminho de volta */
COISAS.arcoA = [176, 176, 14, () => {
  for (const p of [-1, 1]) { F(`M${p * 46 - 12} 6 V-86 h24 V6Z`, p < 0 ? '#f4e8cf' : '#d9c6a0'); D(`M${p * 46 + 3} 6 V-86 h9 V6Z`, '#bfa776'); F(`M${p * 46 - 16} -82 h32 v-9 h-32Z`, '#a98f62'); F(`M${p * 46 - 15} 7 h30 v-9 h-30Z`, '#a98f62'); }
  F('M-66 -88 C-50 -124 50 -124 66 -88 L56 -84 C40 -104 -40 -104 -56 -84Z', '#7a5fc0'); F('M-52 -112 H52 V-86 H-52Z', '#8a5a3c'); D('M-48 -108 H48 V-90 H-48Z', '#fff1d0'); letraS('ACADEMIA', 0, -98.4, 18, '#5a2a10');
  E(0, -128, 16, 15, '#ffc22e'); D('M4 -142.6 C12 -141 16 -135 16 -128 C16 -120 11 -114.4 4 -113.4 C10 -120 10 -135 4 -142.6Z', '#e39a12'); grupo(0, -127, 0, 0.34, 0.34, FOTOS.livro[1]);
}];
COISAS.saidaA = [140, 128, 14, () => { for (const p of [-1, 1]) linha(p * 44, 4, p * 44, -72, '#7a4a35', 6); F('M-58 -72 H58 V-40 H-58Z', '#a4663a'); D('M-54 -68 H54 V-44 H-54Z', '#fff1d0'); letraS('Aldeia', 0, -55.4, 21, '#5a2a10'); F('M-50 -78 L0 -98 L50 -78 L46 -73 H-46Z', '#7a5fc0'); }];
/* O barco da Mira, visto de lado. vela = com a vela aberta */
COISAS.barcoM = [170, 176, 20, () => {
  linha(2, -20, 2, -140, '#8a5a3c', 5); F('M8 -132 C44 -112 54 -66 48 -34 L8 -30Z', '#fff6e4'); D('M30 -112 C48 -88 53 -60 48 -34 L30 -32Z', '#e8d6b4'); D('M8 -92 C28 -90 42 -84 50 -74 L51 -58 C38 -68 24 -73 8 -75Z', '#22a79c'); F('M-4 -122 C-28 -96 -36 -60 -34 -36 L-4 -32Z', '#fff6e4'); F('M3 -141 L26 -134 L3 -127Z', '#ff8f3c');
  F('M-66 -26 C-46 -20 46 -20 70 -32 C66 -8 50 8 30 8 H-34 C-52 6 -62 -8 -66 -26Z', '#a4663a'); D('M16 -22.6 C40 -23.6 60 -27 70 -32 C66 -8 50 8 30 8 H8 C16 0 20 -12 16 -22.6Z', '#7d4a2c'); d('M-60 -14 C-30 -9 40 -10 62 -18 M-50 -3 C-20 1 34 0 54 -6', '#7d4a2c', 2); F('M-68 -30 C-46 -23 46 -23 72 -36 L70 -29 C46 -18 -46 -18 -66 -24Z', '#e8b45a');
}];
/* A placa com o nome da aldeia: primeiro queimada, depois nova */
COISAS['placaN.0'] = [120, 90, 12, () => { linha(-26, 4, -28, -34, '#4a3630', 6); linha(28, 4, 24, -18, '#4a3630', 6); grupo(0, -34, -0.14, 1, 1, () => { F('M-44 -14 L-20 -15 L-12 -9 L-2 -16 L40 -13 L36 -2 L42 12 L8 14 L2 8 L-8 14 L-42 12Z', '#5a4238'); D('M-38 -8 L-24 -9 L-20 4 L-34 7Z M10 -8 L32 -7 L30 6 L16 8Z', '#3a2a26'); d('M-30 -13 L-26 12 M18 -13 L14 13', '#2a1d1c', 2); }); }];
const placaNome = (t, nome) => {                                         // desenhada na hora, porque o nome muda
  const tam = nome.length > 13 ? 14.5 : nome.length > 9 ? 17 : 20; g.font = `800 ${tam}px Grenze, Georgia, serif`; const w = Math.max(40, g.measureText(nome).width / 2 + 13);
  for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; for (const p of [-1, 1]) linha(p * (w - 15), 4, p * (w - 15), -42, '#7a4a35', 6); F(`M${-w} -52 H${w} V-20 H${-w}Z`, '#c98a4a'); D(`M${-w} -26 H${w} V-20 H${-w}Z`, '#a4662a'); F(`M${-w + 8} -56 L0 -70 L${w - 8} -56 L${w - 12} -51 H${-w + 12}Z`, '#d0304a'); } passe = 0;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#5a2a10'; g.lineWidth = 4; g.strokeText(nome, 0, -36.6); g.fillStyle = '#fff6df'; g.fillText(nome, 0, -36.6);
};
/* Uma bandeira do circuito e um saco que vai e vem */
const bandeiraC = (k, vez, feita, t) => { linha(0, 0, 0, -46, '#7a4a35', 4); const b = Math.sin(t * 5 + k) * 2; F(`M1 -45 C10 ${-48 + b} 18 ${-42 - b} 27 -45 V-27 C18 ${-24 - b} 10 ${-30 + b} 1 -27Z`, feita ? '#8fe05a' : vez ? '#ffc22e' : '#8d8799'); if (!passe) letraS(String(k + 1), 14, -35.6, 15, TINTA); };
const sacoT = t => { linha(0, -78, 0, -46, '#c9b48a', 3); F('M-13 -46 C-17 -30 -16 -12 -10 -5 C-4 -2 4 -2 10 -5 C16 -12 17 -30 13 -46 C6 -49 -6 -49 -13 -46Z', '#d0304a'); D('M5 -48 C9 -47.8 11 -47 13 -46 C17 -30 16 -12 10 -5 C7 -3.6 5 -3 2 -2.8 C9 -14 10 -34 5 -48Z', '#9c1f38'); D('M-15.4 -34 C-6 -31 6 -31 15.4 -34 L15.9 -27 C6 -24 -6 -24 -15.9 -27Z', '#f4efe6'); d('M-9 -44 C-12 -34 -12 -20 -9 -10', '#ee6a80', 2); void t; };
/* A capa de campeão: a mesma capa, com uma barra dourada e uma estrela */
function barraCapa(k, vento, cl) {
  if (J.capa === 'reinos') { barraReinos(k, vento, cl); return; }
  T(`M${-9.6 - k * 11 + vento * 0.4} ${-25 + cl + vento * 0.5} L${-14.6 - k * 11} ${-27 + cl - vento * 0.6} L${-18 - k * 9 - vento * 0.4} ${-24.4 + cl - vento}`, '#ffd23c', 3); grupo(-11.4 - k * 6 + vento * 0.1, -20 + cl * 0.5, -0.15, 0.13, 0.13, () => D(ESTRELA5, '#ffe27a'));
}
