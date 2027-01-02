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
  { nome: 'Penas Negras', etapa: 'Uma sombra nova', resumo: 'Caíram penas pretas do céu. O Barão Corvo tinha um irmão, e ele quer vingança!', passos: [
    { q: 'guarda', dica: 'Fala com o Guarda. Estão a cair penas pretas do céu!', antes: [['', 'Numa manhã tranquila, começaram a cair penas pretas do céu.'], ['menina', 'Que giras! Posso ficar com uma?'], ['guarda', 'Não lhes toques! Há soldados estranhos no campo, e foram eles que as trouxeram.']], faz: { t: 'luta', txt: 'Quatro soldados das penas andam à volta da aldeia.', deles: ['espectro', 'morcego', 'cavaleiro', 'morcego'], ondas: [['espectro', 'morcego', 'espectro', 'morcego'], ['cavaleiro', 'espectro', 'cavaleiro', 'morcego']], n: -4 } },
    { antes: [['luis', 'Um deles deixou cair uma carta. Está em código!']], faz: { t: 'enigma', e: 'cifra', h: 'logica', titulo: 'A carta das penas', msg: ['', ['VINGAR', 'BARAO', 'CORVO'], 'Vou vingar o Barão Corvo.'] }, depois: [['conde', 'Tiraram-me o meu irmão. Agora eu tiro-vos tudo. Assinado: o Conde Corvo.'], ['luis', 'O Barão tem um irmão?!']] },
    { faz: { t: 'chefe', txt: 'O capitão das penas ficou para trás, e não quer sair.', esp: 'armadura', nome: 'Capitão das Penas', vida: 52, golpes: ['corteG', 'investe', 'onda'], cortes: [0.5], n: 0 }, depois: [['mestra', 'Um irmão zangado é mais perigoso do que um exército. Temos de estar prontos.']] },
  ] },
  { nome: 'A Muralha Partida', etapa: 'Reconstruir', resumo: 'O Conde partiu a muralha de noite. {N} fez as contas, a aldeia trabalhou, e ela ficou de pé outra vez.', passos: [
    { q: 'ferreira', dica: 'Fala com a Ferreira. A muralha está partida!', chega: 'parte', cena: 'noite', antes: [['ferreira', 'Vieram de noite, sem fazer barulho. Olha o que fizeram à nossa muralha!'], ['luis', 'Então vamos reconstruí-la. Quantos tijolos são precisos?']], faz: { t: 'enigma', e: 'tijolos', h: 'matematica', titulo: 'Os tijolos da muralha', sobe: 1 }, depois: [['ferreira', 'Contas certas, muralha direita! Já está de pé.']], fim: 'repara' },
    { q: 'guarda', dica: 'Fala com o Guarda. Eles vão voltar!', antes: [['guarda', 'Eles vêm aí outra vez. Desta vez, estamos à espera deles!']], faz: { t: 'raide', lado: 'S', txt: 'Protege a aldeia! Não deixes arder nenhuma casa.' } },
    { q: 'mestra', dica: 'Fala com a Mestra Aurora.', antes: [['mestra', 'Uma aldeia também se reconstrói com ideias. Ajudas-me a arrumar os livros?']], faz: { t: 'licao', c: 18, h: 'cultura', titulo: 'Os livros da aldeia' }, depois: [['menina', 'Ficou ainda mais bonita do que antes!']] },
  ] },
  { nome: 'A Princesa Desaparece', etapa: 'O plano da Inês', resumo: 'O Conde levou a Inês. Mas foi ela que se deixou apanhar, para descobrir onde ele se esconde.', passos: [
    { q: 'princesa', outra: 'mestra', dica: 'Fala com a Princesa Inês. Ela tem um plano.', antes: [['princesa', 'O Conde anda à minha procura. Quer usar-me para te apanhar.'], ['luis', 'Desta vez, ninguém te leva!'], ['princesa', 'Eu tenho um plano. Confias em mim?'], ['luis', 'Sempre.']], faz: { t: 'luta', txt: 'São muitos! A Inês luta ao teu lado.', deles: ['diabrete', 'espectro', 'diabrete', 'espectro'], ondas: [['gosma*', 'gosma*', 'cogumelo*', 'gosma*', 'aguia'], ['aguia', 'espectro', 'diabrete', 'espectro', 'diabrete']], chao: ['espinhos', 4], nossos: ['princesa'], n: -3, cena: 'leva', usa: [1, 2] }, depois: [['', 'O Conde desceu do céu, agarrou a Inês e levou-a. E ela... piscou-te o olho.'], ['conde', 'A princesa é minha!'], ['princesa', 'Segue as minhas poções, {N}!']], fim: 'leva' },
    { antes: [['mira', 'Look! She left a note, in English!']], faz: { t: 'bilhete', txt: 'Lê o bilhete da Inês e vai aonde ele diz.' }, depois: [['mira', 'She let him catch her. She wants to find his nest!'], ['luis', 'A Inês não foi raptada. A Inês está a espiar!']] },
  ] },
  { nome: 'O Rasto das Poções', etapa: 'Seguir as pistas', resumo: 'A voar, {N} encontrou as três poções que a Inês deixou cair. Elas apontavam para o mesmo sítio.', passos: [
    { q: 'cacador', outra: 'guarda', dica: 'Fala com o Caçador. Ele viu qualquer coisa a brilhar.', antes: [['cacador', 'Vi uma coisa a brilhar na Ilha das Raízes. Parecia uma poção!']], faz: { t: 'voo', ilha: 'raizes', n: 105, txt: 'Voa até à Ilha das Raízes e entra na toca.' }, depois: [['luis', 'Uma poção verde da Inês! E tem um número colado: 1.']] },
    { faz: { t: 'voo', ilha: 'mar', n: 110, txt: 'A segunda poção caiu no Atol das Ondas. Mergulha no remoinho!' }, depois: [['luis', 'A segunda! Só falta uma.']] },
    { faz: { t: 'voo', ilha: 'gelo', n: 115, txt: 'A terceira está na Ilha do Gelo.' }, depois: [['kiala', 'Três poções, três ilhas. Junta-as no mapa e vês para onde ele foi.']] },
    { faz: { t: 'enigma', e: 'labirinto', h: 'logica', titulo: 'O mapa das três poções' }, depois: [['luis', 'É ali! Um ninho gigante, no meio das nuvens!']] },
  ] },
  { nome: 'O Segredo do Barão', etapa: 'Um poder novo', resumo: 'O Barão contou a verdade: o Conde pensa que ele morreu. E ensinou a {N} a Chuva de Penas.', passos: [
    { q: 'baraoB', outra: 'mestra', dica: 'Fala com o Barão, na cozinha. Ele está a chorar.', antes: [['baraoB', 'Não é da cebola. É do meu irmão mais novo.'], ['baraoB', 'Ele viu-me cair na fenda. Pensa que eu morri. E pensa que a culpa é tua.'], ['luis', 'Então vamos dizer-lhe a verdade!'], ['baraoB', 'Ele não vai acreditar. Mas posso ensinar-te o golpe da nossa família.'], ['luis', 'Já tentei com toda a força, e as penas voaram para trás!'], ['baraoB', 'Não é com força. É com a ordem certa. Olha para o nosso brasão!']], faz: { t: 'enigma', e: 'padrao', h: 'logica', titulo: 'O brasão dos Corvos' } },
    { faz: { t: 'poder', p: 'penas' } },
    { faz: { t: 'luta', txt: 'Experimenta a Chuva de Penas! O Barão luta contigo.', deles: ['olho', 'olho', 'diabrete', 'morcego'], ondas: [['javali*', 'javali*', 'olho', 'morcego'], ['morcego', 'olho', 'diabrete', 'olho']], nossos: ['baraoB'], n: -4 }, depois: [['baraoB', 'Muito bem! O meu irmão nunca acertou tantas à primeira.']] },
  ] },
  { nome: 'O Outro Eu', etapa: 'Quem és tu?', resumo: 'O Conde mandou uma cópia de {N}. Era igual por fora, mas não sabia responder a nada.', passos: [
    { q: 'menina', dica: 'Fala com a Bia. Ela diz que te viu em dois sítios!', antes: [['menina', '{N}! Como é que estás aqui, se estás ali?'], ['luis', 'Ali onde?!'], ['', 'Do outro lado da praça estava alguém igualzinho a {N}.'], ['guarda', 'Quem é o verdadeiro? O verdadeiro sabe pensar!']], faz: { t: 'enigma', e: 'eus', h: 'logica', titulo: 'Quem é o verdadeiro?' }, depois: [['menina', 'És tu! O outro nem sabe as tabuadas!']] },
    { faz: { t: 'chefe', txt: 'A cópia tem os teus golpes. Mas não tem a tua cabeça!', esp: 'aluno', quem: 'copia', nome: 'A Cópia', vida: 60, golpes: ['some', 'corteG', 'gira', 'tiro3'], cortes: [0.66, 0.33], chao: ['gelo', 3], n: 1, cena: 'copia', usa: [0] }, depois: [['', 'A cópia partiu-se em mil penas pretas.'], ['mestra', 'Um espelho mágico... O Conde não sabe fazer isto. Alguém o está a ajudar.']] },
  ] },
  { nome: 'A Corrida contra o Corvo', etapa: 'Mais depressa', resumo: '{N} ganhou uma corrida no céu, e as portas do ninho abriram-se.', passos: [
    { q: 'marinheira', outra: 'guarda', dica: 'Fala com a Marinheira. O caminho do ninho está fechado.', antes: [['marinheira', 'O ninho do Conde só se abre a quem voa mais depressa do que um corvo.'], ['luis', 'Então ainda bem que eu tenho um dragão!']], faz: { t: 'argolasS', txt: 'Ganha uma corrida de argolas no céu. Procura uma argola azul!' }, depois: [['marinheira', 'Que voo! Até as gaivotas bateram palmas.']] },
    { antes: [['luis', 'O vento empurra-me para trás, por mais força que eu faça!'], ['marinheira', 'Então não faças mais força. Muda de altura! Lá em cima o vento é outro.']], faz: { t: 'enigma', e: 'vento', h: 'matematica', titulo: 'As contas do vento' }, depois: [['marinheira', 'Agora já sabes de que lado sopra o vento. O ninho está aberto!']], fim: 'abre' },
  ] },
  { nome: 'O Ninho do Conde', etapa: 'A toca do corvo', resumo: '{N} entrou no ninho gigante, no meio das nuvens, e venceu os guardas do Conde.', passos: [
    { q: 'guarda', dica: 'Fala com o Guarda. Está na hora de ir ao ninho!', antes: [['guarda', 'O ninho fica no meio das nuvens, a oeste. Ninguém voltou de lá.'], ['luis', 'Eu volto. E não volto sozinh{o|a}!']], faz: { t: 'voo', ilha: 'ninho', fica: 'ninho', n: 120, txt: 'Voa até ao Ninho do Conde e entra por cima.' } },
    { faz: { t: 'luta', onde: 'ninho', txt: 'Os guardas do ninho estão à tua espera.', deles: ['aguia', 'cavaleiro', 'aguia'], ondas: [['cavaleiro', 'morcego', 'cavaleiro', 'morcego'], ['armadura', 'aguia', 'cavaleiro', 'aguia']], chao: ['trovao', 4], n: -2 }, depois: [['conde', 'Chegaste até aqui? Então vem buscar a princesa... se conseguires!']] },
  ] },
  { nome: 'A Fuga da Inês', etapa: 'Os dois juntos', resumo: 'A Inês já tinha aberto a porta sozinha. Lutaram os dois juntos, e voltaram para defender a aldeia.', passos: [
    { q: 'mestra', dica: 'Fala com a Mestra Aurora e volta ao ninho.', antes: [['mestra', 'A porta da Inês tem uma fechadura antiga. Leva o que aprendeste.']], faz: { t: 'enigma', e: 'cofre', h: 'logica', titulo: 'A fechadura do ninho' }, depois: [['princesa', 'Demoraste! Eu já tinha aberto a porta por dentro.'], ['luis', 'Eu vim salvar-te!'], ['princesa', 'Então vamos salvar-nos um ao outro. Atrás de ti!']] },
    { faz: { t: 'luta', onde: 'ninho', txt: 'A Inês e tu, contra todos!', deles: ['espectro', 'cavaleiro', 'espectro', 'diabrete'], ondas: [['faca*', 'faca*', 'faca*', 'aguia', 'aguia'], ['armadura', 'espectro', 'cavaleiro', 'aguia', 'diabrete']], chao: ['lamina', 3], nossos: ['princesa'], n: -2 }, depois: [['princesa', 'O Conde tem um espelho preto. Alguém fala com ele lá de dentro.'], ['guarda', 'Majestade! Atacam a aldeia pelo norte!']], fim: 'volta' },
    { q: 'guarda', dica: 'Fala com o Guarda. A aldeia está a ser atacada!', antes: [['guarda', 'Todos aos seus lugares! Hoje ninguém passa.']], faz: { t: 'raide', lado: 'N', txt: 'O exército das penas vem do norte. Protege a aldeia!' } },
  ] },
  { nome: 'Os Dois Irmãos', etapa: 'A vingança acaba aqui', resumo: 'O Conde encontrou o irmão vivo, e a vingança acabou. Mas o espelho preto continua a falar...', passos: [
    { q: 'princesa', outra: 'mestra', dica: 'Fala com a Princesa Inês. É a última batalha!', antes: [['princesa', 'O Conde está no ninho, sozinho com o espelho. É agora!'], ['luis', 'Barão, vens comigo?'], ['baraoB', 'Tenho medo. Mas vou.']], faz: { t: 'chefe', onde: 'ninho', txt: 'O Conde Corvo está furioso. Mas quem manda nele é a tristeza.', esp: 'aluno', quem: 'conde', nome: 'Conde Corvo', vida: 88, golpes: ['corteG', 'leque', 'some', 'investe', 'chuva'], perto: 96, r: 24, cortes: [0.75, 0.5, 0.25], chao: ['geiser', 4], n: 3, cena: 'irmaos', usa: [0, 1, 2, 3] }, depois: [['conde', 'Podes vencer-me! Mas nunca me devolves o meu irmão!'], ['baraoB', 'E se for eu a voltar?'], ['conde', 'Tu... estás vivo?!'], ['baraoB', 'Estou. E sei descascar batatas. {N} salvou-me, em vez de me castigar.'], ['conde', 'Então a minha vingança... era por nada.'], ['luis', 'Fica connosco. A muralha ainda precisa de braços.']] },
    { faz: { t: 'poder', p: 'aldeia' }, ultima: 'rainha', antes: [['menina', 'Agora somos ainda mais!'], ['mestra', 'Quando uma aldeia inteira confia em alguém, nasce um poder novo.']], depois: [['princesa', 'Conde, quem te deu aquele espelho?'], ['conde', 'Uma rainha sem cara. Disse que me devolvia o meu irmão, se eu lhe desse as cores do mundo.'], ['', 'No ninho vazio, o espelho preto acendeu-se. E alguém, do outro lado, sorriu.']] },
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
    novidades: () => { if (!naSaga()) return false; comecaDaqui(); return true; }, aSeguir: () => { const P = passoAgora(); return !naSaga() || !P ? '' : saga().f ? 'Volta à aldeia e conta o que aconteceu.' : P.dica || P.faz.txt || ''; },
    sinal: q => { const P = passoAgora(); return !!P && P.faz.t !== 'bilhete' && !saga().f && !!J.feitos['tit' + n] && q === (comQuem(P) || 'mestra'); }, fala: q => { const P = passoAgora(); if (!P || saga().f || !J.feitos['tit' + n] || P.faz.t === 'bilhete' || q !== (comQuem(P) || 'mestra')) return false; correPasso(); return true; },
    sitio: () => (naSaga() && J.feitos['tit' + n] && !saga().f && !BIL.on ? [`Capítulo ${n}`, () => { if (M.i < 0 && !M.lugar && !M.academia) { M.parado = null; correPasso(); } else vaiVila(); }] : null),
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
  cartaCap(n, { titulo: ult2 ? 'Fim do Livro II!' : ult ? 'Fim do Livro 3!' : `Capítulo ${n} feito!`, texto: `<p>${RESUMO_CAP[n]}</p><p>+${mo} moedas e um poder à escolha.</p>${ult2 ? '<p>A história continua: vem aí a Rainha do Espelho!</p>' : ult && window.LIVRO3 ? LIVRO3.fim() : ''}`, desenho: () => { const l = n === 30 ? ['baraoB', 'conde'] : n === 28 || n === 29 ? ['princesa'] : []; l.forEach((q, i) => grupo(i ? 40 : l.length > 1 ? -40 : 36, -2, 0, 1, 1, () => gente(1, { quem: q, ox: 0.3, oy: 0, vira: 1, humor: 'feliz' }))); grupo(l.length === 1 ? -28 : 0, 4, 0, 1, 1, () => luis(1, { ox: 0.3, oy: 0, vira: 1, humor: 'feliz', patamar: patamar(), rei: J.rei, espada: LAMINAS[qualEspada()] })); }, esc: 3.4, y: 306, botoes: [[ult ? 'Boa!' : 'Próximo capítulo', () => { if (ult) { fecha(); vaiVila(); return; } segue(); Som.musica('vila'); escolhePoderes(() => quandoDer(novidades, 2)); }]] });
}
/* o cartão antes de uma luta, de um voo ou de um ataque */
export function cartao(F, titulo, sim, vai, pinta, esc = 3.6, y = 316) {
  M.parado = 'carta'; const outra = () => cartao(F, titulo, sim, vai, pinta, esc, y); abre({ titulo, corpo: `${pinta ? '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>' : ''}<p>${F.txt}</p>`, botoes: [[sim, () => { segue(); vai(); }], ['Escolher arma e poderes', () => cartaMochila(outra), 'outro'], ['Ainda não', () => { segue(); if (M && M.lugar) vaiVila(); const P = passoAgora(); dica(P && P.dica ? P.dica : 'Quando quiseres continuar, abre o mapa.', 6); }, 'outro']] }); if (pinta) pintaEm($('cRetrato'), pinta, esc, 220, y);
}
export const maisVezes = () => { J.feitos.tentouS = (J.feitos.tentouS || 0) + 1; guarda(); }, naoDeu = () => { M.parado = null; dica('Não faz mal! Abre o mapa quando quiseres tentar outra vez.', 6); };
export const nivelS = d => Math.max(1, meuNivel() + (d || 0)), TITULO_C = () => `Capítulo ${saga().c}`;
/* cada capítulo é um bocadinho mais difícil do que o anterior. Quem cai encontra-os mais cansados (tentou) */
const sobe = () => 1 + (saga().c - PRIMEIRO) * 0.05;
const inimigo = (F, e9) => { const velho = /\*$/.test(e9), esp = e9.replace('*', ''), C = CORPOS[esp]; return velho ? { esp, nome: '', nivel: { gosma: 2, cogumelo: 3, javali: 8, faca: 5 }[esp] || 4, vida: 2.2, murro: 0.3, golpes: C.golpes, perto: C.perto, r: C.r, velho9: 1 } : { esp, nome: '', nivel: nivelS(F.n), vida: lim(C.vida, 8, 19) * 1.05 * sobe(), murro: 0.62, golpes: C.golpes, perto: C.perto, r: C.r }; };
export const AMIGO_S = { conde: () => ({ quem: 'conde', nome: 'Conde', nivel: nivelS(0), vida: 30, golpes: ['corteG', 'leque'], perto: 90, r: 20, bate: 1 }), copia: () => ({ quem: 'copia', nome: 'Cópia', nivel: nivelS(0), vida: 30, golpes: ['corte', 'gira'], perto: 70, r: 18, bate: 1 }), princesa: () => ({ quem: 'princesa', nome: 'Inês', nivel: nivelS(0), vida: 28, golpes: ['onda', 'tiro3', 'corte'], perto: 125, bate: 1 }), baraoB: () => ({ quem: 'baraoB', nome: 'Barão', nivel: nivelS(0), vida: 30, golpes: ['corteG', 'gira'], perto: 76, r: 21, bate: 1 }) };
/* capítulo 22: cada resposta certa levanta um quarto da muralha, à vista (muralha3.js). saga().m = quartos já feitos: não se perdem */
const entreM = segue9 => { const s = saga(), q = enigma; s.m = Math.min(4, (s.m || 0) + 1); guarda(); if (!q || estado !== 'jogo' || M.i >= 0 || M.lugar) { segue9(); return; } $('enigma').hidden = true; M.parado = null; const m9 = M; MURO3.cenaQuarto(s.m, () => { if (M !== m9 || enigma !== q) return; $('enigma').hidden = false; M.parado = 'enigma'; segue9(); }); };
export const FAZ = {
  nada() { acabaPasso(); },
  luta(F) {
    const vai = () => { criarCampo(F.onde, F.chao); mostraLugar(); comecaPeleja({ lugar: SA.arena, nossos: (F.nossos || []).map(q => AMIGO_S[q]()), deles: F.deles.map(q => inimigo(F, q)), ondas: (F.ondas || []).map(l => l.map(q => inimigo(F, q))), max: 4, tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 26); J.moedas += 25; marca(); M.parado = null; mostra9(F); }, perde: () => { maisVezes(); cartaQuaseL('Foi por pouco! Eles já estão cansados.', () => {}, vai); } }); };
    cartao(F, TITULO_C(), 'Lutar', vai, () => { F.deles.slice(0, 3).forEach((q, k) => grupo((k - 1) * 40, k === 1 ? 6 : 0, 0, 0.9, 0.9, () => BICHOS[q](1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }))); }, 3);
  },
  chefe(F) {
    const vai = () => { criarCampo(F.onde, F.chao); mostraLugar(); comecaChefeS({ esp: F.esp, quem: F.quem, nome: F.nome, nivel: nivelS(F.n), vida: F.vida * 1.35 * sobe(), murro: 0.8, golpes: F.golpes, perto: F.perto || 80, r: F.r, materias: TRES_M, capQ: 19, cortes: F.cortes, tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 40); J.moedas += 50; marca(); M.parado = null; mostra9(F); }, perde: () => { maisVezes(); cartaQuaseL(`${F.nome} ficou de pé. Mas já está cansado!`, () => {}, vai); } }, SA.arena); };
    cartao(F, F.nome, 'Lutar', vai, () => (F.quem ? gente(1, { quem: F.quem, armado: 1, humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }) : BICHOS[F.esp](1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 })), F.quem ? 4.2 : 3.4);
  },
  licao(F) { licao(F.c, F.h, g2 => { if (!g2) { naoDeu(); return; } J.enigmas++; ganha(F.h, 28); acabaPasso(); }, { titulo: F.titulo, rondas: 4 }); },
  /* o bilhete da Inês: lê-se, e vai-se lá a pé (licoes3.js). saga().b = em que frase vai */
  bilhete() { M.parado = null; if (BIL.on && BIL.M === M) return; comecaBilhete(saga().b || 0, () => { J.enigmas++; ganha('ingles', 28); acabaPasso(); }); },
  enigma(F) { const sobe9 = F.sobe && window.MURO3 && !DOIS && !(REDE && REDE.sala); abreEnigma(F.e, grauLicao(18, F.h), g2 => { if (!g2) { naoDeu(); return; } J.enigmas++; ganha(F.h, 28); acabaPasso(); }, { titulo: F.titulo, semPontos: true, ...(F.msg ? { msg: F.msg } : {}), ...(F.sobe ? { ja: saga().m || 0, entre: sobe9 ? entreM : null } : {}) }); },
  voo(F) { const s = saga(); s.v = F.ilha; guarda(); cartao(F, TITULO_C(), 'Voar!', () => { if (window.VOAR3) VOAR3(); }, () => azulD(), 4.2, 300); },
  argolasS(F) { const s = saga(); s.r = 1; guarda(); cartao(F, TITULO_C(), 'Voar!', () => { if (window.VOAR3) VOAR3(); }, () => azulD(), 4.2, 300); },
  raide(F) { cartao(F, TITULO_C(), 'Defender!', () => { RAIDE.on = M; comecaRaide(Math.max(3, J.raides), F.lado); }, () => COISAS[`pH.${Math.max(1, J.obras.muralha)}.1`][3](0), 3, 290); },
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
const seta = P => { if (!naSaga()) return null; if (saga().r === 2) return window.LIVRO3 ? LIVRO3.seta(P) : null; if (saga().r && P) { /* a corrida mais perto que ainda não se ganhou; se já se ganharam todas, a mais perto */ const l = corridas(), por = l.filter(c => !(J.voo3 && J.voo3.p || []).includes(c.k)), o = (por.length ? por : l).map(c => c.l[0]).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]; return [o.x, o.y, o.z, '#ffd84a', 'corrida']; } if (!saga().v) return null; const E = ARENA[saga().v] || ENTRADAS[saga().v]; return E ? [E.x, E.y, E.z, '#ffd84a', 'missão'] : null; };

