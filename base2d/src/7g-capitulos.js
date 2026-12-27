/* =====================================================================
   7g. OS CAPÍTULOS 1 A 4: quem fala, o que diz, e as aulas da Academia
   Para mudar uma conversa, basta mudar o texto aqui.
   Nos textos, {N} é o jogador, {V} é a aldeia e {o|a} é rapaz ou rapariga.
   ===================================================================== */
Object.assign(VOZES, {
  azrakh: { nome: 'Azrakh', fn: azrakh, esc: 2.3, tom: 640, o: () => ({ voa: 1 }) },
  sombra9: { nome: '???', fn: azrakh, esc: 2.3, tom: 620, o: () => ({ voa: 1 }) },
  darian: { nome: 'Darian', fn: darian, esc: 2.35, tom: 250, o: () => ({}) },
  mira: { nome: 'Mira', fn: mira, esc: 2.4, tom: 480, o: () => ({ acena: 1 }) },
});
for (const q of ['c0', 'c1', 'c2', 'c3', 'c4']) VOZES[q] = { get nome() { return colega(q).nome; }, fn: alunoC, esc: 2.5, get tom() { return colega(q).f ? 430 : 290; }, o: () => ({ quem: q }) };
/* Palavra de rapaz ou de rapariga, conforme o colega */
const oaC = (q, o, a) => ((q === 'mira' || (q !== 'darian' && colega(q).f)) ? a : o);

