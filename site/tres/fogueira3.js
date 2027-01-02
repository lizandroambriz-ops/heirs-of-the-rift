/* =====================================================================
   A FOGUEIRA DAS HISTÓRIAS: o que há para fazer depois da história, para sempre.
   Uma fenda abre-se onde o mundo se esquece de como uma história continua.
   Fecha-se descobrindo.
     - Ao fim da tarde há uma fogueira no largo, com três lanternas acesas.
       Cada lanterna é uma história: uma cara, uma ilha e um desenho.
       Nunca acabam o prazo, nunca piscam, nunca pedem nada.
     - Uma história é: quem pede (seis pessoas), o que a parou (luta, coisas
       perdidas, corrida ou gruta), onde (oito ilhas), e uma surpresa
       (armadilhas, gelo, noite ou três ondas).
     - No fim, três contas acabam a história. Uma lanterna traz o que está na
       hora de voltar, outra a próxima estrela, outra um sítio novo.
     - Duas seguidas nunca são parecidas: muda quem pede, o que é e onde é.
     - Cada história acabada deixa uma lanterna acesa na árvore.
     - No fim há sempre um «por hoje é tudo», e «Sair» vem primeiro.
   J.fog = { l: [lanternas], h: a que se está a fazer, u: a última, n: quantas já se acabaram,
             c: {par: vezes}, z: {nome: última vez}, i: {nome: frase}, v: [conta a repetir, na história], o: [perguntas falhadas] }
   lanterna = { q: quem, t: o que é, s: ilha, w: surpresa, k: volta | estrela | novo, a, b: frases }
   h.f: 0 = a caminho, 1 = falta acabar com as contas
   ===================================================================== */
