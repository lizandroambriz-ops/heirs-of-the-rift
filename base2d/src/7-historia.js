/* =====================================================================
   7. HISTÓRIA: quem fala, o que diz e quando
   Para mudar uma conversa, basta mudar o texto aqui.
   ===================================================================== */
const VOZES = {
  luis: { get nome() { return meuNome(); }, fn: luis, esc: 2.5, tom: 300, o: () => ({ patamar: patamar(), rei: J.rei, meio: J.sangue === 'meio' ? J.corD : null, halo: '#ffffff' }) },
  ferreira: { nome: 'Ferreira', fn: gente, esc: 2.5, tom: 360, o: () => ({ quem: 'ferreira' }) },
  guarda: { nome: 'Guarda', fn: gente, esc: 2.4, tom: 200, o: () => ({ quem: 'guarda' }) },
  menina: { nome: 'Bia', fn: gente, esc: 2.6, tom: 520, o: () => ({ quem: 'menina' }) },
  ines: { nome: 'Inês', fn: gente, esc: 2.5, tom: 440, o: () => ({ quem: 'ines' }) },
  princesa: { nome: 'Princesa Inês', fn: gente, esc: 2.4, tom: 440, o: () => ({ quem: 'princesa' }) },
  mestra: { nome: 'Mestra Aurora', fn: gente, esc: 2.4, tom: 390, o: () => ({ quem: 'mestra' }) },
  mae: { nome: 'Mãe', fn: gente, esc: 2.5, tom: 400, o: () => ({ quem: 'mae' }) },
  pai: { nome: 'Pai', fn: gente, esc: 2.5, tom: 170, o: () => ({ quem: 'pai' }) },
  faca: { nome: 'Bandido', fn: bandido, esc: 2.4, tom: 180, o: () => ({ esp: 'faca', humor: 'raiva' }) },
  machadao: { nome: 'Machadão', fn: machadao, esc: 1.75, tom: 120, o: () => ({ humor: 'raiva' }) },
  flecha: { nome: 'Flecha Fria', fn: flecha, esc: 2.05, tom: 400, o: () => ({ humor: 'raiva' }) },
  polvora: { nome: 'Pólvora', fn: polvora, esc: 2, tom: 260, o: () => ({ humor: 'raiva' }) },
  barao: { nome: 'Barão Corvo', fn: barao, esc: 1.6, tom: 140, o: () => ({ humor: 'raiva' }) },
  tronco: { nome: 'Tronco Velho', fn: tronco, esc: 1.75, tom: 90, o: () => ({ humor: 'raiva' }) },
  mamute: { nome: 'Mamute Rei', fn: mamute, esc: 1.8, tom: 90, o: () => ({ humor: 'raiva' }) },
  golem: { nome: 'Golem de Lava', fn: golem, esc: 1.7, tom: 80, o: () => ({ humor: 'raiva' }) },
  devorador: { nome: 'O Devorador', fn: devorador, esc: 1.6, tom: 80, o: () => ({ humor: 'raiva' }) },
  dragaoG: { nome: 'Dragão Sem Nome', fn: (t, o) => dragaoG(t, o), esc: 1.5, tom: 95, o: () => ({ humor: 'raiva', tom: 0 }) },
  dragaoL: { get nome() { return J.dragao || 'Dragão Sem Nome'; }, fn: (t, o) => dragaoG(t, o), esc: 1.5, tom: 120, o: () => ({ livre: 1, tom: 2 }) },
  terra: { nome: 'Dragão da Terra', fn: dragao, esc: 2.6, tom: 110, o: () => ({ cor: '#d79a58', luz: '#ffe0ad', nome: 1 }) },
  agua: { nome: 'Dragão da Água', fn: dragao, esc: 2.6, tom: 130, o: () => ({ cor: '#4fb8f5', luz: '#e6faff', nome: 1 }) },
  sol: { nome: 'Dragão do Sol', fn: dragao, esc: 2.6, tom: 100, o: () => ({ cor: '#ffc022', luz: '#fff6b0', nome: 1 }) },
  raio: { nome: 'Dragão do Raio', fn: dragao, esc: 2.6, tom: 150, o: () => ({ cor: '#fff06a', luz: '#ffffff', nome: 1 }) },
};

