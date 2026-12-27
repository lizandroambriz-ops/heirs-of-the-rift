/* =====================================================================
   BASE: contas, sorte, cores e o saco onde todas as peças do jogo se encontram.
   O three.js entra como script normal (ver index.html) e aqui chama-se T.
   ===================================================================== */
export const T = window.THREE;
export const TAU = Math.PI * 2;
export const TINTA = '#1c1320';

/* G = tudo o que é partilhado: cena, câmara, mundo, heróis, inimigos, relógio... */
export const G = { relogio: 0, pausa: false, parado: null, estado: 'capa', herois: [], bichos: [], mundo: null, calmo: matchMedia('(prefers-reduced-motion: reduce)').matches, dedo: matchMedia('(pointer: coarse)').matches };

export const $ = id => document.getElementById(id);
export const lim = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, f) => a + (b - a) * f;
export const suave = f => { f = lim(f, 0, 1); return f * f * (3 - 2 * f); };
export const passa = (a, b, v) => lim((v - a) / (b - a), 0, 1);
export const entre = (a, b) => a + Math.random() * (b - a);
export const inteiro = (a, b) => Math.floor(entre(a, b + 1));
export const escolhe = l => l[Math.floor(Math.random() * l.length)];
export const baralha = l => { const r = l.slice(); for (let i = r.length - 1; i > 0; i--) { const j = inteiro(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
export const semente = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
/* Ângulos: 0 olha para +z; rumo(dx, dz) é para onde se está virado */
export const rumo = (dx, dz) => Math.atan2(dx, dz);
export const difAng = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const viraPara = (a, b, k) => a + difAng(a, b) * k;
/* Aproxima-se de um valor sempre à mesma velocidade, haja muitos ou poucos quadros por segundo */
export const chega = (dt, k) => 1 - Math.exp(-dt * k);
export const Maius = s => s[0].toUpperCase() + s.slice(1);

/* Ruído suave, para o terreno e para as bordas das ilhas */
const casa2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function ruido2(x, y) { const i = Math.floor(x), j = Math.floor(y), u = suave(x - i), v = suave(y - j); return lerp(lerp(casa2(i, j), casa2(i + 1, j), u), lerp(casa2(i, j + 1), casa2(i + 1, j + 1), u), v); }

/* Um evento chega a quem o quiser ouvir: o desenho, o som, a história */
const ouvidos = {};
export const ouve = (t, fn) => { (ouvidos[t] = ouvidos[t] || []).push(fn); };
export const diz = (t, o) => { for (const fn of ouvidos[t] || []) fn(o || {}); };

/* Coisas para fazer daqui a pouco, contadas pelo relógio do jogo (param quando o jogo pára) */
let agenda = [];
export const daqui = (s, fn, dono) => { const a = { t: s, fn, dono }; agenda.push(a); return a; };
export const passoAgenda = dt => { if (!agenda.length) return; for (const a of agenda) a.t -= dt; const ja = agenda.filter(a => a.t <= 0); if (ja.length) { agenda = agenda.filter(a => a.t > 0); for (const a of ja) a.fn(); } };
export const limpaAgenda = () => { agenda = []; };
