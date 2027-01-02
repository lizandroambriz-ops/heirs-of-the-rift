/* =====================================================================
   RITMO: menos conversa, mais ação.
   Na pausa escolhe-se como são as conversas:
     curtas (o normal)   ninguém pára para conversar. As falas ouvem-se e
                         leem-se num balão pequeno, com o jogo a correr, e
                         só ficam as que contam. As cenas da história e os
                         momentos grandes têm uma ou duas falas e avançam
                         sozinhos.
     completas           tudo como no 2D, uma fala de cada vez.
   O que cada conversa faz na história (o que se ganha, o que vem a seguir)
   acontece sempre, e pela mesma ordem: é como se quem joga passasse as
   falas todas de seguida.
   ===================================================================== */
import { G } from './base.js';
import { CENA } from './cena3.js';
import { daChave } from './cinema3.js';

const el = id => document.getElementById(id), GUARDA_R = 'herdeiros-3d-conversas';
export const RITMO = { curto: leCaixa(GUARDA_R) !== 'todas' };
export const curto = () => RITMO.curto && !DOIS && !(REDE && REDE.sala);
export function mudaRitmo(v) { RITMO.curto = v; poeCaixa(GUARDA_R, v ? 'curtas' : 'todas'); if (!v) cala9(); }

/* ---------- As falas que ficam ----------
   Para cada conversa comprida, os números das falas que contam a história. As outras escolhem-se sozinhas: a primeira e a última */
const PICA = {
  noticia: [0, 2], novosNiveis: [3], placa: [1], placaFim: [1], tarde: [2], noiteAz: [1, 3], noiteAntiga: [1, 3], chegaAca: [1, 3, 6], miraChega: [2, 3], boneco: [1], azrakh: [0, 2, 4], cap3: [3], convite: [0, 4], torneio: [0, 1], podio: [0, 5],
  livre: [0, 4], escama: [2, 4], regresso1: [1, 4], raide1Fim: [0], novaVila: [0, 2], cap5: [2, 5], quatro: [0, 1], quatroFim: [0, 4], noite: [2, 3], rapto: [0, 3, 4], coliseu: [0, 1], regresso3: [0, 2], regresso3v: [0, 3], guardioes: [1, 4], povo: [3, 4],
  salva: [0, 1, 5], regresso4: [0, 2], dragaoFim: [0, 2], pais: [0, 2, 5, 6], coroa: [5, 6], cap9: [0, 2], cap9Codigo: [0, 1], cap9Espiao: [2, 3], mesa7: [5, 7], mesaNao: [0, 3], vigiaFim: [1, 4], cap11: [0, 3], cap11Fim: [1, 2], sobrevive: [0, 3], restamDois: [2, 3], darianFim: [1, 6], azrakh2: [1, 2],
  paises9: [1, 4], paises9Fim: [1, 3], asas: [2, 5], chave: [1, 3], celaChega: [0, 4], livres: [1, 2], nove: [3, 4], semNome: [0, 2], segredo: [2, 10], elementais: [0, 4], regresso7: [1, 2], regresso7r: [2, 5], cap16: [2, 6], reinos7: [0, 7], final16: [2, 4], cavaleiroFim: [2, 8],
  cerco: [0, 3], cercoFim: [0, 6], cercoFimR: [5, 7], divide17: [0, 2], cap18: [2, 3], velha: [1, 2], espelho: [2, 3], engolido: [2, 4], verdade: [1, 2, 3], cap19: [0, 4], darian19: [1, 2], volta19: [1, 6], dobros: [0, 3], matNova: [2], livroNovo: [0],
};
/* Os momentos grandes: aqui o jogo pára, mas só para duas ou três falas */
const GRANDES = ['pais', 'salva', 'dragaoFim', 'azrakh', 'verdade', 'rapto', 'cavaleiroFim', 'final16', 'bestaFim', 'mesaNao'];
/* A chegada à aldeia é logo com luta: ver acao3.js */
const CHEGADA9 = [['ferreira', 'You\'re back just in time! They\'re attacking the village!'], ['ferreira', 'Here: it\'s your dad\'s sword!']];

