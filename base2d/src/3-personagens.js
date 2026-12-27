/* =====================================================================
   3. PERSONAGENS
   Cada uma é desenhada com formas, à volta de (0,0) = chão entre os pés.
   ator() desenha duas passagens: primeiro o contorno, depois as cores.
   ===================================================================== */
let g = null;                          // o "pincel": contexto do canvas em uso
const TINTA = '#1c1320';
let passe = 0, corLinha = TINTA, largLinha = 4;
const formas = new Map();                // desenhos já feitos; esvazia-se quando fica cheio, para não gastar a memória do telemóvel
const P2 = s => { let p = formas.get(s); if (!p) { if (formas.size > 1500) formas.clear(); p = new Path2D(s); formas.set(s, p); } return p; };

function pinta(cor, p) {
  if (passe) { g.strokeStyle = corLinha; g.lineWidth = largLinha; p ? g.stroke(p) : g.stroke(); }
  else { g.fillStyle = cor; p ? g.fill(p) : g.fill(); }
}
const F = (s, cor) => pinta(cor, P2(s));                                   // forma com contorno
const D = (s, cor) => { if (!passe) { g.fillStyle = cor; g.fill(P2(s)); } };  // detalhe sem contorno
const E = (x, y, rx, ry, cor, rot) => { g.beginPath(); g.ellipse(x, y, rx, ry === undefined ? rx : ry, rot || 0, 0, TAU); pinta(cor); };
const e = (x, y, rx, ry, cor, rot) => { if (!passe) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, TAU); g.fillStyle = cor; g.fill(); } };
const T = (s, cor, w) => {                                                // traço grosso (braços, caudas)
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = passe ? corLinha : cor; g.lineWidth = passe ? w + largLinha : w; g.stroke(P2(s));
};
const linha = (x1, y1, x2, y2, cor, w) => {
  g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.strokeStyle = passe ? corLinha : cor; g.lineWidth = passe ? w + largLinha : w; g.stroke();
};
const d = (s, cor, w) => { if (!passe) { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = cor; g.lineWidth = w; g.stroke(P2(s)); } };
const grupo = (x, y, rot, sx, sy, fn) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(sx, sy); fn(); g.restore(); };

function ator(fn, x, y, esc, vira, t, o) {
  g.save(); g.translate(x, y); g.scale(esc * vira, esc); g.lineJoin = 'round';
  if (o.halo) { passe = 1; corLinha = o.halo; largLinha = 9; fn(t, o); }
  passe = 1; corLinha = TINTA; largLinha = o.traco || 4; fn(t, o);
  passe = 0; fn(t, o);
  g.restore();
}

/* Olhos que mudam com o humor: é assim que se vê quem tem medo de quem. */
function olhos(x, y, sep, r, o, pele, so) {
  if (passe) return;
  const h = o.humor, vx = (o.ox || 0) * (o.vira || 1), vy = o.oy || 0;
  for (const s of so ? [so] : [-1, 1]) {
    const cx = x + (so ? 0 : s * sep);
    if (h === 'dorme' || (o.pisca && h !== 'medo')) { linha(cx - r * 0.9, y + r * 0.2, cx + r * 0.9, y + r * 0.2, TINTA, r * 0.36); continue; }
    if (h === 'tonto') {
      linha(cx - r * 0.7, y - r * 0.7, cx + r * 0.7, y + r * 0.7, TINTA, r * 0.36);
      linha(cx + r * 0.7, y - r * 0.7, cx - r * 0.7, y + r * 0.7, TINTA, r * 0.36); continue;
    }
    const gr = h === 'medo' ? 1.22 : 1, pr = r * (h === 'medo' ? 0.4 : 0.58);
    e(cx, y, r * gr, r * gr * 1.08, '#fff');
    e(cx + vx * r * 0.36, y + vy * r * 0.36, pr, pr * 1.1, TINTA);
    e(cx + vx * r * 0.36 - pr * 0.35, y + vy * r * 0.36 - pr * 0.4, pr * 0.32, pr * 0.32, '#fff');
    if (h === 'raiva') {
      g.fillStyle = pele; g.beginPath();
      g.moveTo(cx - r * 1.35, y - r * (s < 0 ? 1.25 : 0.2)); g.lineTo(cx + r * 1.35, y - r * (s < 0 ? 0.2 : 1.25));
      g.lineTo(cx + r * 1.35, y - r * 1.6); g.lineTo(cx - r * 1.35, y - r * 1.6); g.fill();
      linha(cx - r * 1.2, y - r * (s < 0 ? 1.12 : 0.24), cx + r * 1.2, y - r * (s < 0 ? 0.24 : 1.12), TINTA, r * 0.36);
    } else if (h === 'cansado') {
      g.fillStyle = pele; g.fillRect(cx - r * 1.3, y - r * 1.5, r * 2.6, r * 1.45);
      linha(cx - r, y - r * 0.05, cx + r, y - r * 0.05, TINTA, r * 0.3);
    }
  }
}
function boca(x, y, w, o, dentes) {
  if (passe) return;
  const h = o.humor;
  if (h === 'dorme') return;
  if (h === 'medo') { e(x, y + w * 0.1, w * 0.28, w * 0.36, '#4a1024'); return; }
  if (h === 'raiva') {
    g.fillStyle = '#4a1024'; g.beginPath(); g.moveTo(x - w * 0.6, y - w * 0.12); g.quadraticCurveTo(x, y + w * 0.12, x + w * 0.6, y - w * 0.12);
    g.quadraticCurveTo(x + w * 0.45, y + w * 0.62, x, y + w * 0.6); g.quadraticCurveTo(x - w * 0.45, y + w * 0.62, x - w * 0.6, y - w * 0.12); g.fill();
    if (dentes !== 0) {
      g.fillStyle = '#fff'; g.beginPath();
      for (const s of [-1, 1]) { g.moveTo(x + s * w * 0.46, y - w * 0.08); g.lineTo(x + s * w * 0.3, y + w * 0.3); g.lineTo(x + s * w * 0.14, y); }
      g.fill();
    }
    return;
  }
  g.strokeStyle = TINTA; g.lineWidth = Math.max(1, w * 0.13); g.lineCap = 'round'; g.beginPath();
  if (h === 'cansado' || h === 'tonto') { g.moveTo(x - w * 0.35, y + w * 0.1); g.quadraticCurveTo(x - w * 0.15, y - w * 0.1, x, y + w * 0.1); g.quadraticCurveTo(x + w * 0.15, y + w * 0.3, x + w * 0.35, y + w * 0.1); }
  else { g.moveTo(x - w * 0.36, y); g.quadraticCurveTo(x, y + w * 0.34, x + w * 0.36, y); }
  g.stroke();
}
const suor = (x, y, t, o) => { if (o.humor === 'medo') { const k = (t * 1.6) % 1; e(x + k * 5, y - k * 6, 2, 2.8, `rgba(190,235,255,${1 - k})`); } };

/* ---------- Gente ---------- */
const COR_PRATA = { pele: '#e9eef2', pele2: '#c3ccd6', cabelo: '#9aa7b6', roupa: '#cfd8e2', roupa2: '#a9b6c4', calca: '#8896a6', bota: '#6d7a8a', capa: '#ffffff', capa2: '#d5dde6' };

function luis(t, o) {
  const c = paleta(o.h, o.prata), k = o.anda || 0, s = Math.sin(t), pulo = Math.abs(Math.cos(t)) * 2.4 * k;
  const nv = o.patamar || 0, vento = Math.sin(t * 0.7) * 2.5; if (o.meio && !o.prata) asasMeio(t, o, k, pulo);
  const met = nv > 2 ? '#f4c653' : '#aeb9cb', met2 = nv > 2 ? '#c98f1f' : '#8794aa', ombro = nv > 2 ? '#ffd97a' : '#c5cedd';
  // capa
  const cl = (nv ? 25 : 17) + k * 5;
  g.save(); g.translate(0, -pulo);
  g.beginPath(); g.moveTo(-5, -24); g.lineTo(4, -25);
  g.quadraticCurveTo(-6 - k * 7, -14, -9 - k * 11 + vento * 0.4, -24 + cl + vento * 0.5);
  g.lineTo(-15 - k * 11, -26 + cl - vento * 0.6); g.lineTo(-19 - k * 9 - vento * 0.4, -23 + cl - vento);
  g.quadraticCurveTo(-13 - k * 4, -15, -5, -24); pinta(c.capa2); if (J.capa && !o.h && !o.prata) barraCapa(k, vento, cl); cabeloTras(c, t, k);
  g.restore();
  // pernas
  for (const p of [-1, 1]) {
    const a = s * p * k, px = p * 4 + a * 5.5, py = -Math.max(0, -Math.cos(t) * p) * 4 * k;
    linha(p * 3.6, -11 - pulo, px, -4 + py, c.calca, 5.4);
    E(px + 1.3, -2.4 + py, 4.6, 3, c.bota);
  }
  g.save(); g.translate(0, -pulo);
  // braço de trás
  linha(-7, -21, -10 + s * 4 * k, -13, nv > 1 ? met2 : c.roupa2, 4.6);
  // corpo
  F('M-8.5 -24 C-9.5 -17 -10 -12 -9.5 -8.5 C-4 -6.4 4 -6.4 9.5 -8.5 C10 -12 9.5 -17 8.5 -24 C4 -26.5 -4 -26.5 -8.5 -24Z', nv > 1 ? met : c.roupa);
  D('M2.4 -25.6 C5 -25.5 7 -25 8.5 -24 C9.5 -17 10 -12 9.5 -8.5 C7 -7.4 5 -7 2.6 -6.9 C4.6 -13 4.4 -20 2.4 -25.6Z', nv > 1 ? met2 : c.roupa2);
  if (nv > 1 && !o.prata) D('M-3 -21 L0 -23 L3 -21 L3 -16 L0 -13.4 L-3 -16Z', c.capa);
  D('M-9.8 -13.4 C-4 -11.4 4 -11.4 9.8 -13.4 L9.8 -10.6 C4 -8.6 -4 -8.6 -9.8 -10.6Z', c.bota); D('M-2 -12.6 h4 v3.6 h-4Z', c.capa);
  // cachecol
  F('M-9 -26 C-5 -22.4 5 -22.4 9 -26 C9.6 -23.6 8.6 -21.6 6.4 -20.8 C2 -19.4 -3 -19.4 -6.8 -20.8 C-8.8 -21.8 -9.6 -23.8 -9 -26Z', c.capa);
  D('M-6.8 -21.8 C-3 -20.4 2 -20.4 6.4 -21.8 C2 -19 -3 -19 -6.8 -21.8Z', c.capa2);
  if (nv > 0) for (const p of [-1, 1]) { E(p * 9.4, -23, 4.4, 3.8, ombro); e(p * 9.4 - 1, -24.2, 2, 1.2, '#eef3fa'); }
  // cabeça
  E(-10.6, -34, 2.6, 3.4, c.pele2); E(10.8, -34, 2.6, 3.4, c.pele);
  E(0, -35.5, 11.4, 11, c.pele);
  D('M4 -45.7 C9 -44 11.4 -40 11.4 -35.5 C11.4 -30 7.4 -25.4 2 -24.6 C7 -30 8 -39 4 -45.7Z', c.pele2);
  olhos(1.6, -34, 4.6, 2.9, { ...o, humor: o.humor || 'calmo' }, c.pele);
  if (!passe && (!o.humor || o.humor === 'calmo')) { linha(-5.4, -38.8, -1.4, -38, c.cabelo, 1.5); linha(4.8, -38, 8.8, -38.8, c.cabelo, 1.5); }
  boca(2, -28.6, 6, { humor: o.humor === 'raiva' ? 'raiva' : o.humor || 'calmo' }, 0);
  cabeloFrente(c, o, t);
  if (nv > 2 && !o.rei && !o.prata && c.estilo !== 'bone' && c.estilo !== 'rastas') { F('M-12 -41.8 C-6 -44.8 6 -44.8 12 -41.8 L11.8 -39 C6 -42 -6 -42 -11.8 -39Z', '#ffd45a'); E(0, -43, 2, 2.2, '#ff2e7e'); }
  if (o.meio && !o.prata) cornosMeio(o, -44 - (ALTO_CABELO[c.estilo] || 0));
  if (o.rei && !o.prata) coroaRei(-46 - (ALTO_CABELO[c.estilo] || 0));
  // braço da frente: outra arma, espada ou nada
  if (o.arma && o.arma !== 'espada' && ARTE_ARMA[o.arma]) {
    const Ar = ARTE_ARMA[o.arma], manga = nv > 1 ? met : c.roupa;
    if (Ar.cima) { grupo(10.6, -16.6, o.golpe !== undefined ? o.golpe : 0.62 + s * 0.12 * k, 1, 1, Ar.pinta); linha(7.4, -21, 10.4, -16.2, manga, 4.6); E(10.6, -15.6, 2.7, 2.7, c.pele); }
    else { const an = o.mira || 0, hx = 7 + Math.cos(an) * 6 - (o.coice || 0) * 4, hy = -19 + Math.sin(an) * 6; grupo(hx, hy, an, 1, 1, Ar.pinta); linha(6.6, -21, hx, hy, manga, 4.6); E(hx + 0.4, hy + 0.6, 2.7, 2.7, c.pele); }
  } else if (o.espada) {
    grupo(10.6, -16.6, o.golpe !== undefined ? o.golpe : 0.62 + s * 0.12 * k, 1.12, 1.12, () => {
      const L = o.espada;
      F('M-1.9 -4 L-2.4 -23 L0 -28 L2.4 -23 L1.9 -4Z', L.lamina); D('M0 -28 L2.4 -23 L1.9 -4 L0 -4Z', L.sombra);
      F('M-6 -4.6 h12 v2.8 h-12Z', L.punho); linha(0, -1, 0, 3, L.cabo, 2.6); E(0, 4.6, 1.7, 1.7, L.punho);
    });
    linha(7.4, -21, 10.4, -16.2, nv > 1 ? met : c.roupa, 4.6); E(10.6, -15.6, 2.7, 2.7, c.pele);
  } else {
    linha(7.4, -21, 10 - s * 4 * k, -13, nv > 1 ? met : c.roupa, 4.6); E(10 - s * 4 * k, -12.4, 2.6, 2.6, c.pele);
  }
  g.restore();
}
const LAMINAS = [
  { lamina: '#e6ecf2', sombra: '#aab6c4', punho: '#c98a3a', cabo: '#5a3426' },
  { lamina: '#bff0ff', sombra: '#63b8dc', punho: '#eaf6ff', cabo: '#23507a' },
  { lamina: '#ffd45a', sombra: '#ff7a1f', punho: '#5a2330', cabo: '#2a1218' },
  { lamina: '#ffffff', sombra: '#ff5c9d', punho: '#2a1020', cabo: '#ffc22e' },
];

