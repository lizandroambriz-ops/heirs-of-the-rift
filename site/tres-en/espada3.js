/* =====================================================================
   ESPADA DOS ELEMENTOS: antes de entrar numa fenda escolhe-se qual é o
   maior inimigo dela, e a espada fica desse elemento. Cada elemento que se
   usa fica guardado na espada e ganha níveis quando se fecha uma fenda.
   J.espE = { el: o que está aceso, n: { fogo: 2, ... }, nome: a última espada }
   As regras de quem vence quem são as do jogo (VENCE, em 1-regras).
   ===================================================================== */
import { TAU, TINTA, baralha } from './base.js';
import { FORMAS } from './formas.js';
import { LAMINAS as LAM, FAZ_ARMA } from './bonecos.js';
import { FX, grao3 } from './efeitos3.js';

const ORDEM = ['fogo', 'agua', 'gelo', 'terra', 'raio', 'luz'], MAXN = 5, GM = FORMAS.gema(), LZ = { luz: 1, fino: 1 };
const NOME = { fogo: 'Fire', agua: 'Water', gelo: 'Ice', terra: 'Earth', raio: 'Lightning', luz: 'Light' };
const QUEM = { fogo: 'Fire', agua: 'Water', gelo: 'Ice', terra: 'Earth', raio: 'Lightning', luz: 'Light' }, AQUEM = { fogo: 'fire', agua: 'water', gelo: 'ice', terra: 'earth', raio: 'lightning', sombra: 'shadow' };
const PERG = { fogo: 'What is the greatest enemy of fire?', agua: 'What is the greatest enemy of water?', gelo: 'What is the greatest enemy of ice?', terra: 'What is the greatest enemy of earth?', raio: 'What is the greatest enemy of lightning?', sombra: 'What is the greatest enemy of shadow?' };
const AGORA = { fogo: 'Your sword is now a fire sword!', agua: 'Your sword is now a water sword!', gelo: 'Your sword is now an ice sword!', terra: 'Your sword is now an earth sword!', raio: 'Your sword is now a lightning sword!', luz: 'Your sword is now a light sword!' };
/* o gelo também ataca: só vence o fogo */
if (!VENCE.gelo) { VENCE.gelo = ['fogo']; PERDE.gelo = ['gelo', 'agua']; REGRAS_ELEM.push(['gelo', 'fogo', 'Ice melts, turns into water and puts out the fire.']); }

/* ---------- O que está guardado ---------- */
const est = () => { if (!J.espE) J.espE = { el: '', n: {}, nome: '' }; return J.espE; };
const daEspada = () => (J.espada && (J.espada.elem || (FENDAS.find(f => f.espada.nome === J.espada.nome) || { espada: {} }).espada.elem)) || '';
export const elAgora = () => (typeof J !== 'undefined' && J && J.espada && J.espE && J.espE.el) || '';
export const nivelE = el => (J && J.espE && J.espE.n[el]) || 0;
function junta(el, mais) { const E = est(); E.n[el] = Math.min(MAXN, Math.max(1, (E.n[el] || 0) + (mais || 0))); E.el = el; }
/* Uma espada nova traz o seu elemento. Quem já jogava fica com os elementos que já tinha aprendido */
export function vigiaEspada() {
  if (typeof J === 'undefined' || !J || !J.espada) return; const E = est(); if (!E.velho) { E.velho = 1; for (let i = 0; i < Math.min(J.fechadas || 0, FENDAS.length); i++) { if (J.feitos['elem' + i]) { const c = contraQue(ELEM_FENDA[i])[0]; if (c && !E.n[c]) E.n[c] = 1; } } }
  if (E.nome !== J.espada.nome) { E.nome = J.espada.nome; const e = daEspada(); if (e && ORDEM.includes(e)) junta(e, E.n[e] ? 0 : 1); }
}
/* fechar uma fenda: o elemento que estava aceso ganha um nível */
{ const v0 = REACOES.vitoria; REACOES.vitoria = ev => { v0(ev); if (!ev || !ev.m || !ev.m.chefe || !M || M.i < 0 || M.passeio || M.lugar) return; const el = elAgora(); if (!el || nivelE(el) >= MAXN) return; junta(el, 1); const n = nivelE(el), L = M.luis; setTimeout(() => { if (estado === 'jogo' && M) letreiro(`${NOME[el]} sword: level ${n}!`, L.x, L.y - 116, ELEM[el].luz, 26, 2.4); }, 1500); }; }

