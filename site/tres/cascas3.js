/* =====================================================================
   AS CASCAS DE COR (a regra de luta do Livro 3)
   Uma casca só se parte com a cor contrária, e a espada fica da cor da
   poça que se pisa.
     - A cor errada não faz nada: nem parte, nem magoa quem joga.
     - A certa parte uma casca com um golpe, em qualquer força.
     - Duas tintas primeiras, uma depois da outra, misturam-se na lâmina.
       A terceira começa outra vez.
     - Há sempre uma poça que serve. Um poder dessa cor também serve.
     - Cada cor tem um sinal, para quem não distingue bem as cores.
   Cores: z azul, l laranja, v vermelho, g verde, y amarelo, r roxo; n = água (o Passo do Avesso).
   Uma luta com cascas: ficha9('gosma:z') = gosma com casca azul; 'faca:rz' = roxa por fora e
   azul por dentro; 'brasa>l' = pintor que atira laranja; 'javali*' = velho conhecido.
   ===================================================================== */
import { G, TAU, lim } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { FORMAS } from './formas.js';
import { brilho } from './cinema3.js';
import { cromo3 } from './coisas3.js';
import { vidro } from './fila.js';
import { FALAS31 } from './livro3dados.js';

const so = () => !DOIS && !(typeof REDE !== 'undefined' && REDE && REDE.sala), el = id => document.getElementById(id);
export const CONTRA = /*SD*/ { z: 'l', l: 'z', v: 'g', g: 'v', y: 'r', r: 'y' }, TINTA9 = /*SD*/ { z: ['#2f86ee', '#bfe2ff'], l: ['#ff8a1f', '#ffe0b0'], v: ['#e8323f', '#ffc4c4'], g: ['#3aa648', '#d0f5c8'], y: ['#ffc81e', '#fff6c0'], r: ['#8a4fd8', '#e6d2ff'], n: ['#a8e6f5', '#ffffff'] };
export const NOME_C = { z: 'azul', l: 'laranja', v: 'vermelho', g: 'verde', y: 'amarelo', r: 'roxo' };
const PRIM = /*SD*/ ['z', 'v', 'y'], MISTO = (a, b) => (a === b ? a : (k => (k === 'vy' ? 'l' : k === 'yz' ? 'g' : k === 'vz' ? 'r' : ''))([a, b].sort().join('')));
/* que cor é cada elemento dos poderes */
const DE_EL = /*SD*/ { agua: 'z', gelo: 'z', fogo: 'l', luz: 'v', terra: 'g', raio: 'y', sombra: 'r' };
export const CO = { t: [], on: 0, fila: [], dica: {}, passo9: 0, cdPasso: 0, dentro: null, errou: 0, abriu: 0, aliados: [], tA: 0, chip: '' };
export const corEsp = () => (CO.t.length > 1 ? MISTO(CO.t[0], CO.t[1]) : CO.t[0] || '');
const ativo = () => CO.on && M && CO.M === M && so(), diz9 = k => { if (CO.dica[k]) return; CO.dica[k] = 1; const f = FALAS31[k]; if (f) dica(f[1], 5); };
/* ---------- Os sinais: gota, chama, coração, folha, raio e lua ---------- */
const SINAL = {
  z: () => { F('M0 -15 C8 -4 11 1 11 6 A11 11 0 0 1 -11 6 C-11 1 -8 -4 0 -15Z', '#ffffff'); }, l: () => { F('M0 -16 C4 -8 12 -4 11 5 C10 13 5 16 0 16 C-6 16 -11 12 -11 5 C-11 0 -7 -2 -6 -7 C-3 -4 -2 -3 -2 -1 C0 -5 1 -10 0 -16Z', '#ffffff'); }, v: () => { F('M0 14 C-16 3 -15 -12 -6 -12 C-2 -12 0 -9 0 -7 C0 -9 2 -12 6 -12 C15 -12 16 3 0 14Z', '#ffffff'); },
  g: () => { F('M-12 12 C-14 -8 2 -14 13 -13 C14 2 6 15 -12 12Z', '#ffffff'); linha(-10, 11, 6, -6, '#1c1320', 2.4); }, y: () => { F('M3 -17 L-11 3 H-2 L-4 17 L11 -4 H2Z', '#ffffff'); }, r: () => { F('M5 -14 A14 14 0 1 0 12 9 A11 11 0 0 1 5 -14Z', '#ffffff'); }, n: () => { E(0, 0, 10, 10, '#ffffff'); E(0, 0, 5, 5, '#5fc8e0'); },
};
const selo = c => () => { E(0, 0, 21, 21, TINTA9[c][0]); SINAL[c](); };
export const svgC = (c, t = 30) => `<canvas class="sinal9" data-c="${c}" width="${t * 2}" height="${t * 2}" style="width:${t}px;height:${t}px" role="img" aria-label="${NOME_C[c]}"></canvas>`;
export const pintaSinais = raiz => { for (const q of raiz.querySelectorAll('canvas.sinal9')) pintaEm(q, selo(q.dataset.c), q.width / 46, q.width / 2, q.height / 2); };