import { G, TAU, lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { ECRA } from './motor3.js';
import { FORMAS, materialCor, COR_MUNDO } from './formas.js';
import { TEMAS as T3 } from './ceu.js';
import { SITIOS3 } from './mundo3.js';
import { ARENA, ILHAS, universo } from './ilhas3.js';
import { brilho, fogo9 } from './cinema3.js';
import { rotulo } from './sobre.js';
import { grao3 } from './efeitos3.js';
import { DIA, noiteDe } from './dia3.js';
import { cena, podeCena, CENA } from './cena3.js';
import { VOO, aterra, saiVoo } from './voo3.js';
import { chavesDe } from './ceu3.js';
import { poeChao } from './luta3.js';
import { alvo, contaL } from './medida3.js';
import { FALAS31, PERG31 } from './livro3dados.js';
import { MAT31, faixa } from './licoes31.js';
import { comeca9, ficha9, POCAS6 } from './cascas3.js';
import { ESTRELAS9, paraHistoria, mem, hoje9, ULT9 } from './memoria3.js';

const el = id => document.getElementById(id), so = () => !DOIS && !(typeof REDE !== 'undefined' && REDE && REDE.sala), um9 = l => l[Math.floor(Math.random() * l.length)];

/* ---------- Quem, o quê, onde e a surpresa ---------- */
export const QUEM = {
  baraoB: ['Eu contava uma história ao meu irmão, e já não me lembro do fim.', 'As batatas estão ao lume. Há tempo para mais uma história!'],
  conde: ['Ouvi metade de uma história, lá no ninho. Quero saber o resto.', 'Dantes, eu estragava histórias. Agora quero ajudar a acabá-las.'],
  princesa: ['Encontrei um livro sem a última página. Vamos procurá-la?', 'A poção está pronta. Só falta saber como a história acaba!'],
  darian: ['Aposto que esta acaba numa grande aventura. Vai lá ver!', 'O meu martelo não chega tão alto. Mas tu chegas!'],
  menina: ['Sonhei com uma ilha cinzenta. O que é que aconteceu depois?', 'Conta-me o fim! Assim não consigo dormir.'],
  /* depois do Livro 3 também perguntam a Cópia e a menina sem nome */ copia: [FALAS31['F3.1'][1], FALAS31['F3.1'][1]], rainha: [FALAS31['F3.3'][1], FALAS31['F3.3'][1]],
  avo: ['A minha avó contava-me esta à volta da fogueira. Falta-me o fim.', 'As histórias são como as sementes: é preciso cuidar delas.'],
};
export const TROCA = {
  luta: ['Abriu-se lá uma fenda pequena, e os monstros não deixam ninguém passar.', 'Alguém ficou a guardar o caminho. A história parou ali.'],
  busca: ['O vento levou três páginas. Andam a voar à volta da ilha!', 'Perderam-se três lanternas no céu, mesmo ao pé da ilha.'],
  corrida: ['O fim da história foge de quem voa devagar. Passa em todas as argolas!', 'O sino da ilha vai tocar. Passa nas argolas antes dele!'],
  gruta: ['A resposta está escondida no fundo da gruta.', 'Lá dentro há portas que só se abrem a quem pensa.'],
};
const DESENHO = {
  luta: '<path d="M6 30L24 10L30 6L28 13L10 33Z" fill="#dfe8f5" stroke="#1c1320" stroke-width="2.4"/><path d="M30 30L12 10L6 6L8 13L26 33Z" fill="#ffffff" stroke="#1c1320" stroke-width="2.4"/><path d="M4 26l8 8M32 26l-8 8" stroke="#c9841f" stroke-width="4" stroke-linecap="round"/>',
  busca: '<circle cx="15" cy="15" r="9.5" fill="#bfeaff" stroke="#1c1320" stroke-width="2.6"/><path d="M22 22L32 32" stroke="#1c1320" stroke-width="7" stroke-linecap="round"/><path d="M22.5 22.5L31.5 31.5" stroke="#c9841f" stroke-width="3.6" stroke-linecap="round"/>',
  corrida: '<circle cx="18" cy="18" r="12" fill="none" stroke="#1c1320" stroke-width="8"/><circle cx="18" cy="18" r="12" fill="none" stroke="#ffc22e" stroke-width="4"/>',
  gruta: '<path d="M3 33C3 14 10 5 18 5S33 14 33 33Z" fill="#8a7a9c" stroke="#1c1320" stroke-width="2.6" stroke-linejoin="round"/><path d="M11 33C11 21 14 16 18 16S25 21 25 33Z" fill="#1c1320"/><circle cx="18" cy="25" r="2.6" fill="#ffe27a"/>',
};
/* as oito ilhas: [cor do chão, cor do caminho, quem lá anda] */
export const ONDE = {
  fImbondeiro: ['#b89a4a', '#8a6a3a', ['javali', 'aguia', 'espectro']], fCogumelo: ['#6fae5c', '#7a5a8a', ['cogumelo', 'gosma', 'olho']], fTambor: ['#a8b058', '#8a4a3a', ['diabrete', 'morcego', 'cavaleiro']], fCipo: ['#4f9a4c', '#5a4a34', ['aguia', 'javali', 'cogumelo']],
  fAreia: ['#d8b468', '#a8763c', ['faca', 'olho', 'diabrete']], fNavio: ['#d8c48c', '#8a6a4a', ['faca', 'morcego', 'espectro']], fColmeia: ['#c8a83c', '#8a5a1a', ['diabrete', 'aguia', 'gosma']], fMetal: ['#7a84a0', '#4a4a64', ['cavaleiro', 'espectro', 'olho']],
};
/* que surpresas cabem em cada uma */
export const SURPRESA = { luta: ['armadilhas', 'gelo', 'noite', 'ondas', 'cascas', 'espelho'], busca: ['ondas', 'noite'], corrida: ['noite', 'ondas'], gruta: ['gelo', 'armadilhas', 'ondas', 'noite'] };
/* o que o Livro 3 traz: só aparece a quem o acabou */
const L3 = () => !!(J && J.feitos && J.feitos.cap40), SO3 = /*SD*/ ['copia', 'rainha', 'cascas', 'espelho'], FIM9 = { copia: FALAS31['F3.2'][1], rainha: FALAS31['F3.4'][1] }, ha9 = l => (L3() ? l : l.filter(x => !SO3.includes(x)));
const TIPOS = ['volta', 'estrela', 'novo'], ACABOU = 'Por hoje é tudo. Amanhã há mais.', nomeI = s => ARENA[s].I.nome, temF = () => !!(J && J.livro && !J.extra && J.feitos && J.feitos.cap30 && so());

/* ---------- As três lanternas ---------- */
export function fog() { if (!J.fog || !J.fog.l) J.fog = { l: [], h: null, u: null, n: 0, c: {}, z: {}, i: {}, v: [], o: [], x: 0 }; return J.fog; }
/* o menos visto primeiro; entre iguais, à sorte */
const menos = (F, l, vale = () => 0) => { const p = l.map(k => [k, vale(k) * 1e5 + (F.z[k] || 0)]), m = Math.min(...p.map(q => q[1])); return um9(p.filter(q => q[1] === m))[0]; };
function nova(F) {
  const ja = F.u ? [...F.l, F.u] : F.l, livre9 = (l, k) => { const r = l.filter(x => !ja.some(q => q[k] === x)); return r.length ? r : l.filter(x => !F.u || F.u[k] !== x); };
  const t = menos(F, livre9(Object.keys(TROCA), 't')), s = menos(F, livre9(Object.keys(ONDE), 's'), k => F.c[t + k] || 0), q = menos(F, livre9(ha9(Object.keys(QUEM)), 'q')), w = menos(F, ha9(SURPRESA[t]).map(x => t + '.' + x)).split('.')[1], k = TIPOS.find(x => !F.l.some(o => o.k === x)) || 'estrela';
  F.x++; F.c[t + s] = (F.c[t + s] || 0) + 1; for (const o of [t, s, q, t + '.' + w]) F.z[o] = F.x; const vez = o => { const v = (F.i[o] || 0) % 2; F.i[o] = v + 1; return v; }; return { q, t, s, w, k, a: vez(q), b: vez(t) };
}
export function enche() { const F = fog(); while (F.l.length < 3) F.l.push(nova(F)); return F.l; }

/* ---------- O sítio, no largo ---------- */
export const LAR = { x: 4, y: 82, M: null }; let perto9 = 0;
/* no meio do largo, entre o poço e o caminho do portão: nada tapa a vista */
const noLargo = () => !!M && M.i < 0 && !M.lugar && !M.academia && !M.mem && !M.cela;
function monta9() { if (LAR.M === M) return; LAR.M = M; const { x, y } = LAR; for (const [dx, dy, r] of [[0, 0, 24], [-88, -52, 20], [-52, 26, 15], [54, 24, 13]]) M.obst.push({ x: x + dx, y: y + dy, r, tipo: 'nada', fog: 1 }); }
const SITIO = m => {
  /* um tronco para sentar, pedras e uma cadeira vazia */ m.rolo([-1.95, 0.24, 0.45], [-0.95, 0.24, 1.25], 0.22, ['#7a5238', '#a87850'], { s: 9 }).cil(-1.97, 0.24, 0.43, 0.2, 0.04, '#e0b484', { r: [0, 0.9, Math.PI / 2], s: 10 }); m.rolo([-0.5, 0.2, 1.75], [0.6, 0.2, 1.75], 0.2, ['#6b4a34', '#94683f'], { s: 9 });
  m.em([1.55, 0, 0.72], [0, -2.0, 0], 1, q => { q.cx(0, 0.42, 0, 0.56, 0.07, 0.52, '#a4663a'); for (const [x, z] of [[-0.23, -0.2], [0.23, -0.2], [-0.23, 0.2], [0.23, 0.2]]) q.cil(x, 0.21, z, 0.04, 0.42, '#7a4a35', { s: 6 }); for (const x of [-0.23, 0.23]) q.cil(x, 0.78, -0.22, 0.04, 0.74, '#7a4a35', { s: 6 }); for (const y of [0.72, 0.9, 1.08]) q.cx(0, y, -0.22, 0.5, 0.1, 0.05, '#c98a5a'); });
  /* os dois paus e a corda das lanternas */ for (const x of [-1.9, 1.9]) m.cil(x, 0.95, -1.35, 0.07, 1.9, ['#6b4432', '#8a5c3e'], { s: 7 }).esf(x, 1.95, -1.35, 0.11, '#ffc22e'); let p = null; for (let i = 0; i <= 10; i++) { const f = i / 10, q = [lerp(-1.9, 1.9, f), 1.86 - Math.sin(f * Math.PI) * 0.16, -1.35]; if (p) m.rolo(p, q, 0.022, '#e8d2a0', { fino: 1 }); p = q; }
}, ARV = [-2.15, -1.3], ARVORE = m => { let p = [0, 0, 0]; for (let i = 1; i < 5; i++) { const q = [Math.sin(i * 1.3) * 0.12, i * 0.55, Math.cos(i * 1.1) * 0.1]; m.rolo(p, q, 0.27 - i * 0.035, ['#6a4a36', '#94704e'], { s: 9 }); p = q; } for (const [x, y, z, r] of [[0, 2.9, 0, 1.0], [-0.72, 2.55, 0.15, 0.72], [0.74, 2.6, 0.1, 0.74], [0.1, 3.5, -0.1, 0.72], [0, 2.5, 0.55, 0.62]]) m.esf(x, y, z, [r, r * 0.84, r], ['#2f6f4a', '#5fae5c']); };
const LANT = (on, c = '#ffd27a') => m => { m.cil(0, 0.2, 0, 0.022, 0.16, '#5a3d33', { s: 5 }).cil(0, 0.1, 0, 0.11, 0.05, '#7a4a35', { s: 8 }).cil(0, -0.06, 0, 0.13, 0.28, on ? c : '#8f8a98', { s: 8, k: 1.1, ...(on ? { luz: 1, fino: 1 } : {}) }).cil(0, -0.22, 0, 0.12, 0.05, '#7a4a35', { s: 8 }); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.5; m.rolo([Math.cos(a) * 0.14, 0.08, Math.sin(a) * 0.14], [Math.cos(a) * 0.13, -0.2, Math.sin(a) * 0.13], 0.014, '#5a3d33'); } }, LA1 = LANT(1), LA2 = LANT(1, '#fff0b0');
/* onde fica a lanterna número i, na copa */
const naCopa = i => { const a = i * 2.39996, r = Math.sqrt(((i * 0.618) % 1) * 0.9 + 0.1), h = 2.15 + ((i * 0.377) % 1) * 1.45; return [Math.cos(a) * r * 1.35, h, Math.sin(a) * r * 1.1 + 0.25]; };
const SUB = { i: -1, k: 0 };
export function pintaFogo() {
  if (!temF() || !noLargo() || !J.fog || LAR.M !== M || (CENA.on && CENA.M === M && !CENA.fog9 && Math.hypot(CENA.olha.x - LAR.x * U, CENA.olha.z - LAR.y * U) > 9)) return; const F = FX.F, t = relogio, X = LAR.x * U, Z = LAR.y * U, Y = FX.H(LAR.x, LAR.y), c = G.camara.position; if (Math.hypot(c.x - X, c.z - Z) > 40) return; const n = lim(DIA.n * 1.6, 0, 1), F9 = J.fog;
  F.usa('fog.sitio', SITIO, X, Y, Z, 0, 1, { tinta: 0.028, fura: 1 }); F.usa('fog.arvore', ARVORE, X + ARV[0], Y, Z + ARV[1], 0, 1, { tinta: 0.035, fura: 1 }); fogo9(X, Y, Z, t, 0.62 + 0.4 * n); brilho(X, Y + 0.7, Z + 0.2, 1.9 + 1.9 * n + Math.sin(t * 9) * 0.12, '#ff9a3c', 0.24 + 0.3 * n); F.veu(X, Y + 0.05, Z, 3.4, '#ffb04a', 0.1 + 0.16 * n, 0.1); F.sombra(X + ARV[0], Y, Z + ARV[1], 1.3, 0.3);
  if (CENA.n9 === undefined || !CENA.on) for (let i = 0; i < F9.l.length; i++) lant9(i, X, Y, Z, t, 1);
  const q = Math.min(90, F9.n - (CENA.on && SUB.i >= 0 ? 1 : 0)); for (let i = 0; i < q; i++) { const [x, y, z] = naCopa(i), px = X + ARV[0] + x, py = Y + y, pz = Z + ARV[1] + z; F.usa('fog.la2', LA2, px, py, pz, i, 0.5, { tinta: 0.016, sombra: false }); if (n > 0.3) brilho(px, py, pz + 0.05, 0.5, '#ffd27a', 0.5 * n); }
  if (!CENA.on && !M.raide) { const L = M.luis, d = Math.hypot(L.x - LAR.x, L.y - LAR.y); if (d < 250) { rotulo('Fogueira das Histórias', LAR.x, LAR.y + 40, 0.1, 16, '#ffe27a'); if (F9.n) rotulo(F9.n > 1 ? `${F9.n} histórias` : 'Uma história', LAR.x + ARV[0] / U, LAR.y + ARV[1] / U, 4.2, 15, '#ffffff'); } }
}
const lant9 = (i, X, Y, Z, t, k) => { const x = X + (i - 1) * 1.15, y = Y + 1.56 - (i === 1 ? 0.06 : 0) + Math.sin(t * 1.3 + i) * 0.015, z = Z - 1.33; FX.F.usa('fog.la1', LA1, x, y, z, Math.sin(t * 0.7 + i) * 0.3, k, { tinta: 0.022, sombra: false }); brilho(x, y, z + 0.1, 0.95, '#ffc860', 0.42 + 0.06 * Math.sin(t * 5 + i * 2)); };

