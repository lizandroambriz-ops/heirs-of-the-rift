/* =====================================================================
   LIVRO 3, «A RAINHA DO ESPELHO»: o que acontece em cada capítulo, do 31
   ao 40. Só dados: quem faz os passos é livro3.js, e a máquina é a de
   saga3.js. Os passos com la: 1 acontecem do outro lado, sem ir a casa.
     t: cores = luta com cascas (ondas, poças, sítio)   aula = a lição
        cena = uma cena (cenas31.js)   esconde, rio, luz, rainha, vizinhos
   ===================================================================== */
import { FALAS31 as F, LIVRO31 as C } from './livro3dados.js';
const f = (...l) => l.map(k => F[k]), cap = (n, passos) => ({ nome: C[n].nome, etapa: C[n].etapa, resumo: C[n].resumo, passos }), D = n => C[n].dica, aula = (n, mais) => ({ t: 'aula', c: n, ...mais });
/* poças: [cor, x, y, tamanho, par] */
const LAR9 = /*SD*/ [['l', 0, 0.1, 58]], DUAS = /*SD*/ [['l', -0.6, 0.1, 46], ['v', 0.6, 0.1, 46]], TRES = /*SD*/ [['l', -0.62, 0, 42], ['v', 0.62, 0, 42], ['y', 0, 0.46, 42]], PAR = /*SD*/ [['n', -0.42, -0.5, 34, 1], ['n', 0.48, 0.56, 34, 1]], BASE = /*SD*/ [['z', -0.62, 0.05, 42], ['v', 0.62, 0.05, 42], ['y', 0, 0.48, 42]], FRIAS = /*SD*/ [['z', -0.55, 0.3, 46], ['y', 0.55, 0.3, 46]];
export const LIVRO3 = [
  cap(31, [
    { q: 'guarda', dica: D(31)[0], chega: 'semAzul', cena: '31A', antes: f('31.2'), faz: { t: 'cores', cap: 31, txt: D(31)[1], onde: 'prado', pocas: LAR9, ondas: /*SD*/ [['gosma*', 'gosma*', 'gosma*', 'gosma:z'], ['gosma:z', 'gosma:z', 'gosma:z'], ['gosma:z', 'gosma:z', 'gosma:z', 'gosma:z', 'brasa>l']], max: 2, n: -5, radio: f('31.3', '31.4', '31.5') } },
    { q: 'mestra', dica: D(31)[2], faz: aula(31, { txt: D(31)[2] }), depois: f('N31', '31.6') },
    { dica: D(31)[3], faz: { t: 'voo', ilha: 'ninho', fica: 'ninho', n: 120, txt: D(31)[3] } },
    { faz: { t: 'cena', n: '31B', usa: f('31.7'), onde: 'ninho', casa: 1, txt: D(31)[3] } },
  ]),
  cap(32, [
    { q: 'avo', dica: D(32)[0], antes: f('31.8', '32.1', '32.2'), faz: { t: 'cores', cap: 32, txt: D(32)[1], onde: 'prado', pocas: DUAS, ondas: /*SD*/ [['javali*', 'javali*', 'gosma:z', 'gosma:z'], ['gosma:g', 'gosma:g', 'gosma:g', 'brasa>v'], ['gosma:z', 'gosma:z', 'gosma:g', 'gosma:g', 'brasa>l']], max: 2, n: -5 }, depois: f('32.3') },
    { dica: D(32)[2], antes: f('32.4', '32.5'), faz: { t: 'rio', txt: D(32)[2] } },
    { faz: aula(32, { txt: D(32)[2] }), depois: f('N32') },
    { faz: { t: 'cena', n: '32A', usa: f('32.6'), onde: 'ninho', txt: D(32)[3], la: 1 } },
    { faz: { t: 'cena', n: '32B', usa: f('32.7'), onde: 'avesso', txt: D(32)[3], la: 1, casa: 1 } },
  ]),
  cap(33, [
    { faz: { t: 'cena', n: '33A', usa: f('33.1'), onde: 'avesso', txt: D(33)[0], la: 1 }, depois: f('33.2') },
    { antes: f('33.3', '33.4', '33.5'), faz: { t: 'esconde', onde: 'avesso', txt: D(33)[1], la: 1 }, depois: f('33.7') },
    { antes: f('33.6'), faz: aula(33, { onde: 'avesso', txt: D(33)[2], la: 1 }), depois: f('N33') },
    { faz: { t: 'cores', cap: 33, txt: D(33)[3], onde: 'avesso', la: 1, pocas: TRES.concat(PAR), ondas: /*SD*/ [['espectro*', 'espectro*', 'gosma:r', 'gosma:r'], ['cavaleiro:r', 'cavaleiro:r', 'brasa>y'], ['cavaleiro:r', 'gosma:g', 'gosma:g', 'gosma:z']], max: 3, n: -5 } },
    { faz: { t: 'cena', n: '33B', usa: [], onde: 'avesso', txt: D(33)[3], la: 1, casa: 1 } },
  ]),
  cap(34, [
    { antes: f('34.1', '34.2', '34.3'), faz: aula(34, { onde: 'avesso', txt: D(34)[1], la: 1 }), depois: f('N34') },
    { antes: f('34.4'), faz: { t: 'cena', n: '34A', usa: f('34.5', '34.6'), onde: 'avesso', txt: D(34)[2], la: 1 }, depois: f('34.7') },
    { faz: { t: 'cores', cap: 34, txt: D(34)[2], onde: 'avesso', la: 1, pocas: TRES, nossos: { copia: 'eu' }, ondas: /*SD*/ [['morcego*', 'morcego*', 'morcego*', 'gosma:z'], ['gosma:r', 'gosma:r', 'gosma:r', 'gosma:r'], ['gosma:g', 'gosma:g', 'gosma:g', 'cavaleiro:g']], max: 3, n: -6, dica: 'D34.1' } },
    { faz: { t: 'cena', n: '34B', usa: f('34.8'), onde: 'avesso', txt: D(34)[3], la: 1, casa: 1 } },
  ]),
  cap(35, [
    { faz: { t: 'cena', n: '35A', usa: f('35.1'), onde: 'avesso', txt: D(35)[0], la: 1 }, depois: f('35.2', '35.3', '35.4', '35.5', '35.6') },
    { faz: aula(35, { onde: 'avesso', txt: D(35)[1], la: 1 }), depois: f('35.7', 'N35') },
    { faz: { t: 'cores', cap: 35, txt: D(35)[2], onde: 'avesso', la: 1, pocas: BASE, nossos: /*SD*/ { princesa: 'v', baraoB: 'r', conde: 'z' }, ondas: /*SD*/ [['armadura*', 'armadura*', 'gosma:g', 'gosma:g'], ['cavaleiro:z', 'cavaleiro:z', 'gosma:y', 'gosma:y'], ['cavaleiro:z', 'gosma:l', 'gosma:l', 'gosma:g', 'brasa>y']], max: 3, n: -4 } },
    { faz: { t: 'cena', n: '35B', usa: f('35.8'), onde: 'avesso', txt: D(35)[3], la: 1, casa: 1 } },
  ]),
  cap(36, [
    { antes: f('36.1', '36.2'), faz: { t: 'cena', n: '36A', usa: f('36.3'), onde: 'baile', txt: D(36)[0], la: 1 }, depois: f('36.4') },
    { faz: aula(36, { onde: 'baile', txt: D(36)[1], la: 1 }), depois: f('36.5', '36.6', '36.7') },
    { faz: { t: 'cores', cap: 36, txt: D(36)[2], onde: 'baile', la: 1, pocas: BASE, ondas: /*SD*/ [['morcego*', 'espectro*', 'morcego*', 'faca:rz'], ['faca:gy', 'faca:zg', 'brasa>v'], ['faca:rg', 'faca:lz', 'faca:yr']], max: 3, n: -5, dica: 'D36.1' } },
    { faz: { t: 'cena', n: '36B', usa: [], onde: 'frascos', txt: D(36)[3], la: 1, casa: 1 } },
  ]),
  cap(37, [
    { antes: f('37.1', '37.2'), faz: aula(37, { onde: 'frascos', txt: D(37)[0], la: 1 }), depois: f('37.3', '37.4', '37.5') },
    { faz: { t: 'luz', onde: 'frascos', txt: D(37)[1], la: 1 } },
    { faz: { t: 'cena', n: '37A', usa: f('37.6'), onde: 'frascos', txt: D(37)[2], la: 1 }, depois: f('37.7'), fim: 'voltaAzul' },
    { dica: D(37)[3], faz: { t: 'cena', n: '37B', usa: f('37.8'), onde: '', txt: D(37)[3] }, depois: f('N37') },
  ]),
  cap(38, [
    { faz: { t: 'cena', n: '38A', usa: f('38.2'), onde: '', txt: D(38)[0] }, depois: f('38.1') },
    { q: 'mestra', dica: D(38)[0], antes: f('38.3'), faz: { t: 'vizinhos', txt: D(38)[1] }, depois: f('38.5', '38.6') },
    { q: 'padeiro', dica: D(38)[2], faz: aula(38, { txt: D(38)[2] }), depois: f('N38', '38.7'), fim: 'semVermelho' },
    { faz: { t: 'cena', n: '38B', usa: f('38.8'), onde: '', txt: D(38)[3] } },
  ]),
  cap(39, [
    { dica: D(39)[0], antes: f('39.1'), faz: aula(39, { onde: 'torreR', txt: D(39)[1], la: 1 }), depois: f('39.2', 'N39', '39.3') },
    { faz: { t: 'rainha', onde: 'torreR', txt: D(39)[2], la: 1, radio: f('39.4') } },
    { faz: { t: 'cena', n: '39A', usa: f('39.6'), onde: 'torreR', txt: D(39)[3], la: 1 } },
    { faz: { t: 'cena', n: '39B', usa: f('39.7', '39.8'), onde: 'torreR', txt: D(39)[3], la: 1, casa: 1 } },
  ]),
  cap(40, [
    { antes: f('40.1', '40.2'), faz: aula(40, { onde: 'vidro', txt: D(40)[0], la: 1 }), depois: f('N40') },
    { faz: { t: 'cores', cap: 40, txt: D(40)[1], onde: 'vidro', la: 1, pocas: BASE.concat(PAR), nossos: /*SD*/ { princesa: 'v', baraoB: 'r', conde: 'z' }, ondas: /*SD*/ [['armadura*', 'gosma:v', 'gosma:g'], ['cavaleiro:l', 'cavaleiro:y', 'gosma:z', 'gosma:z', 'brasa>v'], ['faca:vg', 'faca:rl', 'faca:zy', 'gosma:r', 'gosma:v']], max: 4, n: -4, dica: 'D40.1' }, depois: f('40.3', '40.4') },
    { faz: { t: 'cena', n: '40A', usa: f('40.5'), onde: 'vidro', txt: D(40)[2], la: 1 }, fim: 'voltaTudo' },
    { q: 'avo', dica: D(40)[3], antes: f('40.6', '40.7'), faz: { t: 'cena', n: '40B', usa: f('40.8'), onde: '', txt: D(40)[3] } },
  ]),
];