/* ---------- Pôr uma luta de cores ---------- */
const VELHOS = /*SD*/ { gosma: 2, cogumelo: 3, javali: 8, faca: 5, morcego: 12, espectro: 18, cavaleiro: 24, armadura: 40, aguia: 60 };
export function ficha9(s, n, k = 1) {
  const velho = /\*$/.test(s), [a, pinta] = s.replace('*', '').split('>'), [esp, casca] = a.split(':'), C = CORPOS[esp]; return velho ? { esp, nome: '', nivel: Math.min(VELHOS[esp] || 6, Math.max(1, meuNivel() - 8)), vida: 2.4, murro: 0.3, golpes: C.golpes, perto: C.perto, r: C.r, velho9: 1 } : { esp, nome: '', nivel: Math.max(1, meuNivel() + n), vida: lim(C.vida, 7, 17) * 0.95 * k, murro: 0.62, golpes: pinta ? /*SD*/ ['morteiro'] : C.golpes, perto: C.perto, r: C.r, casca: casca || '', pinta: pinta || '' };
}
/* pocas = [[cor, x, y, raio, par]] com x e y de -1 a 1 dentro da arena. aliados = { quem: cor }; eu = a cor de quem só tem uma */
export function comeca9(op) { Object.assign(CO, { on: 1, M, t: op.eu ? [op.eu] : [], eu: op.eu || '', fila: (op.fichas || []).filter(q => q.esp).map(q => [q.casca || '', q.pinta || '']), dentro: null, aliados: op.aliados || {}, tA: 1.5, cap: op.cap || 31, chefe: null, abriu: 0, errou: 0 }); const A = op.arena; M.pocas9 = (op.pocas || []).map(([c, x, y, r, k]) => ({ c, x: A.x + x * A.r, y: A.y + y * A.r, r: r || 40, k: k || 0, t: 0 })); }
export const acaba9 = () => { CO.on = 0; CO.t = []; if (M) M.pocas9 = null; };
{ const c0 = criarBicho; criarBicho = (esp, n, x, y, op) => { const m = c0(esp, n, x, y, op); if (ativo() && op && op.pel && !op.aliado && CO.fila.length) { const [c, p] = CO.fila.shift(); if (c) m.casca9 = c.split(''); if (p) m.pinta9 = p; m.vc9 = 0; } return m; }; }
/* na espada manda a poça; um poder leva a cor do seu elemento */
const corDe = op => (op && (op.espada || op.arma) ? corEsp() : (M && M.luis && M.luis.dragao > 0 && corEsp()) || (op && op.el && DE_EL[op.el]) || '');
/* abre a casca de fora. quem = posição de quem bateu */
export function abre9(m, L) {
  const c = m.casca9.shift(); m.cascaT = M.tempo + 0.3; CO.abriu++; m.tonto = Math.max(m.tonto || 0, chefao(m) ? 0.3 : 0.9); if (!chefao(m)) m.acao = null; m.dor = 0.2; m.pop = 0.2; Som.toca('parte'); Som.toca('tlim'); anel(m.x, m.y, 76, TINTA9[c][0], 0.35, 9); faiscas(m.x, m.y - 14, 20, [TINTA9[c][0], TINTA9[c][1], '#ffffff'], 240, 6); void L;
  /* a cor corre para casa, pelo chão */ for (let i = 0; i < 10; i++) rasto9.push({ x: m.x, y: m.y, a: i / 10 * TAU, c, t: 0 }); if (m.aoAbrir9) m.aoAbrir9(c);
}
{ const f0 = fereBicho; fereBicho = (m, mult, op) => {
  if (m && !m.morto && ativo() && m.casca9 && m.casca9.length) { if ((m.cascaT || 0) > M.tempo || m.nasce > 0) return; const c = corDe(op), fora = m.casca9[0]; if (c && c === CONTRA[fora]) { abre9(m, op); if (!(op && op.leve)) M.pausaT = Math.max(M.pausaT, 0.05); return; }
    if (op && op.leve && !c) return; alarma(m); if ((m.tlimT || 0) < M.tempo) { m.tlimT = M.tempo + 0.28; diz('tlim', { m }); faiscas(m.x, m.y - 16, 5, ['#b8b4c4', '#e6e2ee'], 120, 4); CO.errou++; if (m.aoErrar9) m.aoErrar9(c); } m.pop = 0.1;
    if (!CO.dica['e' + CO.cap]) { if (CO.cap === 31) diz9('D31.1'); else if (CO.cap === 32 && fora === 'g') diz9('D32.1'); else if (CO.cap === 33 && fora === 'r') diz9('D33.2'); else if (CO.cap === 35 && fora === 'z') diz9('D35.1'); else if (CO.cap === 39) diz9('D39.1'); } return; }
  f0(m, mult, op);
}; }

