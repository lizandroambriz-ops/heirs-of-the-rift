/* =====================================================================
   7e. AS MISSÕES E AS CONVERSAS DOS VIZINHOS
   Para mudar o que alguém pede ou diz, basta mudar o texto aqui.
   ===================================================================== */
const pessoaV = (nome, quem, tom, esc) => ({ nome, fn: gente, esc: esc || 2.45, tom, o: () => ({ quem }) });
Object.assign(VOZES, {
  avo: pessoaV('Avó Kiesse', 'avo', 330), padeiro: pessoaV('Tomás, o padeiro', 'padeiro', 210), kiala: pessoaV('Senhor Kiala', 'kiala', 160), nzinga: pessoaV('Professora Nzinga', 'nzinga', 380),
  cacador: pessoaV('Nuno, o caçador', 'cacador', 220), marinheira: pessoaV('Rosa, a marinheira', 'marinheira', 370), gigante: pessoaV('Golias', 'gigante', 105, 2.2), soldado: pessoaV('Soldado', 'soldado', 230),
});

/* pede = quando oferece a missão; meio = quando ainda falta; fim = quando está feita */
const FALAS_M = {
  horta: {
    pede: [['avo', '{N}, {meu filho|minha filha}! Guardei estas sementes durante anos. Ainda servem!'], ['luis', 'Avó Kiesse! Mas a terra está toda seca...'], ['avo', 'A terra só precisa de alguém que acredite nela. Fiz cinco canteiros aqui ao lado. Passa por cima do milho maduro para o colher, e carrega em SEMEAR para plantar mais.']],
    meio: [['avo', 'Semeia, espera e colhe! Depois da colheita, a terra fica vazia: é preciso semear outra vez.']], fim: [['avo', 'Olha para isto! Milho dourado! O teu avô ia ficar tão orgulhoso.'], ['avo', 'Deixa a horta comigo. Comigo, tudo cresce mais depressa.']],
  },
  pao: {
    pede: [['padeiro', 'O forno está frio há meses. Sem milho não há farinha, e sem farinha não há pão!'], ['luis', 'De quanto milho precisas?'], ['padeiro', 'Cinco milhos chegam para começar. A vila inteira vai acordar com cheiro a pão quente!']],
    meio: [['padeiro', 'Já tens os cinco milhos? O forno está à espera!']], fim: [['padeiro', 'Cinco milhos! Agora é amassar, esperar e... cheira-te? É pão!'], ['padeiro', 'A partir de hoje, faço pão todos os dias para ti e para a vila.']],
  },
  desenho: {
    pede: [['menina', 'Buáá! O vento partiu o meu desenho aos bocadinhos!'], ['luis', 'Não chores, Bia. Vamos montá-lo outra vez.'], ['menina', 'A sério? Eu apanhei as peças todas. Ajudas-me?']],
    meio: [['menina', 'Montamos o desenho agora?']], fim: [['menina', 'Ficou ainda mais bonito! És {o melhor amigo|a melhor amiga} do mundo!'], ['menina', 'Sabes, eu ando sempre a olhar para o chão. Se vir moedas perdidas, são para ti!']],
  },
  cabras: {
    pede: [['kiala', 'Ai, ai, ai! Os bandidos partiram a cerca e as minhas três cabras fugiram!'], ['luis', 'Para onde é que elas foram?'], ['kiala', 'Andam por aí, à volta da vila. Elas são teimosas, mas gostam de ti. Chega perto e elas voltam para casa.']],
    meio: [['kiala', 'Ouves? Béééé! Ainda anda por aí alguma cabra.']], fim: [['kiala', 'As minhas meninas! Todas em casa! Obrigado, {rapaz|rapariga}.'], ['kiala', 'Fiz uma quinta nova para ti. Toma uma cabra e duas galinhas. Os animais comem milho e dão ovos, leite e carne.'], ['kiala', 'Eu trato deles. Tu só tens de vir buscar o que eles dão.']],
  },
  aula: {
    pede: [['nzinga', 'Bom dia! Eu sou a Professora Nzinga. Uma espada forte não chega: é preciso uma cabeça forte.'], ['luis', 'Eu já faço contas a lutar!'], ['nzinga', 'Então mostra-me. Vence três jogos na minha escola, cada um de uma disciplina diferente.']],
    meio: [['nzinga', 'Escolhe disciplinas diferentes: matemática, inglês, lógica... Quanto mais variado, melhor!']], fim: [['nzinga', 'Excelente! Very good! Aprendes depressa.'], ['nzinga', 'Fico a dar aulas nesta vila. E a ti, cada jogo vai render mais moedas.']],
  },
  soldados: {
    pede: [['guarda', 'Sozinho não guardo a vila inteira, {rapaz|rapariga}. Já não tenho vinte anos.'], ['luis', 'E se tivéssemos soldados?'], ['guarda', 'Constrói o quartel e recruta três. Mas não te esqueças: um soldado com fome não luta. Tens de encher o celeiro!']],
    meio: [['guarda', 'O quartel fica a leste. Precisamos de três soldados.']], fim: [['guarda', 'Sentido! Direita, volver! Olha para eles, que orgulho!'], ['guarda', 'Vou treiná-los eu mesmo. Quando os bandidos vierem, vão ter uma surpresa.']],
  },
  caca: {
    pede: [['cacador', 'Psst. Baixa a voz. Os monstros estão a comer a caça toda.'], ['luis', 'E o que queres que eu faça?'], ['cacador', 'Vence quinze inimigos, onde quiseres. Depois já consigo caçar em paz.']],
    meio: [['cacador', 'Ainda oiço passos pesados na floresta. Continua!']], fim: [['cacador', 'Silêncio... Os pássaros voltaram a cantar. Bom trabalho.'], ['cacador', 'Vou trazer carne para a vila. E se quiseres companhia nas fendas, o meu arco vai contigo.']],
  },
  perolas: {
    pede: [['marinheira', 'O meu barco naufragou numa fenda! Perdi quatro pérolas, as mais bonitas dos sete mares.'], ['luis', 'Numa fenda? Eu passo por lá.'], ['marinheira', 'Então abre bem os olhos. Elas brilham! Se já fechaste as fendas, podes voltar a explorá-las.']],
    meio: [['marinheira', 'As pérolas estão espalhadas pelas fendas. Segue a seta branca!']], fim: [['marinheira', 'As minhas quatro pérolas! Marinheir{o|a}, tens olhos de falcão!'], ['marinheira', 'Fico contigo. Trago peixe fresco e a minha espada, quando precisares.']],
  },
  arena: {
    pede: [['gigante', 'GOLIAS GOSTA DE FORTES! Só trabalho para quem me vencer.'], ['luis', 'Na arena, então.'], ['gigante', 'NA ARENA! Vence todos até chegares a mim. E eu não facilito!']],
    meio: [['gigante', 'GOLIAS ESPERA NA ARENA!']], fim: [['gigante', 'TU VENCESTE GOLIAS! Agora Golias é teu amigo!'], ['gigante', 'Golias carrega pedras. As obras ficam mais baratas. E Golias também bate em monstros!']],
  },
  ferro: {
    pede: [['ferreira', 'Quero abrir uma loja de armas como nunca se viu. Mas falta-me ferro das fendas.'], ['luis', 'Isso há nas fendas?'], ['ferreira', 'Há! É ferro que caiu do céu. Traz-me quatro pedaços e faço-te preços de amigo.']],
    meio: [['ferreira', 'O ferro das fendas é azul-escuro e brilha um pouco. Procura bem!']], fim: [['ferreira', 'Isto sim, é ferro! Ouve como canta debaixo do martelo!'], ['ferreira', 'Na Casa das Armas, pagas menos do que toda a gente. Palavra de ferreira.']],
  },
  bolo: {
    pede: [['mestra', 'Aconteceu uma coisa terrível! Alguém comeu o meu bolo de laranja!'], ['luis', 'E a Mestra não viu quem foi?'], ['mestra', 'Só encontrei pistas. Tu, que resolves enigmas, descobres isto num instante.']],
    meio: [['mestra', 'Vamos ver as pistas?']], fim: [['mestra', 'Então foi esse malandro! Vai ter de me fazer dois bolos novos.'], ['mestra', 'Um bom detetive não adivinha: elimina quem não pode ser. É lógica pura!']],
  },
  carta: {
    pede: [['princesa', '{N}, chegou uma carta do palácio... mas está em inglês! E eu só sei português e francês.'], ['luis', 'A Professora Nzinga ensinou-me umas coisas. Deixa ver!'], ['princesa', 'Lemos juntos? Tu dizes-me o que quer dizer.']],
    meio: [['princesa', 'Vamos ler a carta em inglês?']], fim: [['princesa', 'Conseguiste ler tudo! Eles mandam cumprimentos... e dizem que esta vila precisa de {um rei|uma rainha}.'], ['luis', '{Um rei|Uma rainha}? Quem?'], ['princesa', 'Olha para o espelho, tont{o|a}.']],
  },
  jantar: {
    pede: [['mae', 'Filh{o|a}, hoje jantamos todos juntos, como antigamente!'], ['luis', 'O que precisas, mãe?'], ['mae', 'Dois pedaços de carne, duas mandiocas e três tomates. O funge fica por minha conta.']],
    meio: [['mae', 'Dois pedaços de carne, duas mandiocas e três tomates. Já tens tudo?']], fim: [['mae', 'Lavem as mãos! Todos à mesa!'], ['', 'Nessa noite, a família jantou junta outra vez. E ninguém quis ir para a cama.'], ['mae', 'Tinha tantas saudades disto. Obrigada, filh{o|a}.']],
  },
  campo: {
    pede: [['avo', 'Ai, as minhas costas! Semear, colher, carregar... É trabalho a mais para uma avó só.'], ['luis', 'E se contratássemos pessoas da aldeia?'], ['avo', 'Isso é que é pensar! Vai à Casa do Povo e contrata duas. Elas trabalham mesmo quando estás fora.']],
    meio: [['avo', 'Na Casa do Povo há sempre alguém à procura de trabalho.']], fim: [['avo', 'Olha para eles, sempre de um lado para o outro! O campo nunca mais dorme.'], ['avo', 'Milho semeado, milho colhido, milho vendido. É assim que uma aldeia cresce!']],
  },
  lar: {
    pede: [['mestra', 'Chegou uma família com três crianças, a fugir dos bandidos. Mas não há camas para todos.'], ['luis', 'Então temos de fazer uma casa nova!'], ['mestra', 'Boa resposta. Fala com o povo, na Casa do Povo, e escolhe Construir.']],
    meio: [['mestra', 'A família ainda está à espera de uma casa.']], fim: [['mestra', 'Já têm um teto, três camas e uma janela com flores. Sabes o que isso vale?'], ['mestra', 'Uma aldeia não é feita de pedras. É feita de pessoas.']],
  },
  torres: {
    pede: [['guarda', 'Presta atenção! Os bandidos já não vêm só do sul. Vêm do norte, do leste e do oeste!'], ['luis', 'Então precisamos de alguém a vigiar cada lado.'], ['guarda', 'Exato. Contrata um arqueiro para cada um dos quatro lados. Não deixes nenhum sem ninguém!']],
    meio: [['guarda', 'Norte, sul, leste e oeste. Algum lado ainda não tem arqueiro.']], fim: [['guarda', 'Quatro lados, quatro arqueiros. Assim já consigo dormir a sesta... quer dizer, vigiar!'], ['guarda', 'Lembra-te: uma fortaleza é tão forte como o seu lado mais fraco.']],
  },
  cuida: {
    pede: [['menina', 'Sabes, há pessoas que precisam de ajuda e têm vergonha de pedir.'], ['luis', 'Como é que eu sei quem são?'], ['menina', 'Olha por cima da cabeça delas! Um balão branco quer dizer que precisam de alguma coisa. Ajuda cinco!']],
    meio: [['menina', 'Procura os balões brancos. Ainda há gente à espera!']], fim: [['menina', 'Ajudaste cinco pessoas! Uma delas deu-me um rebuçado para ti. Mas eu comi-o.'], ['menina', 'Quando eu for grande, quero cuidar das pessoas como tu!']],
  },
  festa: {
    pede: [['padeiro', 'Tanto trabalho, tanto trabalho... e nem uma festa! O povo também precisa de rir.'], ['luis', 'Gosto da ideia! O que é preciso?'], ['padeiro', 'Umas moedas e comida no celeiro. Marca a festa na Casa do Povo. A música fica por nossa conta!']],
    meio: [['padeiro', 'E a festa? Já tenho a massa do bolo a levedar!']], fim: [['padeiro', 'Que noite! O Golias dançou e só partiu duas mesas.'], ['padeiro', 'Gente alegre trabalha melhor. Nunca te esqueças disso!']],
  },
  espada: {
    pede: [['pai', 'Quando os dragões vieram, a nossa muralha era de paus. Nunca mais, filh{o|a}.'], ['luis', 'Uma muralha de pedra, então.'], ['pai', 'Isso mesmo. Leva a muralha até ao nível três, e ninguém volta a levar família nenhuma desta vila.']],
    meio: [['pai', 'A muralha tem de chegar ao nível três.']], fim: [['pai', 'Olha para ela, filh{o|a}. Pedra sobre pedra. Assim, sim.'], ['pai', 'Eu guardei esta vila com uma espada. Tu guardas com uma vila inteira.']],
  },
};
const META_M = id => { const [t, q, n] = MISSOES[id].alvo; return { colhe: () => `Colhe ${quantos(q, n)}`, entrega: () => (q === 'jantar' ? `Junta ${Object.keys(JANTAR).map(b => quantos(b, JANTAR[b])).join(', ').replace(/, ([^,]*)$/, ' e $1')}` : `Junta ${quantos(q, n)} no celeiro`), jogo: () => (q === 'escola' ? `Vence jogos de ${n > 3 ? 'cinco' : 'três'} disciplinas na escola` : `Resolve: ${ENIGMAS[q].nome}`), vence: () => `Vence ${n} inimigos`, acha: () => `Encontra ${n} ${NOME_ACHADO[q][1]} nas fendas`, arena: () => 'Vence o Golias na arena', tropa: () => `Recruta ${n} soldados no quartel`, cabras: () => 'Encontra as três cabras à volta da vila', obra: () => `Leva a ${OBRAS[q].nome.toLowerCase()} ao nível ${n}`, trabV: () => `Contrata ${n} trabalhadores na Casa do Povo`, casas: () => 'Faz uma casa nova, na Casa do Povo', torres: () => 'Contrata um arqueiro para cada um dos quatro lados', cuida: () => `Ajuda ${n} pessoas que tenham um balão branco`, festa: () => 'Faz uma festa, na Casa do Povo' }[t](); };

