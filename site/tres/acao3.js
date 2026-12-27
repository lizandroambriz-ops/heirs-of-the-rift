/* =====================================================================
   AÇÃO: há sempre luta por perto.
   1. A chegada à aldeia: em vez de um treino com uma gosma, a aldeia está
      a ser atacada. Três vagas, com o Rei Gosma no fim, que ensinam a
      andar, a atacar, a saltar e a cair com força.
   2. O diretor: quando passa muito tempo sem luta, na aldeia ou dentro de
      uma fenda, abre-se uma fenda pequena ali ao pé e saem monstros.
   3. Cabeça e luta, à vez: na aldeia e na Academia, quem acaba uma lição ou
      um enigma tem logo uma luta pequena, com a espada acesa pelas respostas
      que acertou (3 segundos por cada uma). Aprender dá força, e vê-se.
   Não mexe na história: os monstros daqui dão metade dos pontos e uma mão
   cheia de moedas, e nunca aparecem com um cartão, um enigma, um chefe ou
   um ataque à aldeia a meio, nem nos jogos a dois.
   ===================================================================== */
import { G, TAU, lim, lerp } from './base.js';
import { U } from './chao.js';
import { FORMAS } from './formas.js';
import { FX, grao3 } from './efeitos3.js';
import { CAM } from './motor3.js';
import { CENA } from './cena3.js';
import { brilho } from './cinema3.js';
import { curto, diz9, RAD } from './ritmo3.js';
import { livre9 } from './salto3.js';
import { chegaPerto } from './destaque3.js';
import { idade9 } from './medida3.js';

const H = (x, y) => FX.H(x, y), el = id => document.getElementById(id), escolhe3 = l => l[Math.floor(Math.random() * l.length)];
export const ACAO = { calma: 0, espera: 40, s: '', n: 0, foge: 0, ligado: 1, cabeca: 0, certas: 0, depois: 0 };
/* quanto se pensou desde a última luta. Só conta depois do primeiro dia de treino, e só o que se responde num enigma ou numa lição */
{ const f0 = afina, e0 = fimE; afina = (h, certo) => { f0(h, certo); if (DOIS || !enigma || !J.feitos.treino) return; ACAO.cabeca++; if (certo) ACAO.certas++; }; fimE = ganhou => { const q = enigma; if (q && !DOIS && J.feitos.treino && q.tipo !== 'aula' && (ganhou || q.ronda)) { ACAO.cabeca = Math.max(2, ACAO.cabeca); if (ganhou) ACAO.certas = Math.max(ACAO.certas, Math.min(4, 1 + q.rondas)); } e0(ganhou); }; }
const estrada = () => !!(window.ESTRADA3 && ESTRADA3.EST.on);

/* ---------- As falas, curtas ---------- */
const AVISOS = { academia: [['mestra', 'Monstros na Academia! Mostra o que sabes!'], ['mira', 'Look! Monsters!']], vila: [['guarda', 'Cuidado! Abriu-se uma fenda pequena!'], ['menina', 'Monstros! Ali!'], ['ferreira', 'Vêm aí monstros! Mostra-lhes!'], ['azrakh', 'Cheira-me a monstros!']], fenda: [['luis', 'Uma emboscada? Venham todos!'], ['azrakh', 'Emboscada! Estão por todo o lado!'], ['luis', 'Mais? Ainda bem!']] };
const FINS = { vila: [['menina', 'Uau! Foste incrível!'], ['guarda', 'A aldeia está segura. Obrigado!'], ['azrakh', 'Já acabou? Que pena!']], fenda: [['azrakh', 'Já acabou? Que pena!'], ['luis', 'O próximo!']] };
const tem9 = l => l.filter(([q]) => q !== 'azrakh' || (J.feitos && J.feitos.azrakh));
const DICA9 = { anda: ['Arrasta o dedo no lado esquerdo para andar, e carrega na espada!', 'Anda com WASD e ataca com o rato!'], salta: ['O botão verde salta. Cai em cima deles!', 'Salta com espaço. Cai em cima deles!'], rei: ['O Rei Gosma! Salta por cima das ondas!', 'O Rei Gosma! Salta por cima das ondas!'], pica: ['Salta e, no ar, carrega na espada!', 'Salta e, no ar, ataca!'] };
const ensina9 = (k, s = 6) => dica(DICA9[k][dedo ? 0 : 1], s);

