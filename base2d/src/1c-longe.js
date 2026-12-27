/* =====================================================================
   1c. A SEGUNDA PARTE DA HISTÓRIA: dados  (aqui não se desenha nada)
   Depois de ser rei: a cela dos nove dragões, a Fenda do Mar, a Fenda da
   Tempestade, o cerco à vila e a Besta das Fendas.
   ===================================================================== */
Object.assign(ELEM_DE, { caranguejo: 'agua', alforreca: 'agua', tubarao: 'agua', barbatana: 'agua', kraken: 'agua', centelha: 'raio', aguia: 'raio', armadura: 'raio', trovoada: 'raio', tita: 'raio', baraoS: 'sombra' });
Object.assign(CORPOS, {
  caranguejo: { r: 19, vida: 6, vel: 82, perto: 58, peso: 1, golpes: ['pinca'] },
  alforreca: { r: 20, vida: 9, vel: 56, perto: 130, peso: 0.7, golpes: ['bolhas', 'descarga'], voa: true },
  tubarao: { r: 25, vida: 17, vel: 84, perto: 110, peso: 2.2, golpes: ['investe', 'corte2'] },
  centelha: { r: 18, vida: 6, vel: 104, perto: 62, peso: 0.6, golpes: ['pulo'] },
  aguia: { r: 22, vida: 10, vel: 112, perto: 150, peso: 0.9, golpes: ['rasante', 'tiro3'], voa: true },
  armadura: { r: 26, vida: 18, vel: 66, perto: 70, peso: 2.6, golpes: ['corte2', 'feixe'], bloqueia: true },
  barbatana: { r: 31, vida: 60, vel: 80, perto: 80, peso: 9, golpes: [], gente: true },
  trovoada: { r: 21, vida: 60, vel: 116, perto: 170, peso: 5, golpes: [], gente: true },
  kraken: { r: 52, vida: 90, vel: 30, perto: 140, peso: 99, golpes: [] },
  tita: { r: 52, vida: 90, vel: 56, perto: 150, peso: 99, golpes: [] },
  besta: { r: 60, vida: 110, vel: 60, perto: 150, peso: 99, golpes: [] },
  baraoS: { r: 26, vida: 120, vel: 106, perto: 88, peso: 9, golpes: [], gente: true },
  dragaoP: { r: 30, vida: 34, vel: 82, perto: 128, peso: 7, golpes: ['leque', 'rasante'] },
});
Object.assign(GOLPES, {
  pinca: { modo: 'corte', alc: 74, prep: 0.42, dur: 0.14, rec: 0.6, dano: 15, raio: 64, arco: 1.7 },
  bolhas: { modo: 'tiro', alc: 300, min: 40, prep: 0.55, dur: 0.05, rec: 0.7, dano: 11, vel: 150, n: 3, abre: 0.5, bala: 'bolha' },
  descarga: { modo: 'nuvem', alc: 92, prep: 0.72, dur: 0.2, rec: 0.9, dano: 16, raio: 82 },
  tentaculos: { modo: 'marca', alc: 430, prep: 0.6, dur: 1.7, rec: 0.9, dano: 17, raio: 44, atraso: 0.72, n: 6, tipo: 'tentaculo', segue: 0.28 },
  raios: { modo: 'marca', alc: 440, prep: 0.65, dur: 0.05, rec: 0.9, dano: 18, raio: 42, atraso: 0.88, n: 8, tipo: 'raio' },
  rachas: { modo: 'marca', alc: 460, prep: 0.6, dur: 1.6, rec: 0.8, dano: 19, raio: 46, atraso: 0.76, n: 6, tipo: 'racha', segue: 0.26 },
});
/* A Besta muda de golpes quando muda de elemento */
const GOLPES_BESTA = [['raizes', 'onda', 'salta', 'leque'], ['chuva', 'onda', 'roda', 'investe'], ['sopro', 'bombas', 'salta', 'leque'], ['raios', 'feixe', 'investe', 'roda'], ['rachas', 'sopro', 'onda', 'roda', 'feixe', 'invoca']];

