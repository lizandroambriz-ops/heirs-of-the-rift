/* =====================================================================
   1g. AS PERGUNTAS DOS CAPÍTULOS 1 A 4  (aqui não se desenha nada)
   Cada função recebe o grau (0 = fácil), a ronda e a lista do que já saiu.
   Devolve { diz, topo, ops, certa, porque, voz, cls }:
     diz = a pergunta; topo e ops = texto ou um desenho que 7g sabe pintar;
     certa = o lugar da resposta certa; porque = a ajuda para quem se enganou;
     voz = o que se ouve em inglês; cls = como se arrumam as respostas.
   Para juntar perguntas, basta juntar linhas às listas.
   ===================================================================== */
/* O grau das aulas dos primeiros capítulos: 0 = fácil, 2 = difícil */
const grauAula = h => lim(grauH(h) + jeito(h), 0, 2);
/* A resposta certa e mais n erradas, tudo baralhado */
const comOps = (certa, erradas, n) => { const ops = baralha([certa, ...baralha(erradas.filter(x => x !== certa)).slice(0, n)]); return { ops, certa: ops.indexOf(certa) }; };
const perto = (v, min, max) => [1, -1, 2, -2, 3, -3, 4, 10, -10].map(q => v + q).filter(x => x >= min && x <= max);
const comNumeros = (v, min, max, n) => { const q = comOps(v, perto(v, min, max).slice(0, n + 2), n); return { ops: q.ops.map(String), certa: q.certa, cls: 'numeros' }; };
const cabem = ops => (Math.max(...ops.map(o => (typeof o === 'string' ? o.length : 0))) > 14 ? 'palavras uma' : 'palavras');
/* Tira uma linha da lista que sirva para este grau e que ainda não tenha saído */
function tiraQ(lista, gr, usadas) {
  const serve = l => l.filter(q => !usadas.includes(q[1])), g2 = lim(gr, 0, Math.max(...lista.map(q => q[0]))), q = escolhe(serve(lista.filter(x => x[0] === g2))) || escolhe(serve(lista.filter(x => x[0] <= g2 + 1))) || escolhe(lista); usadas.push(q[1]); return q;
}
const daLista = (lista, gr, usadas) => { const [g2, p, certa, er, porque, foto2] = tiraQ(lista, gr, usadas), o = comOps(certa, er, gr < 1 && g2 < 1 ? 2 : 3); return { diz: p, topo: foto2 ? { foto: foto2 } : null, ...o, porque, cls: cabem(o.ops) }; };