function nomeDaConversa(l) { const t = l[0] && l[0][1]; for (const k of Object.keys(PICA).concat(GRANDES, 'chegada')) { const q = GUIAO[k]; if (!q) continue; if (q === l) return k; if (typeof q === 'function') { try { if (q()[0][1] === t && t) return k; } catch (x) { /* ainda não há jogo */ } } else if (Array.isArray(q[0]) && q[0][1] === t && q.length === l.length) return k; } return ''; }
/* corta uma fala comprida no fim de uma frase, sem estragar o que está entre chavetas ({o|a}) */
const palavras = t => t.replace(/\{[^}|]*\|/g, '').split(/\s+/).filter(Boolean).length;
export function corta9(t, max = 15) { let f = 0, r = '', q = ''; for (let i = 0; i < t.length; i++) { const c = t[i]; q += c; if (c === '{') f++; if (c === '}') f--; if (!f && /[.!?…]/.test(c) && (i + 1 >= t.length || (/\s/.test(t[i + 1]) && /[\p{Lu}{«]/u.test(t[i + 2] || 'A')))) { if (r && palavras(r + q) > max) return r.trim(); r += q; q = ''; } } return (r + q).trim(); }
export function escolhe9(l, nome) {
  if (nome === 'chegada') return CHEGADA9; const p = PICA[nome]; if (p && l.length > p.length) { const r = p.map(i => l[i]).filter(Boolean); if (r.length) return r.map(([q, t]) => [q, corta9(t, 22)]); }
  if (l.length > 2 && !(typeof capAgora === 'function' && capAgora() > 20)) { const resto = l.slice(1).filter(([q]) => q !== 'luis'); l = [l[0], resto[resto.length - 1] || l[l.length - 1]]; } return l.map(([q, t]) => [q, corta9(t)]);
}

/* ---------- O balão: falas com o jogo a correr ---------- */
export const RAD = { l: [], q: null, t: 0, min: 0, lida: false, fora: 0, fns: [], vez: 0, topo: -1 };
let cx = null; function caixa() { if (cx) return cx; cx = document.createElement('div'); cx.id = 'radio'; cx.hidden = true; cx.innerHTML = '<canvas width="112" height="112"></canvas><div><b></b><p role="status"></p></div>'; document.body.append(cx); cx.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); if (RAD.q && RAD.t > 0.25) segue9(); }); return cx; }
export function cala9() { const lia = !!RAD.q; RAD.l = []; RAD.q = null; RAD.vez++; if (cx) { cx.classList.remove('ve'); cx.hidden = true; } document.body.classList.remove('comradio'); window.RADIO3 = 0; if (lia && Voz.aLer === 2) Voz.para(); }
/* a cara de quem fala: a mesma das conversas, desenhada uma vez por fala */
export function cara9(q, onde) { const c = caixa(), cv = onde || c.querySelector('canvas'), v = VOZES[q]; cv.hidden = !v; if (!v) return; const d = el('dRosto'), g2 = cv.getContext('2d'), antes = conversa; try { conversa = { linhas: [[q, 'a']], k: 0, n: 9 }; pintaRosto(); g2.clearRect(0, 0, 112, 112); g2.drawImage(d, 22, 26, 220, 220, 0, 0, 112, 112); } catch (x) { cv.hidden = true; } finally { conversa = antes; } }
function segue9() {
  const eu = ++RAD.vez, q = RAD.l.shift(); if (!q) { cala9(); return; } const [quem, txt] = q, t = cola(adapta(txt)), v = VOZES[quem], c = caixa(), n = palavras(t); RAD.q = { quem, t }; RAD.t = 0; RAD.lida = false; RAD.min = 0.9 + n * 0.33; c.querySelector('b').textContent = v ? v.nome : ''; c.querySelector('p').textContent = t; c.classList.toggle('meu', quem === 'luis'); c.hidden = false; cara9(quem); void c.offsetWidth; c.classList.add('ve'); document.body.classList.add('comradio'); window.RADIO3 = 1; poeTopo();
  if (Voz.auto || (quem === 'mira' && Voz.ha && Som.ligado)) { RAD.min = 0.8 + n * 0.16; lerV([{ t, q: quem, el: c.querySelector('p') }], { peso: 2 }).then(ok => { if (RAD.vez === eu) { RAD.lida = true; if (!ok) RAD.min = 0.9 + n * 0.3; } }); } else RAD.lida = true;
}
/* o balão fica onde estaria a dica, e a dica desce para baixo dele */
function poeTopo() { const c = caixa(), d = el('dica'); document.body.style.setProperty('--radio', c.offsetHeight + 'px'); const base = CENA.on ? (H > W ? 78 : 14) : parseFloat(getComputedStyle(d).top) || 124; if (base !== RAD.topo) { RAD.topo = base; c.style.top = base + 'px'; } }
export function diz9(l) { if (!l.length) return; RAD.l = RAD.l.concat(l.map(q => q.slice())).slice(-8); if (!RAD.q) segue9(); }
let tk = 0;
let TOQUE9 = -9, comeu9 = -9; document.addEventListener('pointerdown', ev => { TOQUE9 = relogio; /* com um cartão à espera, um toque em qualquer sítio passa a frase; esse toque não carrega no cartão que aparece */ if (!RAD.espera || (ev.target.closest && ev.target.closest('#radio'))) return; ev.preventDefault(); ev.stopPropagation(); if (RAD.q && RAD.t > 0.6) { comeu9 = performance.now(); segue9(); if (!RAD.q) espera9(0); } }, true); document.addEventListener('click', ev => { if (ev.isTrusted && performance.now() - comeu9 < 450) { ev.preventDefault(); ev.stopPropagation(); } }, true); const espera9 = v => { if (RAD.espera === v) return; RAD.espera = v; document.body.classList.toggle('falaprimeiro9', !!v); };
{ const s9 = document.createElement('style'); s9.textContent = 'body.falaprimeiro9 #fundo, body.falaprimeiro9 #enigma { visibility: hidden !important; pointer-events: none !important; } body.falaprimeiro9 #radio { z-index: 99; }'; document.head.append(s9); }
function passaRadio(dt) {
  if (!RAD.q) { espera9(0); return; } const tapa9 = !el('fundo').hidden || !!enigma; if (!tapa9) espera9(0); else if (!RAD.espera && !pausado && !conversa && (estado === 'jogo' || estado === 'multidao' || enigma) && relogio - TOQUE9 > 0.35) espera9(1);
  if (RAD.espera) { RAD.fora = 0; RAD.t += dt; if ((RAD.lida && RAD.t > RAD.min) || RAD.t > 4 + RAD.min * 3) segue9(); /* se o som do aparelho parar a meio, a voz nunca diz que acabou: ao fim deste tempo segue-se na mesma */ if (!RAD.q) espera9(0); return; }
  if ((estado !== 'jogo' && estado !== 'multidao') || !el('fundo').hidden || enigma || conversa) { RAD.fora += dt; if (RAD.fora > 0.12 || pausado) cala9(); return; } RAD.fora = 0; if (pausado) return;
  RAD.t += dt; if ((tk += dt) > 0.25) { tk = 0; poeTopo(); } if (RAD.lida && RAD.t > RAD.min) segue9();
}

