/* =====================================================================
   A MEMÓRIA E O CÉU DA TORRE
   O jogo lembra-se do que cada criança já sabe (por agora, a Matemática).
     - Cada conta pertence a uma estrela: «somar até 10», «a tabuada do 7»...
     - Uma estrela acende quando se acerta nela em três dias diferentes, sem ajuda.
     - O que se falhou volta noutro dia: passado 1, 3, 10, 30 e 90 dias. Três
       por dia, no máximo, mesmo depois de um mês fora.
     - Uma estrela acesa nunca se apaga nem perde a cor: quem se lembra dela mais
       tarde dá-lhe um anel.
     - O céu vê-se na torre da praça. Os crescidos têm a página deles.
   J.mem = { s: {estrela: [dias, acertos, seguidas, último dia, acesa, anéis, volta no dia, caixa]},
             f: {conta: [resposta, idade, caixa, volta no dia]}, d: [dia, quantas voltaram], q: estrela que quer, a: [por acender], v: 1 }
   Nunca se diz à criança quantos dias passaram.
   ===================================================================== */
import { lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { brilho } from './cinema3.js';
import { cena, podeCena, CENA } from './cena3.js';
import { azrakh3 } from './elenco.js';
import { animaBicho } from './bichos.js';
import { contaDe as conta0, alvo, mede, idade9, CONTAS9, respostas9 } from './medida3.js';

const el = id => document.getElementById(id), r9 = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), um9 = l => l[Math.floor(Math.random() * l.length)], so = () => !DOIS && !(typeof REDE !== 'undefined' && REDE && REDE.sala);
const X = (n, k) => () => { const o = r9(2, 10); return Math.random() < 0.5 ? [`${n} × ${o}`, n * o] : [`${o} × ${n}`, n * o]; };
/* [nome, idade, grupo, sítio no céu, o que se diz quando acende, contas] */
export const ESTRELAS9 = {
  s5: ['Adding up to 5', 4.6, 0, [40, 84], 'I can add up to 5.', () => { const a = r9(1, 3), b = r9(1, 5 - a); return [`${a} + ${b}`, a + b]; }], s10: ['Adding up to 10', 5.4, 0, [68, 48], 'I can add up to 10.', () => { const a = r9(2, 7), b = r9(Math.max(1, 6 - a), 10 - a); return [`${a} + ${b}`, a + b]; }], s20: ['Adding up to 20', 6.3, 0, [112, 60], 'I can add up to 20, with no fingers!', () => { const a = r9(5, 10), b = r9(Math.max(3, 11 - a), 9); return [`${a} + ${b}`, a + b]; }],
  sd: ['Adding tens', 7.3, 0, [136, 100], 'I can add tens.', () => { const a = 10 * r9(1, 5), b = 10 * r9(1, 4); return [`${a} + ${b}`, a + b]; }], s100: ['Adding up to 100', 8, 0, [102, 130], 'I can add up to 100 in my head.', () => { const a = r9(14, 55), b = r9(8, 38); return [`${a} + ${b}`, a + b]; }], s1000: ['Adding hundreds', 9.4, 0, [56, 126], 'I can add hundreds.', () => { const a = r9(120, 480), b = r9(35, 190); return [`${a} + ${b}`, a + b]; }],
  t5: ['Taking away, up to 5', 5.1, 1, [222, 76], 'I can take away, up to 5.', () => { const a = r9(1, 3), b = r9(1, 2); return [`${a + b} − ${b}`, a]; }], t10: ['Taking away, up to 10', 5.9, 1, [258, 44], 'I can take away, up to 10.', () => { const a = r9(3, 6), b = r9(3, 4); return [`${a + b} − ${b}`, a]; }], t20: ['Taking away, up to 20', 6.9, 1, [298, 64], 'I can take away, up to 20.', () => { const a = r9(6, 12), b = r9(5, 8); return [`${a + b} − ${b}`, a]; }], t100: ['Taking away, up to 100', 8.4, 1, [322, 110], 'I can take away, up to 100.', () => { const a = r9(14, 55), b = r9(8, 38); return [`${a + b} − ${b}`, a]; }],
  x2: ['The 2 times table', 7.6, 2, [34, 236], 'I know the 2 times table.', X(2)], x5: ['The 5 times table', 7.7, 2, [68, 192], 'I know the 5 times table.', X(5)], x10: ['The 10 times table', 7.8, 2, [104, 234], 'I know the 10 times table.', X(10)], x3: ['The 3 times table', 8, 2, [142, 190], 'I know the 3 times table.', X(3)], x4: ['The 4 times table', 8.3, 2, [180, 236], 'I know the 4 times table.', X(4)], x6: ['The 6 times table', 8.8, 2, [218, 190], 'I know the 6 times table.', X(6)], x7: ['The 7 times table', 9, 2, [254, 234], 'I know the 7 times table.', X(7)], x8: ['The 8 times table', 9.1, 2, [290, 192], 'I know the 8 times table.', X(8)], x9: ['The 9 times table', 9.2, 2, [326, 236], 'I know the 9 times table.', X(9)],
  meta: ['Halves', 8.7, 3, [44, 344], 'I can find a half.', () => { const n = 2 * r9(6, 25); return [`half of ${n}`, n / 2]; }], divi: ['Sharing out', 9.2, 3, [80, 306], 'I can divide.', () => { const a = r9(3, 9), b = r9(3, 9); return [`${a * b} ÷ ${a}`, b]; }], quar: ['A third, a quarter', 10.3, 3, [122, 322], 'I can find a third and a quarter.', () => { const q = um9([3, 4, 5]), n = r9(4, 15); return [`1/${q} of ${q * n}`, n]; }], frac: ['Fractions', 11.1, 3, [128, 370], 'I can find three quarters of a number.', () => { const [k, q] = um9([[2, 3], [3, 4], [2, 5], [3, 5]]), n = r9(3, 10); return [`${k}/${q} of ${q * n}`, k * n]; }], perc: ['Percentages', 11.6, 3, [78, 388], 'I can work out percentages.', () => { const [p, d] = um9([[50, 2], [25, 4], [10, 10], [20, 5]]), n = d * r9(3, 14); return [`${p}% of ${n}`, n / d]; }],
  falt: ['The missing number', 9.2, 4, [214, 350], 'I can find the missing number.', () => { const a = r9(3, 9), b = r9(3, 9); return [`${a} × ? = ${a * b}`, b]; }], duas: ['Two sums in one', 9.7, 4, [238, 306], 'I can do two sums in a row.', () => { const a = r9(3, 9), b = r9(3, 9), c = r9(2, 12); return [`${a} × ${b} + ${c}`, a * b + c]; }], gran: ['Times with big numbers', 9.9, 4, [284, 300], 'I can multiply big numbers.', () => { const a = r9(11, 19), b = r9(3, 7); return [`${a} × ${b}`, a * b]; }], pare: ['Sums with brackets', 10.2, 4, [322, 332], 'I know which part comes first.', () => { const a = r9(3, 9), b = r9(2, 6), c = r9(2, 6); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }], quad: ['Squares', 11.5, 4, [306, 380], 'I know the squares.', () => { const a = r9(4, 12); return [`${a}²`, a * a]; }], nega: ['Below zero', 12.6, 4, [252, 390], 'I can count below zero.', () => { const a = r9(2, 9), b = a + r9(2, 9); return [`${a} − ${b}`, a - b]; }],
};
const GRUPOS9 = [['Add', 88, 158], ['Take away', 276, 142], ['Times', 180, 274], ['Parts', 86, 424], ['Think', 272, 424]], IDS = Object.keys(ESTRELAS9);
/* de que estrelas é esta conta */
export function estrelasDe(txt) {
  const t = String(txt).replace(/\s+/g, ' ').replace(/ = \?$/, '').trim(); let m;
  if ((m = t.match(/^(\d+) \+ (\d+)$/))) { const a = +m[1], b = +m[2], s = a + b; return [s <= 5 ? 's5' : s <= 10 ? 's10' : a % 10 === 0 && b % 10 === 0 && s <= 100 ? 'sd' : s <= 20 ? 's20' : s <= 100 ? 's100' : 's1000']; }
  if ((m = t.match(/^(\d+) − (\d+)$/))) { const a = +m[1], b = +m[2]; return [a < b ? 'nega' : a <= 5 ? 't5' : a <= 10 ? 't10' : a <= 20 ? 't20' : 't100']; }
  if ((m = t.match(/^(\d+) × (\d+)$/))) { const a = +m[1], b = +m[2]; if (a > 10 || b > 10) return ['gran']; return [...new Set([a, b])].filter(n => n > 1).map(n => 'x' + n); }
  if (/^\d+ ÷ \d+$/.test(t)) return ['divi']; if (/^\d+ × \? (\+ \d+ )?= \d+$/.test(t)) return ['falt']; if (/^\d+ × \d+ \+ \d+$/.test(t)) return ['duas']; if (/^\(\d+ \+ \d+\) × \d+$/.test(t)) return ['pare']; if (/^\d+²( − |$)/.test(t)) return ['quad']; if (/^\d+% /.test(t)) return ['perc']; if (/^1\/\d+ /.test(t)) return ['quar']; if (/^\d+\/\d+ /.test(t)) return ['frac']; if (/^(metade de|half of) /.test(t)) return ['meta']; return [];
}