const GUIAO = {
  chegada: [
    ['ferreira', '{N}? És mesmo tu? Estás tão crescid{o|a}!'],
    ['luis', 'Treinei todos os dias. Vou lutar, vou vencer e vou trazer os meus pais para casa.'],
    ['ferreira', 'Então não vais de mãos vazias. Toma: é a espada do teu pai. Guardei-a para ti.'],
    ['luis', 'A espada do meu pai! Quando o encontrar, devolvo-lha.'],
    ['ferreira', 'Vês aquela Gosma? Mostra-me como lutas. E quando vires vermelho no chão, esquiva!'],
  ],
  treinoFim: [
    ['ferreira', 'Que jeito! És mesmo filh{o|a} do teu pai.'],
    ['ferreira', 'Fiz uma arma nova. Mas só a dou a quem souber usar a cabeça. Resolves este enigma?'],
  ],
  pistola: [['ferreira', 'Boa cabeça! É tua: a Pistola de Faíscas. Acerta de longe!']],
  pistolaNao: [['ferreira', 'Não faz mal. Vem falar comigo quando quiseres tentar outra vez.']],
  pistolaVolta: [['ferreira', 'Queres a Pistola de Faíscas? Então resolve o meu enigma!']],
  mestra: [
    ['mestra', 'Eu sou a Mestra Aurora. Na minha torre há 40 enigmas. Cada um que resolves dá-te mais poder!'],
    ['guarda', 'A primeira fenda está a norte. Mas cuidado: os homens do Corvo andam por lá.'],
    ['luis', 'Então é por aí que começo.'],
  ],
  noticia: [
    ['ferreira', '{N}! Grandes notícias! Os teus pais estão VIVOS!'],
    ['luis', 'O quê?! Onde é que eles estão?'],
    ['ferreira', 'Os dragões prenderam-nos numa gaiola. Tens de lutar, vencer e ir buscá-los!'],
    ['mestra', 'E eu, a Mestra Aurora, abri uma torre cheia de enigmas. Cada um que resolves dá-te mais poder!'],
    ['ferreira', 'Agora podes escolher a tua arma e três poderes. E eu fiz uma arma nova: vem falar comigo!'],
  ],
  jaula: [['ines', 'Psst! Aqui! Ajuda-me!'], ['faca', 'Calada! O Barão quer-te inteira.'], ['luis', 'Larguem-na. Já.']],
  livre: [
    ['ines', 'Obrigada! Eu sou a Inês.'], ['luis', 'Eu... eu sou... {o|a} {N}.'], ['ines', 'Estás tod{o|a} vermelh{o|a}! Sentes-te bem?'], ['luis', 'É do... do calor. Da floresta.'],
    ['ines', 'Sei fazer poções. Vou para a tua vila ajudar. Toma estas!'],
  ],
  tenente: [
    [['machadao', 'Alto aí, miúd{o|a}! Esta fenda é do Barão Corvo.'], ['luis', 'Diz ao Barão que vim fechá-la.'], ['machadao', 'Ah ah ah! Vou fazer lenha contigo!']],
    [['flecha', 'Nunca falho um tiro. Onde está a rapariga?'], ['luis', 'Que rapariga?'], ['flecha', 'A que fugiu da jaula. O Barão precisa dela, e tu vais dizer-me onde está.'], ['luis', 'Nunca.']],
    [['polvora', 'BUM! Gostas de fogo de artifício?'], ['luis', 'Onde está a Inês?'], ['polvora', 'No castelo do Corvo. Mas tu não passas daqui. Três... dois... um...']],
    [['devorador', 'FOOOOME!'], ['luis', 'É este bicho que guarda a porta do Barão. Vamos a isto.']],
  ],
  tenenteFim: [
    [['machadao', 'Ai... Leva o machado, eu já não o quero. O Barão tem mais como eu. E são piores!']],
    [['flecha', 'Perdi... Fica com o meu arco, {rapaz|rapariga}. E foge com ela: o Barão nunca desiste.']],
    [['polvora', 'Ups. Esta bomba era minha... Toma o canhão. Já me dói tudo.']],
    [['luis', 'Barão, a tua porta ficou sem guarda.']],
  ],
  multidao: [
    [['tronco', 'GRRRAAAAH! BICHOS! TODOS {A ELE|A ELA}!'], ['luis', 'São tantos! Preciso de mais poder.'], ['mestra', '{N}, ouve a minha voz! Passa pelas portas com números. Faz a conta depressa e escolhe a que te dá mais poder!']],
    [['mamute', 'BRUUUUUH!'], ['luis', 'Outra multidão? Podem vir todos!']],
    [['golem', 'GROOOOM!'], ['luis', 'Contas na cabeça, arma na mão. Vamos!']],
    [['barao', 'Cavaleiros! Quero {esse rapaz|essa rapariga} fora do meu castelo!'], ['luis', 'Um exército inteiro só para mim? Que honra.']],
    [['mestra', 'As fechaduras abriram-se! Mas os guardas da torre vêm todos aí!'], ['luis', 'Então passo por eles todos.']],
  ],
  guarda: [
    [['tronco', 'GRRRAAAAH!'], ['luis', 'Nível 7! O bicho que atacou a minha vila tinha 10. Mas eu já não sou uma criança.']],
    [['mamute', 'BRUUUUUH!'], ['luis', 'Um mamute com uma coroa. A Bia não vai acreditar.']],
    [['golem', 'GROOOOM!'], ['luis', 'Atrás de ti está o caminho para o castelo. Sai da frente.']],
    [['barao', 'Chegaste longe, para {um rapaz|uma rapariga} que começou no nível 1.'], ['luis', 'Foste tu que mandaste os dragões prender os meus pais!'], ['barao', 'Fui. Com as minhas coleiras mágicas, até os dragões me obedecem.'], ['luis', 'Então as coleiras acabam hoje.']],
    [['dragaoG', 'GRRRAAAU! Foge, {rapaz|rapariga}... A coleira... manda em mim!'], ['luis', 'Não fujo. Os meus pais estão ali atrás.'], ['dragaoG', 'O meu nível é 16. Mas a coleira faz vezes três!'], ['luis', 'Dezasseis vezes três... quarenta e oito! Está bem. Vou partir essa coleira!']],
  ],
  poder: {
    terra: [['terra', '{N}... Eu sou o dragão da Terra. Fomos nós, os dragões, que prendemos os teus pais. Perdoa-nos.'], ['luis', 'Porque é que fizeram isso?'], ['terra', 'O Barão Corvo pôs-nos coleiras mágicas e manda em nós. Leva o meu poder. E luta!']],
    agua: [['agua', 'Sou o dragão da Água. Os teus pais estão bem! Estão numa gaiola, no alto de uma torre.'], ['agua', 'O Barão anda à procura de uma princesa perdida. Só ela abre a nossa cela. Protege-a! E leva o meu poder.']],
    sol: [['sol', 'Sou o dragão do Sol, o mais forte dos nove.'], ['sol', 'Quem guarda os teus pais é o décimo dragão. A coleira dele é tão forte que já nem sabe o próprio nome. Leva a minha chama.']],
    raio: [['raio', 'Sou o dragão do Raio! A princesa está no fundo do castelo.'], ['raio', 'E quando venceres o Barão, a Torre dos Dragões vai aparecer. É lá que estão os teus pais. Sê RÁPIDO!']],
  },
  escama: [
    ['terra', '{N}! Ouvi-te no outro lado da fenda. Lutaste como um dos nossos.'], ['luis', 'Como um dragão? Eu?'],
    ['terra', 'Abre a mão. É uma escama do meu coração. Quem a leva pode transformar-se num DRAGÃO!'], ['luis', 'Num dragão a sério? Com asas e fogo?!'],
    ['terra', 'Com asas, garras e três poderes só teus. Mas atenção: cada inimigo tem um elemento. O fogo derrete o gelo, a água apaga o fogo... Escolhe sempre o poder certo!'],
  ],
  regresso1: [
    ['ines', 'Bem-vind{o|a} à minha botica! Sempre que voltares à vila, tens poções prontas.'], ['ferreira', 'E com moedas podemos levantar isto tudo. Escolhe tu por onde começar.'],
    ['guarda', 'Há gente que quer lutar contigo na arena. É a brincar, mas dá moedas!'], ['nzinga', 'Olá! Chegou gente nova à vila, e todos ouvimos falar de ti.'], ['guarda', 'Procura quem tiver um sinal amarelo por cima da cabeça. Se ajudares essas pessoas, elas passam a trabalhar contigo!'],
    ['mestra', 'E ouve bem: a próxima fenda não se abre só com força. Pede cinco coisas: Força, Lógica, Inglês, Aldeia e Cultura geral!'], ['nzinga', 'Toca no teu nível, no canto do ecrã. Lá vês as cinco barras, e podes treinar cada uma. Let\'s go! Vamos a isso!'],
  ],
  raide1: [['guarda', '{N}! BANDIDOS! Vêm queimar a vila!'], ['luis', 'Todos para dentro. Eu trato deles.']],
  raide1Fim: [['guarda', 'Conseguimos! Mas eles vão voltar, e serão mais. Precisamos de uma muralha forte.'], ['ines', 'Lutas muito bem, sabias?'], ['luis', 'Eu? Não... quer dizer... obrigad{o|a}.']],
  noite: [['ines', 'Gosto de conversar contigo, {N}. Quando isto acabar, o que queres fazer?'], ['luis', 'Trazer os meus pais e mostrar-lhes a casa nova. E tu?'], ['ines', 'Eu... {N}, tenho de te contar uma coisa.'], ['guarda', 'BANDIDOS! São muitos!']],
  rapto: [
    ['barao', 'Finalmente! Princesa Inês, tu vens comigo.'], ['luis', 'Princesa?!'], ['ines', 'Desculpa, {N}! Era isso que eu te ia contar!'],
    ['barao', 'Só ela abre a cela dos dragões. Com eles, vou mandar no mundo inteiro!'], ['luis', 'Inês! Eu vou buscar-te. Prometo!'],
  ],
  regresso3: [['ferreira', 'Abriu-se outra fenda. É o castelo do Barão!'], ['guarda', 'Gasta as moedas todas antes de ires. Vais precisar.'], ['menina', 'Trazes a Inês de volta? Promete!'], ['luis', 'Prometo.']],
  empateFinal: [['barao', 'Impossível! Os nossos números... são iguais!'], ['luis', 'Então resolve-se à Velho Oeste.']],
  baraoFim: [['barao', '{Um rapaz normal|Uma rapariga normal}... venceu-me...'], ['', 'O Barão Corvo caiu dentro da própria fenda e desapareceu.']],
  salva: [
    ['princesa', 'Vieste!'], ['luis', 'Prometi.'], ['princesa', 'Estás vermelh{o|a} outra vez.'], ['luis', 'É do calor. Do castelo.'], ['princesa', 'Claro que é.'],
    ['princesa', 'Olha! Apareceu uma torre atrás da vila. É a Torre dos Dragões! Os teus pais estão lá em cima!'], ['luis', 'Então ainda falta uma luta. A maior de todas.'],
  ],
  regresso4: [
    ['mestra', 'A porta da Torre dos Dragões tem três fechaduras, e cada uma é um enigma. Treina na minha torre antes de ires!'],
    ['guarda', 'E gasta as moedas todas. Lá em cima há um dragão A SÉRIO.'], ['menina', 'Vais trazer os teus pais? Promete!'], ['luis', 'Prometo.'],
  ],
  dragaoFim: [['dragaoL', 'A coleira... partiu-se. Obrigado, {N}!'], ['luis', 'Como é que te chamas?'], ['dragaoL', 'A coleira fez-me esquecer o meu nome. Dás-me um novo?']],
  dragaoNome: () => [['dragaoL', `${J.dragao}! Gosto tanto! Agora vai. A gaiola já se abre, e eles estão à tua espera.`]],
  pais: [
    ['mae', '{N}! Estás tão crescid{o|a}!'], ['pai', 'Eu sabia que vinhas, filh{o|a}.'], ['luis', 'Prometi que lutava, que vencia e que vos levava para casa.'],
    ['luis', 'Pai, guardei a tua espada.'], ['pai', 'Fica com ela. Agora é tua.'], ['mae', 'Vamos para casa. E quero saber tudo sobre essa tal Inês!'], ['luis', 'MÃE!'],
  ],
};