/* ---------- As conversas ---------- */
const f0 = fala; fala = (l, depois, fundo) => {
  if (!l || !l.length || !curto()) { f0(l, depois, fundo); return; } const nome = nomeDaConversa(l), c = escolhe9(l, nome);
  if (fundo || GRANDES.includes(nome) || CENA.on || estado !== 'jogo' || !M) { cala9(); palco9(l, nome, depois, fundo); if (conversa) conversa.auto = 1; return; }
  /* o que a conversa ia fazer no fim faz-se no passo seguinte, com o mundo parado até lá, como se se passassem as falas todas */
  M.parado = 'fala'; calaDica(); el('dialogo').hidden = true; RAD.fns.push({ f: depois, M }); diz9(c);
};
const quais9 = (l, nome, c) => { const p = PICA[nome]; if (p && l.length > p.length) return p.filter(i => l[i]); if (l.length < 3) return l.map((q, i) => i); return [0, l.map(q => q[0] + corta9(q[1])).lastIndexOf(c[1].join(''))]; };
let SO9 = null; const prox0 = proximaFala; proximaFala = () => { const c = conversa; if (c && SO9) { c.so = SO9; SO9 = null; } if (c && c.so && !(c.k >= 0 && c.n < c.linhas[c.k][1].length)) { const i = c.k < 0 ? 0 : c.so.indexOf(c.k) + 1; c.k = (i < c.so.length ? c.so[i] : c.linhas.length) - 1; c.n = 1e9; } prox0(); };
const palco9 = (l, nome, depois, fundo) => { const c = escolhe9(l, nome); if (nome === 'chegada' || nome === 'volta19') { f0(c, depois, fundo); return; } const cheia = l.slice(); SO9 = quais9(l, nome, c); SO9.forEach((i, j) => { cheia[i] = c[j]; }); f0(cheia, depois, fundo); };
/* as cenas e os momentos grandes avançam sozinhos, quando a voz acaba (ou quando já houve tempo de ler) */
function passaAuto(dt) {
  const c = conversa; if (c && c.auto) { const t = c.linhas[c.k][1]; if (c.kA !== c.k) { c.kA = c.k; c.tA = 0; } c.tA += dt; const n = palavras(t), voz = Voz.auto && Voz.aLer === 4; if (c.n >= t.length && !voz && c.tA > (Voz.auto ? 0.8 + n * 0.18 : 1.1 + n * 0.3) && !pausado) proximaFala(); return; }
  if (estado === 'historia' && !pausado && curto()) { const n = palavras(el('hTexto').textContent); if (cenaT > Math.max(2.6, 1.1 + n * (Voz.auto ? 0.2 : 0.3)) && !(Voz.auto && Voz.aLer === 4 && cenaT < 12)) segueHistoria(); }
}
const a0 = avanca; avanca = dt => {
  if (RAD.fns.length && !CENA.on && !pausado) { const q = RAD.fns.shift(); if (M && M === q.M && M.parado === 'fala') M.parado = null; /* se entretanto se mudou de sítio, a conversa volta a aparecer quando se lá voltar: não se faz aqui o que era para fazer lá */ if (q.f && M && (M === q.M || (M.i === q.M.i && !!M.academia === !!q.M.academia && M.lugar === q.M.lugar))) q.f(); }
  a0(dt); passaRadio(dt); passaAuto(dt); passaSessao(dt); vigia9(dt);
};
/* Rede de segurança: o jogo nunca fica parado à espera de uma conversa que não existe. Ao fim de 4 segundos sem nada à vista, segue */
let parado9 = 0; export const REDE9 = { vezes: 0 }; function vigia9(dt) {
  if (estado !== 'jogo' || !M || !(M.parado === 'fala' || pausado) || conversa || enigma || !el('fundo').hidden || CENA.on || RAD.fns.length || apresenta || (window.ESTRADA3 && ESTRADA3.EST.on) || (window.LUZ3 && LUZ3.LUZ.f)) { parado9 = 0; return; } if ((parado9 += dt) < (window.SEMREDE9 ? 1e9 : 4)) return; parado9 = 0; REDE9.vezes++; REDE9.ultima = [M.parado, pausado, M.i, M.lugar || (M.academia ? 'academia' : ''), Math.round(J.tempo)]; if (M.parado === 'fala') M.parado = null; pausado = false;
}
/* um portal que ainda não se abre: empurra-se o herói para fora dele, e o aviso só se repete passado um bocado (com o jogo a andar, dizia-se a cada passo) */
{ const a0 = afastaDoPortal, perto = (p, L) => Math.hypot(L.x - p.x, L.y - lim(L.y, p.y - 62, p.y)) < p.r + 16; let T = -99, I = -1; afastaDoPortal = i => { a0(i); T = relogio; I = i; const p = M.portais[i], L = M.luis; for (let k = 0; k < 9 && perto(p, L); k++) { const d = Math.hypot(L.x, L.y) || 1; L.x -= L.x / d * 14; L.y -= L.y / d * 14; } empurra(L, 12); L.vx = L.vy = 0; };
  const p0 = REACOES.portal; REACOES.portal = ev => { if (curto() && ev.i === I && relogio - T < 7) { afastaDoPortal(ev.i); if (M.parado === 'portal') M.parado = null; return; } p0(ev); }; }
