/* =====================================================================
   4. CENÁRIO: chão, árvores, casas, fendas, objetos e números
   ===================================================================== */
const ROSA = '#ff2e7e';                       // a cor das fendas, sempre a mesma
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mistura = (a, b, f) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, '0')).join(''); };

const TEMAS = {
  raizes: { chao: '#2f7d5b', m1: '#297150', m2: '#378a66', fora: '#12382f', borda: '#1d5443', luz: '#59b184', ar: 'esporo' },
  gelo: { chao: '#dceff4', m1: '#cde5ed', m2: '#ebf8fa', fora: '#1f5a80', borda: '#9ccbdd', luz: '#ffffff', ar: 'neve' },
  fogo: { chao: '#54383f', m1: '#4a3038', m2: '#604149', fora: '#ff6a22', borda: '#2f1c24', luz: '#7a5560', ar: 'faulha' },
  final: { chao: '#7a2455', m1: '#6e1f4c', m2: '#872a5f', fora: '#16060f', borda: '#4c1235', luz: '#b9447f', ar: 'estrela' },
  torre: { chao: '#b8b2d4', m1: '#aba4c9', m2: '#c6c1e0', fora: '#4a76c4', borda: '#756d9f', luz: '#e9e6f7', ar: 'estrela' },
};
function temaVila() {                         // a vila cura-se a cada fenda fechada
  const f = Math.min(1, J.fechadas / 4);
  return { chao: mistura('#8b7a66', '#74b356', f), m1: mistura('#7f6e5c', '#69a64d', f), m2: mistura('#978671', '#82c063', f),
    fora: mistura('#3f3a3a', '#2f6b47', f), borda: mistura('#5d5148', '#4a8a4a', f), luz: mistura('#a89781', '#a9d97a', f), ar: f < 1 ? 'cinza' : 'esporo', saude: f };
}
const temaAtual = () => (M.i < 0 ? temaVila() : TEMAS[M.lugar || (M.academia ? 'academia' : FENDAS[M.i].id)]);

/* ---------- Carimbos: desenha-se uma vez, usa-se muitas ---------- */
let carimbos = new Map();
function carimbo(nome, w, h, chao, fn, traco) {
  let c = carimbos.get(nome);
  if (!c) {
    const S = ESC * DPR, tela2 = document.createElement('canvas');
    tela2.width = Math.ceil(w * S); tela2.height = Math.ceil(h * S);
    const antes = g; g = tela2.getContext('2d'); g.scale(S, S); g.translate(w / 2, h - chao); g.lineJoin = 'round';
    passe = 1; corLinha = TINTA; largLinha = traco || 4; fn(); passe = 0; fn();
    g = antes; c = { tela2, w, h, chao }; carimbos.set(nome, c);
  }
  return c;
}
const poe = (c, x, y, esc) => g.drawImage(c.tela2, x - c.w / 2 * esc, y - (c.h - c.chao) * esc, c.w * esc, c.h * esc);

/* ---------- Chão em azulejos ---------- */
const AZ = 320;
let azulejo = null;
function fazChao(tema, chave) {
  if (azulejo && azulejo.chave === chave) return azulejo;
  const S = ESC * DPR, lado = Math.round(AZ * S), c = document.createElement('canvas');
  c.width = c.height = lado;
  const k = c.getContext('2d'), rnd = semente(77);
  k.scale(lado / AZ, lado / AZ); k.fillStyle = tema.chao; k.fillRect(0, 0, AZ, AZ); k.lineCap = 'round';
  const repete = (n, fn) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * AZ, y = rnd() * AZ, a = [rnd(), rnd(), rnd()];
      for (const ox of [-AZ, 0, AZ]) for (const oy of [-AZ, 0, AZ]) {
        if (x + ox < -80 || x + ox > AZ + 80 || y + oy < -80 || y + oy > AZ + 80) continue;
        k.save(); k.translate(x + ox, y + oy); fn(a); k.restore();
      }
    }
  };
  repete(10, a => {
    k.fillStyle = a[0] < 0.5 ? tema.m1 : tema.m2;
    const r = 18 + a[1] * 30;
    for (const [x, y, w, h] of [[0, 0, 1.3, 0.8], [0.8, 0.3, 0.7, 0.5], [-0.7, -0.35, 0.6, 0.45]]) { k.beginPath(); k.ellipse(x * r, y * r, w * r, h * r, 0, 0, TAU); k.fill(); }
  });
  if (tema === TEMAS.gelo) repete(9, a => { k.strokeStyle = '#bfdbe6'; k.lineWidth = 2; k.beginPath(); k.moveTo(-12 - a[0] * 14, 0); k.quadraticCurveTo(0, -6, 12 + a[1] * 14, 0); k.stroke(); });
  else if (tema === TEMAS.fogo) {
    repete(6, a => { k.strokeStyle = '#3b252c'; k.lineWidth = 2.4; k.beginPath(); k.moveTo(-18, 4); k.lineTo(-5, -3 + a[0] * 6); k.lineTo(4, 5 - a[1] * 8); k.lineTo(18, a[2] * 8 - 4); k.stroke(); });
    repete(5, a => { k.fillStyle = '#ff8a3a'; k.beginPath(); k.arc(0, 0, 1 + a[0] * 1.4, 0, TAU); k.fill(); });
  } else if (tema === TEMAS.final) {
    repete(12, a => { k.fillStyle = a[1] < 0.3 ? '#ffd3e4' : '#b9447f'; k.beginPath(); k.arc(0, 0, 1 + a[0] * 1.6, 0, TAU); k.fill(); });
    repete(4, a => { k.strokeStyle = '#97336b'; k.lineWidth = 2; k.beginPath(); k.arc(0, 0, 9 + a[0] * 9, a[1] * 6, a[1] * 6 + 3.6); k.stroke(); });
  } else if (tema === TEMAS.torre) {                     // lajes de pedra
    k.lineWidth = 3; k.strokeStyle = '#9d95bf'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const X = x * 80 + (y % 2 ? 40 : 0); k.strokeRect(X, y * 80, 80, 80); if (y % 2 && x === 3) k.strokeRect(X - AZ, y * 80, 80, 80); }
    repete(7, a => { k.strokeStyle = '#958db8'; k.lineWidth = 2; k.beginPath(); k.moveTo(-12, 3); k.lineTo(-3, -3 + a[0] * 5); k.lineTo(5, 4 - a[1] * 7); k.lineTo(13, a[2] * 6 - 3); k.stroke(); });
  } else {
    const seco = tema.saude !== undefined && tema.saude < 0.5;
    repete(seco ? 8 : 20, a => { k.strokeStyle = tema.luz; k.lineWidth = 2; k.beginPath(); for (const q of [-1, 0, 1]) { k.moveTo(q * 3, 0); k.lineTo(q * 5.4, -5 - a[0] * 4 + Math.abs(q) * 2); } k.stroke(); });
    if (seco) repete(12, a => { k.fillStyle = a[0] < 0.4 ? '#4f443e' : tema.luz; k.beginPath(); k.ellipse(0, 0, 2 + a[1] * 3, 1.4 + a[1] * 1.6, a[2] * 3, 0, TAU); k.fill(); });
  }
  return (azulejo = { chave, c, lado });
}