/* ---------- As lâminas: [2D e 3D têm a mesma lista, a partir do 10] ---------- */
const CORES = { fogo: { lamina: '#ffd24a', sombra: '#ff5a1f', punho: '#5a2330', cabo: '#2a1218', luz: 0.8 }, agua: { lamina: '#9fe4ff', sombra: '#2f8fe0', punho: '#ffd23c', cabo: '#1b4a7a', luz: 0.55 }, gelo: { lamina: '#eafaff', sombra: '#7fd4f5', punho: '#cfeaff', cabo: '#2f5f9a', luz: 0.6 }, terra: { lamina: '#b8e07a', sombra: '#5f9a3a', punho: '#8a5a3c', cabo: '#4a3020', luz: 0.3 }, raio: { lamina: '#fff6a0', sombra: '#f0a81c', punho: '#6a4fc0', cabo: '#2f2a4a', luz: 0.9 }, luz: { lamina: '#ffffff', sombra: '#ff9be0', punho: '#ffd23c', cabo: '#8a5cd0', luz: 0.95 } };
ORDEM.forEach((e, i) => { const c = { ...CORES[e], forma: e }; LAMINAS[10 + i] = c; LAM[10 + i] = c; });
export const lamE = () => { const e = elAgora(); return e ? 10 + ORDEM.indexOf(e) : 0; };
/* cada elemento tem a sua lâmina. O punho fica em (0,0,0) e a ponta para -y */
const FORMA_E = {
  fogo(m, L, o) { const p = [[0.02, -0.24, 0.1], [-0.035, -0.4, 0.115], [0.04, -0.57, 0.105], [-0.025, -0.73, 0.085], [0.03, -0.88, 0.06]]; for (const [x, y, r] of p) m.junta(GM, [x, y, 0], [r, 0.15, 0.032], L.sombra, o).junta(GM, [x, y + 0.02, 0], [r * 0.55, 0.12, 0.045], L.lamina, { luz: 1, fino: 1 }); m.cone(0.0, -1.03, 0, 0.045, 0.2, L.sombra, { ...o, r: [Math.PI, 0, 0.12], s: 5 }).cone(0.1, -0.52, 0, 0.03, 0.15, L.sombra, { ...o, r: [Math.PI, 0, -0.75], s: 4 }).cone(-0.1, -0.68, 0, 0.026, 0.13, L.sombra, { ...o, r: [Math.PI, 0, 0.8], s: 4 }); },
  agua(m, L, o) { let a = [0, -0.14, 0]; for (let i = 1; i < 8; i++) { const f = i / 7, b = [Math.sin(f * 5.2) * 0.055, -0.14 - f * 0.78, 0]; m.rolo(a, b, 0.062 - f * 0.032, i % 2 ? L.sombra : '#4fb0f0', o); a = b; } m.junta(GM, [a[0], a[1] - 0.06, 0], [0.045, 0.12, 0.03], L.lamina, o); for (const [x, y, r] of [[0.09, -0.42, 0.034], [-0.085, -0.6, 0.028], [0.07, -0.76, 0.024]]) m.esf(x, y, 0, r, '#ffffff', LZ); },
  gelo(m, L, o) { m.junta(GM, [0, -0.56, 0], [0.1, 0.44, 0.045], [L.sombra, L.lamina], o).junta(GM, [0.075, -0.32, 0], [0.045, 0.2, 0.034], L.lamina, { ...o, r: [0, 0, 0.34] }).junta(GM, [-0.075, -0.36, 0], [0.045, 0.22, 0.034], L.sombra, { ...o, r: [0, 0, -0.34] }).junta(GM, [0, -0.6, 0.02], [0.03, 0.36, 0.036], '#ffffff', LZ); for (const s of [-1, 1]) m.cone(s * 0.11, -0.17, 0, 0.03, 0.12, L.lamina, { ...o, r: [Math.PI, 0, s * -0.9], s: 4 }); },
  terra(m, L, o) { const P = FORMAS.pedra(); for (const [x, y, r, k] of [[0.01, -0.26, 0.1, 0], [-0.015, -0.42, 0.105, 1], [0.012, -0.58, 0.095, 0], [-0.008, -0.73, 0.08, 1], [0, -0.87, 0.058, 0]]) m.junta(P, [x, y, 0], [r, 0.105, 0.045], k ? '#7a6a4c' : '#94835c', { r: [0, 0, y * 7] }); m.junta(GM, [0, -0.99, 0], [0.04, 0.1, 0.03], '#94835c'); let a = [0.07, -0.18, 0.03]; for (let i = 1; i < 7; i++) { const b = [Math.sin(i * 1.7 + 1.4) * 0.09, -0.18 - i * 0.12, Math.cos(i * 1.7) * 0.05]; m.rolo(a, b, 0.017, L.sombra); m.esf(b[0] * 1.35, b[1], b[2], [0.05, 0.028, 0.02], i % 2 ? L.lamina : '#7cc45a', { ...o, r: [0, 0, i] }); a = b; } },
  raio(m, L, o) { const p = [[0, -0.14], [0.075, -0.34], [-0.03, -0.4], [0.06, -0.62], [-0.04, -0.68], [0.0, -1.02]]; for (let i = 0; i < p.length - 1; i++) { const [x, y] = p[i], [X, Y] = p[i + 1], l = Math.hypot(X - x, Y - y), a = Math.atan2(X - x, -(Y - y)); m.cx((x + X) / 2, (y + Y) / 2, 0, i === 4 ? 0.055 : 0.085, l + 0.04, 0.04, L.lamina, { ...o, r: [0, 0, a] }).cx((x + X) / 2, (y + Y) / 2, 0, 0.032, l, 0.055, '#ffffff', { ...LZ, r: [0, 0, a] }); } m.junta(GM, [0, -1.05, 0], [0.035, 0.11, 0.025], L.sombra, o); },
  luz(m, L, o) { m.cx(0, -0.5, 0, 0.1, 0.72, 0.034, L.lamina, o).cx(0, -0.5, 0, 0.036, 0.7, 0.05, L.sombra, LZ).junta(GM, [0, -0.9, 0], [0.052, 0.17, 0.022], L.lamina, o).junta(FORMAS.toro(0.13, 5, 18), [0, -0.27, 0], 0.13, '#ffe27a', { r: [Math.PI / 2 - 0.25, 0, 0], luz: 1 }).junta(GM, [0, -0.6, 0.035], [0.05, 0.05, 0.02], '#ffe27a', LZ); },
};
{ const e0 = FAZ_ARMA.espada; FAZ_ARMA.espada = (m, L) => { if (!L.forma) { e0(m, L); return; } m.rolo([0, 0.1, 0], [0, -0.09, 0], 0.03, L.cabo).esf(0, 0.13, 0, 0.045, L.punho).cx(0, -0.11, 0, 0.26, 0.055, 0.075, L.punho).junta(GM, [0, -0.11, 0.045], [0.04, 0.05, 0.025], L.sombra, LZ); FORMA_E[L.forma](m, L, { luz: L.luz }); }; }