/* ---------- O que se guarda ---------- */
export const DIA9 = { hoje: null }; const hoje = () => (DIA9.hoje === null ? Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) : DIA9.hoje), VOLTA = [1, 3, 10, 30, 90], PRECISA = 3;
/* quem já jogava não começa do zero: o que está bem abaixo da idade das perguntas dele já tem dois dias */
export function mem() { if (!J.mem || !J.mem.s) { J.mem = { s: {}, f: {}, d: [0, 0], q: '', a: [], v: 1 }; if (mede()) for (const id of IDS) if (ESTRELAS9[id][1] < alvo('matematica') - 1) J.mem.s[id] = [2, 2, 2, 0, 0, 0, 0, 0]; } return J.mem; }
const fichaS = id => { const M9 = mem(); return M9.s[id] || (M9.s[id] = [0, 0, 0, 0, 0, 0, 0, 0]); };
export const acesas = () => (J && J.mem && J.mem.s ? IDS.filter(id => J.mem.s[id] && J.mem.s[id][4]) : []);
const ULT = { txt: '', v: 0, b: 0, volta: 0, anel: '' };
/* a resposta a uma conta. ajuda = pediu uma dica */
export function respondeu(certo, ajuda) {
  if (!ULT.txt || !so() || !J) return; const { txt, v, b, anel } = ULT, M9 = mem(), d = hoje(), l = estrelasDe(txt); ULT.txt = '';
  const f = M9.f[txt]; if (!certo) { M9.f[txt] = [v, b, 0, d + VOLTA[0]]; const ks = Object.keys(M9.f); if (ks.length > 60) delete M9.f[ks.sort((a, z) => M9.f[z][2] - M9.f[a][2])[0]]; } else if (f && !ajuda && f[3] <= d) { f[2]++; if (f[2] >= VOLTA.length) delete M9.f[txt]; else f[3] = d + VOLTA[f[2]]; }
  for (const id of l) { const s = fichaS(id); if (!certo) { s[2] = 0; if (s[4]) { s[7] = 0; s[6] = d + 1; } continue; } if (ajuda) continue; s[1]++; s[2]++; if (s[3] !== d) { s[3] = d; if (!s[4]) s[0]++; } if (!s[4] && s[0] >= PRECISA && s[1] >= PRECISA && s[2] >= 2) { s[4] = 1; s[7] = 2; s[6] = d + VOLTA[2]; if (M9.q === id) M9.q = ''; if (!M9.a.includes(id)) M9.a.push(id); } else if (s[4] && s[6] && s[6] <= d) { s[7] = Math.min(VOLTA.length - 1, s[7] + 1); s[6] = d + VOLTA[s[7]]; if (s[5] < 5) s[5]++; } } void anel;
}
/* a conta guardada, na língua de agora */
const agora8 = f => [f[0].replace(/^(metade de|half of) (\d+)$/, (_, q, n) => `half of ${n}`).replace(/^(\S+) (de|of) (\d+)$/, (_, q, z, n) => `${q} of ${n}`), f[1][0], f[1][1]];
/* a conta que volta hoje, se houver: primeiro as falhadas, depois as estrelas que já se acenderam há muito */
function deVolta() {
  const M9 = mem(), d = hoje(); if (M9.d[0] !== d) M9.d = [d, 0]; if (M9.d[1] >= 3) return null; const f = Object.entries(M9.f).filter(([, q]) => q[3] <= d).sort((a, b) => a[1][3] - b[1][3])[0]; if (f) { M9.d[1]++; return agora8(f); }
  const s = IDS.find(id => M9.s[id] && M9.s[id][4] && M9.s[id][6] && M9.s[id][6] <= d); if (!s) return null; M9.d[1]++; const [t, v] = ESTRELAS9[s][5](); return [t, v, ESTRELAS9[s][1]];
}
/* A Fogueira das Histórias pede três contas. k = volta (o que está na hora de voltar), estrela (a próxima a acender) ou novo (uma coisa que ainda não se experimentou). Conta para as três por dia */
export function paraHistoria(k) {
  const M9 = mem(), d = hoje(), a = alvo('matematica'), S = id => M9.s[id] || [0, 0, 0, 0, 0, 0, 0, 0], perto = l => l.sort((x, z) => Math.abs(ESTRELAS9[x][1] - a) - Math.abs(ESTRELAS9[z][1] - a))[0]; if (M9.d[0] !== d) M9.d = [d, 0]; let id = '', l = []; const cabe = Math.max(0, 3 - M9.d[1]);
  if (k === 'volta') { const f = Object.entries(M9.f).filter(([, q]) => q[3] <= d).sort((x, z) => x[1][3] - z[1][3]).slice(0, cabe); if (f.length) { l = f.map(agora8); M9.d[1] += l.length; id = estrelasDe(l[0][0])[0] || ''; } else { const s = cabe && IDS.find(i => S(i)[4] && S(i)[6] && S(i)[6] <= d); if (s) { M9.d[1]++; id = s; } else id = IDS.filter(i => S(i)[1] && !S(i)[4] && ESTRELAS9[i][1] < a + 1 && ESTRELAS9[i][1] > a - 1.8).sort((x, z) => S(x)[3] - S(z)[3])[0] || ''; } }
  if (k === 'novo') id = perto(IDS.filter(i => !S(i)[1] && !S(i)[4] && ESTRELAS9[i][1] < a + 0.9)) || '';
  if (!id) id = M9.q && ESTRELAS9[M9.q][1] < a + 1.6 ? M9.q : perto(IDS.filter(i => !S(i)[4] && ESTRELAS9[i][1] < a + 0.9)) || perto(IDS.slice());
  for (let n = 0; l.length < 3 && n < 40; n++) { const [t, v] = ESTRELAS9[id][5](); if (n > 30 || !l.some(q => q[0] === t)) l.push([t, v, ESTRELAS9[id][1]]); } return { id, l };
}
export const hoje9 = () => hoje(), ULT9 = ULT;
let vez9 = 0;
CONTAS9.escolhe = a => { if (!J || !so() || !mede()) return null; vez9++; if (vez9 % 2 === 1) { const q = deVolta(); if (q) return q; } const M9 = mem(), q = M9.q && ESTRELAS9[M9.q]; if (q && vez9 % 2 === 0 && q[1] < a + 2.6) { const [t, v] = q[5](); return [t, v, q[1]]; } return null; };
CONTAS9.saiu = (txt, v, b) => { Object.assign(ULT, { txt: String(txt), v, b }); };
{ const a0 = afina; afina = (h, certo) => { a0(h, certo); if (h === 'matematica') respondeu(certo, !!(enigma && enigma.dicas < 3)); }; }
{ const c0 = conta; conta = (g, igual) => { const q = c0(g, igual); if (q && q.txt !== undefined && !mede()) CONTAS9.saiu(q.txt, q.certa, 8); return q; }; }