/* ---------- Árvores, rochas e companhia ---------- */
const COISAS = {
  'raizes.grande': [118, 142, 16, v => {
    F('M-30 4 C-20 2 -15 -6 -14 -18 L-13 -44 L13 -44 L14 -18 C15 -6 20 2 31 3 C22 8 14 5 9 1 C7 8 -5 8 -7 1 C-13 6 -22 9 -30 4Z', '#73503f'); D('M4 -44 L13 -44 L14 -18 C15 -6 20 2 31 3 C22 8 14 5 9 1 C7 5 3 6.4 0 6.4 C7 -8 7 -26 4 -44Z', '#553a32'); d('M-8 -36 C-9 -24 -9 -16 -11 -8 M-2 -30 V-16', '#553a32', 1.8);
    const c = v ? ['#3f9a58', '#2d7a4b', '#79c768'] : ['#4aa75b', '#33844e', '#8fd678'];
    E(-26, -62, 24, 20, c[0]); E(26, -62, 24, 20, c[0]); E(0, -84, 31, 26, c[0]); E(0, -54, 27, 16, c[0]);
    e(8, -50, 30, 11, c[1]); e(34, -58, 14, 14, c[1]); e(16, -72, 26, 18, c[1]); e(-4, -78, 30, 22, c[0]); e(-26, -64, 20, 14, c[0]);
    e(-12, -94, 14, 8, c[2], -0.3); e(-32, -70, 8, 5, c[2], -0.3); e(12, -80, 5, 3.4, c[2]);
  }],
  'raizes.medio': [76, 62, 12, v => {
    if (v) { F('M-22 3 C-27 -10 -18 -25 -4 -27 C12 -29 25 -16 23 2 C12 8 -12 8 -22 3Z', '#8a9a94'); D('M4 -27 C18 -26 25 -14 23 2 C16 6 8 7 0 7 C12 -4 14 -18 4 -27Z', '#64746f'); D('M-23 -10 C-20 -22 -8 -28 4 -27 C10 -26 14 -23 17 -19 C10 -21 8 -15 3 -18 C-2 -21 -4 -14 -10 -16 C-15 -18 -18 -10 -23 -10Z', '#5cb65e'); }
    else { F('M-19 2 C-18 -6 -17 -14 -18 -22 C-10 -27 10 -27 18 -22 C17 -14 18 -6 22 3 C10 8 -10 8 -19 2Z', '#7d5643'); D('M6 -25 C11 -25 15 -24 18 -22 C17 -14 18 -6 22 3 C15 6 8 7 2 7 C10 -4 11 -16 6 -25Z', '#5a3d33'); E(0, -23, 18, 6.6, '#c99a6b'); d('M-9 -23 a9 3.2 0 1 0 18 0 a9 3.2 0 1 0 -18 0 M-3.6 -23 a3.6 1.4 0 1 0 7.2 0', '#98694a', 1.5); D('M-20 -4 C-15 -10 -10 -4 -12 4 C-16 4 -19 3 -20 -4Z', '#5cb65e'); }
  }],
  'raizes.orla': [150, 130, 20, v => {
    const c = v ? ['#1f5f46', '#174b39', '#2d7a55'] : ['#246a4d', '#1a523e', '#358a60'];
    E(-34, -30, 32, 27, c[0]); E(34, -32, 32, 28, c[0]); E(0, -58, 39, 32, c[0]); E(0, -20, 34, 22, c[0]); e(14, -28, 40, 22, c[1]); e(-6, -50, 34, 26, c[0]); e(-34, -32, 24, 18, c[0]); e(-16, -70, 16, 9, c[2], -0.3); e(-42, -42, 10, 6, c[2], -0.3); e(20, -52, 7, 4.6, c[2]);
  }],
  'gelo.grande': [104, 138, 14, v => {
    linha(0, 0, 0, -18, '#6b4a44', 12); const c = v ? '#2c7480' : '#2f6a86', q = v ? '#205863' : '#234f69';
    for (const [y, w, h] of [[-12, 40, 42], [-38, 32, 38], [-62, 24, 38]]) { F(`M${-w} ${y} Q0 ${y + 11} ${w} ${y} L4 ${y - h} L-4 ${y - h}Z`, c); D(`M${w} ${y} Q${w * 0.5} ${y + 6} 0 ${y + 5.6} L4 ${y - h}Z`, q); D(`M${-w * 0.72} ${y - h * 0.28} L-4 ${y - h} L4 ${y - h} L${w * 0.72} ${y - h * 0.28} L${w * 0.42} ${y - h * 0.4} L${w * 0.2} ${y - h * 0.22} L${-w * 0.08} ${y - h * 0.42} L${-w * 0.4} ${y - h * 0.2}Z`, '#ffffff'); }
  }],
  'gelo.medio': [78, 74, 10, v => {
    F('M-24 3 L-29 -16 L-19 -31 L-9 -12 L-5 -46 L6 -56 L13 -36 L17 -20 L27 -26 L29 -7 L22 4 L0 7Z', '#8fd0ee'); D('M6 -56 L13 -36 L17 -20 L27 -26 L29 -7 L22 4 L0 7 L6 -20Z', '#5da9d3'); D('M-19 -31 L-9 -12 L-14 4 L-24 3 L-29 -16Z', '#b7e6f8'); D('M-5 -46 L6 -56 L2 -22 L-6 -10Z', '#e6f9ff');
  }],
  'gelo.orla': [150, 150, 24, v => {
    F('M-62 10 L-44 -50 L-28 -34 L-6 -100 L16 -46 L34 -66 L62 10 Q0 24 -62 10Z', v ? '#5b9cc0' : '#4f8fb5'); D('M-6 -100 L16 -46 L34 -66 L62 10 Q30 18 6 18 L-2 -40Z', v ? '#3f7ba1' : '#376f96'); D('M-44 -50 L-28 -34 L-6 -100 L6 -70 L-2 -62 L-9 -70 L-20 -30 L-32 -20 L-38 -30 L-52 -18Z', '#ffffff'); D('M34 -66 L44 -36 L36 -42 L28 -34 L24 -54Z', '#ffffff');
  }],
  'fogo.grande': [100, 124, 14, v => {
    for (const [x, h, w] of v ? [[-22, 48, 13], [20, 62, 13], [-2, 86, 14], [32, 26, 10]] : [[22, 44, 13], [-20, 66, 13], [2, 78, 14], [-34, 24, 10]]) {
      F(`M${x - w} -2 V${-h} L${x - w * 0.5} ${-h - 6} H${x + w * 0.5} L${x + w} ${-h} V-2 L${x} 5Z`, '#7b6470'); D(`M${x + w * 0.24} ${-h + 5} L${x + w} ${-h} V-2 L${x} 5Z`, '#574450'); D(`M${x - w} ${-h} L${x - w * 0.5} ${-h - 6} H${x + w * 0.5} L${x + w} ${-h} L${x + w * 0.3} ${-h + 5} H${x - w * 0.5}Z`, '#a48c98');
    }
    d(v ? 'M-4 -60 L0 -46 L-5 -34 L1 -20' : 'M0 -54 L5 -42 L0 -30 L4 -16', '#ff7a1f', 2.6); d(v ? 'M-4 -60 L0 -46' : 'M0 -54 L5 -42', '#ffe27a', 1.2);
  }],
  'fogo.medio': [84, 72, 12, v => {
    if (v) { for (const [x, h] of [[-20, 24], [-7, 34], [7, 34], [20, 24]]) T(`M${x} 2 C${x - 12} ${-h * 0.5} ${x - 5} ${-h} ${x + 9} ${-h - 3}`, '#efe0cd', 5); T('M-29 3 C-12 8 12 8 30 2', '#d3bfa8', 6.4); }
    else { F('M-15 3 C-13 -8 -13 -18 -20 -34 L-10 -26 L-5 -48 L2 -28 L13 -40 L10 -14 C10 -8 13 -2 18 3 C8 8 -6 8 -15 3Z', '#4b3440'); D('M2 -28 L13 -40 L10 -14 C10 -8 13 -2 18 3 C12 6 6 6.6 1 6.6 C6 -8 6 -18 2 -28Z', '#33222c'); d('M-6 -20 L-3 -10 L-6 -2 M4 -14 L3 -5', '#ff7a1f', 2.2); }
  }],
  'fogo.orla': [140, 130, 22, v => {
    F('M-58 12 L-50 -26 L-34 -12 L-20 -72 L-4 -28 L14 -92 L30 -30 L44 -48 L60 12 Q0 24 -58 12Z', '#4b323c'); D('M14 -92 L30 -30 L44 -48 L60 12 Q34 18 12 18 L18 -30Z', '#33212a'); D('M-20 -72 L-4 -28 L-8 -8 L-22 -26Z', '#6d4d59'); D('M14 -92 L20 -66 L10 -40 L4 -58Z', '#6d4d59'); d(v ? 'M-30 6 L-26 -8 L-32 -18 M24 8 L28 -8' : 'M36 6 L32 -10 L38 -20 M-12 8 L-16 -8', '#ff7a1f', 3);
  }],
  'final.grande': [92, 140, 20, v => {
    e(0, 2, 26, 8, 'rgba(22,6,15,.45)');
    F('M-19 -16 L-23 -78 L-9 -104 L12 -108 L23 -82 L19 -20 L3 -8Z', '#e3c3d5'); D('M12 -108 L23 -82 L19 -20 L3 -8 L8 -70Z', '#a97b9b'); D('M-23 -78 L-9 -104 L12 -108 L6 -78Z', '#f9e4ee');
    d(v ? 'M-10 -64 L-3 -54 L-10 -44 L-3 -34 M-12 -54 H0' : 'M-9 -62 L0 -52 L-9 -42 Z M-6 -32 H0', ROSA, 3.4);
    E(-28, -6, 5, 3.6, '#c79bb6'); E(27, -2, 4, 3, '#c79bb6');
  }],
  'final.medio': [76, 74, 12, v => {
    F('M-22 3 L-26 -18 L-17 -34 L-9 -14 L-3 -50 L8 -56 L15 -30 L16 -14 L25 -22 L28 -6 L20 5 L0 8Z', '#ff86b4'); D('M8 -56 L15 -30 L16 -14 L25 -22 L28 -6 L20 5 L0 8 L7 -18Z', '#d14a86'); D('M-17 -34 L-9 -14 L-13 4 L-22 3 L-26 -18Z', '#ffb7d3'); D('M-3 -50 L8 -56 L3 -20 L-4 -10Z', '#ffe6ef');
  }],
  'final.orla': [140, 130, 22, v => {
    F(v ? 'M-50 10 L-46 -46 L-22 -46 L-18 -4 L4 -4 L8 -92 L20 -84 L34 -96 L40 10 Q0 22 -50 10Z' : 'M-52 10 L-40 -30 L-26 -10 L-14 -88 L2 -98 L12 -20 L22 -60 L44 -54 L48 10 Q0 22 -52 10Z', '#9a6d8d'); D(v ? 'M20 -84 L34 -96 L40 10 Q20 16 14 16Z M-34 -46 L-22 -46 L-18 -4 L-24 14Z' : 'M2 -98 L12 -20 L10 16 L-2 -30Z M34 -57 L44 -54 L48 10 L36 14Z', '#6d4666'); D(v ? 'M-48 -50 h28 v8 h-28Z' : 'M20 -64 h26 v9 h-26Z', '#c79bb6');
  }],
  'vila.arvore': [112, 124, 14, v => {
    const s = J.fechadas / 4 > v;
    F('M-14 4 C-8 0 -7 -10 -7 -20 L-8 -40 L8 -40 L7 -20 C7 -10 8 0 15 3 C6 8 -6 8 -14 4Z', s ? '#7d5643' : '#4b3a3c'); D('M2 -40 L8 -40 L7 -20 C7 -10 8 0 15 3 C10 6 5 7 1 7 C5 -8 5 -24 2 -40Z', s ? '#5a3d33' : '#33272b');
    if (s) { E(-20, -54, 21, 18, '#58b04f'); E(21, -54, 21, 18, '#58b04f'); E(0, -74, 26, 22, '#58b04f'); E(0, -48, 24, 14, '#58b04f'); e(8, -46, 28, 11, '#3f8f45'); e(26, -52, 14, 13, '#3f8f45'); e(-4, -68, 26, 19, '#58b04f'); e(-10, -82, 12, 7, '#9ade72', -0.3); for (const [x, y] of [[-20, -50], [2, -60], [20, -62], [-6, -80]]) { e(x, y, 4, 4, '#e8413f'); e(x - 1.2, y - 1.4, 1.2, 1.2, '#ffb3a0'); } }
    else { T('M-4 -38 L-18 -58 L-16 -74 M-18 -58 L-30 -64 M4 -38 L14 -60 L10 -80 M14 -60 L28 -70 M0 -40 L-2 -66', '#4b3a3c', 6); }
  }],
  'vila.poco': [84, 96, 14, () => {
    for (const p of [-1, 1]) linha(p * 19, -14, p * 19, -52, '#8a6242', 5);
    F('M-26 -14 C-26 2 -20 8 0 8 C20 8 26 2 26 -14Z', '#a3a9ae'); D('M8 7.6 C22 6 26 0 26 -14 L10 -14Z', '#7c848c'); E(0, -14, 26, 9, '#c0c6ca'); e(0, -14, 19, 5.8, '#23384a'); e(-4, -12.6, 8, 2, '#3f78a8'); d('M-22 -4 H-10 M-4 -2 H8 M-14 3 H-2 M12 -4 H20', '#7c848c', 1.6);
    F('M-31 -48 L0 -76 L31 -48 L25 -44 L-25 -44Z', '#b0503f'); D('M0 -76 L31 -48 L25 -44 L4 -44Z', '#84382f'); linha(0, -44, 0, -26, '#d9c39c', 1.6); F('M-5 -27 h10 l-1.4 9 h-7.2Z', '#8a6242');
  }],
  'nada': [2, 2, 1, () => {}],
};
for (let c = 0; c < 3; c++) for (const boa of [0, 1]) COISAS[`casa${c}.${boa}`] = [156, 158, 16, () => casa(c, boa)];