/* ---------- O que sai da lâmina: chamas, pingos, neve, folhas, faíscas, estrelas ---------- */
const GRAO = { fogo: ['#ffd24a', '#ff7a1f', '#ff4a1a'], agua: ['#bdeeff', '#4fb0f0', '#ffffff'], gelo: ['#ffffff', '#bfeaff', '#8fdcf7'], terra: ['#8fd05a', '#c9e87a', '#a08050'], raio: ['#fff6a0', '#ffffff', '#ffd21c'], luz: ['#ffffff', '#ffd3f0', '#ffe27a'] };
export function brilhaEspada(arma, t, el, n) {
  if (!arma || !el) return; arma.updateWorldMatrix(true, false); const q = arma.matrixWorld.elements, P = (x, y, z) => [q[0] * x + q[4] * y + q[8] * z + q[12], q[1] * x + q[5] * y + q[9] * z + q[13], q[2] * x + q[6] * y + q[10] * z + q[14]], F = FX.F, c = GRAO[el], ELm = ELEM[el]; const [mx, my, mz] = P(0, -0.58, 0); F.veu(mx, my, mz, 0.3 + n * 0.03 + 0.03 * Math.sin(t * 9), ELm.cor, 0.2 + n * 0.02);
  if (el === 'fogo') for (let i = 0; i < 3 + n; i++) { const f = (t * (1.7 + (i % 3) * 0.3) + i * 0.37) % 1, [x, y, z] = P(Math.sin(i * 2.3 + t * 5) * 0.05, -0.28 - ((i * 0.31) % 1) * 0.68, 0); F.gota(x, y + f * 0.34, z, 0.075 * (1 - f) + 0.012, f < 0.35 ? c[0] : f < 0.7 ? c[1] : c[2]); }
  else if (el === 'raio') { if (Math.sin(t * 31) > 0.1) { let a = P(0.02, -0.16, 0); for (let i = 1; i < 5; i++) { const b = P(Math.sin(t * 57 + i * 2.9) * 0.12, -0.16 - i * 0.22, Math.cos(t * 49 + i * 3.7) * 0.1); F.sopa.risca(...a, ...b, 0.03, '#fff6a0', 0.95); a = b; } } }
  else for (let i = 0; i < 2 + n; i++) { const f = (t * (el === 'gelo' ? 0.55 : 0.8) + i * 0.41) % 1, [x, y, z] = P(0, -0.3 - ((i * 0.37) % 1) * 0.62, 0), a = i * 2.4 + t * (el === 'luz' ? 3 : 1.2), r = 0.06 + f * (el === 'luz' ? 0.2 : 0.13), ds = el === 'luz' ? f * 0.28 : -f * (el === 'agua' ? 0.5 * f + 0.06 : 0.3); F.gota(x + Math.cos(a) * r, y + ds, z + Math.sin(a) * r, 0.034 * (1 - f * 0.7), c[i % 3]); }
  if (Math.random() < 0.05 * n) { const [x, y, z] = P(0, -0.9, 0); grao3(x, y, z, el === 'luz' ? 1 : 0.4, 0.4, 0.05, c[0], el === 'terra' || el === 'agua' ? 4 : -1); }
}