/* ---------- A cada passo ---------- */
let calma9 = 0;
export function passaFogo(dt) {
  if (!temF() || !noLargo()) { perto9 = 0; if (DIA.forca !== null && !DIA.voo && DIA.fog) { DIA.forca = null; DIA.fog = 0; } return; } monta9(); if (!J.fog || !J.fog.l.length) { fog(); enche(); } const L = M.luis, d = Math.hypot(L.x - LAR.x, L.y - LAR.y);
  /* quem abre as lanternas encontra o fim da tarde, até se ir embora */
  perto9 = (perto9 && d < 420 && !M.raide && !M.ataque9) || (CENA.on && CENA.fog9) ? 1 : 0; if (perto9) { DIA.forca = Math.max(0.56, noiteDe(J.tempo)); DIA.fog = 1; } else if (DIA.fog) { DIA.forca = null; DIA.fog = 0; }
  if (M.raide || M.ataque9 || M.peleja || M.chefe || !podeCena() || (window.ESTRADA3 && ESTRADA3.EST.on) || (window.RITMO3 && RITMO3.RAD.q) || (J.mem && J.mem.a && J.mem.a.length) || L.dragao > 0) { calma9 = 0; return; } if ((calma9 += dt) < 1.2) return;
  const F = J.fog; if (!J.feitos.viuFogo) { if (capAgora() && (SAGA3.saga().v || SAGA3.saga().r || SAGA3.saga().f)) return; calma9 = 0; J.feitos.viuFogo = 1; guarda(); cenaAcende(); return; }
  if (F.h && F.h.f === 1 && d < 260) { calma9 = 0; perguntas(); }
}
/* o herói vê as cenas de lado, sem tapar a fogueira */
const aoLado = () => Object.assign(M.luis, { x: LAR.x + 50, y: LAR.y + 58, vx: 0, vy: 0, dx: -0.75, dy: -0.66 });
/* a primeira vez: o dia acaba, a fogueira pega, e as três lanternas acendem uma a uma */
function cenaAcende() {
  const X = LAR.x * U, Z = LAR.y * U, Y = FX.H(LAR.x, LAR.y), de = () => { CENA.fog9 = 0; CENA.n9 = undefined; }, p9 = (f, t) => { const q = CENA.tt; for (let i = 0; i < 3; i++) if (q > 1.3 + i * 0.5) { lant9(i, X, Y, Z, t, 1); if (SUB.k <= i) { SUB.k = i + 1; Som.toca('moeda', i + 1); } } }; SUB.k = 0; aoLado();
  cena([{ s: 3.4 / 0.66, corta: 1, fov: 46, r: 0, som: 'grande', faz() { CENA.fog9 = 1; CENA.n9 = 1; }, de: f => [X + lerp(1.6, 0.2, f), Y + lerp(3.0, 1.9, f), Z + lerp(8.2, 5.6, f)], para: () => [X, Y + 1.15, Z - 0.5], pinta: p9 }, { s: 2.2 / 0.66, corta: 0, desliza: 0.8, fov: 46, r: 0, tit: 'A Fogueira das Histórias', sub: 'Três lanternas, três histórias.', som: 'evolui', de: f => [X + 0.2, Y + 2.3, Z + lerp(5.8, 6.6, f)], para: () => [X, Y + 1.5, Z - 0.5], pinta: p9 }], { fim: () => { de(); dica('Vai à fogueira e escolhe uma lanterna.', 7); } });
}