/* Conversas do dia a dia, conforme o número de fendas fechadas */
const FALAS = {
  ferreira: ['O teu pai é o melhor espadachim desta vila. Tens os olhos dele.', 'Com a forja maior, os teus golpes batem mais forte. Traz moedas!', 'Não ataques sem parar. Esquiva, espera que ele falhe, e só depois bate.', 'A forja não pára até tu voltares com a Inês.', 'Os teus pais estão naquela torre. Vai buscá-los, {N}!', 'O teu pai esteve aqui na forja. Só falou de ti, o dia inteiro!'],
  guarda: ['O vermelho no chão mostra onde vão bater. Sai a tempo e ninguém te apanha.', 'Uma muralha forte, e eles pensam duas vezes antes de cá voltar.', 'Quando um chefe levanta o escudo, bate no cristal que tem a resposta certa.', 'O Barão desaparece e aparece nas tuas costas. Quando ele sumir, esquiva!', 'O dragão deita fogo e vai rodando. Corre à volta dele, sempre para o mesmo lado!', 'Com um dragão a guardar a vila, já posso dormir uma noite inteira. Obrigado!'],
  menina: ['Olá! Eu sou a Bia. Sabes quanto é 7 vezes 8? Eu sei! É 56!', '{A Inês olha muito para ti. E tu ficas todo vermelho!|A Inês diz que és a melhor amiga dela. Também posso ser?}', 'Quando for grande, quero ser nível 100!', 'A Inês ensinou-me a fazer coroas de flores. Trá-la de volta!', 'Um dragão a sério? Trazes-me uma escama?', 'O dragão deixou-me voar nas costas dele! Só um bocadinho. Mas voei!'],
  ines: ['', 'Fiz poções fresquinhas. Leva-as todas. E volta inteir{o|a}, sim?', 'Às vezes parece que alguém me procura... Deixa lá. Toma as tuas poções.', '', '', ''],
  princesa: ['', '', '', '', 'No palácio ninguém me deixava fazer poções. Gosto muito mais disto! Leva estas.', 'A tua mãe está a ensinar-me a fazer bolo. O meu ficou preto. Mas ela disse que está bom!'],
  mestra: ['Pensa com calma: nos meus enigmas não há relógio. E se ficares preso, pede uma dica.', 'Os poderes novos ganham-se a subir de nível. Aprender também é ficar mais forte!', 'Só podes levar uma arma e três poderes. Escolhe-os na mochila antes de cada fenda.', 'As contas também são uma arma. O Barão tem medo delas!', 'O dragão é fogo, depois gelo, depois raio. Prepara a mochila com calma.', 'Já não tenho nada para te ensinar. Bom... talvez só mais um enigma.'],
  mae: ['', '', '', '', '', 'Estás a comer bem? Tens dormido? E limpaste essa armadura?'],
  pai: ['', '', '', '', '', 'Vi-te a lutar lá de cima, da gaiola. Nunca tive tanto orgulho.'],
  dragaoL: ['', '', '', '', '', 'Já vi o mundo inteiro lá de cima. Mas gosto mais desta vila!'],
};