function casa(c, boa) {
  const [te, te2] = [['#c4553f', '#983a31'], ['#3f8f94', '#2b6a72'], ['#d9982f', '#ad7122']][c];
  const pa = boa ? '#f3e4c8' : '#8d7f73', pa2 = boa ? '#d6c09a' : '#6b6059', vi = boa ? '#7a4a35' : '#3a2a2b';
  if (boa) { F('M26 -86 V-118 H40 V-74Z', '#a3a9ae'); D('M34 -118 H40 V-74 L34 -79Z', '#7c848c'); }
  if (boa) F('M-50 6 V-46 H50 V6Z', pa); else F('M-50 6 V-46 L-36 -40 L-24 -52 L-8 -36 L6 -44 L18 -30 L30 -38 L40 -22 L50 -28 V6Z', pa);
  D(boa ? 'M18 6 V-46 H50 V6Z' : 'M18 6 V-30 L30 -38 L40 -22 L50 -28 V6Z', pa2);
  for (const x of boa ? [-48, -20, 18, 47] : [-48, -20, 18]) D(`M${x - 2.6} 6 V${boa ? -46 : -34} h5.2 V6Z`, vi);
  D(`M-50 6 v-5 h100 v5Z`, vi); d(boa ? 'M-46 -4 L-22 -40 M20 -40 L45 -4' : 'M-46 -4 L-26 -36', vi, 4);
  F('M-13 6 V-22 C-13 -32 11 -32 11 -22 V6Z', boa ? '#8a5a3c' : '#241a1f'); if (boa) { D('M2 6 V-29 C8 -28.4 11 -26 11 -22 V6Z', '#6b4330'); e(6, -10, 1.8, 1.8, '#ffd23c'); }
  if (boa) { F('M-42 -34 h16 v14 h-16Z', '#ffe08a'); d('M-34 -34 v14 M-42 -27 h16', vi, 2); F('M26 -34 h15 v14 h-15Z', '#ffd062'); d('M33.5 -34 v14 M26 -27 h15', vi, 2); }
  if (boa) {
    F('M-62 -40 C-46 -62 -40 -78 -34 -96 H34 C40 -78 46 -62 62 -40 C40 -34 -40 -34 -62 -40Z', te); D('M10 -96 H34 C40 -78 46 -62 62 -40 C46 -36 32 -35.4 18 -35.2 C22 -58 18 -78 10 -96Z', te2);
    d('M-44 -58 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 M-38 -76 q6 6 12 0 q6 6 12 0 q6 6 12 0 M-54 -44 q6 5 12 0 q6 5 12 0 q6 5 12 0', te2, 2);
  } else {
    T('M-60 -40 L-30 -92 M-44 -46 L-18 -86 M44 -34 L20 -74', '#4b3436', 6); F('M-62 -40 C-52 -54 -46 -66 -42 -78 L-28 -70 L-30 -58 L-14 -52 L-20 -38 C-36 -36 -50 -37 -62 -40Z', mistura(te, '#4b3a3a', 0.55)); D('M-30 -58 L-14 -52 L-20 -38 L-32 -37Z', mistura(te2, '#33272b', 0.5));
    F('M34 8 L42 -4 L54 -2 L58 8Z', '#7c7470'); F('M-62 10 L-56 2 L-46 4 L-44 10Z', '#6b6059');
  }
}