/* ---------- Escolher ---------- */
{ const c0 = contextoVila; contextoVila = op => { c0(op); if (temF() && LAR.M === M && J.fog && J.feitos.viuFogo) op.push([Math.hypot(LAR.x - M.luis.x, LAR.y - M.luis.y) - 112, 'Histórias', { t: 'fogueira' }]); }; }
{ const i0 = interage; interage = () => { if (!M.parado && temF() && noLargo()) { contexto(); if (M.contexto && M.contexto.t === 'fogueira') { Som.toca('toque'); largaTudo(); cartaFogo(); return true; } } return i0(); }; }
const sg9 = t => `<svg viewBox="0 0 36 36" aria-hidden="true">${DESENHO[t]}</svg>`;
export function cartaFogo() {
  const F = fog(), l = enche(), h = F.h; M.parado = 'carta'; perto9 = 1; const naoSaga = !(SAGA3.naSaga() && (SAGA3.saga().v || SAGA3.saga().r));
  abre({ titulo: 'A Fogueira das Histórias', corpo: `<p>${h ? 'Esta história está a meio.' : 'Escolhe uma lanterna.'}</p><div class="fogL">${l.map((q, i) => `<button type="button" data-i="${i}" class="${h && h.q === q.q && h.t === q.t ? 'on' : ''}" aria-label="${GENTE9(q.q)}. ${nomeI(q.s)}"><canvas width="200" height="180"></canvas>${sg9(q.t)}<b>${nomeI(q.s)}</b></button>`).join('')}</div>`, botoes: [['Agora não', () => segue(), 'outro']] });
  [...el('cartao').querySelectorAll('.fogL button')].forEach((b, i) => { pintaEm(b.querySelector('canvas'), () => (SO3.includes(l[i].q) ? VOZES[l[i].q].fn(1, { ...VOZES[l[i].q].o(), ox: 0.2, oy: 0, vira: 1, humor: 'feliz' }) : gente(1, { quem: l[i].q, ox: 0.2, oy: 0, vira: 1, humor: 'feliz' })), 3.2, 100, 172); b.onclick = () => { if (!naoSaga) { fecha(); segue(); dica('Acaba primeiro o que estás a fazer na história.', 5); return; } Som.toca('evolui'); comeca(i); }; });
}
const GENTE9 = q => (VOZES[q] && VOZES[q].nome) || q;
export function comeca(i) {
  const F = fog(), q = F.l[i], h = F.h && F.h.q === q.q && F.h.t === q.t ? F.h : null; fecha(); segue(); if (h && h.f === 1) { perguntas(); return; } F.h = { ...q, f: 0, g: 0 }; guarda(); const ja = !!h;
  const parte = () => { M.parado = 'carta'; abre({ titulo: nomeI(q.s), corpo: '<canvas class="retrato" id="cRetrato" width="440" height="300"></canvas>', botoes: [['Voar!', () => { segue(); if (window.VOAR3) VOAR3(); }], ['Escolher arma e poderes', () => cartaMochila(parte), 'outro'], ['Ainda não', () => segue(), 'outro']] }); pintaEm(el('cRetrato'), () => dragaoLuis(1, { el: J.corD, rei: J.rei, humor: 'calmo', ox: 0.4, oy: 0, vira: 1 }), 4, 220, 270); };
  if (ja) parte(); else fala([[q.q, QUEM[q.q][q.a]], [q.q, TROCA[q.t][q.b]]], parte);
}