/* ---------- As vagas ---------- */
/* em que direção se está a ver: as fendas abrem-se à frente de quem joga */
const frente9 = () => Math.atan2(-Math.cos(CAM.yaw), -Math.sin(CAM.yaw));
function sitio9(d, a) {
  const L = M.luis, serve = p => livre9(p.x, p.y, 26) && !(M.muro && separados(p, L)); for (let v = 0; v < 46; v++) { const q = a + (Math.random() - 0.5) * (0.5 + v * 0.12), r = d * (1 + (Math.random() - 0.5) * 0.4), p = { x: L.x + Math.cos(q) * r, y: L.y + Math.sin(q) * r }; if (serve(p)) return p; }
  const p = { x: L.x + Math.cos(a) * d * 0.5, y: L.y + Math.sin(a) * d * 0.5 }; empurra(p, 20); prende(M, p, 40); return p;
}
export function comecaAtaque(op) { if (!M) return; M.ataque9 = { vagas: op.vagas, k: -1, t: 0, tv: 0, espera: op.espera === undefined ? 0.6 : op.espera, fim: op.fim || null, moedas: op.moedas || 10, chegada: op.chegada || 0, fins: op.fins, ganha9: op.ganha9 }; M.fendinhas = M.fendinhas || []; ACAO.calma = 0; ACAO.foge = 0; Som.musica('luta'); }
function abreVaga(A) {
  const v = A.vagas[++A.k]; A.tv = 0; const lista = v.l.flatMap(([e, n]) => Array.from({ length: n }, () => e)), nf = v.rei ? 1 : Math.min(3, Math.max(1, Math.round(lista.length / 2.6))), a0 = frente9(), portas = []; for (let i = 0; i < nf; i++) { const p = sitio9(v.rei ? 190 : 165, a0 + (i - (nf - 1) / 2) * 0.95); portas.push({ x: p.x, y: p.y, t: 0, dura: 0.9 + Math.ceil(lista.length / nf) * 0.2, k: v.rei ? 1.7 : 1, a: Math.random() * 6 }); } M.fendinhas.push(...portas); Som.toca('portal'); treme(v.rei ? 9 : 5);
  lista.forEach((esp, i) => { const p = portas[i % nf], a = Math.atan2(M.luis.y - p.y, M.luis.x - p.x) + (Math.random() - 0.5) * 1.8, rei = v.rei && !i, m = criarBicho(esp, Math.max(1, v.n() + (rei ? 1 : 0)), p.x + Math.cos(a) * 14, p.y + Math.sin(a) * 14, { emb: 1, alerta: true, visao: 900, nasce: 0.55 + Math.floor(i / nf) * 0.2, casa: { x: p.x, y: p.y }, murro: v.murro || 0.7, ...(rei ? { rei9: 1, r: 43, peso: 7, vel: 74, perto: 118, golpes: ['onda', 'salta'] } : v.elite && !i ? { elite: true } : {}) }); m.vidaMax = rei ? v.rei : Math.max(1.6, m.vidaMax * (v.vida || 0.5)); m.vida = m.vidaMax; m.cd = 0.5 + Math.random(); m.ex = Math.cos(a) * 190; m.ey = Math.sin(a) * 190; });
  if (v.faz) v.faz(); if (!A.k && A.ganha9) acendeCom(A.ganha9);
}
/* as respostas certas da lição acendem a espada para esta luta */
function acendeCom(n) { const Z = window.LUZ3 && LUZ3.LUZ, L = M.luis; if (!Z || !J.espada) return; Z.poder = Math.max(Z.poder, Math.min(15, n * 3)); letreiro(n > 1 ? `${n} respostas certas!` : 'Uma resposta certa!', L.x, L.y - 128, '#ffe27a', 28, 1.9); anel(L.x, L.y, 120, '#ffd24a', 0.6, 12); faiscas(L.x, L.y - 24, 26, ['#ffd24a', '#ffffff', '#fff3c0'], 280, 6); Som.toca('evolui'); umaVez('cabeca9', 'As respostas certas acendem a tua espada!', 5); }
function acabaAtaque(A) {
  M.ataque9 = null; ACAO.calma = 0; ACAO.n++; ACAO.espera = M.i < 0 ? 80 : 36; const L = M.luis; for (let i = 0; i < 3; i++) soltaMoedas(L.x + (Math.random() - 0.5) * 120, L.y + (Math.random() - 0.5) * 90, Math.ceil(A.moedas / 3)); if (L.vida < vidaMax() * 0.7) solta('coracao', L.x + 30, L.y - 20); letreiro(A.chegada ? 'Aldeia salva!' : 'Fenda fechada!', L.x, L.y - 112, '#ffe27a', 31, 1.9); anel(L.x, L.y, 150, '#ffe27a', 0.6, 12); faiscas(L.x, L.y - 20, 34, ['#ffe27a', '#ffffff', '#ff9cc2'], 300, 6); Som.toca('grande'); Som.musica(musicaDaqui()); if (A.fins && A.fins.length) diz9([escolhe3(A.fins)]); guardaSe(); if (A.fim) A.fim();
}
function passaAtaque(A, dt) {
  A.t += dt; A.tv += dt; const L = M.luis, l = M.monstros.filter(m => m.emb && !m.morto); if (A.k < 0) { if (A.t > A.espera) abreVaga(A); return; }
  /* quem fugiu para longe não fica preso a uma luta que não quer */
  const perto = l.some(m => Math.hypot(m.x - L.x, m.y - L.y) < 640); if (l.length && !perto && !A.chegada) { if ((ACAO.foge += dt) > 7) { for (const m of l) { m.morto = true; diz('foge', { m }); } M.monstros = M.monstros.filter(m => !m.morto); M.ataque9 = null; ACAO.calma = 0; ACAO.espera = 45; Som.musica(musicaDaqui()); } return; } ACAO.foge = 0;
  for (const m of l) if (!m.alerta && !(m.nasce > 0) && Math.hypot(m.x - L.x, m.y - L.y) < 520) m.alerta = true;
  const ultima = A.k >= A.vagas.length - 1; if (!l.length && A.tv > 1.1) { if (ultima) acabaAtaque(A); else abreVaga(A); } else if (!ultima && l.length < 2 && A.tv > 9) abreVaga(A);
}