/* Dois poderes novos: os nove dragões e o Infinito */
Object.assign(PODERES, {
  nove: { nome: 'Chamar os Dragões', dragao: true, cor: '#ffb020', luz: '#fff3a8', cd: 26, dica: 'Os dragões amigos passam a voar e queimam os inimigos.' },
  infinito: { nome: 'Infinito', dragao: true, cor: '#ff5fa2', luz: '#ffe0ec', cd: 34, dica: 'Durante uns segundos, os teus outros poderes não precisam de descansar. Só virar dragão é que não conta.' },
});
/* Armas dos dois novos tenentes */
Object.assign(ARMAS, {
  ancora: { nome: 'Âncora do Capitão', elem: 'agua', tipo: 'corte', golpes: [{ dur: 0.62, ini: 0.42, fim: 0.77, alc: 84, arco: TAU, mult: 3.7, n: 2 }], anda: 0.36, texto: 'Pesadíssima! Varre tudo o que está à tua volta.', como: 'Vence o Capitão Barbatana.' },
  lanca: { nome: 'Lança do Relâmpago', elem: 'raio', tipo: 'tiro', cad: 0.5, mult: 2.15, vel: 720, alc: 440, fura: 99, anda: 0.62, bala: 'lancaR', r: 9, texto: 'Voa em linha reta e atravessa todos os inimigos.', como: 'Vence a Capitã Trovoada.' },
});

/* A casa do rei cresce mais dois níveis: passa a palácio */
OBRAS.casa.custo = [30, 90, 200, 320, 480]; OBRAS.casa.texto = n => `${n > 3 ? 'O palácio {do rei|da rainha}! ' : ''}Vida máxima: ${100 + n * 25}`;
Object.defineProperty(OBRAS.casa, 'nome', { get: () => (J.obras.casa > 3 ? '{Palácio do Rei|Palácio da Rainha}' : 'Casa {do|da} {N}') });
const maxObra = k => (k === 'casa' && !J.rei ? 3 : OBRAS[k].custo.length);

/* ---------- Os nove dragões da cela ---------- */
const NOVE = [
  { nome: 'Sol', el: 'fogo', cor: '#ffb020', luz: '#fff3a8' }, { nome: 'Raio', el: 'raio', cor: '#ecd02a', luz: '#ffffff' }, { nome: 'Espírito', el: 'luz', cor: '#b9a2f5', luz: '#ffffff' },
  { nome: 'Terra', el: 'terra', cor: '#b9803f', luz: '#ffe0ad' }, { nome: 'Água', el: 'agua', cor: '#38a5ea', luz: '#d6f5ff' }, { nome: 'Infinito', el: 'luz', cor: '#ff5fa2', luz: '#ffe0ec' },
  { el: 'gelo', cor: '#9adcf5', luz: '#ffffff', diz: 'Sopro frio como a neve.', ideias: ['Neve', 'Floco', 'Glaciar'] }, { el: 'sombra', cor: '#7a4fb8', luz: '#e6d4ff', diz: 'Vejo tudo no escuro.', ideias: ['Noite', 'Corvinho', 'Sombra'] }, { el: 'fogo', cor: '#e2503a', luz: '#ffd9a8', diz: 'Sou o mais pequeno. Mas rujo muito!', ideias: ['Lume', 'Pimenta', 'Brasinha'] },
];
const nomeN = k => NOVE[k].nome || J.nomesD[k - 6] || '???';
const LEVAS_NOVE = [[3, 4, 6], [1, 2, 7], [5, 8, 0]];                  // o Sol é o mais forte: vem no fim

/* ---------- O elemental que vai com ele ---------- */
const ELEMENTAIS = {
  raio: { nome: 'Trisco', de: 'Raio', el: 'raio', cor: '#f0c81c', luz: '#fff9d0', cad: 1.35, dica: 'Lança raios aos inimigos, sem parar.' },
  terra: { nome: 'Pedrinha', de: 'Terra', el: 'terra', cor: '#8a9a5a', luz: '#e6f7b8', cad: 2.1, dica: 'Atira pedras que deixam tontos e, de vez em quando, protege-te de um golpe.' },
  infinito: { nome: 'Oito', de: 'Infinito', el: 'luz', cor: '#ff5fa2', luz: '#ffe0ec', cad: 1.6, dica: 'Muda sempre para o elemento certo. E os teus poderes voltam mais depressa.' },
};