/* ---------- No céu ---------- */
const H9 = () => (temF() && J.fog && J.fog.h && J.fog.h.f === 0 && !(SAGA3.naSaga() && (SAGA3.saga().v || SAGA3.saga().r)) ? J.fog.h : null), lugar9 = h => ARENA[h.s];
let CUR = null;
/* nove argolas à volta da ilha. Com as três ondas, há guardas a meio */
export function corrida() {
  const h = H9(); if (!h || h.t !== 'corrida') return null; if (CUR && CUR.s === h.s) return CUR; const E = lugar9(h), I = E.I, R = I.R + 20, a0 = Math.atan2(-I.x, -I.z), l = []; for (let j = 0; j < 9; j++) { const a = a0 + j * 0.66, r = R + Math.sin(j * 1.9) * 5, x = I.x + Math.sin(a) * r, z = I.z + Math.cos(a) * r; l.push({ x, z, y: lim(Math.max(VOO.chao(x, z, 90) + 6, E.y - 2 + Math.sin(j * 1.15) * 5), 7, 62) }); }
  let c = 0; l.forEach((q, j) => { const A = l[Math.max(0, j - 1)], B = l[Math.min(8, j + 1)]; q.yaw = Math.atan2(B.x - A.x, B.z - A.z); if (j) c += Math.hypot(q.x - A.x, q.y - A.y, q.z - A.z); }); CUR = { k: 'fog', s: h.s, l, c: c * 1.12, fog: 1, passa: h.w === 'ondas' ? q => { if ((q.j === 3 || q.j === 6) && q.g9 !== q.j) { q.g9 = q.j; bando9(2); } } : null }; return CUR;
}
const bando9 = n => { const P = VOO.p; for (let i = 0; i < n; i++) VOO.nasce9('ave', { esp: um9(['morcego', 'aguia', 'diabrete']), n: Math.max(1, Math.round(VOO.n * (0.5 + Math.random() * 0.3))), x: P.x + Math.sin(P.yaw + (i - 0.5) * 0.5) * 34, z: P.z + Math.cos(P.yaw + (i - 0.5) * 0.5) * 34, y: Math.max(10, P.y + 2 * i), r: 1.2, alto: 2.4, vel: 7.4, fase: i * 2 }); };
export const gruta = id => { const h = H9(); return h && h.t === 'gruta' && h.s === id ? { passeio: true, des: { n: 1 }, fog: h.w, rota: [{ gelo: 'gelo', armadilhas: 'fogo', ondas: 'tempestade', noite: 'poco' }[h.w]] } : null; };
export function seta(P) {
  const h = H9(); if (!h) return null; const E = lugar9(h); if (h.t === 'corrida') { const o = corrida().l[0]; return [o.x, o.y, o.z, '#ffd84a', 'história']; }
  if (h.t === 'busca' && P && Math.hypot(E.I.x - P.x, E.I.z - P.z) < 70) { const q = chavesDe(E).map((c, k) => [c, k]).filter(([, k]) => !(h.g >> k & 1)).sort((a, b) => Math.hypot(a[0][0] - P.x, a[0][2] - P.z) - Math.hypot(b[0][0] - P.x, b[0][2] - P.z))[0]; if (q) return [q[0][0], q[0][1], q[0][2], '#ffd84a', 'história']; } return [E.x, E.y, E.z, '#ffd84a', 'história'];
}
const DIZ9 = { cascas: 'Há cascas de cor! Pisa as poças.', espelho: 'Uma sombra sem candeeiro! Vira os espelhos.', noite: 'Ficou de noite! Segue as luzes.', ondas: 'Cuidado: vêm inimigos em três ondas!', gelo: 'O chão é de gelo. Escorrega!', armadilhas: 'Há armadilhas no chão. Olha antes de andar!', volta: 'Conseguiste! Volta à fogueira.', uma: 'Falta uma!', duas: 'Faltam duas!' };
export function passoVoo(P, dt) {
  const h = H9(); if (!h) { if (DIA.voo) DIA.forca = 0; return; } if (VOO.dicas < 2) VOO.dicas = 2; const E = lugar9(h), d = Math.hypot(E.I.x - P.x, E.I.z - P.z);
  /* a noite cai quando se chega perto */ if (h.w === 'noite' && d < 85 && !DIA.voo) { DIA.voo = 1; DIA.f = -1; DIA.forca = 1; VOO.noite9 = 1; VOO.noiteD = 0; } if (VOO.noite9 && !VOO.noiteD && !(VOO.dicaT > 0)) { VOO.noiteD = 1; VOO.dica9(DIZ9.noite, 4); }
  if (VOO.missao || VOO.prova) return;
  if (h.t === 'luta' && d < E.I.R + 20 && Math.abs(P.y - E.y) < 34 && VOO.t > 2) { pousaLuta(); return; }
  if (h.t === 'busca') chavesDe(E).forEach(([x, y, z], k) => { if (h.g >> k & 1 || Math.hypot(x - P.x, y - P.y - 0.9, z - P.z) > 4) return; h.g |= 1 << k; const f = 3 - [0, 1, 2].filter(j => h.g >> j & 1).length; Som.toca('chave'); for (let i = 0; i < 30; i++) grao3(x, y, z, Math.random() * 7 - 2, 1, 0.2, i % 2 ? '#ffd84a' : '#ffffff', 4); guardaSe(); if (!f) { feito(); return; } VOO.dica9(f > 1 ? DIZ9.duas : DIZ9.uma, 3); if (h.w === 'ondas') bando9(f > 1 ? 2 : 3); });
}
const PAGINA = m => { m.cx(0, 0, 0, 0.9, 1.2, 0.05, '#fff6dc').cx(0, 0, 0.03, 0.72, 0.06, 0.03, '#b09a7a', { fino: 1 }); for (const y of [0.34, 0.18, -0.18, -0.34]) m.cx(0, y, 0.03, 0.66, 0.05, 0.03, '#b09a7a', { fino: 1 }); };
/* a fenda pequena por cima da ilha, e o que se perdeu à volta dela */
export function pintaVoo(c, t) {
  const h = H9(); if (!h) return; const F = FX.F, E = lugar9(h), I = E.I, d = Math.hypot(I.x - c.x, I.z - c.z); if (d > 260) return; const y = E.y + 9; F.veu(I.x, y, I.z, 4.4 + Math.sin(t * 2) * 0.3, '#ff2e7e', 0.3); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.8, r = 2.6 + Math.sin(t * 3 + i) * 0.5; F.gota(I.x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r, I.z, 0.34, i % 2 ? '#ff7ab8' : '#8a5cd0'); } F.gota(I.x, y, I.z, 1.15, '#2a0a2c', 2.3);
  if (h.t === 'busca') chavesDe(E).forEach(([x, y2, z], k) => { if (h.g >> k & 1) return; const Y = y2 + Math.sin(t * 1.6 + k * 2) * 0.4; if (h.b) F.usa('fog.la1', LA1, x, Y, z, t + k, 5, { tinta: 0.06, sombra: false }); else F.usa('fog.pag', PAGINA, x, Y, z, t * 1.2 + k, 1.7, { tinta: 0.05, sombra: false, rz: Math.sin(t * 2 + k) * 0.3 }); F.veu(x, Y, z, 2.8 + Math.sin(t * 3 + k) * 0.2, '#ffd84a', 0.28); });
}
/* acabou o que parava a história: volta-se à fogueira */
export function feito() {
  const F = J && J.fog, h = F && F.h; if (!h || h.f) return; h.f = 1; h.g = 0; CUR = null; guarda(); if (estado !== 'voo') return; VOO.l = []; VOO.tiros = []; VOO.dica9(DIZ9.volta, 4); Som.toca('certo'); const vai = () => { if (estado !== 'voo') return; if (VOO.fase) { setTimeout(vai, 500); return; } noiteFora(); aterra({ x: LAR.x + 30, y: LAR.y + 108 }, () => {}); }; setTimeout(vai, 2000);
}
const noiteFora = () => { if (DIA.voo) { DIA.voo = 0; DIA.forca = null; } VOO.noite9 = 0; };
{ const c0 = vaiVila; vaiVila = (...a) => { noiteFora(); return c0(...a); }; const s0 = vaiCapa; vaiCapa = (...a) => { noiteFora(); DIA.forca = null; DIA.fog = 0; return s0(...a); }; }

