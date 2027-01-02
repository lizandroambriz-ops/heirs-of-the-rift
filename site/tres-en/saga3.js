/* =====================================================================
   A SAGA: os capítulos depois do 20. O Livro II, «A Vingança do Conde»,
   vai do 21 ao 30. Cada capítulo é uma lista de passos, e cada passo tem:
     q      com quem se fala para começar (sem q, começa logo a seguir)
     dica   o que se lê no mapa e por baixo da seta
     antes  o que se diz antes; depois = o que se diz a seguir
     faz    { t: tipo, ... }: luta, chefe, licao, enigma, voo, corrida,
            raide, poder ou nada
   Para juntar capítulos basta juntar fichas a LIVRO2 (e a tradução).
   J.saga = { c: capítulo, p: passo, a: já se disse o antes, f: já se fez,
              v: ilha para onde se tem de voar, r: corrida pedida }
   ===================================================================== */
import { G, TAU, lim, lerp } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { ECRA } from './motor3.js';
import { SITIOS3 } from './mundo3.js';
import { TEMAS as T3 } from './ceu.js';
import { GENTE as G3 } from './gente.js';
import { pessoaL } from './lugares3.js';
import { azr3 } from './aldeia3.js';
import { FORMAS } from './formas.js';
import { ARENA, ENTRADAS } from './ilhas3.js';
import { VOO, aterra, saiVoo } from './voo3.js';
import { BIL, comecaBilhete, pintaBilhete } from './licoes3.js';
import { poeChao, pintaLuta } from './luta3.js';
import { pintaCeu } from './memoria3.js';
import { pintaFogo } from './fogueira3.js';
import { pintaCascas } from './cascas3.js';
import { corridas } from './ceu3.js';
import { LIVRO3 as LISTA31 } from './livro3lista.js';

