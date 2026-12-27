/* =====================================================================
   5. CENAS ILUSTRADAS (capa, princípio, meio, fim e a cela dos dragões)
   Desenham no ecrã inteiro, em pixels normais, ao alto ou ao baixo.
   ===================================================================== */
function bicho100(t, o) {
  const s = Math.sin(t * 1.6), r = o.ruge || 0;
  for (const p of [-1, 1]) grupo(p * 52, -92, p * (s * 0.03), p, 1, () => {      // braços
    F('M-14 -22 C14 -30 40 -8 44 24 C46 44 44 62 40 78 L14 78 C16 58 12 40 -2 26 C-16 12 -20 -8 -14 -22Z', '#3a1233'); D('M20 -20 C38 -6 46 20 44 46 C44 58 42 68 40 78 L31 78 C36 40 34 8 20 -20Z', '#ff4f8f'); D('M20 -20 C34 -4 40 20 38 48 C38 60 36 70 34 78 L31 78 C34 40 32 8 20 -20Z', '#7a1f4f');
    for (const x of [15, 26, 37]) F(`M${x - 6} 74 L${x - 3} 98 L${x + 6} 75Z`, '#ffeed8');
  });
  F('M-66 6 C-92 -54 -86 -118 -44 -140 L-30 -158 L-20 -142 L-6 -164 L6 -144 L22 -160 L30 -142 L44 -140 C86 -118 92 -54 66 6Z', '#3a1233'); D('M30 -142 L44 -140 C86 -118 92 -54 66 6 L54 6 C78 -50 74 -112 30 -142Z', '#ff4f8f'); D('M30 -142 L38 -139 C80 -112 84 -52 60 6 L54 6 C78 -50 74 -112 30 -142Z', '#7a1f4f'); D('M-66 6 C-80 -30 -84 -68 -74 -98 C-66 -60 -50 -20 -34 6Z', '#52194a');
  for (const p of [-1, 1]) grupo(p * 30, -120, 0, p, 1, () => { F('M-4 -6 C6 -34 30 -36 44 -66 C54 -34 42 -4 14 14Z', '#ffe2c0'); D('M44 -66 C54 -34 42 -4 14 14 L9 8 C32 -8 42 -32 44 -66Z', '#d99a86'); });
  F('M-46 -78 C-54 -116 -32 -134 0 -134 C32 -134 54 -116 46 -78 C42 -44 24 -34 0 -34 C-24 -34 -42 -44 -46 -78Z', '#4a1741'); D('M14 -132.6 C38 -128 53 -110 46 -78 C42 -48 27 -36 8 -34.4 C32 -58 36 -104 14 -132.6Z', '#331029');
  if (!passe) {
    const vx = (o.ox || 0) * 2.4, vy = (o.oy || 0) * 2.4;
    for (const p of [-1, 1]) { g.fillStyle = '#fff4b8'; g.beginPath(); g.moveTo(p * 8, -88); g.quadraticCurveTo(p * 18, -110, p * 37, -112); g.quadraticCurveTo(p * 36, -90, p * 18, -84); g.closePath(); g.fill(); e(p * 21 + vx, -96 + vy, 4.6, 7, '#e0123f'); e(p * 21 + vx, -96 + vy, 1.7, 5, TINTA); }
    for (const p of [-1, 1]) e(p * 12, -117, 3, 2.6, '#fff4b8');
    const ab = 14 + r * 10 + s * 1.5; g.fillStyle = '#19060f'; g.beginPath(); g.moveTo(-36, -74); g.quadraticCurveTo(0, -62, 36, -74); g.quadraticCurveTo(30, -58 + ab, 0, -56 + ab); g.quadraticCurveTo(-30, -58 + ab, -36, -74); g.fill();
    g.fillStyle = ROSA; g.beginPath(); g.ellipse(0, -57 + ab * 0.62, 15, 4 + r * 3, 0, 0, TAU); g.fill();
    g.fillStyle = '#ffeed8'; g.beginPath(); for (let i = -3; i <= 3; i++) { const x = i * 9.6, y = -66.5 - Math.abs(i) * 1.6; g.moveTo(x - 4.6, y - 1); g.lineTo(x, y + 11); g.lineTo(x + 4.6, y - 1); if (Math.abs(i) < 3) { const yb = -57.5 + ab - Math.abs(i) * 3; g.moveTo(x - 4, yb + 1); g.lineTo(x, yb - 9); g.lineTo(x + 4, yb + 1); } } g.fill();
  }
}