/* ---------- A luta na ilha ---------- */
function campo(h) {
  const noite = h.w === 'noite', k = noite ? 'ilhaN' : 'ilhaF', [c, c2] = ONDE[h.s], A9 = SAGA3.SA.arena;
  if (!SITIOS3.ilhaF) for (const q of ['ilhaF', 'ilhaN']) { LUGAR[q] = { ...LUGAR.campo, nome: '' }; TEMAS[q] = { ...TEMAS.campo }; SITIOS3[q] = { ...SITIOS3.campo, quadro(t, dt, V, Fz, ve) { FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * 0.84, 6, { ry: A9.r * 0.8, cor: '#ffb04a', cor2: '#fff6c9', op: 0.6, y: 0.04 }); if (q === 'ilhaN') for (const m of M.monstros) if (!m.morto && !m.aliado && !(m.nasce > 0)) { const x = m.x * U, z = m.y * U, y = FX.H(m.x, m.y) + (m.alt || 0) * U; brilho(x, y + 0.7, z + 0.1, 1.5, '#ff7a5a', 0.42); } const L = M.luis; if (q === 'ilhaN') { brilho(L.x * U, FX.H(L.x, L.y) + 0.8, L.y * U, 2.6, '#ffd890', 0.3); FX.F.veu(L.x * U, FX.H(L.x, L.y) + 0.05, L.y * U, 3.6, '#ffd890', 0.16, 0.1); } void t; void dt; void V; void Fz; void ve; } }; }
  const base = noite ? { ceu: ['#070a22', '#1a2450', '#3a4a86'], hemi: ['#8fa4ea', '#2a2650', 1.05], sol: ['#a8bcff', 0.95, [-0.5, 0.9, 0.4]], nevoa: ['#121a3e', 7, 26], mar: ['#0c1638', '#1a2c5c', '#5a6cb0'], borda: '#9fb4ff' } : { ceu: ['#3a4ca8', '#ee8a5e', '#ffd08a'], hemi: ['#ffe2c8', '#7a5a6e', 1.6], sol: ['#ffc080', 2.3, [-0.6, 0.8, 0.4]], nevoa: ['#d8906e', 22, 70], mar: ['#2f5a9c', '#d8886c', '#ffe4c0'], borda: '#ffdcae' };
  T3[k] = { ...T3.campo, ...base, chao: [c, c, c], trilho: [c2, c2] }; LUGAR[k].nome = nomeI(h.s);
  const m = criarLugar(k, { A: 440, B: 410, semente: 300 + Object.keys(ONDE).indexOf(h.s) * 7, entrada: { x: 0, y: 290 }, saida: { x: -150, y: 306 }, dz: 7, pele: 'raizes', enf: 'ruina', nEnf: 40, limpo: A9, pessoas: [] }); if (h.w === 'gelo') poeChao(m, 'gelo', 3, A9); if (h.w === 'armadilhas') poeChao(m, ['espinhos', 'trovao', 'geiser', 'lamina'][J.fog.n % 4], 4, A9); return m;
}
const bicho = (h, i) => { const l = ONDE[h.s][2], esp = l[i % l.length], C = CORPOS[esp]; return { esp, nome: '', nivel: Math.max(1, meuNivel() - 3), vida: lim(C.vida, 8, 17) * 1.35, murro: 0.62, golpes: C.golpes, perto: C.perto, r: C.r }; };
function pousaLuta() { noiteFora(); saiVoo(); estado = 'jogo'; mostra('hud'); largaTudo(); Som.toca('aterra'); lutaF(); }
export function lutaF() {
  const h = J.fog.h; if (!h) return; if (h.w === 'espelho' && window.LIVRO3) { LIVRO3.luzF(() => { M.parado = null; feito(); voltaF(); }, lutaF); dica(DIZ9.espelho, 4.5); return; } campo(h); mostraLugar(); if (h.w === 'cascas') { lutaCor(h); return; } const grupo9 = (n, i0) => Array.from({ length: n }, (_, i) => bicho(h, i + i0)), tres = h.w === 'ondas'; if (DIZ9[h.w]) dica(DIZ9[h.w], 4.5);
  comecaPeleja({ lugar: SAGA3.SA.arena, nossos: [], deles: grupo9(tres ? 3 : 4, 0), ondas: tres ? [grupo9(4, 1), grupo9(5, 2)] : [], max: 4, tentou: J.feitos.tentouF || 0, vence() { J.feitos.tentouF = 0; ganha('forca', 20); J.moedas += 20; M.parado = null; feito(); voltaF(); }, perde() { J.feitos.tentouF = (J.feitos.tentouF || 0) + 1; guarda(); cartaQuaseL('Foi por pouco! Eles já estão cansados.', () => {}, lutaF); } });
}
/* a ilha com cascas: primeiro as que uma poça resolve, depois as que pedem mistura */
function lutaCor(h) {
  const A = SAGA3.SA.arena, l = ONDE[h.s][2], f = (i, c) => ficha9(`${l[i % l.length]}:${c}`, -4), n = J.fog.n, [a, b, c] = baralha(/*SD*/ ['l', 'g', 'r']), [d, e] = baralha(/*SD*/ ['z', 'v', 'y']), g1 = [f(0, a), f(1, a), f(2, b)], g2 = [f(n, d), f(n, d), f(n + 1, c), f(n + 2, e)]; comeca9({ arena: A, cap: 41, pocas: POCAS6, fichas: [...g1, ...g2] }); dica(DIZ9.cascas, 4.5);
  comecaPeleja({ lugar: A, nossos: [], deles: g1, ondas: [g2], max: 3, tentou: J.feitos.tentouF || 0, vence() { J.feitos.tentouF = 0; ganha('forca', 20); J.moedas += 20; M.parado = null; feito(); voltaF(); }, perde() { J.feitos.tentouF = (J.feitos.tentouF || 0) + 1; guarda(); cartaQuaseL('Foi por pouco! Eles já estão cansados.', () => {}, lutaF); } });
}
/* da ilha para a fogueira */
function voltaF() { vaiVila(); monta9(); Object.assign(M.luis, { x: LAR.x + 30, y: LAR.y + 108 }); }

