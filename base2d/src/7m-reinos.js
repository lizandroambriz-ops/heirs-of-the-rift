/* =====================================================================
   7m. OS CAPÍTULOS 13 A 16: quem fala e o que diz
   ===================================================================== */
CAMPEOES.forEach((c, i) => { VOZES[c.q] = { nome: c.nome, fn: campeao, esc: 2.4, tom: [300, 250, 190, 340, 360, 280][i], o: () => ({ quem: c.q, humor: 'calmo' }) }; });
Object.assign(VOZES, { cavaleiroN: { nome: 'O Cavaleiro Sem Nome', fn: cavaleiroN, esc: 1.75, tom: 80, o: () => ({ humor: 'raiva' }) } });

/* ---------- Capítulo 13: O Despertar de Azrakh ---------- */
Object.assign(GUIAO, {
  paises9: [
    ['d2', 'Antes de irmos, {N}, queremos mostrar-te de onde vimos.'], ['d2', 'Cada um de nós nasceu por cima de um país. São nove países, e em todos se fala português.'], ['d8', 'O meu é o mais bonito! Não, espera. São todos!'],
    ['luis', 'Nove dragões, nove países!'], ['azrakh', 'E nove respostas! Já estou a afiar os dentes.'],
  ],
  paises9Fim: [['d3', 'Vivem longe uns dos outros, e mesmo assim todos se entendem. É para isso que serve uma língua.'], ['azrakh', '{N}... Sinto a barriga quente. E as costas a fazer cócegas!'], ['luis', 'Estás doente?'], ['azrakh', 'Não. Acho que estou a crescer outra vez!']],
  asas: [
    ['', 'Nessa noite, no alto da torre, o Azrakh pôs-se à frente da lua.'], ['azrakh', 'Olha, {N}. Olha bem!'], ['', 'E, pela primeira vez, abriu as asas todas.'], ['luis', 'São ENORMES!'], ['mira', 'Wow! Azrakh can fly!'],
    ['d0', 'Há sangue de dragão na tua família, {N}. Foi por isso que ele escolheu a tua sombra.'], ['azrakh', 'Eu era do tamanho de um gato. Tu nunca paraste de aprender, e eu nunca parei de crescer.'], ['azrakh', 'Vamos dar uma volta? Prometo que não te deixo cair!'],
  ],
});
/* ---------- Capítulos 14 e 15 ---------- */
GUIAO.entraCap[14] = [['marinheira', 'É aqui a Fenda do Mar! Lá no fundo está a primeira chave do Coração das Fendas.'], ['luis', 'Eu sei nadar. Mais ou menos...'], ['mira', 'I can swim! The sea is my home. Do not be afraid!'], ['azrakh', 'Água?! Eu fico na tua sombra, bem sequinho. Traz-me respostas com sal!']];
GUIAO.entraCap[15] = [['mira', 'Tomorrow it will rain. Tomorrow it will be windy. Take your coat!'], ['luis', 'A segunda chave está lá em cima, por cima das nuvens.'], ['azrakh', 'Eu tenho asas, e tu tens-me a mim. Vamos!']];