/* ---------- O que dizem no dia a dia, conforme as fendas fechadas ---------- */
Object.assign(FALAS, {
  avo: ['Planta, espera e colhe. A paciência também é uma arma.', 'Já comeste? {Um herói|Uma heroína} de barriga vazia não vence ninguém!', 'O feijão demora mais, mas enche mais a barriga.', 'A mandioca é a que dá mais. Vale a pena esperar.', 'Quando eras pequen{o|a}, comias a terra dos meus canteiros!', 'Agora sim, a vila cheira a comida boa.'],
  padeiro: ['Pão quentinho! Leva um para a viagem!', 'O segredo do pão é esperar que cresça. Com as pessoas é igual.', 'Os soldados comem mais do que eu consigo cozer!', 'Fiz um pão em forma de dragão. Ficou parecido com uma batata.', 'Leva pão. Lá em cima não há padarias.', 'Estou a preparar um bolo gigante. É surpresa. Ups!'],
  kiala: ['As galinhas não gostam de barulho. E eu também não.', 'Os animais comem milho. Sem milho, não há ovos.', 'A vaca Mimosa sorriu para mim. Juro!', 'Quem trata bem dos animais, trata bem das pessoas.', 'As minhas cabras não têm medo de dragões. Os dragões é que têm medo delas.', 'Sentei-me aqui a ver o pôr do sol. A vida é boa.'],
  nzinga: ['Good morning! Quer dizer bom dia.', 'Sabes quantas províncias tem Angola? Vinte e uma!', 'Errar faz parte. Só não aprende quem não tenta.', 'O meu nome é de uma rainha que nunca desistiu. Tu também és assim.', 'Dragon diz-se quase igual em inglês. Dragon!', 'Os alunos querem todos ser como tu. Por isso, faz os trabalhos de casa!'],
  cacador: ['Chhh. Oiço coisas.', 'Se quiseres companhia, escolhe-me na mochila.', 'Um bom arqueiro respira antes de disparar.', 'Os cavaleiros vazios fazem barulho de panelas. Ouvem-se bem.', 'Dragões. Nunca cacei nenhum. E ainda bem, não era?', 'A floresta está em paz.'],
  marinheira: ['Terra à vista! Espera, já estou em terra.', 'O mar ensina: ou aprendes a nadar, ou aprendes a voar.', 'Um dia mostro-te o oceano. É como o céu, mas molhado.', 'Já vi ondas maiores do que o castelo do Barão!', 'Eu fico a tomar conta do peixe. E da vila!', 'Dizem que há uma fenda no fundo do mar. Eu acredito.'],
  gigante: ['GOLIAS TEM FOME!', 'GOLIAS É GRANDE. MAS TU ÉS CORAJOS{O|A}.', 'GOLIAS PARTIU UMA PONTE. SEM QUERER.', 'GOLIAS QUER ABRAÇO.', 'DRAGÃO? GOLIAS FAZ FESTINHAS AO DRAGÃO!', 'GOLIAS FELIZ!'],
});
/* Balões curtos quando ele passa por perto */
const OLAS = () => { const t = J.rei ? 'Majestade' : meuNome(); return [`Olá, ${t}!`, `Bom dia, ${t}!`, J.rei ? 'Viva {o rei|a rainha}!' : 'Força, {N}!', J.fome < 30 ? 'Estás com cara de fome!' : 'Que bom ver-te!', J.sede < 30 ? 'Bebe água no poço!' : 'A vila está mais bonita!', quantosTrab() > 4 ? `Olha, é {o|a} ${titulo()}!` : 'Precisas de ajuda?']; };
const SUSTOS = ['Bandidos!', 'Socorro!', 'Fujam!', 'Para dentro!', 'Ai, ai, ai!'];

