/* =====================================================================
   3g. AS PERSONAGENS QUE SE PODEM ESCOLHER
   O corpo é sempre o mesmo (3-personagens); aqui estão as cores e os cabelos.
   ===================================================================== */
const paletas = new Map();
function paleta(h, prata) {
  h = h || heroiAgora(); const k = h.p * 100 + h.c * 2 + (prata ? 1 : 0); let q = paletas.get(k); if (q) return q;
  const H = HEROIS[h.p] || HEROIS[0], R = ROUPAS[h.c] || ROUPAS[0]; q = prata ? { ...H, ...COR_PRATA, brilho: '#dfe6ee', cabelo2: '#7f8c9b', laco: '#ffffff', fita: '#ffffff', bone: '#cfd8e2', bone2: '#a9b6c4', barba: H.barba && '#9aa7b6', oculos: H.oculos && '#ffffff', contas: H.contas && ['#ffffff', '#dfe6ee', '#ffffff'] } : { ...H, ...R, calca: '#4a3a4c', bota: '#2c1e2a' };
  paletas.set(k, q); return q;
}
const ALTO_CABELO = { afro: 6, totos: 1, rabo: 1, bone: 1 };
/* O que fica por trás do corpo: cabelos compridos, rabos de cavalo e tranças */
function cabeloTras(c, t, k) {
  const b = Math.sin(t * 0.7) * 1.4 + k * 3;
  if (c.estilo === 'comprido') { F(`M-11 -40 C${-17 - b * 0.4} -30 ${-17 - b} -18 ${-14 - b} -11.6 C-8 -9 7 -9.4 ${12.4 - b * 0.5} -12 C15 -20 15 -30 11 -40Z`, c.cabelo); D(`M5 -30 C13 -30 14 -20 ${12.4 - b * 0.5} -12 C9 -10.4 5 -9.8 1 -9.7 C6 -16 7 -24 5 -30Z`, c.cabelo2); }
  if (c.estilo === 'rabo') { F(`M-7 -47 C${-17 - b * 0.4} -51 ${-22 - b} -42 ${-20 - b} -28 C${-17 - b} -24 ${-14 - b} -26 ${-13 - b * 0.6} -30 C-13 -37 -11 -41 -6 -43Z`, c.cabelo); D(`M${-20 - b} -30 C${-21 - b} -38 -17 -44 -12 -46 C-16 -41 -17 -35 ${-16 - b} -26 C${-18 - b} -25.4 ${-19.4 - b} -27 ${-20 - b} -30Z`, c.brilho); }
  if (c.estilo === 'rastas') for (const [x, y, z] of [[-11, -20, 1], [-13.4, -23, 0.8], [11, -21, 0.4], [-8, -18.4, 0.6]]) T(`M${x * 0.86} -41 C${x * 1.2} -34 ${x * 1.16 - b * z * 0.5} -28 ${x - b * z} ${y}`, c.cabelo, 4.4);
  if (c.estilo === 'afro') { E(0.4, -41, 17.4, 15.4, c.cabelo); for (const [x, y] of [[-13, -49], [-6, -55], [3, -56], [11, -52], [16, -44], [-17, -41], [15, -35], [-15, -34]]) e(x, y, 4, 3.6, c.cabelo); }
}
/* O que fica à frente da cara */
function cabeloFrente(c, o, t) {
  const es = c.estilo;
  if (es === 'crespo') {
    F('M-12 -35 C-14 -45 -7 -50.5 0 -50 C8 -50.4 13.4 -45 12 -37 C10.6 -40.4 8.6 -42 6 -41.6 C3 -39.6 0 -43 -3 -41.2 C-6 -39.4 -8 -41 -9 -38.6 C-10 -37 -10.6 -35 -12 -35Z', c.cabelo); for (const [x, y] of [[-8, -47], [-2.5, -50], [4, -50], [9, -46]]) e(x, y, 3.6, 3.2, c.cabelo); e(-4, -47, 3.4, 1.5, c.brilho, -0.3);
  } else if (es === 'totos') {
    for (const p of [-1, 1]) { E(p * 11.4, -49.4, 6.6, 6.2, c.cabelo); e(p * 13, -52.4, 2.2, 1.5, c.brilho, p * 0.5); } F('M-12.2 -33 C-14 -45 -6.5 -49.8 0 -49.8 C7 -49.8 14 -45 12.2 -34 C10.4 -40.4 6 -43.4 0 -45.6 C-6 -43.4 -10.4 -40 -12.2 -33Z', c.cabelo); d('M0 -49.4 V-45.8', c.brilho, 1.1); for (const p of [-1, 1]) E(p * 7.6, -46.8, 2.5, 2.3, c.laco);
  } else if (es === 'franja') {
    F('M-12.4 -31 C-15 -45 -7 -51 1 -50.6 C9.4 -50.4 14.8 -44.6 12.6 -32 C11.4 -35.6 10.6 -38 9.8 -40.2 C7.6 -38.2 5.8 -39 4.6 -41.2 C2.4 -37.8 -1.4 -37.8 -3 -41 C-5 -37.8 -8 -38 -9.6 -40 C-10.6 -37.4 -11.4 -34.4 -12.4 -31Z', c.cabelo); d('M-7 -46.6 C-4 -48.8 0 -49 3 -48.2', c.brilho, 2);
  } else if (es === 'trancas') {
    F('M-12.2 -32 C-14.2 -45 -7 -50.2 0 -50.2 C7 -50.2 14.2 -45 12.2 -33 C10.6 -40 6 -43 0 -46 C-6 -43 -10.6 -40 -12.2 -32Z', c.cabelo); d('M0 -49.8 V-46.2 M-5 -48.6 C-7 -46 -9 -43 -10.4 -39 M5 -48.6 C7 -46 9 -43 10.4 -39', c.brilho, 1);
    for (const p of [-1, 1]) { const z = Math.sin(t * 0.7 + p) * 1 + (o.anda || 0) * -2; for (let j = 0; j < 4; j++) E(p * (12.4 + j * 0.2) + z * j * 0.3, -35 + j * 4.7, 3.1 - j * 0.12, 3, c.cabelo); (c.contas || []).forEach((q, j) => { if (j < 2) E(p * 13 + z * (1.2 + j * 0.2), -16.6 + j * 3.4, 2.2, 1.9, q); }); }
  } else if (es === 'rastas') {
    F('M-12.4 -34 C-14.4 -46 -7 -51.4 0 -51.2 C8 -51.4 14.4 -45.6 12.4 -36 C10 -39.6 5 -41 0 -41 C-5 -41 -10 -39 -12.4 -34Z', c.cabelo); for (const [x, a] of [[-7, -8.6], [-2.4, -3], [2.6, 3.2], [7.4, 9]]) T(`M${x} -49 L${a} -44`, c.cabelo, 4); d('M-6 -50 L-8 -45 M-1 -51 L-1.6 -45 M4 -51 L4.8 -45', c.brilho, 1.1); F('M-12.4 -41.4 C-6 -44.6 6 -44.6 12.4 -41.4 L12.2 -37.6 C6 -41 -6 -41 -12.2 -37.6Z', c.fita); T('M-12 -39 C-15 -38 -17 -35 -16.4 -31', c.fita, 2.8);
  } else if (es === 'comprido') {
    F('M-12.4 -28 C-15.4 -45 -7 -50.6 0.6 -50.6 C9 -50.6 15 -44.6 12.8 -29 C11.4 -35.6 8.4 -40.8 3 -43.4 C-1 -40.2 -7 -38.8 -9.8 -37 C-10.8 -34.6 -11.4 -31.4 -12.4 -28Z', c.cabelo); D('M4 -50.2 C11 -49 14.6 -43 12.8 -29 C11.8 -34.6 9.4 -39.6 5.8 -42.2 C7.6 -44.4 6.6 -48 4 -50.2Z', c.cabelo2); d('M-7.6 -45.6 C-5 -48 -2 -48.8 1 -48.6', c.brilho, 2); F('M8 -48 L15 -53 L15.4 -44.6Z', c.laco); F('M8 -48 L3.4 -54.6 L1 -47.6Z', c.laco); E(7.6, -48.4, 2, 2, c.laco);
  } else if (es === 'bone') {
    F('M-12 -33 C-12.8 -37 -12.4 -40 -11.4 -42 L-8.6 -40.4 C-9.6 -38 -10.6 -35.4 -12 -33Z', c.cabelo); F('M12 -34 C12.8 -37 12.6 -40 11.6 -42 L9 -40.4 C10 -38 11 -36 12 -34Z', c.cabelo); F('M-13 -40.6 C-13.6 -49.6 -6.6 -53 0 -53 C7.4 -53 13.6 -49.4 13 -40.6 C5 -43.4 -5 -43.4 -13 -40.6Z', c.bone); D('M3 -52.8 C10 -52 13.6 -48.6 13 -40.6 C10.4 -41.6 7.8 -42.2 5 -42.5 C7 -46 6 -50 3 -52.8Z', c.bone2); F('M-2 -43.4 C6 -44.4 17 -43 21 -38.6 C15 -38 5 -38.6 -2 -40.2Z', c.bone2); E(0, -53, 1.9, 1.5, c.bone2);
  } else if (es === 'rabo') {
    F('M-12.4 -31 C-14.8 -45 -7 -50.6 0 -50.6 C8 -50.6 14.6 -45 12.6 -31.6 C11.6 -35.4 11 -38 10.2 -40.4 C5 -38.2 -5 -38.2 -9.8 -40.4 C-10.8 -37.4 -11.6 -34.4 -12.4 -31Z', c.cabelo); d('M-7 -46.6 C-4 -48.6 0 -49 3.4 -48.2', c.brilho, 2); E(-8.4, -47.6, 3, 2.7, c.laco);
  } else if (es === 'afro') {
    F('M-12.6 -33 C-15 -46 -7 -51 0 -51 C8 -51 15 -46 12.6 -33.6 C11 -39.4 7 -42.4 0 -42.6 C-7 -42.4 -11 -39 -12.6 -33Z', c.cabelo); for (const [x, y] of [[-9, -42.6], [-4, -44], [1.4, -44.2], [6.6, -43.4], [10.4, -41.4]]) e(x, y, 2.6, 2.2, c.cabelo); e(-7, -52, 4.4, 2, c.brilho, -0.4); e(5, -54, 3, 1.4, c.brilho, 0.2);
  } else if (es === 'madeixa') {
    F('M-12.4 -32 C-14.6 -45 -8 -51.2 1 -51 C10 -50.8 15 -44.4 12.8 -32 C12 -35 11 -37.4 9.6 -39.4 C4 -39 -2 -41 -6 -45 C-7 -41.4 -9.4 -38.4 -11 -36.8 C-11.4 -35 -12 -33.4 -12.4 -32Z', c.cabelo); d('M-9.4 -43 C-9 -45.4 -7.6 -47.4 -5.6 -48.6', c.brilho, 1.8);
    F('M-4.6 -50.4 C3 -53.4 11.4 -50.6 14 -43 C16 -37 15.4 -29.6 12.4 -24.6 C12.6 -31 10.8 -36.4 7 -40.4 C3.6 -44 -1.6 -46.4 -4.6 -50.4Z', c.madeixa); D('M9 -49 C13 -45.6 15.6 -39 14.8 -32.4 C14.4 -29.4 13.6 -26.8 12.4 -24.6 C12.6 -31 10.8 -36.4 7 -40.4 C10 -41 10.6 -45 9 -49Z', mistura(c.madeixa, '#1c1320', 0.3));
  } else F('M-12 -34 C-13.8 -45.6 -6 -50 0 -50 C7 -50 13.4 -45.4 11.8 -35.6 C9.4 -41 4 -42.6 -1 -42 C-6 -41.6 -10 -39.4 -12 -34Z', c.cabelo);
  if (c.barba) { D('M-10 -33 C-9.6 -21.4 10.6 -20.4 11.6 -33 C8 -28.6 4.6 -31 2 -30.4 C-1.6 -31 -6.4 -29 -10 -33Z', c.barba); boca(2, -27.6, 4.8, { humor: o.humor === 'raiva' ? 'raiva' : o.humor || 'calmo' }, 0); }
  if (c.oculos && !passe) { g.strokeStyle = c.oculos; g.lineWidth = 1.5; for (const x of [-3, 6.2]) { g.beginPath(); g.arc(x, -34, 4.3, 0, TAU); g.stroke(); } linha(1.2, -34.4, 2, -34.4, c.oculos, 1.4); }
  if (c.f && !passe && o.humor !== 'dorme') for (const [x, s] of [[-5.9, -1], [9.1, 1]]) { linha(x, -36, x + s * 1.7, -37.4, TINTA, 1.1); linha(x + s * 0.3, -34.8, x + s * 2.1, -35.3, TINTA, 1.1); }
}
/* Visto de costas, na estrada da multidão */
function cabeloCostas(c, t) {
  const es = c.estilo, b = Math.sin(t * 0.9) * 1.6; if (es === 'afro') { E(0, -41, 17.4, 15.6, c.cabelo); for (const [x, y] of [[-13, -49], [-6, -55], [3, -56], [11, -52], [16, -44], [-17, -41], [15, -33], [-15, -33], [0, -27]]) e(x, y, 4, 3.6, c.cabelo); e(-6, -50, 4.6, 2.2, c.brilho, -0.4); return; }
  if (es === 'totos') for (const p of [-1, 1]) E(p * 11.4, -49.4, 6.6, 6.2, c.cabelo);
  F('M-12.4 -34 C-14 -45 -7 -50.5 0 -50.4 C7 -50.5 14 -45 12.4 -34 C11 -27 6 -25.4 0 -25.2 C-6 -25.4 -11 -27 -12.4 -34Z', c.cabelo); if (es === 'crespo') for (const [x, y] of [[-8, -47], [-2.5, -50], [4, -50], [9, -46], [-7, -27], [0, -25.6], [7, -27]]) e(x, y, 3.6, 3.2, c.cabelo); e(-4, -45, 4, 1.8, c.brilho, -0.3);
  if (es === 'comprido') { F(`M-12.4 -36 C-15 -26 ${-14 + b} -18 ${-11 + b} -11 C-4 -8.6 4 -8.6 ${11 + b} -11 C14 -18 15 -26 12.4 -36Z`, c.cabelo); d(`M-5 -34 C-6 -26 -5 -18 ${-4 + b} -12 M5 -34 C6 -26 5 -18 ${4 + b} -12`, c.cabelo2, 1.8); F('M0 -47 L-8 -52 L-7 -43Z', c.laco); F('M0 -47 L8 -52 L7 -43Z', c.laco); }
  if (es === 'rabo') { F(`M-4 -46 C-7 -36 ${-6 + b} -24 ${b} -15 C${6 + b} -24 7 -36 4 -46Z`, c.brilho); E(0, -46, 4, 3, c.laco); }
  if (es === 'trancas') for (const p of [-1, 1]) { for (let j = 0; j < 5; j++) E(p * 8 + b * j * 0.2, -31 + j * 4.4, 3.2, 3, c.cabelo); E(p * 8 + b, -9.6, 2.2, 2, (c.contas || ['#fff'])[p > 0 ? 1 : 0]); }
  if (es === 'rastas') { for (const x of [-9, -4.6, 0, 4.6, 9]) T(`M${x} -38 C${x * 1.2} -30 ${x * 1.15 + b} -24 ${x + b} ${-17 - Math.abs(x) * 0.2}`, c.cabelo, 4.4); D('M-12.8 -42 C-6 -45 6 -45 12.8 -42 L12.6 -38 C6 -41 -6 -41 -12.6 -38Z', c.fita); }
  if (es === 'madeixa') { F('M-2 -51 C8 -52.6 14.6 -46 14.4 -36 C14.2 -31 13 -27 11 -24.4 C10.6 -34 6 -43 -2 -51Z', c.madeixa); D('M6 -50 C13 -46.6 15.4 -36 11 -24.4 C11 -34 9.6 -43 6 -50Z', mistura(c.madeixa, '#1c1320', 0.3)); }
  if (es === 'bone') { F('M-13 -39 C-14 -50 -7 -53 0 -53 C7 -53 14 -50 13 -39 C6 -36.6 -6 -36.6 -13 -39Z', c.bone); D('M4 -52.6 C10 -51.4 13.8 -48 13 -39 C10.4 -38 7.6 -37.4 5 -37.2 C8 -42 7 -49 4 -52.6Z', c.bone2); }
}
/* Um retrato redondo, para escolher ou para mostrar quem está a jogar */
const pintaHeroi = (cv, h, esc, x, y, o) => pintaEm(cv, () => luis(1, { h, patamar: 0, ox: 0.3, oy: 0.1, vira: 1, humor: 'calmo', ...o }), esc, x, y);