/* ---------- A estrela acende-se: o Azrakh sobe e cospe-lhe luz ---------- */
const AZ = {}; let calma9 = 0;
function acende9(id) {
  const o = LUGARES.torre, x = o.x * U, z = (o.y - 12) * U, y0 = FX.H(o.x, o.y), topo = y0 + 5.3, L = M.luis, E = ESTRELAS9[id], tem = !!(J.feitos && J.feitos.azrakh), sx = x + 0.9, sz = z + 1.5, sy = topo + 1.6;
  const azr = (V, q) => { if (!tem) { const k = suave(lim(q / 1.3, 0, 1)); brilho(lerp(x + 2.4, sx, k), lerp(y0 + 1, sy, k), lerp(z + 4, sz, k), 0.5, '#ffe27a', 0.9); return; } const v = V.de(AZ, 'azrakh', () => azrakh3()); if (!v) return; const k = suave(lim(q / 1.5, 0, 1)), a = lerp(2.6, 0.55, k), R = lerp(4.2, 1.9, k), b = v.b; b.position.set(sx + Math.sin(a) * R, lerp(y0 + 2, sy - 0.5, k) + Math.sin(q * 4) * 0.08, sz + Math.cos(a) * R * 0.5 + 0.4); b.rotation.set(0, Math.atan2(sx - b.position.x, sz - b.position.z), 0); b.scale.copy(b.e0).multiplyScalar(0.4); animaBicho(b, V.dt, { voa: 1, sopra: q > 1.5 && q < 2.1 ? 1 : 0, passo: 0, anda: 0 }); };
  const pinta = (f, t, dt, V) => { const q = CENA.tt, ac = lim((q - 1.9) / 0.4, 0, 1); azr(V, q); if (q > 1.5 && q < 2.1 && tem) for (let i = 0; i < 3; i++) FX.grao.push({ x: lerp(sx + 1.2, sx, Math.random()), y: sy + (Math.random() - 0.5) * 0.3, z: sz + 0.4, vx: -2, vy: 0, vz: 0, t: 0, d: 0.3, r: 0.09, c: i % 2 ? '#ffe27a' : '#ffffff', p: 0 }); FX.F.usa('ceu.estrela' + (ac > 0.5 ? 1 : 0), estrela3(ac > 0.5), sx, sy, sz, Math.sin(t * 1.4) * 0.5, 0.5 + 0.35 * ac + Math.sin(ac * Math.PI) * 0.5, { tinta: 0.03, sombra: false }); if (ac > 0) brilho(sx, sy, sz + 0.1, 1.6 * ac + Math.sin(t * 9) * 0.1, '#ffe27a', 0.8 * ac); };
  const de = [L.x, L.y]; cena([{ s: 2.4 / 0.66, corta: 1, fov: 46, r: 0, som: 'asa', de: f => [sx + lerp(0.6, 0.2, f), sy - lerp(1.6, 1.0, f), sz + lerp(7.6, 6.2, f)], para: () => [sx, sy - 0.2, sz], pinta, passa: f => { if (f > 0.82 && !AZ.fez) { AZ.fez = 1; Som.toca('evolui'); clareia(0.25, '#ffe27a'); } } }, { s: 1.7 / 0.66, corta: 0, desliza: 0.6, fov: 50, r: 0, tit: E[4], sub: 'A new star!', som: 'grande', de: f => [sx + 0.2, sy - 1.4, sz + lerp(7.0, 7.8, f)], para: () => [sx - 0.1, sy - 0.6, sz], pinta, heroi: () => ({ festa: 1, humor: 'feliz' }) }], { fim: () => { AZ.fez = 0; if (M && M.luis === L) [L.x, L.y] = de; } });
}
const estrela3 = on => m => { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; m.cone(Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0, 0.24, 0.7, on ? '#ffd23c' : '#8f86b8', { r: [0, 0, -a], s: 4, rz: 0.16, luz: on ? 0.7 : 0 }); } m.esf(0, 0, 0, [0.3, 0.3, 0.14], on ? '#fff3a8' : '#a79fd0', { luz: on ? 0.8 : 0 }); };
export function passaMemoria(dt) {
  if (!J || !M || !so() || !J.mem || !J.mem.a || !J.mem.a.length || M.i >= 0 || M.lugar || M.academia || M.raide || M.ataque9 || M.peleja || M.chefe || (window.RITMO3 && RITMO3.RAD.q) || !podeCena() || (window.ESTRADA3 && ESTRADA3.EST.on)) { calma9 = 0; return; } const L = M.luis; if (L.dragao > 0 || M.monstros.some(m => m.alerta && !m.morto && Math.hypot(m.x - L.x, m.y - L.y) < 420)) { calma9 = 0; return; } if ((calma9 += dt) < 1.6) return; calma9 = 0; const id = J.mem.a.shift(); guarda(); if (ESTRELAS9[id]) acende9(id);
}
/* estrelinhas à volta do telhado: uma por cada estrela acesa */
export function pintaCeu() { if (!M || M.i >= 0 || M.lugar || M.academia || !J || !J.mem) return; const n = acesas().length; if (n < 1 || CENA.on) return; const o = LUGARES.torre, x = o.x * U, z = (o.y - 12) * U, y = FX.H(o.x, o.y) + 5.7, t = relogio; for (let i = 0; i < Math.min(30, n); i++) { const a = i * 2.4 + t * 0.12, r = 1.3 + (i % 5) * 0.24; FX.F.gota(x + Math.cos(a) * r, y + (i % 7) * 0.2 + Math.sin(t * 1.3 + i) * 0.08, z + Math.sin(a) * r, 0.055, '#ffe27a'); } }
export const noTelhado = () => Math.min(5, acesas().length);