/* ---------- O Passo do Avesso: esquivar em cima da água clara ---------- */
{ const e0 = esquivar; esquivar = cmd => {
  const L = M && M.luis, p = ativo() && L && !M.parado && M.pocas9 && !(L.alt > 0) && M.pocas9.find(q => q.c === 'n' && Math.hypot(q.x - L.x, (q.y - L.y) * 1.1) < q.r + 6), o = p && M.pocas9.find(q => q !== p && q.c === 'n' && q.k === p.k); if (!o || CO.cdPasso > M.tempo || L.esqCd > 0) return e0(cmd);
  const f = e0(cmd); if (!f) return f; CO.cdPasso = M.tempo + 0.9; CO.passo9++; for (const q of [p, o]) { q.t = 1; anel(q.x, q.y, 70, '#a8e6f5', 0.4, 8); faiscas(q.x, q.y - 8, 14, ['#bff2ff', '#ffffff'], 200, 5); } L.x = o.x; L.y = o.y; L.esq = null; L.invul = Math.max(L.invul, 0.7); L.vx = L.vy = 0; Som.toca('p_agua'); return f;
}; }

/* ---------- A cada passo ---------- */
const rasto9 = [];
export function passaCascas(dt) {
  for (let i = rasto9.length - 1; i >= 0; i--) if ((rasto9[i].t += dt) > 0.9) rasto9.splice(i, 1); const on = ativo() && estado === 'jogo' && M.pocas9; chip9(on && (CO.eu || M.pocas9.some(q => q.c !== 'n'))); if (CO.on && CO.M !== M) acaba9(); if (!on || M.parado || pausado) return; const L = M.luis;
  /* quem tem casca não perde vida, venha o golpe donde vier */
  for (const m of M.monstros) if (m.casca9 && !m.morto && !m.aliado) { if (m.casca9.length) { if (!m.vc9) m.vc9 = m.vida; m.vida = Math.max(m.vida, m.vc9); } else m.vc9 = 0; }
  /* as poças */
  const aqui = L.alt > 30 ? null : M.pocas9.find(q => q.c !== 'n' && Math.hypot(q.x - L.x, (q.y - L.y) * 1.1) < q.r * 0.9); for (const q of M.pocas9) { if (q.t > 0) q.t -= dt * 2; if (q.fim) q.fim -= dt; } M.pocas9 = M.pocas9.filter(q => !q.fim || q.fim > 0);
  if (aqui !== CO.dentro) { CO.dentro = aqui || null; if (aqui && !CO.eu) molha(aqui.c); }
  const agua = M.pocas9.find(q => q.c === 'n' && Math.hypot(q.x - L.x, q.y - L.y) < q.r + 30); if (agua && CO.cap === 33) diz9('D33.1');
  /* a tinta do Pintor deixa uma poça */
  for (const q of M.marcas) if (q.foi && !q.p9 && q.m && q.m.pinta9) { q.p9 = 1; M.pocas9.push({ c: q.m.pinta9, x: q.x, y: q.y, r: 30, k: 0, t: 1, fim: 11 }); if (M.pocas9.filter(z => z.fim).length > 4) M.pocas9.splice(M.pocas9.findIndex(z => z.fim), 1); } if (M.monstros.some(m => m.pinta9 && !(m.nasce > 0))) diz9('D31.3');
  /* os amigos abrem as cascas contrárias à cor deles */
  if ((CO.tA -= dt) < 0) { CO.tA = 1.9; for (const a of M.monstros) { if (!a.aliado || a.morto || a.fora > 0) continue; const c = CO.aliados[a.quem] === 'eu' ? corEsp() : CO.aliados[a.quem]; if (!c) continue; const m = M.monstros.filter(q => !q.aliado && !q.morto && q.casca9 && q.casca9.length && q.casca9[0] === CONTRA[c] && !chefao(q) && Math.hypot(q.x - a.x, q.y - a.y) < 190).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0]; if (m) { tiro9(a, m, c); abre9(m); } } }
}
const tiro9 = (a, m, c) => { for (let i = 1; i < 7; i++) faiscas(a.x + (m.x - a.x) * i / 7, a.y + (m.y - a.y) * i / 7 - 16, 2, [TINTA9[c][0], TINTA9[c][1]], 40, 4); Som.toca('disparo'); };
function molha(c) {
  const antes = corEsp(), p = PRIM.includes(c); if (p && CO.t.length === 1 && PRIM.includes(CO.t[0]) && CO.t[0] !== c) CO.t = [CO.t[0], c]; else { if (p && CO.t.length > 1 && CO.cap >= 35) diz9('D35.3'); if (p && CO.t.length === 1 && CO.t[0] === c) return; CO.t = [c]; } const n = corEsp(), L = M.luis; if (n === antes) return;
  Som.toca(CO.t.length > 1 ? 'evolui' : 'agua'); anel(L.x, L.y, 64, TINTA9[n][0], 0.4, 9); faiscas(L.x, L.y - 20, 16, [TINTA9[n][0], TINTA9[n][1]], 210, 5); letreiro(`Espada: ${NOME_C[n]}!`, L.x, L.y - 92, TINTA9[n][1], 26, 1.1); if (n === 'l' && CO.cap === 31) diz9('D31.2'); if (c === 'v' && CO.t.length === 1 && CO.cap === 35) diz9('D35.2');
}
/* o que falta pisar para ter a cor c: a poça mais perto que ajuda, ou nada (também serve os robôs) */
export function pocaPara(c, L = M.luis) {
  if (!M.pocas9 || corEsp() === c || CO.eu) return null; const perto = l => l.sort((a, b) => Math.hypot(a.x - L.x, a.y - L.y) - Math.hypot(b.x - L.x, b.y - L.y))[0], d = perto(M.pocas9.filter(q => q.c === c)); if (d) return d; const pr = /*SD*/ { l: ['v', 'y'], g: ['z', 'y'], r: ['z', 'v'] }[c]; if (!pr) return null;
  const um = CO.t.length === 1 && pr.includes(CO.t[0]) ? pr.find(x => x !== CO.t[0]) : null; return perto(M.pocas9.filter(q => (um ? q.c === um : pr.includes(q.c) && q.c !== (CO.t.length === 1 ? CO.t[0] : ''))));
}
/* a cor da espada, e a que ela parte: sempre à vista */
let cx9 = null; function chip9(on) {
  if (!on) { if (cx9 && !cx9.hidden) cx9.hidden = true; CO.chip = ''; return; } if (!cx9) { cx9 = document.createElement('div'); cx9.id = 'cor9'; document.body.append(cx9); } const c = corEsp(), k = c || '-', ve = !M.parado && !conversa && el('fundo').hidden && !enigma; if (cx9.hidden !== !ve) cx9.hidden = !ve; if (CO.chip === k) return; CO.chip = k;
  cx9.innerHTML = c ? `${svgC(c, 40)}<i>›</i>${svgC(CONTRA[c], 30)}` : '<b>Pisa uma poça!</b>'; cx9.style.setProperty('--c', c ? TINTA9[c][0] : '#6a5a86'); pintaSinais(cx9);
}