/* ---------- 1. A chegada ---------- */
const nivel9 = d => () => Math.max(1, meuNivel() - d + (Math.random() < 0.4 ? 1 : 0));
export function batalhaChegada(fim) {
  chegaPerto(2.2, 7); /* começa junto ao herói: «És tu!» */
  comecaAtaque({ chegada: 1, espera: 0.3, moedas: 15, fim: () => { J.feitos.batalha9 = 1; J.feitos.saltou = 1; guarda(); if (window.TITULO1) TITULO1(); setTimeout(() => { if (M && M.i < 0) fim(); }, 2600); }, vagas: [
    { l: [['gosma', 5]], n: nivel9(1), vida: 0.6, murro: 0.45, faz: () => ensina9('anda', 7) },
    { l: [['gosma', 4], ['cogumelo', 2]], n: nivel9(1), vida: 0.55, murro: 0.45, faz: () => ensina9('salta', 7) },
    { l: [['gosma', 3]], n: nivel9(0), vida: 0.6, murro: 0.5, rei: 17, faz: () => { ensina9('rei', 6); setTimeout(() => { if (M && M.monstros.some(m => m.rei9 && !m.morto)) ensina9('pica', 6); }, 7000); } },
  ] });
}
{ const t0 = treino; treino = () => { if (!curto() || !M || M.i >= 0 || J.feitos.treino) { t0(); return; } if (J.feitos.batalha9) { quandoLivre(700, fimDoTreino, -1); return; } batalhaChegada(() => quandoLivre(200, fimDoTreino, -1)); }; }
/* o Rei Gosma, quando cai, parte-se em gosmas pequenas */
{ const v0 = REACOES.vitoria; REACOES.vitoria = ev => { v0(ev); const m = ev && ev.m; if (!m || !m.rei9 || !M) return; letreiro('Partiu-se!', m.x, m.y - 80, '#a6f56b', 28, 1.2); treme(12); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU, q = criarBicho('gosma', Math.max(1, m.nivel - 1), m.x + Math.cos(a) * 18, m.y + Math.sin(a) * 18, { emb: 1, alerta: true, visao: 900, nasce: 0.12, murro: 0.45 }); q.vidaMax = q.vida = 1.6; q.ex = Math.cos(a) * 330; q.ey = Math.sin(a) * 330; } }; }
/* na chegada ninguém perde: abaixo de um terço da vida, cada golpe só tira um ponto. E os outros avisos esperam pela sua vez */
/* os golpes são do tamanho de quem joga: aos 5 e 6 anos as mãos ainda são lentas, e cair três vezes seguidas faz largar o jogo. Quem já caiu nesta fenda também leva menos. Não mexe nos jogos a dois nem em quem não disse a idade */
const leve9 = () => { const a = (J && J.idade3) || 0; return !a || a > 10 || DOIS || (REDE && REDE.sala) ? 1 : (a < 7 ? 0.6 : a < 9 ? 0.9 : 1) * Math.pow(0.86, Math.min(3, (M && M.azar) || 0)); };
{ const f0 = fereLuis; fereLuis = (dano, m, emp) => f0(dano * leve9(), m, emp); }
const chega9 = () => !!(M && M.ataque9 && M.ataque9.chegada), segura9 = () => !!(M && M.ataque9 && M.ataque9.ganha9 !== undefined && idade9() < 10); /* a luta que se ganhou a pensar também não faz cair ninguém pequeno */
{ const f0 = fereLuis; fereLuis = (dano, m, emp) => { if (!chega9() && !segura9()) return f0(dano, m, emp); const L = M.luis; if (L.vida < 6) L.vida = 6; return f0(L.vida < vidaMax() * 0.34 ? 0.01 : dano, m, emp); }; const u0 = umaVez; umaVez = (k, txt, dura) => (chega9() ? false : u0(k, txt, dura)); }
/* os monstros daqui valem metade dos pontos: quem manda no nível continua a ser a história */
{ const p0 = pontosLuta; pontosLuta = m => (m && m.emb ? Math.max(1, Math.round(p0(m) * 0.5)) : p0(m)); }