export const PRIMEIRO = 21;
export const LIVRO2 = [
  { nome: 'Black Feathers', etapa: 'A new shadow', resumo: 'Black feathers fell from the sky. Baron Raven had a brother, and he wants revenge!', passos: [
    { q: 'guarda', dica: 'Talk to the Guard. Black feathers are falling from the sky!', antes: [['', 'One quiet morning, black feathers began to fall from the sky.'], ['menina', 'They\'re so pretty! Can I keep one?'], ['guarda', 'Don\'t touch them! There are strange soldiers in the field, and they brought them here.']], faz: { t: 'luta', txt: 'Four feather soldiers are walking around the village.', deles: ['espectro', 'morcego', 'cavaleiro', 'morcego'], ondas: [['espectro', 'morcego', 'espectro', 'morcego'], ['cavaleiro', 'espectro', 'cavaleiro', 'morcego']], n: -4 } },
    { antes: [['luis', 'One of them dropped a letter. It\'s in code!']], faz: { t: 'enigma', e: 'cifra', h: 'logica', titulo: 'The feather letter', msg: ['', ['AVENGE', 'BARON', 'RAVEN'], 'I will avenge Baron Raven.'] }, depois: [['conde', 'You took my brother from me. Now I will take everything from you. Signed: Count Raven.'], ['luis', 'The Baron has a brother?!']] },
    { faz: { t: 'chefe', txt: 'The feather captain stayed behind, and he won\'t leave.', esp: 'armadura', nome: 'Feather Captain', vida: 52, golpes: ['corteG', 'investe', 'onda'], cortes: [0.5], n: 0 }, depois: [['mestra', 'An angry brother is more dangerous than an army. We must be ready.']] },
  ] },
  { nome: 'The Broken Wall', etapa: 'Rebuilding', resumo: 'The Count broke the wall at night. {N} did the sums, the village worked, and it stood tall again.', passos: [
    { q: 'ferreira', dica: 'Talk to the Blacksmith. The wall is broken!', chega: 'parte', cena: 'noite', antes: [['ferreira', 'They came at night, without a sound. Look what they did to our wall!'], ['luis', 'Then let\'s rebuild it. How many bricks do we need?']], faz: { t: 'enigma', e: 'tijolos', h: 'matematica', titulo: 'The bricks for the wall', sobe: 1 }, depois: [['ferreira', 'Right sums, straight wall! It\'s standing again.']], fim: 'repara' },
    { q: 'guarda', dica: 'Talk to the Guard. They\'ll be back!', antes: [['guarda', 'They\'re coming again. This time, we\'re waiting for them!']], faz: { t: 'raide', lado: 'S', txt: 'Protect the village! Don\'t let any house burn.' } },
    { q: 'mestra', dica: 'Talk to Mistress Aurora.', antes: [['mestra', 'A village is rebuilt with ideas too. Will you help me tidy the books?']], faz: { t: 'licao', c: 18, h: 'cultura', titulo: 'The village books' }, depois: [['menina', 'It\'s even prettier than before!']] },
  ] },
  { nome: 'The Princess Disappears', etapa: 'Inês\'s plan', resumo: 'The Count took Inês. But she let him catch her, to find out where he hides.', passos: [
    { q: 'princesa', outra: 'mestra', dica: 'Talk to Princess Inês. She has a plan.', antes: [['princesa', 'The Count is looking for me. He wants to use me to catch you.'], ['luis', 'This time, nobody is taking you!'], ['princesa', 'I have a plan. Do you trust me?'], ['luis', 'Always.']], faz: { t: 'luta', txt: 'There are lots of them! Inês fights by your side.', deles: ['diabrete', 'espectro', 'diabrete', 'espectro'], ondas: [['gosma*', 'gosma*', 'cogumelo*', 'gosma*', 'aguia'], ['aguia', 'espectro', 'diabrete', 'espectro', 'diabrete']], chao: ['espinhos', 4], nossos: ['princesa'], n: -3, cena: 'leva', usa: [1, 2] }, depois: [['', 'The Count swooped down from the sky, grabbed Inês and took her away. And she... winked at you.'], ['conde', 'The princess is mine!'], ['princesa', 'Follow my potions, {N}!']], fim: 'leva' },
    { antes: [['mira', 'Look! She left a note, in Portuguese!']], faz: { t: 'bilhete', txt: 'Read Inês\'s note and go where it tells you.' }, depois: [['mira', 'She let him catch her. She wants to find his nest!'], ['luis', 'Inês wasn\'t kidnapped. Inês is spying!']] },
  ] },
  { nome: 'The Potion Trail', etapa: 'Follow the clues', resumo: 'Flying around, {N} found the three potions Inês had dropped. They all pointed to the same place.', passos: [
    { q: 'cacador', outra: 'guarda', dica: 'Talk to the Hunter. He saw something shining.', antes: [['cacador', 'I saw something shining on Root Island. It looked like a potion!']], faz: { t: 'voo', ilha: 'raizes', n: 105, txt: 'Fly to Root Island and go into the burrow.' }, depois: [['luis', 'A green potion from Inês! And it has a number on it: 1.']] },
    { faz: { t: 'voo', ilha: 'mar', n: 110, txt: 'The second potion fell in Wave Atoll. Dive into the whirlpool!' }, depois: [['luis', 'The second one! Only one to go.']] },
    { faz: { t: 'voo', ilha: 'gelo', n: 115, txt: 'The third one is on Ice Island.' }, depois: [['kiala', 'Three potions, three islands. Join them on the map and you\'ll see where he went.']] },
    { faz: { t: 'enigma', e: 'labirinto', h: 'logica', titulo: 'The three potions map' }, depois: [['luis', 'There it is! A giant nest, up in the clouds!']] },
  ] },
  { nome: 'The Baron\'s Secret', etapa: 'A new power', resumo: 'The Baron told the truth: the Count thinks he died. And he taught {N} the Feather Storm.', passos: [
    { q: 'baraoB', outra: 'mestra', dica: 'Talk to the Baron, in the kitchen. He\'s crying.', antes: [['baraoB', 'It\'s not the onions. It\'s my little brother.'], ['baraoB', 'He saw me fall into the rift. He thinks I died. And he thinks it\'s your fault.'], ['luis', 'Then let\'s tell him the truth!'], ['baraoB', 'He won\'t believe it. But I can teach you our family\'s special move.'], ['luis', 'I tried with all my strength, and the feathers flew backwards!'], ['baraoB', 'It is not about strength. It is about the right order. Look at our crest!']], faz: { t: 'enigma', e: 'padrao', h: 'logica', titulo: 'The Raven family crest' } },
    { faz: { t: 'poder', p: 'penas' } },
    { faz: { t: 'luta', txt: 'Try the Feather Storm! The Baron fights with you.', deles: ['olho', 'olho', 'diabrete', 'morcego'], ondas: [['javali*', 'javali*', 'olho', 'morcego'], ['morcego', 'olho', 'diabrete', 'olho']], nossos: ['baraoB'], n: -4 }, depois: [['baraoB', 'Well done! My brother never hit that many on his first try.']] },
  ] },
  { nome: 'The Other Me', etapa: 'Who are you?', resumo: 'The Count sent a copy of {N}. It looked the same on the outside, but it couldn\'t answer anything.', passos: [
    { q: 'menina', dica: 'Talk to Bia. She says she saw you in two places!', antes: [['menina', '{N}! How can you be here, if you\'re over there?'], ['luis', 'Over where?!'], ['', 'Across the square stood someone who looked exactly like {N}.'], ['guarda', 'Which one is real? The real one can think!']], faz: { t: 'enigma', e: 'eus', h: 'logica', titulo: 'Which one is real?' }, depois: [['menina', 'It\'s you! The other one doesn\'t even know the times tables!']] },
    { faz: { t: 'chefe', txt: 'The copy has your moves. But it doesn\'t have your brain!', esp: 'aluno', quem: 'copia', nome: 'The Copy', vida: 60, golpes: ['some', 'corteG', 'gira', 'tiro3'], cortes: [0.66, 0.33], chao: ['gelo', 3], n: 1, cena: 'copia', usa: [0] }, depois: [['', 'The copy broke into a thousand black feathers.'], ['mestra', 'A magic mirror... The Count can\'t do this. Someone is helping him.']] },
  ] },
  { nome: 'The Race against the Raven', etapa: 'Faster', resumo: '{N} won a race in the sky, and the doors of the nest opened.', passos: [
    { q: 'marinheira', outra: 'guarda', dica: 'Talk to the Sailor. The way to the nest is closed.', antes: [['marinheira', 'The Count\'s nest only opens for someone who flies faster than a raven.'], ['luis', 'Then it\'s a good thing I have a dragon!']], faz: { t: 'argolasS', txt: 'Win a ring race in the sky. Look for a blue ring!' }, depois: [['marinheira', 'What a flight! Even the seagulls clapped.']] },
    { antes: [['luis', 'The wind pushes me back, however hard I try!'], ['marinheira', 'Then don\'t push harder. Change height! Up there the wind is different.']], faz: { t: 'enigma', e: 'vento', h: 'matematica', titulo: 'The wind sums' }, depois: [['marinheira', 'Now you know which way the wind blows. The nest is open!']], fim: 'abre' },
  ] },
  { nome: 'The Count\'s Nest', etapa: 'The raven\'s den', resumo: '{N} went into the giant nest in the clouds, and beat the Count\'s guards.', passos: [
    { q: 'guarda', dica: 'Talk to the Guard. It\'s time to go to the nest!', antes: [['guarda', 'The nest is up in the clouds, to the west. Nobody has ever come back from there.'], ['luis', 'I\'ll come back. And I won\'t come back alone!']], faz: { t: 'voo', ilha: 'ninho', fica: 'ninho', n: 120, txt: 'Fly to the Count\'s Nest and go in from above.' } },
    { faz: { t: 'luta', onde: 'ninho', txt: 'The nest guards are waiting for you.', deles: ['aguia', 'cavaleiro', 'aguia'], ondas: [['cavaleiro', 'morcego', 'cavaleiro', 'morcego'], ['armadura', 'aguia', 'cavaleiro', 'aguia']], chao: ['trovao', 4], n: -2 }, depois: [['conde', 'You made it this far? Then come and get the princess... if you can!']] },
  ] },
  { nome: 'Inês Escapes', etapa: 'Side by side', resumo: 'Inês had already opened the door by herself. They fought side by side, and went back to defend the village.', passos: [
    { q: 'mestra', dica: 'Talk to Mistress Aurora and go back to the nest.', antes: [['mestra', 'Inês\'s door has an ancient lock. Take what you\'ve learned with you.']], faz: { t: 'enigma', e: 'cofre', h: 'logica', titulo: 'The lock of the nest' }, depois: [['princesa', 'You took your time! I\'ve already opened the door from the inside.'], ['luis', 'I came to save you!'], ['princesa', 'Then let\'s save each other. Behind you!']] },
    { faz: { t: 'luta', onde: 'ninho', txt: 'You and Inês, against them all!', deles: ['espectro', 'cavaleiro', 'espectro', 'diabrete'], ondas: [['faca*', 'faca*', 'faca*', 'aguia', 'aguia'], ['armadura', 'espectro', 'cavaleiro', 'aguia', 'diabrete']], chao: ['lamina', 3], nossos: ['princesa'], n: -2 }, depois: [['princesa', 'The Count has a black mirror. Someone talks to him from inside it.'], ['guarda', 'Majesty! They\'re attacking the village from the north!']], fim: 'volta' },
    { q: 'guarda', dica: 'Talk to the Guard. The village is under attack!', antes: [['guarda', 'Everyone to your places! Nobody gets through today.']], faz: { t: 'raide', lado: 'N', txt: 'The feather army is coming from the north. Protect the village!' } },
  ] },
  { nome: 'The Two Brothers', etapa: 'Revenge ends here', resumo: 'The Count found his brother alive, and the revenge was over. But the black mirror is still talking...', passos: [
    { q: 'princesa', outra: 'mestra', dica: 'Talk to Princess Inês. It\'s the last battle!', antes: [['princesa', 'The Count is in the nest, alone with the mirror. It\'s now or never!'], ['luis', 'Baron, will you come with me?'], ['baraoB', 'I\'m scared. But I\'ll come.']], faz: { t: 'chefe', onde: 'ninho', txt: 'Count Raven is furious. But really, he\'s sad.', esp: 'aluno', quem: 'conde', nome: 'Count Raven', vida: 88, golpes: ['corteG', 'leque', 'some', 'investe', 'chuva'], perto: 96, r: 24, cortes: [0.75, 0.5, 0.25], chao: ['geiser', 4], n: 3, cena: 'irmaos', usa: [0, 1, 2, 3] }, depois: [['conde', 'You can beat me! But you can never give me back my brother!'], ['baraoB', 'What if I\'m the one who comes back?'], ['conde', 'You... you\'re alive?!'], ['baraoB', 'I am. And I can peel potatoes. {N} saved me, instead of punishing me.'], ['conde', 'Then my revenge... was for nothing.'], ['luis', 'Stay with us. The wall still needs strong arms.']] },
    { faz: { t: 'poder', p: 'aldeia' }, ultima: 'rainha', antes: [['menina', 'Now there are even more of us!'], ['mestra', 'When a whole village trusts someone, a new power is born.']], depois: [['princesa', 'Count, who gave you that mirror?'], ['conde', 'A queen with no face. She said she\'d give me back my brother, if I gave her the colours of the world.'], ['', 'In the empty nest, the black mirror lit up. And someone, on the other side, smiled.']] },
  ] },
].concat(LISTA31);
const DEPOIS2 = LIVRO2.length, FINAIS = [30, 40], fichaC = n => LIVRO2[n - PRIMEIRO];
export const saga = () => { const n = capAgora(); if (!J.saga) J.saga = { c: n, p: 0, a: 0, f: 0, v: '', r: 0 }; const s = J.saga; if (n >= PRIMEIRO && s.c !== n) Object.assign(s, { c: n, p: 0, a: 0, f: 0, v: '', r: 0, ce: 0, b: 0, m: 0 }); return s; };
export const naSaga = () => !!J && !!J.livro && !J.extra && capAgora() >= PRIMEIRO, passoAgora = () => { const s = saga(); return fichaC(s.c) && fichaC(s.c).passos[s.p]; };
const haPessoa = q => !!M && !!M.gente && M.gente.some(p => p.quem === q && !p.fora), comQuem = P => (!P.q || haPessoa(P.q) || !P.outra ? P.q : P.outra);

