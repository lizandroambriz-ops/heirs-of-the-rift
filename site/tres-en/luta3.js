/* =====================================================================
   LUTAS JUSTAS, E DEPOIS MAIS DIFÍCEIS
   Um golpe nunca tira mais de 45 % da vida, e avisa com tempo para se
   responder. O que cresce não é o tamanho do golpe: é o que há para ver.
     1. três forças: Brisa, Vento, Trovão (J.vento; antes dos 7 anos, Brisa)
     2. a esquiva no último instante: o tempo fica lento e o golpe a seguir é forte
     3. quem cai vê o golpe que o apanhou, e esse golpe passa a avisar mais cedo
     4. no Livro 2, três ondas, armadilhas no chão (que também apanham os
        inimigos) e velhos conhecidos que agora caem num instante
   Não mexe nos jogos a dois.
   ===================================================================== */
import { G, TAU, lim } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { brilho } from './cinema3.js';
import { PESO } from './peso3.js';
import { podeCena } from './cena3.js';

const el = id => document.getElementById(id), so = () => !DOIS && !(typeof REDE !== 'undefined' && REDE && REDE.sala), grande = () => !!J && J.idade3 >= 9;
/* ---------- 1. As três forças ---------- */
export const VENTOS = ['', 'Breeze', 'Wind', 'Thunder'], BATE = [0.5, 0.6, 1, 1.25], AVISA = [1.5, 1.3, 1, 0.8];
export const vento = () => (J && J.vento) || (J && J.idade3 && J.idade3 < 7 ? 1 : 2);
/* a força que conta agora: quem já caiu duas vezes nesta luta tem o vento mais brando */
const aqui9 = () => (M ? `${capAgora()}.${M.i}.${M.lugar || ''}.${M.sala || 0}` : ''), caiu9 = () => (J && J.qd && J.qd.k === aqui9() ? J.qd.n : 0), agora9 = () => Math.max(0, vento() - (caiu9() > 1 ? 1 : 0));
/* o golpe fica sempre do mesmo tamanho: os números de dantes cresciam 3,3 vezes, e a vida só 2,25 */
[1.46, 1.65, 1.8, 1.95, 2, 2, 2.5, 2.7].forEach((v, i) => { MURRO[i] = v; });
/* quantos atacam ao mesmo tempo */
[2, 2, 3, 3, 4, 4, 5, 6].forEach((v, i) => { const a = DIFS[i].fichas; Object.defineProperty(DIFS[i], 'fichas', { get: () => (so() && J ? Math.max(1, v + [-1, -1, 0, 1][agora9()]) : a) }); });
/* em dragão os golpes tiravam metade, e os chefes do capítulo 10 em diante só faziam cócegas (12 % da vida). Contra eles, as escamas tapam menos: um golpe normal tira perto de um quarto */
const escama9 = m => (m && M.luis.dragao > 0 && m.nivel && (m === M.chefe || m.ajuda9) && capAgora() > 9 && agora9() > 1 ? 1.5 : 1);
export const TETO = 0.45; window.TETO9 = () => (so() && J ? Math.max(1, Math.floor(vidaMax() * TETO)) : 1e9);
{ const f0 = fereLuis; fereLuis = (dano, m, emp) => { if (!so()) return f0(dano, m, emp); const z9 = M.azar; if (grande()) M.azar = 0; /* dos 9 anos em diante ninguém bate mais devagar por ter pena: ensina-se */ let r; try { ultimo9 = m ? { m, g: m.acao ? m.acao.nome : m.g9 || '', esp: m.esp || '', chao: !m.esp } : null; r = f0(dano * BATE[agora9()] * escama9(m), m, emp); } finally { if (M) M.azar = Math.max(M.azar, z9); } return r; }; }
/* o aviso: nunca mais curto do que uma criança consegue responder */
const PISO = 0.8, curto9 = a => a.G.modo === 'some' || a.G.modo === 'invoca';
const aviso9 = (d, nome) => d * AVISA[agora9()] * (J.qd && J.qd.g === nome && nome ? 1.35 : 1);
{ const i0 = inicia; inicia = (m, nome, rapido) => { i0(m, nome, rapido); const a = m.acao; if (!a || !so() || m.aliado) return; m.g9 = nome; if (curto9(a)) return; const k = rapido || 1; a.dur = aviso9(Math.max(PISO * k, a.G.prep * 1.45 * k), nome); }; }
window.AVISO2 = (d, m) => (so() && J && !m.aliado ? aviso9(Math.max(0.46, d * 1.45), m.g9) : d);      // o segundo de dois golpes seguidos