Object.assign(GUIAO, {
  /* ---------- Capítulo 1: O Dia da Fenda ---------- */
  placa: [
    ['ferreira', 'Que jeito! És mesmo filh{o|a} do teu pai.'], ['ferreira', 'Vês aquela placa queimada? Dizia o nome da nossa aldeia. Ardeu na noite dos dragões.'],
    ['luis', 'Uma aldeia sem nome não pode ser.'], ['ferreira', 'Pois não. Escolhe tu um nome novo, e eu faço a placa!'],
  ],
  placaFim: () => [['ferreira', `${nomeVila()}! Que nome bonito. Fica escrito para sempre.`], ['ferreira', 'Agora, uma prenda. Fiz uma arma nova, mas só a dou a quem souber usar a cabeça. Consegues montar este quadro?']],
  tarde: [
    ['mestra', 'Eu sou a Mestra Aurora. Na minha torre há muitos enigmas. Cada um que resolves dá-te mais poder!'], ['guarda', 'A primeira fenda está a norte. Mas hoje já é tarde para lá ir.'],
    ['mestra', 'Antes de anoitecer, há três pessoas a precisar de ajuda: a Avó Kiesse, a Bia e o Tomás, o padeiro.'], ['luis', 'Vou já ter com eles!'],
  ],
  visita: {
    avo: [['avo', '{N}, {meu filho|minha filha}! Ajuda-me a contar a colheita. Os meus olhos já não são o que eram.']],
    menina: [['menina', 'Olá! Eu sou a Bia. Estou a aprender inglês sozinha! Queres aprender comigo?']],
    padeiro: [['padeiro', 'Boa tarde! Vêm aí pessoas novas para a aldeia, e eu tenho de lhes dizer quem faz o quê. Ajudas-me?']],
  },
  visitaFim: {
    avo: [['avo', 'Contaste tudo certinho! Toma milho e tomates, e nunca vás para uma aventura de barriga vazia.'], ['avo', 'Vês as barras laranja e azul, no canto? São a fome e a sede. Toca nelas para comer e beber.']],
    menina: [['menina', 'Thank you! Quer dizer obrigada. Toma cinco moedas que encontrei no chão!']],
    padeiro: [['padeiro', 'Isso mesmo! Numa aldeia, cada pessoa faz falta. Toma dois pães, ainda estão quentes.']],
  },
  visitaNao: [['', 'Não faz mal. Podes voltar quando quiseres.']],
  noiteAz: [
    ['', 'Nessa noite, {N} não conseguia dormir.'], ['', 'A fogueira estalou. E a sombra {dele|dela} bateu as asas.'], ['luis', 'Asas?! Mas eu não tenho asas!'],
    ['', 'Dois olhos cor de laranja abriram-se na parede. E fecharam-se logo a seguir.'], ['luis', 'Está bem. Agora é que eu não durmo mesmo.'],
  ],
  /* Para quem já tinha um jogo começado: a mesma noite, contada de outra maneira */
  noiteAntiga: [['', 'Numa noite calma, {N} sentou-se ao pé da fogueira.'], ['', 'A fogueira estalou. E a sombra {dele|dela} bateu as asas.'], ['luis', 'Asas?! Aquela sombra não é minha!'], ['', 'Dois olhos cor de laranja abriram-se na parede. E fecharam-se logo a seguir.']],

  /* ---------- Capítulo 2: A Academia ---------- */
  chegaAca: () => [
    ['mestra', 'Bem-vind{o|a} à Academia, {N}! Aqui treina-se a força e treina-se o saber. Sempre os dois juntos.'], ['c0', 'Olhem para a sombra {dele|dela}! Aquilo são asas?!'], ['c1', 'E tem olhos! Eu não me sento ao pé {dele|dela}!'],
    ['darian', 'Que disparate. É só uma sombra. Senta-te aqui comigo! Eu sou o Darian, o mais forte da Academia.'], ['luis', 'Obrigad{o|a}, Darian. Eu sou {o|a} {N}.'], ['darian', 'Vamos ser os melhores amigos! Só não gosto de estudar. Se já sou forte, para que preciso de livros?'],
    ['mestra', 'Isso logo se vê, Darian. O exame de entrada tem cinco provas. Podes fazê-las pela ordem que quiseres.'],
  ],
  miraChega: [
    ['mira', 'Hello! Hello!'], ['luis', 'Olá! Vieste do mar, nesse barco?'], ['mira', 'Hello! My name is Mira!'], ['luis', 'Ela só fala inglês. Vou tentar perceber o que ela diz!'],
  ],
  salaFim: {
    logica: () => [['mestra', 'Boa memória e bons olhos! A Lógica é isso: reparar bem e pensar com calma.']], matematica: () => [['mestra', 'Contas certas! Quando o número é grande, faz primeiro um grupo de dez.']],
    cultura: () => [['mestra', 'Muito bem! Quem conhece o mundo nunca se perde nele.']], ingles: () => [['mira', 'You speak English! Thank you, my friend!'], ['luis', 'Friend... quer dizer amigo. Ganhei uma amiga!']],
  },
  pistaComeca: [['gigante', 'GOLIAS MANDA CORRER! Apanha as oito bandeiras, por ordem. E cuidado com os sacos!']],
  pistaFim: [['gigante', 'GOLIAS GOSTA! Pernas rápidas, cabeça atenta!'], ['darian', 'Nada mau! Quase tão rápid{o|a} como eu.']],
  boneco: [['mestra', 'Cinco provas feitas! Falta a última: o Boneco de Pau.'], ['gigante', 'GOLIAS FEZ O BONECO. BONECO RODA E BATE! Quando ele ficar tonto, ataca!'], ['darian', 'Força, {N}! Acaba com ele!']],
  bonecoNao: ['O Boneco de Pau ficou de pé. Mas já está mais cansado!'],
  azrakh: [
    ['sombra9', 'NHAM! Que respostas tão boas! Há mais?'], ['luis', 'Quem falou?! Foi... a minha sombra?'], ['azrakh', 'Chamo-me Azrakh. Escondi-me na tua sombra no dia em que o céu se abriu.'], ['luis', 'Tu comes... respostas?'],
    ['azrakh', 'Só as certas! Quando tu aprendes, eu cresço. E quando fores dragão, ajudo-te a aguentar mais tempo!'], ['mira', 'Wow! He is so cute!'], ['darian', 'Um dragão na tua sombra... E eu aqui, só com um martelo.'],
    ['mestra', 'É um dragão do Caos. Ouve bem, {N}: há alguém que anda à procura dele. Chama-se Malakar, e é ele que abre as fendas.'], ['mestra', 'Nunca te esqueças: força sem cabeça é só caos.'], ['azrakh', 'Eu porto-me bem! Prometo! E agora... há mais respostas?'],
  ],

  /* ---------- Capítulo 3: A Fenda das Raízes ---------- */
  cap3: [['darian', 'A Fenda das Raízes! Se quiseres companhia, escolhe-me na mochila.'], ['mira', 'Good luck! Be careful!'], ['luis', 'Ela disse: boa sorte e tem cuidado.'], ['azrakh', 'Cheira-me a raízes... e a contas! Vamos, vamos!']],
  faltaAca: [['guarda', 'Alto, {N}! Ninguém entra numa fenda sem passar o exame da Academia.'], ['guarda', 'O caminho começa no portão leste. No mapa também lá chegas num instante.']],
  faltaVisitas: [['guarda', 'Hoje já é tarde para ir à fenda, {N}. E há pessoas à tua espera na aldeia.']],

  /* ---------- Capítulo 4: O Torneio dos Aprendizes ---------- */
  convite: [
    ['darian', '{N}! Já viste a novidade? Vem aí o Torneio dos Aprendizes!'], ['mestra', 'Oito alunos, um contra um. Em cada ronda há uma luta e um duelo de cinco perguntas.'], ['luis', 'Força e cabeça.'],
    ['darian', 'Perguntas... lá estão elas outra vez. Bem, vemo-nos na final!'], ['mestra', 'Quem ganhar passa de Aprendiz a Guerreiro. E só os Guerreiros podem entrar na Fenda do Gelo.'],
  ],
  faltaTorneio: [['guarda', 'Alto, {N}! A Fenda do Gelo é só para Guerreiros.'], ['guarda', 'Ganha primeiro o Torneio dos Aprendizes, na Academia. O caminho começa no portão leste.']],
  torneio: [['mestra', 'Bem-vindos ao Torneio dos Aprendizes!'], ['gigante', 'GOLIAS JÁ TROUXE PIPOCAS!'], ['mestra', 'As regras são simples. Cada ronda tem uma luta e um duelo de perguntas. Se ficar um a um, resolve-se à Velho Oeste.'], ['azrakh', 'Muitas perguntas! Muitas respostas! Que banquete!']],
  rondaAntes: [
    () => [['c0', `Olá, {N}! Eu sou ${oaC('c0', 'o', 'a')} ${colega('c0').nome}. Não te vou facilitar nada!`], ['luis', 'Ainda bem. Eu também não!']],
    () => [['mira', 'Hi, {N}! Are you ready?'], ['luis', 'Yes! I am ready!'], ['azrakh', 'As perguntas dela são todas em inglês. Que delícia!']],
    () => [['darian', 'Eu disse que nos víamos na final.'], ['luis', 'E aqui estamos! Que ganhe o melhor.'], ['darian', 'O melhor sou eu. Sempre fui.'], ['azrakh', 'Hoje ele está diferente...']],
  ],
  rondaFim: [
    () => [['c0', 'Que grande luta! Tens força e tens cabeça. Vou torcer por ti!']],
    () => [['mira', 'You are great! Good luck in the final!'], ['luis', 'Thank you, Mira!']],
    () => [['', 'O Darian estendeu a mão. Mas não sorriu.'], ['darian', 'Parabéns. Ganhaste.'], ['luis', 'Foi por pouco! Continuamos amigos, não é?'], ['darian', '... Claro. Claro que sim.'], ['azrakh', 'A mão dele estava fria. Muito fria.']],
  ],
  rondaPerdida: [() => [['c0', 'Desta vez ganhei eu. Mas foi por pouco! Tentas outra vez?']], () => [['mira', 'Good fight! Try again!'], ['luis', 'Ela disse: boa luta, tenta outra vez. Vou tentar!']], () => [['darian', 'Eu avisei. Sou o mais forte.'], ['azrakh', 'Mas tu aprendes a cada luta. Ele não! Vamos outra vez?']]],
  podio: [
    ['mestra', 'Atenção, Academia! {O novo campeão|A nova campeã} dos Aprendizes é... {N}!'], ['gigante', 'GOLIAS CHORA DE ALEGRIA!'], ['mestra', 'A partir de hoje és {Guerreiro|Guerreira}. Esta é a tua capa de campe{ão|ã}: tem uma estrela e a barra dourada.'],
    ['mira', 'Congratulations, my friend!'], ['azrakh', 'Nham! Foi o melhor banquete da minha vida.'], ['', 'Lá atrás, debaixo das árvores, alguém de capuz bateu palmas. Muito devagar.'],
  ],

  /* ---------- Para quem já tinha um jogo começado ---------- */
  matNova: [['mestra', '{N}! Arrumei os teus pontos. Agora a Matemática tem uma barra só para ela.'], ['mestra', 'Metade dos pontos da Lógica passou para a Matemática. Não perdeste nada, e o teu nível é o mesmo.'], ['ferreira', 'E há outra coisa: a nossa aldeia continua sem nome! Escolhes um?']],
  semAldeia: [['ferreira', '{N}, a nossa aldeia continua sem nome! Escolhes um?']],
});
/* O Machadão e os outros chefes pertencem todos ao mesmo grupo: os Sete Abismos */
GUIAO.tenente[0] = [['machadao', 'Alto aí, miúd{o|a}! Esta fenda é nossa.'], ['luis', 'Nossa? De quem?'], ['machadao', 'Dos Sete Abismos! Sete cadeiras, sete chefes. Eu sou o Machadão, e a primeira é minha!'], ['luis', 'Então vai ficar uma cadeira vazia.'], ['machadao', 'Ah ah ah! Vou fazer lenha contigo!']];
GUIAO.tenenteFim[0] = [['machadao', 'Ai... Leva o machado, eu já não o quero. Mas há mais como eu. E são piores!'], ['machadao', 'Há uma sétima cadeira, sabias? Está vazia. O Malakar anda à procura de alguém para se sentar nela...']];
GUIAO.tenente[1].unshift(['flecha', 'Sou a Flecha Fria, a segunda cadeira dos Sete Abismos.']); GUIAO.tenente[2].unshift(['polvora', 'Terceira cadeira dos Sete Abismos: eu! O Pólvora!']);
GUIAO.pistolaVolta = [['ferreira', 'Queres a Pistola de Faíscas? Então monta o meu quadro!']];
GUIAO.regresso1[5] = ['mestra', 'E ouve bem: a próxima fenda não se abre só com força. Pede seis coisas: Força, Lógica, Matemática, Inglês, Cultura geral e Aldeia!'];
GUIAO.regresso1[6] = ['nzinga', 'Toca no teu nível, no canto do ecrã. Lá vês as seis barras, e podes treinar cada uma. Let\'s go! Vamos a isso!'];
GUIAO.novosNiveis[1] = ['nzinga', 'E tens seis barras para encher: Força, Lógica, Matemática, Inglês, Cultura geral e Aldeia. Quando uma barra fica cheia, subes um nível!'];