Object.assign(GUIAO, {
  novaVila: [
    ['guarda', '{N}! A vila mudou muito. Vem ver!'], ['avo', 'Agora há terra para plantar, animais para criar e um mercado para vender tudo.'],
    ['guarda', 'Cada pessoa tem um pedido. Se a ajudares, passa a trabalhar contigo!'], ['mestra', 'E atenção à fome e à sede: vê as duas barras no canto. Toca nelas para comer e beber.'],
    ['ferreira', 'As fendas grandes só se abrem a quem tiver uma vila FORTE atrás de si. Toma estas moedas para começar!'],
  ],
  fomeAvo: [['avo', 'Espera, menin{o|a}! Ninguém vai para a guerra de barriga vazia.'], ['avo', 'Vês as duas barras no canto? Uma é a fome e a outra é a sede. Toca nelas para comer e beber.'], ['avo', 'E quando quiseres, vem falar comigo. Tenho umas sementes para ti.']],
  raideN: () => [['guarda', escolhe(['BANDIDOS! Vêm atrás das nossas colheitas!', 'Alerta! Alerta! Vem aí uma quadrilha!', 'Toquem o sino! BANDIDOS!'])], ['luis', J.tropa ? 'Soldados, comigo!' : 'Todos para dentro. Eu trato deles!']],
  /* A primeira vez que ele cuida da aldeia inteira */
  povo: () => [
    ['mestra', '{N}, a aldeia está a crescer! Já somos muitos, e precisamos de alguém que cuide de nós.'], ['luis', 'Eu? Mas eu ando sempre a lutar...'], ['avo', 'Lutar não chega, {meu filho|minha filha}. As pessoas precisam de comida, de água, de casa e de alegria.'],
    ['mestra', 'Abrimos a Casa do Povo, ao lado da torre. Lá vês como estamos, contratas trabalhadores e fazes casas.'], ['guarda', 'E eu desenhei uma fortaleza a sério: uma muralha à volta da aldeia TODA, com quatro portões!'], ['guarda', 'Se a muralha for fraca, os bandidos entram e destroem as casas. E depois é preciso reconstruir tudo.'], ['luis', 'Então vamos pôr esta aldeia forte!'],
  ],
  portaFechada: i => [['guarda', `Alto, {N}! Ali dentro está ${FENDAS[i].guarda.nome}, de nível ${FENDAS[i].guarda.nivel}.`], ['mestra', 'E a porta só se abre a quem tiver treinado bem. Vê o que te falta!']],
  novosNiveis: [['mestra', '{N}! Contei os teus níveis outra vez, e agora são números pequenos: 1, 2, 3...'], ['nzinga', 'E tens cinco barras para encher: Força, Lógica, Inglês, Aldeia e Cultura geral. Quando uma barra fica cheia, subes um nível!'], ['ferreira', 'Cada fenda pede níveis. E muitos níveis dão poderes e armas novas!'], ['mestra', 'Toca no teu nível, no canto do ecrã, para veres tudo e treinares.']],
  coroa: () => [
    ['guarda', 'Atenção, povo da vila! Silêncio, por favor!'], ['mestra', 'Um dia, chegou aqui {um rapaz|uma rapariga} de nível 1, com uma espada emprestada e muita coragem.'], ['avo', 'Deu de comer a quem tinha fome.'], ['nzinga', 'Aprendeu, e ensinou os outros a aprender.'], ['pai', 'E nunca deixou ninguém para trás.'],
    ['princesa', 'Eu nasci princesa. Mas {um rei|uma rainha} não nasce: escolhe-se. E nós escolhemos-te a ti.'], ['menina', 'VIVA {O REI|A RAINHA} {N}!'], ['luis', 'Eu... prometo proteger-vos a todos. Sempre.'], ['mae', 'Põe a coroa direita, filh{o|a}. Isso. Que lind{o|a}!'],
  ],
});