/* a história não atropela as falas: o que vem a seguir espera que o balão acabe (no máximo 7 segundos) */
const qd0 = quandoDer; quandoDer = (fn, v) => { if (!curto() || !RAD.q) { qd0(fn, v); return; } const t0 = relogio, m9 = M; const vai = () => { if (M !== m9) { qd0(fn, v); return; } if (RAD.q && relogio - t0 < 7) { setTimeout(vai, 300); return; } qd0(fn, v); }; setTimeout(vai, 300); };

/* ---------- O princípio em quatro imagens ---------- */
const HIST9 = [[0, '{N} lived happily with Mum and Dad.'], [1, 'One night, the sky tore open!'], [3, 'And the dragons took Mum and Dad away.'], [4, '{N} trained, grew up and came back to fight.']];
let hc = null; const c0 = cenasAgora; cenasAgora = () => { if (estado !== 'historia' || !curto()) return c0(); if (!hc) hc = HIST9.map(([i, texto]) => { const o = { ...HISTORIA[i], texto }; daChave(o, 'h' + i); return o; }); return hc; };

/* ---------- Um bom sítio para parar ----------
   Quando começa um capítulo e já se joga há muito tempo, diz-se que está tudo guardado. É só uma frase: não pára nada, não promete nada e não se repete */