/* ---------- Os dois sítios das lutas ---------- */
const SA = { arena: { x: 0, y: -20, r: 216 } }; export const SA_ = SA.arena;
function criarCampo(onde, chao) { const k = onde === 'ninho' ? 'ninho' : 'campo', m = criarLugar(k, { A: 440, B: 410, semente: k === 'ninho' ? 271 : 263, entrada: { x: 0, y: 290 }, saida: { x: -150, y: 306 }, dz: 7, pele: k === 'ninho' ? 'abismo' : 'raizes', enf: 'ruina', nEnf: 50, limpo: SA.arena, pessoas: [] }); if (chao && !DOIS) poeChao(m, chao[0], chao[1], SA.arena); return m; }
for (const [k, nome] of [['campo', 'Campo das Penas'], ['ninho', 'Ninho do Conde']]) LUGAR[k] = { nome, musica: () => 'final', larg: 96, chao() {}, passo(dt) { passoPessoas(dt); }, contexto() {}, texto: () => (M.peleja ? textoPeleja() : M.chefe ? '' : nome), setas(alvos) { /* o inimigo mais perto, para nunca se andar à procura */ const m = M.monstros.filter(q => !q.aliado && q.vida > 0 && !(q.nasce > 0)).sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0]; if (m) alvos.push([m, '#ff8a6a', '']); else if (!M.peleja && !M.chefe && M.saida) alvos.push([M.saida, '#ffd84a', 'Saída']); } };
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
G3.conde = { ...G3.barao, nome: 'Conde Corvo', roupa: '#1f4a56', roupa2: '#122c36', pele: '#16202c', luva: '#2fb8a8', lenco: '#2fb8a8', capa: '#10232c', cinto: '#cfd8e2', alto: 1.34, largo: 1.0 };
VOZES.conde = { nome: 'Conde Corvo', fn: gente, esc: 1.75, tom: 170, o: () => ({ quem: 'conde', humor: 'raiva' }) };
const DIZ_CONDE = 'O meu irmão descasca, eu lavo. É justo.'; FALAS.conde = ['', '', '', '', '', '', '', '', DIZ_CONDE];