/* ---------- Capítulo 1: as três visitas ---------- */
const CESTO = { milho: 'Quantas espigas de milho', tomate: 'Quantos tomates', banana: 'Quantas bananas', ovo: 'Quantos ovos', cenoura: 'Quantas cenouras', maca: 'Quantas maçãs' };
function perguntaAvo(gr, k) {
  const q = escolhe(Object.keys(CESTO)), g2 = lim(gr, 0, 2), n = gr < 1 ? 2 : 3;
  if (k < 1) { const v = inteiro(...[[3, 5], [5, 8], [7, 10]][g2]); return { diz: `${CESTO[q]} são?`, topo: { fotos: [[q, v]] }, ...comNumeros(v, 1, 12, n), porque: `São ${v}. Conta com o dedo, uma de cada vez.` }; }
  const [a, b] = [[inteiro(2, 4), inteiro(1, 3)], [inteiro(3, 6), inteiro(2, 4)], [inteiro(4, 7), inteiro(2, 3)]][g2], M9 = Math.max(a, b), m9 = Math.min(a, b);
  return { diz: `${CESTO[q]} são ao todo?`, topo: { fotos: [[q, a], [q, b]] }, ...comNumeros(a + b, 1, 14, n), porque: `${a} + ${b} = ${a + b}. Começa no ${M9} e conta mais ${m9}.` };
}
const CUMPRIMENTOS = [['Hello!', 'Olá!'], ['Goodbye!', 'Adeus!'], ['Thank you!', 'Obrigado!'], ['Good morning!', 'Bom dia!'], ['Good night!', 'Boa noite!'], ['Please!', 'Por favor!']];
const CORES_BIA = [['red', 'vermelho', '#ee4b45'], ['blue', 'azul', '#2f7fe0'], ['yellow', 'amarelo', '#ffd21c'], ['green', 'verde', '#4fae3f'], ['orange', 'cor de laranja', '#ff8a1f'], ['pink', 'cor-de-rosa', '#ff8ac0'], ['black', 'preto', '#1c1320'], ['white', 'branco', '#ffffff']];
function perguntaBia(gr, k, usadas) {
  const n = gr < 1 ? 2 : 3;
  if (k === 0 || k === 3) { const l = CUMPRIMENTOS.slice(0, k ? 6 : 3), q = k ? escolhe(novasQ(l, usadas)) : l[0], o = comOps(q[1], l.map(x => x[1]), n); usadas.push(q[0]); return { diz: 'O que quer dizer?', topo: { fala: q[0] }, voz: q[0], ...o, porque: `${q[0]} quer dizer ${q[1].toLowerCase().replace('!', '')}.`, cls: 'palavras' }; }
  const cores9 = CORES_BIA.slice(0, gr < 1 ? 4 : 8), c = escolhe(novasQ(cores9, usadas)), l = baralha([c, ...algumasQ(cores9.filter(x => x !== c), n)]), i = l.indexOf(c); usadas.push(c[0]);
  if (k === 1) return { diz: 'Que cor é esta, em inglês?', topo: { cor: c[2] }, ops: l.map(x => x[0]), certa: i, voz: c[0], calada: 1, porque: `${c[1][0].toUpperCase() + c[1].slice(1)} diz-se ${c[0]}.`, cls: 'palavras' };
  return { diz: 'Toca na cor certa.', topo: { fala: c[0] }, voz: c[0], ops: l.map(x => ({ cor: x[2] })), certa: i, porque: `${c[0]} quer dizer ${c[1]}.`, cls: 'figuras duas' };
}
const algumasQ = (l, n) => baralha(l).slice(0, n);
/* As linhas que ainda não saíram. Quando já saíram todas, voltam todas */
const novasQ = (l, usadas) => { const q = l.filter(x => !usadas.includes(x[0])); return q.length ? q : l; };
/* Quem faz o quê na aldeia: [grau, pergunta, quem ou resposta certa, erradas, porquê] */
const OFICIOS = [
  [0, 'Quem faz o pão?', 'padeiro', ['ferreira', 'guarda', 'avo'], 'O padeiro amassa e coze o pão.'], [0, 'Quem faz as espadas?', 'ferreira', ['padeiro', 'avo', 'mestra'], 'A ferreira trabalha o ferro na forja.'],
  [0, 'Quem guarda o portão?', 'guarda', ['padeiro', 'avo', 'ferreira'], 'O guarda protege a aldeia.'], [0, 'Quem planta o milho?', 'avo', ['guarda', 'ferreira', 'padeiro'], 'A Avó Kiesse cuida da horta.'], [0, 'Quem ensina os enigmas?', 'mestra', ['guarda', 'padeiro', 'ferreira'], 'A Mestra Aurora ensina na torre.'],
];
const OFICIOS_2 = [
  [1, 'De que precisa o padeiro para fazer pão?', 'De farinha', ['De ferro', 'De areia', 'De lã'], 'O pão faz-se com farinha, água e muito calor.'], [1, 'O que usa a ferreira para bater no ferro?', 'Um martelo', ['Uma colher', 'Um lápis', 'Uma vassoura'], 'O martelo dá forma ao ferro quente.'],
  [1, 'O que faz quem trabalha na horta?', 'Semeia e colhe', ['Coze pão', 'Faz espadas', 'Pesca no mar'], 'Na horta semeia-se, rega-se e colhe-se.'], [1, 'Quem apanha o peixe?', 'O pescador', ['O carpinteiro', 'O pastor', 'O padeiro'], 'O pescador vai ao rio ou ao mar.'],
  [1, 'Quem leva as cabras a comer erva?', 'O pastor', ['O ferreiro', 'O pescador', 'O guarda'], 'O pastor cuida do rebanho.'], [2, 'Quem faz mesas e cadeiras de madeira?', 'O carpinteiro', ['O pastor', 'O pescador', 'O padeiro'], 'O carpinteiro trabalha a madeira.'], [2, 'Quem faz casas de pedra?', 'O pedreiro', ['O carteiro', 'O pastor', 'O músico'], 'O pedreiro junta as pedras com argamassa.'],
];
function perguntaPadeiro(gr, k, usadas) {
  if (gr > 0) return daLista(OFICIOS_2, gr, usadas); const [, p, certa, er, porque] = tiraQ(OFICIOS, 0, usadas), o = comOps(certa, er, 3); return { diz: p, topo: null, ops: o.ops.map(q => ({ quem: q })), certa: o.certa, porque, cls: 'figuras duas' };
}