/* O que dizem os colegas no recreio: antes de conhecerem o Azrakh, depois do exame, e depois do torneio */
const FALAS_A = {
  darian: ['Vais passar o exame num instante! Eu acertei em... bem, em algumas.', 'Quando houver um torneio, vemo-nos na final!', 'Parabéns pela capa. A sério.'],
  mira: ['Hello, {N}! How are you?', 'You are my best friend!', 'You are a champion! {Um campeão|Uma campeã}... é assim que se diz?'],
  mestra: ['Cada sala tem uma cor. Entra na que quiseres!', 'O exame acabou, mas as salas ficam abertas. Quem treina, cresce!', 'Um Guerreiro nunca deixa de ser aluno.'],
  outros: [['A tua sombra... mexeu-se!', 'Fica aí, por favor. Ela está a olhar para mim.', 'Isso morde?', 'Eu não tenho medo. Só estou a andar para trás.'], ['O Azrakh é tão querido! Posso fazer-lhe uma festa?', 'Ontem ele comeu a resposta do meu trabalho de casa!', 'Queres jogar connosco no recreio?', 'O Azrakh cresceu, não cresceu?'], ['Olha, {o campeão|a campeã}!', 'Foi a melhor final de sempre!', 'Um dia também vou ter uma capa assim.', 'Ensinas-me aquele golpe?']],
};
const falaAluno = q => { if (q === 'mira' && semDarian()) return 'I miss Darian! Tenho saudades do Darian. Vamos trazê-lo de volta?'; const f = J.torneio > 2 ? 2 : J.feitos.azrakh ? 1 : 0; return FALAS_A[q] ? FALAS_A[q][f] : escolhe(FALAS_A.outros[f]); };
/* O que o Azrakh diz ao comer, ao ver uma resposta errada e ao virar dragão */
const FALAS_AZ = {
  nham: ['Nham!', 'Que boa!', 'Mais uma!', 'Delícia!', 'Hmmm!', 'Outra, outra!'], erro: ['Não faz mal! Tenta outra vez.', 'Calma. Pensa devagar.', 'Quase! Eu espero.', 'Errar também ensina!'], dragao: ['Agora sim! Somos ENORMES!', 'Olha para nós! Que asas!', 'Estou contigo! Aguenta!'],
};