/* ---------- Entram no livro ---------- */
for (const [k, C] of LIVRO2.entries()) {
  const n = PRIMEIRO + k; CAPITULOS[n] = C.nome; RESUMO_CAP[n] = C.resumo; FEITO_C[n] = () => J.feitos['cap' + n];
  CAPS_V[n] = {
    novidades: () => { if (!naSaga()) return false; comecaDaqui(); return true; }, aSeguir: () => { const P = passoAgora(); return !naSaga() || !P ? '' : saga().f ? 'Go back to the village and tell them what happened.' : P.dica || P.faz.txt || ''; },
    sinal: q => { const P = passoAgora(); return !!P && P.faz.t !== 'bilhete' && !saga().f && !!J.feitos['tit' + n] && q === (comQuem(P) || 'mestra'); }, fala: q => { const P = passoAgora(); if (!P || saga().f || !J.feitos['tit' + n] || P.faz.t === 'bilhete' || q !== (comQuem(P) || 'mestra')) return false; correPasso(); return true; },
    sitio: () => (naSaga() && J.feitos['tit' + n] && !saga().f && !BIL.on ? [`Chapter ${n}`, () => { if (M.i < 0 && !M.lugar && !M.academia) { M.parado = null; correPasso(); } else vaiVila(); }] : null),
  };
}