const DESAFIOS = {
  onda: { nome: 'Batalha', curto: 'Grupo', texto: 'Vêm aí três grupos de inimigos. Vence-os todos!', dica: 'Vence os três grupos!' },
  contas: { nome: 'Contas', curto: 'Contas', texto: 'Faz a conta de cabeça e bate no cristal que tem a resposta certa. Precisas de três certas.', dica: 'Bate no cristal com a resposta certa!' },
  memoria: { nome: 'Memória', curto: 'Memória', texto: 'Os pilares acendem por uma ordem. Decora-a e bate neles pela mesma ordem.', dica: 'Olha bem para a ordem dos pilares...' },
  ordem: { nome: 'Do menor para o maior', curto: 'Ordem', texto: 'Pisa as pedras por ordem, do número mais pequeno para o maior.', dica: 'Pisa do menor para o maior!' },
  soma: { nome: 'Soma certa', curto: 'Soma', texto: 'Pisa as pedras que, juntas, dão o número pedido. Se pisares outra vez, a pedra apaga-se.', dica: 'Pisa as pedras que dão a soma certa!' },
  corrida: { nome: 'Corrida', curto: 'Estrelas', texto: 'Apanha todas as estrelas antes de o tempo acabar. Cuidado com as armadilhas!', dica: 'Apanha as estrelas todas!' },
  luz: { nome: 'Raio de luz', curto: 'Raio de luz', texto: 'Bate nas setas para as rodar e leva o raio de luz até à brecha.', dica: 'Roda as setas até a luz chegar à brecha!' },
};