/* ---------- Escolher o elemento ---------- */
/* três elementos: um que vence, o próprio (que não serve de nada) e outro */
export function opcoesE(i) { const alvo = ELEM_FENDA[i], bons = contraQue(alvo), certa = bons[Math.floor(Math.random() * bons.length)], maus = baralha(ORDEM.filter(e => !bons.includes(e) && e !== alvo)); return { alvo, certa, txt: PERG[alvo], ops: baralha([certa, ...(ORDEM.includes(alvo) ? [alvo, maus[0]] : [maus[0], maus[1]])]) }; }
export const precisaE = i => !(J.feitos['elem' + i] && contraQue(ELEM_FENDA[i]).includes(elAgora()));
export const frase9 = (a, b) => (REGRAS_ELEM.find(r => r[0] === a && r[1] === b) || [0, 0, `${QUEM[a]} does not beat ${AQUEM[b]}.`])[2];
/* a escolha certa: a espada fica desse elemento. Devolve o que se diz */
export function ficaE(i, el, primeira) { const nova = !nivelE(el); junta(el, nova ? 1 : 0); if (!J.feitos['elem' + i]) { J.feitos['elem' + i] = 1; if (primeira) J.moedas += 10; acertou('cultura', 0, 0); } guardaSe(); return [frase9(el, ELEM_FENDA[i]), AGORA[el]]; }
const FICA9 = 'Your sword takes the element you choose.', estrelas = n => `<i class="espN" aria-label="nível ${n}">${'★'.repeat(n)}</i>`;
function pergunta(i, depois) {
  if (!precisaE(i)) { depois(); return; } const Q = opcoesE(i); let vez = 0; const pinta = () => { const cv = $('cRetrato'); if (cv) pintaEm(cv, () => luis(1, { patamar: patamar(), espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 4.3, 214, 326); };
  abre({ titulo: 'Think carefully!', semFoco: true, corpo: `<canvas class="retrato espR" id="cRetrato" width="440" height="340"></canvas><p>${Q.txt}</p><div class="elOps">${Q.ops.map(q => `<button data-e="${q}">${svgElem(q, 62)}<b>${ELEM[q].nome}</b></button>`).join('')}</div><p class="elR" role="status">${FICA9}</p>` }); pinta();
  const c = $('cartao'), bs = [...c.querySelectorAll('.elOps button')], R = c.querySelector('.elR'); for (const b of bs) b.onclick = () => {
    const el = b.dataset.e; if (el !== Q.certa) { vez++; b.classList.add('nao'); b.onclick = null; b.disabled = true; Som.toca('nao'); R.innerHTML = `<b class="mal">Almost!</b> ${frase9(el, Q.alvo)} Try again.`; return; }
    for (const x of bs) { x.onclick = null; if (x !== b) x.disabled = true; } b.classList.add('sim'); const [f1, f2] = ficaE(i, el, !vez); Som.toca('evolui'); pinta(); R.innerHTML = `${vez ? '<b class="bom">Right!</b>' : '<b class="bom">Right! +10 coins.</b>'} ${f1} ${f2} ${estrelas(nivelE(el))}`;
    const f = (txt, fn, cls) => { const q = document.createElement('button'); q.className = 'bt ' + (cls || ''); q.textContent = txt; q.onclick = () => { Som.toca('toque'); fn(); }; c.querySelector('.botoes').append(q); }; f('Go into the rift', depois); f('Change my bag', () => cartaMochila(() => cartaFenda(i)), 'outro');
  };
}

/* ---------- Na mochila: os elementos que a espada já tem. Toca-se num para o acender ---------- */
const fichas = () => { const l = ORDEM.filter(e => nivelE(e)); return l.length ? `<span class="espE">${l.map(e => `<button type="button" data-ee="${e}" class="${elAgora() === e ? 'on' : ''}" aria-label="${ELEM[e].nome}, nível ${nivelE(e)}">${svgElem(e, 28)}<i>${nivelE(e)}</i></button>`).join('')}</span>` : ''; };
const ligaFichas = (c, poe) => { for (const b of c.querySelectorAll('[data-ee]')) b.onclick = () => { const e = b.dataset.ee; junta(e, 0); Som.toca('evolui'); poe(`<b>${AGORA[e]}</b>${textoElem(e)}${fichas()}`); }; };

window.ESPADA3 = { el: elAgora, lam: lamE, nivel: nivelE, mais: el => (el && el === elAgora() && J.arma === 'espada' ? 0.1 * (nivelE(el) - 1) : 0), pergunta, fichas, ligaFichas, opcoesE, ficaE, precisaE, frase: frase9, ORDEM }; void TAU; void TINTA;
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...Object.values(PERG).map(t => [t, '']), ...Object.values(AGORA).map(t => [t, '']), ['Ice melts, turns into water and puts out the fire.', ''], [FICA9, ''], ['Try again.', ''], ['Right! +10 coins.', ''], ...ORDEM.flatMap(a => Object.keys(AQUEM).filter(b => !VENCE[a].includes(b)).map(b => [`${QUEM[a]} does not beat ${AQUEM[b]}.`, ''])));