/* ---------- 2. A esquiva no último instante ---------- */
const JANELA = 0.26;
/* há um golpe a menos de s segundos de acertar? */
export function perigo(s = JANELA) {
  const L = M.luis;
  for (const m of M.monstros) { const a = m.acao; if (!a || m.aliado || m.morto || m.nasce > 0 || m.rv) continue; const falta = a.fase === 'prep' ? a.dur - a.t : a.fase === 'ativo' ? 0 : 9; if (falta > s) continue; const g9 = a.G, d = Math.hypot(L.x - m.x, L.y - m.y), ao = (L.x - m.x) * a.dx + (L.y - m.y) * a.dy, la = Math.abs((L.x - m.x) * a.dy - (L.y - m.y) * a.dx), dentro = (r, arco) => d < r + 14 && Math.acos(lim(ao / (d || 1), -1, 1)) < arco / 2 + 0.25;
    if (g9.modo === 'corte' || g9.modo === 'sopro') { if (dentro(g9.raio, g9.arco)) return m; } else if (g9.modo === 'investe') { if (ao > 0 && ao < (a.fase === 'ativo' ? 110 : 90) && la < m.r + 26) return m; } else if (g9.modo === 'gira' || g9.modo === 'nuvem') { if (d < (g9.raio || 60) + 20) return m; } else if (g9.modo === 'feixe') { if (ao > 0 && ao < g9.longo && la < g9.larg + 18) return m; } else if (g9.modo === 'pulo' || g9.modo === 'salta') { if (a.fase === 'ativo' && a.dur - a.t <= s + 0.06 && Math.hypot(a.x - L.x, a.y - L.y) < 66) return m; } }
  for (const b of M.tiros) { if (b.bem || b.vida <= 0) continue; const x = L.x - b.x, y = L.y - 12 - b.y, v = Math.hypot(b.vx, b.vy) || 1, ao = (x * b.vx + y * b.vy) / v; if (ao > -4 && ao / v < s && Math.abs(x * b.vy - y * b.vx) / v < (b.r || 7) + 18) return b; }
  for (const q of M.marcas) if (!q.foi && !(q.m && q.m.aliado) && q.atraso - q.t < s && Math.hypot(q.x - L.x, (q.y - L.y) * 1.15) < q.raio + 10) return q;
  for (const o of M.ondas) if (!o.bem && !o.deu) { const d = Math.hypot(L.x - o.x, L.y - o.y); if (d > o.r && d - o.r < o.vel * s + 8 && d < o.max) return o; } return null;
}
export const JUSTO = { cd: 0, forte: 0, n: 0, perto: 0 };
function justo() { const L = M.luis; JUSTO.cd = 1.1; JUSTO.forte = 2.4; JUSTO.n++; J.justas = (J.justas || 0) + 1; PESO.lento = 0.62; PESO.chefe = 1; L.invul = Math.max(L.invul, 0.5); Som.toca('sino'); letreiro('Just in time!', L.x, L.y - 92, '#ffe27a', 32, 1.1); anel(L.x, L.y, 130, '#ffe27a', 0.5, 12); faiscas(L.x, L.y - 20, 18, ['#ffe27a', '#ffffff', '#9ad8ff'], 260, 5); clareia(0.16, '#fff3c0'); }
{ const e0 = esquivar; esquivar = cmd => { const p = so() && M && !M.parado && JUSTO.cd <= 0 && M.luis.vida > 0 && !(M.luis.invul > 0.3) ? perigo() : null, quase = !p && so() && M && !M.parado && perigo(0.6), f = e0(cmd); if (f && p) justo(); else if (f && quase) JUSTO.perto++; return f; }; }
{ const f0 = fereBicho; fereBicho = (m, mult, op) => { if (JUSTO.forte > 0 && op && (op.espada || op.arma) && m && !m.morto && !m.esc && so()) { JUSTO.forte = 0; mult *= 2.6; enf('embate', m.x, m.y, 0.3, { r: 1.7, h: 0.8, g: Math.random() * TAU, forte: true, cor: '#ffe27a' }); treme(7); Som.toca('evolui'); } f0(m, mult, op); }; }