/* ---------- A máquina dos passos ---------- */
/* Na aldeia: mostra o título, acaba o que ficou a meio, ou diz com quem se fala */
function comecaDaqui() {
  const s = saga(), n = s.c, P = passoAgora(); if (!P) return; if (!J.feitos['tit' + n]) { abreCap(n); if (P.chega) EFEITO[P.chega](); const diz9 = () => { if (P.dica) dica(P.dica, 7); }; quandoLivre(3200, () => { if (P.cena && P.cena !== 'noite') { LIVRO3.chega(P, diz9); return; } if (P.cena && window.MURO3 && !DOIS && !(REDE && REDE.sala) && J.obras.muralha > 0) MURO3.cenaNoite22(diz9); else diz9(); }, -1); return; }
  if (s.f) { acabaPasso(); return; } if (!P.q || s.v || s.r) { quandoLivre(700, correPasso, -1); return; } dica(P.dica, 7);
}
function correPasso() {
  const s = saga(), P = passoAgora(); if (!P || !M || M.i >= 0) return; const vai = () => { s.a = 1; guarda(); FAZ[P.faz.t](P.faz, P); }; if (P.antes && !s.a) fala(P.antes, vai); else vai();
}
/* fez-se: fica escrito já, para quem feche o jogo a meio */
export const marca = () => { const s = saga(); s.f = 1; s.v = ''; s.r = 0; guarda(); };
/* F.cena: o que se dizia depois da luta vê-se (jornada3.js), ainda no sítio dela. F.usa = as frases que se ouvem na cena. O que a cena já contou (até à última dessas) não se repete na aldeia.
   Quem fecha o jogo a meio da cena ouve tudo na aldeia, como dantes */
function mostra9(F) { const P = passoAgora(); if (!F.cena || !window.JORNADA3 || !P || !P.depois) { vaiVila(); return; } JORNADA3.cenaLivro(F.cena, F.usa.map(i => P.depois[i]), () => { saga().ce = Math.max(...F.usa) + 1; guarda(); vaiVila(); }, () => vaiVila()); }
/* a última frase de um passo, vista no ninho */
function ultima9(P, segue9) { const l = P.depois, fim = l[l.length - 1]; fala(l.slice(0, -1), () => { const dita = () => fala([fim], segue9); if (!window.JORNADA3 || !M || M.i >= 0 || DOIS || (REDE && REDE.sala)) { dita(); return; } const m9 = M, t0 = relogio; M.parado = 'fala'; /* com as conversas curtas, isto corre logo que a conversa começa: a cena espera que o balão acabe. Se entretanto se mudar de sítio, fica tudo para quando se voltar à aldeia */
  const vai = () => { if (M !== m9) return; if (window.RITMO3 && RITMO3.RAD.q && relogio - t0 < 45) { M.parado = 'fala'; setTimeout(vai, 200); return; } M.parado = null; criarCampo('ninho'); mostraLugar(); JORNADA3.cenaLivro(P.ultima, [fim], segue9, dita); }; vai(); }); }