/* ---------- Capítulo 16: O Torneio dos Sete Reinos ---------- */
Object.assign(GUIAO, {
  cap16: [
    ['princesa', '{N}! Chegaram cartas dos outros seis reinos. Todos têm medo do Malakar.'], ['princesa', 'Mas nenhum quer lutar sozinho. E nenhum confia nos outros.'], ['mestra', 'Há uma maneira, e é muito antiga: o Torneio dos Sete Reinos. Sete reinos, sete campeões.'],
    ['mestra', 'Quem ganhar junta todos contra o Malakar. Mas ninguém se alia a quem não sabe nada da sua terra.'], ['luis', 'Então tenho de ganhar com a espada e com a cabeça.'], ['azrakh', 'Seis reinos cheios de perguntas! É o melhor dia da minha vida.'], ['mira', 'Come on! To the Coliseum!'],
  ],
  reinos7: [
    ['mestra', 'Bem-vindos ao Torneio dos Sete Reinos! {N} joga pelo Reino do Sol, que é o nosso.'], ['r3', 'Sou a Leonor, do Reino do Corvo. Desde que o Barão se foi embora, o castelo é de todos.'], ['r2', 'Tarek, do Reino do Fogo. A minha forja nunca se apaga.'],
    ['r1', 'Siku, do Reino do Gelo. Está tanto calor aqui!'], ['r4', 'Hello! I am Noa, from the Sea Kingdom.'], ['r5', 'Zéfiro, da Tempestade. Eu cheguei a voar!'], ['r0', 'E eu sou a Zola, das Raízes. Sabes jogar kiela?'],
    ['mestra', 'Escolhe tu a ordem, {N}. Com cada campeão, primeiro joga-se com a cabeça, e só depois com a espada.'],
  ],
  final16: [
    ['mestra', 'Seis campeões, seis vitórias! Só falta a final. Dá-me um minutinho, que já volto.'], ['mira', 'Where is Mestra Aurora? She is not here.'], ['', 'As portas abriram-se. Entrou um cavaleiro de armadura antiga, com o elmo fechado.'],
    ['r3', 'Aquela armadura é mais velha do que o meu castelo!'], ['cavaleiroN', 'EU JOGO POR TODOS OS REINOS. QUEM QUISER GANHAR O TORNEIO TEM DE ME VENCER.'], ['luis', 'Quem és tu?'], ['cavaleiroN', 'VENCE-ME, E EU DIGO-TE.'],
  ],
  cavaleiroFim: [
    ['cavaleiroN', 'CHEGA, CHEGA! AI, AS MINHAS COSTAS!'], ['luis', 'Espera lá... Eu conheço essa voz!'], ['', 'O cavaleiro tirou o elmo. Lá dentro estava a Mestra Aurora!'], ['mestra', 'Ganhei este torneio há muitos, muitos anos. Queria ver se {o novo campeão|a nova campeã} era melhor do que eu.'], ['mestra', 'E é.'],
    ['luis', 'A Mestra foi campeã dos sete reinos?!'], ['mestra', 'Fui. Eu e o meu melhor amigo, lado a lado. Um dia conto-te o que lhe aconteceu.'], ['r0', 'Seis reinos dão a mão ao Reino do Sol!'], ['azrakh', 'Sete reinos juntos. O Malakar que se cuide!'],
  ],
});
/* O que diz cada campeão: antes do jogo, antes da luta e no fim. Pela ordem dos reinos */
const FALA_R = [
  { antes: [['r0', 'Na minha terra, toda a gente joga kiela. É um jogo de sementes, do norte de Angola.'], ['r0', 'Escolhe uma cova tua com duas sementes ou mais, e deixa cair uma em cada cova seguinte.'], ['r0', 'Se a última cair numa cova cheia, continuas. E se for na fila da frente, apanhas as minhas! Quem não puder jogar, perde.']],
    luta: [['r0', 'Jogas mesmo bem! Agora quero ver se também sabes lutar.']], fim: [['r0', 'As minhas raízes já não têm força... Ganhaste!'], ['r0', 'O Reino das Raízes está contigo. E deixo cá o tabuleiro, para jogarmos mais vezes.']] },
  { antes: [['r1', 'No Reino do Gelo é tudo branco. Por isso gosto tanto de bandeiras: têm as cores todas!'], ['r1', 'Se souberes de que países são, somos amigos.']], luta: [['r1', 'Muito bem! Agora tem cuidado: eu escorrego, mas nunca caio.']], fim: [['r1', 'Ui! Caí. Foi a primeira vez.'], ['r1', 'O Reino do Gelo está contigo. Posso tirar o casaco? Estou a derreter!']] },
  { antes: [['r2', 'À volta da minha forja contam-se histórias do mundo inteiro. Danças, músicas, comidas...'], ['r2', 'Quantas é que tu conheces?']], luta: [['r2', 'Sabes muito! Vamos ver se aguentas o calor do meu martelo.']], fim: [['r2', 'Que pancada! Nem o meu martelo bate assim.'], ['r2', 'O Reino do Fogo está contigo. Vou fazer escudos para todos.']] },
  { antes: [['r3', 'No nosso castelo há um mapa que vai do chão ao teto. Já decorei as capitais todas.'], ['r3', 'E tu? Quantas sabes?']], luta: [['r3', 'Sabes tanto como {um rei|uma rainha}. Levanta a espada!']], fim: [['r3', 'Perdi um combate e ganhei {um amigo|uma amiga}.'], ['r3', 'O Reino do Corvo está contigo. Agora, os nossos cavaleiros lutam do lado certo.']] },
  { antes: [['r4', 'Hi! I am from the sea. Where are you from?'], ['luis', 'I am from... da aldeia {V}!'], ['r4', 'Good! Now answer my questions, please.']], luta: [['r4', 'Very good! Now we fight. Are you ready?']], fim: [['r4', 'You win! I am happy for you.'], ['r4', 'The Sea Kingdom is your friend. Os nossos barcos vêm connosco!']] },
  { antes: [['r5', 'Lá em cima fazemos tabelas para tudo: quem voou mais alto, quem voou mais longe, quem caiu mais vezes...'], ['r5', 'Sabes ler os pontos de uma tabela?']], luta: [['r5', 'Boa conta! Agora apanha-me, se conseguires.']], fim: [['r5', 'Apanhaste-me! Ninguém me apanhava desde os meus cinco anos.'], ['r5', 'O Reino da Tempestade está contigo. Nós tratamos do céu!']] },
];