/* ---------- 3. Cair ensina ---------- */
let ultimo9 = null;
/* o que cada golpe é, e por onde se foge. O desenho: 0 corre a direito, 1 círculo, 2 de perto, 3 roda, 4 tiros, 5 onda, 6 cone */
export const ENSINA = {
  pulo: [1, 'It leaps on you. When it crouches, move away!'], rasante: [0, 'It swoops down low. Dodge to the side!'], investe: [0, 'It charges in a straight line. Dodge to the side!'], salta: [1, 'It lands where you were. Leave the red circle!'],
  corte: [2, 'It strikes up close. Take a step back!'], corte2: [2, 'There are two blows in a row. Wait for the second one!'], corteG: [2, 'The blow is big, but slow. Get behind it!'], gira: [3, 'It spins and follows you. Keep away until it stops!'], nuvem: [1, 'The cloud hurts. Get out of it!'],
  tiro: [4, 'The shots fly straight. Move to the side!'], tiroR: [0, 'It aims with the red line. Get off the line!'], leque: [4, 'The fan spreads out far away. There is room between the shots!'], roda: [4, 'The shots go out in a ring. Slip between two of them!'], chuva: [1, 'It falls on the red circles. Never stay in the same place!'], raizes: [1, 'The roots come after you. Keep moving!'],
  feixe: [0, 'The beam goes straight. Get off the red line!'], onda: [5, 'The wave comes along the ground. Jump over it!'], sopro: [6, 'The breath is wide. Run behind it!'], chao: [1, 'It was a trap in the floor. It warns you before it hurts!'],
};
const IGUAL = { tiro3: 'tiro', bolaNeve: 'tiro', morteiro: 'chuva', bombas: 'chuva', some: 'corte', giraP: 'gira' }, qual9 = g => (ENSINA[g] ? g : IGUAL[g] || '');
const V9 = 'fill="#ff4a5a" fill-opacity=".55" stroke="#ff4a5a" stroke-width="3"', BX = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#5a3a7a" stroke="#1c1320" stroke-width="4"/><path d="M${x - 6} ${y - 4}l4 3M${x + 6} ${y - 4}l-4 3" stroke="#ffe27a" stroke-width="3" stroke-linecap="round"/>`, HX = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#5fd0ff" stroke="#1c1320" stroke-width="4"/>`, SETA = (d, x, y, r) => `<path d="${d}" fill="none" stroke="#1c1320" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#8fe05a" stroke-width="5" stroke-linecap="round"/><path d="M-8 -8L6 0L-8 8Z" transform="translate(${x} ${y}) rotate(${r})" fill="#8fe05a" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/>`;
const DES = [
  () => `<rect x="40" y="34" width="140" height="28" rx="6" ${V9}/>${BX(26, 48)}${HX(130, 48)}${SETA('M130 62V84', 130, 88, 90)}`, () => `<circle cx="112" cy="50" r="34" ${V9}/>${BX(26, 46)}${HX(112, 50)}${SETA('M124 50H162', 168, 50, 0)}`, () => `<path d="M60 50L112 12A62 62 0 0 1 112 88Z" ${V9}/>${BX(50, 50)}${HX(98, 50)}${SETA('M110 50H150', 156, 50, 0)}`,
  () => `<circle cx="70" cy="50" r="40" ${V9}/>${BX(70, 50)}<path d="M70 26a24 24 0 1 1 -22 14" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>${HX(122, 50)}${SETA('M134 50H166', 172, 50, 0)}`, () => `${BX(26, 50)}${[[70, 20], [78, 50], [70, 80], [110, 8], [122, 50], [110, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" ${V9}/>`).join('')}${HX(150, 50)}${SETA('M150 38V24', 150, 20, -90)}`,
  () => `<path d="M26 92a90 90 0 0 0 90 -4" fill="none" stroke="#ff4a5a" stroke-width="0"/><ellipse cx="44" cy="62" rx="66" ry="22" fill="none" stroke="#ff4a5a" stroke-width="9"/>${BX(44, 54)}${HX(134, 66)}${SETA('M134 54Q142 10 84 24', 80, 26, 160)}`, () => `<path d="M42 50L150 6V94Z" ${V9}/>${BX(34, 50)}${HX(104, 50)}${SETA('M96 42Q60 2 20 24', 16, 27, 145)}`,
];
const licao9 = q => { const e9 = q && ENSINA[q.g]; return e9 ? `<div class="caiu9">${svg('0 0 190 100', DES[e9[0]]())}<b>${e9[1]}</b></div>` : ''; };
/* guarda que golpe foi, e quantas vezes se caiu neste sítio */
{ const c0 = cai; cai = m => { if (so() && J && M) { const k = aqui9(), u = ultimo9, g9 = u ? (u.chao ? 'chao' : qual9(u.g)) : ''; J.qd = { k, n: (J.qd && J.qd.k === k ? J.qd.n : 0) + 1, g: u && !u.chao ? u.m.g9 || u.g : '', v: g9 }; J.quedas3 = (J.quedas3 || 0) + 1; } c0(m); }; }
const esquece9 = () => { if (J && J.qd) J.qd = null; };
{ const a0 = acabaPeleja; acabaPeleja = ganhou => { const P = M && M.peleja; if (ganhou && P && !P.fim && P.ondas9 && P.ondas9.length) { if (!(P.vem9 > 0)) { P.vem9 = 1.2; M.tiros = M.tiros.filter(b => b.bem); M.marcas = []; M.ondas = M.ondas.filter(o => o.bem); } return; } if (ganhou) esquece9(); a0(ganhou); }; }
{ const a0 = acabaChefe; acabaChefe = () => { if (M && M.chefe && M.chefe.vida <= 0) esquece9(); a0(); }; }
/* dos 9 anos em diante o chefe não fica mais fraco quando se cai: quem aprende é quem joga */
{ const c0 = cansa; cansa = m => { if (!grande() || !so()) { c0(m); return; } const t = M.tentativas; M.tentativas = {}; try { c0(m); } finally { M.tentativas = t; } }; }
for (const [de, poe] of [[() => comecaPeleja, f => { comecaPeleja = f; }], [() => comecaChefeS, f => { comecaChefeS = f; }], [() => comecaProva, f => { comecaProva = f; }]]) { const c0 = de(); poe((op, ...r) => c0(grande() && so() && op ? { ...op, tentou: 0 } : op, ...r)); }
/* o cartão de quem caiu: o desenho do golpe, e por onde se foge */
{ const a0 = abre; abre = op => { const Q = J && J.qd; if (op && Q && Q.v && so() && M && M.parado !== null && (op.titulo === 'Almost!' || op.titulo === 'You fell!') && !/caiu9/.test(op.corpo || '')) { const l = licao9({ g: Q.v }); if (l) { let c = op.corpo; if (op.titulo === 'Almost!' && grande()) c = c.replace(/^<p>.*?<\/p>/, ''); /* «já está cansado» deixou de ser verdade */ op = { ...op, corpo: l + (Q.n > 1 ? '<p>The wind has dropped.</p>' : '<p>Next time, that blow will warn you sooner.</p>') + c }; } } return a0(op); }; }

/* ---------- 4. As três ondas e o chão (Livro 2) ---------- */
/* op.ondas = [[fichas], [fichas]]: vêm depois da primeira */
{ const c0 = comecaPeleja; comecaPeleja = op => { const P = c0(op); if (P && op.ondas && op.ondas.length && so()) { P.ondas9 = op.ondas.slice(); P.de9 = op.ondas.length + 1; P.k9 = 1; } return P; }; }
function novaOnda(P) {
  const A = M.anel || P.lugar, l = P.ondas9.shift(), L = M.luis, n = grande() ? 0 : Math.min(7, P.tentou || 0), jus = (1 - n * 0.085) * lim(0.5 + 0.5 * preparo(), 0.5, 1.08); P.k9++; P.total += l.length; letreiro(P.ondas9.length ? `Wave ${P.k9} of ${P.de9}!` : 'Last wave!', L.x, L.y - 124, '#ffe27a', 34, 1.5); Som.toca('ruge'); if (L.vida < vidaMax() * 0.6) solta('coracao', A.x, A.y);
  const a0 = Math.atan2(L.y - A.y, L.x - A.x) + Math.PI; l.forEach((q, k) => { const a = a0 + (k - (l.length - 1) / 2) * 0.55; criarBicho(q.esp || 'aluno', q.nivel, A.x + Math.cos(a) * A.r * 0.72, A.y + Math.sin(a) * A.r * 0.66, { pel: true, amigo: true, alerta: true, eq: 'B', aliado: false, quem: q.quem, nome: q.nome, golpes: q.golpes, vidaMax: q.vida * dif().chefe * jus, murro: (q.murro || 1) * jus, bateE: q.bate || 1, perto: q.perto || 70, r: q.r || 18, cd: 0.9 + Math.random(), nasce: 0.5, vira: 1, elite: !!q.elite, velho9: q.velho9 }); });
}
/* armadilhas à volta da arena. Não ficam onde o herói começa */
export function poeChao(m, tipo, n, A) {
  if (tipo === 'gelo') { for (const [x, y, r] of [[-0.45, -0.35, 62], [0.48, 0.1, 66], [-0.2, 0.52, 54]].slice(0, n)) m.lagos.push({ x: A.x + x * A.r, y: A.y + y * A.r, r }); return; }
  for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k + 0.5) / n * TAU, d = k % 2 ? 0.74 : 0.46, x = A.x + Math.cos(a) * A.r * d, y = A.y + Math.sin(a) * A.r * d * 0.95; if (Math.hypot(x - A.x, y - (A.y + A.r * 0.5)) < 54) continue; const q = { tipo, x, y, r: 32, f: k * 0.7, t: 0, fase: 'dorme', luta9: 1 }; if (tipo === 'lamina') { const b = a + Math.PI / 2; q.r = 19; q.x1 = x - Math.cos(b) * 84; q.y1 = y - Math.sin(b) * 84; q.x2 = x + Math.cos(b) * 84; q.y2 = y + Math.sin(b) * 84; } m.armadilhas.push(q); }
}
/* as armadilhas da arena também apanham os inimigos: vale a pena levá-los para lá */
function apanha9(a) { if (!(a.tipo === 'lamina' || a.fase === 'ativo')) return; for (const m of M.monstros) { if (m.aliado || m.morto || m.nasce > 0 || m.alt > 10 || m.voa || !(Math.hypot(m.x - a.x, m.y - a.y) < a.r + m.r * 0.5) || (m.arm9 || 0) > M.tempo) continue; m.arm9 = M.tempo + 1.6; m.vida -= m.vidaMax * (m.chefao || m === M.chefe ? 0.03 : 0.22); m.dor = 0.2; m.pop = 0.14; if (m !== M.chefe) { m.tonto = Math.max(m.tonto || 0, 1); m.acao = null; } faiscas(m.x, m.y - 10, 10, ['#ffe27a', '#ffffff'], 200, 5); Som.toca('acerta'); if (!J.dicas.armadilha9) umaVez('armadilha9', 'Enemies get caught in the traps too!', 5); if (m.vida <= 0 && !m.esc) vence(m); } }

/* no fim de cada dez capítulos o chefe chama ajudantes sempre que muda: o golpe é do mesmo tamanho, mas há mais para ver */
const AJUDA9 = { 10: 'morcego', 20: 'olho', 30: 'morcego' }, pico9 = { m: null, f: 0, t: 0 };
function chama9(dt) {
  const m = M.chefe; if (!m || m.morto || m.amigo && !m.prova || !AJUDA9[capAgora()] || DOIS || M.mem) { pico9.m = null; return; } if (pico9.m !== m) { pico9.m = m; pico9.f = m.fase || 0; pico9.t = 0; return; }
  if ((m.fase || 0) > pico9.f) { pico9.f = m.fase; pico9.t = 1.4; } if (!(pico9.t > 0) || m.esc || (pico9.t -= dt) > 0) return; const n = [1, 1, 3, 4][agora9()], A = M.anel || m, L = M.luis, vivos = M.monstros.filter(q => q.ajuda9 && !q.morto).length;
  for (let k = vivos; k < n + (agora9() > 1 && m.fase > 1 ? 1 : 0); k++) { const a = Math.atan2(m.y - L.y, m.x - L.x) + (k - n / 2) * 0.9, r = (A.r || 200) * 0.7, q = criarBicho(AJUDA9[capAgora()], Math.max(1, meuNivel() - 4), A.x + Math.cos(a) * r, A.y + Math.sin(a) * r, { alerta: true, preso: true, nasce: 0.6, ajuda9: 1, murro: m.murro ? Math.min(0.8, m.murro) : 0.8 }); q.vidaMax = q.vida = Math.max(3, q.vidaMax * 0.5); } Som.toca('asa');
}

/* ---------- A cada passo ---------- */
let arena9 = null, calma9 = 0, pediu9 = 0;
export function passaLuta(dt) {
  if (!J || !M || !so() || estado !== 'jogo' || pausado) return; const P = M.peleja, L = M.luis; if (JUSTO.cd > 0) JUSTO.cd -= dt; if (JUSTO.forte > 0) JUSTO.forte -= dt;
  if (M.parado || conversa) { calma9 = 0; return; } for (const a of M.armadilhas) if (a.luta9) apanha9(a);
  chama9(dt); if (P && P.vem9 > 0 && (P.vem9 -= dt) <= 0 && !P.fim) { P.vem9 = 0; novaOnda(P); }
  /* o começo de cada luta a sério: diz-se que o vento abrandou, e ensina-se a esquiva uma vez */
  if (M.anel && M.anel !== arena9) { arena9 = M.anel; calma9 = 0; if (caiu9() > 1) letreiro('The wind has dropped.', L.x, L.y - 150, '#bfe0ff', 26, 1.8); } if (!M.anel) arena9 = null;
  if (arena9 && !J.dicas.justo9 && J.feitos.azrakh) { calma9 += dt; if (calma9 > 5) umaVez('justo9', 'Dodge at the last moment! Time slows down, and your next blow is stronger.', 7); }
  /* três capítulos sem cair: o Azrakh pergunta, e só uma vez. Ninguém é mandado para baixo */
  if (J.sobeV && M.i < 0 && !M.raide && podeCena() && !P && !M.chefe) { if ((pediu9 += dt) > 3) { pediu9 = 0; J.sobeV = 0; J.limpos = 0; const v = vento(); fala([['azrakh', 'This wind is too weak for you. Want more?']], () => { M.parado = 'carta'; abre({ titulo: VENTOS[v + 1], corpo: `<p>${v < 2 ? 'The blows are a little stronger, and they warn you for less time.' : 'The blows warn you for less time, and more enemies attack at once.'}</p><p>You can change back in the Settings.</p>`, botoes: [['I want more!', () => { J.vento = v + 1; guarda(); Som.toca('evolui'); segue(); }], ['This is fine', () => segue(), 'outro']] }); }); } } else pediu9 = 0;
}
/* conta os capítulos sem quedas */
{ const c0 = cartaCap; cartaCap = (n, op) => { if (J && so()) { const q = J.quedas3 || 0; if (q === (J.qcap || 0)) J.limpos = (J.limpos || 0) + 1; else J.limpos = 0; J.qcap = q; if (J.limpos >= 3 && vento() < 3 && (J.idade3 || 8) > 6) J.sobeV = 1; } c0(n, op); }; }

/* ---------- O que se vê ---------- */
export function pintaLuta() {
  if (!M || !so()) return; const L = M.luis, t = relogio; if (JUSTO.forte > 0 && !M.parado) { const X = L.x * U, Y = FX.H(L.x, L.y), Z = L.y * U, k = Math.min(1, JUSTO.forte * 2); brilho(X, Y + 0.95, Z, 1.6 + Math.sin(t * 16) * 0.12, '#ffe27a', 0.5 * k); FX.mantas.anel(FX.H, L.x, L.y, 26 + Math.sin(t * 12) * 2, 7, { cor: '#ffc022', cor2: '#fff6c9', op: 0.85 * k }); }
  for (const m of M.monstros) if (m.velho9 && !m.morto && !(m.nasce > 0)) FX.mantas.anel(FX.H, m.x, m.y, m.r + 8, 5, { cor: '#8fe05a', cor2: '#d6ffe0', op: 0.6 }); void G;
}
const TX = ['Just in time!', 'The wind has dropped.', 'Next time, that blow will warn you sooner.', 'Enemies get caught in the traps too!', 'Dodge at the last moment! Time slows down, and your next blow is stronger.', 'Last wave!', 'Breeze', 'Wind', 'Thunder', 'The blows are a little stronger, and they warn you for less time.', 'The blows warn you for less time, and more enemies attack at once.', 'You can change back in the Settings.', 'I want more!', 'This is fine', 'Strength', 'Look, an old acquaintance! Now it falls in no time.'];
window.LUTA3 = { vento, VENTOS, BATE, AVISA, TETO, perigo, JUSTO, ENSINA, qual9, poeChao, passaLuta, textos9: () => [...TX, ...Object.values(ENSINA).map(q => q[1]), ...[2, 3].map(k => `Wave ${k} of 3!`)].map(t => [t, '', 0, 1]).concat([['This wind is too weak for you. Want more?', 'azrakh', 0, 1]]), get caiu() { return caiu9(); } }; void el;
