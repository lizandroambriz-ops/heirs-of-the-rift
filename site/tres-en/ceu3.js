/* =====================================================================
   O CÉU POR DESCOBRIR: as cores do dragão, as três chaves que abrem a
   entrada de uma fenda, e as corridas de argolas.
   - Uma cor só: o dragão tem a mesma cor no ar e na terra. Sem cor
     escolhida, é a do elemento. As outras ganham-se: 15 estrelas (ouro),
     cada segredo e cada corrida. Escolhem-se na mochila (CORES3).
   - Guarda-se em J.voo3: c = a cor; k = as chaves já apanhadas em cada
     ilha; p = as corridas ganhas; d = os desafios
     escondidos vencidos em cada sítio; x = os segredos grandes já feitos.
   ===================================================================== */
import { TAU, lim, entre } from './base.js';
import { FX, grao3 } from './efeitos3.js';
import { FORMAS } from './formas.js';

let L = null; export const ligaCeu = o => { L = o; };
const el9 = id => document.getElementById(id);
/* ---------- As cores ---------- */
export const CORES = {
  ouro: ['#ffc22e', '#fff6c9', 'Gold'], polo: ['#a8dcf8', '#ffffff', 'Snow'], neve: ['#b9c0d6', '#ffffff', 'Silver'], cascata: ['#2fb87a', '#c8ffd8', 'Emerald'], trovao: ['#3b3f94', '#fff27a', 'Night'], poco: ['#b8683a', '#ffe0a8', 'Copper'], kianda: ['#ff8fc4', '#fff0f8', 'Pearl'],
  c0: ['#25b8c8', '#d8fffa', 'Turquoise'], c1: ['#e8447a', '#ffd0e4', 'Ruby'], c2: ['#8a5cd0', '#ecdcff', 'Amethyst'], c3: ['#2f2638', '#ff5a3c', 'Coal'], torreD: ['#e8dcff', '#ffc93a', 'Royal'], coracaoD: ['#1c1320', '#ff2e8e', 'Shadow'], coliseuD: ['#e2333f', '#ffd84a', 'Champion'], reinoD: ['#12a8a0', '#ffe27a', 'Treasure'],
};
const G9 = () => (typeof J !== 'undefined' && J && J.voo3) || {};
export const tenhoCor = k => { const q = G9(); return k === 'ouro' ? (q.s || []).length >= 15 : /^c\d$/.test(k) ? (q.p || []).includes(+k[1]) : /D$/.test(k) ? !!(q.d && q.d[k.slice(0, -1)]) : (q.x || []).includes(k); };
/* a cor escolhida, ou nada se for a do elemento */
export const corEscolhida = () => { const c = G9().c; return c && CORES[c] && tenhoCor(c) ? CORES[c] : null; };
window.CORES3 = { CORES, tenhoCor, corEscolhida,
  html() { const l = Object.keys(CORES).filter(tenhoCor); if (!l.length) return ''; const c = corEscolhida() ? G9().c : ''; return `<div class="cor3"><button data-k3="" class="${c ? '' : 'on'}">Element colour</button>${l.map(k => `<button data-k3="${k}" class="${c === k ? 'on' : ''}" style="--a:${CORES[k][0]};--b:${CORES[k][1]}"><i></i>${CORES[k][2]}</button>`).join('')}</div>`; },
  liga(c, faz) { for (const b of c.querySelectorAll('[data-k3]')) b.onclick = () => { J.voo3.c = b.dataset.k3; Som.toca('evolui'); faz(b.dataset.k3 ? 'Your dragon is this colour now, in the air and on the ground!' : 'Your dragon is the colour of its element now, in the air and on the ground!'); }; },
  /* havia três lugares para poderes; agora são cinco. Os novos enchem-se com os poderes que já se têm */
  lugares(j) { if (!j || !Array.isArray(j.equip)) return; if (j.equip.length < 5) { const q = (j.poderes || []).filter(p => !j.equip.includes(p)); while (j.equip.length < 5) j.equip.push(q.shift() || null); } j.equip.length = 5; } };