export function acabaPasso() {
  const P = passoAgora(), segue9 = () => { const s = saga(); if (P.fim) EFEITO[P.fim](); Object.assign(s, { p: s.p + 1, a: 0, f: 0, v: '', r: 0, ce: 0, b: 0, m: 0 }); guarda(); if (s.p >= fichaC(s.c).passos.length) fimCapitulo(s.c); else { const Q = passoAgora(); if (M && M.lugar && Q.faz.la && window.LIVRO3) LIVRO3.segueLa(); else if (M && M.lugar) vaiVila(); else if (Q.q) dica(Q.dica, 7); else quandoLivre(600, correPasso, -1); } };
  marca(); const resto = P.depois && P.depois.slice(saga().ce || 0); if (P.ultima) ultima9(P, segue9); else if (resto && resto.length) fala(resto, segue9); else segue9();
}
function fimCapitulo(n) {
  const ult = FINAIS.includes(n), ult2 = n === 30, mo = 60 + (n - PRIMEIRO) * 10; J.feitos['cap' + n] = 1; J.moedas += mo; J.escolhas++; ganha('forca', 20); guarda();
  cartaCap(n, { titulo: ult2 ? 'End of Book II!' : ult ? 'End of Book 3!' : `Chapter ${n} done!`, texto: `<p>${RESUMO_CAP[n]}</p><p>+${mo} coins and a power of your choice.</p>${ult2 ? '<p>The story goes on: the Mirror Queen is coming!</p>' : ult && window.LIVRO3 ? LIVRO3.fim() : ''}`, desenho: () => { const l = n === 30 ? ['baraoB', 'conde'] : n === 28 || n === 29 ? ['princesa'] : []; l.forEach((q, i) => grupo(i ? 40 : l.length > 1 ? -40 : 36, -2, 0, 1, 1, () => gente(1, { quem: q, ox: 0.3, oy: 0, vira: 1, humor: 'feliz' }))); grupo(l.length === 1 ? -28 : 0, 4, 0, 1, 1, () => luis(1, { ox: 0.3, oy: 0, vira: 1, humor: 'feliz', patamar: patamar(), rei: J.rei, espada: LAMINAS[qualEspada()] })); }, esc: 3.4, y: 306, botoes: [[ult ? 'Great!' : 'Next chapter', () => { if (ult) { fecha(); vaiVila(); return; } segue(); Som.musica('vila'); escolhePoderes(() => quandoDer(novidades, 2)); }]] });
}
/* o cartão antes de uma luta, de um voo ou de um ataque */
export function cartao(F, titulo, sim, vai, pinta, esc = 3.6, y = 316) {
  M.parado = 'carta'; const outra = () => cartao(F, titulo, sim, vai, pinta, esc, y); abre({ titulo, corpo: `${pinta ? '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>' : ''}<p>${F.txt}</p>`, botoes: [[sim, () => { segue(); vai(); }], ['Choose weapon and powers', () => cartaMochila(outra), 'outro'], ['Not yet', () => { segue(); if (M && M.lugar) vaiVila(); const P = passoAgora(); dica(P && P.dica ? P.dica : 'When you want to go on, open the map.', 6); }, 'outro']] }); if (pinta) pintaEm($('cRetrato'), pinta, esc, 220, y);
}
export const maisVezes = () => { J.feitos.tentouS = (J.feitos.tentouS || 0) + 1; guarda(); }, naoDeu = () => { M.parado = null; dica('Never mind! Open the map when you want to try again.', 6); };
export const nivelS = d => Math.max(1, meuNivel() + (d || 0)), TITULO_C = () => `Chapter ${saga().c}`;
/* cada capítulo é um bocadinho mais difícil do que o anterior. Quem cai encontra-os mais cansados (tentou) */
const sobe = () => 1 + (saga().c - PRIMEIRO) * 0.05;
const inimigo = (F, e9) => { const velho = /\*$/.test(e9), esp = e9.replace('*', ''), C = CORPOS[esp]; return velho ? { esp, nome: '', nivel: { gosma: 2, cogumelo: 3, javali: 8, faca: 5 }[esp] || 4, vida: 2.2, murro: 0.3, golpes: C.golpes, perto: C.perto, r: C.r, velho9: 1 } : { esp, nome: '', nivel: nivelS(F.n), vida: lim(C.vida, 8, 19) * 1.05 * sobe(), murro: 0.62, golpes: C.golpes, perto: C.perto, r: C.r }; };
export const AMIGO_S = { conde: () => ({ quem: 'conde', nome: 'Count', nivel: nivelS(0), vida: 30, golpes: ['corteG', 'leque'], perto: 90, r: 20, bate: 1 }), copia: () => ({ quem: 'copia', nome: 'Copy', nivel: nivelS(0), vida: 30, golpes: ['corte', 'gira'], perto: 70, r: 18, bate: 1 }), princesa: () => ({ quem: 'princesa', nome: 'Inês', nivel: nivelS(0), vida: 28, golpes: ['onda', 'tiro3', 'corte'], perto: 125, bate: 1 }), baraoB: () => ({ quem: 'baraoB', nome: 'Baron', nivel: nivelS(0), vida: 30, golpes: ['corteG', 'gira'], perto: 76, r: 21, bate: 1 }) };
/* capítulo 22: cada resposta certa levanta um quarto da muralha, à vista (muralha3.js). saga().m = quartos já feitos: não se perdem */
const entreM = segue9 => { const s = saga(), q = enigma; s.m = Math.min(4, (s.m || 0) + 1); guarda(); if (!q || estado !== 'jogo' || M.i >= 0 || M.lugar) { segue9(); return; } $('enigma').hidden = true; M.parado = null; const m9 = M; MURO3.cenaQuarto(s.m, () => { if (M !== m9 || enigma !== q) return; $('enigma').hidden = false; M.parado = 'enigma'; segue9(); }); };
export const FAZ = {
  nada() { acabaPasso(); },
  luta(F) {
    const vai = () => { criarCampo(F.onde, F.chao); mostraLugar(); comecaPeleja({ lugar: SA.arena, nossos: (F.nossos || []).map(q => AMIGO_S[q]()), deles: F.deles.map(q => inimigo(F, q)), ondas: (F.ondas || []).map(l => l.map(q => inimigo(F, q))), max: 4, tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 26); J.moedas += 25; marca(); M.parado = null; mostra9(F); }, perde: () => { maisVezes(); cartaQuaseL('So close! They\'re already tired.', () => {}, vai); } }); };
    cartao(F, TITULO_C(), 'Fight', vai, () => { F.deles.slice(0, 3).forEach((q, k) => grupo((k - 1) * 40, k === 1 ? 6 : 0, 0, 0.9, 0.9, () => BICHOS[q](1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }))); }, 3);
  },
  chefe(F) {
    const vai = () => { criarCampo(F.onde, F.chao); mostraLugar(); comecaChefeS({ esp: F.esp, quem: F.quem, nome: F.nome, nivel: nivelS(F.n), vida: F.vida * 1.35 * sobe(), murro: 0.8, golpes: F.golpes, perto: F.perto || 80, r: F.r, materias: TRES_M, capQ: 19, cortes: F.cortes, tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 40); J.moedas += 50; marca(); M.parado = null; mostra9(F); }, perde: () => { maisVezes(); cartaQuaseL(`${F.nome} is still standing. But getting tired!`, () => {}, vai); } }, SA.arena); };
    cartao(F, F.nome, 'Fight', vai, () => (F.quem ? gente(1, { quem: F.quem, armado: 1, humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }) : BICHOS[F.esp](1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 })), F.quem ? 4.2 : 3.4);
  },
  licao(F) { licao(F.c, F.h, g2 => { if (!g2) { naoDeu(); return; } J.enigmas++; ganha(F.h, 28); acabaPasso(); }, { titulo: F.titulo, rondas: 4 }); },
  /* o bilhete da Inês: lê-se, e vai-se lá a pé (licoes3.js). saga().b = em que frase vai */
  bilhete() { M.parado = null; if (BIL.on && BIL.M === M) return; comecaBilhete(saga().b || 0, () => { J.enigmas++; ganha('ingles', 28); acabaPasso(); }); },
  enigma(F) { const sobe9 = F.sobe && window.MURO3 && !DOIS && !(REDE && REDE.sala); abreEnigma(F.e, grauLicao(18, F.h), g2 => { if (!g2) { naoDeu(); return; } J.enigmas++; ganha(F.h, 28); acabaPasso(); }, { titulo: F.titulo, semPontos: true, ...(F.msg ? { msg: F.msg } : {}), ...(F.sobe ? { ja: saga().m || 0, entre: sobe9 ? entreM : null } : {}) }); },
  voo(F) { const s = saga(); s.v = F.ilha; guarda(); cartao(F, TITULO_C(), 'Fly!', () => { if (window.VOAR3) VOAR3(); }, () => azulD(), 4.2, 300); },
  argolasS(F) { const s = saga(); s.r = 1; guarda(); cartao(F, TITULO_C(), 'Fly!', () => { if (window.VOAR3) VOAR3(); }, () => azulD(), 4.2, 300); },
  raide(F) { cartao(F, TITULO_C(), 'Defend!', () => { RAIDE.on = M; comecaRaide(Math.max(3, J.raides), F.lado); }, () => COISAS[`pH.${Math.max(1, J.obras.muralha)}.1`][3](0), 3, 290); },
  poder(F) { const ja = J.poderes.includes(F.p); recebePoder(F.p); marca(); cartaPoder(F.p, () => quandoLivre(300, acabaPasso, -1)); void ja; },
};
const azulD = () => dragaoLuis(1, { el: J.corD, rei: J.rei, humor: 'calmo', ox: 0.4, oy: 0, vira: 1 });