const GENTE = {
  ferreira: { pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', roupa: '#7c3b46', roupa2: '#5e2a35', avental: '#c9a27a', tipo: 'ferreira' },
  guarda: { pele: '#e0a67c', pele2: '#c48a62', cabelo: '#d9d3cc', roupa: '#5b7488', roupa2: '#43586a', tipo: 'guarda' },
  menina: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2020', roupa: '#e8607e', roupa2: '#c0425f', tipo: 'menina' },
};
function pessoa(t, o) {
  const c = GENTE[o.quem], b = Math.sin(t * 2) * 0.7, an = Math.sin(t * 9) * (o.anda || 0);
  for (const p of [-1, 1]) { const y = -Math.max(0, an * p) * 3; linha(p * 3.6, -10, p * 4 + an * p * 4, -4 + y, '#3c2c38', 5); E(p * 4 + 1 + an * p * 4, -2.4 + y, 4.4, 2.8, '#2a1c26'); }
  if (c.tipo === 'guarda') { linha(14, -2, 14, -50, '#8a6242', 2.6); F('M14 -61 L17.4 -52 L14 -48 L10.6 -52Z', '#dde5ec'); }
  g.save(); g.translate(0, b * 0.4);
  linha(-8, -20, -11, -12, c.roupa2, 4.6); E(-11, -11.4, 2.5, 2.5, c.pele);
  if (c.tipo === 'menina') F('M-7 -23 C-9 -15 -11 -9 -12 -6 C-5 -3.6 5 -3.6 12 -6 C11 -9 9 -15 7 -23Z', c.roupa);
  else F('M-9 -23 C-10.4 -16 -10.6 -10 -10 -6 C-4 -4 4 -4 10 -6 C10.6 -10 10.4 -16 9 -23 C4 -25.4 -4 -25.4 -9 -23Z', c.roupa);
  D('M3 -24 C6 -24 8 -23.4 9 -23 C10.4 -16 10.6 -10 10 -6 C8 -5.2 6 -4.8 4 -4.6 C5.4 -12 5 -19 3 -24Z', c.roupa2);
  if (c.avental) D('M-6 -21 h12 l1.4 15 c-4 1.6 -10.8 1.6 -14.8 0Z', c.avental);
  linha(8, -20, c.tipo === 'guarda' ? 13 : 11, c.tipo === 'guarda' ? -18 : -12, c.roupa, 4.6); E(c.tipo === 'guarda' ? 14 : 11, c.tipo === 'guarda' ? -18 : -11.4, 2.6, 2.6, c.pele);
  if (c.tipo === 'menina') for (const p of [-1, 1]) E(p * 11.4, -31, 4, 6, c.cabelo, p * 0.3);
  E(0, -34, 10.8, 10.4, c.pele); D('M4 -43.6 C8.6 -42 10.8 -38 10.8 -34 C10.8 -29 7.6 -25 3 -24 C6.6 -29 7.4 -37 4 -43.6Z', c.pele2);
  olhos(0.6, -33, 4.4, 2.6, { ...o, humor: o.humor || 'calmo' }, c.pele); boca(0.8, -28.4, 5.6, { humor: o.humor || 'calmo' }, 0);
  if (c.tipo === 'guarda') { D('M-8 -31 C-8 -20 8 -20 9 -31 C6 -28.6 3 -30 0.8 -29.6 C-2 -30 -5 -28.6 -8 -31Z', c.cabelo); boca(0.8, -27, 4, { humor: 'calmo' }); F('M-12 -36 C-13 -47 -6 -49.6 0 -49.6 C6 -49.6 13 -47 12 -36 C8 -39.4 -8 -39.4 -12 -36Z', '#9fb0bf'); D('M3 -49.4 C9 -49 13 -46 12 -36 C10.6 -37.4 9 -38.2 7 -38.6 C8 -43 6 -47 3 -49.4Z', '#748797'); }
  else if (c.tipo === 'ferreira') { F('M-11.6 -33 C-13.4 -44 -6 -48 0 -48 C7 -48 13 -43.6 11.4 -34.6 C9 -39.6 4 -41 -1 -40.4 C-6 -40 -9.6 -38 -11.6 -33Z', c.cabelo); E(-6, -47.4, 5.4, 4.8, c.cabelo); D('M-11.4 -38 C-5 -42 5 -42 11.6 -38.6 L11.6 -36.4 C5 -40 -5 -40 -11.6 -35.6Z', '#e39a12'); }
  else F('M-11.4 -32 C-13 -43 -6 -46.6 0 -46.6 C6.6 -46.6 13 -43 11.4 -32 C9 -37 6 -40 0 -39 C-6 -40 -9 -37 -11.4 -32Z', c.cabelo);
  g.restore();
}

/* ---------- Fenda das Raízes ---------- */
function gosma(t, o) {
  const s = Math.sin(t * 4) * 0.08; grupo(0, 0, 0, 1 + s, 1 - s, () => {
    F('M-20 0 C-23 -13 -15 -31 0 -31 C15 -31 23 -13 20 0 C17 4 12 1.6 8 3.6 C4 5.4 0 2 -5 3.8 C-10 5.4 -17 4 -20 0Z', '#c3ea4d');
    D('M-20 0 C-21 -5 -20.4 -10 -18.6 -15 C-15 -5 6 -3 18.8 -12 C20.6 -8 21 -4 20 0 C17 4 12 1.6 8 3.6 C4 5.4 0 2 -5 3.8 C-10 5.4 -17 4 -20 0Z', '#93c22f');
    e(-8, -23, 5, 3, '#eeffa8', -0.5); e(11, -8, 2, 2, '#dff77f'); e(-12, -7, 1.5, 1.5, '#dff77f');
    olhos(0, -15, 6.4, 4.4, o, '#c3ea4d'); boca(0, -7.4, 9, o);
  }); suor(15, -26, t, o);
}
function cogumelo(t, o) {
  const s = Math.sin(t * 5), k = Math.sin(t * 2.5) * 0.05;
  for (const p of [-1, 1]) E(p * 7 + s * p * 1.6, -2.6 - Math.max(0, s * p) * 3, 6, 3.6, '#a98468');
  grupo(0, 0, k, 1, 1, () => {
    F('M-11 -20 C-13.6 -12 -14 -6 -11 -3.4 C-5 -0.6 5 -0.6 11 -3.4 C14 -6 13.6 -12 11 -20Z', '#f3e2c4'); D('M4 -20 L11 -20 C13.6 -12 14 -6 11 -3.4 C8 -2 5 -1.4 2 -1.3 C6 -6 7 -14 4 -20Z', '#d9bf98');
    F('M-27 -18 C-25 -30 -14 -33 -8 -44 C-4 -52 3 -57 11 -54 C7 -51 7 -46 11 -40 C16 -32 26 -30 27 -18 C20 -12 -20 -12 -27 -18Z', '#8a55b8');
    D('M11 -54 C7 -51 7 -46 11 -40 C16 -32 26 -30 27 -18 C22 -14.4 14 -13.6 6 -13.4 C15 -20 12 -32 6 -40 C3 -46 5 -52 11 -54Z', '#663c93'); D('M-27 -18 C-20 -12 20 -12 27 -18 C20 -22 -20 -22 -27 -18Z', '#472766');
    for (const [x, y, r] of [[-15, -27, 4.4], [-3, -36, 4], [13, -27, 4.6], [0, -25.4, 3]]) e(x, y, r, r * 0.86, '#d9f27a');
    olhos(0, -12, 5, 3.4, o, '#f3e2c4'); boca(0, -6.4, 7, o);
  }); suor(16, -22, t, o);
}
function javali(t, o) {
  const s = Math.sin(t * 7), ri = o.prep ? Math.sin(t * 40) * 1.2 : 0;
  T('M-23 -17 C-29 -19 -28 -26 -23 -25', '#5a2e2c', 2.6);
  for (const [x, f] of [[-13, 1], [-5, -1], [7, -1], [14, 1]]) { linha(x, -8, x + s * f * 4, -2.4, '#5f302d', 6); E(x + s * f * 4 + 0.6, -1.6, 3.6, 2.2, '#2c1a20'); }
  g.save(); g.translate(ri, Math.abs(s) * -1.2);
  F('M-25 -16 C-26 -30 -10 -34 4 -32 C16 -31 22 -24 21 -15 C19 -5 6 -4.6 -6 -5 C-18 -5.4 -24 -8 -25 -16Z', '#9a5240'); D('M-25 -16 C-20 -10 0 -9 20 -12 C17 -5 6 -4.6 -6 -5 C-18 -5.4 -24 -8 -25 -16Z', '#77392f');
  F('M-22 -27 L-21 -35 L-15 -31 L-12 -39 L-6 -33 L-2 -40 L4 -33 L9 -38 L12 -30 C2 -32 -12 -32 -22 -27Z', '#3c2028');
  F('M8 -30 L10 -39 L17 -31Z', '#77392f');
  E(17, -19, 12.4, 11.4, '#a95c46'); E(27, -14.6, 6.4, 6, '#d98c78'); e(26, -15, 1.4, 2, '#5a2430'); e(29.4, -15, 1.2, 1.9, '#5a2430');
  F('M19 -9 C22 -7 26 -9 27 -17 C23.6 -14 20 -14 18.6 -12Z', '#fff6e2');
  olhos(16.4, -23, 0, 3.4, o, '#a95c46', 1); g.restore(); suor(24, -30, t, o);
}
function tronco(t, o) {
  const s = Math.sin(t * 2), an = o.anda || 0, w = Math.sin(t * 6) * an;
  for (const [x, f] of [[-19, 1], [-7, -1], [7, 1], [19, -1]]) F(`M${x - 5} -9 C${x - 7} -3 ${x - 9 + w * f * 2} 0 ${x - 11 + w * f * 2} 2 C${x - 3} 3.6 ${x + 3} 3.6 ${x + 9 + w * f * 2} 2 C${x + 7} 0 ${x + 5} -3 ${x + 5} -9Z`, '#5a3a30');
  for (const p of [-1, 1]) {   // ramos
    grupo(p * 12, -38, p * (0.1 + s * 0.02), p, 1, () => {
      T('M0 0 C6 -8 10 -14 10 -24 M8 -12 C15 -14 18 -18 20 -24', '#6b473a', 5);
      E(9, -27, 8, 6.6, '#4fa35a'); E(21, -26, 6.6, 5.6, '#3d8a4e'); e(7, -29, 3.6, 2.4, '#8fd27a');
    });
    grupo(p * 19, -22, p * (0.5 + s * 0.06 + (o.humor === 'raiva' ? -0.6 : 0)), p, 1, () => { T('M0 0 C9 2 13 8 13 15', '#6b473a', 6.4); T('M13 14 L9.6 21 M13 14 L14 22 M13 14 L18.4 19', '#6b473a', 2.8); });
  }
  F('M-20 -3 C-24 -14 -21 -28 -19 -41 L-13 -37 L-9 -45 L-2 -39 L5 -46 L10 -38 L19 -42 C21 -28 24 -14 20 -3 C10 1.4 -10 1.4 -20 -3Z', '#7d5443');
  D('M7 -43 L10 -38 L19 -42 C21 -28 24 -14 20 -3 C15 -0.8 9 0.2 3 0.3 C13 -10 13 -30 7 -43Z', '#5d3b32');
  d('M-15 -34 C-17 -24 -17 -14 -15 -6 M-8 -9 C-9 -6 -8 -4 -7 -2 M15 -20 C16 -14 16 -10 14 -5', '#5d3b32', 1.5);
  F('M-20 -7 C-24 -12 -16 -13 -15 -9 C-13 -14 -6 -12 -8 -7 C-5 -10 -1 -6 -4 -2 C-10 1 -17 0 -20 -7Z', '#4fa35a');
  if (!passe) {
    g.fillStyle = '#23131c'; g.beginPath(); g.ellipse(-7.4, -28, 5.6, 6.4, 0.2, 0, TAU); g.ellipse(8.4, -28, 5.6, 6.4, -0.2, 0, TAU); g.fill();
    if (o.humor === 'dorme') { linha(-11, -27, -4, -27, '#8a5d49', 1.6); linha(5, -27, 12, -27, '#8a5d49', 1.6); }
    else { const vx = (o.ox || 0) * (o.vira || 1) * 1.6, m = o.humor === 'medo'; for (const x of [-7.4, 8.4]) { e(x + vx, -28, m ? 2.4 : 3.6, m ? 2.6 : 4, '#ffd23c'); e(x + vx, -28, 1.3, 1.7, '#fff'); } if (o.humor === 'raiva') { linha(-14, -36, -3, -31, '#3c231f', 3); linha(15, -36, 4, -31, '#3c231f', 3); } }
    const ab = o.humor === 'raiva' ? 1.4 : 0.8; g.fillStyle = '#23131c'; g.beginPath(); g.moveTo(-11, -17); g.lineTo(-6, -14 - ab); g.lineTo(-2, -17.4); g.lineTo(2, -14 - ab); g.lineTo(6, -17.4); g.lineTo(12, -16); g.quadraticCurveTo(10, -13 + 7 * ab, 0, -13 + 6 * ab); g.quadraticCurveTo(-9, -13 + 7 * ab, -11, -17); g.fill();
  }
}

/* ---------- Fenda do Gelo ---------- */
function cristal(t, o) {
  const s = Math.sin(t * 6), b = Math.abs(s) * 2.4;
  for (const p of [-1, 1]) linha(p * 6, -6, p * 7 + s * p * 2, -1.6 - Math.max(0, s * p) * 2, '#1f5f96', 4.4);
  g.save(); g.translate(0, -b);
  F('M-16 -9 L-20 -22 L-12 -28 L-9 -13Z', '#5fb4e6'); F('M15 -8 L21 -19 L14 -30 L8 -14Z', '#3f8fcb');
  F('M-13 -6 L-15 -20 L-4 -40 L4 -40 L14 -21 L12 -6 L0 -2Z', '#4ba3de'); D('M4 -40 L14 -21 L12 -6 L0 -2 L3 -20Z', '#2f78b4'); D('M-15 -20 L-4 -40 L4 -40 L-3 -24Z', '#a8e2fb'); D('M-9 -23 L-3 -34 L-1 -34 L-6 -23Z', '#e9fbff');
  olhos(0, -17, 5.6, 3.8, o, '#4ba3de'); boca(0, -9.6, 7.6, o); g.restore(); suor(14, -30, t, o);
}
function morcego(t, o) {
  const s = Math.sin(t * 11), y = Math.sin(t * 3) * 3 - 14;
  g.save(); g.translate(0, y);
  for (const p of [-1, 1]) grupo(p * 8, -14, 0, p, 1 - (s + 1) * 0.42, () => { F('M0 2 C6 -14 18 -20 30 -16 C27 -11 28 -6 30 0 C25 -3 21 -1 19 5 C15 1 11 2 9 7 C6 3 3 3 0 5Z', '#46407e'); D('M0 2 C6 -14 18 -20 30 -16 C20 -14 9 -8 4 3Z', '#6a62ad'); });
  F('M-9 -24 L-11 -36 L-2 -28Z', '#46407e'); F('M9 -24 L11 -36 L2 -28Z', '#46407e');
  E(0, -14, 13, 14, '#5a529c'); D('M4 -27 C10 -25 13 -20 13 -14 C13 -6 8 -1 2 -0.2 C8 -8 9 -19 4 -27Z', '#403a76'); e(0, -5.6, 7, 5.4, '#8d86cc');
  olhos(0, -17, 5.2, 4, o, '#5a529c'); boca(0, -9, 8, o); g.restore(); suor(15, -36, t, o);
}
function yeti(t, o) {
  const s = Math.sin(t * 4), a = o.prep ? -2.1 : 0;
  for (const p of [-1, 1]) E(p * 9 + s * p * 1.5, -3 - Math.max(0, s * p) * 3, 7.6, 4.4, '#b9cfdf');
  grupo(-18, -28, 0.25 + s * 0.16, 1, 1, () => { F('M-5 -3 C-9 6 -8 16 -5 20 C-1 22 4 20 5 16 C6 8 5 0 3 -4Z', '#dbe8f1'); E(-1, 20, 5, 4, '#3a6ea5'); });
  F('M-19 -8 C-23 -20 -22 -34 -16 -42 C-10 -50 10 -50 16 -42 C22 -34 23 -20 19 -8 L15 -11 L12 -5 L7 -9 L3 -3.6 L-2 -8.4 L-7 -3.6 L-11 -8.6 L-15 -4.6Z', '#f4f9fc');
  D('M8 -47.4 C12 -46 14.6 -44 16 -42 C22 -34 23 -20 19 -8 L15 -11 L12 -5 L7 -9 C13 -20 14 -36 8 -47.4Z', '#b9cfdf');
  F('M-15 -43 C-22 -44 -24 -52 -19 -56 C-19 -51 -15 -49 -10 -48Z', '#ffe7bd'); F('M15 -43 C22 -44 24 -52 19 -56 C19 -51 15 -49 10 -48Z', '#ffe7bd');
  D('M-11 -38 C-12 -26 -7 -22 0 -22 C7 -22 12 -26 11 -38 C7 -42 -7 -42 -11 -38Z', '#3a6ea5'); D('M-4 -14 l2.6 3 l2 -3.6 l2.4 3.4 l2 -3', '#b9cfdf');
  olhos(0, -34.6, 5, 3.6, o, '#3a6ea5'); boca(0, -27.6, 9, { humor: o.humor === 'calmo' ? 'calmo' : o.humor });
  grupo(18, -28, -0.25 - s * 0.16 + a, 1, 1, () => { F('M5 -3 C9 6 8 16 5 20 C1 22 -4 20 -5 16 C-6 8 -5 0 -3 -4Z', '#dbe8f1'); if (o.prep) E(1, 25, 7, 7, '#ffffff'); E(1, 20, 5, 4, '#3a6ea5'); });
  suor(18, -44, t, o);
}
function mamute(t, o) {
  const s = Math.sin(t * 2), an = o.anda || 0, w = Math.sin(t * 6) * an, ri = o.prep ? Math.sin(t * 40) : 0;
  for (const [x, f] of [[-19, 1], [19, -1], [-10, -1], [10, 1]]) { F(`M${x - 6} -14 L${x - 6.6} ${-1 - Math.max(0, w * f) * 3} L${x + 6.6} ${-1 - Math.max(0, w * f) * 3} L${x + 6} -14Z`, '#5f3432'); D(`M${x - 5} ${-3 - Math.max(0, w * f) * 3} h3 v2.4 h-3Z M${x - 0.6} ${-3 - Math.max(0, w * f) * 3} h3 v2.4 h-3Z`, '#f0dcc2'); }
  g.save(); g.translate(ri, s * 0.5);
  F('M-29 -12 C-33 -34 -20 -48 0 -48 C20 -48 33 -34 29 -12 L24 -8 L20 -13 L15 -6 L10 -12 L5 -5 L0 -11 L-5 -5 L-10 -12 L-15 -6 L-20 -13 L-24 -8Z', '#8d4f42');
  D('M12 -46.6 C26 -43 32.4 -31 29 -12 L24 -8 L20 -13 L15 -6 L10 -12 C20 -22 21 -36 12 -46.6Z', '#6c3734');
  for (const p of [-1, 1]) grupo(p * 17, -34, p * (0.1 + s * 0.05), p, 1, () => { F('M-2 -6 C8 -11 16 -4 14 6 C12 14 4 16 -1 10Z', '#6c3734'); D('M1 -3 C7 -6 11 -2 10 5 C8 10 4 11 1 8Z', '#b57a68'); });
  F('M-17 -26 C-19 -42 -11 -54 0 -54 C11 -54 19 -42 17 -26 C15 -17 -15 -17 -17 -26Z', '#a4604e'); D('M6 -52.6 C14 -49 18.4 -38 17 -26 C15.6 -21 10 -19.4 4 -19.2 C12 -28 13 -43 6 -52.6Z', '#84473d');
  D('M-12 -44 C-10 -52 -4 -54.6 0 -54 C5 -54.6 10 -52 12 -44 L8 -47 L5 -41 L1 -46 L-3 -40.6 L-6 -46 L-9 -42Z', '#5f2e2f');
  T(`M0 -27 C${s * 2} -18 ${s * 4} -12 ${s * 6 + 3} -5 C${s * 6 + 5} -2 ${s * 6 + 9} -3 ${s * 6 + 9} -6`, '#a4604e', 8.4); d(`M${s - 3} -20 h7 M${s * 2.6 - 2.4} -14.6 h7 M${s * 4.6 - 1} -9.6 h6.6`, '#84473d', 1.2);
  F('M-12 -24 C-22 -20 -27 -10 -20 -2 C-21 -11 -15 -15 -7 -17Z', '#fff4dd'); F('M12 -24 C22 -20 27 -10 20 -2 C21 -11 15 -15 7 -17Z', '#fff4dd');
  olhos(0, -34, 9.4, 3.6, o, '#a4604e');
  F('M-12 -50 L-14 -62 L-7 -56 L-3.6 -67 L0 -57.6 L3.6 -67 L7 -56 L14 -62 L12 -50 C5 -53 -5 -53 -12 -50Z', '#8fdcf7'); D('M0 -57.6 L3.6 -67 L7 -56 L14 -62 L12 -50 C8 -51.6 4 -52.2 0 -52.3Z', '#4ba3de');
  g.restore();
}

/* ---------- Fenda do Fogo ---------- */
function chama(x, y, w, h, t, cor) {
  const a = Math.sin(t * 9) * w * 0.14, b = Math.sin(t * 7 + 1) * w * 0.12;
  g.beginPath(); g.moveTo(x - w, y - h * 0.24); g.bezierCurveTo(x - w * 1.05, y - h * 0.5, x - w * 0.5 + a, y - h * 0.56, x - w * 0.44 + a, y - h * 0.84);
  g.bezierCurveTo(x - w * 0.16, y - h * 0.76, x - w * 0.1 + b, y - h * 0.84, x + w * 0.06 + b * 1.6, y - h * 1.04); g.bezierCurveTo(x + w * 0.3 + b, y - h * 0.8, x + w * 0.36, y - h * 0.72, x + w * 0.62 - a, y - h * 0.78);
  g.bezierCurveTo(x + w * 0.6, y - h * 0.54, x + w * 1.05, y - h * 0.5, x + w, y - h * 0.24); g.bezierCurveTo(x + w * 0.9, y + h * 0.06, x - w * 0.9, y + h * 0.06, x - w, y - h * 0.24); pinta(cor);
}
function brasa(t, o) {
  const y = Math.sin(t * 5) * 1.6 - 3; g.save(); g.translate(0, y);
  chama(0, 0, 18, 40, t, '#ff6a1f'); if (!passe) { chama(0, 0, 13.4, 29, t + 0.4, '#ffac2b'); chama(0, 0, 8.8, 18, t + 0.9, '#fff0a3'); }
  olhos(0, -13, 5.8, 4, o, '#ffac2b'); boca(0, -5.6, 8, o); g.restore(); suor(16, -26, t, o);
}
function raposa(t, o) {
  const s = Math.sin(t * 8), c = '#ff9a2e', c2 = '#d9661a';
  T(`M-14 -11 C-24 -9 -30 ${-15 + s * 2} -33 ${-24 + s * 2}`, c2, 7); g.save(); g.translate(-33, -24 + s * 2); chama(0, 3, 6.6, 17, t, '#ff5a2a'); if (!passe) chama(0, 2, 3.8, 10, t, '#ffe27a'); g.restore();
  for (const [x, f] of [[-12, 1], [-3, -1], [7, 1], [14, -1]]) { linha(x, -9, x + s * f * 5, -2.4, c2, 5); E(x + s * f * 5 + 1.6, -1.8, 3.8, 2, '#5a2330'); }
  F('M-19 -11 C-20 -21 -8 -24 4 -23 C14 -22 19 -17 18 -11 C15 -5 -14 -4 -19 -11Z', c); D('M-19 -11 C-8 -9 8 -9 18 -12 C16 -5 -14 -4 -19 -11Z', '#ffe0a0');
  F('M0 -22 C2 -27 6 -29 10 -29 L9 -16 C6 -13 1 -15 0 -22Z', '#ffe0a0');
  F('M8 -20 C8 -32 20 -34 27 -28 C33 -24 34 -17 29 -14 C22 -11 10 -11 8 -20Z', c); D('M9 -17 C15 -14 26 -15 31.4 -21 C32.4 -18 31.6 -15.6 29 -14 C22 -11 12 -11.4 9 -17Z', '#ffe0a0'); F('M11 -29 L8 -41 L19 -32Z', c2); D('M12.6 -31 L11 -37 L16.4 -32.4Z', '#5a2330');
  e(30, -23, 1, 1.2, '#5a2330'); olhos(20, -24.6, 0, 3.8, o, c, 1);
  if (o.humor === 'raiva') { D('M20 -15.6 l2 4 l2 -4.4 l2 4 l2 -5', '#fff'); T('M30 -16 C34 -15 36 -18 39 -16', '#d1323f', 1.6); }
  suor(26, -36, t, o);
}
function diabrete(t, o) {
  const s = Math.sin(t * 6), y = -Math.abs(Math.sin(t * 3)) * 3;
  T(`M-6 -8 C-18 -6 -22 ${-14 + s * 2} -20 ${-22 + s * 2}`, '#a01838', 3); grupo(-20, -23 + s * 2, 0.2, 1, 1, () => F('M0 -7 L5 2 L0 0 L-5 2Z', '#a01838'));
  for (const p of [-1, 1]) grupo(p * 8, -20 + y, 0, p, 1, () => grupo(0, 0, -0.1 + s * 0.16, 1, 1, () => { F('M0 0 C5 -13 13 -17 22 -17 C19 -12 20 -8 22 -3 C17 -5 14 -3 12 2 C9 -1 5 0 1 4Z', '#4a1430'); }));
  for (const p of [-1, 1]) { linha(p * 4, -9 + y, p * 6 + s * p * 2, -2.6, '#a01838', 4.4); E(p * 6 + s * p * 2 + 1, -1.8, 3.8, 2.2, '#4a1430'); }
  g.save(); g.translate(0, y); E(0, -13, 9, 9, '#cf2747'); e(0, -11, 5.4, 6, '#f0707a');
  F('M-10 -36 C-18 -40 -19 -48 -14 -53 C-13 -47 -9 -44 -4 -42Z', '#ffe7bd'); F('M10 -36 C18 -40 19 -48 14 -53 C13 -47 9 -44 4 -42Z', '#ffe7bd');
  for (const p of [-1, 1]) F(`M${p * 13} -33 L${p * 23} -37 L${p * 14} -26Z`, '#a01838');
  E(0, -31, 15, 12.6, '#e23a55'); D('M5 -43 C12 -41 15 -36 15 -31 C15 -24 9 -19.4 2 -18.6 C10 -25 11 -36 5 -43Z', '#b51f42');
  olhos(0, -32, 6, 4.4, o, '#e23a55'); boca(0, -24.6, 10, o); g.restore(); suor(18, -42, t, o);
}
function golem(t, o) {
  const s = Math.sin(t * 2), an = o.anda || 0, w = Math.sin(t * 6) * an, br = 0.75 + Math.sin(t * 5) * 0.25, la = `rgba(255,${Math.round(120 + br * 60)},40,1)`;
  for (const p of [-1, 1]) F(`M${p * 11 - 8} -15 L${p * 11 - 9} ${-Math.max(0, w * p) * 3} L${p * 11 + 9} ${-Math.max(0, w * p) * 3} L${p * 11 + 7} -16Z`, '#6d5b66');
  const sobe = o.humor === 'raiva' ? -5 : 0;
  for (const p of [-1, 1]) grupo(p * 27, -32 + s * p + sobe, p * s * 0.05, p, 1, () => { F('M-8 -9 L3 -13 L9 -5 L8 5 L-5 7Z', '#7d6a76'); F('M-9 8 L6 6 L13 14 L11 26 L-1 30 L-11 23Z', '#8c7884'); D('M6 6 L13 14 L11 26 L-1 30 L4 18Z', '#6d5b66'); d('M-5 14 L0 19 L-3 25', la, 2); });
  g.save(); g.translate(0, s * 0.8);
  F('M-24 -20 L-27 -38 L-14 -49 L14 -49 L27 -38 L24 -20 L12 -9 L-12 -9Z', '#8c7884'); D('M14 -49 L27 -38 L24 -20 L12 -9 L4 -9 L15 -26Z', '#6d5b66'); D('M-27 -38 L-14 -49 L2 -49 L-8 -38Z', '#ab97a2');
  d('M-16 -40 L-9 -32 L-13 -24 L-5 -15 M-9 -32 L2 -34 L8 -27 L6 -18 M8 -27 L18 -31', la, 3); d('M-9 -32 L2 -34 L8 -27', '#fff0a3', 1.2);
  F('M-11 -47 L-12 -58 L-5 -64 L6 -64 L12 -57 L11 -47 L0 -43Z', '#9c8894'); D('M6 -64 L12 -57 L11 -47 L0 -43 L5 -54Z', '#7d6a76');
  if (!passe) {
    if (o.humor === 'dorme') { linha(-7, -54, -2, -54, la, 1.4); linha(3, -54, 8, -54, la, 1.4); }
    else { e(-4.4, -54, 3, o.humor === 'medo' ? 3.4 : 2.4, '#ffe27a'); e(5.4, -54, 3, o.humor === 'medo' ? 3.4 : 2.4, '#ffe27a'); if (o.humor === 'raiva') { linha(-9, -59, -1, -55.6, '#4a3642', 2.4); linha(10, -59, 2, -55.6, '#4a3642', 2.4); } }
    d('M-5 -48.4 l3 -1.6 l3 1.6 l3 -1.6 l3 1.6', la, 1.6);
  }
  g.restore();
}

/* ---------- Fenda Final ---------- */
function olho(t, o) {
  const y = Math.sin(t * 3) * 3 - 10, s = Math.sin(t * 5); g.save(); g.translate(0, y);
  T(`M-4 -4 C-10 4 ${-4 + s * 3} 8 ${-8 + s * 3} 14 M4 -4 C10 4 ${5 - s * 3} 7 ${9 - s * 3} 13 M0 -3 C2 5 ${s * 3} 9 ${1 + s * 4} 16`, '#ff6b9c', 3.4);
  E(0, -17, 17, 16.6, '#fff3f0'); D('M5 -33 C13 -31 17 -24 17 -17 C17 -8 10 -1 1 -0.5 C11 -8 13 -23 5 -33Z', '#f2c4cc'); d('M-15 -21 L-10 -19 M-14 -11 L-9.6 -13 M10 -30 L7 -26', '#e8517f', 1.3);
  if (!passe) {
    const vx = (o.ox || 0) * (o.vira || 1) * 5, vy = (o.oy || 0) * 4.4; e(vx, -17 + vy, 8.6, 8.8, '#12b5a6'); e(vx, -17 + vy, 4.4, o.humor === 'medo' ? 2.4 : 5.4, TINTA); e(vx - 2.6, -20 + vy, 2, 2, '#fff');
    if (o.humor === 'raiva' || o.humor === 'cansado') { g.fillStyle = '#d8487a'; g.beginPath(); g.ellipse(0, -17, 17, 16.6, 0, Math.PI * 1.08, Math.PI * 1.92); g.closePath(); g.fill(); linha(-16, -21.4, 16, -21.4, TINTA, 2); }
  }
  g.restore(); suor(18, -36, t, o);
}
function espectro(t, o) {
  const y = Math.sin(t * 2.4) * 3 - 5, s = Math.sin(t * 4) * 2; g.save(); g.translate(0, y);
  F(`M-17 2 C-20 -16 -19 -46 0 -48 C19 -46 20 -16 17 2 L${11 + s} -5 L6 4 L${s} -4 L-6 4 L${-11 + s} -5Z`, '#d3f3ea'); D(`M6 -47 C18 -43 20 -16 17 2 L${11 + s} -5 L6 4 L${3 + s} -1 C12 -14 14 -34 6 -47Z`, '#9fd4cb');
  D('M-11 -26 C-12 -40 -6 -43 0 -43 C6 -43 12 -40 11 -26 C9 -19 -9 -19 -11 -26Z', '#14323a'); if (!passe) { const m = o.humor === 'medo'; for (const x of [-4.6, 4.6]) { e(x + (o.ox || 0) * (o.vira || 1) * 1.4, -31, m ? 3.4 : 2.8, m ? 3.8 : 3.2, '#7dffe0'); } boca(0, -24.4, 7, { humor: o.humor === 'raiva' ? 'raiva' : 'dorme' }); }
  for (const p of [-1, 1]) linha(p * 15, -20, p * (20 + s), -12 + s * p, '#d3f3ea', 5); g.restore();
}
function cavaleiro(t, o) {
  const s = Math.sin(t * 5), k = o.anda ? 1 : 0.4, a = o.prep ? -1.1 : 0;
  F(`M-11 -30 C-19 -18 -20 -8 ${-18 + s * 2} 0 L-11 -4 L-6 1 L6 1 L10 -30Z`, '#7a1f4a');
  for (const p of [-1, 1]) { linha(p * 5, -12, p * 6 + s * p * 3 * k, -4, '#5d6f82', 6.4); E(p * 6 + s * p * 3 * k + 1.4, -2.4, 5.6, 3.2, '#3c4a5a'); }
  linha(-11, -26, -14, -15, '#5d6f82', 6);
  F('M-12 -31 C-14 -22 -12 -14 -10 -10 C-4 -7 4 -7 10 -10 C12 -14 14 -22 12 -31Z', '#8497ab'); D('M4 -31 L12 -31 C14 -22 12 -14 10 -10 C7 -8.6 4 -8 1 -7.8 C6 -14 7 -24 4 -31Z', '#5d6f82'); d('M0 -29 V-10', '#5d6f82', 1.4);
  for (const p of [-1, 1]) E(p * 12, -30, 6, 5, '#a9bacb');
  F('M-10 -34 C-12 -48 -6 -52 0 -52 C6 -52 12 -48 10 -34 C6 -31 -6 -31 -10 -34Z', '#a9bacb'); D('M4 -51.4 C10 -49 11.6 -45 10 -34 C7.6 -32.2 4 -31.7 1 -31.7 C6 -37 7 -46 4 -51.4Z', '#7689a0');
  D('M-8.6 -43 L8.6 -43 L7 -38.6 L1.6 -38.6 L1.6 -33 L-1.6 -33 L-1.6 -38.6 L-7 -38.6Z', '#23101c'); if (!passe) { const m = o.humor === 'medo' ? 1.2 : 1.9; for (const x of [-4.4, 4.4]) e(x + (o.ox || 0) * (o.vira || 1), -40.8, 2.3, m, '#ff4f93'); }
  F('M0 -51 C2 -60 -8 -66 -15 -60 C-9 -59 -7 -55 -3 -51Z', '#ff4f93');
  grupo(14, -20, 0.5 + a + s * 0.05, 1, 1, () => { F('M-2.6 -5 L-3.4 -32 L0 -38 L3.4 -32 L2.6 -5Z', '#dfe8f0'); D('M0 -38 L3.4 -32 L2.6 -5 L0 -5Z', '#a4b3c4'); F('M-7 -5.4 h14 v3 h-14Z', '#3c4a5a'); linha(0, -2, 0, 4, '#7a1f4a', 3); });
  linha(11, -26, 14, -19, '#8497ab', 6); E(14, -18.6, 3.4, 3.4, '#a9bacb'); suor(15, -44, t, o);
}
function devorador(t, o) {
  const s = Math.sin(t * 2), ab = o.humor === 'raiva' ? 1.12 : o.humor === 'dorme' ? 0.72 : 1;
  for (let i = 0; i < 8; i++) { const a = -0.25 + i * (Math.PI + 0.5) / 7, w = Math.sin(t * 3 + i * 1.7) * 5; const x = Math.cos(a), y = Math.sin(a); T(`M${(x * 20).toFixed(1)} ${(-28 + y * 16).toFixed(1)} Q${(x * 34 + w).toFixed(1)} ${(-20 + y * 16).toFixed(1)} ${(x * 40 - w).toFixed(1)} ${(-10 + y * 14 + w * 0.5).toFixed(1)}`, '#2c0a23', 6.6); }
  g.save(); g.translate(0, s * 1.4 - 30); g.scale(1 + s * 0.015, 1 - s * 0.015);
  F('M-30 4 C-35 -14 -26 -32 -10 -35 L-6 -43 L-1 -36 L5 -45 L9 -35 C25 -31 35 -15 30 4 C26 20 14 28 0 28 C-14 28 -26 20 -30 4Z', '#3a0f2e'); D('M9 -35 C25 -31 35 -15 30 4 C26 20 14 28 0 28 C16 20 24 -12 9 -35Z', '#260820'); e(-14, -25, 7, 4, '#7d2a5e', -0.5);
  if (!passe) {
    const R = 16 * ab; e(0, 5, R + 3, R + 2, '#21071a'); e(0, 5, R * 0.78, R * 0.74, '#ff2e7e'); e(0, 5, R * 0.5, R * 0.46, '#ff9cc2'); e(0, 5, R * 0.24, R * 0.22, '#fff');
    g.fillStyle = '#fff6ea'; const n = 14; for (let i = 0; i < n; i++) { const a = i / n * TAU + t * 0.25; g.beginPath(); g.moveTo(Math.cos(a - 0.19) * (R + 2.4), 5 + Math.sin(a - 0.19) * (R + 1.6)); g.lineTo(Math.cos(a + 0.19) * (R + 2.4), 5 + Math.sin(a + 0.19) * (R + 1.6)); g.lineTo(Math.cos(a) * R * 0.58, 5 + Math.sin(a) * R * 0.56); g.fill(); }
    const vx = (o.ox || 0) * (o.vira || 1), vy = o.oy || 0; for (const [x, y, r] of [[-17, -14, 5], [0, -22, 6.4], [17, -14, 5], [-26, 1, 3.4], [26, 1, 3.4], [-9, -29, 2.8], [10, -29, 2.8]]) { if (o.humor === 'dorme') { linha(x - r * 0.8, y, x + r * 0.8, y, '#ff7fb0', 1.6); continue; } e(x, y, r, r, '#fff6ea'); e(x + vx * r * 0.36, y + vy * r * 0.36, r * 0.56, r * 0.6, '#ff2e7e'); e(x + vx * r * 0.36, y + vy * r * 0.36, r * 0.26, r * 0.4, TINTA); }
  }
  g.restore();
}
/* ---------- O bando do Corvo: capuz escuro, bico de osso e lenço vermelho ---------- */
/* braco(): o mesmo gesto para todos os que usam armas: levanta, bate, descansa */
const braco = (o, t, r0) => (o.fase === 'prep' ? lerp(r0, r0 - 2.6, Math.min(1, o.f * 1.5)) : o.fase === 'ativo' ? lerp(r0 - 2.6, r0 + 1.5, o.f) : o.fase === 'rec' ? lerp(r0 + 1.5, r0, o.f) : r0 + Math.sin(t * 3) * 0.06);
function pernas(t, o, cor, bota, sep, alto) { const k = o.anda || 0, s = Math.sin(t * 9) * k; for (const p of [-1, 1]) { linha(p * sep, -alto, p * sep + s * p * 5, -4 - Math.max(0, s * p) * 3, cor, 5.4); E(p * sep + s * p * 5 + 1.3, -2.4 - Math.max(0, s * p) * 3, 4.6, 3, bota); } }
function olhoMau(x, y, r, o, cor) {
  if (passe) return; const h = o.humor; e(x, y, r + 1.4, r + 1.4, '#1c1320');
  if (h === 'tonto') { linha(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, '#fff', 1.4); linha(x + r * 0.7, y - r * 0.7, x - r * 0.7, y + r * 0.7, '#fff', 1.4); return; }
  e(x, y, r, h === 'medo' ? r * 1.1 : r * 0.86, cor); e(x + (o.ox || 0) * (o.vira || 1) * r * 0.3, y + (o.oy || 0) * r * 0.3, r * 0.4, r * 0.5, '#fff8d8');
}
function bandido(t, o) {
  const s = Math.sin(t * 9) * (o.anda || 0), tipo = o.esp, cor = { faca: '#3b3550', arco: '#2f4a52', bomba: '#55382f', escudo: '#41324a' }[tipo], cor2 = { faca: '#2a2640', arco: '#20363d', bomba: '#3e2721', escudo: '#2e2236' }[tipo];
  pernas(t, o, '#2b2430', '#1c1320', 4, 11);
  F(`M-9 -26 C-14 -18 ${-15 - s} -10 ${-14 - s} -4 L-8 -8 L-4 -3 L1 -8 L6 -4 L9 -9 C11 -16 10 -22 8 -26Z`, cor); D('M3 -26 L8 -26 C10 -22 11 -16 9 -9 L6 -4 L3 -7 C6 -14 6 -20 3 -26Z', cor2);
  if (tipo === 'arco') { D('M-9 -25 L-13 -39 L-8 -37Z', '#c98a3a'); d('M-13 -40 L-10 -31 M-10 -41 L-8 -31', '#f0e2c8', 1.6); }
  if (tipo === 'escudo') linha(7, -21, 11, -14, cor2, 5);
  F('M-9 -27 C-5 -22 6 -22 10 -27 C11 -23.6 8 -20.6 0 -20.6 C-8 -20.6 -10.6 -23.6 -9 -27Z', '#d0304a'); T(`M-8 -24 C-13 -23 ${-16 - s} -20 ${-19 - s * 1.5} -21`, '#d0304a', 4);
  F('M-12.6 -34 C-14 -46 -6 -52 2 -51 C11 -50 14 -42 12 -33 C9 -26 -9 -25 -12.6 -34Z', cor); D('M4 -50.8 C12 -49 14 -42 12 -33 C11 -30 8 -28.4 5 -27.8 C9 -34 9 -44 4 -50.8Z', cor2); D('M-9 -44 C-6 -48 -2 -49.6 1 -49.4 C-3 -47 -6 -45 -8 -41Z', mistura(cor, '#ffffff', 0.25));
  F('M-3 -39 C2 -44 9 -43 12 -39 C16 -37 20 -34 24 -29 C17 -30 12 -29.6 8 -29.6 C2 -29 -3 -33 -3 -39Z', '#efe6d4'); D('M12 -35 C16 -33.6 20 -31.4 24 -29 C17 -30 12 -29.6 8 -29.6 C10 -31 11 -33 12 -35Z', '#c9b99c');
  olhoMau(5.4, -37, 3.4, o, '#ff4a4a');
  if (tipo === 'faca') grupo(8, -19, braco(o, t, 0.5), 1, 1, () => { linha(0, 0, 8, 3, cor, 5); grupo(9, 3, 1.1, 1, 1, () => { F('M-1.7 -2 L-2 -15 L1.6 -19 L1.9 -2Z', '#dfe8f0'); F('M-4 -2.6 h8 v2.6 h-8Z', '#c98a3a'); linha(0, 1, 0, 4, '#5a3426', 2.6); }); E(8.6, 3.4, 2.7, 2.7, '#5a4a52'); });
  else if (tipo === 'arco') { const p = o.fase === 'prep' ? Math.min(1, o.f * 1.4) : 0; grupo(6, -18, 0, 1, 1, () => { T('M9 -15 C18 -8 18 8 9 15', '#a4663a', 3); d(`M9 -15 L${9 - p * 11} 0 L9 15`, '#f0e2c8', 1.1); if (p) { linha(-2, 0, 17, 0, '#f0e2c8', 1.6); D('M17 -3 L23 0 L17 3Z', '#dfe8f0'); } linha(0, 0, 12, 0, cor, 4.4); E(13, 0, 2.7, 2.7, '#5a4a52'); }); }
  else if (tipo === 'bomba') grupo(8, -19, braco(o, t, -0.4) * 0.6, 1, 1, () => { linha(0, 0, 8, -3, cor, 5); E(11, -9, 7, 7, '#2b2430'); e(9, -11.4, 2.2, 1.8, '#7d7488'); T('M13 -15 C15 -19 18 -18 19 -21', '#c9b99c', 1.8); if (!passe) { const q = 1 + Math.sin(t * 30) * 0.3; e(19.6, -22, 3 * q, 3 * q, '#ffb52e'); e(19.6, -22, 1.4, 1.4, '#fff'); } E(8.6, -3.4, 2.7, 2.7, '#5a4a52'); });
  else { grupo(11, -16, braco(o, t, 0.5), 1, 1, () => { linha(0, 0, 7, 1, cor, 5); grupo(8, 1, 1, 1, 1, () => { F('M-2 -2 L-2.4 -19 L0 -23 L2.4 -19 L2 -2Z', '#dfe8f0'); F('M-5 -2.6 h10 v2.8 h-10Z', '#5a4a52'); }); }); const b = o.fase ? -5 : 2; F(`M${b} -26 C${b + 7} -28 ${b + 13} -26 ${b + 15} -24 C${b + 15} -14 ${b + 12} -7 ${b + 7} -3 C${b + 1} -7 ${b - 1} -15 ${b} -26Z`, '#8c3044'); D(`M${b + 7.4} -26.6 C${b + 11} -26.6 ${b + 14} -25 ${b + 15} -24 C${b + 15} -14 ${b + 12} -7 ${b + 7} -3Z`, '#6b2236'); D(`M${b + 3} -19 C${b + 6} -22 ${b + 10} -20 ${b + 12} -17 L${b + 8} -17.6 C${b + 8} -14 ${b + 6} -12 ${b + 3} -12.6Z`, '#efe6d4'); }
  suor(15, -46, t, o);
}
function machadao(t, o) {
  const s = Math.sin(t * 8) * (o.anda || 0), roda = o.nome === 'gira' && o.fase === 'ativo'; if (roda) g.scale(Math.cos(t * 26) > 0 ? 1 : -1, 1);
  for (const p of [-1, 1]) { linha(p * 7, -14, p * 8 + s * p * 4, -5, '#4a3038', 9); E(p * 8 + s * p * 4 + 1.6, -3, 7, 4, '#1c1320'); }
  linha(-16, -38, -22, -22, '#c08a68', 9); E(-22, -20, 5, 5, '#a87352');
  F('M-19 -44 C-23 -30 -21 -16 -17 -10 C-7 -5 7 -5 17 -10 C21 -16 23 -30 19 -44 C10 -50 -10 -50 -19 -44Z', '#5b3340'); D('M7 -47.6 C12 -47.4 16 -46 19 -44 C23 -30 21 -16 17 -10 C12 -7.6 7 -6.4 3 -6.2 C13 -18 14 -36 7 -47.6Z', '#41232f');
  D('M-19 -20 C-8 -15.6 8 -15.6 19.6 -20 L19 -14 C8 -10 -8 -10 -18.6 -14Z', '#2b1a22'); F('M-5 -20 h10 v8 h-10Z', '#ffc22e'); d('M-15 -40 L12 -22', '#8a5a3a', 4);
  F('M-20 -46 C-10 -40 10 -40 20 -46 C21 -40 14 -35 0 -35 C-14 -35 -21 -40 -20 -46Z', '#d0304a');
  F('M-14 -54 C-16 -68 -7 -74 1 -73 C11 -72 16 -64 14 -53 C10 -45 -10 -44 -14 -54Z', '#3b3550'); D('M4 -72.8 C13 -70 16 -63 14 -53 C12.6 -50 9 -47.8 6 -47 C11 -54 10 -66 4 -72.8Z', '#2a2640');
  F('M-5 -60 C1 -66 9 -65 13 -60 C18 -57 23 -53 28 -46 C20 -48 14 -47.6 9 -48 C2 -47.6 -5 -52 -5 -60Z', '#efe6d4'); D('M14 -55 C19 -52 24 -49 28 -46 C20 -48 14 -47.6 9 -48 C12 -50 13.4 -52.4 14 -55Z', '#c9b99c'); olhoMau(5.6, -57, 4.2, o, '#ff4a4a');
  for (const p of [-1, 1]) F(`M${p * 9} -69 L${p * 17} -79 L${p * 14} -64Z`, '#efe6d4');
  grupo(16, -38, roda ? 1.4 : braco(o, t, 0.3), 1, 1, () => { linha(0, 0, 13, 7, '#c08a68', 9); grupo(15, 8, 0.9, 1, 1, () => { linha(0, 9, 0, -36, '#7d5643', 4.6); F('M2 -36 C12 -44 22 -40 24 -30 C22 -20 12 -16 2 -22Z', '#c3ced9'); D('M16 -40.4 C21 -38 23.6 -34.6 24 -30 C22.4 -22 16 -18 9 -18.6 C17 -22 19 -32 16 -40.4Z', '#8fa0b0'); F('M-2 -34 C-9 -39 -15 -36 -16 -29 C-15 -23 -9 -20 -2 -24Z', '#c3ced9'); }); E(15, 8, 5, 5, '#a87352'); });
}
function flecha(t, o) {
  const s = Math.sin(t * 9) * (o.anda || 0), p = o.fase === 'prep' ? Math.min(1, o.f * 1.4) : 0; pernas(t, o, '#22384a', '#16222e', 4, 13);
  F(`M-9 -30 C-16 -20 ${-19 - s * 2} -8 ${-20 - s * 2} 0 L-11 -5 L-5 -1 L0 -7 L6 -4 L10 -30Z`, '#5fb4e6'); D('M2 -30 L10 -30 L6 -4 L0 -7Z', '#3a86bb');
  F('M-7 -30 C-8 -22 -8 -15 -7 -11 C-2 -9 4 -9 8 -11 C9 -16 9 -24 8 -30Z', '#dff3fb'); D('M3 -30 L8 -30 C9 -24 9 -16 8 -11 C6 -10 4 -9.6 2 -9.5 C5 -16 5 -24 3 -30Z', '#a9cfe2'); D('M-8 -17 h16.6 v3.4 h-16.6Z', '#22384a');
  D('M-9 -36 C-14 -30 -15 -22 -13 -15 C-9 -19 -7 -26 -6 -32Z', '#f4fbff'); F('M-12 -40 C-14 -52 -5 -58 2 -57 C11 -56 14 -48 12 -39 C8 -33 -9 -32 -12 -40Z', '#5fb4e6'); D('M4 -56.8 C12 -55 14 -48 12 -39 C11 -36.6 9 -35.4 6 -34.8 C10 -42 9 -51 4 -56.8Z', '#3a86bb'); F('M-4 -56 L-1 -66 L4 -57Z', '#dff3fb');
  E(4, -43, 7.4, 7.6, '#e6b48e'); D('M-4 -48 C0 -52 8 -52 11 -47 C6 -48 2 -47 -2 -43Z', '#f4fbff'); F('M-2 -41 C3 -39 8 -39 12 -41 C12 -36 9 -34 5 -34 C1 -34 -2 -36 -2 -41Z', '#22384a'); if (!passe) { const h = o.humor; if (h === 'tonto') { linha(5, -46, 9, -42, TINTA, 1.4); linha(9, -46, 5, -42, TINTA, 1.4); } else { e(7, -44, 2, 2.6, '#bff0ff'); e(7.4, -44, 1, 1.6, TINTA); linha(3.6, -47.6, 10, -46, TINTA, 1.5); } }
  grupo(7, -24, 0, 1, 1, () => { T('M10 -22 C24 -12 24 12 10 22', '#8fd8f7', 4); d('M12 -20 C22 -11 22 11 12 20', '#e9fbff', 1.6); d(`M10 -22 L${10 - p * 15} 0 L10 22`, '#ffffff', 1.2); if (p) { linha(-6, 0, 24, 0, '#e9fbff', 2); D('M23 -4 L31 0 L23 4Z', '#8fd8f7'); } linha(0, 0, 17, 0, '#dff3fb', 4.4); E(18, 0, 2.8, 2.8, '#e6b48e'); });
}
function polvora(t, o) {
  const s = Math.sin(t * 9) * (o.anda || 0); pernas(t, o, '#4b3a2c', '#1c1320', 6, 12); linha(-12, -28, -17, -17, '#b5532e', 7); E(-17, -16, 4, 4, '#3c2c28');
  F('M-14 -32 C-17 -22 -17 -12 -14 -7 C-5 -3.6 6 -3.6 14 -7 C17 -12 17 -22 14 -32 C6 -36 -6 -36 -14 -32Z', '#c9682e'); D('M5 -35 C9 -34.6 12 -33.4 14 -32 C17 -22 17 -12 14 -7 C10 -5.4 6 -4.6 3 -4.4 C10 -13 11 -26 5 -35Z', '#9c4a22');
  D('M-15.4 -17 C-6 -13 6 -13 15.6 -17 L15 -12 C6 -8.6 -6 -8.6 -15 -12Z', '#3c2c28'); for (const x of [-9, 0, 9]) { E(x, -9.6, 4, 4, '#2b2430'); e(x - 1.2, -11, 1.2, 1, '#7d7488'); } F('M-14 -34 C-6 -29 7 -29 14 -34 C15 -29 8 -26 0 -26 C-8 -26 -15 -29 -14 -34Z', '#d0304a');
  E(0, -44, 13, 12, '#e0a37c'); D('M4 -55.4 C10 -53 13 -49 13 -44 C13 -37 8 -33 2 -32.2 C9 -38 10 -49 4 -55.4Z', '#c4835c');
  F('M-13 -46 C-20 -50 -18 -58 -12 -56 C-14 -64 -5 -67 -2 -61 C0 -69 9 -68 9 -61 C15 -65 20 -58 14 -53 C18 -50 16 -46 12.6 -46 C8 -52 -8 -52 -13 -46Z', '#ff8a2a'); D('M2 -62 C4 -67 9 -67 9 -61 C15 -65 20 -58 14 -53 C18 -50 16 -46 12.6 -46 C11 -49 8 -50.6 5 -51Z', '#d9601a');
  if (!passe) { d('M-13 -46 H13', '#3c2c28', 3); for (const x of [-4.6, 5.4]) { e(x, -45, 5.2, 5.2, '#3c2c28'); if (o.humor === 'tonto') { linha(x - 2.6, -47.6, x + 2.6, -42.4, '#fff', 1.6); linha(x + 2.6, -47.6, x - 2.6, -42.4, '#fff', 1.6); } else { e(x, -45, 3.7, 3.7, '#ffe27a'); e(x + (o.ox || 0) * (o.vira || 1) * 1.2, -45 + (o.oy || 0), 1.5, 1.9, TINTA); } } g.fillStyle = '#4a1024'; g.beginPath(); g.moveTo(-5, -38); g.quadraticCurveTo(1, -35, 8, -38.6); g.quadraticCurveTo(6, -32.6, 1, -32.6); g.quadraticCurveTo(-4, -33, -5, -38); g.fill(); g.fillStyle = '#fff'; g.fillRect(-2.6, -37, 7, 1.8); }
  grupo(12, -28, braco(o, t, -0.5) * 0.7, 1, 1, () => { linha(0, 0, 10, -2, '#b5532e', 7); E(15, -10, 9.4, 9.4, '#2b2430'); e(12, -13.4, 3, 2.4, '#7d7488'); T('M18 -18 C20 -23 24 -22 25 -26', '#c9b99c', 2.2); if (!passe) { const q = 1 + Math.sin(t * 30) * 0.3; e(25.6, -27, 4 * q, 4 * q, '#ffb52e'); e(25.6, -27, 2, 2, '#fff'); } E(11, -2, 4, 4, '#3c2c28'); }); void s;
}
function barao(t, o) {
  const s = Math.sin(t * 7) * (o.anda || 0), v = Math.sin(t * 2.4) * 2, gira2 = o.nome === 'gira' && o.fase === 'ativo'; if (gira2) g.scale(Math.cos(t * 26) > 0 ? 1 : -1, 1);
  F(`M-13 -44 C-24 -32 ${-29 - s} -14 ${-31 - v - s} 2 L-24 -3 L-20 3 L-14 -3 L-8 3 L-2 -3 L4 3 L9 -3 L15 1 L14 -44Z`, '#2a2038'); D('M4 -44 L14 -44 L15 1 L9 -3 L4 3 L2 1 C8 -14 8 -30 4 -44Z', '#1b1426'); d(`M-20 -22 L-24 -8 M-13 -26 L-15 -7`, '#46365c', 2);
  pernas(t, o, '#3a2230', '#140c16', 5, 13);
  F('M-10 -42 C-12 -30 -12 -18 -10 -12 C-3 -9 5 -9 11 -12 C13 -20 13 -32 11 -42Z', '#7a1f38'); D('M4 -42 L11 -42 C13 -32 13 -20 11 -12 C8 -10.6 5 -10 3 -9.8 C8 -20 8 -32 4 -42Z', '#571226'); D('M-11 -20 h22.6 v4.4 h-22.6Z', '#140c16'); F('M-3.6 -21 h8 v6.4 h-8Z', '#ffc22e'); d('M1 -40 V-22', '#ffc22e', 1.8);
  F('M-20 -40 L-24 -49 L-15 -46 L-14 -54 L-6 -46 L0 -52 L6 -46 L14 -54 L15 -46 L24 -49 L20 -40 C10 -34 -10 -34 -20 -40Z', '#2a2038'); D('M6 -46 L14 -54 L15 -46 L24 -49 L20 -40 C15 -37 9 -35.8 4 -35.6Z', '#1b1426');
  F('M-12 -55 C-14 -68 -6 -75 2 -74 C11 -73 15 -65 13 -54 C9 -47 -9 -46 -12 -55Z', '#241a30'); D('M4 -73.8 C12 -72 15 -65 13 -54 C12 -51.6 9 -50 6 -49.2 C11 -57 10 -68 4 -73.8Z', '#171020');
  if (o.bom) { F('M-14 -64 C-24 -70 -20 -83 -10 -81 C-8 -90 8 -91 11 -82 C21 -83 25 -70 14 -64 C6 -67 -6 -67 -14 -64Z', '#ffffff'); D('M4 -88 C8 -87 10 -85 11 -82 C21 -83 25 -70 14 -64 C11 -65 8 -65.6 5 -65.8 C11 -72 10 -82 4 -88Z', '#d9dfe6'); }
  else { F('M-13 -66 L-15 -80 L-7 -73 L-3 -86 L2 -75 L8 -86 L11 -73 L18 -79 L14 -65 C6 -69 -5 -69 -13 -66Z', '#ffc22e'); D('M2 -75 L8 -86 L11 -73 L18 -79 L14 -65 C10 -67 6 -67.8 2 -68Z', '#d18f14'); e(2, -71, 2.4, 2.4, '#ff2e7e'); }
  F('M-3 -61 C2 -67 10 -66 14 -61 C20 -57 27 -52 33 -43 C24 -46 16 -46 11 -47 C3 -47 -3 -52 -3 -61Z', '#ffc22e'); D('M15 -56 C21 -52 28 -48 33 -43 C24 -46 16 -46 11 -47 C14 -49.6 15 -53 15 -56Z', '#d18f14'); olhoMau(6, -58.6, 4.4, o, o.bom ? '#7fd36a' : '#ff2e4a'); if (o.bom) { D('M-8 -34 h17 l2.4 22 c-6 2 -15 2 -21.8 0Z', '#f4efe6'); d('M-8 -34 L-10 -42 M9 -34 L11 -42', '#f4efe6', 2); }
  grupo(11, -38, gira2 ? 1.5 : braco(o, t, 0.3), 1, 1, () => { linha(0, 0, 11, 6, '#7a1f38', 6.4); if (o.bom) { E(15, 5, 6.4, 5.2, '#d9a866'); e(13, 3.4, 1, 0.8, '#a87a3c'); e(17, 6, 1, 0.8, '#a87a3c'); } else grupo(13, 7, 0.95, 1, 1, () => { F('M-2.6 -3 L-3.6 -40 L0 -48 L3.6 -40 L2.6 -3Z', '#e9eef6'); D('M0 -48 L3.6 -40 L2.6 -3 L0 -3Z', '#a9b4c6'); d('M0 -40 V-8', '#ff2e7e', 1.4); F('M-10 -4 C-6 -7 6 -7 10 -4 L8 0 H-8Z', '#ffc22e'); linha(0, 1, 0, 8, '#140c16', 3.4); }); E(12.4, 7, 3.6, 3.6, '#140c16'); });
}

/* ---------- Pessoas da história e da arena ---------- */
const PESSOAS = {
  mae: { pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', estilo: 'coque', roupa: '#c2506a', roupa2: '#973a52', saia: 1, avental: '#f3e2c4' },
  pai: { pele: '#a8683f', pele2: '#8c5230', cabelo: '#1f1418', estilo: 'curto', barba: '#1f1418', roupa: '#3f8a66', roupa2: '#2c6a4c' },
  ines: { pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', cabelo2: '#6b3119', estilo: 'longo', roupa: '#46ad84', roupa2: '#2f8462', saia: 1, laco: '#ffd23c' },
  princesa: { pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', cabelo2: '#6b3119', estilo: 'longo', roupa: '#f083ac', roupa2: '#cc5c88', saia: 1, coroa: 1 },
  padeiro: { pele: '#e3ad84', pele2: '#c98f66', cabelo: '#5a3426', estilo: 'cozinheiro', bigode: '#5a3426', roupa: '#f4efe6', roupa2: '#d3c9b8', avental: '#e8b45a', arma: 'rolo' },
  cacador: { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2a20', estilo: 'chapeu', chapeu: '#4f7a3a', chapeu2: '#38592a', roupa: '#6b8a4a', roupa2: '#4d6833', arma: 'arco' },
  marinheira: { pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', estilo: 'lenco', lenco: '#d0304a', roupa: '#eef3f7', roupa2: '#c6d2dc', riscas: '#2d6fd2', arma: 'sabre' },
  gigante: { pele: '#d9a27a', pele2: '#bd845c', cabelo: '#a8552a', estilo: 'careca', barba: '#c2652e', roupa: '#7a5a45', roupa2: '#5b4232', largo: 1.35, arma: 'moca' },
  mestra: { pele: '#e6bb95', pele2: '#c99a72', cabelo: '#e6e9ee', cabelo2: '#c2c8d2', estilo: 'coque', roupa: '#8166b8', roupa2: '#5f4a92', saia: 1, arma: 'sabre' },
  mascarado: { pele: '#c08a68', pele2: '#a06f50', cabelo: '#2b2430', estilo: 'mascara', roupa: '#2b2430', roupa2: '#1c1320', capa: '#d0304a', arma: 'sabre' },
};
function pessoaNova(t, o) {
  const c = PESSOAS[o.quem], s = Math.sin(t * 9) * (o.anda || 0), b = Math.sin(t * 2) * 0.5, w = c.largo || 1;
  if (c.capa) F(`M-8 -25 C-14 -16 ${-17 - s} -8 ${-18 - s} -1 L-10 -5 L-4 -1 L4 -25Z`, c.capa);
  if (c.estilo === 'longo') { F(`M-11 -38 C-16 -30 ${-16 - s * 0.6} -20 ${-13 - s * 0.6} -13 C-8 -11 -3 -13 0 -16 L10 -30Z`, c.cabelo); D('M-11 -34 C-14 -28 -14 -20 -12 -15 C-9 -17 -8 -26 -8 -32Z', c.cabelo2); }
  pernas(t, o, c.saia ? c.pele2 : '#3c2c38', '#2a1c26', 3.8, 10);
  g.save(); g.scale(w, 1); g.translate(0, b * 0.4); linha(-7.6, -21, -11, -12.6, c.roupa2, 4.8); E(-11, -12, 2.6, 2.6, c.pele2);
  if (c.saia) F(`M-7.6 -24 C-9 -17 -12 -10 ${-13.4 - s * 0.5} -4.6 C-5 -2 5 -2 ${13.4 - s * 0.5} -4.6 C12 -10 9 -17 7.6 -24Z`, c.roupa); else F('M-9 -24 C-10.4 -17 -10.6 -11 -10 -7 C-4 -5 4 -5 10 -7 C10.6 -11 10.4 -17 9 -24 C4 -26.4 -4 -26.4 -9 -24Z', c.roupa);
  D(c.saia ? 'M3 -24.6 L7.6 -24 C9 -17 12 -10 13 -4.6 C10 -3.6 7 -3 4 -2.8 C6.6 -10 6 -18 3 -24.6Z' : 'M3 -25.6 C6 -25.4 8 -24.6 9 -24 C10.4 -17 10.6 -11 10 -7 C8 -6.2 6 -5.8 4 -5.6 C5.4 -13 5 -20 3 -25.6Z', c.roupa2);
  if (c.riscas) d('M-9 -21 H8.6 M-9.6 -17 H9 M-10 -13 H9.6', c.riscas, 1.8); if (c.avental) D('M-6 -22 h12 l1.6 15 c-4.6 1.8 -10.6 1.8 -15.2 0Z', c.avental); if (c.saia && !c.avental) D('M-8.6 -15.6 h17.2 v2.8 h-17.2Z', c.laco || '#ffffff');
  const cy = -35; E(0, cy, 11, 10.6, c.pele); D('M4 -44.8 C8.8 -43 11 -39.4 11 -35 C11 -30 7.8 -26 3 -25 C6.8 -30 7.6 -38 4 -44.8Z', c.pele2);
  olhos(0.8, -34, 4.5, 2.8, { ...o, humor: o.humor || 'calmo' }, c.pele); boca(1, -29, 5.8, { humor: o.humor || 'calmo' }, 0);
  if (c.saia && !passe && c.estilo === 'longo') { e(-6, -30.6, 2, 1.3, 'rgba(240,110,120,.55)'); e(8, -30.6, 2, 1.3, 'rgba(240,110,120,.55)'); linha(-6.6, -37.6, -3, -37.9, c.cabelo, 1.2); }
  if (c.barba) { D('M-9.6 -33 C-9 -21 10 -21 10.6 -33 C7 -29.6 3.6 -31 1 -30.6 C-2.4 -31 -6 -29.6 -9.6 -33Z', c.barba); boca(1, -27.6, 4.4, { humor: o.humor || 'calmo' }, 0); } if (c.bigode) d('M-4.4 -30 C-2 -32 0 -31.4 1 -30.4 C2 -31.4 4.6 -32 6.6 -30', c.bigode, 2.6);
  const es = c.estilo;
  if (es === 'curto') F('M-11.6 -34 C-13.4 -45 -6 -49 0 -49 C7 -49 13 -44.6 11.4 -35.6 C9 -40.6 4 -42 -1 -41.4 C-6 -41 -9.6 -39 -11.6 -34Z', c.cabelo);
  if (es === 'coque') { E(-2, -49.6, 5.4, 4.8, c.cabelo); F('M-11.8 -33 C-13.6 -45 -6 -48.6 0 -48.6 C7 -48.6 13.4 -44 11.6 -34.6 C9 -40 4 -42 0 -41 C-6 -41 -9.8 -39 -11.8 -33Z', c.cabelo); }
  if (es === 'longo') { F('M-12 -30 C-14.6 -45 -7 -49.4 0.6 -49.4 C8.6 -49.4 14 -44 12 -32 C10.6 -37 8 -41 3 -43 C-1 -40 -7 -38.6 -9.6 -37 C-10.6 -35 -11 -32.6 -12 -30Z', c.cabelo); D('M4 -49 C10 -48 13.6 -43 12 -32 C11 -36 9 -40 5.6 -42.2 C7.4 -44 6.4 -47 4 -49Z', c.cabelo2); if (c.laco) { F('M-9 -46 L-16 -50 L-15 -42Z', c.laco); F('M-9 -46 L-4 -52 L-2 -45Z', c.laco); } }
  if (c.coroa) { F('M-8 -47 L-10 -56 L-4 -51 L0.6 -59 L5 -51 L11 -56 L9 -46.4 C4 -48.6 -3 -48.6 -8 -47Z', '#ffd23c'); D('M0.6 -59 L5 -51 L11 -56 L9 -46.4 C6 -47.6 3 -48 0.6 -48.1Z', '#e39a12'); e(0.6, -51.4, 1.6, 1.8, '#ff2e7e'); }
  if (es === 'cozinheiro') { F('M-11.4 -42 C-20 -45 -17 -56 -9 -54 C-7 -61 6 -61 8 -54.6 C16 -56 19 -46 11.6 -42 C5 -44 -5 -44 -11.4 -42Z', '#ffffff'); D('M3 -58.6 C6 -58 7.6 -56.6 8 -54.6 C16 -56 19 -46 11.6 -42 C9 -43 7 -43.4 5 -43.6 C8 -48 7 -54 3 -58.6Z', '#d9dfe6'); D('M-11.6 -39.6 C-5 -42 5 -42 11.6 -39.6 L11.6 -42.4 C5 -45 -5 -45 -11.6 -42.4Z', '#d9dfe6'); }
  if (es === 'chapeu') { F('M-17 -41 C-8 -46 9 -46 18 -40 C9 -38.4 -8 -38.4 -17 -41Z', c.chapeu2); F('M-10 -42 C-10 -54 -2 -56 3 -54 C9 -53 11 -47 11 -42 C4 -44 -4 -44 -10 -42Z', c.chapeu); T('M-7 -46 C-12 -54 -13 -59 -10 -64', '#e8413f', 2.6); }
  if (es === 'lenco') { F('M-11.8 -37 C-12.6 -47 -5 -49.6 1 -49.4 C8 -49.2 12.6 -45 11.6 -38 C4 -42 -5 -41.6 -11.8 -37Z', c.lenco); T('M-11 -39 C-15 -38 -17 -34 -16 -31', c.lenco, 3.4); E(-10.6, -31, 1.8, 1.8, '#ffc22e'); }
  if (es === 'mascara') { F('M-11.6 -35 C-13 -47 -5 -49.6 1 -49.4 C8 -49.2 13 -45 11.6 -35 C11 -32 8 -31.6 6 -32.6 C3 -30.6 -1 -30.6 -4 -32.6 C-8 -31 -11 -32 -11.6 -35Z', '#d0304a'); D('M-2 -49 L1 -40 L5 -49Z', '#ffc22e'); if (!passe) for (const x of [-3.7, 5.3]) { e(x, -36, 3.1, o.humor === 'medo' ? 3.2 : 2.4, '#fff'); if (o.humor === 'tonto') linha(x - 2, -38, x + 2, -34, TINTA, 1.3); else e(x + (o.ox || 0) * (o.vira || 1), -36, 1.3, 1.7, TINTA); } }
  toucado(c, es); if (c.oculos) oculosP();
  const luta = o.fase !== undefined || o.armado, r = luta ? braco(o, t, 0.45) : 1.1;
  if (luta && c.arma === 'arco') { const p = o.fase === 'prep' ? Math.min(1, o.f * 1.4) : 0; grupo(7, -19, 0, 1, 1, () => { T('M9 -16 C18 -8 18 8 9 16', '#a4663a', 3); d(`M9 -16 L${9 - p * 12} 0 L9 16`, '#f0e2c8', 1.1); if (p) linha(-3, 0, 18, 0, '#f0e2c8', 1.6); linha(0, 0, 12, 0, c.roupa, 4.6); E(13, 0, 2.7, 2.7, c.pele); }); }
  else grupo(7.6, -21, luta ? r : 0, 1, 1, () => { const x = luta ? 8 : 3.4, y = luta ? 4 : 8.4; linha(0, 0, x, y, c.roupa, 4.8); if (!luta && c.arma === 'livro') grupo(x + 3, y - 1, 0.2, 0.34, 0.34, FOTOS.livro[1]); if (!luta && c.arma === 'cajado') { linha(x + 2, y + 14, x + 2, y - 34, '#8a6242', 2.8); T(`M${x + 2} ${y - 34} C${x + 2} ${y - 43} ${x + 12} ${y - 42} ${x + 10} ${y - 34}`, '#8a6242', 2.8); } if (luta) grupo(x + 1, y, 1, 1, 1, () => { if (c.arma === 'lanca') { linha(0, 14, 0, -34, '#8a6242', 2.8); F('M0 -46 L4 -36 L0 -31 L-4 -36Z', '#dfe8f0'); } else if (c.arma === 'rolo') { linha(0, 4, 0, 1, '#c98a5a', 3); F('M-3.6 -18 h7.2 v18 h-7.2Z', '#e8c08a'); D('M0.6 -18 h3 v18 h-3Z', '#c99a62'); linha(0, -19, 0, -22, '#c98a5a', 3); } else if (c.arma === 'moca') { linha(0, 4, 0, -10, '#7d5643', 4.4); F('M-6 -10 C-9 -20 -6 -29 0 -30 C6 -29 9 -20 6 -10Z', '#8a5a3c'); for (const [a, q] of [[-4, -15], [3, -20], [-2, -25]]) e(a, q, 1.6, 1.6, '#c3ced9'); } else { F('M-2 -2 C-2 -12 -1 -19 4 -26 C5 -18 3.6 -9 2 -2Z', '#e6ecf2'); F('M-5 -2.6 h10 v2.8 h-10Z', '#c98a3a'); linha(0, 1, 0, 4, '#5a3426', 2.6); } }); E(x + 0.6, y + 0.6, 2.7, 2.7, c.pele); });
  g.restore();
}
const gente = (t, o) => { if (o.quem === 'darian') darian(t, o); else if (o.quem === 'mira') mira(t, o); else if (o.quem === 'baraoB') { g.save(); g.scale(0.78, 0.78); barao(t, { ...o, bom: 1 }); g.restore(); } else if (PESSOAS[o.quem]) pessoaNova(t, o); else pessoa(t, o); };

const espelho = (t, o) => luis(t, { ...o, prata: true, anda: 0, humor: 'calmo', espada: { lamina: '#ffffff', sombra: '#c8d2de', punho: '#8896a6', cabo: '#6d7a8a' } });

const BICHOS = { gosma, cogumelo, javali, tronco, cristal, morcego, yeti, mamute, brasa, raposa, diabrete, golem, olho, espectro, cavaleiro, devorador, espelho, faca: bandido, arco: bandido, bomba: bandido, escudo: bandido, machadao, flecha, polvora, barao, lutador: gente, dragaoG: (t, o) => dragaoG(t, o) };
const NOMES = {
  gosma: 'uma Gosma', cogumelo: 'um Cogumelo Mau', javali: 'um Javali', tronco: 'o Tronco Velho', cristal: 'um Cristal', morcego: 'um Morcego', yeti: 'um Yeti', mamute: 'o Mamute Rei',
  brasa: 'uma Brasa', raposa: 'uma Raposa de Fogo', diabrete: 'um Diabrete', golem: 'o Golem de Lava', olho: 'um Olho', espectro: 'um Espectro', cavaleiro: 'um Cavaleiro Vazio', devorador: 'o Devorador', espelho: 'o Cavaleiro-Espelho', faca: 'um bandido', arco: 'uma arqueira do Corvo', bomba: 'um bombista do Corvo', escudo: 'um bandido com escudo', machadao: 'o Machadão', flecha: 'a Flecha Fria', polvora: 'o Pólvora', barao: 'o Barão Corvo', dragaoG: 'o Dragão Sem Nome',
};
