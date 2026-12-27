/* =====================================================================
   3h. DESENHOS DA FORTALEZA E DO POVO: habitantes, trabalhadores,
   muralha, torres, portões, casas novas, jardim, poço e ruínas
   ===================================================================== */
/* ---------- Gente ---------- */
Object.assign(PESSOAS, {
  0: { pele: '#7a4a30', pele2: '#5f3824', cabelo: '#1f1418', estilo: 'lenco', lenco: '#ffb52e', roupa: '#2fa89a', roupa2: '#1f7f78', saia: 1, avental: '#fff3d6' },
  1: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2420', estilo: 'palha', roupa: '#d9693f', roupa2: '#ad4b2c', bigode: '#3a2420' },
  2: { pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', estilo: 'afro', roupa: '#ff7fb0', roupa2: '#d6558a', saia: 1, laco: '#ffffff' },
  3: { pele: '#e8b48c', pele2: '#cc9068', cabelo: '#a8622e', estilo: 'curto', roupa: '#5fa8e8', roupa2: '#3d7fc0', riscas: '#ffffff' },
  4: { pele: '#6b3f28', pele2: '#52301e', cabelo: '#d9d3cc', estilo: 'curto', roupa: '#8a6ad0', roupa2: '#694bab', barba: '#e6e1da' },
  5: { pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', estilo: 'coque', roupa: '#e2434a', roupa2: '#b52c3a', saia: 1, avental: '#ffd23c' },
  6: { pele: '#7a4428', pele2: '#5f321c', cabelo: '#1a1014', estilo: 'turbante', lenco: '#8a5cd0', lenco2: '#ffd23c', roupa: '#ff9a3c', roupa2: '#d9742a', saia: 1 },
  7: { pele: '#8a5234', pele2: '#6f3f27', cabelo: '#24161a', estilo: 'curto', roupa: '#4f8a5a', roupa2: '#396843', avental: '#c99a4a', largo: 1.08 },
  8: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#2c1c1a', cabelo2: '#1c1010', estilo: 'longo', roupa: '#ffd23c', roupa2: '#dba51e', saia: 1, laco: '#ff5a8f' },
  9: { pele: '#e8b48c', pele2: '#cc9068', cabelo: '#d9d3cc', estilo: 'coque', roupa: '#5f7fae', roupa2: '#466390', saia: 1, oculos: 1 },
  semeador: { pele: '#7a4a30', pele2: '#5f3824', cabelo: '#1f1418', estilo: 'palha', roupa: '#5fa83c', roupa2: '#447d28', cinto: '#8a5a3c', saco: 1 },
  colhedora: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#2a1a1c', estilo: 'lenco', lenco: '#e2434a', roupa: '#f0b03c', roupa2: '#c98a22', saia: 1, avental: '#ffffff', cesto: 1 },
  vendedor: { pele: '#8a5234', pele2: '#6f3f27', cabelo: '#24161a', estilo: 'curto', roupa: '#ffffff', roupa2: '#d9dfe6', riscas: '#e2434a', avental: '#2fa89a', bigode: '#24161a', largo: 1.1 },
  tratador: { pele: '#6f3f27', pele2: '#55301d', cabelo: '#1a1014', cabelo2: '#0f090b', estilo: 'longo', roupa: '#4a78c0', roupa2: '#345a98', laco: '#8fe05a' },
  enfermeira: { pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', estilo: 'touca', roupa: '#ffffff', roupa2: '#d3dbe6', saia: 1, avental: '#ffd9df', cruz: 1 },
  pedreiro: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2420', estilo: 'capacete', roupa: '#ff9a3c', roupa2: '#d9742a', martelo: 1, largo: 1.1 },
});
/* Chapéus novos e o que cada trabalhador leva na mão (chama-se a partir de toucado) */
function toucadoV(c, es) {
  if (es === 'palha') { F('M-20 -40 C-9 -46 10 -46 20 -39 C10 -36.6 -9 -36.6 -20 -40Z', '#c99a4a'); F('M-10 -41 C-10 -52 -5 -54 0 -54 C6 -54 10 -51 10.4 -41 C4 -43.4 -4 -43.4 -10 -41Z', '#e8c07a'); D('M-10 -43 C-4 -45.6 4 -45.6 10.3 -43 L10.4 -41 C4 -43.4 -4 -43.4 -10 -41Z', '#d0503a'); }
  if (es === 'touca') { F('M-11.8 -36 C-13 -46 -6 -48 0 -48 C7 -48 13 -45 11.6 -36 C6 -41 -6 -41 -11.8 -36Z', c.cabelo); F('M-11 -42 C-12 -54 12 -54 11 -42 C4 -45 -4 -45 -11 -42Z', '#ffffff'); D('M-1.6 -52 h3.2 v2.6 h2.6 v3 h-2.6 v2.2 h-3.2 v-2.2 h-2.6 v-3 h2.6Z', '#e2333f'); }
  if (es === 'capacete') { F('M-13 -38 C-13 -51 -6 -54 0 -54 C7 -54 13 -50 12.6 -38 C6 -41 -7 -41 -13 -38Z', '#ffc22e'); D('M4 -53.6 C10 -52 13 -48 12.6 -38 C10.6 -39 8 -39.6 6 -40 C8 -45 7 -50 4 -53.6Z', '#e39a12'); F('M-16 -38 C-7 -42 8 -42 17 -38 L16.6 -35.4 C8 -39 -7 -39 -15.6 -35.4Z', '#ffd968'); }
  if (c.saco) { F('M-19 -20 C-22 -10 -20 -4 -13 -3 C-6 -4 -5 -10 -8 -20Z', '#d9b87a'); D('M-11 -20 L-8 -20 C-5 -10 -6 -4 -13 -3 C-9 -8 -9 -14 -11 -20Z', '#b9925a'); T('M-14 -20 C-8 -26 2 -28 8 -24', '#8a5a3c', 2.4); }
  if (c.cesto) { F('M-20 -13 H-4 L-6 -3 H-18Z', '#c98a4a'); D('M-20 -13 H-4 L-4.4 -10.6 H-19.6Z', '#a4662a'); for (const [x, q] of [[-16, '#ffd23c'], [-11.6, '#ee3f35'], [-7.6, '#ffd23c']]) E(x, -14.6, 2.7, 2.7, q); }
  if (c.martelo) grupo(-12, -9, -0.5, 1, 1, () => { linha(0, 4, 0, -12, '#8a6242', 2.6); F('M-6 -17 H6 V-11 H-6Z', '#9aa3b3'); });
}
/* Um habitante, em carimbos: quatro passos a andar e um parado */
const passosP = [0.12, 0.62, 1.12, 1.62].map(f => f * Math.PI / 9);
function habitanteV(ap, x, y, esc, vira, andar, t, mal) {
  const q = andar ? Math.floor(t * 8) % 4 : 4, c = carimbo(`pv.${ap}.${q}.${mal ? 1 : 0}`, 62, 84, 12, () => gente(q < 4 ? passosP[q] : 0.4, { quem: String(ap), humor: mal ? 'medo' : 'calmo', anda: q < 4 ? 1 : 0, ox: 0.5, oy: 0.1, vira: 1 })); g.save(); g.translate(x, y); g.scale(vira * esc, esc); poe(c, 0, andar ? -Math.abs(Math.sin(t * 8 * Math.PI / 2)) * 1.6 : Math.sin(t * 2) * 0.4, 1); g.restore();
}

/* ---------- Muralha: um troço deitado (H) e um em pé (V), por nível e por estrago ---------- */
const PEDRA_M = { 3: ['#b9b3c4', '#8d8799', '#dcd7e3', '#6d6878'], 4: ['#c9c2d2', '#9a93a8', '#ece7f2', '#756f86'], 5: ['#f0e6d2', '#cdbd9f', '#fffaf0', '#b09a72'] };
const ALTO_M = [0, 40, 50, 48, 62, 70];
function trocoH(n, z, k) {                                              // z = 0 inteiro, 1 rachado, 2 partido
  const h = z > 1 ? ALTO_M[n] * 0.45 : ALTO_M[n];
  if (n < 3) { for (const [q, x] of [[0, -12], [1, 0], [2, 12]]) { const a = h - (z > 1 ? [0, 9, 4][q] : z && q === k % 3 ? 12 : 0); F(`M${x - 6} 5 V${-a} L${x} ${-a - 10} L${x + 6} ${-a} V5Z`, n > 1 ? '#b07a4c' : '#a4724a'); D(`M${x + 1} 5 V${-a - 8} L${x + 6} ${-a} V5Z`, n > 1 ? '#875a38' : '#7d5438'); } if (z < 2) { D(`M-18 -14 h36 v4.6 h-36Z M-18 ${-h + 8} h36 v4.6 h-36Z`, '#5a3a2a'); if (n > 1) { F('M-7 -36 C-7 -40 7 -40 7 -36 C7 -27 3 -23 0 -21 C-3 -23 -7 -27 -7 -36Z', k % 2 ? '#2d6fd2' : '#ffc22e'); D('M0 -39 C4 -39 7 -38 7 -36 C7 -27 3 -23 0 -21Z', k % 2 ? '#1f4fa0' : '#d18f14'); } } return; }
  const [a, b, c, l] = PEDRA_M[n]; if (z > 1) { F(`M-18.5 6 V${-h} L-10 ${-h - 7} L-3 ${-h + 3} L6 ${-h - 4} L11 ${-h + 9} L18.5 ${-h + 4} V6Z`, a); D(`M8 6 V${-h + 2} L11 ${-h + 9} L18.5 ${-h + 4} V6Z`, b); d(`M-13 -8 h11 M2 -16 h10`, l, 2); E(-12, 7, 7, 5, b); E(9, 8, 6, 4.4, a); return; }
  F(`M-18.5 6 V${-h} H-9.5 V${-h - 10} H0.5 V${-h} H8.5 V${-h - (z && k % 2 ? 2 : 10)} H18.5 V6Z`, a); D(`M8.5 6 V${-h - (z && k % 2 ? 2 : 10)} H18.5 V6Z`, b); D(`M-18.5 ${-h + 1} H18.5 v5 H-18.5Z`, n > 4 ? '#ffc22e' : c); d(n > 3 ? 'M-14 -44 h11 M0 -34 h12 M-12 -24 h10 M2 -14 h11 M-15 -6 h9' : 'M-14 -34 h12 M-2 -22 h10 M-15 -10 h10', l, 2); if (z) d(`M-6 ${-h + 8} l5 9 l-7 8 l6 10 M9 -30 l-5 8 l4 7`, TINTA, 2);
  if (n > 3 && k % 6 === 2) { F(`M-9 ${-h + 7} H9 V${-h + 40} L0 ${-h + 33} L-9 ${-h + 40}Z`, n > 4 ? '#e2333f' : '#2d6fd2'); grupo(0, -h + 20, 0, 0.26, 0.26, () => D(ESTRELA5, '#ffe27a')); }
}
function trocoV(n, z, k) {
  const h = z > 1 ? ALTO_M[n] * 0.45 : ALTO_M[n]; if (n < 3) { for (const x of [-6, 6]) { const a = h - (z > 1 && x > 0 ? 8 : 0); F(`M${x - 6} 5 V${-a} L${x} ${-a - 10} L${x + 6} ${-a} V5Z`, n > 1 ? '#b07a4c' : '#a4724a'); D(`M${x + 1} 5 V${-a - 8} L${x + 6} ${-a} V5Z`, n > 1 ? '#875a38' : '#7d5438'); } return; }
  const [a, b, c, l] = PEDRA_M[n]; F(`M-16 7 V${-h - 21} H16 V7Z`, a); D(`M-16 7 V${-h} H16 V7Z`, b); D(`M-9 ${-h} V${-h - 21} H9 V${-h}Z`, c); if (z < 2 || k % 3) { if (k % 2) { F(`M-18 ${-h + 1} V${-h - 19} H-9 V${-h + 1}Z`, a); F(`M9 ${-h + 1} V${-h - 19} H18 V${-h + 1}Z`, a); D(`M-18 ${-h + 1} V${-h - 7} H-9 V${-h + 1}Z M9 ${-h + 1} V${-h - 7} H18 V${-h + 1}Z`, b); } } if (n > 4 && k % 2) D(`M-9 ${-h - 3} H9 v3 H-9Z`, '#ffc22e'); if (z) d(`M-8 ${-h + 8} l5 9 l-6 9`, TINTA, 2); else d('M-10 -14 h9 M1 -26 h9', l, 2);
}
/* Paus partidos: é o que lá está antes de haver muralha */
function trocoVelho(k) { F('M-5 4 L-7 -14 L-2 -20 L3 -12 L6 4Z', '#6b5047'); if (k % 2) F('M8 5 L9 -8 L13 -12 L17 4Z', '#5a433c'); }
for (let n = 1; n < 6; n++) for (const z of [0, 1, 2]) for (let k = 0; k < 6; k++) { COISAS[`mH.${n}.${z}.${k}`] = [52, 118, 16, () => trocoH(n, z, k)]; COISAS[`mV.${n}.${z}.${k}`] = [50, 124, 16, () => trocoV(n, z, k)]; }
for (const k of [0, 1]) COISAS['m0.' + k] = [44, 40, 12, () => trocoVelho(k)];

/* ---------- Torres: o corpo e, à parte, a varanda da frente, que tapa as pernas do arqueiro ---------- */
for (let n = 1; n < 6; n++) {
  const alto = [0, 40, 62, 74, 92, 104][n], pd = n > 2, [a, b, c, l] = pd ? PEDRA_M[n] : ['#a4724a', '#7d5438', '#c98a4a', '#5a3a2a'];
  COISAS['tM.' + n] = [84, 210, 18, () => {
    if (n === 1) { for (const x of [-17, 17]) { linha(x, 6, x, -alto, a, 6); } d(`M-17 -4 L17 ${-alto + 6} M17 -4 L-17 ${-alto + 6}`, b, 4); F(`M-24 ${-alto} H24 V${-alto + 7} H-24Z`, c); linha(17, -alto, 17, -alto - 40, '#7a4a35', 3); F(`M18 ${-alto - 39} L38 ${-alto - 33} L18 ${-alto - 26}Z`, '#2d6fd2'); return; }
    F(`M-21 8 L-19 ${-alto} H19 L21 8 C10 12 -10 12 -21 8Z`, a); D(`M6 10.4 L5 ${-alto} H19 L21 8 C16 9.8 11 10.2 6 10.4Z`, b); if (pd) d('M-14 -14 h11 M-4 -28 h11 M-15 -42 h10 M-2 -56 h9', l, 2); else d(`M-19 -20 H20 M-19 ${-alto + 14} H19`, l, 3); F(`M-6 -30 C-6 -40 6 -40 6 -30 V-20 H-6Z`, '#241a1f'); F(`M-27 ${-alto + 4} V${-alto - 6} H27 V${-alto + 4}Z`, c);
    linha(20, -alto - 8, 20, -alto - (n > 3 ? 62 : 52), '#7a4a35', 3); F(`M21 ${-alto - (n > 3 ? 61 : 51)} L${n > 3 ? 48 : 42} ${-alto - (n > 3 ? 53 : 44)} L21 ${-alto - (n > 3 ? 44 : 37)}Z`, n > 4 ? '#e2333f' : '#2d6fd2'); if (n > 4) D(`M21 ${-alto - 56} L35 ${-alto - 53} L21 ${-alto - 49}Z`, '#ffe27a');
  }];
  COISAS['tF.' + n] = [84, 210, 18, () => { if (n < 3) { for (const x of [-22, -8, 8, 22]) linha(x, -alto, x, -alto - 13, a, 4); F(`M-26 ${-alto - 11} H26 V${-alto - 17} H-26Z`, c); return; } F(`M-27 ${-alto + 3} V${-alto - 20} H-17 V${-alto - 12} H-6 V${-alto - 20} H6 V${-alto - 12} H17 V${-alto - 20} H27 V${-alto + 3}Z`, a); D(`M17 ${-alto + 3} V${-alto - 20} H27 V${-alto + 3}Z`, b); if (n > 4) D(`M-27 ${-alto - 1} H27 v4 H-27Z`, '#ffc22e'); }];
}
/* ---------- Portões: deitados (norte e sul) e em pé (leste e oeste) ---------- */
const TABUAS = n => (n > 4 ? ['#8a3a30', '#66261f'] : ['#8a5a3c', '#66402a']);
for (let n = 1; n < 6; n++) for (const f of [0, 1, 2]) {                 // 0 aberto, 1 fechado, 2 partido
  const [a, b] = TABUAS(n), h = [0, 38, 46, 50, 58, 66][n], pd = n > 2, P = pd ? PEDRA_M[n] : null;
  COISAS[`pH.${n}.${f}`] = [150, 150, 18, () => {
    if (f === 1) { F(`M-49 5 V${-h} H49 V5Z`, a); D(`M0 5 V${-h} H49 V5Z`, b); d(`M-33 4 V${-h + 2} M-16 4 V${-h + 2} M16 4 V${-h + 2} M33 4 V${-h + 2}`, TINTA, 2); D(`M-49 ${-h + 9} H49 v5 H-49Z M-49 -14 H49 v5 H-49Z`, pd ? '#9aa3b3' : '#5a3a2a'); d(`M0 5 V${-h}`, TINTA, 3); for (const x of [-7, 7]) E(x, -h * 0.45, 3.4, 3.4, '#ffc22e'); }
    else if (f === 0) for (const s of [-1, 1]) { F(`M${s * 50} 6 V${-h} L${s * 37} ${-h + 5} V13Z`, s > 0 ? b : a); D(`M${s * 50} ${-h + 10} L${s * 37} ${-h + 15} v5 L${s * 50} ${-h + 15}Z M${s * 50} -12 L${s * 37} -6 v5 L${s * 50} -7Z`, pd ? '#9aa3b3' : '#5a3a2a'); }
    else { F(`M-49 6 V${-h + 8} L-38 ${-h + 16} L-36 -6 L-30 6Z`, a); F('M49 6 V-20 L40 -14 L34 6Z', b); F('M-22 8 L10 -2 L14 5 L-16 14Z', a); F('M6 12 L32 6 L30 0 L8 5Z', b); }
    if (pd && f < 2) { F(`M-52 ${-h - 6} C-52 ${-h - 30} 52 ${-h - 30} 52 ${-h - 6} V${-h + 4} C40 ${-h - 12} -40 ${-h - 12} -52 ${-h + 4}Z`, P[0]); D(`M14 ${-h - 23} C36 ${-h - 21} 52 ${-h - 16} 52 ${-h - 6} V${-h + 4} C44 ${-h - 6} 28 ${-h - 9} 14 ${-h - 9.6}Z`, P[1]); F(`M-9 ${-h - 12} C-9 ${-h - 34} 9 ${-h - 34} 9 ${-h - 12} C5 ${-h - 7} -5 ${-h - 7} -9 ${-h - 12}Z`, n > 4 ? '#ffc22e' : '#2d6fd2'); }
  }];
  COISAS[`pV.${n}.${f}`] = [60, 240, 84, () => {                         // o do lado vê-se de perfil: uma fila de tábuas entre as duas torres
    if (f === 1) for (let y = -64; y <= 66; y += 13) { F(`M-9 ${y + 6} V${y - h} H9 V${y + 6}Z`, a); D(`M1 ${y + 6} V${y - h} H9 V${y + 6}Z`, b); D(`M-9 ${y - h + 8} H9 v4 H-9Z`, pd ? '#9aa3b3' : '#5a3a2a'); }
    else if (f === 2) { F('M-10 -30 V-52 L2 -44 L6 -30Z', a); F('M-14 24 L8 12 L13 20 L-9 32Z', b); F('M-8 62 V44 L6 50 L8 62Z', a); }
  }];
}

/* ---------- Casas novas, Casa do Povo, jardim, poço e ruínas ---------- */
function larV(v) {
  const [te, te2] = [['#8a5cd0', '#6a40ad'], ['#3f7fd0', '#2b5ca0'], ['#e0862a', '#b5651a']][v]; F('M22 -80 V-106 H35 V-70Z', '#a3a9ae'); F('M-45 6 V-42 H45 V6Z', '#fff3dc'); D('M16 6 V-42 H45 V6Z', '#e2cfa8'); D('M-45 6 v-6 h90 v6Z', '#9a6a45'); F('M-12 6 V-20 C-12 -30 10 -30 10 -20 V6Z', ['#3fa84f', '#e2434a', '#2f7fe0'][v]); D('M2 6 V-27 C7 -26 10 -24 10 -20 V6Z', 'rgba(28,19,32,.2)'); e(5.4, -9, 1.7, 1.7, '#ffd23c');
  for (const x of [-37, 21]) { F(`M${x} -33 h15 v14 h-15Z`, '#ffe08a'); d(`M${x + 7.5} -33 v14 M${x} -26 h15`, '#7a4a35', 2); F(`M${x - 2} -18 h19 v5 h-19Z`, '#8a5a3c'); for (const q of [1, 6.4, 12]) e(x + q, -19.6, 2.7, 2.4, ['#ff5a8f', '#ffd23c', '#ffffff'][(q | 0) % 3]); }
  F('M-56 -38 L-30 -86 H30 L56 -38 C36 -32 -36 -32 -56 -38Z', te); D('M8 -86 H30 L56 -38 C44 -34 30 -33.4 16 -33 C20 -54 16 -72 8 -86Z', te2); d('M-40 -54 q6 5 12 0 q6 5 12 0 q6 5 12 0 q6 5 12 0 M-32 -70 q6 5 12 0 q6 5 12 0 q6 5 12 0', te2, 2);
}
for (const v of [0, 1, 2]) COISAS['lar.' + v] = [140, 140, 16, () => larV(v)];
COISAS['povo.1'] = [206, 216, 16, () => {
  F('M-17 -96 V-152 H17 V-96Z', '#fff3dc'); D('M5 -96 V-152 H17 V-96Z', '#e2cfa8'); F('M-24 -148 L0 -186 L24 -148Z', '#e2434a'); D('M0 -186 L24 -148 H5Z', '#b52c3a'); linha(0, -186, 0, -204, '#7a4a35', 3); F('M1 -203 L24 -197 L1 -189Z', '#ffc22e'); E(0, -128, 11, 11, '#ffffff'); if (!passe) { linha(0, -128, 0, -135, TINTA, 2.2); linha(0, -128, 5, -126, TINTA, 2.2); }
  F('M-72 6 V-52 H72 V6Z', '#fff3dc'); D('M34 6 V-52 H72 V6Z', '#e2cfa8'); F('M-86 -46 L-60 -98 H60 L86 -46 C50 -39 -50 -39 -86 -46Z', '#e2434a'); D('M24 -98 H60 L86 -46 C66 -42 44 -41 30 -40.6 C38 -62 34 -82 24 -98Z', '#b52c3a'); d('M-66 -62 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0 M-56 -80 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0 q7 6 14 0', '#b52c3a', 2);
  F('M-20 6 V-32 C-20 -46 20 -46 20 -32 V6Z', '#8a5a3c'); D('M0 6 V-42.6 C11 -42.4 20 -39 20 -32 V6Z', '#6b4330'); d('M0 5 V-42', TINTA, 2.4); for (const x of [-5, 5]) e(x, -14, 2, 2, '#ffd23c'); for (const x of [-58, -38, 38, 58]) { F(`M${x - 7} -20 V-34 C${x - 7} -42 ${x + 7} -42 ${x + 7} -34 V-20Z`, '#ffe08a'); d(`M${x} -40 V-20 M${x - 7} -29 h14`, '#7a4a35', 2); } D('M-74 0 H74 V7 H-74Z', '#b9b3c4');
  F('M-26 -58 H26 V-44 H-26Z', '#2d6fd2'); D('M-26 -58 H26 V-55 H-26Z', '#5f9bf0'); grupo(0, -47.6, 0, 0.62, 0.62, DESENHO_CORACAO);
}];
const canteiroF = (x, y, w, cs) => { F(`M${x - w} ${y} C${x - w} ${y - 9} ${x + w} ${y - 9} ${x + w} ${y} C${x + w} ${y + 8} ${x - w} ${y + 8} ${x - w} ${y}Z`, '#7a5236'); for (let k = 0; k < cs.length; k++) { const fx = x - w + 6 + k * (w * 2 - 12) / Math.max(1, cs.length - 1), fy = y - 5 - (k % 2) * 4; linha(fx, y, fx, fy - 3, '#3f8f45', 2); E(fx, fy - 5, 4, 4, cs[k]); e(fx, fy - 5, 1.6, 1.6, '#ffe27a'); } };
for (const n of [1, 2, 3, 4, 5]) COISAS['jardim.' + n] = [230, 150, 40, () => {
  if (n > 4) for (const x of [-100, 100]) { linha(x, 14, x, -34, '#8a5a3c', 4); F(`M${x - 8} -34 H${x + 8} L${x + 5} -50 H${x - 5}Z`, '#ffe27a'); F(`M${x - 10} -50 L${x} -60 L${x + 10} -50Z`, '#ffc22e'); }
  if (n > 3) { canteiroF(-58, -30, 26, ['#ff5a8f', '#ffd23c', '#ffffff', '#8a5cd0']); canteiroF(58, -30, 26, ['#ffd23c', '#ffffff', '#8a5cd0', '#ff7a4a']); for (const x of [-84, 84]) { linha(x, 6, x, -14, '#7d5643', 5); E(x, -30, 15, 18, '#4fa84a'); e(x + 4, -26, 10, 13, '#3a8a3e'); } canteiroF(-52, 24, 30, ['#ff5a8f', '#ffd23c', '#ffffff', '#ff5a8f', '#ffd23c']); canteiroF(52, 24, 30, ['#8a5cd0', '#ffffff', '#ff7a4a', '#8a5cd0', '#ffffff']); F('M-32 12 L-26 -2 H26 L32 12 C16 18 -16 18 -32 12Z', n > 4 ? '#e8c86a' : '#a9a3b3'); D('M8 -2 H26 L32 12 C24 15 16 16 9 16.4Z', n > 4 ? '#c99a3a' : '#7d7689'); F('M-22 -2 V-26 H22 V-2Z', n > 4 ? '#ffe08a' : '#c3bdcc'); D('M8 -2 V-26 H22 V-2Z', n > 4 ? '#e0b04a' : '#96909f'); grupo(0, -14, 0, 0.3, 0.3, () => F(ESTRELA5, '#ffc22e')); return; }
  const c = ['#ff5a8f', '#ffd23c', '#ffffff', '#8a5cd0', '#ff7a4a']; canteiroF(-58, -30, 26, c.slice(0, 4)); canteiroF(58, -30, 26, c.slice(1, 5)); if (n > 1) { for (const x of [-84, 84]) { linha(x, 6, x, -14, '#7d5643', 5); E(x, -30, 15, 18, '#4fa84a'); e(x + 4, -26, 10, 13, '#3a8a3e'); } }
  if (n < 2) { F('M-20 2 V-14 H20 V2Z', '#c98a4a'); D('M-22 -14 H22 V-9 H-22Z', '#a4662a'); for (const x of [-15, 15]) linha(x, 2, x, 9, '#5a3a2a', 4); } else { F('M-34 2 C-34 14 34 14 34 2 V-6 H-34Z', '#c3bdcc'); E(0, -6, 34, 10, '#dcd7e3'); e(0, -6, 28, 7, '#5fc0f5'); F('M-6 -6 L-4 -40 H4 L6 -6Z', '#c3bdcc'); E(0, -41, 17, 5, '#dcd7e3'); if (n > 2) { F('M-4 -44 L-3 -58 H3 L4 -44Z', '#c3bdcc'); grupo(0, -62, 0, 0.8, 0.8, () => F(ESTRELA5, '#ffc22e')); } if (!passe) d('M-10 -40 C-18 -32 -20 -20 -20 -8 M10 -40 C18 -32 20 -20 20 -8 M0 -44 V-52', '#bfe9ff', 3); }
  canteiroF(-52, 22, 30, c); canteiroF(52, 22, 30, c.slice().reverse()); if (n > 2) { canteiroF(0, 32, 18, c.slice(0, 3)); }
}];
for (const n of [1, 2, 3]) COISAS['poco.' + n] = [110, 120, 18, () => {
  if (n > 1) { F('M-42 4 C-42 18 42 18 42 4 L38 -6 H-38Z', '#b9b3c4'); D('M8 14 C30 13 42 9 42 4 L38 -6 H12Z', '#918b9e'); } const te = n > 2 ? ['#ffc22e', '#d18f14'] : n > 1 ? ['#3f8f94', '#2b6a72'] : ['#3f7fd0', '#2b5ca0'], w = n > 1 ? 1.16 : 1.06; grupo(0, n > 1 ? -2 : 0, 0, w, w, () => { COISAS['vila.poco'][3](); F('M-31 -48 L0 -76 L31 -48 L25 -44 L-25 -44Z', te[0]); D('M0 -76 L31 -48 L25 -44 L4 -44Z', te[1]); });
  for (const x of n > 2 ? [-40, 40, 48] : n > 1 ? [-42, 42] : [38]) { F(`M${x - 6} 10 C${x - 9} 0 ${x - 6} -6 ${x - 3} -8 H${x + 3} C${x + 6} -6 ${x + 9} 0 ${x + 6} 10Z`, '#c4703a'); D(`M${x - 4} -8 H${x + 4} V-5 H${x - 4}Z`, '#7fd4f5'); }
}];
for (const v of [0, 1, 2]) COISAS['ruina.' + v] = [170, 120, 16, () => {
  F('M-52 6 V-34 L-42 -28 L-34 -44 L-24 -20 L-14 -26 V6Z', '#6b5f5a'); D('M-24 6 V-20 L-14 -26 V6Z', '#4f4541'); F('M22 6 V-18 L32 -26 L38 -50 L48 -44 L52 6Z', '#6b5f5a'); D('M40 6 V-46 L48 -44 L52 6Z', '#4f4541'); D('M-52 6 v-7 h104 v7Z', '#3a2a2b'); T('M-44 4 L-6 -52', '#2c2024', 7); T(v % 2 ? 'M34 4 L6 -40' : 'M40 2 L-2 -30', '#2c2024', 7); T('M-20 6 L24 -12', '#3a2a2b', 6);
  for (const [x, y, r] of [[-30, 6, 9], [-8, 8, 11], [16, 7, 9], [34, 8, 8], [-46, 9, 6]]) E(x, y, r, r * 0.66, '#8d7f73'); for (const [x, y, r] of [[-12, 3, 6], [22, 3, 5]]) E(x, y, r, r * 0.66, '#5a4d48'); D('M-4 -8 C-6 -14 0 -16 0 -21 C5 -16 7 -12 4 -7Z', '#ff7a2a');
}];

/* ---------- Coisas soltas ---------- */
/* Placa com um martelo: aqui é preciso reconstruir */
const placaMartelo = (x, y, t) => { const q = Math.sin(t * 3) * 2; g.save(); g.translate(x, y + q); for (const p of [1, 0]) { passe = p; corLinha = TINTA; largLinha = 4.4; E(0, 0, 17, 17, '#ffc22e'); } passe = 0; g.rotate(-0.6 + Math.sin(t * 6) * 0.14); linha(0, 9, 0, -3, '#7a4a35', 3.6); D('M-8 -9 H8 V-2 H-8Z', '#5d6675'); g.restore(); };
function fumo(x, y, t, f) { for (let k = 0; k < 4; k++) { const z = (t * 0.28 + k / 4 + Math.abs(f || 0)) % 1; g.globalAlpha = 0.42 * (1 - z); e(x + Math.sin(z * 5 + k) * 9 + z * 12, y - z * 62, 7 + z * 13, 6 + z * 11, '#4a4046'); } g.globalAlpha = 1; }
/* A tocha de quem vem deitar fogo às casas */
function desenhaTocha(o, t) { const x = o.x - o.vira * 15, y = o.y - 30 + Math.sin(t * 9 + o.x) * 1.4; g.save(); g.translate(x, y); g.rotate(-0.2 * o.vira); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; linha(0, 12, 0, -9, '#7a4a35', 4); } passe = 0; e(0, -17, 19, 19, 'rgba(255,170,60,.28)'); chama(0, -8, 9, 27, t + o.x, '#ff5a1f'); chama(0, -8, 5.6, 17, t + o.x + 1, '#ffd24a'); g.restore(); }
/* O que uma pessoa pede, num balão por cima da cabeça */
const ICONE_P = {
  agua: () => { F('M0 -13 C7 -4 10 1 10 6 A10 10 0 0 1 -10 6 C-10 1 -7 -4 0 -13Z', '#4fb8f5'); D('M-5 6 C-5 9 -3 11 0 11.6', '#dff6ff'); }, doente: () => { F('M-4 -11 H4 V-4 H11 V4 H4 V11 H-4 V4 H-11 V-4 H-4Z', '#ff4a5e'); }, pergunta: () => { if (passe) return; g.font = '800 27px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#6b3fb0'; g.fillText('?', 0, 1); },
};
function balaoPede(p, x, y, t) {
  const q = p.quer, nome = 'pede.' + (q.t === 'comida' ? q.b : q.t), c = carimbo(nome, 60, 66, 14, () => { if (passe) { g.lineWidth = 8; g.strokeStyle = TINTA; g.lineJoin = 'round'; } const pt = new Path2D(); pt.roundRect(-21, -46, 42, 40, 14); const r = new Path2D('M-7 -8 L0 4 L7 -8Z'); if (passe) { g.stroke(pt); g.stroke(r); } else { g.fillStyle = '#ffffff'; g.fill(pt); g.fill(r); } if (q.t === 'comida') { if (!passe) grupo(0, -26, 0, 0.62, 0.62, () => { passe = 1; corLinha = TINTA; largLinha = 4; FOTOS[BENS[q.b].foto][1](); passe = 0; FOTOS[BENS[q.b].foto][1](); }); } else grupo(0, -26, 0, 0.92, 0.92, ICONE_P[q.t]); });
  const k = 1 + Math.sin(t * 3.4 + p.x) * 0.05; g.save(); g.translate(x, y); g.scale(k, k); poe(c, 0, 0, 1); g.restore();
}
/* Caras do povo, para o painel e para os cartões: 0 muito triste ... 3 muito feliz */
const CORES_CARA = ['#ff6b5e', '#ffa53c', '#ffd23c', '#8fe05a'];
const caraV = n => { E(0, 0, 20, 20, CORES_CARA[n]); if (passe) return; e(-7, -4, 2.7, 3.7, TINTA); e(7, -4, 2.7, 3.7, TINTA); d(['M-9 12 C-5 4 5 4 9 12', 'M-8 9.4 C-4 6.6 4 6.6 8 9.4', 'M-9 5 C-5 11 5 11 9 5', 'M-10.6 4 C-6 14 6 14 10.6 4'][n], TINTA, 3); if (n < 1) D('M-10 1 C-13 6 -11 9 -9 9 C-7 9 -6 6 -10 1Z', '#7fd4f5'); };