/* ---------- O que muda na aldeia ---------- */
const poeMuro = v => { if (J.obras.muralha < 1) return; for (const l of NOMES_L) J.vila.lados[l].v = v; guarda(); if (!M || M.i >= 0 || M.lugar || M.academia) return; M.muro = fazMuro(); for (const t of M.muro.torres) if (!M.obst.some(o => o.torre && Math.hypot(o.x - t.x, o.y - t.y) < 4)) M.obst.push({ x: t.x, y: t.y, r: 21, tipo: 'nada', torre: 1 }); poeGuardas(); };
export const EFEITO = {
  parte() { poeMuro(0.2); treme(16); Som.toca('bum'); }, repara() { J.saga.m = 0; if (J.obras.muralha < 1) { J.obras.muralha = 1; refazMuro(); } poeMuro(1); if (window.MURO3) MURO3.fimObra(); Som.toca('evolui'); clareia(0.7, '#ffe27a'); J.moedas += 20; }, leva() { J.saga.ines = 1; if (M && M.gente) M.gente = M.gente.filter(p => p.quem !== 'princesa'); }, volta() { J.saga.ines = 0; }, abre() { J.saga.ninho = 1; },
};
{ const P = PESSOAL.find(p => p.quem === 'princesa'), q0 = P.quando; P.quando = () => q0() && !(J.saga && J.saga.ines); const B = { quem: 'conde', x: -300, y: 352, nivel: 40, raio: 30, quando: () => !!J.feitos['cap' + (PRIMEIRO + 9)] }; PESSOAL.push(B); }
/* o fim de um ataque: a história do ataque acaba, e depois a nossa continua */
const RAIDE = { on: null }; { const R = REACOES.raideFim ? REACOES : REACOES_V, r0 = R.raideFim; R.raideFim = ev => { const meu = RAIDE.on && RAIDE.on === M; RAIDE.on = null; if (meu) { marca(); setTimeout(() => quandoLivre(1500, () => { if (naSaga() && saga().f) acabaPasso(); }, -1), 1500); } r0(ev); }; }

/* ---------- No céu ---------- */
/* a gruta que se pediu: devolve o que comecaGruta precisa de saber, ou nada */
const ROTA_S = { raizes: ['raizes', 'musgo'], mar: ['mar', 'gelo'], gelo: ['gelo', 'tempestade'], ninho: ['torre', 'poco', 'final'] };
const gruta = id => { if (!naSaga() || saga().v !== id) return null; return { passeio: true, des: { n: passoAgora().faz.n }, saga: 1, rota: ROTA_S[id] }; };
export const desce = () => setTimeout(() => { if (estado === 'voo' && VOO.fase !== 'gruta') aterra(null, () => { if (estado === 'jogo') novidades(); }); }, 2200);
/* capítulo 28: quem entra no ninho fica no ninho. Não aterra em casa para lá voltar logo a seguir */
const pousa9 = onde => setTimeout(() => { if (estado !== 'voo') return; if (VOO.fase === 'gruta' || VOO.fase === 'entra') { pousa9(onde); return; } saiVoo(); estado = 'jogo'; mostra('hud'); largaTudo(); Som.toca('aterra'); criarCampo(onde); mostraLugar(); acabaPasso(); const vai9 = () => { const P = passoAgora(); if (!M || M.lugar !== onde || !P) return; if (M.parado || conversa || !$('fundo').hidden) { setTimeout(vai9, 400); return; } saga().a = 1; guarda(); FAZ[P.faz.t](P.faz, P); }; setTimeout(vai9, 1100); }, 900);
const feitoVoo = () => { const P = passoAgora(), onde = P && P.faz.fica; marca(); if (onde) pousa9(onde); else desce(); }, feitaCorrida = () => { if (naSaga() && saga().r) { marca(); desce(); } };
const ninhoAberto = () => !!(J && ((J.saga && J.saga.ninho) || J.feitos['cap' + (PRIMEIRO + 6)]));
const seta = P => { if (!naSaga()) return null; if (saga().r === 2) return window.LIVRO3 ? LIVRO3.seta(P) : null; if (saga().r && P) { /* a corrida mais perto que ainda não se ganhou; se já se ganharam todas, a mais perto */ const l = corridas(), por = l.filter(c => !(J.voo3 && J.voo3.p || []).includes(c.k)), o = (por.length ? por : l).map(c => c.l[0]).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; return [o.x, o.y, o.z, '#ffd84a', 'race']; } if (!saga().v) return null; const E = ARENA[saga().v] || ENTRADAS[saga().v]; return E ? [E.x, E.y, E.z, '#ffd84a', 'mission'] : null; };