/* ---------- Capítulo 2: as salas da Academia ---------- */
/* Somar e subtrair até 20. Nos graus fáceis veem-se as bolinhas, em grupos de dez */
function perguntaAte20(gr, k, usadas) {
  const g2 = lim(gr, 0, 3), n = gr < 1 ? 2 : 3; let a, b, tipo, v, t = 0; const ja = () => usadas.includes(`${a}${tipo}${b}`);
  do {
    tipo = g2 > 2 && k % 2 ? '?' : k % 2 ? '−' : '+'; if (tipo === '−') { [a, b] = [[inteiro(7, 11), inteiro(2, 4)], [inteiro(11, 15), inteiro(3, 6)], [inteiro(13, 18), inteiro(5, 9)], [inteiro(14, 20), inteiro(6, 9)]][g2]; v = a - b; }
    else { [a, b] = [[inteiro(5, 8), inteiro(2, 4)], [inteiro(7, 9), inteiro(3, 6)], [inteiro(7, 9), inteiro(6, 9)], [inteiro(8, 12), inteiro(6, 8)]][g2]; v = tipo === '?' ? b : a + b; }
  } while (ja() && t++ < 20); usadas.push(`${a}${tipo}${b}`);
  const f = 10 - a, porque = tipo === '−' ? (a > 10 && b > a - 10 ? `${a} − ${a - 10} = 10. Depois, 10 − ${b - (a - 10)} = ${v}.` : `Tira ${b} a ${a}: ficam ${v}.`) : tipo === '?' ? `${a} + ${b} = ${a + b}. Conta do ${a} até ao ${a + b}.` : a < 10 && b > f ? `${a} + ${f} = 10. Depois, 10 + ${b - f} = ${v}.` : `Começa no ${a} e conta mais ${b}: são ${v}.`;
  return { diz: tipo === '?' ? 'Que número falta?' : 'Quanto é?', topo: tipo === '?' ? { conta: `${a} + ? = ${a + b}` } : { conta: `${a} ${tipo} ${b}`, dez: g2 < 2 ? [a, b, tipo] : null }, ...comNumeros(v, 0, 20, n), porque };
}
/* A conversa com a Mira: cinco perguntas, sempre por esta ordem */
const IDADES_EN = ['', '', '', '', '', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
function perguntaMira(gr, k) {
  const n = gr < 1 ? 2 : 3, f = (fala, diz2, certa, er, porque, extra) => { const o = comOps(certa, er, n); return { diz: diz2, topo: { mira: fala, ...extra }, voz: fala, ...o, porque, cls: cabem(o.ops) }; };
  if (k === 0) return f('Hello! My name is Mira.', 'O que disse a Mira?', 'Olá! Chamo-me Mira.', ['Adeus! Vou dormir.', 'Tenho muita fome!', 'Onde está o barco?'], 'My name is Mira: o meu nome é Mira.');
  if (k === 1) return f('What is your name?', 'Ela perguntou o teu nome. O que respondes?', `My name is ${meuNome()}.`, ['Good night!', 'I am a fish.', 'It is red.'], `What is your name quer dizer: como te chamas? Diz: My name is ${meuNome()}.`);
  if (k === 2) { const v = inteiro(6, gr > 1 ? 12 : 9), o = comOps(v, perto(v, 5, 12).slice(0, n + 1), n); return { diz: 'Quantos anos faz o Darian? Conta as velas!', topo: { mira: 'How old is Darian?', bolo: v }, voz: 'How old is Darian?', ops: o.ops.map(x => `He is ${IDADES_EN[x]}.`), certa: o.certa, porque: `São ${v} velas: ${IDADES_EN[v]}.`, cls: 'palavras' }; }
  if (k === 3) { const v = inteiro(7, gr > 1 ? 12 : 10), o = comOps(v, perto(v, 5, 12).slice(0, n + 1), n); return { diz: 'Quantos anos tem a Mira?', topo: { mira: `I am ${IDADES_EN[v]} years old.` }, voz: `I am ${IDADES_EN[v]} years old.`, ops: o.ops.map(String), certa: o.certa, porque: `${IDADES_EN[v]} é o número ${v}.`, cls: 'numeros' }; }
  return f('Let’s be friends!', 'O que quer a Mira?', 'Que sejamos amigos', ['Ir para casa', 'Comer peixe', 'Lutar contigo'], 'Friends quer dizer amigos. Vamos ser amigos!');
}
/* Dias, meses e estações */
const DIAS_S = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'], MESES_A = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const ESTACOES = [
  [0, 'Quantos dias tem uma semana?', '7', ['5', '6', '10'], 'De segunda-feira a domingo são 7 dias.'], [0, 'Em que mês é o Natal?', 'Dezembro', ['Janeiro', 'Junho', 'Agosto'], 'O Natal é no dia 25 de dezembro.'], [1, 'Quantos meses tem um ano?', '12', ['10', '7', '20'], 'De janeiro a dezembro são 12 meses.'],
  [1, 'Como se chama, em Angola, a estação fresca e seca?', 'Cacimbo', ['Verão', 'Carnaval', 'Primavera'], 'No cacimbo quase não chove e faz mais fresco.'], [1, 'Em Angola há o cacimbo e a estação das...', 'Chuvas', ['Neves', 'Festas', 'Pedras'], 'Em Angola há duas estações: o cacimbo e a estação das chuvas.'],
  [2, 'Quantas estações tem o ano em Portugal?', '4', ['2', '6', '12'], 'Primavera, verão, outono e inverno.'], [2, 'Em Portugal, em que estação caem as folhas das árvores?', 'Outono', ['Verão', 'Primavera', 'Inverno'], 'No outono as folhas ficam castanhas e caem.'], [2, 'Quantos dias tem um ano?', '365', ['100', '200', '500'], 'São 365. De quatro em quatro anos, há mais um dia!'],
];
function perguntaCalendario(gr, k, usadas) {
  if (k === 2 || k === 4) return daLista(ESTACOES, gr, usadas); const l = k === 0 ? DIAS_S : MESES_A, n = gr < 1 ? 2 : 3, antes2 = gr > 0 && Math.random() < 0.5; let i, t = 0; do i = inteiro(0, l.length - 1); while (usadas.includes(l[i]) && t++ < 9); usadas.push(l[i]); const c = l[(i + (antes2 ? l.length - 1 : 1)) % l.length], M9 = x => x[0].toUpperCase() + x.slice(1);
  const viz = [2, 3, l.length - 2, l.length - 3].map(q => l[(i + q) % l.length]), o = comOps(c, viz, n); return { diz: `Que ${k === 0 ? 'dia' : 'mês'} vem ${antes2 ? 'antes' : 'depois'} de ${l[i]}?`, topo: null, ops: o.ops.map(M9), certa: o.certa, porque: antes2 ? `${M9(c)} e depois ${l[i]}.` : `${M9(l[i])} e depois ${c}.`, cls: 'palavras' };
}

