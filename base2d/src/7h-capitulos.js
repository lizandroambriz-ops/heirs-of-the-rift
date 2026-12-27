/* =====================================================================
   7h. OS CAPÍTULOS 5 A 20: quem fala e o que diz
   Para mudar uma conversa, basta mudar o texto aqui.
   Nos textos, {N} é o jogador, {V} é a aldeia e {o|a} é rapaz ou rapariga.
   ===================================================================== */
Object.assign(VOZES, {
  pedraG: { nome: 'Guardião de Pedra', fn: guardiaoP, esc: 1.5, tom: 70, o: () => ({ quem: 'g0', humor: 'calmo' }) },
  golias2: { nome: 'Golito', fn: quemC, esc: 2.3, tom: 240, o: () => ({ quem: 'golias2' }) },
});
/* O que dizem a Mira, quando está na aldeia, e o Darian */
FALAS.mira = ['', 'Hello, {N}! Fresh fruit, today only!', 'It is a beautiful day!', 'Be careful out there, my friend.', 'You are very brave, {N}!', 'I am proud of you!', 'The sea is calm today. Let us go fishing!', 'I can see your dragons from my shop!', 'You did it! You saved us all!'];
FALAS.darian = ['', '', '', '', '', 'Um dia destes, corremos outra vez na pista do Golias?', '', '', 'Obrigado por não teres desistido de mim.'];

/* O que se diz ao entrar pela primeira vez na fenda de cada capítulo */
GUIAO.entraCap = {
  6: [['darian', 'Brrr! Que frio. Se quiseres companhia, escolhe-me na mochila.'], ['mira', 'It is very cold! Put on your coat!'], ['luis', 'Ela disse: está muito frio, veste o casaco.'], ['azrakh', 'Cheira-me a gelo... e à tabuada do cinco!']],
  7: [['azrakh', 'Que calorzinho bom! Cheira a lava e a contas.'], ['mira', 'Fire is hot. Ice is cold.'], ['luis', 'Quente e frio: são contrários! Boa, Mira.'], ['darian', 'Menos conversa e mais martelo. Vamos!']],
};

/* ---------- Para quem já jogava antes de haver 20 capítulos ---------- */
GUIAO.livroNovo = [['mestra', '{N}, o livro da tua história cresceu! Agora tem vinte capítulos.'], ['mestra', 'Há capítulos novos pelo meio. Não existiam quando lá passaste, mas podes jogá-los quando quiseres.'], ['azrakh', 'Mais capítulos? Mais respostas para comer!']];

GUIAO.faltaAcaLivro = [['guarda', 'Espera, {N}! Para o que aí vem, não podes ir sozinh{o|a}.'], ['mestra', 'Vem primeiro fazer o exame da Academia. É lá que vais conhecer os teus companheiros!']];