/* ---------- As três contas que acabam a história ---------- */
const AGORA = { on: 0 };
export function perguntas() {
  const F = fog(), h = F.h; if (!h || enigma) return; const T = paraHistoria(h.k), l = T.l.map(q => ({ m: q })), d = hoje9(); h.e = T.id;
  /* o que se falhou há duas histórias volta primeiro; as outras matérias vêm a seguir às contas */
  { const k = F.v.findIndex(q => q.n <= F.n); if (k >= 0) { const [q] = F.v.splice(k, 1); l[0] = { m: q.q }; } } { const k = F.o.findIndex(q => (q.c ? q.d <= d : q.n <= F.n)), M9 = mem(); if (k >= 0 && M9.d[1] < 3) { M9.d[1]++; l[2] = { o: F.o[k] }; } }
  /* e, de duas em duas histórias, uma pergunta do Livro 3: desfazer, contrários, simetrias e receitas */ if (L3() && F.n % 2 && !l[2].o) { const c = um9([31, 32, 33, 35, 36, 37, 40]), fx = faixa(MAT31[c]), P = um9(PERG31[c].filter(x => x[0] === fx && !x[5])); if (P) { const o = baralha([-1, ...baralha(P[3].map((_, i) => i)).slice(0, 2)]); l[2] = { o: { h: MAT31[c], P: { diz: adapta(P[1]), topo: null, ops: o.map(i => (i < 0 ? P[2] : P[3][i])), certa: o.indexOf(-1), porque: P[4], cls: 'resp31' } } }; } }
  M.parado = null; AGORA.on = 1; AGORA.l = l; let extra = 0;
  abreEnigma('aula', 1, ok => { AGORA.on = 0; if (!ok) { M.parado = null; dica('Não faz mal! A fogueira espera por ti.', 6); return; } J.enigmas++; ganha('matematica', 20); acabaF(); }, { titulo: 'Como acaba a história?', h: 'matematica', rondas: 3, semPontos: true, pergunta: (gr, k) => { const q = AGORA.k === k && extra === k + 1 ? null : l[k]; AGORA.k = k; extra = k + 1; void gr; AGORA.q = q; if (q && q.o) return { ...q.o.P, h: q.o.h }; const c = q ? q.m : paraHistoria('estrela').l[0]; return { ...contaL(alvo('matematica'), c), h: 'matematica' }; } });
}
/* o que se falha fica escrito: volta daqui a duas histórias, e depois noutros dias */
const VOLTA = [0, 1, 3, 10, 30];
{ const a0 = abreEnigma; abreEnigma = (t, g9, f, op) => { if (t === 'aula' && op && op.pergunta && !op.rival) { const p0 = op.pergunta; op = { ...op, pergunta: (...r) => { const P = p0(...r); if (enigma) enigma.P10 = P; return P; } }; } return a0(t, g9, f, op); }; }
{ const a0 = afina; afina = (h, certo) => {
  const txt = ULT9.txt, v = ULT9.v, b = ULT9.b; a0(h, certo); if (!temF() || !J.fog) return; const F = J.fog, P = enigma && enigma.P10;
  if (h === 'matematica') { if (!certo && txt && AGORA.on) { F.v = F.v.filter(q => q.q[0] !== txt); F.v.push({ q: [txt, v, b], n: F.n + 2 }); if (F.v.length > 8) F.v.shift(); } return; }
  if (!P || !P.ops || P.ops.length < 2 || P.repete9) return; const k = F.o.findIndex(q => q.P.diz === P.diz && JSON.stringify(q.P.topo) === JSON.stringify(P.topo)); if (!certo) { const o = { P: { diz: P.diz, topo: P.topo, ops: P.ops, certa: P.certa, porque: P.porque, cls: P.cls, voz: P.voz, b9: P.b9 }, h, n: F.n + 2, c: 0, d: 0 }; if (JSON.stringify(o).length > 1200) return; if (k >= 0) F.o.splice(k, 1); F.o.push(o); if (F.o.length > 10) F.o.shift(); } else if (k >= 0) { const q = F.o[k]; if (q.c ? q.d <= hoje9() : q.n <= F.n) { q.c++; if (q.c >= VOLTA.length) F.o.splice(k, 1); else q.d = hoje9() + VOLTA[q.c]; } }
}; }