/* Pormenores rasteiros */
const ENFEITES = {
  raizes: [() => d('M-7 0 C-6 -6 -9 -9 -11 -11 M0 0 V-13 M7 0 C6 -6 9 -9 11 -11', '#5fbf83', 2.6), () => { for (const a of [0, 1, 2, 3, 4]) e(Math.cos(a * 1.257) * 3.4, -4 + Math.sin(a * 1.257) * 3, 2.4, 2.4, '#fff'); e(0, -4, 2, 2, '#ffd23c'); }, () => { D('M-2 0 V-6 H2 V0Z', '#f3e2c4'); D('M-6 -5 C-5 -12 5 -12 6 -5Z', '#c493e6'); }],
  gelo: [() => { D('M-15 1 C-11 -8 10 -9 15 1Z', '#fff'); D('M3 -5.6 C9 -5 13 -2 15 1 H4Z', '#cfe4ec'); }, () => d('M-6 -3 L6 3 M-6 3 L6 -3 M0 -6 V6', '#a9d3e4', 1.8), () => { D('M-6 1 L-3 -9 L1 1Z', '#8fd0ee'); D('M1 1 L4 -6 L8 1Z', '#5da9d3'); }],
  fogo: [() => { D('M-8 1 L-5 -6 L2 -7 L7 1Z', '#7b6470'); D('M2 -7 L7 1 H0Z', '#574450'); }, () => d('M-10 0 L-3 -3 L3 2 L10 -1', '#ff7a1f', 2.4), () => { d('M-7 0 L7 -4', '#efe0cd', 3); for (const [x, y] of [[-7, 1], [-8, -1.6], [7, -5.6], [8, -3]]) e(x, y, 2, 2, '#efe0cd'); }],
  final: [() => D('M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z', '#ff9cc2'), () => { D('M-7 1 L-3 -7 L3 -6 L6 1Z', '#c79bb6'); D('M3 -6 L6 1 H1Z', '#8d5f80'); }, () => d('M-8 0 C-8 -8 6 -8 5 0 C4 5 -3 4 -2 0', '#b9447f', 2.4)],
  ruina: [() => { D('M-12 1 L-10 -3 L11 -6 L12 -2Z', '#3a2a2b'); }, () => { D('M-7 1 L-4 -6 L3 -5 L6 1Z', '#6b6059'); D('M3 -5 L6 1 H0Z', '#544a45'); }, () => { e(0, 0, 9, 3.6, 'rgba(50,40,40,.4)'); }],
  torre: [() => d('M-9 2 L-3 -3 L3 2 L9 -2', '#958db8', 2.2), () => D('M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2Z', '#ffe27a'), () => { D('M-8 1 L-5 -5 L2 -6 L7 1Z', '#8d86ad'); D('M2 -6 L7 1 H0Z', '#6f678f'); }],
  prado: [() => { for (const a of [0, 1, 2, 3, 4]) e(Math.cos(a * 1.257) * 3.4, -5 + Math.sin(a * 1.257) * 3, 2.4, 2.4, '#ff7fa8'); e(0, -5, 2, 2, '#ffe27a'); }, () => { for (const a of [0, 1, 2, 3, 4]) e(Math.cos(a * 1.257) * 3.4, -5 + Math.sin(a * 1.257) * 3, 2.4, 2.4, '#fff'); e(0, -5, 2, 2, '#ffb52e'); }, () => d('M-6 0 C-5 -5 -8 -8 -9 -9 M0 0 V-11 M6 0 C5 -5 8 -8 9 -9', '#a9d97a', 2.4)],
};

/* ---------- As fendas: um rasgo branco e cor-de-rosa ---------- */
function rasgo(x, y, larg, alt, t, sem, deitado) {
  const n = 8, rnd = semente(sem), pts = [[0, -1.06]];
  for (const lado of [1, -1]) {
    for (let i = 1; i < n; i++) {
      const v = lado > 0 ? -1 + i / n * 2 : 1 - i / n * 2;
      const w = Math.pow(1 - Math.abs(v), 0.72) * (i % 2 ? 1.22 : 0.66) * (0.85 + rnd() * 0.3) * (1 + 0.07 * Math.sin(t * 4 + i * 2.3 + lado));
      pts.push([lado * w, v + (rnd() - 0.5) * 0.1]);
    }
    if (lado > 0) pts.push([0, 1.06]);
  }
  g.save(); g.translate(x, y); if (deitado) g.rotate(Math.PI / 2 - 0.12);
  const faz = (fx, fy, cor) => { g.beginPath(); pts.forEach(([a, b], i) => (i ? g.lineTo(a * larg * fx, b * alt * fy) : g.moveTo(a * larg * fx, b * alt * fy))); g.closePath(); g.fillStyle = cor; g.fill(); };
  const p = 1 + 0.06 * Math.sin(t * 3);
  faz(1.9 * p, 1.2 * p, 'rgba(255,46,126,.18)'); faz(1.5 * p, 1.1 * p, 'rgba(255,46,126,.3)');
  g.lineJoin = 'round'; faz(1.1, 1.02, ROSA); g.strokeStyle = TINTA; g.lineWidth = Math.max(2, larg * 0.13); g.stroke();
  faz(0.98, 0.96, ROSA); faz(0.66, 0.84, '#ffa3c6'); faz(0.38 + 0.05 * Math.sin(t * 6), 0.7, '#fff');
  g.restore();
}
function flor(x, y, t, e0) {                   // o que nasce quando uma brecha fecha
  const k = Math.min(1, t * 1.4), s = Math.sin(t * 2) * 0.06;
  g.save(); g.translate(x, y); g.scale(e0 * k, e0 * k);
  passe = 0; e(0, 0, 28, 12, 'rgba(255,255,255,.28)'); g.rotate(s);
  for (const pp of [1, 0]) { passe = pp; corLinha = TINTA; largLinha = 3.4; T('M0 0 C-1 -8 1 -14 0 -20', '#4fae57', 3.4); F('M0 -6 C-10 -14 -18 -10 -20 -4 C-12 0 -5 0 0 -6Z', '#6fce66'); F('M0 -8 C10 -16 18 -12 20 -6 C12 -2 5 -2 0 -8Z', '#4fae57'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; E(Math.cos(a) * 8, -28 + Math.sin(a) * 8, 6, 6, '#fff'); } E(0, -28, 5.4, 5.4, '#ffd23c'); }
  g.restore();
}