/* ---------- 2. O diretor ---------- */
const podeAcao = () => ACAO.ligado && !(window.LUZ3 && LUZ3.haLuz() && LUZ3.falta() <= 0) && !DOIS && !(REDE && REDE.sala) && !M.lugar && !M.mem && !M.cela && !M.raide && !M.desafio && !M.anel && !M.chefe && !M.fim && !M.peleja && !M.multi && !M.pista && !fecho && J.feitos.treino && !(M.i === CORACAO) && !(M.i === TORRE) && M.monstros.length < 46;
function abreEmboscada(certas) {
  const vila = M.i < 0, i = vila ? lim(J.fechadas, 0, 7) : M.i, F = FENDAS[i] || FENDAS[0], esp = (F.especies || ['gosma', 'cogumelo']).slice(), n = lim(4 + Math.floor(meuNivel() / 12), 4, 7), niv = vila ? nivel9(2) : () => inteiro(F.nasce[0], F.nasce[1]), k = M.academia ? 'academia' : vila ? 'vila' : 'fenda', L = M.luis; if (L.dragao > 0 && L.vida <= 0) return; if (!RAD.q) diz9([escolhe3(tem9(AVISOS[k]))]);
  const vagas = [{ l: [[esp[0], n]], n: niv, vida: 0.5 }, { l: [[esp[1] || esp[0], 2], [esp[0], n - 2]], n: niv, vida: 0.5, elite: Math.random() < 0.35 }]; if (ACAO.n % 3 === 2) vagas.push({ l: [['gosma', 1], [esp[0], 2]], n: niv, vida: 0.5, rei: 13 + meuNivel() * 0.12 }); comecaAtaque({ vagas, ganha9: certas, moedas: 9 + Math.min(12, J.fechadas * 2), fins: Math.random() < 0.6 ? tem9(FINS[k === 'fenda' ? k : 'vila']) : null });
}
export function passaAcao(dt) {
  if (!J || !J.feitos || !M || estado !== 'jogo' || pausado || M.parado) return; if (M.fendinhas) { for (const f of M.fendinhas) f.t += dt; M.fendinhas = M.fendinhas.filter(f => f.t < f.dura + 0.5); }
  if (window.LUZ3 && LUZ3.LUZ.f) return; /* com o tempo parado, os monstros esperam */ if (M.ataque9) { if (M.raide || M.chefe || M.anel || M.desafio) { M.ataque9 = null; return; } passaAtaque(M.ataque9, dt); return; } if (conversa || enigma || !el('fundo').hidden || CENA.on || estrada() || !podeAcao()) { if (M.i < 0) ACAO.calma = 0; return; }
  /* acabou de pensar: agora é a vez da espada */
  if (ACAO.cabeca > 1 && (M.i < 0 || M.academia)) { if ((ACAO.depois += dt) > 1) { const c = ACAO.certas; ACAO.cabeca = ACAO.certas = ACAO.depois = 0; abreEmboscada(c); } return; } ACAO.depois = 0;
  /* na aldeia, quem está ocupado (a vender, a colher, a construir, a ajudar) não é incomodado */
  if (M.i < 0) { const s = J.moedas + '|' + J.enigmas + '|' + J.contas + '|' + Object.values(J.bens || {}).join(); if (s !== ACAO.s) { ACAO.s = s; ACAO.calma = Math.min(ACAO.calma, 20); } }
  const L = M.luis; if (M.monstros.some(m => m.alerta && !m.morto && !m.dorme && Math.hypot(m.x - L.x, m.y - L.y) < 400)) { ACAO.calma = Math.min(ACAO.calma, ACAO.espera * 0.4); return; } ACAO.calma += dt; if (ACAO.calma > ACAO.espera && !(M.contexto && ACAO.calma < ACAO.espera + 6)) abreEmboscada();
}
{ const r0 = REACOES.renasceu; REACOES.renasceu = ev => { r0(ev); if (M && M.ataque9 && !M.ataque9.chegada) { M.monstros = M.monstros.filter(m => !m.emb); M.ataque9 = null; ACAO.calma = 0; ACAO.espera = 45; } }; }