/* ---------- Capítulo 3: os animais e as plantas de Angola ---------- */
const NATUREZA = [
  [0, 'Como se chama esta árvore de tronco enorme?', 'Imbondeiro', ['Coqueiro', 'Pinheiro', 'Bananeira'], 'É o imbondeiro. O tronco guarda água para a estação seca.', 'imbondeiro'], [0, 'Que animal é este, que só existe em Angola?', 'Palanca-negra', ['Zebra', 'Vaca', 'Ovelha'], 'É a palanca-negra-gigante. Só vive em Angola.', 'palanca'],
  [0, 'Em Angola dizemos ginguba. Que outro nome tem?', 'Amendoim', ['Feijão', 'Café', 'Arroz'], 'Ginguba e amendoim são a mesma coisa.', 'ginguba'], [0, 'De que se faz o funge de bombó?', 'De mandioca', ['De tomate', 'De laranja', 'De peixe'], 'Faz-se com farinha de mandioca. Também há funge de milho.', 'mandioca'],
  [0, 'Quem faz o mel?', 'A abelha', ['A borboleta', 'A galinha', 'A cobra'], 'As abelhas juntam o doce das flores e fazem mel.', 'abelha'],
  [1, 'Que árvore dá este fruto, a múcua?', 'O imbondeiro', ['A mangueira', 'O coqueiro', 'A laranjeira'], 'A múcua é o fruto do imbondeiro. Faz um sumo delicioso.', 'mucua'], [1, 'Que planta do deserto do Namibe é esta?', 'Welwítschia', ['Cato', 'Palmeira', 'Girassol'], 'É a welwítschia, uma planta do deserto.', 'welwitschia'],
  [1, 'Que parte da planta bebe a água da terra?', 'A raiz', ['A flor', 'O fruto', 'A semente'], 'A raiz fica debaixo da terra e bebe a água.'], [1, 'De que precisam as plantas para crescer?', 'Água, luz e terra', ['Só de areia', 'Leite e pão', 'Fogo e gelo'], 'Com água, luz e terra boa, tudo cresce.'], [1, 'Em que província vive a palanca-negra-gigante?', 'Malanje', ['Luanda', 'Cabinda', 'Benguela'], 'Vive em Malanje, numa zona protegida.', 'palanca'],
  [2, 'Quantas folhas tem a welwítschia?', '2', ['10', '50', '100'], 'Só duas, que crescem a vida inteira. E pode viver mais de mil anos!', 'welwitschia'], [2, 'Que equipa tem o nome deste animal?', 'A seleção de Angola', ['A seleção do Brasil', 'A seleção de França', 'A seleção do Japão'], 'Os jogadores de futebol de Angola são os Palancas Negras.', 'palanca'],
  [2, 'Que parque protege a palanca-negra-gigante?', 'Cangandala', ['Iona', 'Quiçama', 'Mupa'], 'É o Parque Nacional da Cangandala, em Malanje.', 'palanca'], [2, 'Em que deserto cresce a welwítschia?', 'No Namibe', ['No Sara', 'No Gobi', 'No Kalahari'], 'Cresce no deserto do Namibe, em Angola e na Namíbia.', 'welwitschia'],
];
const perguntaNatureza = (gr, k, usadas) => daLista(NATUREZA, gr, usadas);
/* Animais e plantas em inglês, para os cristais da Fenda das Raízes */
const NATUREZA_EN = [
  [['cão', 'dog'], ['gato', 'cat'], ['peixe', 'fish'], ['pássaro', 'bird'], ['árvore', 'tree'], ['flor', 'flower'], ['vaca', 'cow'], ['leão', 'lion']],
  [['cabra', 'goat'], ['macaco', 'monkey'], ['cobra', 'snake'], ['abelha', 'bee'], ['coelho', 'rabbit'], ['folha', 'leaf'], ['milho', 'corn'], ['banana', 'banana'], ['galinha', 'chicken'], ['erva', 'grass']],
  [['elefante', 'elephant'], ['borboleta', 'butterfly'], ['tartaruga', 'turtle'], ['raiz', 'root'], ['semente', 'seed'], ['floresta', 'forest'], ['girafa', 'giraffe'], ['zebra', 'zebra'], ['formiga', 'ant'], ['cogumelo', 'mushroom']],
];
function perguntaNatEn(usadas, grau) {
  const lista = NATUREZA_EN[lim(Math.round(grau), 0, 2)].filter(q => q[0] !== q[1]), [pt, en] = escolhe(lista.filter(q => !usadas.includes(q[1]))) || escolhe(lista), volta = Math.random() < 0.35, k = volta ? 0 : 1, er = baralha(lista.filter(q => q[1] !== en)).slice(0, 3).map(q => q[k]); usadas.push(en);
  return { txt: volta ? `«${en}» em português` : `«${pt}» em inglês`, certa: volta ? pt : en, opcoes: baralha([volta ? pt : en, ...er]), cru: true };
}