const SESSAO = { t: 0, dito: 0 }; const longa9 = () => 60 * (10 + 2.5 * ((window.MEDIDA3 ? Math.min(12, MEDIDA3.idade9()) : 8) - 5));      // 10 minutos aos 5 anos, 27 aos 12
function passaSessao(dt) {
  if (!pausado && document.visibilityState !== 'hidden') SESSAO.t += dt; if (!J || !J.feitos || DOIS || SESSAO.dito > 1) return; const c = capAgora(); if (SESSAO.J !== J) { SESSAO.J = J; SESSAO.cap = c; } else if (c !== SESSAO.cap) { SESSAO.cap = c; if (SESSAO.t > longa9()) SESSAO.dito = 1; }
  if (SESSAO.dito !== 1) return; if ((window.ESTRADA3 && ESTRADA3.EST.on) || estado !== 'jogo' || !M || M.parado || conversa || enigma || RAD.q || CENA.on || !el('fundo').hidden || !el('capit').hidden || el('dica').classList.contains('ve') || M.ataque9 || M.raide || M.desafio || M.chefe) { SESSAO.calma = 0; return; } if ((SESSAO.calma = (SESSAO.calma || 0) + dt) < 1.5) return; SESSAO.dito = 2; guardaSe(); dica('Everything is saved. If you want to stop, this is a good place!', 7); }

/* o botão da pausa */
const botao = volta => [`Talking: ${RITMO.curto ? 'short' : 'full'}`, () => { Som.toca('toque'); mudaRitmo(!RITMO.curto); fecha(); volta(); }, 'outro meio longoB'];
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...CHEGADA9.map(([q, t]) => [t, q]), ...HIST9.map(q => [q[1], '']), ['Talking: short', ''], ['Talking: full', ''], ['Everything is saved. If you want to stop, this is a good place!', '']);
window.RITMO3 = { SESSAO, RITMO, RAD, botao, mudaRitmo, cala9, diz9, curto, escolhe9, corta9, PICA, GRANDES }; void G;