const CEUS = {
  dia: { ceu: ['#3f9fe0', '#8fd0f2', '#e6f6ea'], nuvem: '#ffffff', longe: '#8fbfd8', meio: '#6fb27a', chao: '#5aa552', frente: '#3f8a45', capim: '#8fd676', multiplica: null },
  ataque: { ceu: ['#2b0d2c', '#93204f', '#ff8b5e'], nuvem: '#6b1a45', longe: '#63204b', meio: '#431538', chao: '#371231', frente: '#1d0a1f', capim: '#7a2a55', multiplica: '#e2a3b4' },
  fogo: { ceu: ['#190a1a', '#5e1428', '#f0602c'], nuvem: '#36101f', longe: '#4c1426', meio: '#33101f', chao: '#2a0d1a', frente: '#150811', capim: '#5e1f2c', multiplica: '#d98a7c' },
  noite: { ceu: ['#0c1a3a', '#20406e', '#6c8fb0'], nuvem: '#2c4a78', longe: '#1f3a5c', meio: '#1c3a48', chao: '#20443e', frente: '#12262c', capim: '#3f7a62', multiplica: '#8fa6c9', lua: 1 },
  aurora: { ceu: ['#3a62a0', '#f0937e', '#ffe6ad'], nuvem: '#ffd0b4', longe: '#9a6f8c', meio: '#7a5a74', chao: '#6d7a52', frente: '#3d4a34', capim: '#9fc06a', multiplica: '#ffe6d2' },
  depois: { ceu: ['#27405e', '#7d86a0', '#f5bf8a'], nuvem: '#9d9db0', longe: '#6f7f99', meio: '#5b6270', chao: '#6b6259', frente: '#3c3438', capim: '#8a7c70', multiplica: '#e6d6cf' },
};
/* Num ecrã largo e alto (tablet, computador), a conversa fica em baixo: o chão sobe, para ninguém ficar tapado */
const chaoLargo = (f, u) => (conversa && H > 480 ? Math.min(H * f, H - 158 - 152 * u) : H * f);
function paisagem(t, o) {
  const c = CEUS[o.ceu], alto = H > W * 1.05, u = lim(Math.min(W / 390, H / 720), 0.72, 1.7);
  const fx = alto ? W * 0.5 : W * (o.fx || 0.68), hz = !alto ? chaoLargo(0.68, u) : Math.min(H * (o.hz || 0.57), H - (o.livre || 210) - 92 * u);
  g.setTransform(DPR, 0, 0, DPR, 0, 0); passe = 0;
  const cs = g.createLinearGradient(0, 0, 0, hz + 20); cs.addColorStop(0, c.ceu[0]); cs.addColorStop(0.55, c.ceu[1]); cs.addColorStop(1, c.ceu[2]);
  g.fillStyle = cs; g.fillRect(0, 0, W, H);
  if (o.ceu === 'dia') { e(W * 0.82, H * 0.13, 30 * u, 30 * u, '#fff3b0'); e(W * 0.82, H * 0.13, 22 * u, 22 * u, '#ffe05a'); }
  if (c.lua) { const re = semente(20); for (let i = 0; i < 70; i++) { const q = 0.6 + re() * 1.3; g.globalAlpha = 0.45 + 0.5 * Math.sin(t * 1.4 + i * 2); e(re() * W, re() * hz * 0.8, q, q, '#ffffff'); } g.globalAlpha = 1; const lx = W * 0.8, ly = H * 0.14; e(lx, ly, 44 * u, 44 * u, 'rgba(255,248,214,.16)'); e(lx, ly, 27 * u, 27 * u, '#fff6d0'); e(lx - 9 * u, ly - 5 * u, 5 * u, 4 * u, '#ecdfae'); e(lx + 8 * u, ly + 9 * u, 4 * u, 3 * u, '#ecdfae'); }
  // nuvens
  const rn = semente(12);
  for (let i = 0; i < 6; i++) { const y = H * (0.07 + i * 0.075), x = ((rn() * W + t * (3 + i)) % (W + 240)) - 120, w = (46 + rn() * 50) * u; g.globalAlpha = 0.55 + rn() * 0.4; for (const [a, b, k] of [[0, 0, 1], [0.7, 4, 0.6], [-0.7, 5, 0.55]]) e(x + a * w, y + b * u, w * k, w * k * 0.22, c.nuvem); g.globalAlpha = 1; }
  // serra ao longe
  const serra = (sem, y0, alt, passo2, cor) => { const r = semente(sem); g.fillStyle = cor; g.beginPath(); g.moveTo(-20, H); g.lineTo(-20, y0); for (let x = -20, i = 0; x < W + passo2; x += passo2 * (0.6 + r() * 0.5), i++) g.lineTo(x, y0 - (i % 2 ? alt * (0.5 + r() * 0.6) : alt * r() * 0.24)); g.lineTo(W + 40, H); g.fill(); };
  serra(4, hz - 16 * u, 118 * u, 74 * u, c.longe);
  // castelo
  const cx = alto ? W * 0.13 : W * 0.4, cy = hz - 34 * u; g.fillStyle = c.meio;
  for (const [x, w, h] of [[-26, 13, 58], [-13, 26, 34], [13, 13, 70], [-4, 9, 50]]) { g.fillRect(cx + x * u, cy - h * u, w * u, h * u + 40); for (let q = 0; q < 3; q++) g.fillRect(cx + (x + q * w * 0.38) * u, cy - (h + 5) * u, w * 0.24 * u, 6 * u); }
  g.beginPath(); g.moveTo(cx + 12 * u, cy - 74 * u); g.lineTo(cx + 19.5 * u, cy - 98 * u); g.lineTo(cx + 27 * u, cy - 74 * u); g.fill();
  g.beginPath(); g.moveTo(-10, H); g.lineTo(-10, hz - 26 * u); g.bezierCurveTo(W * 0.2, hz - 62 * u, W * 0.42, hz - 20 * u, W * 0.6, hz - 34 * u); g.bezierCurveTo(W * 0.8, hz - 52 * u, W * 0.9, hz - 20 * u, W + 10, hz - 40 * u); g.lineTo(W + 10, H); g.fill();
  // fenda no céu e o bicho a sair
  if (o.fenda) {
    const f = o.fenda, a = 168 * u * f, y = hz - 172 * u;
    const gl = g.createRadialGradient(fx, y, 10, fx, y, 250 * u); gl.addColorStop(0, 'rgba(255,110,170,.75)'); gl.addColorStop(0.45, 'rgba(255,46,126,.28)'); gl.addColorStop(1, 'rgba(255,46,126,0)'); g.fillStyle = gl; g.globalAlpha = f; g.fillRect(0, 0, W, hz + 60); g.globalAlpha = 1;
    rasgo(fx, y, 66 * u * f, a, t, 31);
    for (let i = 0; i < 9; i++) { const an = i * 0.7 + t * 0.12, R = (96 + (i % 3) * 30) * u, X = fx + Math.cos(an) * R, Y = y + Math.sin(an) * R * 1.25; g.save(); g.translate(X, Y); g.rotate(an * 3); const q = (4 + i % 4 * 2) * u * f; g.fillStyle = i % 2 ? ROSA : '#ffc4da'; g.beginPath(); g.moveTo(-q, 0); g.lineTo(0, -q * 1.7); g.lineTo(q * 0.8, q * 0.4); g.fill(); g.restore(); }
  }
  if (o.outras) for (const [x, y, k] of [[0.18, 0.2, 0.5], [0.42, 0.13, 0.42], [0.66, 0.2, 0.56], [0.88, 0.12, 0.44]]) rasgo(W * x, H * y + 40 * u, 16 * u * k * 1.6, 62 * u * k * 1.5, t + x * 9, 40 + Math.round(x * 50));
  if (o.bicho) {
    const k = 1.02 * u, y = hz + 14 * u + (1 - o.bicho) * 60 * u; g.save(); if (o.bicho < 1) g.globalAlpha = o.bicho;
    ator(bicho100, fx, y, k, 1, t, { ruge: o.ruge, ox: -0.5, oy: 0.6, traco: 5 }); g.restore();
  }
  // vila
  g.fillStyle = c.chao; g.beginPath(); g.moveTo(-10, H); g.lineTo(-10, hz + 22 * u); g.bezierCurveTo(W * 0.25, hz - 8 * u, W * 0.7, hz - 4 * u, W + 10, hz + 18 * u); g.lineTo(W + 10, H); g.fill();
  const boa = o.vila ? 1 : 0, ordem = [[-168, 6, 0], [-92, 16, 1], [168, 8, 2], [88, 18, 0], [250, 14, 1], [-250, 16, 2], [330, 10, 0], [-330, 12, 1]];
  if (!o.semCasas) ordem.forEach(([x, y, k], i) => {
    const X = fx + x * u, q = COISAS[`casa${k}.${boa}`]; if (X < -70 * u || X > W + 70 * u) return;
    poe(carimbo(`casa${k}.${boa}`, q[0], q[1], q[2], q[3]), X, hz + (y + 12) * u, 0.66 * u);
    if (o.arde) { g.save(); g.translate(X + (i % 2 ? 9 : -8) * u, hz + (y - 6) * u); g.scale(u, u); chama(0, 0, 17, 66 + Math.sin(t * 6 + i) * 8, t + i, '#ff5a1f'); chama(0, 0, 11, 42, t + i + 1, '#ffb52e'); chama(0, 0, 6, 22, t + i + 2, '#fff0a3'); g.restore(); }
  });
  if (c.multiplica) { const mg = g.createLinearGradient(0, hz - 110 * u, 0, hz - 10 * u); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, c.multiplica); g.globalCompositeOperation = 'multiply'; g.fillStyle = mg; g.fillRect(0, hz - 110 * u, W, H); g.globalCompositeOperation = 'source-over'; }
  // colina da frente
  const cf = hz + 74 * u, topo = x => cf + Math.sin(x / W * 3.4 + 0.4) * -20 * u + 14 * u;
  g.fillStyle = c.frente; g.beginPath(); g.moveTo(-10, H); for (let x = -10; x <= W + 20; x += 14) g.lineTo(x, topo(x)); g.lineTo(W + 20, H); g.fill();
  g.strokeStyle = c.capim; g.lineWidth = 2.2 * u; g.lineCap = 'round'; const r2 = semente(9); g.beginPath();
  for (let x = 4; x < W; x += 15 * u) { const y = topo(x) + r2() * 26 * u, v = Math.sin(t * 1.5 + x * 0.05) * 1.6 * u; for (const q of [-1, 0, 1]) { g.moveTo(x + q * 3 * u, y); g.lineTo(x + q * 5 * u + v, y - (7 + r2() * 4) * u); } } g.stroke();
  if (o.extra) o.extra({ fx, hz, u, topo, alto });
  // gente
  for (const p of o.quem || []) {
    const x = alto ? W * p.x : lerp(W * 0.44, W * 0.94, p.x), y = topo(x) + (p.y || 8) * u, k = (p.k || 1.9) * u;
    e(x, y, 15 * k, 4.6 * k, 'rgba(10,4,12,.35)');
    ator(p.fn || gente, x, y, k, p.vira || 1, t + p.x * 9, { ox: 0.5, oy: -0.4, traco: 3.6, ...p, vira: 1 });
    if (p.n) numeroCena(String(p.n), x, y - 62 * k, 21 * u, p.cor || '#ffffff');
  }
  if (o.bicho) numeroCena('100', fx, hz - 196 * u, 46 * u * (1 + 0.04 * Math.sin(t * 5)), '#ff5a4d');
  // brasas ou cinza no ar
  if (o.ar) { const r3 = semente(3); for (let i = 0; i < 34; i++) { const v = 14 + r3() * 26, x = (r3() * W + Math.sin(t + i) * 14 + t * 8) % W, y = H - ((r3() * H + t * v) % H); e(x, y, (1 + r3() * 1.8) * u, (1 + r3() * 1.8) * u, i % 3 ? o.ar : '#fff0c0'); } }
  return { fx, hz, u, topo, alto };
}
function numeroCena(txt, x, y, tam, cor) {
  g.font = `800 ${tam}px Grenze, Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = TINTA; g.lineWidth = tam * 0.3; g.strokeText(txt, x, y); g.fillStyle = cor; g.fillText(txt, x, y);
}

const luzinhas = q => { const { u, hz, alto } = q, x0 = alto ? 0 : W * 0.4; for (const dy of [0, 26]) { g.strokeStyle = '#3a2a30'; g.lineWidth = 1.6 * u; g.beginPath(); for (let i = 0; i <= 5; i++) { const x = x0 + (W - x0) * i / 5, y = hz - (96 - dy) * u; i ? g.quadraticCurveTo(x - (W - x0) / 10, y + 26 * u, x, y) : g.moveTo(x, y); } g.stroke(); for (let i = 0; i < 5; i++) for (const f of [0.2, 0.5, 0.8]) { const x = x0 + (W - x0) * (i + f) / 5, y = hz - (96 - dy) * u + 52 * u * f * (1 - f), cor = ['#ffd23c', '#ff7fa8', '#7fe0d8', '#ffffff'][(i * 3 + f * 10 | 0) % 4]; e(x, y + 4 * u, 9 * u, 9 * u, cor + '44'); e(x, y + 4 * u, 4 * u, 4 * u, cor); } } };
const confetes = t => { const r = semente(14); for (let i = 0; i < 60; i++) { const v = 40 + r() * 50, x = (r() * W + Math.sin(t * 2 + i) * 14), y = (r() * H + t * v) % H, an = t * 4 + i; g.save(); g.translate(x, y); g.rotate(an); g.fillStyle = ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a', '#ffffff'][i % 5]; g.fillRect(-3, -1.6 * Math.abs(Math.cos(an)) - 0.6, 6, 3.4 * Math.abs(Math.cos(an)) + 1); g.restore(); } };
const adulto = { fn: luis, anda: 0 };
/* Um dragão a voar com a gaiola pendurada: foi assim que levaram os pais */
function voaComGaiola(X, Y, k, t, o) {
  const b = Math.sin(t * 1.7) * 7 * k, x = X + Math.sin(t * 1.1) * 7 * k, y2 = Y + b * 0.7 + 30 * k; g.lineCap = 'round';
  for (const [c, w] of [[TINTA, 7], ['#a9b2c4', 3]]) { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(X, Y + b - 6 * k); g.lineTo(x, y2); g.stroke(); }
  ator(gaiola, x, y2 + 73 * k, k * 0.82, 1, t, { humor: 'medo', traco: 4, ...o.pais }); ator(dragaoG, X, Y + b, k, 1, t, { voa: 1, anda: 0, humor: 'raiva', ox: -0.4, oy: 0.7, vira: 1, traco: 4, ...o });
}
const coracoes = (x, y, u, t, n) => { for (let i = 0; i < n; i++) { const f = (t * 0.32 + i / n) % 1, r = 5 + (i % 3) * 2; g.save(); g.translate(x + Math.sin(t * 1.3 + i * 2.4) * 30 * u + (i - n / 2) * 13 * u, y - f * 92 * u); g.scale(u * r / 9, u * r / 9); g.globalAlpha = Math.sin(f * Math.PI); D('M0 8 C-13 -2 -9 -11 -4 -10 C-1.6 -9.6 -0.5 -8 0 -6 C0.5 -8 1.6 -9.6 4 -10 C9 -11 13 -2 0 8Z', i % 2 ? '#ff5a8f' : '#ffb3cc'); g.restore(); } g.globalAlpha = 1; };
/* A Torre dos Dragões, ao longe */
function torreLonge(x, y, u, t) {
  g.save(); g.translate(x, y); g.scale(u, u); g.fillStyle = '#4a4468'; g.beginPath(); g.moveTo(-17, 60); g.lineTo(-12, -84); g.lineTo(-19, -90); g.lineTo(-19, -104); g.lineTo(-11, -104); g.lineTo(-11, -98); g.lineTo(-4, -98); g.lineTo(-4, -104); g.lineTo(4, -104); g.lineTo(4, -98); g.lineTo(11, -98); g.lineTo(11, -104); g.lineTo(19, -104); g.lineTo(19, -90); g.lineTo(12, -84); g.lineTo(17, 60); g.fill(); g.fillStyle = '#ffd062'; for (const [a, b] of [[-3, -66], [3, -40], [-4, -14]]) g.fillRect(a - 2.4, b, 4.8, 9); g.restore();
  for (const [a, b, k, c] of [[-46, -120, 0.3, '#7a3f5c'], [44, -96, 0.24, '#5c4a86']]) ator(dragaoG, x + (a + Math.sin(t * 0.7 + a) * 12) * u, y + (b + Math.cos(t * 0.9 + a) * 7) * u, k * u, a < 0 ? 1 : -1, t + a, { voa: 1, anda: 0, humor: 'calmo', cor: c, luz: '#d8b8c8', ox: 0, oy: 0, vira: 1, traco: 5 });
}
const HISTORIA = [
  { texto: '{O|A} {N} vivia com a mãe e o pai, numa vila medieval tranquila. O nível {dele|dela} era 1.', musica: 'capa',
    faz: t => paisagem(t, { ceu: 'dia', vila: 1, fx: 0.62, quem: [{ x: 0.24, quem: 'mae', n: 4, k: 2, y: 14 }, { x: 0.76, quem: 'pai', n: 5, vira: -1, k: 2.05, y: 14 }, { x: 0.5, fn: luis, n: 1, k: 1.55, y: 30, anda: 0 }] }) },
  { texto: 'Uma noite, o céu rasgou-se. Da fenda saiu um bicho de nível 10. E atrás dele vieram os bandidos do Barão Corvo.', som: 'ruge',
    faz: (t, i) => paisagem(t, { ceu: 'ataque', vila: 1, fenda: Math.min(1, i * 1.2), bicho: lim(i - 0.7, 0, 1), ruge: lim(Math.sin(i * 2), 0, 1), ar: '#ff9a6a', quem: [{ x: 0.2, fn: luis, n: 1, k: 1.55, y: 26, humor: 'medo', anda: 0 }].concat(i > 1.6 ? [{ x: 0.66, fn: bandido, esp: 'faca', vira: -1, k: 1.7, humor: 'raiva', y: 10 }, { x: 0.84, fn: bandido, esp: 'arco', vira: -1, k: 1.7, humor: 'raiva', y: 24 }] : []) }) },
  { texto: 'Na vila havia quem tivesse nível 7 e quem tivesse nível 5. Mas os níveis não se juntam. Ninguém chegava a 10.',
    faz: t => { const q = paisagem(t, { ceu: 'ataque', vila: 1, fenda: 1, bicho: 1, ruge: 0.2, ar: '#ff9a6a', quem: [{ x: 0.2, quem: 'ferreira', n: 7, k: 2 }, { x: 0.8, quem: 'guarda', n: 5, k: 2, vira: -1 }] }), x = H > W * 1.05 ? W * 0.5 : lerp(W * 0.44, W * 0.94, 0.5), y = q.topo(x) - 58 * q.u, z = 15 * q.u; g.lineCap = 'round'; for (const [cor, w] of [[TINTA, 13], ['#ff5a4d', 7]]) { g.strokeStyle = cor; g.lineWidth = w * q.u; g.beginPath(); g.moveTo(x - z, y - z); g.lineTo(x + z, y + z); g.moveTo(x + z, y - z); g.lineTo(x - z, y + z); g.stroke(); } } },
  { texto: 'Depois vieram os dragões. Fecharam a mãe e o pai numa gaiola e levaram-nos pelo céu. «Foge, {N}!»', som: 'ruge', musica: 'triste',
    faz: (t, i) => paisagem(t, { ceu: 'fogo', vila: 0, arde: 1, fx: 0.62, ar: '#ff7a2f', extra: q => { const s = lim(i * 0.16, 0, 1), X = f => (q.alto ? W * f : lerp(W * 0.44, W * 0.94, f)); ator(dragaoG, X(0.16) + 8 * i, q.hz - (212 + i * 5) * q.u, 0.62 * q.u, 1, t + 1, { voa: 1, anda: 0, humor: 'raiva', tom: 1, ox: 0.5, oy: 0.6, vira: 1 }); voaComGaiola(X(0.6), q.hz - (118 + s * 40) * q.u, 1.12 * q.u, t, { tom: 0 }); }, quem: [{ x: Math.max(0.12, 0.36 - i * 0.05), fn: luis, k: 1.7, y: 32, humor: 'medo', anda: i < 5 ? 1 : 0, vira: i < 5 ? -1 : 1 }] }) },
  { texto: '{O|A} {N} treinou todos os dias, até crescer. E fez uma promessa: lutar, vencer e trazer os pais para casa.',
    faz: t => paisagem(t, { ceu: 'depois', vila: 0, outras: 1, fx: 0.62, ar: '#e8d3bd', extra: q => torreLonge(q.alto ? W * 0.82 : W * 0.9, q.hz - 40 * q.u, 1.15 * q.u, t), quem: [{ x: 0.42, ...adulto, n: 1, k: 2.7, y: 30, humor: 'raiva' }] }) },
];
/* Fundos para as conversas mais importantes */
const FUNDOS = {
  poco: t => paisagem(t, { ceu: 'noite', vila: 1, fx: 0.62, quem: [{ x: 0.36, ...adulto, patamar: Math.max(1, patamar()), k: 2.4, y: 24 }, { x: 0.68, quem: 'ines', k: 2.4, y: 24, vira: -1 }] }),
  rapto: t => paisagem(t, { ceu: 'ataque', vila: 1, fenda: 1, fx: 0.7, ar: '#ff9a6a', quem: [{ x: 0.18, ...adulto, patamar: Math.max(1, patamar()), k: 2.2, y: 24, humor: 'raiva' }, { x: 0.88, quem: 'ines', k: 2, y: 12, vira: -1, humor: 'medo' }, { x: 0.68, fn: barao, k: 2, y: 22, vira: -1, humor: 'raiva' }] }),
  salva: t => paisagem(t, { ceu: 'aurora', vila: 0, semCasas: 1, fx: 0.62, ar: '#ffe9c0', extra: q => torreLonge(q.alto ? W * 0.5 : W * 0.7, q.hz - 34 * q.u, 1.1 * q.u, t), quem: [{ x: 0.32, ...adulto, patamar: 3, k: 2.4, y: 24 }, { x: 0.7, quem: 'princesa', k: 2.3, y: 24, vira: -1 }] }),
  coleira: t => paisagem(t, { ceu: 'aurora', vila: 0, semCasas: 1, fx: 0.62, ar: '#ffe9c0', extra: q => ator(dragaoG, q.alto ? W * 0.62 : W * 0.76, q.topo(W * 0.6) + 14 * q.u, 1.9 * q.u, 1, t, { livre: 1, humor: 'calmo', tom: 2, anda: 0, ox: -0.6, oy: 0.5, vira: 1 }), quem: [{ x: 0.18, ...adulto, patamar: 3, k: 2, y: 34 }] }),
  pais: t => { const q = paisagem(t, { ceu: 'aurora', vila: 0, semCasas: 1, fx: 0.62, ar: '#ffe9c0', quem: [{ x: 0.24, quem: 'mae', k: 2.3, y: 22 }, { x: 0.76, quem: 'pai', k: 2.35, y: 22, vira: -1 }, { x: 0.5, ...adulto, patamar: 3, k: 2.2, y: 32 }] }); coracoes(q.alto ? W * 0.5 : W * 0.7, q.hz - 60 * q.u, q.u, t, 7); },
  jantar: t => { const q = paisagem(t, { ceu: 'noite', vila: 1, fx: 0.62, extra: luzinhas, quem: [{ x: 0.16, quem: 'mae', k: 2, y: 8 }, { x: 0.84, quem: 'pai', k: 2.05, y: 8, vira: -1 }, { x: 0.38, ...adulto, patamar: 3, k: 1.95, y: 4 }, { x: 0.62, quem: 'princesa', k: 1.9, y: 4, vira: -1 }] }); mesaPosta(q, t); },
  coroa: t => { paisagem(t, { ceu: 'dia', vila: 1, fx: 0.62, extra: q => { luzinhas(q); tapete(q); }, quem: [{ x: 0.08, quem: 'ferreira', k: 1.45, y: 2 }, { x: 0.21, quem: 'nzinga', k: 1.45, y: -2 }, { x: 0.79, quem: 'kiala', k: 1.45, y: -2, vira: -1 }, { x: 0.93, quem: 'gigante', k: 1.6, y: 2, vira: -1 }, { x: 0.3, quem: 'mae', k: 1.75, y: 14 }, { x: 0.71, quem: 'pai', k: 1.8, y: 14, vira: -1 }, { x: 0.13, quem: 'menina', k: 1.4, y: 22 + Math.abs(Math.sin(t * 5)) * -13 }, { x: 0.88, quem: 'avo', k: 1.6, y: 22, vira: -1 }, { x: 0.5, ...adulto, patamar: 3, k: 2.35, y: 38, rei: 1, halo: '#ffe27a' }, { x: 0.72, quem: 'princesa', k: 2, y: 42, vira: -1 }] }); confetes(t); },
};
/* A mesa do jantar e o tapete vermelho */
function mesaPosta(q, t) {
  const cx = q.alto ? W * 0.5 : W * 0.7, u = q.u * 1.25, y = q.topo(cx) + 52 * q.u; g.save(); g.translate(cx, y); g.scale(u, u); g.lineJoin = 'round'; for (const p of [1, 0]) { passe = p; corLinha = TINTA; largLinha = 4; for (const x of [-84, 84]) linha(x, 0, x, 34, '#7a4a35', 8); F('M-104 -8 H104 V6 C70 12 -70 12 -104 6Z', '#f4efe6'); D('M-104 0 H104 V6 C70 12 -70 12 -104 6Z', '#d3c9b8'); for (const [k, x, s] of [['pao', -74, 0.62], ['carne', -36, 0.7], ['tomate', 0, 0.56], ['mandioca', 36, 0.7], ['milho', 72, 0.62]]) { E(x, -8, 17, 4.6, '#ffffff'); grupo(x, -20, 0, s, s, FOTOS[k][1]); } } passe = 0; for (let k = 0; k < 5; k++) { const f = (t * 0.5 + k / 5) % 1; g.globalAlpha = Math.sin(f * Math.PI) * 0.6; e(-36 + (k % 3) * 34 + Math.sin(t * 2 + k) * 3, -42 - f * 26, 5, 7, '#ffffff'); } g.globalAlpha = 1; g.restore();
}
function tapete(q) { const cx = q.alto ? W * 0.5 : W * 0.7, y = q.topo(cx), u = q.u; g.fillStyle = '#c4175a'; g.beginPath(); g.moveTo(cx - 30 * u, y - 6 * u); g.lineTo(cx + 30 * u, y - 6 * u); g.lineTo(cx + 90 * u, H); g.lineTo(cx - 90 * u, H); g.fill(); g.strokeStyle = '#ffc22e'; g.lineWidth = 4 * u; g.beginPath(); g.moveTo(cx - 26 * u, y - 6 * u); g.lineTo(cx - 80 * u, H); g.moveTo(cx + 26 * u, y - 6 * u); g.lineTo(cx + 80 * u, H); g.stroke(); }
const nomeDragao = () => J.dragao || 'Faísca';
const EPILOGO = [
  { texto: 'Os pais {do|da} {N} estavam livres! E o abraço durou muito, muito tempo.', musica: 'festa', faz: t => { const q = paisagem(t, { ceu: 'dia', vila: 1, fx: 0.62, quem: [{ x: 0.36, quem: 'mae', k: 2.3, y: 20 }, { x: 0.66, quem: 'pai', k: 2.35, y: 20, vira: -1 }, { x: 0.51, ...adulto, patamar: 3, k: 2.15, y: 28 }] }); coracoes(q.alto ? W * 0.5 : W * 0.7, q.hz - 50 * q.u, q.u * 1.2, t, 9); } },
  { texto: 'Nessa noite houve música, bolo e luzes em todas as janelas. A vila estava outra vez viva.', faz: t => { paisagem(t, { ceu: 'noite', vila: 1, fx: 0.62, extra: luzinhas, quem: [{ x: 0.1, quem: 'ferreira', k: 1.6, y: 4 }, { x: 0.9, quem: 'guarda', k: 1.6, y: 4, vira: -1 }, { x: 0.25, quem: 'mae', k: 1.7, y: 14 }, { x: 0.76, quem: 'pai', k: 1.75, y: 14, vira: -1 }, { x: 0.62, quem: 'menina', k: 1.4, y: 14 + Math.abs(Math.sin(t * 5)) * -14, vira: -1 }, { x: 0.41, ...adulto, patamar: 3, k: 2.05, y: 36 }, { x: 0.57, quem: 'princesa', k: 1.95, y: 36, vira: -1 }] }); confetes(t); } },
  { texto: () => `O dragão ${nomeDragao()} ficou a guardar a vila. E a princesa Inês também quis ficar, com os amigos e as poções dela.`, faz: t => { paisagem(t, { ceu: 'dia', vila: 1, fx: 0.62, extra: q => ator(dragaoG, q.alto ? W * 0.5 : W * 0.7, q.topo(W * 0.5) + 6 * q.u, 1.55 * q.u, 1, t, { livre: 1, humor: 'calmo', tom: 2, anda: 0, ox: 0, oy: 0.4, vira: 1 }), quem: [{ x: 0.16, ...adulto, patamar: 3, k: 2, y: 30 }, { x: 0.84, quem: 'princesa', k: 2, y: 30, vira: -1 }] }); } },
  { texto: 'Mas no fundo do castelo do Barão há uma cela. Lá dentro, os outros nove dragões ainda esperam. Cada um tem nível 43.', musica: 'final', faz: t => cela(t, meuNivel()) },
  { texto: 'Libertá-los? Ou lutar com eles? Essa escolha fica para a próxima aventura.', faz: t => cela(t, meuNivel()) },
];
/* O espaço que o título e os botões tapam em baixo, medido de vez em quando: com um jogo guardado há mais linhas */
let livreC = 318, livreT = -9;
const livreCapa = t => { if (Math.abs(t - livreT) > 0.4) { livreT = t; const r = $('capaT').getBoundingClientRect(); if (r.height) livreC = Math.max(210, H - r.top + 4); } return livreC; };
const capa = t => paisagem(t, { ceu: 'ataque', livre: livreCapa(t), vila: 1, fenda: 1, ar: '#ff9a6a', extra: q => voaComGaiola(q.fx, q.hz - 82 * q.u, 1.5 * q.u, t, { tom: 0, fase: Math.sin(t * 0.9) > 0.55 ? 'prep' : undefined, nome: 'sopro', f: lim((Math.sin(t * 0.9) - 0.55) * 3, 0, 1), pais: { humor: 'calmo' } }), quem: [{ x: 0.2, fn: luis, n: 1, k: 2.2, y: 24, humor: 'raiva', anda: 0.35, espada: LAMINAS[0] }] });

/* ---------- A cela dos nove dragões ---------- */
const DRAGOES = [
  { x: 0, y: -74, k: 1.75, cor: '#ffc022', luz: '#fff6b0', nome: 'Sol' },
  { x: -92, y: -96, k: 1.05, cor: '#f2e96a', luz: '#ffffff', nome: 'Raio' }, { x: 92, y: -96, k: 1.05, cor: '#c3b0f5', luz: '#ffffff', nome: 'Espírito' },
  { x: -118, y: -26, k: 1.15, cor: '#b9803f', luz: '#ffd79a', nome: 'Terra' }, { x: 118, y: -26, k: 1.15, cor: '#38a5ea', luz: '#c9f1ff', nome: 'Água' },
  { x: 0, y: 18, k: 1.2, cor: '#ff5fa2', luz: '#ffe0ec', nome: 'Infinito' },
  { x: -66, y: 24, k: 0.9, cor: '#6b6670', luz: '#dcd8e2' }, { x: 66, y: 24, k: 0.9, cor: '#6b6670', luz: '#dcd8e2' }, { x: 0, y: -148, k: 0.85, cor: '#6b6670', luz: '#dcd8e2' },
];
function dragao(t, o) {
  const c = mistura(o.cor, '#140810', o.nome ? 0.42 : 0.62), c2 = mistura(o.cor, '#140810', 0.66), s = Math.sin(t * 1.4);
  for (const p of [-1, 1]) grupo(p * 9, -34, 0, p, 1, () => { F('M-3 2 C2 -10 8 -16 7 -30 C16 -20 14 -4 5 6Z', '#cdbda6'); D('M7 -30 C16 -20 14 -4 5 6 L3 4 C9 -6 11 -16 7 -30Z', '#94836f'); F('M6 8 L20 0 L12 11 L22 12 L11 18Z', c2); });
  F('M-15 -28 C-17 -42 17 -42 15 -28 L10 -8 C9 2 -9 2 -10 -8Z', c); D('M4 -38 C12 -37 16 -34 15 -28 L10 -8 C9 0 4 1 1 0.6 C6 -10 8 -28 4 -38Z', c2); D('M-2.4 -36 L0 -44 L2.4 -36 L1.4 -20 H-1.4Z', c2);
  if (!passe) { const ab = (t * 0.7 + (o.x || 0)) % 5 < 0.14 ? 0.15 : 1; for (const p of [-1, 1]) { g.save(); g.translate(p * 7.4, -25); g.rotate(p * 0.36); e(0, 0, 5, 3.4 * ab, o.luz); e(-p * 0.6 + s * 0.6, 0, 1.2, 3 * ab, TINTA); g.restore(); } e(-3.4, -5, 1.4, 1, TINTA); e(3.4, -5, 1.4, 1, TINTA); }
}
function cela(t, nivel) {
  const u = lim(Math.min(W / 390, H / 660), 0.5, 1.5), cx = W > H ? W * 0.7 : W * 0.5, cy = W > H ? H * 0.42 : H * 0.4;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); passe = 0; g.fillStyle = '#3b1530'; g.fillRect(0, 0, W, H);
  const r = semente(6), bw = 74 * u, bh = 38 * u;
  for (let y = 0, l = 0; y < H; y += bh, l++) for (let x = -(l % 2) * bw / 2; x < W; x += bw) { g.fillStyle = ['#43193a', '#3f1735', '#4a1d3f'][Math.floor(r() * 3)]; g.fillRect(x + 2, y + 2, bw - 4, bh - 4); }
  const w = 172 * u, topo = cy - 208 * u, base2 = cy + 84 * u, arco = f => { g.beginPath(); g.moveTo(cx - w * f, base2); g.lineTo(cx - w * f, topo + w * 0.7); g.bezierCurveTo(cx - w * f, topo - 14 * u * f, cx + w * f, topo - 14 * u * f, cx + w * f, topo + w * 0.7); g.lineTo(cx + w * f, base2); g.closePath(); };
  arco(1.12); g.fillStyle = '#8d5f80'; g.fill(); g.strokeStyle = TINTA; g.lineWidth = 5 * u; g.stroke(); arco(1); g.fillStyle = '#120610'; g.fill();
  g.save(); g.clip(); const gl = g.createRadialGradient(cx, cy - 60 * u, 10, cx, cy - 60 * u, 190 * u); gl.addColorStop(0, `rgba(255,192,34,${0.42 + 0.08 * Math.sin(t * 2)})`); gl.addColorStop(1, 'rgba(255,192,34,0)'); g.fillStyle = gl; g.fillRect(cx - w, topo - 30 * u, w * 2, base2 - topo + 40);
  for (const q of DRAGOES.slice().sort((a, b) => a.y - b.y)) { const X = cx + q.x * u, Y = cy + (q.y + 34 * q.k * 0.6 + Math.sin(t * 1.2 + q.x) * 3) * u; ator(dragao, X, Y, q.k * 1.24 * u, 1, t, { ...q, traco: 3 }); if (!q.nome) numeroCena('?', X, Y - 62 * q.k * u, 20 * u, '#dcd8e2'); }
  g.restore();
  for (let i = -4; i <= 4; i++) { const x = cx + i * w * 0.222; g.fillStyle = TINTA; g.fillRect(x - 5.5 * u, topo - 6 * u + Math.abs(i) ** 2 * 5 * u, 11 * u, base2 - topo); g.fillStyle = '#8f98a8'; g.fillRect(x - 3.6 * u, topo - 6 * u + Math.abs(i) ** 2 * 5 * u, 7.2 * u, base2 - topo); g.fillStyle = '#cdd5e0'; g.fillRect(x - 3.6 * u, topo - 6 * u + Math.abs(i) ** 2 * 5 * u, 2.2 * u, base2 - topo); }
  for (const y of [topo + w * 0.72, base2 - 26 * u]) { g.fillStyle = TINTA; g.fillRect(cx - w, y - 6 * u, w * 2, 12 * u); g.fillStyle = '#7b8494'; g.fillRect(cx - w, y - 4 * u, w * 2, 8 * u); }
  g.save(); g.translate(cx, base2 - 24 * u); g.scale(1.5 * u, 1.5 * u); g.lineJoin = 'round'; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 3.4; T('M-8 -4 C-8 -18 8 -18 8 -4', '#cdd5e0', 3.6); F('M-13 -5 H13 V14 C6 17 -6 17 -13 14Z', '#ffc022'); D('M4 -5 H13 V14 C10 15.4 7 16 4 16.2Z', '#d18f14'); } passe = 0; e(0, 3, 2.4, 2.4, TINTA); g.fillStyle = TINTA; g.fillRect(-1.1, 3, 2.2, 6); g.restore();
  numeroCena('43', cx, topo - 30 * u, 34 * u * (1 + 0.03 * Math.sin(t * 4)), '#ff5a4d');
  g.fillStyle = '#250b1f'; g.fillRect(0, base2, W, H); g.fillStyle = '#5a2549'; g.fillRect(0, base2, W, 7 * u);
  const lx = cx, ly = base2 + 78 * u; e(lx, ly, 34 * u, 9 * u, 'rgba(0,0,0,.4)'); ator(luis, lx, ly, 2 * u, 1, t, { ox: 0, oy: -1, vira: 1, patamar: 3, espada: J.espada ? LAMINAS[3] : null, humor: 'calmo', halo: '#ffffff' }); numeroCena(numero(nivel), lx, ly + 24 * u, 22 * u, '#ffffff');
}