/* ---------- Objetos ---------- */
const DESENHO_POCAO = () => {
  F('M-4 -26 V-19 C-11 -16 -13 -10 -12 -5 C-11 1 -6 3 0 3 C6 3 11 1 12 -5 C13 -10 11 -16 4 -19 V-26Z', '#d9f4ff'); D('M-11.4 -9 C-6 -12 5 -6 11.8 -9 C12.6 -2 9 2 0 2 C-9 2 -12 -3 -11.4 -9Z', ROSA); D('M4 -6.6 C7 -7 9.6 -8 11.8 -9 C12.6 -2 9 2 2 2 C6 0 6 -4 4 -6.6Z', '#c4175a');
  e(-6, -12, 2, 3.4, '#fff', 0.4); e(-3, -3, 1.5, 1.5, '#ffb7d3'); e(3, -1, 1, 1, '#ffb7d3'); F('M-6 -29 H6 V-25 H-6Z', '#c98a3a');
};
const DESENHO_BAU = [() => {
  F('M-20 2 V-14 H20 V2Z', '#a4663a'); D('M6 2 V-14 H20 V2Z', '#7d4a2c'); F('M-21 -13 C-21 -26 -14 -29 0 -29 C14 -29 21 -26 21 -13Z', '#c07d45'); D('M8 -28.4 C17 -27.4 21 -24 21 -13 H8Z', '#96592f');
  for (const x of [-13, 13]) D(`M${x - 2.4} 2 V-26 h4.8 V2Z`, '#ffd23c'); D('M-21 -14.6 H21 V-11.4 H-21Z', '#ffd23c'); F('M-4.6 -16 h9.2 v9 h-9.2Z', '#ffd23c'); e(0, -12, 1.6, 2, TINTA);
}, () => {
  F('M-21 -16 C-21 -34 -14 -40 0 -40 C14 -40 21 -34 21 -16Z', '#96592f'); D('M-16 -17 C-16 -30 -10 -34 0 -34 C10 -34 16 -30 16 -17Z', '#4b2a22');
  F('M-20 2 V-14 H20 V2Z', '#a4663a'); D('M6 2 V-14 H20 V2Z', '#7d4a2c'); D('M-20 -16 H20 V-12 H-20Z', '#4b2a22'); for (const x of [-13, 13]) D(`M${x - 2.4} 2 V-12 h4.8 V2Z`, '#ffd23c');
}];
function desenhaEspada(L) {                    // ícone grande, ponta para cima
  F('M-5 2 L-6.4 -38 L0 -50 L6.4 -38 L5 2Z', L.lamina); D('M0 -50 L6.4 -38 L5 2 L0 2Z', L.sombra); F('M-15 1 h30 v6 h-30Z', L.punho); linha(0, 9, 0, 17, L.cabo, 6); E(0, 20, 4, 4, L.punho);
}
const COROA = () => { F('M-9 0 L-11 -10 L-5 -5 L0 -13 L5 -5 L11 -10 L9 0Z', '#ffd23c'); D('M0 -13 L5 -5 L11 -10 L9 0 H2Z', '#e39a12'); };