/* ---------- Capítulo 5: A Aldeia de Pé ---------- */
Object.assign(GUIAO, {
  cap5: () => [
    ...(J.torneio > 2 ? [['ferreira', 'Olhem quem voltou! E com uma capa de campe{ão|ã}!'], ['avo', 'A capa é linda, {meu filho|minha filha}. Mas uma capa não enche a barriga de ninguém.']] : [['ferreira', 'Olhem quem é ele! {O nosso herói|A nossa heroína}!'], ['avo', 'As flores são lindas, {meu filho|minha filha}. Mas flores não enchem a barriga de ninguém.']]),
    ['guarda', 'E há pior. Os bandidos ouviram falar das nossas colheitas. Vão atacar os quatro portões!'], ['luis', 'Então, primeiro, pomos a aldeia de pé. E depois defendemo-la, todos juntos!'],
    ['darian', 'Eu ajudo na parte de bater. A parte de pensar é contigo.'], ['mestra', 'Quatro pessoas precisam de ti: a Avó Kiesse, o Tomás, a Mira e o Guarda. Vai pela ordem que quiseres.'],
  ],
  tarefa: {
    avo: [['avo', 'Um campo não se faz à pressa. Cada coisa tem a sua vez! Ajudas-me a pôr o plano por ordem?']],
    padeiro: [['padeiro', 'Hoje abre o mercado, e vem gente de todo o lado! Eu troco-me todo com os preços e com os trocos. Ficas comigo na banca?']],
    mira: [['mira', 'Welcome to my shop! What do you want to buy?'], ['luis', 'A Mira abriu uma loja! E ela só fala inglês. Vamos às compras.']],
    guarda: [['guarda', 'Quando o sino tocar, vou gritar de que lado vêm: norte, sul, leste ou oeste.'], ['guarda', 'Quem não souber os pontos cardeais corre para o portão errado! Vamos lá treinar.']],
  },
  tarefaFim: {
    avo: [['avo', 'Cavar, semear, regar, colher. Quem planeia não se cansa a dobrar! Toma sementes para a horta.']], padeiro: [['padeiro', 'Nem uma moeda a mais, nem uma a menos! Toma: é a tua parte do dia.']],
    mira: [['mira', 'Thank you for shopping! Here is a gift for you.'], ['luis', 'Gift quer dizer presente!']], guarda: [['guarda', 'Muito bem! Virado para norte, tenho o leste à direita. Já não me engano!'], ['guarda', 'E mandei arranjar a muralha. Assim aguenta mais.']],
  },
  tarefaNao: [['', 'Não faz mal. Podes voltar quando quiseres.']],
  quatro: [['guarda', 'O sino! {N}, eles estão a chegar!'], ['guarda', 'São quatro grupos, um por cada portão. Eu grito o lado, e tu corres para lá!'], ['darian', 'Deixem um ou dois para mim!'], ['luis', 'Pela nossa aldeia!']],
  quatroFim: [
    ['guarda', 'Quatro portões, quatro grupos... e a aldeia continua de pé!'], ['padeiro', 'Pão quente para toda a gente!'], ['mestra', 'Vês, {N}? Não foi só a espada. Foi o plano, foram as contas, foram as palavras, e foi saber onde fica o norte.'],
    ['azrakh', 'E foram as respostas! Que respostas tão saborosas!'], ['guarda', 'O caminho para a Fenda do Gelo está livre. Mas cuidado: mora lá alguém que nunca falha um tiro.'],
  ],
  falta5: [['guarda', 'Espera, {N}! Vêm aí bandidos, e a aldeia ainda não está pronta.'], ['guarda', 'Segue as setas amarelas. Há pessoas a precisar de ti!']],
  falta5b: [['guarda', 'Alto, {N}! Os bandidos estão a chegar. Fala comigo quando estiveres pront{o|a} para defender os portões.']],
});

/* ---------- Depois da Fenda do Fogo: o portão do castelo só deixa entrar Guardiões ---------- */
GUIAO.regresso3v = [
  ['ferreira', 'Abriu-se outra fenda. É o castelo do Barão!'], ['guarda', 'Fui espreitar. O portão tem umas letras antigas. Dizem: SÓ ENTRAM GUARDIÕES.'], ['luis', 'E como é que alguém se torna Guardião?'],
  ['mestra', 'Há uma prova muito antiga, nas ruínas por baixo da Academia. Mas ninguém a pode fazer sozinho: são precisos três.'], ['darian', 'Três? Eu, tu e a Mira! Que equipa!'], ['menina', 'Trazes a Inês de volta? Promete!'], ['luis', 'Prometo.'],
];