/* ---------- Dois poderes novos ---------- */
Object.assign(PODERES, {
  penas: { nome: 'Chuva de Penas', cor: '#7a5cd0', luz: '#efe4ff', cd: 12, cap: 25, dica: 'Penas mágicas saem à tua volta e vão atrás dos inimigos.' },
  aldeia: { nome: 'Força da Aldeia', elem: 'luz', cor: '#ffb52e', luz: '#fff6d0', cd: 22, cap: 30, dica: 'A aldeia inteira luta contigo: recuperas vida, e os inimigos voam para longe.' },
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
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...falas9, ...LIVRO2.map((C, k) => [`Capítulo ${PRIMEIRO + k}. ${C.nome}.`, '']), ...LIVRO2.map((C, k) => [`Capítulo ${PRIMEIRO + k} feito!`, '']), ...Object.values(PODERES).filter(p => p.cap).flatMap(p => [[p.nome + '.', ''], [p.dica, '']]), ...['Foi por pouco! Eles já estão cansados.', 'Não faz mal! Abre o mapa quando quiseres tentar outra vez.', 'Quando quiseres continuar, abre o mapa.', 'Volta à aldeia e conta o que aconteceu.', 'Fim do Livro II!', 'A história continua: vem aí a Rainha do Espelho!', 'Próximo capítulo', 'Voar!', 'Defender!', 'O ninho ainda está fechado. Abre-se no capítulo 28.', 'O Ninho do Conde! Entra por cima.', 'Capitão das Penas ficou de pé. Mas já está cansado!', 'A Cópia ficou de pé. Mas já está cansado!', 'Conde Corvo ficou de pé. Mas já está cansado!'].map(t => [t, '']), [DIZ_CONDE, 'conde']);
window.SAGA3 = { LIVRO2, PRIMEIRO, saga, naSaga, passoAgora, correPasso, acabaPasso, gruta, feitoVoo, feitaCorrida, ninhoAberto, seta, poeNaSaga, SA, criarCampo };