/* ---------- Coisas que se apanham, partem e acionam ---------- */
COISAS.pote = [40, 46, 8, v => { const c = v ? ['#c9773f', '#9c5529', '#f0c48a'] : ['#5f8fa8', '#426c84', '#cfe6ee']; F('M-8 -24 C-17 -20 -16 -2 -8 3 C-4 5 4 5 8 3 C16 -2 17 -20 8 -24Z', c[0]); D('M3 -24.4 L8 -24 C17 -20 16 -2 8 3 C6 4 4 4.4 2 4.5 C10 -2 11 -16 3 -24.4Z', c[1]); D('M-14.4 -13 C-6 -10 6 -10 14.4 -13 L14 -8.6 C6 -5.6 -6 -5.6 -14 -8.6Z', c[2]); F('M-9.6 -29 H9.6 L8 -23.4 H-8Z', c[0]); D('M2 -29 H9.6 L8 -23.4 H2Z', c[1]); }];
COISAS['torre.grande'] = [84, 150, 14, v => {                     // coluna com fogo azul
  F('M-26 6 L-22 -8 H22 L26 6 C14 12 -14 12 -26 6Z', '#cfcae4'); D('M6 -8 H22 L26 6 C20 9 13 10.4 6 10.8Z', '#8d86ad'); F('M-16 -8 V-82 H16 V-8Z', '#b8b2d4'); D('M4 -8 V-82 H16 V-8Z', '#8d86ad'); d('M-9 -14 V-76 M-1 -14 V-76', '#9d95bf', 2);
  F('M-24 -80 H24 L18 -96 H-18Z', '#cfcae4'); D('M6 -80 H24 L18 -96 H8Z', '#8d86ad'); F('M-15 -96 C-22 -110 -8 -118 -5 -134 C2 -124 2 -118 5 -121 C9 -127 7 -132 9 -137 C22 -122 24 -104 15 -96Z', v ? '#4fb8f5' : '#ff9d2e'); D('M-7 -96 C-10 -106 -2 -111 0 -120 C8 -112 12 -104 7 -96Z', v ? '#d6f5ff' : '#fff0a3');
}];
COISAS['torre.medio'] = COISAS['torre.grande'];
COISAS['torre.orla'] = [120, 96, 16, () => { F('M-46 10 V-40 H-24 V-54 H-2 V-40 H16 V-54 H40 V10 C20 16 -26 16 -46 10Z', '#cfcae4'); D('M14 -54 H40 V10 C30 13 22 14 12 14.4Z M-14 -54 H-2 V-40 H-14Z', '#8d86ad'); d('M-40 -22 h20 M-10 -26 h18 M-30 -6 h22 M16 -8 h18', '#a59dc6', 2.4); }];
/* A Torre dos Enigmas: acende-se uma janela por cada grupo de andares subidos */
for (let n = 0; n <= 6; n++) COISAS['torreE.' + n] = [150, 262, 18, () => {
  F('M-44 8 L-36 -140 H36 L44 8 C22 17 -22 17 -44 8Z', '#8166b8'); D('M10 -140 H36 L44 8 C32 13 22 14.4 12 15Z', '#5f4a92'); d('M-32 -118 h18 M-6 -104 h18 M-34 -84 h16 M-36 -34 h18 M12 -76 h16 M14 -22 h18', '#6f56a4', 2.4);
  F('M-44 -138 H44 V-156 H-44Z', '#a48cd6'); D('M12 -138 H44 V-156 H12Z', '#7a62ae'); for (const x of [-40, -14, 12]) F(`M${x} -156 v-9 h14 v9Z`, '#a48cd6');
  F('M-38 -164 C-24 -180 -10 -204 0 -236 C10 -204 24 -180 38 -164 C20 -156 -20 -156 -38 -164Z', '#2d6fd2'); D('M4 -224 C12 -200 24 -180 38 -164 C28 -159.6 18 -158 8 -157.8 C14 -180 12 -204 4 -224Z', '#1f4fa0'); for (const [x, y] of [[-14, -176], [10, -190], [-2, -206]]) D(`M${x} ${y - 6} l1.7 4.3 l4.3 1.7 l-4.3 1.7 l-1.7 4.3 l-1.7 -4.3 l-4.3 -1.7 l4.3 -1.7Z`, '#ffe27a'); E(0, -240, 5, 5, '#ffc022');
  F('M-15 10 V-24 C-15 -40 15 -40 15 -24 V10 C6 12.6 -6 12.6 -15 10Z', '#3a2456'); D('M-10 10 V-22 C-10 -32 10 -32 10 -22 V10Z', '#ffd062'); D('M-10 10 V-22 C-10 -32 0 -31 0 -29 V11Z', '#ffe9a8');
  for (let i = 0; i < 6; i++) { const x = i % 2 ? 17 : -17, y = -60 - Math.floor(i / 2) * 27; F(`M${x - 6} ${y + 9} V${y - 3} C${x - 6} ${y - 12} ${x + 6} ${y - 12} ${x + 6} ${y - 3} V${y + 9}Z`, i < n ? '#ffe27a' : '#33204f'); }
  if (!passe) { g.font = '800 40px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = TINTA; g.lineWidth = 9; g.strokeText('?', 0, -88); g.fillStyle = '#ffffff'; g.fillText('?', 0, -88); }
}];
const DESENHO_MOEDA = t => { const w = Math.max(0.16, Math.abs(Math.cos(t * 5))); E(0, -7, 6.6 * w, 6.6, '#ffc22e'); e(0.8 * w, -7, 4.4 * w, 4.6, '#ffe07a'); if (w > 0.4) D(`M${-1.6 * w} -9.4 h${3.2 * w} v4.8 h${-3.2 * w}Z`, '#d18f14'); };
const DESENHO_CORACAO = () => { F('M0 2 C-12 -5 -13 -15 -6.4 -16.4 C-3 -17 -0.8 -15 0 -12.6 C0.8 -15 3 -17 6.4 -16.4 C13 -15 12 -5 0 2Z', '#ff3f5e'); D('M4 -16.6 C13 -17 14 -5 0 2 C7 -5 8 -11 4 -16.6Z', '#c91f45'); e(-5, -12, 2.2, 1.7, '#ffb3bf', -0.5); };
const CORES_PILAR = [['#ff5a5f', '#ffc2c0'], ['#3fa7ff', '#c4e6ff'], ['#ffc22e', '#fff0b8'], ['#5fd06a', '#d3ffce']];
const SIMBOLOS = ['M0 -6 L6 5 H-6Z', 'M-5.6 0 a5.6 5.6 0 1 0 11.2 0 a5.6 5.6 0 1 0 -11.2 0', 'M-5 -5 h10 v10 h-10Z', 'M0 -7 L6 0 L0 7 L-6 0Z'];
function desenhaObjeto(o, t, nums) {
  const x = o.x, y = o.y; g.save(); g.translate(x, y); g.lineJoin = 'round'; corLinha = TINTA; largLinha = 4;
  if (o.tipo === 'bolha') { g.restore(); desenhaBolha(o, t, nums); return; }
  if (o.tipo === 'cristal') { const k = Math.sin(t * 2.4 + x) * 2.4; passe = 0; if (o.lidoV && relogio - o.lidoV < 1.4) { g.globalAlpha = Math.min(1, (1.4 - relogio + o.lidoV) * 3); e(0, -26 + k, 37, 41, 'rgba(255,216,74,.42)'); e(0, -26 + k, 29, 33, 'rgba(255,244,190,.55)'); g.globalAlpha = 1; } e(0, 3, 19, 7, 'rgba(12,6,16,.3)'); for (const q of [1, 0]) { passe = q; F(`M-15 ${-7 + k} L-19 ${-27 + k} L-5 ${-50 + k} L7 ${-52 + k} L19 ${-28 + k} L14 ${-7 + k} L0 ${2 + k}Z`, '#2fb8b0'); D(`M7 ${-52 + k} L19 ${-28 + k} L14 ${-7 + k} L0 ${2 + k} L6 ${-26 + k}Z`, '#1d8a8c'); D(`M-19 ${-27 + k} L-5 ${-50 + k} L7 ${-52 + k} L-3 ${-29 + k}Z`, '#a8f5ea'); } nums.push([String(o.valor), x, y - 22 + k, typeof o.valor === 'string' && o.valor.length > 3 ? 21 : 25, '#ffffff', 1]); }
  else if (o.tipo === 'pilar') { const [c, l] = CORES_PILAR[o.k], ac = o.brilho > 0; passe = 0; e(0, 3, 20, 8, 'rgba(12,6,16,.3)'); if (ac) { e(0, -38, 36, 36, l + '66'); e(0, -38, 25, 25, l + '99'); } for (const q of [1, 0]) { passe = q; F('M-14 4 L-11 -4 V-20 H11 V-4 L14 4 C6 8 -6 8 -14 4Z', '#a9a3b3'); D('M4 -20 H11 V-4 L14 4 C10 6 6 6.8 3 7Z', '#7d7689'); F('M-14 -20 H14 V-25 H-14Z', '#c3bdcc'); E(0, -38, 13, 13, ac ? l : c); } passe = 0; g.translate(0, -38); D(SIMBOLOS[o.k], ac ? c : '#ffffff'); }
  else if (o.tipo === 'placa') { for (const q of [1, 0]) { passe = q; E(0, 0, 25, 20, o.on ? '#ffc22e' : '#a9a3b3'); } passe = 0; e(0, -2.4, 21, 15.6, o.on ? '#ffe89a' : '#cfc9d8'); if (o.on) { g.globalAlpha = 0.3; e(0, 0, 36, 28, '#ffe07a'); g.globalAlpha = 1; } nums.push([o.txt, x, y - 3, o.txt.length > 2 ? 20 : 23, o.on ? '#ffffff' : '#ffffff', 1]); }
  else if (o.tipo === 'espelhoLuz' || o.tipo === 'emissor') { const em = o.tipo === 'emissor', ac = em || o.aceso; passe = 0; e(0, 5, 19, 7, 'rgba(12,6,16,.3)'); if (ac) e(0, -8, 27, 27, 'rgba(255,224,122,.34)'); for (const q of [1, 0]) { passe = q; E(0, 2, 15, 9, '#8d8799'); E(0, -2, 13, 7.4, '#b9b3c4'); } g.translate(0, -9); g.rotate(o.dir * Math.PI / 4); const z = 1 + (o.pop > 0 ? o.pop * 2 : 0); g.scale(z, z); for (const q of [1, 0]) { passe = q; F('M18 0 L2 -11 L4 -4 L-13 -4 V4 L4 4 L2 11Z', ac ? '#ffd23c' : '#7fd4e8'); D('M18 0 L2 11 L4 4 L-13 4 V0Z', ac ? '#e39a12' : '#4aa3c0'); } }
  else if (o.tipo === 'faisca') { const k = Math.sin(o.t * 4) * 4 - 12, z = 1 + Math.sin(o.t * 7) * 0.12; passe = 0; e(0, 3, 10, 4, 'rgba(12,6,16,.3)'); e(0, k, 25, 25, 'rgba(255,224,122,.35)'); g.translate(0, k); g.rotate(o.t); g.scale(z, z); for (const q of [1, 0]) { passe = q; F('M0 -15 L4 -4 L15 0 L4 4 L0 15 L-4 4 L-15 0 L-4 -4Z', '#ffd23c'); } passe = 0; e(0, 0, 3.4, 3.4, '#fff'); }
  passe = 0; g.restore();
}
function desenhaRaioLuz(pts, t, acesa) { if (!pts || pts.length < 2) return; g.lineCap = 'round'; g.lineJoin = 'round'; for (const [w, c] of [[15, 'rgba(255,214,80,.25)'], [8, acesa ? '#ffc22e' : '#ffd86a'], [3.4, '#fffbe0']]) { g.strokeStyle = c; g.lineWidth = w + Math.sin(t * 14) * 0.8; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y - 9) : g.moveTo(p.x, p.y - 9))); g.stroke(); } }

/* As pedras dos enigmas */
function desenhaPedra(p, t) {
  const k = p.feita ? 0 : 0.5 + 0.5 * Math.sin(t * 2.6 + p.x); g.save(); g.translate(p.x, p.y); passe = 0; e(4, 4, 27, 9, 'rgba(12,6,16,.3)'); if (!p.feita) { g.globalAlpha = 0.2 + k * 0.2; e(0, -34, 44, 48, '#b07cf0'); g.globalAlpha = 1; }
  for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; F('M-25 5 L-21 -8 H21 L25 5 C14 11 -14 11 -25 5Z', '#7d7689'); F('M-18 -8 L-15 -58 C-13 -70 13 -70 15 -58 L18 -8Z', '#a9a3b3'); D('M5 -66.6 C10 -66 14 -63 15 -58 L18 -8 H7Z', '#7d7689'); D('M-15 -58 C-13 -66 -8 -67 -3 -67.4 L-7 -60 L-9 -30 L-16.6 -30Z', '#c9c4d2'); }
  passe = 0; if (p.feita) { grupo(0, -40, 0, 0.42, 0.42, () => D(ESTRELA5, '#ffd84a')); } else { g.font = '800 34px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = k > 0.5 ? '#ffffff' : '#ead6ff'; g.strokeStyle = '#6b3fb0'; g.lineWidth = 6; g.lineJoin = 'round'; g.strokeText('?', 0, -37); g.fillText('?', 0, -37); }
  g.restore();
}