/* ---------- As chaves: três à volta da ilha, na primeira vez que se entra a voar ---------- */
const POS = {}; export const chavesDe = E => { if (!POS[E.id]) { const I = E.I, a0 = Math.atan2(E.n[0], E.n[2]) + 0.9; POS[E.id] = [0, 1, 2].map(k => { const a = a0 + k * TAU / 3, R = I.R + 8, x = I.x + Math.sin(a) * R, z = I.z + Math.cos(a) * R; return [x, lim(Math.max(L.chaoVoo(x, z, 90) + 7, E.y + [1, 5, -3][k]), 5, 46), z]; }); } return POS[E.id]; };
const minhasK = id => { const S9 = L.minhas(); return S9.k[id] || (S9.k[id] = []); };
export const trancada = E => { const S9 = L.minhas(), i = E.I.i; return L.est(i) === 'aberta' && !S9.e.includes(E.id) && L.historiaDeixa(i) && J.feitos.treino && (S9.k[E.id] || []).length < 3; };
export const T9 = { chaves: 'The way in is locked! Grab the 3 keys around the island.', guardas: 'The keys have guards! Breathe fire!', abriu: 'You have all 3 keys! The way in is open.', corrida: 'Race! Fly through all the rings before time runs out.', quase: 'Time is up! Go back to the first ring and try again.', ganhou: 'You won the race! And a new dragon colour: it is in your bag.', outra: 'You won again!', cresceram: 'The secret holes have grown! They have monsters, guardians and new dragon colours.' };
const CHAVE3 = m => { m.junta(FORMAS.toro(0.24, 6, 18), [0, 0.95, 0], 0.62, ['#ffb01e', '#ffe27a'], { luz: 0.35 }).cil(0, -0.25, 0, 0.15, 1.5, '#ffc22e', { luz: 0.3 }).cx(0.3, -0.85, 0, 0.5, 0.22, 0.2, '#ffc22e', { luz: 0.3 }).cx(0.24, -0.45, 0, 0.38, 0.2, 0.2, '#ffc22e', { luz: 0.3 }).junta(FORMAS.gema(), [0, 0.95, 0], 0.24, '#ff7ab8', { luz: 0.8 }); };
function passoChaves(P) {
  const V = L.VOO; for (const id in L.ENTRADAS) { const E = L.ENTRADAS[id]; if (Math.hypot(E.x - P.x, E.z - P.z) > 90 || !trancada(E)) continue; const t = minhasK(id); if (!V.perto9['k' + id] && !(V.dicaT > 0) && V.t > 5) { V.perto9['k' + id] = V.perto9[id] = 1; L.dicaVoo(T9.chaves, 5); }
    chavesDe(E).forEach(([x, y, z], k) => { if (t.includes(k) || Math.hypot(x - P.x, y - P.y - 0.9, z - P.z) > 3.8) return; t.push(k); J.moedas += 5; Som.toca('chave'); L.pop(`Key ${t.length} of 3!`, x, y + 2, z, '#ffd84a', 34, 2.4); for (let i = 0; i < 30; i++) grao3(x, y, z, entre(-2, 5), 1, 0.2, i % 2 ? '#ffd84a' : '#ffffff', 4);
      if (t.length === 2) { L.guardas(3); L.dicaVoo(T9.guardas, 4); } else if (t.length === 3) { L.dicaVoo(T9.abriu, 4.5); Som.toca('portaBoa'); clareia(0.5, '#ffe27a'); V.perto9[id] = 0; } guardaSe(); }); }
}