/* ---------- Desenhos pequenos para as perguntas ---------- */
Object.assign(FOTOS, {
  imbondeiro: ['baobab', () => { F('M-9 24 C-13 16 -14 2 -9 -7 C-6 -11 6 -11 9 -7 C14 2 13 16 9 24 C4 27 -4 27 -9 24Z', '#b98d74'); D('M3 -9.8 C6 -9.4 8 -8.6 9 -7 C14 2 13 16 9 24 C7 25.2 5 25.9 2.6 26.1 C7 14 7.6 2 3 -9.8Z', '#8f6853'); for (const [a, b] of [['M-6 -7 C-12 -12 -18 -12 -23 -9', 3.4], ['M-3 -9 C-6 -16 -12 -19 -17 -19', 3.4], ['M0 -9 V-21', 3.4], ['M3 -9 C6 -16 12 -19 17 -19', 3.4], ['M6 -7 C12 -12 18 -12 23 -9', 3.4]]) T(a, '#8f6853', b); for (const [x, y, r] of [[-24, -10, 5], [-17, -20, 5.6], [-8, -24, 5.4], [1, -24, 5.8], [10, -23, 5.4], [18, -19, 5.6], [24, -10, 5]]) E(x, y, r, r * 0.8, '#5fae4c'); d('M-4 2 V18 M2 6 V20', '#8f6853', 1.8); }],
  palanca: ['sable antelope', () => { for (const p of [-1, 1]) T(`M${p * 5} -10 C${p * 9} -22 ${p * 17} -28 ${p * 26} -23`, '#5a4a44', 4.4); for (const p of [-1, 1]) F(`M${p * 9} -6 C${p * 17} -11 ${p * 23} -8 ${p * 24} -4 C${p * 19} -1 ${p * 13} 0 ${p * 9} -1Z`, '#6b4a3a'); F('M-11 -9 C-7 -14 7 -14 11 -9 C12 2 9 14 6 22 C3 26 -3 26 -6 22 C-9 14 -12 2 -11 -9Z', '#33262a'); D('M-9.6 -6 C-7 -4 -6 4 -4.6 13 L-6.6 18 C-8.6 10 -10 2 -9.6 -6Z M9.6 -6 C7 -4 6 4 4.6 13 L6.6 18 C8.6 10 10 2 9.6 -6Z', '#ffffff'); D('M-6 17 C-3 14.6 3 14.6 6 17 L5 23 C2 25 -2 25 -5 23Z', '#ffffff'); olhinhos(0, -3, 6, 2.2); if (!passe) { for (const p of [-1, 1]) e(p * 6, -3.6, 1, 1.1, '#fff'); e(-2.4, 19, 1.2, 1.4, TINTA); e(2.4, 19, 1.2, 1.4, TINTA); } d('M-13 -20 l3 3 M-18 -23 l3 3 M13 -20 l-3 3 M18 -23 l-3 3', '#8d7a72', 1.6); }],
  welwitschia: ['welwitschia', () => { e(0, 21, 27, 5, '#e8cf94'); F('M-7 14 C-9 6 -5 3 0 3 C5 3 9 6 7 14 C5 19 -5 19 -7 14Z', '#8a6242'); for (const p of [-1, 1]) { F(`M${p * 3} 6 C${p * 9} -9 ${p * 20} -9 ${p * 27} 4 C${p * 29} 11 ${p * 27} 18 ${p * 22} 20 C${p * 25} 12 ${p * 20} 3 ${p * 14} 3 C${p * 9} 3 ${p * 6} 8 ${p * 5} 11Z`, '#6fae5a'); d(`M${p * 7} 3 C${p * 13} -4 ${p * 21} -1 ${p * 25} 9 M${p * 9} 4 C${p * 14} 0 ${p * 20} 4 ${p * 23} 14`, '#4c8a3e', 1.6); } for (const [x, y] of [[-4, 0], [4, 0], [0, -3]]) { linha(x * 0.5, 5, x, y, '#8a6242', 2); E(x, y - 3, 2.8, 4, '#e2705a'); } }],
  mucua: ['baobab fruit', () => { linha(0, -26, 0, -16, '#7a5a3a', 3); F('M0 -18 C11 -17 16 -6 15 4 C14 16 8 24 0 24 C-8 24 -14 16 -15 4 C-16 -6 -11 -17 0 -18Z', '#9a9a5c'); D('M5 -17 C13 -13 16 -4 15 4 C14 16 8 24 1 24 C9 12 11 -4 5 -17Z', '#767842'); d('M-8 -9 C-9 0 -8 10 -5 18 M-2 -14 C-3 -2 -2 10 0 20', '#767842', 1.6); grupo(13, 12, 0.3, 0.74, 0.74, () => { E(0, 0, 13, 11, '#8a6a3e'); E(0, 0, 9.6, 7.8, '#fff3dc'); for (const [x, y] of [[-4, -2], [3, -3], [0, 3], [5, 2]]) e(x, y, 1.9, 2.3, '#6b4630'); }); }],
  ginguba: ['peanut', () => { grupo(-3, -2, -0.5, 1, 1, () => { F('M-24 0 C-24 -11 -12 -13 -5 -8 C0 -5 4 -6 8 -9 C17 -14 26 -8 25 1 C24 11 13 13 7 8 C3 5 -1 5 -5 8 C-13 13 -24 10 -24 0Z', '#dba965'); D('M10 -10 C18 -13 26 -8 25 1 C24 11 13 13 7 8 C15 5 17 -4 10 -10Z', '#b8843f'); d('M-19 -4 C-15 -7 -11 -6 -8 -4 M-19 3 C-15 6 -11 5 -8 3 M9 -4 C13 -7 18 -5 20 -2 M10 3 C14 6 18 5 20 3', '#b8843f', 1.8); }); grupo(13, 16, 0.4, 1, 1, () => { E(0, 0, 8.6, 6.4, '#b5533c'); e(-2.6, -2, 2.6, 1.6, '#d98a72'); }); }],
  medalha: ['medal', () => { F('M-13 -27 H-3 L4 -6 L-5 -3Z', '#2f7fe0'); F('M13 -27 H3 L-4 -6 L5 -3Z', '#e2333f'); E(0, 9, 16, 16, '#ffd45a'); D('M5 -6 C12 -4 16 2 16 9 C16 18 9 25 1 25 C10 18 11 2 5 -6Z', '#dba528'); D('M0 0 L2.8 6 L9.4 6.7 L4.4 11 L6 17.6 L0 14 L-6 17.6 L-4.4 11 L-9.4 6.7 L-2.8 6Z', '#fff6d0'); }],
});
Object.assign(NOME_PT, { imbondeiro: 'uma árvore', palanca: 'um animal', welwitschia: 'uma planta', mucua: 'um fruto', ginguba: 'ginguba', medalha: 'uma medalha' });
/* O herói a fazer coisas, para as ordens em inglês */
const POSES = {
  corre: () => { d('M-34 -20 H-22 M-36 -12 H-24 M-33 -4 H-23', '#8d8799', 2.6); luis(1.6, { patamar: 0, anda: 1, humor: 'calmo', ox: 0.6, oy: 0, vira: 1 }); },
  salta: () => { e(0, 0, 13, 4, 'rgba(28,19,32,.3)'); d('M-18 -4 V-13 M-21.6 -10 L-18 -14 L-14.4 -10 M18 -4 V-13 M14.4 -10 L18 -14 L21.6 -10', '#8d8799', 2.6); g.save(); g.translate(0, -17); luis(1.6, { patamar: 0, anda: 0.7, humor: 'calmo', ox: 0.2, oy: -0.4, vira: 1 }); g.restore(); },
  para: () => { luis(0, { patamar: 0, anda: 0, humor: 'calmo', ox: 0.3, oy: 0, vira: 1 }); grupo(23, -31, 0, 1, 1, () => { linha(0, 8, 0, 30, '#8794aa', 3); F('M-5 -12 H5 L12 -5 V5 L5 12 H-5 L-12 5 V-5Z', '#d3243f'); D('M-6 -2.4 H6 V2.4 H-6Z', '#ffffff'); }); },
  dorme: () => { g.save(); g.translate(14, -7); g.rotate(-1.42); luis(0, { patamar: 0, anda: 0, humor: 'dorme', ox: 0, oy: 0, vira: 1 }); g.restore(); if (!passe) { g.fillStyle = '#6f56a4'; g.font = '800 15px Grenze, Georgia, serif'; g.fillText('Z', 4, -40); g.font = '800 11px Grenze, Georgia, serif'; g.fillText('z', 16, -50); } },
  luta: () => luis(1.6, { patamar: 0, anda: 0.4, humor: 'raiva', ox: 0.6, oy: 0, vira: 1, espada: LAMINAS[0], golpe: 1.1 }),
  come: () => { luis(0, { patamar: 0, anda: 0, humor: 'calmo', ox: 0.5, oy: 0.4, vira: 1 }); grupo(17, -23, 0, 0.5, 0.5, FOTOS.pao[1]); },
};
const quadroE = (fn, esc, x, y, w, h, cls) => { const c = elem('canvas', cls || ''); c.width = w; c.height = h; pintaEm(c, fn, esc, x, y); return c; };
const borrao = c => svg('0 0 48 48', `<path d="M24 3 C38 2 47 12 45 25 C44 38 35 46 23 45 C10 45 2 36 3 24 C3 11 12 4 24 3Z" fill="${c}" stroke="#1c1320" stroke-width="3.4"/><path d="M12 17 C14 12 18 10 22 10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>`, 'borraoE');
/* Bolinhas em caixas de dez: as do primeiro número e as do segundo; a subtrair, as que saem ficam riscadas */
function caixasDez(a, b, tipo) {
  const tot = tipo === '−' ? a : a + b, n = Math.ceil(tot / 10); let q = ''; for (let k = 0; k < n; k++) q += `<rect x="${k * 122 + 2}" y="2" width="114" height="50" rx="8" fill="#e9e2f5" stroke="#1c1320" stroke-width="3"/>`;
  for (let i = 0; i < tot; i++) { const x = (i / 10 | 0) * 122 + 14 + (i % 5) * 22.4, y = i % 10 < 5 ? 15 : 39, sai = tipo === '−' && i >= a - b; q += `<circle cx="${x + 1}" cy="${y}" r="8.6" fill="${tipo !== '−' && i >= a ? '#ff8a2a' : '#17a99b'}" stroke="#1c1320" stroke-width="2.4"${sai ? ' opacity=".3"' : ''}/>`; if (sai) q += `<path d="M${x - 6} ${y - 7} l14 14 M${x + 8} ${y - 7} l-14 14" stroke="#d3243f" stroke-width="3.4" stroke-linecap="round"/>`; }
  return svg(`0 0 ${n * 122 - 2} 54`, q, 'dezE');
}
const retratoE = (fn, o, esc) => quadroE(() => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o }), esc || 2.3, 75, 150, 150, 160);
/* Passa a descrição de um desenho (ver 1g) a uma coisa que se pode pôr na página */
function desenhoQ(q) {
  if (q.band) return elem('span', '', bandeira(q.band)); if (q.quem) return retratoE(gente, { quem: q.quem }, 2.2); if (q.cor) return elem('span', 'corE', borrao(q.cor)); if (q.pose) return quadroE(POSES[q.pose], 2.15, 75, 142, 150, 160); return foto(q.foto, 'fotoE', 150);
}
function topoQ(P) {
  const z9 = topoLicao(P); if (z9) return z9; const q = P.topo, cx = elem('div', 'topoAula'), ouvir = txt => { if (temVoz()) cx.append(botaoOuvir(txt)); }; if (!q) return null; if (typeof q === 'string') return elem('p', 'adivinha', q);
  if (q.fotos) { cx.className = 'gruposE'; q.fotos.forEach(([k, n], i) => { if (i) cx.append(elem('b', 'maisE', '+')); const g2 = elem('div', 'montinho'); g2.style.setProperty('--n', Math.min(n, q.fotos.length > 1 ? 3 : 5)); for (let j = 0; j < n; j++) g2.append(foto(k, 'fotoN', 90)); cx.append(g2); }); return cx; }
  if (q.conta) { cx.className = 'contaQ'; cx.append(elem('b', q.conta.length > 12 ? 'comprida' : '', q.conta)); if (q.dez) cx.append(elem('div', '', caixasDez(...q.dez))); return cx; }
  if (q.cor) { cx.append(elem('span', 'corE grande', borrao(q.cor))); return cx; }
  if (q.fala) { cx.append(elem('b', 'palavraE' + (q.fala.length > 11 ? ' frase' : ''), q.fala)); if (!q.calada) ouvir(q.fala); return cx; }
  if (q.mira) { cx.className = 'topoAula conversaE'; cx.append(retratoE(mira, { acena: 1 }, 2.15), elem('p', 'balaoE', q.mira)); ouvir(q.mira); if (q.bolo) cx.append(quadroE(() => boloVelas(q.bolo), 2.3, 120, 118, 240, 150, 'boloE')); return cx; }
  if (q.foto) { cx.append(foto(q.foto, 'fotoE', 190)); return cx; } return null;
}
function boloVelas(n) {
  F('M-44 8 V-14 C-44 -20 44 -20 44 -14 V8 C36 15 -36 15 -44 8Z', '#ff9ac0'); D('M20 -17.6 C34 -17 44 -16 44 -14 V8 C39 12 30 13 20 13.4Z', '#e06a9a'); D('M-44 -14 C-44 -20 44 -20 44 -14 C44 -9 38 -10 36 -5 C34 -1 28 -2 27 -7 C24 -11 18 -9 17 -4 C15 1 8 0 7 -5 C5 -10 -2 -9 -3 -4 C-5 2 -12 1 -13 -5 C-15 -10 -21 -9 -22 -4 C-24 0 -30 -1 -31 -6 C-34 -11 -44 -8 -44 -14Z', '#fff6ea');
  for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) : 0.5, x = -36 + f * 72, y = -17 - (i % 2 ? 2.4 : 0); linha(x, y, x, y - 12, ['#5fc0f5', '#ffd23c', '#8fe05a'][i % 3], 4); if (!passe) { D(`M${x} ${y - 22} C${x + 4} ${y - 17} ${x + 3} ${y - 12.6} ${x} ${y - 12.6} C${x - 3} ${y - 12.6} ${x - 4} ${y - 17} ${x} ${y - 22}Z`, '#ff8a1f'); e(x, y - 14.6, 1.4, 2.4, '#fff3a8'); } }
}