/* ---------- Armadilhas ---------- */
function desenhaArmadilhaChao(a, t) {
  g.save(); g.translate(a.x, a.y); passe = 0;
  if (a.tipo === 'espinhos') { e(0, 0, a.r, a.r * 0.76, 'rgba(20,10,16,.34)'); const h = a.fase === 'dorme' ? 0 : a.fase === 'avisa' ? 6 + Math.sin(t * 40) * 1.5 : 25; for (const [x, y] of [[-17, -5], [0, -12], [17, -5], [-9, 6], [9, 6], [0, -2]]) { e(x, y, 5, 3.4, '#1c1320'); if (h) { for (const q of [1, 0]) { passe = q; largLinha = 3.4; g.beginPath(); g.moveTo(x - 4.4, y); g.lineTo(x + (x ? Math.sign(x) * 2 : 0), y - h); g.lineTo(x + 4.4, y); pinta(a.fase === 'ativo' ? '#d9c2a0' : '#a98f70'); } passe = 0; } } }
  else if (a.tipo === 'geiser') { e(0, 0, a.r, a.r * 0.76, '#2f1c24'); const q = a.fase === 'dorme' ? 0.35 : a.fase === 'avisa' ? 0.7 + Math.sin(t * 30) * 0.12 : 1; e(0, 0, a.r * 0.8 * q, a.r * 0.58 * q, '#ff5a1f'); e(0, 0, a.r * 0.5 * q, a.r * 0.36 * q, '#ffc24a'); if (a.fase === 'avisa') { g.strokeStyle = '#ff4a4a'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, a.r + 3, a.r * 0.8 + 2, 0, 0, TAU); g.stroke(); } if (a.fase === 'ativo') { for (const [w, h, c] of [[23, 96, '#ff5a1f'], [15, 82, '#ff9d2e'], [7, 66, '#fff0a3']]) { g.fillStyle = c; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.6, -h * 0.6, Math.sin(t * 20) * 4, -h - Math.sin(t * 24) * 7); g.quadraticCurveTo(w * 0.6, -h * 0.6, w, 0); g.fill(); } } }
  else if (a.tipo === 'estalactite') { if (a.fase === 'dorme') { e(0, 0, a.r * 0.8, a.r * 0.5, 'rgba(60,120,160,.13)'); if (a.t < 0) for (const [x, y] of [[-12, -3], [6, 4], [14, -5], [-3, 6]]) D(`M${x - 5} ${y} L${x} ${y - 8} L${x + 5} ${y}Z`, '#8fd0ee'); } else if (a.fase === 'avisa') { const f = a.q / 0.62; e(0, 0, a.r * (0.4 + f * 0.6), a.r * 0.75 * (0.4 + f * 0.6), 'rgba(255,60,60,.32)'); g.strokeStyle = '#ff4a4a'; g.lineWidth = 2.6; g.beginPath(); g.ellipse(0, 0, a.r, a.r * 0.76, 0, 0, TAU); g.stroke(); const y = -420 * (1 - f * f); for (const q of [1, 0]) { passe = q; g.beginPath(); g.moveTo(-13, y - 62); g.lineTo(0, y); g.lineTo(13, y - 62); pinta('#a8e2fb'); } passe = 0; } else for (const [x, y] of [[-15, -4], [4, 5], [16, -3], [-4, -9], [-10, 7], [11, 8]]) D(`M${x - 6} ${y} L${x} ${y - 17 * (1 - a.q)} L${x + 6} ${y}Z`, '#a8e2fb'); }
  else if (a.tipo === 'remoinho' || a.tipo === 'trovao') desenhaArmadilhaLonge(a, t);
  else if (a.tipo === 'lamina') { g.restore(); g.save(); g.strokeStyle = 'rgba(28,10,22,.55)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(a.x1, a.y1); g.lineTo(a.x2, a.y2); g.stroke(); g.translate(a.x, a.y - 4); g.scale(1, 0.84); g.rotate(t * 11); for (const q of [1, 0]) { passe = q; largLinha = 4; g.beginPath(); for (let i = 0; i < 20; i++) { const r = i % 2 ? a.r * 0.76 : a.r + 5, an = i / 20 * TAU; g.lineTo(Math.cos(an) * r, Math.sin(an) * r); } g.closePath(); pinta('#cfd8e2'); } passe = 0; e(0, 0, a.r * 0.52, a.r * 0.52, '#8e9bb0'); e(0, 0, 5, 5, TINTA); }
  g.restore();
}
function desenhaJaula(j, t) {
  g.save(); g.translate(j.x, j.y); passe = 0; e(3, 4, 36, 12, 'rgba(12,6,16,.3)'); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; F('M-31 6 V-2 H31 V6 C16 12 -16 12 -31 6Z', '#6d6878'); } passe = 0; g.restore();
  if (!j.aberta) ator(gente, j.x, j.y, 0.95, 1, t, { quem: 'ines', humor: 'medo', ox: 0, oy: 0.3, vira: 1 });
  g.save(); g.translate(j.x, j.y); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 3.4; for (const x of j.aberta ? [-28, 28] : [-28, -14, 0, 14, 28]) linha(x, 4, x, -58, '#9aa3b3', 4); F('M-33 -56 C-22 -74 22 -74 33 -56 L31 -50 H-31Z', '#7b8494'); E(0, -72, 5, 5, '#9aa3b3'); } passe = 0; g.restore();
}
function desenhaFonte(f, t) {
  g.save(); g.translate(f.x, f.y); passe = 0; e(3, 5, 33, 12, 'rgba(12,6,16,.25)'); e(0, -8, 40 + Math.sin(t * 2) * 3, 28, 'rgba(120,245,225,.2)'); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; F('M-29 -9 C-29 5 -20 10 0 10 C20 10 29 5 29 -9Z', '#c3bdcc'); D('M8 9.8 C22 8 29 3 29 -9 H11Z', '#96909f'); E(0, -9, 29, 11, '#dcd7e3'); } passe = 0; e(0, -9, 23, 7.6, '#4fe0cc'); e(-5, -10.4, 10, 2.4, '#c8fff5'); for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i / 4) % 1; g.globalAlpha = 1 - k; e(Math.sin(i * 2.4) * 13, -12 - k * 34, 2.6, 2.6, '#a6fff0'); } g.globalAlpha = 1; g.restore();
}