/* ---------- Os dois sítios das lutas ---------- */
const SA = { arena: { x: 0, y: -20, r: 216 } }; export const SA_ = SA.arena;
function criarCampo(onde, chao) { const k = onde === 'ninho' ? 'ninho' : 'campo', m = criarLugar(k, { A: 440, B: 410, semente: k === 'ninho' ? 271 : 263, entrada: { x: 0, y: 290 }, saida: { x: -150, y: 306 }, dz: 7, pele: k === 'ninho' ? 'abismo' : 'raizes', enf: 'ruina', nEnf: 50, limpo: SA.arena, pessoas: [] }); if (chao && !DOIS) poeChao(m, chao[0], chao[1], SA.arena); return m; }
for (const [k, nome] of [['campo', 'Field of Feathers'], ['ninho', 'Count\'s Nest']]) LUGAR[k] = { nome, musica: () => 'final', larg: 96, chao() {}, passo(dt) { passoPessoas(dt); }, contexto() {}, texto: () => (M.peleja ? textoPeleja() : M.chefe ? '' : nome), setas(alvos) { /* o inimigo mais perto, para nunca se andar à procura */ const m = M.monstros.filter(q => !q.aliado && q.vida > 0 && !(q.nasce > 0)).sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0]; if (m) alvos.push([m, '#ff8a6a', '']); else if (!M.peleja && !M.chefe && M.saida) alvos.push([M.saida, '#ffd84a', 'Way out']); } };
TEMAS.campo = { ...TEMAS.semfim, chao: '#5b6b52', fora: '#1d2430' }; TEMAS.ninho = { ...TEMAS.semfim, chao: '#4a3a34', fora: '#141018' };
T3.campo = { ...T3.semfim, ceu: ['#141a33', '#3d3f6e', '#c98a7a'], hemi: ['#dfe4ff', '#2c3350', 1.6], sol: ['#ffd9b0', 2.1, [-0.5, 0.9, 0.4]], nevoa: ['#4a4a70', 20, 62], chao: ['#55704a', '#4a6340', '#668457'], trilho: ['#8a7a5a', '#4a4434'], rocha: ['#3a3f52', '#6a7088'], mar: ['#1b2340', '#3a4a78', '#8a90c0'], borda: '#b9a6ff', lajes: 0, estrelas: 1, nuvens: 0.5 };
T3.ninho = { ...T3.semfim, ceu: ['#0c0e1c', '#262a4a', '#6a5a8c'], hemi: ['#d8dcff', '#241d2c', 1.6], sol: ['#e8e0ff', 1.9, [0.4, 1, 0.5]], nevoa: ['#2a2a44', 18, 56], chao: ['#6b5344', '#5c4639', '#7d6350'], trilho: ['#8a6f58', '#3a2c26'], rocha: ['#2a2230', '#54465e'], mar: ['#14162a', '#2c3052', '#6a70a8'], borda: '#8fe0d8', lajes: 0 };
const PENA = m => m.esf(0, 0, 0, [0.09, 0.02, 0.3], ['#1c1626', '#4a3f66']).cil(0, 0.01, 0.26, 0.014, 0.34, '#8a82a0', { r: [Math.PI / 2, 0, 0], s: 5 }), GALHO = m => m.rolo([-1.5, 0, 0], [1.5, 0.3, 0.2], 0.16, '#5a4236').rolo([0.4, 0.15, 0.1], [1.0, 0.9, 0.2], 0.09, '#6b5042');
for (const k of ['campo', 'ninho']) SITIOS3[k] = {
  chao: { folga: 56, onda: k === 'campo' ? 0.2 : 0, alt: 6 }, tinta(P) { const A9 = SA.arena; P.disco('t', A9.x, A9.y, A9.r + 6, 14, (A9.r + 6) * 0.95); P.traco('t', q => { q.moveTo(M.entrada.x, M.entrada.y); q.lineTo(0, A9.y + A9.r); }, 56, 12); }, camara(o) { if (M.peleja) { o.dist = ECRA.alto ? 13.4 : 11; o.pitch = 0.86; } },
  quadro(t, dt, V, Fz, ve) {
    const F = FX.F, A9 = SA.arena; FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * 0.84, 6, { ry: A9.r * 0.8, cor: k === 'ninho' ? '#8fe0d8' : '#b9a6ff', cor2: '#ffffff', op: 0.6, y: 0.04 });
    /* as penas não param de cair */ for (let i = 0; i < (G.calmo ? 8 : 22); i++) { const f = (t * 0.09 + i * 0.137) % 1, a = i * 2.4, r = 2 + (i * 1.7) % 9, x = Math.cos(a) * r + Math.sin(t * 0.9 + i) * 0.8, z = A9.y * U + Math.sin(a) * r, y = FX.H(x / U, z / U) + lerp(7, 0.05, f); F.usa('sg.pena', PENA, x, y, z, a + t * 0.7, 1.15, { rx: Math.sin(t * 1.6 + i) * 0.5, tinta: 0.012, sombra: false }); }
    if (k === 'ninho') for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, R = A9.r + 34, x = A9.x + Math.cos(a) * R, y = A9.y + Math.sin(a) * R * 0.95; if (y > A9.y + R * 0.8) continue; F.usa('sg.galho', GALHO, x * U, FX.H(x, y) + 0.2 + (i % 3) * 0.3, y * U, -a + Math.PI / 2 + (i % 2 ? 0.3 : -0.25), 1.15, { tinta: 0.03 }); }
    for (const o of M.pessoas || []) if (ve(o)) pessoaL(V, o, t, M.luis); azr3(V, t, dt);
  },
};
void FORMAS;

/* ---------- O Conde ---------- */
G3.conde = { ...G3.barao, nome: 'Count Raven', roupa: '#1f4a56', roupa2: '#122c36', pele: '#16202c', luva: '#2fb8a8', lenco: '#2fb8a8', capa: '#10232c', cinto: '#cfd8e2', alto: 1.34, largo: 1.0 };
VOZES.conde = { nome: 'Count Raven', fn: gente, esc: 1.75, tom: 170, o: () => ({ quem: 'conde', humor: 'raiva' }) };
const DIZ_CONDE = 'My brother peels, I wash. It\'s fair.'; FALAS.conde = ['', '', '', '', '', '', '', '', DIZ_CONDE];