/* ---------- Capítulo 8: A Prova dos Guardiões ---------- */
Object.assign(GUIAO, {
  falta8: [['guarda', 'O portão do castelo não se abre, {N}. Diz lá: SÓ ENTRAM GUARDIÕES.'], ['guarda', 'Faz primeiro a Prova dos Guardiões, com o Darian e com a Mira. O caminho é pela Academia, ou pelo mapa.']],
  coliseu: [
    ['mestra', 'Bem-vindos ao Grande Coliseu! Só a melhor equipa pode descer às ruínas dos Guardiões.'], ['mestra', 'É um torneio de três contra três. Primeiro a luta, e depois as pistas para três. Quem não fala com a equipa perde.'],
    ['darian', 'Falar? Eu bato, e pronto.'], ['mira', 'We are a team! Together!'], ['luis', 'Juntos! Foi o que ela disse.'],
  ],
  equipaAntes: [() => [['c0', 'Nós somos os Relâmpagos! Quando derem por nós, já passámos!'], ['darian', 'Então levam com o martelo à passagem.']], () => [['c3', 'Nós somos os Rochedos. Ninguém nos empurra!'], ['golias2', 'GOLITO TAMBÉM QUER PIPOCAS!'], ['luis', 'És da família do Golias?'], ['golias2', 'GOLITO É O MAIS PEQUENINO DA FAMÍLIA!']]],
  equipaLuta: [() => [['c0', 'Uau! Vocês os três parecem um só.'], ['mestra', 'Ganharam a luta. Agora, as pistas para três!']], () => [['c4', 'Até as rochas se cansam. Parabéns!'], ['mestra', 'Falta a cabeça. Cada um vê uma pista diferente: juntem as três!']]],
  equipaFim: [() => [['mira', 'Good job, team!'], ['darian', 'As pistas foram uma seca. Mas a luta foi boa!']], () => [['mestra', 'Temos equipa! {N}, Darian e Mira: a porta das ruínas está aberta para vocês.'], ['azrakh', 'Cheira-me a pó... e a perguntas muito, muito antigas. Nham!']]],
  sala: [
    [['', 'Por baixo da Academia havia uma escada. Há cem anos que ninguém descia por ali.'], ['mira', 'Look! Three eyes on the door.'], ['luis', 'Três olhos, e três buracos na parede. Um para cada um de nós.'], ['darian', 'Eu só vejo uma pedra com desenhos. Onde é que se bate?'], ['luis', 'Não se bate, Darian. Cada um diz o que vê, e descobrimos juntos.']],
    [['luis', 'Um relógio enorme, no chão!'], ['mira', 'What time is it?'], ['darian', 'É hora de sair daqui. Isto é uma seca.'], ['azrakh', 'Vai para o meio! Pisa primeiro a pedra das horas e, depois, a pedra dos minutos.']],
    [['', 'Quatro estátuas olhavam para eles: um faraó, uma deusa grega e dois reis do Congo.'], ['luis', 'Elas fazem perguntas. Temos de saber quem foram!'], ['darian', 'Perguntas, perguntas, sempre perguntas! Isto é para quem não tem força.'], ['mira', 'Wait, Darian. Wait!']],
    [['', 'Caíram na sala mais funda das ruínas. Não se via nada.'], ['darian', 'Desculpa... Eu só queria ajudar.'], ['luis', 'Estás bem? Então está tudo bem. Mira! Onde estás?'], ['mira', 'I am up here! I have a lantern. I can see the way!'], ['luis', 'Ela vê o caminho lá de cima. Vou fazer o que ela disser!'], ['mira', 'Listen to me. Go slowly!']],
    [['', 'No fim do corredor, três estátuas abriram os olhos.'], ['pedraG', 'HÁ CEM ANOS QUE NINGUÉM CHEGAVA AQUI.'], ['pedraG', 'FORÇA, CABEÇA E AMIGOS. MOSTREM-NOS AS TRÊS COISAS!'], ['mira', 'We are ready!'], ['darian', 'Finalmente! Esta é a minha parte!']],
  ],
  salaFim8: [
    [['darian', 'Funcionou! Mas demorou tanto...'], ['mira', 'Good job, team!']], [['', 'As pedras rodaram, e a porta abriu-se com um estrondo.'], ['darian', 'Mais uma porta? Quantas são?!']],
    [['darian', 'CHEGA! Estou farto de pensar. Eu abro isto à minha maneira!'], ['luis', 'Darian, não! Espera!'], ['', 'O martelo bateu na parede. As estátuas tremeram, e o chão abriu-se.'], ['mira', 'Look out!']],
    [['mira', 'You did it! Well done!'], ['luis', 'Foste tu, Mira. Eu só ouvi.'], ['darian', 'Ela salvou-nos. Só com palavras...']],
  ],
  guardioes: [
    ['pedraG', 'PASSARAM. A FORÇA SEM CABEÇA PARTE PAREDES. A FORÇA COM CABEÇA ABRE PORTAS.'], ['pedraG', 'RECEBE A MEDALHA DOS GUARDIÕES, {N}. ELA ABRE O PORTÃO DO CASTELO.'], ['darian', 'E eu? Eu também lutei!'], ['pedraG', 'TU QUISESTE PARTIR A PORTA. AINDA NÃO ESTÁS PRONTO.'],
    ['', 'O Darian não disse nada. Virou as costas e foi-se embora sozinho.'], ['azrakh', 'Ele está triste. E zangado. Cheira a fumo...'],
  ],
});