/* ---------- As corridas ---------- */
const N9 = 9, CURSO = [[62, 0.4, 1], [84, 2.2, -1], [106, 4.0, 1], [128, 5.4, -1]]; let CS = null;
export function corridas() { if (CS) return CS; CS = CURSO.map(([R, a0, d], k) => { const l = []; for (let j = 0; j < N9; j++) { const a = a0 + d * j * 26 / R, r = R + Math.sin(j * 1.7 + k) * 9, x = Math.sin(a) * r, z = Math.cos(a) * r; l.push({ x, z, y: lim(Math.max(L.chaoVoo(x, z, 90) + 6, 13 + Math.sin(j * 1.15 + k) * 6), 7, 44) }); } let c = 0; l.forEach((q, j) => { const A = l[Math.max(0, j - 1)], B = l[Math.min(N9 - 1, j + 1)]; q.yaw = Math.atan2(B.x - A.x, B.z - A.z); if (j) c += Math.hypot(q.x - A.x, q.y - A.y, q.z - A.z); }); return { k, l, c }; }); return CS; }
const folga = () => { const i = J.idade3 || 8; return i <= 6 ? 2.3 : i <= 9 ? 1.8 : 1.5; };
const corridas9 = () => (window.LIVRO3 && LIVRO3.corrida() ? [LIVRO3.corrida()] : window.FOGUEIRA3 && FOGUEIRA3.corrida() ? [FOGUEIRA3.corrida()] : corridas());
function passoCorrida(P, dt) {
  const V = L.VOO, q = V.prova, dist3 = o => Math.hypot(o.x - P.x, o.y - P.y - 0.9, o.z - P.z);
  if (!q) { if (V.missao || (V.l.length && !(window.FOGUEIRA3 && FOGUEIRA3.corrida())) || V.t < (V.provaX || 0)) return; for (const c of corridas9()) if (dist3(c.l[0]) < 4.4) { V.prova = { c, j: 1, t: c.c / 10.5 * folga(), n: 0 }; V.argolas = []; Som.toca('sino'); L.dicaVoo(T9.corrida, 3.6); brilho(c.l[0]); return; } return; }
  q.t -= dt; if ((V.l.length && !q.c.fog) || V.missao) { V.prova = null; return; } const o = q.c.l[q.j]; if (q.c.passa) q.c.passa(q); if (dist3(o) < 4.6) { q.j++; Som.toca('moeda', q.j); brilho(o); P.turbo = Math.max(P.turbo, 0.25); J.moedas += 2; if (q.j >= N9 && q.c.fog) { V.prova = null; V.provaX = V.t + 6; Som.toca('coroa'); clareia(0.6, '#ffe27a'); (q.c.feito || FOGUEIRA3.feito)(); return; } if (q.j >= N9) { const S9 = L.minhas(), ja = S9.p.includes(q.c.k), mo = ja ? 30 : 100; if (!ja) S9.p.push(q.c.k); J.moedas += mo; L.da('forca', 10); V.prova = null; V.provaX = V.t + 6; Som.toca('coroa'); clareia(0.6, '#ffe27a'); L.pop(`+${mo} coins`, P.x, P.y + 3, P.z, '#ffd84a', 34, 2.6); L.dicaVoo(ja ? T9.outra : T9.ganhou, 6); if (window.SAGA3) SAGA3.feitaCorrida(); guardaSe(); return; } }
  if (q.t <= 0) { V.prova = null; V.provaX = V.t + 4; Som.toca('nao'); L.dicaVoo(T9.quase, 4.5); }
}
const brilho = o => { for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; grao3(o.x + Math.cos(o.yaw) * Math.cos(a) * 2.6, o.y + Math.sin(a) * 2.6, o.z - Math.sin(o.yaw) * Math.cos(a) * 2.6, entre(-1, 2), 0.8, 0.2, i % 2 ? '#ffd84a' : '#ffffff'); } };
export function passoCeu(P, dt) { const V = L.VOO; if (V.fase) return; if (window.FOGUEIRA3) FOGUEIRA3.passoVoo(P, dt); passoCorrida(P, dt); if (!V.prova) passoChaves(P); const S9 = L.minhas(); if (S9.g.length && !S9.x.length && !S9.dx && V.t > 9 && !(V.dicaT > 0)) { S9.dx = 1; L.dicaVoo(T9.cresceram, 6); } }
export const textoCeu = () => { const q = L.VOO.prova; return q ? `Ring ${q.j}/${N9}
${Math.max(0, Math.ceil(q.t))} s` : ''; };
/* para onde apontam as setas: [x, y, z, cor, palavra] */
export function setasCeu(P) {
  const V = L.VOO, q = V.prova; if (q) { const o = q.c.l[q.j]; return { so: 1, l: [[o.x, o.y, o.z, '#ffc22e', 'ring']] }; } const l = [], sg = window.SAGA3 && SAGA3.seta(P); if (sg) return { so: 1, l: [sg] }; const fg = window.FOGUEIRA3 && FOGUEIRA3.seta(P); if (fg) return { so: 1, l: [fg] }; let E = Object.values(L.ENTRADAS).find(e => L.est(e.I.i) === 'aberta'); const tr = E && trancada(E); if (tr) { const t = minhasK(E.id), k = chavesDe(E).filter((c, i) => !t.includes(i)).sort((a, b) => Math.hypot(a[0] - P.x, a[2] - P.z) - Math.hypot(b[0] - P.x, b[2] - P.z))[0]; if (k) l.push([k[0], k[1], k[2], '#ff7ab8', 'key']); }
  const c = corridas().filter(c => !L.minhas().p.includes(c.k)).map(c => c.l[0]).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; if (c && Math.hypot(c.x - P.x, c.z - P.z) < 120) l.push([c.x, c.y, c.z, '#8fe8ff', 'race']); return { so: 0, tr, l };
}
export function desenhaCeu(c, t, aros) {
  const V = L.VOO, F = FX.F; if (V.fase === 'gruta') return; const q = V.prova; if (window.LIVRO3) LIVRO3.pintaVoo(c, t); const aro = (o, i, k, v) => { const d = Math.hypot(o.x - c.x, o.z - c.z); if (d > 200) return; F.usa('v.aro' + i, aros[i], o.x, o.y, o.z, o.yaw, k, { tinta: 0.05, sombra: false, rz: t * 0.4 }); F.veu(o.x, o.y, o.z, 2.3 * k, i ? '#8fe8ff' : '#ffd84a', v); };
  if (q) { for (let j = q.j; j < Math.min(q.c.l.length, q.j + 3); j++) aro(q.c.l[j], j === q.j ? 0 : 1, j === q.j ? 1.5 + 0.06 * Math.sin(t * 6) : 1.15, j === q.j ? 0.34 : 0.12); return; }
  if (window.FOGUEIRA3) FOGUEIRA3.pintaVoo(c, t); if (!V.missao) for (const u of corridas9()) { const o = u.l[0]; if (Math.hypot(o.x - c.x, o.z - c.z) > 190) continue; aro(o, 1, 1.6, 0.26); for (let i = 0; i < 6; i++) { const a = t * 1.6 + i * 1.05; F.gota(o.x + Math.cos(o.yaw) * Math.cos(a) * 4, o.y + Math.sin(a) * 4, o.z - Math.sin(o.yaw) * Math.cos(a) * 4, 0.2, i % 2 ? '#ffffff' : '#8fe8ff'); } }
  for (const id in L.ENTRADAS) { const E = L.ENTRADAS[id]; if (Math.hypot(E.x - c.x, E.z - c.z) > 190 || !trancada(E)) continue; const k9 = L.minhas().k[id] || []; chavesDe(E).forEach(([x, y, z], k) => { if (k9.includes(k)) return; const Y = y + Math.sin(t * 1.8 + k * 2) * 0.35; F.usa('v.chave', CHAVE3, x, Y, z, t * 1.4 + k, 1.7, { tinta: 0.05, sombra: false }); F.veu(x, Y, z, 2.6 + Math.sin(t * 3 + k) * 0.2, '#ffd84a', 0.22); }); F.veu(E.x + E.n[0], E.y + E.n[1], E.z + E.n[2], E.r * 0.8, '#ff2e7e', 0.3 + 0.06 * Math.sin(t * 4)); }
}
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...[...Object.values(T9), ...Object.values(CORES).map(c => c[2] + '.'), 'Element colour', 'Your dragon is this colour now, in the air and on the ground!', 'Your dragon is the colour of its element now, in the air and on the ground!'].map(t => [t, '']));
window.CEU3 = { corridas, chavesDe, trancada, T9 }; void el9;