/* ---------- Os prédios da vila, por nível ---------- */
COISAS['casaL.0'] = COISAS['casa1.0'];
for (const n of [1, 2, 3]) COISAS['casaL.' + n] = [n > 1 ? 200 : 156, n > 2 ? 232 : 176, 16, () => {
  if (n > 1) grupo(-44, 0, 0, 0.78, 0.86, () => casa(1, 1)); if (n > 2) { grupo(48, -2, 0, 1, 1, () => { F('M-20 6 V-104 H20 V6Z', '#c3bdcc'); D('M4 6 V-104 H20 V6Z', '#96909f'); F('M-27 -102 L0 -152 L27 -102Z', '#3f8f94'); D('M0 -152 L27 -102 H6Z', '#2b6a72'); F('M-8 -80 C-8 -92 8 -92 8 -80 V-66 H-8Z', '#ffe08a'); linha(0, -152, 0, -176, '#7a4a35', 3); F('M1 -175 L26 -168 L1 -160Z', '#ffc22e'); }); }
  grupo(n > 1 ? 14 : 0, 2, 0, 1, 1, () => casa(1, 1));
}];
for (const n of [0, 1, 2, 3]) {
  COISAS['forja.' + n] = [168, 168, 16, () => {
    if (n) { F('M-54 -30 V-118 H-24 V-30Z', '#8d8799'); D('M-34 -30 V-118 H-24 V-30Z', '#68627a'); D('M-58 -122 H-20 V-112 H-58Z', '#b9b3c4'); if (n > 1) { F('M-14 -40 V-100 H6 V-40Z', '#8d8799'); D('M-1 -40 V-100 H6 V-40Z', '#68627a'); } }
    F('M-56 6 V-46 H20 V6Z', n ? '#a9a3b3' : '#7d7689'); D('M-6 6 V-46 H20 V6Z', n ? '#817b8f' : '#5f596b'); d('M-50 -36 h16 M-42 -24 h18 M-52 -12 h14 M-14 -34 h14 M-8 -18 h18', '#6d6878', 2); F('M-42 6 V-20 C-42 -32 -14 -32 -14 -20 V6Z', '#241a1f'); if (n) { F('M-37 4 C-38 -10 -30 -12 -28 -20 C-24 -12 -18 -10 -19 4Z', '#ff7a1f'); D('M-32 4 C-32 -5 -28 -7 -27.6 -11 C-25 -7 -23 -4 -24 4Z', '#ffe27a'); }
    if (n) { F('M-66 -42 L-46 -76 H26 L36 -42 C10 -36 -40 -36 -66 -42Z', n > 2 ? '#3f8f94' : '#7a4a35'); D('M2 -76 H26 L36 -42 C24 -39 12 -38 0 -37.6 C6 -52 6 -66 2 -76Z', n > 2 ? '#2b6a72' : '#573327'); } else T('M-56 -46 L-30 -74 M16 -46 L-8 -78', '#4b3436', 6);
    F('M34 8 V0 H40 V-6 C30 -8 28 -14 28 -20 H66 C64 -12 58 -7 54 -6 V0 H60 V8Z', '#5d6675'); D('M50 -20 H66 C64 -12 58 -7 54 -6 V0 H60 V8 H50Z', '#434b59'); D('M28 -20 H66 V-16 H28.6Z', '#9aa5b6');
    if (n > 1) for (const [x, i] of [[-4, 0], [8, 2]]) grupo(x, -4, 0.1, 0.42, 0.42, () => desenhaEspada(LAMINAS[i]));
  }];
  COISAS['botica.' + n] = [156, 170, 16, () => {
    if (!n) { F('M-44 6 V-36 H44 V6Z', '#c9b08a'); D('M10 6 V-36 H44 V6Z', '#a48c68'); F('M-54 -32 L-30 -72 H30 L54 -32 C30 -26 -30 -26 -54 -32Z', '#5fb06a'); D('M8 -72 H30 L54 -32 C40 -28.6 26 -27.8 12 -27.6 C16 -44 14 -60 8 -72Z', '#3f8a4e'); F('M-10 6 V-20 C-10 -30 12 -30 12 -20 V6Z', '#7d5643'); }
    else { F('M-48 6 V-48 H48 V6Z', '#f3e4c8'); D('M12 6 V-48 H48 V6Z', '#d6c09a'); for (const x of [-46, -18, 16, 45]) D(`M${x - 2.4} 6 V-48 h4.8 V6Z`, '#5a7a4a'); F('M-12 6 V-22 C-12 -32 12 -32 12 -22 V6Z', '#5a7a4a'); D('M2 6 V-29.6 C8 -29 12 -27 12 -22 V6Z', '#42603a'); F('M-40 -34 h16 v14 h-16Z', '#ffe08a'); F('M24 -34 h15 v14 h-15Z', '#ffd062'); F('M-62 -42 C-44 -66 -36 -86 -20 -108 C-8 -116 8 -116 20 -108 C36 -86 44 -66 62 -42 C40 -35 -40 -35 -62 -42Z', '#5fb06a'); D('M8 -113 C14 -112 18 -110 20 -108 C36 -86 44 -66 62 -42 C48 -37.6 34 -36.6 20 -36.4 C24 -64 20 -92 8 -113Z', '#3f8a4e'); if (n > 1) for (const [x, y] of [[-32, -60], [-12, -84], [6, -58], [26, -70], [-44, -48]]) { e(x, y, 4.4, 4, '#fff'); e(x, y, 1.8, 1.8, '#ffd23c'); } if (n > 2) { linha(0, -114, 0, -132, '#7a4a35', 3); F('M1 -131 L24 -125 L1 -118Z', '#f083ac'); } }
    linha(58, 6, 58, -46, '#7a4a35', 4); F('M48 -52 h26 v26 h-26Z', '#8a5a3c'); grupo(61, -29, 0, 0.62, 0.62, DESENHO_POCAO);
  }];
}
function desenhaArena(A2, t) {
  g.save(); g.translate(A2.x, A2.y); passe = 0; e(0, 0, 134, 112, '#d9bd86'); e(0, 0, 122, 101, '#ead3a0'); g.strokeStyle = '#cfae72'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 56, 46, 0, 0, TAU); g.stroke(); g.restore();
}
function postesArena(A2, t, frente) { for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + 0.13, x = A2.x + Math.cos(a) * 131, y = A2.y + Math.sin(a) * 110, b = (k + 1) / 12 * TAU + 0.13, x2 = A2.x + Math.cos(b) * 131, y2 = A2.y + Math.sin(b) * 110; if ((y > A2.y) !== frente) continue; g.strokeStyle = '#f3e4c8'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 24); g.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 - 17, x2, y2 - 24); g.stroke(); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 3.6; linha(x, y, x, y - 30, k % 2 ? '#d0304a' : '#f4efe6', 6); } passe = 0; } }
/* O anel que fecha as lutas e os desafios */
function desenhaAnel(A2, t, chefe) {
  const c = chefe ? '#ff4a5e' : ROSA; g.save(); g.translate(A2.x, A2.y); g.strokeStyle = c; g.globalAlpha = 0.2; g.lineWidth = 26; g.beginPath(); g.arc(0, 0, A2.r + 8, 0, TAU); g.stroke(); g.globalAlpha = 1; g.lineWidth = 5; g.setLineDash([26, 15]); g.lineDashOffset = -t * 26; g.beginPath(); g.arc(0, 0, A2.r + 2, 0, TAU); g.stroke(); g.setLineDash([]); g.lineWidth = 2; g.strokeStyle = '#ffffff'; g.globalAlpha = 0.7; g.beginPath(); g.arc(0, 0, A2.r + 12, 0, TAU); g.stroke(); g.restore();
}

/* ---------- Números por cima das cabeças ---------- */
let numeros = new Map();
function escreve(txt, x, y, tam, cor, k) {
  const S = ESC * DPR, chave = txt + cor + tam;
  let c = numeros.get(chave);
  if (!c) {
    if (numeros.size > 260) numeros = new Map();
    const t2 = document.createElement('canvas'), q = t2.getContext('2d'), fonte = `800 ${tam * S}px Grenze, Georgia, serif`;
    q.font = fonte; const w = q.measureText(txt).width + tam * S * 0.5, h = tam * S * 1.35;
    t2.width = Math.ceil(w); t2.height = Math.ceil(h); q.font = fonte; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round';
    q.strokeStyle = TINTA; q.lineWidth = tam * S * 0.3; q.strokeText(txt, w / 2, h * 0.52); q.fillStyle = cor; q.fillText(txt, w / 2, h * 0.52);
    c = { t2, w: w / S, h: h / S }; numeros.set(chave, c);
  }
  k = k || 1;
  g.drawImage(c.t2, x - c.w * k / 2, y - c.h * k / 2, c.w * k, c.h * k);
  return c.w * k;
}