/* ---------- O fim: a ilha ganha cor, e acende-se uma lanterna na árvore ---------- */
/* a ilha sem cor: o mesmo material, com a cor tirada aos poucos */
let CINZA = null, UCZ = null; const cinza = () => { if (CINZA) return CINZA; UCZ = { value: 0 }; CINZA = materialCor(); const f0 = CINZA.onBeforeCompile; CINZA.onBeforeCompile = (s, r) => { f0(s, r); s.uniforms.uCz = UCZ; s.fragmentShader = s.fragmentShader.replace('#include <common>', 'uniform float uCz;\n#include <common>').replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(0.62, 0.6, 0.68) * (0.25 + dot(outgoingLight, vec3(0.3, 0.59, 0.11))), uCz);\n#include <opaque_fragment>'); }; CINZA.customProgramCacheKey = () => 'corCz'; return CINZA; };
/* as ilhas das três lanternas estão sem cor; as outras não */
export function pintaIlhas() { if (!J || !J.fog || !temF()) { if (CINZA) for (const I of ILHAS) if (I.o && I.o.malha.material === CINZA) I.o.malha.material = COR_MUNDO; return; } const l = J.fog.l.map(q => q.s), ac = AGORA.ilha; for (const I of ILHAS) if (I.o && ONDE[I.id]) { const c = ac ? I.id === ac : l.includes(I.id), m = c ? cinza() : COR_MUNDO; if (I.o.malha.material !== m) I.o.malha.material = m; } if (UCZ) UCZ.value = ac ? AGORA.cz : 0.85; }
function acabaF() {
  const F = fog(), h = F.h; F.l = F.l.filter(q => !(q.q === h.q && q.t === h.t)); F.u = { q: h.q, t: h.t, s: h.s, w: h.w }; F.h = null; F.n++; J.moedas += 30; enche(); guarda(); M.parado = null; perto9 = 1; const E = ARENA[h.s], I = E.I, X = LAR.x * U, Z = LAR.y * U, Y = FX.H(LAR.x, LAR.y), a = Math.atan2(-I.x, -I.z), i = Math.min(89, F.n - 1), alvo9 = naCopa(i), tx = X + ARV[0] + alvo9[0], ty = Y + alvo9[1], tz = Z + ARV[1] + alvo9[2], L = M.luis, ceu = [I.x + Math.sin(a) * 44, E.y + 9, I.z + Math.cos(a) * 44]; AGORA.ilha = h.s; AGORA.cz = 1; SUB.i = i; SUB.k = 0;
  const fimF = () => { AGORA.ilha = ''; SUB.i = -1; CENA.fog9 = 0; fala([...(FIM9[h.q] ? [[h.q, FIM9[h.q]]] : []), [h.q, ACABOU]], () => cartaFim(h)); };
  aoLado(); universo(true); void L;
  cena([{ s: 3.0 / 0.66, corta: 1, fov: 50, r: 0, longe: 400, som: 'voo', de: f => [ceu[0] + lerp(5, -3, f), ceu[1] + lerp(4, 1, f), ceu[2]], para: () => [I.x, E.y + 1.5, I.z], passa: f => { AGORA.cz = 1 - suave(lim((f - 0.35) / 0.4, 0, 1)); if (f > 0.35 && !SUB.k) { SUB.k = 1; Som.toca('coroa'); clareia(0.3, '#ffe27a'); } }, pinta: (f, t) => { const k = 1 - lim((f - 0.12) / 0.25, 0, 1); if (k > 0) { FX.F.veu(I.x, E.y + 9, I.z, 4.6 * k, '#ff2e7e', 0.35 * k); FX.F.gota(I.x, E.y + 9, I.z, 1.2 * k, '#2a0a2c', 2.4 * k); } else for (let j = 0; j < 26; j++) { const b = j * 2.4, r = (f - 0.37) * 34 + (j % 4); FX.F.gota(I.x + Math.cos(b) * r * 0.6, E.y + 2 + (j % 7) * 1.4 + (f - 0.37) * 6, I.z + Math.sin(b) * r * 0.6, 0.24 * (1.2 - f), j % 2 ? '#ffe27a' : '#ffffff'); } } },
    { s: 2.9 / 0.66, corta: 1, fov: 46, r: 0, tit: 'A história acabou bem!', sub: nomeI(h.s), faz() { CENA.fog9 = 1; }, de: f => [X + lerp(0.6, -0.4, f), Y + lerp(2.0, 2.5, f), Z + lerp(6.6, 6.0, f)], para: f => [X - 0.6, Y + lerp(1.3, 1.9, f), Z - 0.6], heroi: () => ({ festa: 1, humor: 'feliz' }), pinta: (f, t) => { const k = suave(lim((f - 0.1) / 0.55, 0, 1)), x = lerp(X + 0.3, tx, k), y = lerp(Y + 1.1, ty, k) + Math.sin(k * Math.PI) * 0.7, z = lerp(Z + 1.2, tz, k); FX.F.usa('fog.la2', LA2, x, y, z, t, lerp(1.1, 0.5, k), { tinta: 0.02, sombra: false }); brilho(x, y, z + 0.1, lerp(1.6, 0.7, k), '#ffd27a', 0.7); if (k >= 1 && SUB.k < 2) { SUB.k = 2; Som.toca('sino'); } } }], { fim: fimF });
}
function cartaFim(h) {
  const E = ESTRELAS9[h.e], F = fog(); if (!M || estado !== 'jogo') return; M.parado = 'carta';
  abre({ titulo: 'A história acabou bem!', corpo: `<p>Hoje treinaste isto:</p><p class="fogE">${E ? E[0] : ''}</p><p>${F.n > 1 ? `Já acendeste ${F.n} lanternas.` : 'Já acendeste uma lanterna.'}</p>`, botoes: [['Sair', () => { fecha(); guarda(); vaiCapa(); }], ['Ficar na aldeia', () => { segue(); }, 'outro'], ['Mais uma história', () => { fecha(); cartaFogo(); }, 'outro']] });
}

/* ---------- As setas, o mapa e a dica, quando a história dos livros acaba ---------- */
const DICA = 'Há três lanternas acesas na fogueira!';
{ const s0 = setasCap; setasCap = l => { const n = l.length; s0(l); if (temF() && noLargo() && LAR.M === M && l.length === n && !capAgora() && !M.raide && Math.hypot(LAR.x - M.luis.x, LAR.y - M.luis.y) > 200) l.push([{ x: LAR.x, y: LAR.y }, '#ffb347', 'Histórias']); }; }
{ const a0 = aSeguir; aSeguir = () => (temF() && !capAgora() && J.feitos.viuFogo ? (J.fog && J.fog.h ? 'Esta história está a meio.' : DICA) : a0()); }

export const textos9 = () => {
  const l = [], d = (t, q = '') => l.push([t, q, 0, 1]); for (const q in QUEM) { for (const t of QUEM[q]) d(t, q); d(ACABOU, q); if (FIM9[q]) d(FIM9[q], q); for (const k in TROCA) for (const t of TROCA[k]) d(t, q); } for (const t of [...Object.values(DIZ9), DICA, 'A Fogueira das Histórias', 'Fogueira das Histórias', 'Três lanternas, três histórias.', 'Vai à fogueira e escolhe uma lanterna.', 'Escolhe uma lanterna.', 'Esta história está a meio.', 'Acaba primeiro o que estás a fazer na história.', 'Como acaba a história?', 'A história acabou bem!', 'Não faz mal! A fogueira espera por ti.', 'Hoje treinaste isto:', 'Já acendeste uma lanterna.', 'Mais uma história', 'Ficar na aldeia', 'Sair', 'Agora não']) d(t); for (const s in ONDE) d(nomeI(s) + '.'); for (let n = 2; n <= 60; n++) d(`Já acendeste ${n} lanternas.`); return l;
};
window.FOGUEIRA3 = { QUEM, TROCA, ONDE, SURPRESA, LAR, fog, enche, nova, cartaFogo, comeca, corrida, gruta, seta, passoVoo, pintaVoo, pintaIlhas, feito, perguntas, lutaF, temF, textos9, AGORA }; void ECRA; void FORMAS;