/* ---------- O que se vê ---------- */
const BOLHA = m => m.junta(FORMAS.meia ? FORMAS.meia(16, 9) : FORMAS.pedra(), [0, 0, 0], 1, '#ffffff', { luz: 1, fino: 1 }).junta(FORMAS.meia(16, 9), [0, 0, 0], [1, -0.55, 1], '#ffffff', { luz: 1, fino: 1 });
export function pintaCascas(t) {
  if (!M || !so()) return; for (const q of rasto9) { const f = q.t / 0.9, x = q.x + Math.cos(q.a) * f * 150, y = q.y + Math.sin(q.a) * f * 120; FX.F.gota(x * U, FX.H(x, y) + 0.1 + Math.sin(f * Math.PI) * 0.3, y * U, 0.14 * (1 - f), TINTA9[q.c][0]); } if (!ativo() || !M.pocas9) return; const FF = FX.F, L = M.luis;
  for (const q of M.pocas9) { const X = q.x * U, Z = q.y * U, Y = FX.H(q.x, q.y), r = q.r * U, k = q.fim ? Math.min(1, q.fim) : 1, [c, c2] = TINTA9[q.c]; FF.veu(X, Y + 0.05, Z, r * 1.15 * k, c, q.c === 'n' ? 0.5 : 0.95, 0.06); FX.mantas.anel(FX.H, q.x, q.y, q.r * 0.9 * k, 6, { ry: q.r * 0.8 * k, cor: c2, cor2: '#ffffff', op: 0.85, y: 0.06 }); brilho(X, Y + 0.12, Z, r * (1 + 0.12 * Math.sin(t * 3 + q.x)), c, 0.55, r * 0.55); cromo3('sin.' + q.c + (q.c === 'n' ? q.k : ''), 48, 48, 24, selo(q.c), X, Y + 0.42 + Math.sin(t * 2.2 + q.x) * 0.05, Z, 0.5); for (let i = 0; i < 3; i++) { const f = (t * 0.6 + i / 3 + q.x * 0.01) % 1, a = i * 2.1 + q.y; FF.gota(X + Math.cos(a) * r * 0.5, Y + 0.05 + f * 0.35, Z + Math.sin(a) * r * 0.45, 0.06 * (1 - f), c2); } }
  const c = corEsp(); if (c) { const X = L.x * U, Z = L.y * U, Y = FX.H(L.x, L.y) + (L.alt || 0) * U; FX.mantas.anel(FX.H, L.x, L.y, 24, 6, { cor: TINTA9[c][0], cor2: TINTA9[c][1], op: 0.9 }); const a = Math.atan2(L.dx, L.dy), s = L.golpe ? 1.5 : 1; for (let i = 0; i < 4; i++) brilho(X + Math.sin(a + 0.55) * (0.45 + i * 0.17), Y + 0.62 + i * 0.1, Z + Math.cos(a + 0.55) * (0.45 + i * 0.17), 0.34 * s, TINTA9[c][0], 0.75); }
  for (const m of M.monstros) { if (!m.casca9 || !TINTA9[m.casca9[0]] || m.morto || m.nasce > 0.2 || m.some > 0) continue; const alto = (ALTO9[m.esp] || 1.1) * (m.escala9 || 1), X = m.x * U, Y = FX.H(m.x, m.y) + (m.alt || 0) * U, Z = m.y * U, r = Math.max(0.62, m.r * U * 1.5), c9 = m.casca9[0], e = 1 + 0.03 * Math.sin(t * 4 + m.id), d = m.casca9[1]; if (!m.oculta9) { FF.usa('casca.' + c9, BOLHA, X, Y + alto * 0.52, Z, t * 0.4, [r * e, alto * 0.68 * e, r * e], { mat: vidro(TINTA9[c9][0], 0.42), tinta: 0, sombra: false, ordem: 4 }); brilho(X, Y + alto * 0.5, Z, r * 1.35, TINTA9[c9][0], 0.34, alto * 0.8); }
    if (m.semSinal9) continue; if (m.fila9) { /* a ordem toda, da esquerda para a direita, para decorar */ const l = m.casca9, e9 = 0.56; l.forEach((c, i) => cromo3('sin.' + c, 48, 48, 24, selo(c), X + (i - (l.length - 1) / 2) * e9, Y + alto + 0.72 + (i ? 0 : 0.07 * Math.sin(t * 6)), Z, i ? 0.4 : 0.54)); continue; } if (d) { FX.mantas.anel(FX.H, m.x, m.y, m.r + 13, 7, { cor: TINTA9[d][0], cor2: TINTA9[d][1], op: 0.9 }); cromo3('sin.' + d, 48, 48, 24, selo(d), X + 0.34, Y + alto + 0.62, Z, 0.34); } cromo3('sin.' + c9, 48, 48, 24, selo(c9), X, Y + alto + 0.5, Z, 0.52); }
}
const ALTO9 = /*SD*/ { gosma: 0.8, brasa: 0.9, faca: 1.2, cavaleiro: 1.35, armadura: 1.5, aluno: 1.3, morcego: 1.0, aguia: 1.1 };
/* para a Fogueira: uma ilha com cascas */
export const POCAS6 = /*SD*/ [['z', -0.55, 0.05, 40], ['v', 0.55, 0.05, 40], ['y', 0, 0.5, 40]];
export const textos9 = () => { const l = [], d = t => l.push([t, '', 0, 1]); for (const k in FALAS31) if (k[0] === 'D') d(FALAS31[k][1]); for (const c in NOME_C) d(`Espada: ${NOME_C[c]}!`); d('Pisa uma poça!'); return l; };
window.CASCAS3 = { CO, CONTRA, corEsp, pocaPara, comeca9, acaba9, ficha9, abre9, diz9, textos9, TINTA9 }; void G;