/* ---------- Dois poderes novos ---------- */
Object.assign(PODERES, {
  penas: { nome: 'Feather Storm', cor: '#7a5cd0', luz: '#efe4ff', cd: 12, cap: 25, dica: 'Magic feathers fly out around you and chase your enemies.' },
  aldeia: { nome: 'Village Strength', elem: 'luz', cor: '#ffb52e', luz: '#fff6d0', cd: 22, cap: 30, dica: 'The whole village fights with you: you get health back, and your enemies go flying.' },
});
const pena2 = (x, y, r, k, c, c2) => grupo(x, y, r, k, k, () => { F('M0 -26 C11 -16 12 6 1 22 C-10 8 -11 -14 0 -26Z', c); D('M0 -26 C11 -16 12 6 1 22 L0 -20Z', c2); linha(0, -14, 0, 28, '#efe4ff', 2.4); });
ICONES_LONGE.penas = () => { pena2(-13, 6, -0.6, 0.78, '#4a3a86', '#33265f'); pena2(13, 6, 0.6, 0.78, '#4a3a86', '#33265f'); pena2(0, -2, 0, 1.05, '#7a5cd0', '#5a3fae'); };
ICONES_LONGE.aldeia = () => { F('M-24 24 V-2 L-8 -16 L8 -2 V24Z', '#ffe9c4'); F('M-29 0 L-8 -19 L13 0 L8 5 L-8 -10 L-24 5Z', '#d0304a'); F('M4 24 V6 L15 -4 L26 6 V24Z', '#fff3d6'); F('M0 8 L15 -7 L30 8 L26 12 L15 1 L4 12Z', '#2f7fe0'); F('M-13 24 V10 H-4 V24Z', '#8a5a3c'); E(0, -23, 6, 6, '#ffc022'); };
window.PODER9 = (p, f, gr, L, perto) => {
  if (p === 'penas') { const n = 7 + gr * 2; for (let i = 0; i < n; i++) setTimeoutJogo(0.1 + i * 0.09, () => { const al = perto(330).filter(m => !m.morto); if (!al.length) return; const m = al[i % al.length]; fereBicho(m, 2.1 * f, { dx: m.x - L.x, dy: m.y - L.y, leve: true }); diz('pena9', { x: m.x, y: m.y, de: { x: L.x, y: L.y } }); }); }
  if (p === 'aldeia') { const v = Math.round(vidaMax() * (0.2 + gr * 0.03)); L.vida = Math.min(vidaMax(), L.vida + v); L.lento = 0; diz('cura', { v }); for (const m of perto(235 + gr * 8)) { fereBicho(m, 4.4 * f, { dx: m.x - L.x, dy: m.y - L.y, el: 'luz' }); if (!chefao(m)) { m.tonto = 1.2; m.ex *= 2; m.ey *= 2; } } }
};
window.PODER9M = (p, f, gr, q, vis) => { if (p === 'penas') for (let j = 0; j < 6 + gr * 2 && vis.length; j++) fereM(vis[j % vis.length], q.P * 1.1 * f, false, null); if (p === 'aldeia') { vis.filter(b => b.z < 0.6).forEach(b => fereM(b, q.P * 1.3 * f, false, 'luz')); const v = Math.max(3, Math.round(q.P * 0.15)); q.P += v; diz('mCura', { v }); } };
const RISCOS = []; Object.assign(REACOES_V, { pena9({ x, y, de }) { faiscas(x, y - 16, 7, ['#7a5cd0', '#efe4ff', '#2a2038'], 170, 5); Som.toca('disparo'); RISCOS.push({ x, y, de, t: relogio }); } });
{ const r0 = REACOES.poder; REACOES.poder = ev => { r0(ev); if (ev.p === 'penas') Som.toca('p_vento'); if (ev.p === 'aldeia') { Som.toca('p_cura'); const L = M.luis; for (const r of [120, 190, 250]) anel(L.x, L.y - 20, r, '#ffb52e', 0.7, 14); treme(12); } }; }
/* as penas a voar, do herói até ao inimigo */
export function passaSaga() { pintaBilhete(); pintaLuta(); pintaCeu(); pintaFogo(); pintaCascas(relogio); if (!RISCOS.length || !G.camara) return; const F = FX.F; for (let i = RISCOS.length - 1; i >= 0; i--) { const q = RISCOS[i], f = (relogio - q.t) / 0.22; if (f >= 1 || f < 0) { RISCOS.splice(i, 1); continue; } const x = lerp(q.de.x, q.x, f), y = lerp(q.de.y, q.y, f); F.usa('sg.pena', PENA, x * U, FX.H(x, y) + 0.8 + Math.sin(f * Math.PI) * 0.7, y * U, Math.atan2(q.x - q.de.x, q.y - q.de.y), 1.7, { tinta: 0.02, sombra: false }); } }

/* ---------- Começar já num destes capítulos (comeco3.js) ---------- */
/* põe um jogo do capítulo 20 no princípio do capítulo n */
export function poeNaSaga(n) { J.fechadas = CORACAO + 1; Object.assign(J.feitos, { fim2: 1, cap18: 1, cap19: 1, cerco: 1, nomeB: 1, regresso7: 1, viuEstrada: 1, tit20: 1 }); J.fim = true; J.final = J.final || 'guardar'; J.feitos.fim_guardar = 1; J.ines = 3; for (let k = PRIMEIRO; k < n; k++) { J.feitos['cap' + k] = 1; J.feitos['tit' + k] = 1; } if (n > 25) recebePoder('penas'); if (n > 30) recebePoder('aldeia'); J.saga = { c: n, p: 0, a: 0, f: 0, v: '', r: 0, ines: n > 23 && n < 30 ? 1 : 0, ninho: n > 27 ? 1 : 0 }; }

const falas9 = []; for (const C of LIVRO2) { falas9.push([C.nome + '.', ''], [C.etapa + '.', ''], [C.resumo, '']); for (const P of C.passos) { for (const [q, l] of [...(P.antes || []), ...(P.depois || [])]) falas9.push([l, q]); if (P.dica) falas9.push([P.dica, '']); if (P.faz.txt) falas9.push([P.faz.txt, '']); if (P.faz.titulo) falas9.push([P.faz.titulo + '.', '']); } }
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...falas9, ...LIVRO2.map((C, k) => [`Chapter ${PRIMEIRO + k}. ${C.nome}.`, '']), ...LIVRO2.map((C, k) => [`Chapter ${PRIMEIRO + k} done!`, '']), ...Object.values(PODERES).filter(p => p.cap).flatMap(p => [[p.nome + '.', ''], [p.dica, '']]), ...['So close! They\'re already tired.', 'Never mind! Open the map when you want to try again.', 'When you want to go on, open the map.', 'Go back to the village and tell them what happened.', 'End of Book II!', 'The story goes on: the Mirror Queen is coming!', 'Next chapter', 'Fly!', 'Defend!', 'The nest is still closed. It opens in chapter 28.', 'The Count\'s Nest! Go in from above.', 'Feather Captain is still standing. But getting tired!', 'The Copy is still standing. But getting tired!', 'Count Raven is still standing. But getting tired!'].map(t => [t, '']), [DIZ_CONDE, 'conde']);
window.SAGA3 = { LIVRO2, PRIMEIRO, saga, naSaga, passoAgora, correPasso, acabaPasso, gruta, feitoVoo, feitaCorrida, ninhoAberto, seta, poeNaSaga, SA, criarCampo };