/* ---------- O Céu da Torre ---------- */
const PT9 = 'M0 -11L3.2 -3.6L11 -3.2L5 2L7 10L0 5.6L-7 10L-5 2L-11 -3.2L-3.2 -3.6Z';
export function cartaCeu(volta, sel) {
  const M9 = mem(), a = alvo('matematica'), sai = () => { if (volta) volta(); else segue(); }, n = acesas().length, desenho = IDS.map(id => { const [, b, , [x, y]] = ESTRELAS9[id], s = M9.s[id] || [0, 0, 0, 0, 0, 0], on = s[4], longe = b > a + 2.6 && !on, k = on ? 1.15 : longe ? 0.5 : 0.95; return `<g transform="translate(${x} ${y}) scale(${k})" class="${on ? 'on' : longe ? 'lg' : ''}">${M9.q === id ? '<circle r="18" fill="none" stroke="#8fe05a" stroke-width="2.5" stroke-dasharray="4 4"/>' : ''}${Array.from({ length: on ? s[5] : 0 }, (_, i) => `<circle r="${15 + i * 3.4}" fill="none" stroke="#ffe27a" stroke-opacity="${0.85 - i * 0.12}" stroke-width="1.4"/>`).join('')}<path d="${PT9}"/>${!on && !longe ? [0, 1, 2].map(i => `<circle cx="${(i - 1) * 7}" cy="17" r="2.3" fill="${i < Math.min(2, s[0]) ? '#ffe27a' : '#5a4a86'}"/>`).join('') : ''}</g>`; }).join('');
  const fios = [0, 1, 2, 3, 4].map(g9 => `<polyline points="${IDS.filter(id => ESTRELAS9[id][2] === g9).map(id => ESTRELAS9[id][3].join(',')).join(' ')}" fill="none" stroke="#7f8fe0" stroke-opacity=".4" stroke-width="1.6"/>`).join(''), pos = Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 137.51) % 354 + 3}" cy="${(i * i * 31.7 + i * 53) % 432 + 4}" r="${0.6 + i % 3 * 0.35}" fill="#fff" opacity="${0.25 + i % 4 * 0.13}"/>`).join('');
  M.parado = 'carta'; abre({ titulo: 'The Tower\'s Sky', semFoco: true, corpo: `<div class="ceuT"><svg viewBox="0 0 360 440" aria-hidden="true"><defs><linearGradient id="ceuG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1240"/><stop offset="1" stop-color="#3a3f8c"/></linearGradient></defs><rect width="360" height="440" rx="18" fill="url(#ceuG)"/>${pos}${fios}${desenho}</svg>${GRUPOS9.map(([t, x, y]) => `<span class="gr9" style="left:${x / 3.6}%;top:${y / 4.4}%">${t}</span>`).join('')}${IDS.map(id => `<button type="button" data-e="${id}" aria-label="${ESTRELAS9[id][0]}" style="left:${ESTRELAS9[id][3][0] / 3.6}%;top:${ESTRELAS9[id][3][1] / 4.4}%"></button>`).join('')}</div><div class="ceuF" role="status"></div>`, botoes: [['Back', sai]] }); el('cartao').classList.add('ceu9');
  const fx = el('cartao').querySelector('.ceuF'), mostraE = (id, fala9) => {
    const E = ESTRELAS9[id], s = M9.s[id] || [0, 0, 0, 0, 0, 0], on = s[4], longe = E[1] > a + 2.6 && !on, t = on ? E[4] : longe ? 'This star is for later.' : s[0] ? 'Nearly there! Get it right on another day.' : 'This one is not lit yet.'; for (const b of el('cartao').querySelectorAll('.ceuT button')) b.classList.toggle('on', b.dataset.e === id); fx.innerHTML = ''; fx.append(elem('b', '', E[0]), elem('p', '', t)); if (!on && !longe) { const [c] = E[5](); fx.append(elem('i', '', c)); if (M9.q === id) fx.append(elem('span', 'qr', 'This is the one you want!')); else fx.append(bot('bt outro', 'I want this one!', () => { M9.q = id; guarda(); Som.toca('certo'); cartaCeu(volta, id); })); } else if (on && s[5]) fx.append(elem('span', 'qr', 'And you have not forgotten!')); if (fala9 && Voz.ha && Som.ligado) Voz.le([{ t: on ? t : E[0] }, ...(on ? [] : [{ t }])]).catch(() => {});
  };
  for (const b of el('cartao').querySelectorAll('.ceuT button')) b.onclick = () => { Som.toca(M9.s[b.dataset.e] && M9.s[b.dataset.e][4] ? 'tlim' : 'toque'); mostraE(b.dataset.e, 1); };
  if (sel) mostraE(sel); else { fx.append(elem('p', '', n ? (n > 1 ? `You have lit ${n} stars. Tap one!` : 'You have lit one star. Tap it!') : 'Each star is something you can do. Tap one!')); }
}
/* na torre, e no número do nível em cima: o que já se sabe, em vez de «faltam 88 pontos» */
{ const a0 = abre; abre = op => a0(op && op.titulo === 'Puzzle Tower' && so() && op.botoes && !op.botoes.some(b => b[0] === 'The Tower\'s Sky') ? { ...op, botoes: [...op.botoes.slice(0, -1), ['The Tower\'s Sky', () => cartaCeu(() => cartaTorre()), 'outro'], ...op.botoes.slice(-1)] } : op); }
{ const b = el('bNiveis'), v0 = b && b.onclick; if (b) b.onclick = ev => { if (!so() || !J || !J.feitos || !J.feitos.treino) { v0 && v0(ev); return; } if (estado !== 'jogo' || pausado || conversa || enigma || !M || M.parado || !el('fundo').hidden || M.chefe || M.desafio || M.raide || M.peleja || inimigos().some(m => m.alerta && dist(m, M.luis) < 260)) return; Som.toca('toque'); largaTudo(); cartaCeu(); }; }