/* ---------- O que se vê ---------- */
const LUZ = { luz: 1, fino: 1 }, FENDA9 = m => m.junta(FORMAS.gema(), [0, 1.05, 0], [0.46, 1.05, 0.2], '#ff2e7e', LUZ).junta(FORMAS.gema(), [0, 1.05, 0.03], [0.24, 0.74, 0.2], '#ffd0e4', LUZ).junta(FORMAS.gema(), [0, 1.05, 0.06], [0.13, 0.5, 0.19], '#ffffff', LUZ);
const COROA9 = m => { m.cil(0, 0.07, 0, 0.3, 0.14, ['#e09a12', '#ffd23c'], { s: 14 }); for (let i = 0; i < 7; i++) { const a = i * TAU / 7; m.cone(Math.cos(a) * 0.27, 0.24, Math.sin(a) * 0.27, 0.075, 0.24, '#ffd23c', { s: 5 }); if (i % 2) m.esf(Math.cos(a) * 0.3, 0.07, Math.sin(a) * 0.3, 0.05, '#ff2e7e', LUZ); } };
export function pintaAcao(t) {
  if (!M) return; const F = FX.F;
  if (M.fendinhas) for (const f of M.fendinhas) { const a = lim(f.t / 0.32, 0, 1), z = lim((f.dura + 0.4 - f.t) / 0.32, 0, 1), k = Math.min(a, z), pop = f.k * (a < 1 ? k * (1.25 - 0.25 * a) : k), x = f.x * U, y = H(f.x, f.y), w = f.y * U, r = Math.atan2(G.camara.position.x - x, G.camara.position.z - w); if (k <= 0) continue; F.usa('fendinha', FENDA9, x, y + 0.05, w, r, [pop * (1 + Math.sin(t * 13 + f.a) * 0.08), pop * (1 + Math.sin(t * 9) * 0.05), pop], { tinta: 0.03, sombra: false }); brilho(x, y + 1.1 * f.k, w, 3.4 * pop, '#ff3f8c', 0.65); FX.mantas.anel(FX.H, f.x, f.y, 40 * f.k * k + Math.sin(t * 8) * 3, 9, { cor: '#ff2e7e', cor2: '#ffd0e4', op: 0.8 * k }); if (Math.random() < 0.5) grao3(x + (Math.random() - 0.5) * 0.9, y + Math.random() * 1.9, w + (Math.random() - 0.5) * 0.5, 1.3, 0.5, 0.08, Math.random() < 0.5 ? '#ff7fb8' : '#ffffff', -1); }
  for (const m of M.monstros) if (m.rei9 && !m.morto) { const e = m.nasce > 0 ? Math.max(0.05, 1 - m.nasce / 0.55) : 1, h = (ALTURA[m.esp] * escala(m) * e + m.alt * 1.35) * U; F.usa('coroa9', COROA9, m.x * U, H(m.x, m.y) + h * 0.98, m.y * U, t * 0.6, 1.35 * e, { tinta: 0.024 }); }
}
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(['As respostas certas acendem a tua espada!', ''], ...Object.values(AVISOS).concat(Object.values(FINS)).flat().map(([q, t]) => [t, q]), ...Object.values(DICA9).flat().map(t => [t, '']));
window.ACAO3 = { ACAO, comecaAtaque, batalhaChegada, abreEmboscada, passaAcao }; void lerp;