/* ---------- Capítulo 4: os duelos de cabeça do torneio ---------- */
/* Primeira ronda: o número que vem a seguir, dobros e metades */
function perguntaTorneio1(gr, k, usadas) {
  const g2 = lim(gr, 0, 2), n = gr < 1 ? 2 : 3, tipo = ['segue', 'dobro', 'metade'][k % 3]; let v, t = 0, r;
  do {
    if (tipo === 'dobro') { v = inteiro(...[[2, 6], [6, 12], [12, 25]][g2]); r = { diz: `Qual é o dobro de ${v}?`, topo: { conta: `${v} + ${v}` }, ...comNumeros(v * 2, 1, 99, n), porque: `O dobro é ${v} + ${v} = ${v * 2}.` }; }
    else if (tipo === 'metade') { v = inteiro(...[[2, 6], [5, 12], [11, 25]][g2]); r = { diz: `Qual é a metade de ${v * 2}?`, topo: { conta: `${v * 2} ÷ 2` }, ...comNumeros(v, 1, 99, n), porque: `${v} + ${v} = ${v * 2}. A metade é ${v}.` }; }
    else { const p = escolhe([[1, 2], [2, 3, 5, 10], [4, 6, 7, -3]][g2]), x = p < 0 ? inteiro(20, 30) : inteiro(1, 9); v = x + p * 4; r = { diz: 'Que número vem a seguir?', topo: { conta: `${[0, 1, 2, 3].map(q => x + p * q).join(', ')}, ?` }, ...comNumeros(v, 1, 99, n), porque: p > 0 ? `Soma-se sempre ${p}.` : `Tira-se sempre ${-p}.` }; }
  } while (usadas.includes(tipo + v) && t++ < 12); usadas.push(tipo + v); return r;
}
/* Meia-final: ordens em inglês */
const ORDENS_EN = [['Run!', 'corre', 'Corre!'], ['Jump!', 'salta', 'Salta!'], ['Stop!', 'para', 'Para!'], ['Sleep!', 'dorme', 'Dorme!'], ['Fight!', 'luta', 'Luta!'], ['Eat!', 'come', 'Come!']];
const ORDENS_EN2 = [['Sit down!', 'Senta-te!'], ['Stand up!', 'Levanta-te!'], ['Turn left!', 'Vira à esquerda!'], ['Turn right!', 'Vira à direita!'], ['Clap your hands!', 'Bate palmas!'], ['Come here!', 'Vem cá!'], ['Open the door!', 'Abre a porta!'], ['Close the door!', 'Fecha a porta!'], ['Jump three times!', 'Salta três vezes!'], ['Run fast!', 'Corre depressa!'], ['Look up!', 'Olha para cima!'], ['Stop, please!', 'Para, por favor!']];
function perguntaTorneio2(gr, k, usadas) {
  const ordens = gr < 1 ? ORDENS_EN : ORDENS_EN2, certa9 = escolhe(novasQ(ordens, usadas)), l = baralha([certa9, ...algumasQ(ordens.filter(q => q !== certa9), gr < 1 ? 2 : 3)]), i = l.indexOf(certa9); usadas.push(certa9[0]);
  if (gr < 1) return { diz: 'Quem está a cumprir a ordem?', topo: { fala: l[i][0] }, voz: l[i][0], ops: l.map(q => ({ pose: q[1] })), certa: i, porque: `${l[i][0]} quer dizer: ${l[i][2]}`, cls: 'figuras tres' };
  const volta = gr > 1 && Math.random() < 0.6;
  return volta ? { diz: 'Como se diz em inglês?', topo: l[i][1], ops: l.map(q => q[0]), certa: i, porque: `Diz-se: ${l[i][0]}`, cls: 'palavras uma' } : { diz: 'O que quer dizer esta ordem?', topo: { fala: l[i][0] }, voz: l[i][0], ops: l.map(q => q[1]), certa: i, porque: `${l[i][0]} quer dizer: ${l[i][1]}`, cls: 'palavras uma' };
}
/* Final: desportos e Jogos Olímpicos */
const DESPORTOS = [
  [0, 'Quantos anéis tem o símbolo dos Jogos Olímpicos?', '5', ['3', '4', '7'], 'São cinco anéis de cores diferentes.', 'medalha'], [0, 'Que medalha recebe quem fica em primeiro lugar?', 'De ouro', ['De prata', 'De bronze', 'De madeira'], 'Ouro para o primeiro, prata para o segundo e bronze para o terceiro.'], [0, 'Em que desporto se lança a bola para um cesto?', 'Basquetebol', ['Futebol', 'Natação', 'Ténis'], 'No basquetebol, a bola entra no cesto.'],
  [0, 'Em que desporto só o guarda-redes usa as mãos?', 'Futebol', ['Andebol', 'Basquetebol', 'Voleibol'], 'No futebol, os outros jogadores usam os pés.', 'bola'], [0, 'Onde se pratica a natação?', 'Na água', ['Na neve', 'No ar', 'Na areia'], 'Os nadadores competem na piscina.'], [0, 'Quantos jogadores tem uma equipa de futebol em campo?', '11', ['5', '7', '20'], 'São onze, a contar com o guarda-redes.', 'bola'],
  [1, 'De quantos em quantos anos há Jogos Olímpicos de verão?', '4', ['1', '2', '10'], 'São de quatro em quatro anos.', 'medalha'], [1, 'Em que país nasceram os Jogos Olímpicos?', 'Grécia', ['Brasil', 'China', 'Angola'], 'Começaram na Grécia, há mais de dois mil anos.', 'medalha'], [1, 'Quantos jogadores tem uma equipa de basquetebol em campo?', '5', ['7', '9', '11'], 'São cinco de cada lado.'],
  [1, 'Que medalha recebe quem fica em segundo lugar?', 'De prata', ['De ouro', 'De bronze', 'De ferro'], 'O segundo lugar recebe a medalha de prata.'], [1, 'Em que desporto é Angola a equipa com mais títulos de África?', 'Basquetebol', ['Ténis', 'Natação', 'Hóquei no gelo'], 'Angola já foi campeã de África de basquetebol doze vezes.'],
  [2, 'O que representam os cinco anéis olímpicos?', 'Os cinco continentes', ['Os cinco sentidos', 'Os cinco oceanos', 'As cinco vogais'], 'Os cinco anéis juntos são os cinco continentes unidos.', 'medalha'], [2, 'Quantos quilómetros tem a maratona, mais ou menos?', '42', ['10', '100', '5'], 'A maratona tem 42 quilómetros e mais um bocadinho.'], [2, 'Quantos jogadores tem uma equipa de voleibol em campo?', '6', ['4', '9', '11'], 'São seis de cada lado da rede.'], [2, 'Que medalha recebe quem fica em terceiro lugar?', 'De bronze', ['De prata', 'De ouro', 'De vidro'], 'O terceiro lugar recebe a medalha de bronze.'],
];
const perguntaTorneio3 = (gr, k, usadas) => daLista(DESPORTOS, gr, usadas);
const PERGUNTAS_T = { contas: [perguntaTorneio1, 'matematica'], ingles: [perguntaTorneio2, 'ingles'], perguntas: [perguntaTorneio3, 'cultura'] };