/* ---------- Missões da segunda parte ---------- */
Object.assign(MISSOES, {
  exercito: { de: 'guarda', nome: 'O exército {do rei|da rainha}', alvo: ['tropa', '', 8], quando: () => J.rei && J.trab.guarda, moedas: 80 },
  banquete: { de: 'avo', nome: 'Um banquete para nove', alvo: ['entrega', 'peixe', 8], quando: () => J.cela && J.trab.avo && J.trab.marinheira, moedas: 70 },
  aulaD: { de: 'nzinga', nome: 'A escola dos dragões', alvo: ['jogo', 'escola', 5], quando: () => J.cela && J.trab.nzinga, moedas: 80 },
  conchas: { de: 'marinheira', nome: 'As conchas que cantam', alvo: ['acha', 'concha', 4], quando: () => J.cela && J.trab.marinheira, moedas: 80 },
  trovoes: { de: 'ferreira', nome: 'Pedras de trovão', alvo: ['acha', 'pedraT', 4], quando: () => J.fechadas >= TEMPESTADE && J.trab.ferreira, moedas: 90 },
});

/* ---------- Perguntas para os cristais: palavras em inglês, sequências e múltiplos ---------- */
/* Do mais fácil para o mais difícil: a lista acompanha o nível de Inglês dele */
const PALAVRAS_EN = [
  [['azul', 'blue'], ['verde', 'green'], ['vermelho', 'red'], ['amarelo', 'yellow'], ['preto', 'black'], ['branco', 'white'], ['gato', 'cat'], ['cão', 'dog'], ['peixe', 'fish'], ['pássaro', 'bird'], ['sol', 'sun'], ['lua', 'moon'], ['um', 'one'], ['dois', 'two'], ['três', 'three'], ['dez', 'ten']],
  [['água', 'water'], ['fogo', 'fire'], ['casa', 'house'], ['livro', 'book'], ['pão', 'bread'], ['leite', 'milk'], ['estrela', 'star'], ['rei', 'king'], ['maçã', 'apple'], ['árvore', 'tree'], ['mãe', 'mother'], ['pai', 'father'], ['porta', 'door'], ['barco', 'boat'], ['ovo', 'egg'], ['milho', 'corn']],
  [['chuva', 'rain'], ['mar', 'sea'], ['neve', 'snow'], ['vento', 'wind'], ['amigo', 'friend'], ['espada', 'sword'], ['dragão', 'dragon'], ['céu', 'sky'], ['pedra', 'stone'], ['escola', 'school'], ['noite', 'night'], ['mão', 'hand'], ['cabeça', 'head'], ['rainha', 'queen'], ['galinha', 'chicken'], ['cavalo', 'horse']],
  [['correr', 'run'], ['saltar', 'jump'], ['comer', 'eat'], ['beber', 'drink'], ['dormir', 'sleep'], ['grande', 'big'], ['pequeno', 'small'], ['rápido', 'fast'], ['lento', 'slow'], ['forte', 'strong'], ['novo', 'new'], ['velho', 'old'], ['feliz', 'happy'], ['triste', 'sad'], ['quente', 'hot'], ['frio', 'cold']],
  [['ponte', 'bridge'], ['aldeia', 'village'], ['escudo', 'shield'], ['castelo', 'castle'], ['cavaleiro', 'knight'], ['floresta', 'forest'], ['rio', 'river'], ['sempre', 'always'], ['nunca', 'never'], ['ontem', 'yesterday'], ['amanhã', 'tomorrow'], ['cozinha', 'kitchen'], ['corajoso', 'brave'], ['montanha', 'mountain'], ['relâmpago', 'lightning'], ['ensinar', 'teach']],
];
const CONTRARIOS_EN = [['big', 'small'], ['fast', 'slow'], ['hot', 'cold'], ['happy', 'sad'], ['new', 'old'], ['day', 'night'], ['open', 'closed'], ['up', 'down'], ['yes', 'no'], ['good', 'bad']];
function perguntaPalavra(usadas, grau) {
  const g = lim(Math.round(grau || 0), 0, 4), ja = usadas || [], tira = l => l.filter(q => !ja.includes(q[1]));
  if (g > 2 && Math.random() < 0.3) { const par = escolhe(tira(CONTRARIOS_EN)); if (par) { const v = Math.random() < 0.5 ? 0 : 1, er = baralha(CONTRARIOS_EN.filter(q => q !== par).flat()).slice(0, 3); ja.push(par[1]); return { txt: `O contrário de «${par[v]}»`, certa: par[1 - v], opcoes: baralha([par[1 - v], ...er]), cru: true }; } }
  const lista = PALAVRAS_EN[g > 0 && Math.random() < 0.25 ? g - 1 : g], [pt, en] = escolhe(tira(lista)) || escolhe(lista), volta = Math.random() < 0.35, k = volta ? 0 : 1, er = baralha(lista.filter(q => q[1] !== en)).slice(0, 3).map(q => q[k]);
  if (usadas) usadas.push(en); return { txt: volta ? `«${en}» em português` : `«${pt}» em inglês`, certa: volta ? pt : en, opcoes: baralha([volta ? pt : en, ...er]), cru: true };
}
/* Perguntas curtas de cultura geral, para caberem nos cristais: [pergunta, certa, erradas] */
const MUNDO_C = [
  [['Capital de Angola', 'Luanda', ['Huambo', 'Lisboa', 'Lobito']], ['Capital de Portugal', 'Lisboa', ['Porto', 'Luanda', 'Madrid']], ['Continente de Angola', 'África', ['Ásia', 'Europa', 'América']], ['Dias de uma semana', '7', ['5', '6', '10']], ['Meses de um ano', '12', ['10', '11', '7']], ['Quem faz o mel', 'Abelha', ['Mosca', 'Formiga', 'Aranha']], ['O maior animal', 'Baleia', ['Elefante', 'Girafa', 'Leão']], ['Moeda de Angola', 'Kwanza', ['Euro', 'Dólar', 'Real']]],
  [['Capital de Moçambique', 'Maputo', ['Beira', 'Praia', 'Luanda']], ['Capital do Brasil', 'Brasília', ['São Paulo', 'Salvador', 'Lisboa']], ['Capital de França', 'Paris', ['Roma', 'Madrid', 'Londres']], ['Capital de Espanha', 'Madrid', ['Lisboa', 'Paris', 'Roma']], ['Continente do Brasil', 'América', ['África', 'Europa', 'Ásia']], ['Patas de uma aranha', '8', ['6', '4', '10']], ['O planeta vermelho', 'Marte', ['Vénus', 'Júpiter', 'Saturno']], ['O animal mais rápido', 'Chita', ['Leão', 'Zebra', 'Cavalo']]],
  [['Capital de Cabo Verde', 'Praia', ['Mindelo', 'Bissau', 'Maputo']], ['Capital de Inglaterra', 'Londres', ['Paris', 'Dublin', 'Roma']], ['Capital de Itália', 'Roma', ['Milão', 'Atenas', 'Paris']], ['O maior oceano', 'Pacífico', ['Atlântico', 'Índico', 'Ártico']], ['O maior planeta', 'Júpiter', ['Terra', 'Marte', 'Saturno']], ['Lados de um hexágono', '6', ['5', '7', '8']], ['Quedas de Kalandula: província', 'Malanje', ['Huíla', 'Zaire', 'Namibe']], ['Rainha do Ndongo', 'Njinga', ['Cleópatra', 'Isabel', 'Vitória']]],
  [['Capital do Egito', 'Cairo', ['Nairobi', 'Rabat', 'Argel']], ['Capital do Japão', 'Tóquio', ['Pequim', 'Seul', 'Osaka']], ['Capital do Quénia', 'Nairobi', ['Cairo', 'Lagos', 'Acra']], ['Capital da Namíbia', 'Windhoek', ['Lusaca', 'Harare', 'Pretória']], ['O maior deserto quente', 'Sara', ['Namibe', 'Gobi', 'Kalahari']], ['O monte mais alto de Angola', 'Môco', ['Evereste', 'Tundavala', 'Leba']], ['A montanha mais alta', 'Evereste', ['Kilimanjaro', 'Môco', 'Fuji']], ['Independência de Angola', '1975', ['1961', '1992', '2002']], ['O rio do Egito', 'Nilo', ['Congo', 'Kwanza', 'Tejo']]],
  [['Capital da Zâmbia', 'Lusaca', ['Harare', 'Windhoek', 'Nairobi']], ['Capital da Austrália', 'Camberra', ['Sydney', 'Perth', 'Melbourne']], ['Capital do Canadá', 'Otava', ['Toronto', 'Montreal', 'Vancouver']], ['Pintou a Mona Lisa', 'Da Vinci', ['Picasso', 'Van Gogh', 'Miró']], ['O maior país do mundo', 'Rússia', ['China', 'Canadá', 'Brasil']], ['O país com mais pessoas', 'Índia', ['China', 'Brasil', 'Rússia']], ['O metal que é líquido', 'Mercúrio', ['Ferro', 'Prata', 'Cobre']], ['O maior órgão do corpo', 'Pele', ['Coração', 'Fígado', 'Cérebro']]],
];
function perguntaMundo(usadas, grau) {
  const g = lim(Math.round(grau || 0), 0, 4), ja = usadas || [], lista = MUNDO_C[g > 0 && Math.random() < 0.3 ? g - 1 : g], q = escolhe(lista.filter(x => !ja.includes(x[0]))) || escolhe(lista); ja.push(q[0]);
  return { txt: q[0] + '?', certa: q[1], opcoes: baralha([q[1], ...q[2]]), cru: true };
}
function perguntaPadrao(g) {
  const a = inteiro, tipo = escolhe(['soma', 'soma', 'desce', 'dobro', 'cresce', 'salta']); let l;
  if (tipo === 'soma') { const x = a(2, 20), p = a(3, 6 + g); l = [0, 1, 2, 3, 4].map(k => x + p * k); }
  else if (tipo === 'desce') { const p = a(3, 5 + g), x = p * 5 + a(1, 20); l = [0, 1, 2, 3, 4].map(k => x - p * k); }
  else if (tipo === 'dobro') { const x = a(1, 6); l = [0, 1, 2, 3, 4].map(k => x * 2 ** k); }
  else if (tipo === 'cresce') { const x = a(1, 9), p = a(1, 3); l = [x]; for (let k = 0; k < 4; k++) l.push(l[k] + p + k); }
  else { const x = a(2, 15), p = a(4, 9), q = a(1, 3); l = [x]; for (let k = 0; k < 4; k++) l.push(l[k] + (k % 2 ? -q : p)); }
  const certa = l[4], d1 = Math.abs(l[4] - l[3]) || 2, er = new Set(); for (const v of baralha([certa + 1, certa - 1, certa + d1, certa + 2, certa - 2, certa + 10])) { if (v > 0 && v !== certa && v !== l[3]) er.add(v); if (er.size === 3) break; }
  return { txt: `${l.slice(0, 4).join(', ')}, ?`, certa, opcoes: baralha([certa, ...er]), cru: true };
}
/* Oito bolhas com números: rebentam-se só os múltiplos */
function perguntaMultiplos(g) {
  const m = escolhe(g > 5 ? [4, 6, 7, 8, 9] : [3, 4, 5, 6]), certos = new Set(), er = new Set(), n = inteiro(3, 4);
  while (certos.size < n) certos.add(m * inteiro(2, 10)); while (er.size < 7 - n) { const v = inteiro(m + 1, m * 10); if (v % m) er.add(v); }
  return { m, txt: `Múltiplos de ${m}`, bolhas: baralha([...certos].map(v => [v, true]).concat([...er].map(v => [v, false]))), faltam: n };
}
