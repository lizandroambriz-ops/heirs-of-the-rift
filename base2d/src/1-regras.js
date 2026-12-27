/* =====================================================================
   1. REGRAS E DADOS  (aqui não se desenha nada)
   As regras da casa continuam a mandar:
   - quem vence fica mais forte: ganha pontos, e cada 100 pontos são um nível;
   - quem perde renasce com metade dos pontos que tinha na barra da Força;
   - empate resolve-se à Velho Oeste.
   Os níveis são pequenos (1, 2, 3...), para o herói e para os inimigos: ver 1d-niveis.
   Quem tem o nível maior bate mais forte e aguenta mais.
   Leva-se sempre UMA arma e TRÊS poderes. Cada desafio vencido dá um
   poder novo, ou faz subir de nível um que já se tem.
   ===================================================================== */
const TAU = Math.PI * 2;
const RAIO_LUIS = 14;
let DOIS = null;                             // o jogo a dois que está a decorrer (2e), ou null na aventura

const lim = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, f) => a + (b - a) * f;
const entre = (a, b) => a + Math.random() * (b - a);
const inteiro = (a, b) => Math.floor(entre(a, b + 1));
const escolhe = l => l[Math.floor(Math.random() * l.length)];
const baralha = l => { const r = l.slice(); for (let i = r.length - 1; i > 0; i--) { const j = inteiro(0, i); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const algumas = (l, n) => baralha(l).slice(0, n);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const semente = s => () => {
  s = (s + 0x6D2B79F5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const numero = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* Não há níveis para escolher: o jogo começa acessível e fica mais difícil a cada fenda fechada */
const DIFS = [
  { dano: 1.52, vida: 1.45, chefe: 2.45, ritmo: 1.04, fichas: 3 }, { dano: 1.82, vida: 1.8, chefe: 3.1, ritmo: 1.1, fichas: 3 },
  { dano: 1.84, vida: 1.76, chefe: 3.05, ritmo: 1.12, fichas: 4 }, { dano: 1.76, vida: 1.66, chefe: 2.85, ritmo: 1.15, fichas: 4 },
  { dano: 1.96, vida: 1.7, chefe: 3.3, ritmo: 1.18, fichas: 4 }, { dano: 2.06, vida: 1.8, chefe: 4.5, ritmo: 1.2, fichas: 4 },
  { dano: 2.14, vida: 1.86, chefe: 5.2, ritmo: 1.23, fichas: 5 }, { dano: 2.2, vida: 1.9, chefe: 5.6, ritmo: 1.26, fichas: 5 },
];
const progresso = () => lim(M && M.dz !== undefined ? M.dz : M && M.i >= 0 ? M.i : J.fechadas, 0, DIFS.length - 1);
const dif = () => DIFS[progresso()];

/* ---------- Elementos: o poder certo para o inimigo certo ---------- */
const ELEM = {
  fogo: { nome: 'Fogo', cor: '#ff6a2a', luz: '#ffe0a0' }, agua: { nome: 'Água', cor: '#2f8fe0', luz: '#d6f0ff' }, gelo: { nome: 'Gelo', cor: '#7fd4f5', luz: '#ffffff' },
  terra: { nome: 'Terra', cor: '#6bab34', luz: '#e6f7b8' }, raio: { nome: 'Raio', cor: '#f0c81c', luz: '#fff9d0' }, sombra: { nome: 'Sombra', cor: '#7a4fb8', luz: '#e6d4ff' }, luz: { nome: 'Luz', cor: '#ffb3e6', luz: '#ffffff' },
};
const VENCE = { agua: ['fogo'], fogo: ['terra', 'gelo'], raio: ['agua'], terra: ['raio'], luz: ['sombra'] };
const PERDE = { agua: ['agua', 'gelo'], fogo: ['fogo'], raio: ['raio'], terra: ['terra'], luz: ['luz'] };
const REGRAS_ELEM = [['agua', 'fogo', 'A água apaga o fogo.'], ['fogo', 'terra', 'O fogo queima as plantas.'], ['fogo', 'gelo', 'O fogo derrete o gelo.'], ['terra', 'raio', 'A terra engole o raio.'], ['raio', 'agua', 'O raio passa pela água.'], ['luz', 'sombra', 'A luz afasta as sombras.']];
const eficacia = (ataque, alvo, arma) => (!ataque || !alvo || !VENCE[ataque] ? 1 : VENCE[ataque].includes(alvo) ? (arma ? 1.4 : 1.75) : PERDE[ataque].includes(alvo) ? (arma ? 0.7 : 0.5) : 1);
const contraQue = alvo => Object.keys(VENCE).filter(a => VENCE[a].includes(alvo));
const ELEM_DE = {
  gosma: 'terra', cogumelo: 'terra', javali: 'terra', tronco: 'terra', machadao: 'terra', cristal: 'gelo', morcego: 'gelo', yeti: 'gelo', mamute: 'gelo', flecha: 'gelo', brasa: 'fogo', raposa: 'fogo', diabrete: 'fogo', golem: 'fogo', polvora: 'fogo', bomba: 'fogo',
  olho: 'sombra', espectro: 'sombra', cavaleiro: 'sombra', devorador: 'sombra', barao: 'sombra',
};
const FASES_BESTA = ['terra', 'gelo', 'fogo', 'raio', 'sombra'];                       // a Besta muda de elemento a cada fase
const elemDe = m => (m.esp === 'besta' ? FASES_BESTA[Math.min(4, m.fase || 0)] : m.esp === 'dragaoG' ? ['fogo', 'gelo', 'raio'][Math.min(2, m.fase || 0)] : m.elem || ELEM_DE[m.esp] || null);

/* As fendas. "nasce" são os níveis dos monstros mais fracos; os fortes e os chefes têm mais. */
const FENDAS = [
  { id: 'raizes', nome: 'Fenda das Raízes', nasce: [1, 3], semente: 21, bando: 'faca', armadilha: 'espinhos',
    especies: ['gosma', 'cogumelo', 'javali'], desafios: ['onda', 'contas', 'memoria', 'palavras'], poder: 'terra', poderEm: 2,
    tenente: { nome: 'Machadão', esp: 'machadao', nivel: 5, vida: 44, murro: 0.72, golpes: ['corteG', 'gira', 'investe'] },
    guarda: { nome: 'Tronco Velho', esp: 'tronco', nivel: 7, vida: 84, murro: 1, golpes: ['raizes', 'onda', 'leque', 'invoca'], cria: 'gosma' },
    espada: { nome: 'Espada de Ferro', nivel: 2 } },
  { id: 'gelo', nome: 'Fenda do Gelo', nasce: [12, 14], semente: 34, bando: 'arco', armadilha: 'estalactite',
    especies: ['cristal', 'morcego', 'yeti'], desafios: ['corrida', 'mundo', 'luz', 'contas'], poder: 'agua', poderEm: 2, espelho: true,
    tenente: { nome: 'Flecha Fria', esp: 'flecha', nivel: 16, vida: 92, murro: 1.08, golpes: ['tiro3', 'some', 'chuva', 'tiroR'] },
    guarda: { nome: 'Mamute Rei', esp: 'mamute', nivel: 19, vida: 146, murro: 1.12, golpes: ['investe', 'investe', 'onda', 'chuva'] },
    espada: { nome: 'Espada de Gelo', elem: 'agua', nivel: 4 } },
  { id: 'fogo', nome: 'Fenda do Fogo', nasce: [22, 24], semente: 55, bando: 'bomba', armadilha: 'geiser',
    especies: ['brasa', 'raposa', 'diabrete'], desafios: ['soma', 'onda', 'palavras', 'ordem'], poder: 'sol', poderEm: 2, espelho: true,
    tenente: { nome: 'Pólvora', esp: 'polvora', nivel: 27, vida: 124, murro: 1, golpes: ['bombas', 'investe', 'roda', 'bombas'] },
    guarda: { nome: 'Golem de Lava', esp: 'golem', nivel: 30, vida: 200, murro: 1.12, golpes: ['salta', 'onda', 'chuva', 'leque'] },
    espada: { nome: 'Espada de Fogo', elem: 'fogo', nivel: 6 } },
  { id: 'final', nome: 'Castelo do Corvo', nasce: [31, 33], semente: 89, bando: 'misto', armadilha: 'lamina',
    especies: ['olho', 'espectro', 'cavaleiro'], desafios: ['luz', 'onda', 'mundo', 'contas'], poder: 'raio', poderEm: 0,
    tenente: { nome: 'O Devorador', esp: 'devorador', nivel: 36, vida: 235, murro: 1.15, golpes: ['roda', 'feixe', 'salta', 'invoca'], cria: 'olho' },
    guarda: { nome: 'Barão Corvo', esp: 'barao', nivel: 39, vida: 262, murro: 0.88, golpes: ['corte2', 'some', 'leque', 'gira'] },
    espada: { nome: 'Espada do Rei', elem: 'luz', nivel: 8 } },
  { id: 'torre', nome: 'Torre dos Dragões', nasce: [41, 43], semente: 7, bando: 'misto', armadilha: 'geiser',
    especies: ['olho', 'espectro', 'cavaleiro'], desafios: [], poder: null, poderEm: -1,
    guarda: { nome: 'Dragão Sem Nome', esp: 'dragaoG', nivel: 48, vida: 390, murro: 0.93, golpes: ['sopro', 'leque', 'salta', 'roda'], cria: 'olho' },
    espada: { nome: 'Espada do Rei', elem: 'luz', nivel: 8 } },
  /* --- segunda parte da história --- */
  { id: 'mar', nome: 'Fenda do Mar', nasce: [49, 51], semente: 143, bando: 'misto', armadilha: 'remoinho',
    especies: ['caranguejo', 'alforreca', 'tubarao'], desafios: ['multiplos', 'onda', 'palavras', 'mundo'], poder: null, poderEm: -1, espelho: true,
    tenente: { nome: 'Capitão Barbatana', esp: 'barbatana', nivel: 54, vida: 215, murro: 1, golpes: ['corteG', 'bombas', 'investe', 'gira'] },
    guarda: { nome: 'Kraken', esp: 'kraken', nivel: 58, vida: 300, murro: 1, golpes: ['tentaculos', 'roda', 'onda', 'tentaculos', 'invoca'], cria: 'caranguejo' },
    espada: { nome: 'Espada das Marés', elem: 'agua', nivel: 10 } },
  { id: 'tempestade', nome: 'Fenda da Tempestade', nasce: [58, 60], semente: 219, bando: 'misto', armadilha: 'trovao',
    especies: ['centelha', 'aguia', 'armadura'], desafios: ['padrao', 'corrida', 'mundo', 'palavras'], poder: null, poderEm: -1, espelho: true,
    tenente: { nome: 'Capitã Trovoada', esp: 'trovoada', nivel: 63, vida: 255, murro: 1.08, golpes: ['tiroR', 'raios', 'some', 'corte2'] },
    guarda: { nome: 'Titã da Tempestade', esp: 'tita', nivel: 67, vida: 300, murro: 0.96, golpes: ['raios', 'onda', 'feixe', 'salta', 'invoca'], cria: 'centelha' },
    espada: { nome: 'Espada do Trovão', elem: 'raio', nivel: 12 } },
  { id: 'coracao', nome: 'Coração das Fendas', nasce: [88, 94], semente: 11, bando: 'misto', armadilha: 'trovao',
    especies: ['olho', 'espectro', 'cavaleiro'], desafios: [], poder: null, poderEm: -1,
    guarda: { nome: 'A Besta das Fendas', esp: 'besta', nivel: 100, vida: 590, murro: 0.95, golpes: ['raizes', 'onda', 'salta', 'leque'], cria: 'olho' },
    espada: { nome: 'Espada do Trovão', elem: 'raio', nivel: 12 } },
];
const ULTIMA = FENDAS.length - 1, TORRE = 4, MAR = 5, TEMPESTADE = 6, CORACAO = 7;                          // TORRE é a Torre dos Dragões, onde estão os pais
/* As pedras com enigmas, espalhadas pelas fendas: não são obrigatórias, mas dão poderes */
const PEDRAS = [['labirinto', 'natureza'], ['canos', 'licaoI'], ['programa', 'licaoC'], ['cofre', 'licaoI'], [], ['luzes', 'licaoC'], ['sudoku', 'licaoI'], []];
/* A Torre dos Enigmas da Mestra Aurora: abre mais andares a cada fenda fechada */
const ANDARES = [
  ['quebra', 0], ['ingles', 0], ['sumiu', 0], ['labirinto', 0], ['programa', 0], ['pares', 0],
  ['sequencia', 0], ['pecas', 0], ['bandeiras', 0], ['relogio', 1], ['luzes', 0], ['detetive', 0],
  ['balanca', 0], ['provincias', 1], ['canos', 0], ['piramide', 1], ['adivinha', 0], ['ingles', 1],
  ['programa', 2], ['alvo', 1], ['quiz', 1], ['quebra', 2], ['padrao', 1], ['detetive', 2],
  ['pecas', 2], ['cofre', 1], ['ingles', 2], ['fracoes', 2], ['hanoi', 0], ['sudoku', 1],
  ['provincias', 3], ['programa', 3], ['luzes', 3], ['alvo', 3], ['detetive', 3], ['caminho', 3],
  ['quebra', 4], ['cofre', 3], ['pecas', 4], ['padrao', 3],
  ['labirinto', 2], ['piramide', 4], ['mapa', 3], ['programa', 4], ['hanoi', 2], ['alvo', 4], ['ingles', 3],
  ['fracoes', 4], ['sudoku', 2], ['bandeiras', 4], ['ingles', 4], ['caminho', 2], ['provincias', 4], ['quiz', 4],
];
const andaresAbertos = () => Math.min(ANDARES.length, 6 + J.fechadas * 6);
const ESPADA_DO_PAI = { nome: 'Espada do Pai', nivel: 1 };

/* Corpo de cada inimigo. vida = golpes que aguenta; perto = distância a que gosta de lutar. */
const CORPOS = {
  gosma: { r: 17, vida: 4, vel: 66, perto: 60, peso: 0.7, golpes: ['pulo'] },
  cogumelo: { r: 22, vida: 9, vel: 46, perto: 80, peso: 1.2, golpes: ['nuvem', 'tiro3'] },
  javali: { r: 23, vida: 11, vel: 78, perto: 120, peso: 1.6, golpes: ['investe'] },
  cristal: { r: 18, vida: 5, vel: 60, perto: 165, peso: 0.8, golpes: ['tiro'] },
  morcego: { r: 18, vida: 5, vel: 100, perto: 105, peso: 0.5, golpes: ['rasante'], voa: true },
  yeti: { r: 27, vida: 16, vel: 58, perto: 120, peso: 2.4, golpes: ['bolaNeve', 'onda'] },
  brasa: { r: 18, vida: 6, vel: 62, perto: 175, peso: 0.7, golpes: ['morteiro'] },
  raposa: { r: 21, vida: 9, vel: 98, perto: 110, peso: 1, golpes: ['rasante', 'rasante'] },
  diabrete: { r: 23, vida: 13, vel: 74, perto: 130, peso: 1.4, golpes: ['salta'] },
  olho: { r: 19, vida: 7, vel: 58, perto: 190, peso: 0.7, golpes: ['feixe'], voa: true },
  espectro: { r: 21, vida: 9, vel: 64, perto: 150, peso: 0.9, golpes: ['some'], voa: true },
  cavaleiro: { r: 25, vida: 17, vel: 66, perto: 62, peso: 2.4, golpes: ['corte2'], bloqueia: true },
  faca: { r: 17, vida: 10, vel: 104, perto: 66, peso: 1, golpes: ['corte'], gente: true },
  arco: { r: 17, vida: 8, vel: 86, perto: 195, peso: 1, golpes: ['tiroR'], gente: true },
  bomba: { r: 18, vida: 10, vel: 80, perto: 175, peso: 1.1, golpes: ['bombas'], gente: true },
  escudo: { r: 20, vida: 14, vel: 70, perto: 60, peso: 2.2, golpes: ['corte', 'investe'], bloqueia: true, gente: true },
  machadao: { r: 31, vida: 58, vel: 74, perto: 78, peso: 9, golpes: [], gente: true },
  flecha: { r: 20, vida: 58, vel: 112, perto: 190, peso: 5, golpes: [], gente: true },
  polvora: { r: 24, vida: 60, vel: 96, perto: 165, peso: 6, golpes: [], gente: true },
  barao: { r: 25, vida: 120, vel: 104, perto: 86, peso: 9, golpes: [], gente: true },
  tronco: { r: 50, vida: 70, vel: 26, perto: 130, peso: 99, golpes: [] },
  mamute: { r: 50, vida: 80, vel: 62, perto: 160, peso: 99, golpes: [] },
  golem: { r: 50, vida: 90, vel: 44, perto: 140, peso: 99, golpes: [] },
  devorador: { r: 50, vida: 90, vel: 48, perto: 150, peso: 99, golpes: [] },
  dragaoG: { r: 52, vida: 110, vel: 66, perto: 165, peso: 99, golpes: [] },
  espelho: { r: 16, vida: 1, vel: 0, perto: 0, peso: 99, golpes: [] },
  lutador: { r: 18, vida: 30, vel: 100, perto: 70, peso: 3, golpes: ['corte'], gente: true },
};

/* Golpes dos inimigos. Todos avisam antes: prep = tempo para fugir. */
const GOLPES = {
  pulo: { modo: 'pulo', alc: 125, prep: 0.5, dur: 0.34, rec: 0.6, dano: 11, vai: 105 },
  rasante: { modo: 'investe', alc: 190, min: 30, prep: 0.42, dur: 0.36, rec: 0.5, dano: 13, vel: 380 },
  investe: { modo: 'investe', alc: 260, min: 50, prep: 0.65, dur: 0.6, rec: 0.9, dano: 21, vel: 360 },
  salta: { modo: 'salta', alc: 270, min: 40, prep: 0.7, dur: 0.44, rec: 0.8, dano: 20 },
  corte: { modo: 'corte', alc: 78, prep: 0.4, dur: 0.14, rec: 0.55, dano: 15, raio: 68, arco: 1.9 },
  corte2: { modo: 'corte', alc: 88, prep: 0.42, dur: 0.14, rec: 0.7, dano: 17, raio: 74, arco: 2.1, vezes: 2 },
  corteG: { modo: 'corte', alc: 104, prep: 0.62, dur: 0.16, rec: 0.8, dano: 24, raio: 98, arco: 2.6 },
  gira: { modo: 'gira', alc: 180, prep: 0.7, dur: 1.7, rec: 1.3, dano: 17, raio: 66, vel: 128 },
  nuvem: { modo: 'nuvem', alc: 96, prep: 0.75, dur: 0.2, rec: 0.8, dano: 14, raio: 84 },
  tiro: { modo: 'tiro', alc: 290, min: 50, prep: 0.5, dur: 0.05, rec: 0.7, dano: 11, vel: 215, bala: 'gelo' },
  tiro3: { modo: 'tiro', alc: 270, min: 40, prep: 0.55, dur: 0.05, rec: 0.7, dano: 11, vel: 190, n: 3, abre: 0.34, bala: 'padrao' },
  tiroR: { modo: 'tiro', alc: 330, min: 80, prep: 0.75, dur: 0.05, rec: 0.7, dano: 17, vel: 430, bala: 'flecha', mira: true },
  bolaNeve: { modo: 'tiro', alc: 280, min: 70, prep: 0.55, dur: 0.05, rec: 0.7, dano: 9, vel: 240, bala: 'neve' },
  leque: { modo: 'tiro', alc: 330, min: 40, prep: 0.65, dur: 0.05, rec: 0.8, dano: 13, vel: 200, n: 5, abre: 0.3, bala: 'padrao', vezes: 2 },
  roda: { modo: 'tiro', alc: 400, prep: 0.8, dur: 0.05, rec: 0.9, dano: 13, vel: 165, n: 12, abre: TAU / 12, bala: 'padrao', vezes: 2 },
  morteiro: { modo: 'marca', alc: 300, min: 40, prep: 0.45, dur: 0.05, rec: 0.8, dano: 14, raio: 40, atraso: 0.85, n: 1, tipo: 'fogo' },
  bombas: { modo: 'marca', alc: 310, min: 40, prep: 0.5, dur: 0.05, rec: 0.9, dano: 18, raio: 50, atraso: 1, n: 3, tipo: 'bomba' },
  chuva: { modo: 'marca', alc: 420, prep: 0.7, dur: 0.05, rec: 0.9, dano: 16, raio: 44, atraso: 0.95, n: 7, tipo: 'cai' },
  raizes: { modo: 'marca', alc: 420, prep: 0.6, dur: 1.5, rec: 0.9, dano: 17, raio: 42, atraso: 0.7, n: 5, tipo: 'raiz', segue: 0.3 },
  feixe: { modo: 'feixe', alc: 330, prep: 0.95, dur: 0.38, rec: 0.8, dano: 19, larg: 17, longo: 420 },
  onda: { modo: 'onda', alc: 230, prep: 0.8, dur: 0.1, rec: 1, dano: 18, vel: 250, longo: 290 },
  some: { modo: 'some', alc: 340, min: 40, prep: 0.35, dur: 0.45, rec: 0.05, dano: 0, segue: 'corte' },
  sopro: { modo: 'sopro', alc: 300, prep: 0.85, dur: 1.15, rec: 1, dano: 15, raio: 268, arco: 0.86, gira: 0.55 },
  invoca: { modo: 'invoca', alc: 999, prep: 0.9, dur: 0.1, rec: 0.7, dano: 0, n: 3 },
};

/* Os poderes. Os quatro primeiros são dados pelos dragões; os outros ganham-se a vencer desafios.
   cd = segundos de espera. Cada poder sobe até ao nível 5. */
const PODERES = {
  terra: { nome: 'Espinhos', elem: 'terra', dragao: true, cor: '#c58a45', luz: '#ffe0ad', cd: 9, dica: 'Saem espinhos do chão à tua volta.' },
  agua: { nome: 'Onda Gelada', elem: 'agua', dragao: true, cor: '#38a5ea', luz: '#d6f5ff', cd: 11, dica: 'Congela os inimigos perto de ti.' },
  sol: { nome: 'Bolas de Fogo', elem: 'fogo', dragao: true, cor: '#ff8a1f', luz: '#fff3a8', cd: 8, dica: 'Bolas de fogo vão atrás dos inimigos.' },
  raio: { nome: 'Trovão', elem: 'raio', dragao: true, cor: '#f2e14a', luz: '#ffffff', cd: 12, dica: 'Cai um raio em cada inimigo.' },
  escudo: { nome: 'Invencível', elem: 'luz', cor: '#ffc022', luz: '#fff6c9', cd: 16, dica: 'Durante 3 segundos nada te magoa, e quem te tocar voa.' },
  vento: { nome: 'Furacão', cor: '#5fd6c0', luz: '#e6fffa', cd: 13, dica: 'Um furacão puxa os inimigos e roda-os.' },
  clone: { nome: 'Gémeos', cor: '#6f8cff', luz: '#dfe6ff', cd: 17, dica: 'Dois gémeos teus lutam ao teu lado.' },
  gigante: { nome: 'Gigante', cor: '#5fbf4a', luz: '#dcffc9', cd: 20, dica: 'Ficas enorme e bates com o dobro da força.' },
  tempo: { nome: 'Parar o Tempo', cor: '#b07cf0', luz: '#f0e2ff', cd: 18, dica: 'Todos param, menos tu.' },
  cura: { nome: 'Coração de Ouro', cor: '#ff5a7f', luz: '#ffd9e2', cd: 20, dica: 'Recuperas quase metade da tua vida.' },
  meteoro: { nome: 'Chuva de Estrelas', elem: 'luz', cor: '#ff7fd0', luz: '#fff0fa', cd: 13, dica: 'Caem estrelas em cima dos inimigos.' },
  sopro: { nome: 'Sopro de Dragão', elem: 'fogo', cor: '#e2503a', luz: '#ffd9a8', cd: 12, dica: 'Deitas fogo pela boca, como um dragão.' },
  soma: { nome: 'Soma e Segue', cor: '#12a396', luz: '#b6f5ea', cd: 15, dica: 'Cada golpe seguido bate mais do que o anterior: mais 1, mais 2, mais 3...' },
  dragao: { nome: 'Virar Dragão', dragao: true, cor: '#ff5a3c', luz: '#ffe0b0', cd: 44, dica: 'Transformas-te num dragão a sério, com três poderes de dragão!' },
};
/* Enquanto és dragão, os três botões passam a ser estes */
const PODERES_D = { sopro: { nome: 'Sopro', cd: 3.2 }, rugido: { nome: 'Rugido', cd: 6 }, mergulho: { nome: 'Mergulho', cd: 4.4 } }, ORDEM_D = ['sopro', 'rugido', 'mergulho'];
const CORES_D = { fogo: ['#e2503a', '#ffd9a8'], agua: ['#3f9fe6', '#dff6ff'], raio: ['#f0b61c', '#fff6c9'], terra: ['#6bab34', '#e9f7c0'], luz: ['#f0a6e0', '#ffffff'] };
const coresD = () => ['fogo'].concat(J.poderes.includes('terra') ? ['terra'] : [], J.poderes.includes('agua') ? ['agua'] : [], J.poderes.includes('raio') ? ['raio'] : [], J.fechadas > TORRE ? ['luz'] : []);
const duraDragao = () => 17 + 3 * Math.max(1, grauDe('dragao')) + (J.sangue === 'inteiro' ? 12 : 0) + forcaAzrakh();      // 20 segundos no nível 1, 32 no nível 5, e mais o que o Azrakh ajudar
const GRAU_MAX = 5;
const grauDe = p => (J.poderes.includes(p) ? J.grau[p] || 1 : 0);
const poderio = p => 1 + 0.18 * (Math.max(1, grauDe(p)) - 1);            // quanto cresce com o nível do poder
const esperaDe = p => PODERES[p].cd * (grauDe(p) >= GRAU_MAX ? 0.75 : grauDe(p) > 2 ? 0.88 : 1);
/* Três cartas à escolha: fazer crescer um poder que já se tem. Os poderes novos ganham-se a subir de nível (1d). */
const EXTRAS_C = ['x:moedas', 'x:pontos', 'x:pocao'];
function opcoesPoder() {
  const l = baralha(J.poderes.filter(p => grauDe(p) < tetoPoder(p))).slice(0, 3); for (const x of baralha(EXTRAS_C)) if (l.length < 3) l.push(x); return l;
}
function recebePoder(p) {
  if (J.poderes.includes(p)) { J.grau[p] = Math.min(GRAU_MAX, (J.grau[p] || 1) + 1); return 'sobe'; }
  J.poderes.push(p); J.grau[p] = 1; const k = J.equip.indexOf(null); if (k >= 0) { J.equip[k] = p; return 'equipado'; } return 'guardado';
}

/* As armas. cad = segundos entre tiros; mult = força de cada golpe (a espada dá 1). */
const ARMAS = {
  espada: { nome: 'Espada', tipo: 'corte', texto: 'Rápida e certeira. Também desfaz os tiros deles.', como: '' },
  pistola: { nome: 'Pistola de Faíscas', elem: 'raio', tipo: 'tiro', cad: 0.2, mult: 0.88, vel: 570, alc: 320, carga: 8, recarga: 0.95, anda: 0.82, bala: 'faisca', r: 6, texto: 'Oito tiros seguidos, de longe. Depois recarrega sozinha.', como: 'Resolve o enigma da Ferreira.' },
  machado: { nome: 'Machado Gigante', elem: 'terra', tipo: 'corte', golpes: [{ dur: 0.6, ini: 0.42, fim: 0.76, alc: 74, arco: TAU, mult: 3.3, n: 2 }], anda: 0.36, texto: 'Pesado e lento, mas acerta em todos e parte escudos.', como: 'Vence o Machadão.' },
  bumerangue: { nome: 'Bumerangue', tipo: 'volta', cad: 0.12, mult: 1.25, vel: 470, alc: 235, anda: 0.9, bala: 'bume', r: 14, texto: 'Vai e volta, e bate duas vezes em cada inimigo.', como: 'Vence a Rosa, na arena.' },
  arco: { nome: 'Arco de Gelo', elem: 'agua', tipo: 'tiro', cad: 0.58, mult: 1.7, vel: 640, alc: 430, fura: 99, frio: 1.1, anda: 0.62, bala: 'gelada', r: 8, texto: 'A flecha atravessa os inimigos e deixa-os lentos.', como: 'Vence a Flecha Fria.' },
  canhao: { nome: 'Canhão de Mão', elem: 'fogo', tipo: 'tiro', cad: 1.02, mult: 3.3, vel: 400, alc: 360, raio: 68, coice: 250, anda: 0.45, bala: 'bola', r: 11, texto: 'Um tiro enorme que explode. Demora a recarregar.', como: 'Vence o Pólvora.' },
};
const elemEspada = () => (J.espada && (J.espada.elem || (FENDAS.find(f => f.espada.nome === J.espada.nome) || { espada: {} }).espada.elem)) || null;
const elemArma = () => (J.arma === 'espada' ? elemEspada() : (ARMAS[J.arma] || {}).elem || null);
const ELEM_FENDA = ['terra', 'gelo', 'fogo', 'sombra', 'fogo', 'agua', 'raio', 'sombra'];                    // o elemento de cada fenda
const ARMA_DO_TENENTE = ['machado', 'arco', 'canhao', null, null, 'ancora', 'lanca'];

/* A vila: o que se pode construir com moedas */
const OBRAS = {
  casa: { nome: 'Casa do Luís', custo: [30, 90, 200], texto: n => `Vida máxima: ${100 + n * 25}` },
  forja: { nome: 'Forja', custo: [40, 110, 220], texto: n => (n ? `Os teus golpes batem mais ${n * 15}%` : 'A ferreira afia a tua espada') },
  botica: { nome: 'Botica da Inês', custo: [35, 95, 200], texto: n => `Levas ${2 + n} poções. Cada uma cura ${40 + n * 12}` },
  muralha: { nome: 'Fortaleza', custo: [50, 120, 240], texto: () => '' },      // o resto está em 1e
};
const LUTADORES = [
  { nome: 'Tomás, o padeiro', quem: 'padeiro', mais: -3, vida: 26, golpes: ['corte'], premio: 25 },
  { nome: 'Nuno, o caçador', quem: 'cacador', mais: -2, vida: 30, golpes: ['tiroR', 'corte'], premio: 35, perto: 150 },
  { nome: 'Rosa, a marinheira', quem: 'marinheira', mais: -1, vida: 38, golpes: ['investe', 'corte'], premio: 45 },
  { nome: 'Golias, o gigante', quem: 'gigante', mais: 1, vida: 52, golpes: ['corteG', 'gira'], premio: 60, r: 26 },
  { nome: 'Mestra Aurora', quem: 'mestra', mais: 3, vida: 50, golpes: ['some', 'corte2'], premio: 80 },
  { nome: 'O Mascarado', quem: 'mascarado', mais: 5, vida: 66, golpes: ['some', 'leque', 'corte2', 'gira'], premio: 120 },
];

let novoLuis = () => ({
  v: 5, nome: '', heroi: null, xp: { forca: 0, logica: 0, matematica: 0, ingles: 0, cultura: 0 }, aldeiaM: 0, jeito: {}, comeu: 0, torneio: 0, categoria: 0, capa: null, presente: 0, novos: [], espada: null, pocoes: 1, moedas: 0, dif: 1,
  armas: ['espada'], arma: 'espada', poderes: [], grau: {}, equip: [null, null, null], corD: 'fogo', escolhas: 0, andar: 0, enigmas: 0, pedras: {}, multi: {}, bonus: {}, porta: 0, ronda: 0, dragao: '', adivinhas: [],
  obras: { casa: 0, forja: 0, botica: 0, muralha: 0 }, brechas: {}, tenentes: {}, baus: {}, fechadas: 0, raides: 0, arena: 0,
  cela: null, sangue: null, elemental: null, nomesD: [], dobros: 0, feitos: {}, vitorias: 0, derrotas: 0, contas: 0, tempo: 0, fim: false, dicas: {}, saber: {}, estrelasE: 0,
});
let J = novoLuis();                           // o Luís: tudo o que se guarda entre visitas
let M = null;                                 // o mundo onde ele está agora
const eventos = [];                           // o que aconteceu, para o desenho e o som reagirem
const diz = (t, o) => eventos.push(Object.assign({}, o, { t }));      // t vem no fim: alguns objetos também têm um t, que é o relógio deles

const forca = () => meuNivel();                                      // o nível dele: a soma do que já subiu em tudo (1d)
const vidaMax = () => 100 + J.obras.casa * 25;
const maxPocoes = () => 2 + J.obras.botica;
const curaPocao = () => 40 + J.obras.botica * 12;
const forcaVila = () => forcaAldeia();                               // conta tudo: obras, gente e soldados (1b)
/* Quanto pesa cada nível de diferença: o mais forte bate mais e aguenta mais, mas nunca é impossível */
const pesoVida = (n, chefe) => { const q = Math.pow(1.045, n - forca()); return chefe ? lim(q, 0.64, 1.7) : lim(q * 0.8, 0.66, 1.5); };
const pesoDano = (n, chefe) => { const q = Math.pow(1.03, n - forca()); return chefe ? lim(q, 0.8, 1.5) : lim(q * 0.92, 0.84, 1.45); };

/* ---------- Contas de cabeça, um bocadinho mais difíceis em cada fenda ---------- */
function conta(grau) {
  grau = lim(Math.round(grau), 0, 8);
  let txt, certa; const a = inteiro, tipo = Math.random();
  if (grau === 0) { const x = a(2, 10), y = a(2, 9); if (tipo < 0.6) { txt = `${x} + ${y}`; certa = x + y; } else { txt = `${x + y} − ${y}`; certa = x; } }
  else if (grau === 1) { const x = a(8, 32), y = a(5, 18); if (tipo < 0.5) { txt = `${x} + ${y}`; certa = x + y; } else if (tipo < 0.8) { txt = `${x + y} − ${y}`; certa = x; } else { const p = a(2, 5), q = a(2, 5); txt = `${p} × ${q}`; certa = p * q; } }
  else if (grau === 2) { if (tipo < 0.55) { const p = a(2, 6), q = a(3, 9); txt = `${p} × ${q}`; certa = p * q; } else { const x = a(21, 58), y = a(12, 38); if (tipo < 0.8) { txt = `${x} + ${y}`; certa = x + y; } else { txt = `${x + y} − ${y}`; certa = x; } } }
  else if (grau === 3) { const p = a(3, 9), q = a(4, 9); if (tipo < 0.55) { txt = `${p} × ${q}`; certa = p * q; } else if (tipo < 0.85) { txt = `${p * q} ÷ ${p}`; certa = q; } else { const x = a(35, 80), y = a(25, 60); txt = `${x} + ${y}`; certa = x + y; } }
  else if (grau === 4) { const p = a(3, 9), q = a(3, 9), r = a(2, 12); if (tipo < 0.4) { txt = `${p} × ${q} + ${r}`; certa = p * q + r; } else if (tipo < 0.7) { txt = `${p} × ? = ${p * q}`; certa = q; } else { txt = `${p * q} ÷ ${p} + ${r}`; certa = q + r; } }
  else if (grau === 5) { if (tipo < 0.4) { const p = a(11, 19), q = a(3, 7); txt = `${p} × ${q}`; certa = p * q; } else if (tipo < 0.7) { const x = a(120, 480), y = a(35, 190); txt = `${x} + ${y}`; certa = x + y; } else { const n = 2 * a(12, 48); txt = `metade de ${n}`; certa = n / 2; } }
  else if (grau === 6) { if (tipo < 0.4) { const p = a(2, 6), q = a(3, 9), r = a(2, 6); txt = `(${q} + ${r}) × ${p}`; certa = (q + r) * p; } else if (tipo < 0.7) { const p = a(12, 25), q = a(4, 9); txt = `${p * q} ÷ ${q}`; certa = p; } else { const q = escolhe([3, 4, 5]), n = a(4, 15); txt = `1/${q} de ${q * n}`; certa = n; } }
  else if (grau === 7) { if (tipo < 0.4) { const p = a(4, 12); txt = `${p}² `.trim(); certa = p * p; } else if (tipo < 0.7) { const [q, d] = escolhe([[50, 2], [25, 4], [10, 10], [20, 5]]), n = d * a(3, 14); txt = `${q}% de ${n}`; certa = n / d; } else { const p = a(12, 24), q = a(11, 15); txt = `${p} × ${q}`; certa = p * q; } }
  else { if (tipo < 0.4) { const p = a(6, 12), q = a(3, 9), r = a(4, 20); txt = `${p}² − ${q} × ${r}`; certa = p * p - q * r; if (certa < 1) return conta(8); } else if (tipo < 0.7) { const [k, q] = escolhe([[3, 4], [2, 5], [3, 5], [4, 5], [3, 8], [5, 8]]), n = a(2, 10); txt = `${k}/${q} de ${q * n}`; certa = k * n; } else { const x = a(3, 14), p = a(2, 7), r = a(3, 25); txt = `${p} × ? + ${r} = ${p * x + r}`; certa = x; } }
  const erradas = new Set(), desvios = baralha([1, -1, 2, -2, 10, -10, 3, -3, 5, 4]);
  for (const dv of desvios) { const v = certa + dv; if (v > 0 && v !== certa) erradas.add(v); if (erradas.size === 3) break; }
  return { txt, certa, opcoes: baralha([certa, ...erradas]) };
}
/* A dificuldade das contas: depende da fenda, do nível de Matemática dele e de como lhe têm corrido as últimas, sempre um grau acima ou abaixo */
const grauConta = () => { if (DOIS) return DOIS.grauQ; const b = [1, 2, 3, 4, 5, 5, 6, 7][lim(M && M.dz !== undefined ? M.dz : M && M.i >= 0 ? M.i : Math.min(4, J.fechadas), 0, 7)]; return lim(Math.floor(nivelH('matematica') * 0.85 + 0.4) + jeito('matematica'), Math.max(0, b - 1), b + 1); };