/* ---------- As aulas: perguntas que sobem e descem de dificuldade conforme se responde ----------
   op = { h, pergunta, rondas, max, voz, rival } ; rival = { nome, fn, o, plano } para o duelo de cabeça */
Object.assign(ENIGMAS, {
  aula: { nome: 'A aula', texto: '', rondas: (gr, op) => op.rondas || 4, faz(mesa, gr, api, q) {
    const op = q.op, R = op.rival; q.g = q.g === undefined ? gr : q.g; q.usadas = q.usadas || []; const P = op.pergunta(lim(q.g, 0, op.max === undefined ? 2 : op.max), api.ronda, q.usadas); $('eTexto').textContent = cola(adapta(P.diz)); if (R) placarE(mesa, q);
    if (P.voz && !P.calada && temVoz() && !Voz.auto && Som.ligado) api.depois(420, () => falaEn(P.voz));
    const sobe = certo => { q.g = lim(q.g + (certo ? 1 : -1), 0, op.max === undefined ? 2 : op.max); if (certo) acertou(P.h || op.h); else afina(P.h || op.h, false); };
    const api2 = { ...api, certo() { if (!api.vale() || q.feita) return; sobe(true); if (R) contaD(q, true); api.certo(P.sim); }, outra(porque) { if (!api.vale() || q.feita) return; sobe(false); if (!R) { api.outra(porque); return; } contaD(q, false); q.feita = true; q.erros = (q.erros || 0) + 1; Som.toca('nao'); q.ronda++; avisoE(porque, 'Seguinte', () => { q.feita = false; if (q.ronda >= q.rondas) fimE(true); else novaRondaE(true); }); } };
    return opcoesE(mesa, api2, topoQ(P), P.ops.map(o => (typeof o === 'string' ? o : desenhoQ(o))), P.certa, P.porque, P.cls);
  } },
  natureza: { nome: 'Animais e Plantas de Angola', texto: 'Escolhe a resposta certa.', rondas: 4, faz(mesa, gr, api, q) {
    q.usadas = q.usadas || []; const P = perguntaNatureza(gr, api.ronda, q.usadas); $('eTexto').textContent = cola(P.diz); return opcoesE(mesa, api, topoQ(P), P.ops, P.certa, P.porque, P.cls);
  } },
});
HAB_JOGO.natureza = 'cultura';
/* O placar do duelo: as duas caras e uma bolinha por pergunta */
function placarE(mesa, q) {
  const R = q.op.rival, cx = elem('div', 'placarE'), lado = (fn, o, nome, l) => { const s = elem('span', ''); s.append(quadroE(() => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o }), 1.5, 46, 100, 92, 92), elem('b', '', nome), elem('em', '', String(l.filter(Boolean).length)), elem('i', '', Array.from({ length: q.rondas }, (_, k) => `<u class="${k < l.length ? (l[k] ? 'sim' : 'nao') : ''}"></u>`).join(''))); return s; };
  q.meus = q.meus || []; q.deles = q.deles || []; cx.append(lado(luis, { patamar: patamar(), rei: J.rei }, meuNome().length > 9 ? meuNome().split(' ')[0] : meuNome(), q.meus), lado(R.fn, R.o, R.nome, q.deles)); mesa.append(cx);
}
/* Os dois respondem ao mesmo tempo. Se no fim estiverem empatados, há mais uma pergunta */
function contaD(q, certo) {
  const k = q.meus.length, R = q.op.rival, soma = l => l.filter(Boolean).length; q.meus.push(certo); q.deles.push(k < R.plano.length ? R.plano[k] : Math.random() < 0.4); if (k + 1 >= q.rondas && soma(q.meus) === soma(q.deles) && q.rondas < 10) q.rondas++;
  const p = $('eMesa').querySelector('.placarE'); if (p) [...p.querySelectorAll('span')].forEach((s, i) => { const l = i ? q.deles : q.meus; s.querySelector('em').textContent = soma(l); const u = s.querySelectorAll('u')[k]; if (u) u.className = l[k] ? 'sim' : 'nao'; });
}