/* ---------- A página dos crescidos ---------- */
const exemplo = id => ESTRELAS9[id][5]()[0];
export function cartaPais(volta) {
  const M9 = mem(), d = hoje(), sabe = acesas(), aprende = IDS.filter(id => M9.s[id] && !M9.s[id][4] && M9.s[id][1]), f = Object.entries(M9.f).sort((a, b) => a[1][3] - b[1][3]), lista = (t, l, vazio) => `<p class="mTit">${t}</p>${l.length ? `<ul class="pais9">${l.join('')}</ul>` : `<p>${vazio}</p>`}`, li = id => `<li><b>${ESTRELAS9[id][0]}</b><i>${exemplo(id)}</i></li>`, casa9 = f.length ? f[0][0] : aprende.length ? exemplo(aprende[aprende.length - 1]) : sabe.length ? exemplo(sabe[sabe.length - 1]) : '', c = J.certas3 || [0, 0], pc = c[1] > 9 ? Math.round(c[0] / c[1] * 100) : 0;
  abre({ titulo: 'For grown-ups', corpo: `<div class="corpoP">${pc ? `<p>Right answers: ${pc} out of every 100. Between 75 and 90 is the right size.</p>` : '<p>There are still only a few answers. Come back in a few days.</p>'}${lista('Already knows', sabe.slice(-8).map(li), 'The first stars light up on the third day.')}${lista('Learning now', aprende.slice(0, 6).map(li), 'Nothing half done.')}${lista('Coming back', f.slice(0, 6).map(([t, q]) => `<li><b>${t} = ${q[0]}</b><i>${q[3] <= d ? 'today' : 'another day'}</i></li>`), 'No sums to repeat.')}${casa9 ? `<p class="mTit">To try at home</p><p>Ask at dinner: how much is ${casa9.replace(/ = .*/, '').replace('?', '…')}?</p>` : ''}<p class="mTit">Lutas</p><p>${caderno9()}</p></div>`, botoes: [['Points and gates', () => { fecha(); cartaNiveis(() => cartaPais(volta)); }, 'outro meio'], ['Back', () => { fecha(); volta(); }, 'meio']] });
}
/* o caderno das quedas: fica só no aparelho */
const caderno9 = () => { const q = J.qcad || {}, l = Object.entries(q).sort((a, b) => b[1] - a[1]); return l.length ? `Fell most often in chapter ${l[0][0]}: ${l[0][1]}.` : 'No falls noted yet.'; };
{ const c0 = cai; cai = m => { if (J && so() && M) { const n = capAgora() || 0, q = J.qcad || (J.qcad = {}); if (n) q[n] = (q[n] || 0) + 1; } c0(m); }; }
{ const a0 = afina; afina = (h, certo) => { a0(h, certo); if (J && so()) { const c = J.certas3 || (J.certas3 = [0, 0]); c[1]++; if (certo) c[0]++; if (c[1] > 400) { c[0] = Math.round(c[0] / 2); c[1] = Math.round(c[1] / 2); } } }; }
const textos9 = () => { const l = [], d = (t, i = 1) => l.push([t, '', 0, i]); for (const id of IDS) { d(ESTRELAS9[id][0] + '.'); d(ESTRELAS9[id][4]); } for (const t of ['The Tower\'s Sky', 'A new star!', 'This star is for later.', 'Nearly there! Get it right on another day.', 'This one is not lit yet.', 'I want this one!', 'This is the one you want!', 'And you have not forgotten!', 'You have lit one star. Tap it!', 'Each star is something you can do. Tap one!', ...GRUPOS9.map(g9 => g9[0]), 'For grown-ups', 'Already knows', 'Learning now', 'Coming back', 'To try at home']) d(t); for (let n = 2; n <= IDS.length; n++) d(`You have lit ${n} stars. Tap one!`); return l; };
window.CEUT3 = { ESTRELAS9, estrelasDe, mem, respondeu, DIA9, ULT, cartaCeu, cartaPais, acesas, acende9, passaMemoria, textos9 }; void respostas9; void conta0; void idade9;
