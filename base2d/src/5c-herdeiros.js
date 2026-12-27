/* =====================================================================
   5c. CENAS DOS CAPÍTULOS 1 A 4: a noite da sombra, a chegada à Academia,
   o barco da Mira e o pódio
   ===================================================================== */
let noiteT = null;                                      // como vai a sombra, na noite da fogueira
/* O recorte de um desenho numa só cor, para fazer sombras com a forma certa */
let telaS = null;
function recorte(fn, t, o, cor) {
  if (!telaS) { telaS = document.createElement('canvas'); telaS.width = telaS.height = 420; } const antes2 = g; g = telaS.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 420, 420);
  ator(fn, 210, 330, 4, 1, t, { ...o, traco: 2 }); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = cor; g.fillRect(0, 0, 420, 420); g.globalCompositeOperation = 'source-over'; g = antes2; return telaS;
}
const poeCena = (nome, X, Y, k) => { const c = COISAS[nome]; poe(carimbo(nome + '|c', c[0], c[1], c[2], c[3]), X, Y, k); };
/* A fogueira, com três toros e a luz no chão */
function fogueira(X, Y, u, t) {
  const p = Math.sin(t * 8) * 3; e(X, Y, (92 + p) * u, (26 + p * 0.4) * u, 'rgba(255,150,50,.16)'); e(X, Y, (54 + p) * u, (15 + p * 0.3) * u, 'rgba(255,190,90,.24)'); g.save(); g.translate(X, Y); g.scale(u, u); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 3.6; linha(-19, 2, 12, -7, '#7a4a35', 7); linha(19, 2, -12, -7, '#8a5a3c', 7); } passe = 0;
  chama(0, -3, 17, 58 + p * 2, t, '#ff5a1f'); chama(0, -3, 11, 40 + p, t + 1, '#ffb52e'); chama(0, -3, 6, 21, t + 2, '#fff0a3'); for (let i = 0; i < 6; i++) { const f = (t * 0.5 + i / 6) % 1; e(Math.sin(i * 2.4 + t) * 16, -30 - f * 78, 1.9 * (1 - f) + 0.6, 1.9 * (1 - f) + 0.6, i % 2 ? '#ffb52e' : '#ffe9a0'); } g.restore();
}
/* Alguém de capuz, debaixo das árvores, a bater palmas devagar */
let vultoC = 0;
function vulto(x, y, k, t, a) {
  g.save(); g.translate(x, y); g.scale(k, k); g.globalAlpha = a; const p = Math.max(0, Math.sin(t * 3.2)) * 5; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; F('M-19 2 C-22 -20 -17 -34 -13 -42 C-14 -56 -7 -66 2 -68 C10 -64 15 -54 13 -42 C18 -34 22 -20 19 2 C8 6 -8 6 -19 2Z', '#2c1c46'); D('M4 -67 C10 -64 15 -54 13 -42 C18 -34 22 -20 19 2 C15 4 10 5 6 5 C10 -18 10 -44 4 -67Z', '#1c1030'); for (const s of [-1, 1]) { linha(s * 14, -30, s * (3 + p), -22, '#2c1c46', 8); E(s * (2.4 + p), -21, 3.6, 4.4, '#8f7bb0'); } }
  passe = 0; e(1, -50, 9.4, 11, '#0f0718'); for (const s of [-3.4, 4.6]) e(s, -50, 1.9, 2.3, '#ff5ab0'); g.restore();
}
const eleC = o => ({ ...adulto, patamar: patamar(), rei: J.rei, meio: J.sangue === 'meio' ? J.corD : null, ...o });
Object.assign(FUNDOS, {
  /* O herói ao pé da fogueira. A sombra dele cresce na parede da casa: primeiro as asas, depois os olhos */
  noiteAz: t => {
    const k9 = conversa ? conversa.k : 3; if (!noiteT || noiteT.k > k9) noiteT = { k: k9, asas: 0, olhos: 0, t }; const dt = Math.min(0.1, Math.max(0, t - noiteT.t)); noiteT.t = t; noiteT.k = k9; noiteT.asas = lim(noiteT.asas + dt * (k9 > 0 ? 1.1 : -3), 0, 1); noiteT.olhos = lim(noiteT.olhos + dt * (k9 === 3 ? 2.2 : -4), 0, 1);
    paisagem(t, { ceu: 'noite', vila: J.fechadas > 1 ? 1 : 0, semCasas: 1, fx: 0.62, ar: '#ffb060', extra: q => {
      const X = larguraC(q, 0.42), Y = q.topo(X) + 30 * q.u, u = q.u, f = noiteT.asas, z = (0.28 + 0.5 * f * (2 - f)) * u, h = 226 * u, x0 = X - 128 * u, x1 = X + 122 * u, xm = (x0 + x1) / 2, casa9 = new Path2D(); casa9.moveTo(x0, Y); casa9.lineTo(x0, Y - h * 0.8); casa9.lineTo(xm, Y - h * 1.2); casa9.lineTo(x1, Y - h * 0.8); casa9.lineTo(x1, Y); casa9.closePath(); g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
      g.strokeStyle = TINTA; g.lineWidth = 9 * u; g.stroke(casa9); g.fillStyle = '#a08468'; g.fill(casa9); const lz = g.createRadialGradient(X + 60 * u, Y - 70 * u, 20 * u, X + 20 * u, Y - 90 * u, 230 * u); lz.addColorStop(0, 'rgba(255,204,122,.95)'); lz.addColorStop(0.55, 'rgba(255,156,76,.45)'); lz.addColorStop(1, 'rgba(60,30,50,.55)'); g.fillStyle = lz; g.fill(casa9);
      g.strokeStyle = 'rgba(70,40,40,.4)'; g.lineWidth = 3 * u; g.beginPath(); for (const [a, b] of [[0.2, 24], [0.48, 14], [0.3, 60], [0.66, 40], [0.7, 176], [0.4, 190], [0.92, 90]]) { g.moveTo(x0 + b * u, Y - h * a); g.lineTo(x0 + (b + 30) * u, Y - h * a); } g.stroke();
      for (const [c, w] of [[TINTA, 26], ['#7c3a34', 18], ['#9c5044', 6]]) { g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); g.moveTo(x0 - 24 * u, Y - h * 0.72); g.lineTo(xm, Y - h * 1.24); g.lineTo(x1 + 24 * u, Y - h * 0.72); g.stroke(); } g.clip(casa9);
      const c = recorte(azrakh, t, { voa: 1, grande: 1 }, '#1d0d33'); g.translate(X - 12 * u, Y + 6 * u); g.globalAlpha = 0.9 * Math.min(1, 0.25 + f); if (f > 0.04) { g.drawImage(c, -210 * z, -330 * z, 420 * z, 420 * z); g.globalAlpha = 1; if (noiteT.olhos > 0.05) for (const p of [-1, 1]) { e(p * 34 * z, -164 * z, 23 * z, 25 * z * noiteT.olhos, '#ff9d1f'); e(p * 34 * z + 4 * z, -161 * z, 10 * z, 17 * z * noiteT.olhos, '#1d0d33'); } } g.restore(); fogueira(larguraC(q, 0.76), q.topo(larguraC(q, 0.76)) + 46 * u, 1.1 * u, t);
    }, quem: [{ x: 0.42, ...eleC(), k: 2, y: 36, humor: k9 > 0 ? 'medo' : 'calmo' }] });
  },
  /* A primeira vez na Academia: os colegas afastam-se e só o Darian fica */
  recreio: t => paisagem(t, { livre: 258, ceu: 'dia', vila: 1, semCasas: 1, fx: 0.62, extra: q => { poeCena('academia', larguraC(q, 0.5), q.hz + 46 * q.u, 0.86 * q.u); }, quem: [{ x: 0.1, fn: quemC, quem: 'c1', k: 1.7, y: 14, humor: 'medo' }, { x: 0.86, fn: quemC, quem: 'c2', k: 1.7, y: 12, vira: -1, humor: 'medo' }, { x: 0.98, fn: quemC, quem: 'c0', k: 1.75, y: 26, vira: -1, humor: 'medo' }, { x: 0.4, ...eleC(), k: 2.15, y: 34 }, { x: 0.63, fn: darian, k: 2.1, y: 34, vira: -1 }] }),
  /* A Mira chega de barco */
  barco: t => paisagem(t, { livre: 258, ceu: 'praia', vila: 0, semCasas: 1, fx: 0.62, extra: q => { const X = larguraC(q, 0.74), b = Math.sin(t * 1.5) * 3 * q.u; g.save(); g.translate(X, q.hz + 26 * q.u + b); g.rotate(Math.sin(t * 1.1) * 0.03); poeCena('barcoM', 0, 0, 1.12 * q.u); g.restore(); }, quem: [{ x: 0.24, ...eleC(), k: 2.2, y: 28 }, { x: 0.64, fn: mira, acena: 1, k: 2.2, y: 28, vira: -1 }] }),
  /* O pódio do torneio: ouro para ele, prata para o Darian, bronze para a Mira */
  podio: t => {
    const q = paisagem(t, { livre: 258, ceu: 'dia', vila: 1, semCasas: 1, fx: 0.62, extra: q2 => {
      const c9 = COISAS['vila.arvore'], X9 = larguraC(q2, 0.07), k9 = conversa && conversa.k >= 5 ? 1 : 0; for (const [x, y, s] of [[-26, -6, 0.86], [34, 2, 0.8]]) poe(carimbo('vila.arvore|A', c9[0], c9[1], c9[2], () => c9[3](-1)), X9 + x * q2.u, q2.hz + y * q2.u, s * q2.u); vultoC = lim(vultoC + (k9 ? 0.03 : -1), 0, 1); if (vultoC > 0) vulto(X9 - 6 * q2.u, q2.hz - 2 * q2.u, 0.98 * q2.u, t, vultoC);
      poeCena('academia', larguraC(q2, 0.5), q2.hz + 30 * q2.u, 0.8 * q2.u); const X = larguraC(q2, 0.5), Y = q2.topo(X) + 46 * q2.u; g.save(); g.translate(X, Y); g.scale(q2.u, q2.u);
      for (const p of [1, 0]) { passe = p; corLinha = TINTA; largLinha = 5; F('M-112 0 V-30 H-38 V0Z', '#dfe6ee'); D('M-60 0 V-30 H-38 V0Z', '#b6c2d0'); F('M38 0 V-20 H112 V0Z', '#e0a066'); D('M90 0 V-20 H112 V0Z', '#b87a40'); F('M-40 0 V-50 H40 V0Z', '#ffd45a'); D('M16 0 V-50 H40 V0Z', '#dba528'); } passe = 0; for (const [x, y, n] of [[0, -24, '1'], [-75, -14, '2'], [75, -9, '3']]) numeroCena(n, x, y, 21, '#ffffff'); g.restore();
    }, quem: [{ x: 0.06, fn: quemC, quem: 'c0', k: 1.5, y: 40 }, { x: 0.95, quem: 'gigante', k: 1.75, y: 38, vira: -1 }] });
    const X = larguraC(q, 0.5), Y = q.topo(X) + 46 * q.u, u = q.u; for (const [x, y, fn, o, k] of [[-75, -30, darian, { humor: 'calmo', bracos: 1 }, 1.8], [75, -20, mira, { acena: 1 }, 1.85], [0, -50, luis, { ...eleC(), espada: LAMINAS[qualEspada()], humor: 'calmo' }, 2.05]]) ator(fn, X + x * u, Y + y * u, k * u, 1, t + x, { ox: 0.2, oy: 0, vira: 1, traco: 3.6, ...o }); confetes(t);
  },
});
