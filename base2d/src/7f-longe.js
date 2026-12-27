/* =====================================================================
   7f. HISTÓRIA DA SEGUNDA PARTE: quem fala, o que diz e quando
   Para mudar uma conversa, basta mudar o texto aqui.
   ===================================================================== */
const deD = n => (['Terra', 'Água'].includes(n) ? 'da' : 'do');
NOVE.forEach((N, k) => { VOZES['d' + k] = { get nome() { return N.nome ? `Dragão ${deD(N.nome)} ${N.nome}` : J.nomesD[k - 6] || 'Dragão sem nome'; }, fn: (t, o) => dragaoG(t, o), esc: k ? 1.34 : 1.5, tom: [95, 150, 190, 105, 130, 170, 240, 140, 300][k], o: () => ({ livre: 1, cor: N.nome || J.nomesD[k - 6] ? N.cor : '#6b6670', luz: N.nome || J.nomesD[k - 6] ? N.luz : '#dcd8e2' }) }; });
Object.assign(VOZES, {
  barbatana: { nome: 'Capitão Barbatana', fn: barbatana, esc: 1.55, tom: 130, o: () => ({ humor: 'raiva' }) }, kraken: { nome: 'Kraken', fn: kraken, esc: 1.55, tom: 75, o: () => ({ humor: 'raiva' }) },
  trovoada: { nome: 'Capitã Trovoada', fn: trovoada, esc: 2, tom: 420, o: () => ({ humor: 'raiva' }) }, tita: { nome: 'Titã da Tempestade', fn: tita, esc: 1.4, tom: 65, o: () => ({ humor: 'raiva' }) },
  besta: { nome: 'A Besta das Fendas', fn: besta, esc: 1.22, tom: 55, o: () => ({ humor: 'raiva', faseB: 4 }) }, baraoS: { nome: 'Barão das Sombras', fn: baraoS, esc: 1.6, tom: 110, o: () => ({ humor: 'raiva' }) }, baraoB: { nome: 'Barão Corvo', fn: barao, esc: 1.7, tom: 170, o: () => ({ bom: 1, humor: 'calmo' }) },
  eraio: { nome: 'Trisco', fn: elemental, esc: 2.6, tom: 620, o: () => ({ q: 'raio' }) }, eterra: { nome: 'Pedrinha', fn: elemental, esc: 2.6, tom: 200, o: () => ({ q: 'terra' }) }, einfinito: { nome: 'Oito', fn: elemental, esc: 2.4, tom: 480, o: () => ({ q: 'infinito' }) },
});

GUIAO.tenente[MAR] = [['barbatana', 'Arrr! Mais um peixinho na minha rede!'], ['luis', 'Não sou peixe nenhum. Sou {rei|rainha}.'], ['barbatana', '{Rei|Rainha}? Ah ah ah! No mar manda quem tem a âncora maior!']];
GUIAO.tenenteFim[MAR] = [['barbatana', 'Glu, glu... Leva a âncora, Majestade. Já me pesava nas costas.']];
GUIAO.multidao[MAR] = [['kraken', 'GLUUUUB! OITO BRAÇOS PARA TE APANHAR!'], ['luis', 'Oito braços? E eu tenho nove dragões. Faz as contas!']];
GUIAO.guarda[MAR] = [['kraken', 'GLUUUUB! O MAR É TODO MEU!'], ['luis', 'E a primeira chave está atrás de ti. Com licença!']];
GUIAO.tenente[TEMPESTADE] = [['trovoada', 'Zás! Sou mais rápida do que o relâmpago, {reizinho|rainhazinha}.'], ['luis', 'E eu sou mais teimos{o|a} do que a chuva.'], ['trovoada', 'Que engraçado. Vamos ver se ainda te ris a seguir!']];
GUIAO.tenenteFim[TEMPESTADE] = [['trovoada', 'Perdi... contra a chuva. Fica com a minha lança. Ela gosta de ti.']];
GUIAO.multidao[TEMPESTADE] = [['tita', 'BRRRUUUUM! QUEM ACORDOU O TROVÃO?'], ['luis', 'Fui eu. E ainda nem comecei a fazer barulho!']];
GUIAO.guarda[TEMPESTADE] = [['tita', 'BRRRUUUUM! SOU MAIS ALTO DO QUE AS NUVENS!'], ['luis', 'Quanto mais alto, maior é a queda. Dá-me a segunda chave!']];
GUIAO.multidao[CORACAO] = [['besta', '{PEQUENO REI|PEQUENA RAINHA}... TODOS OS MONSTROS DO MUNDO SÃO MEUS.'], ['luis', 'Então hoje venço todos os monstros do mundo.']];
GUIAO.guarda[CORACAO] = [['besta', 'EU SOU O PRINCÍPIO E O FIM DE TODAS AS FENDAS.'], ['luis', 'Nível 100. Quando eu comecei, o meu era 1.'], ['besta', 'E AGORA?'], ['luis', 'Agora conta tu. E não vim sozinh{o|a}!']];

Object.assign(GUIAO, {
  chave: () => [
    ['princesa', 'Majestade! Já temos {rei|rainha}. Mas ainda falta cumprir uma promessa.'], ['luis', 'Os nove dragões. Continuam fechados na cela do castelo.'],
    ['dragaoL', 'São os meus irmãos. Cada um tem nível 43. Estão no escuro há tanto tempo...'], ['princesa', 'Só eu sei o caminho até lá. Vem comigo ao fundo do castelo do Barão!'],
  ],
  celaChega: [
    ['d0', 'Quem está aí? Mais um bandido?'], ['luis', 'Sou {o|a} {N}. Fui eu que venci o Barão Corvo.'], ['d3', '{É ele! Eu disse-vos que ele vinha!|É ela! Eu disse-vos que ela vinha!}'],
    ['d2', 'Eu sou o dragão do Espírito. Esta cela abre-se de duas maneiras, jovem {rei|rainha}.'], ['d2', 'Com a cabeça: três enigmas. Ou com a força: lutas contra nós, os nove, e ficas ainda mais forte.'], ['d0', 'Escolhe tu. Nós respeitamos as duas.'],
  ],
  nove: [['d0', 'Chega, chega! Ganhaste. Que força!'], ['luis', 'Magoei-vos?'], ['d8', 'Eu caí de rabo no chão! Outra vez, outra vez!'], ['d2', 'Quem vence fica mais forte. É a regra, e tu venceste nove dragões!'], ['luis', 'E vocês ficam livres. Essa é a minha regra.']],
  livres: [['d2', 'Três enigmas, três certos. A porta abriu-se sozinha!'], ['d8', 'LIVRES! LIVRES! LIVRES!'], ['d0', 'Podias ter lutado connosco, e escolheste usar a cabeça. Toma três poderes à tua escolha!'], ['luis', 'Obrigad{o|a}. Mas o melhor prémio é ver-vos cá fora.']],
  semNome: [['d6', '{N}... eu não me lembro do meu nome. A coleira levou-mo.'], ['d7', 'O meu também. E o do mais pequeno.'], ['luis', 'Então dou-vos nomes novos. Nomes bonitos!']],
  segredo: () => [
    ['d6', `${nomeN(6)}, ${nomeN(7)} e ${nomeN(8)}. Gostamos muito!`], ['d0', 'Agora ouve com atenção, porque isto é muito importante.'], ['d0', 'O Barão nunca soube abrir fendas. Quem as abre é a BESTA DAS FENDAS.'], ['luis', 'E que nível é que ela tem?'], ['d2', 'Cem.'], ['luis', 'CEM?! Isso é muito mais do que eu!'],
    ['d2', 'Por agora. Ela vive no Coração das Fendas, atrás de uma porta com duas chaves.'], ['d4', 'Uma está no fundo da Fenda do Mar.'], ['d1', 'E a outra no alto da Fenda da Tempestade!'], ['princesa', 'Então são mais duas fendas. E depois acabou-se, para sempre.'], ['d0', 'Leva contigo uma parte de nós. Queres ser meio dragão ou dragão inteiro?'],
  ],
  elementais: [
    ['eraio', 'Zzt! Zzt! O Kraken tinha-nos presos dentro de uma garrafa!'], ['eterra', 'Nós somos os elementais... Eu sou a Pedrinha... Falo devagar...'], ['einfinito', 'E eu sou o Oito. Deitado, sou o Infinito!'],
    ['luis', 'Querem vir comigo?'], ['eraio', 'Só um de nós cabe na tua mochila. Escolhe! Escolhe! Escolhe!'],
  ],
  regresso7: [
    ['ferreira', 'As duas chaves! Nunca vi metal assim. Até zumbem.'], ['mestra', 'Cuidado, {N}. A Besta já sabe que lá vais. Ela vai atacar primeiro.'], ['guarda', 'Preparem as muralhas! Quando estiveres pront{o|a} para a grande batalha, fala comigo, Majestade.'],
  ],
  cerco: [
    ['guarda', 'VÊM AÍ! São centenas! E à frente vem... não pode ser!'], ['baraoS', '{N}... Lembras-te de mim?'], ['luis', 'Barão Corvo?! Tu caíste na fenda!'],
    ['baraoS', 'E a Besta encheu-me de sombra. Só oiço a voz dela. ENTREGA-ME AS CHAVES!'], ['luis', 'Soldados! Dragões! Amigos! PELA NOSSA VILA!'],
  ],
  cercoFim: [
    ['baraoB', 'A sombra... foi-se embora. Onde estou? O que é que eu fiz?'], ['menina', 'Fizeste asneiras! Muitas, muitas, muitas!'], ['baraoB', 'Perdoem-me. Eu queria mandar em tudo, e acabei mandado por ela.'], ['princesa', 'O que fazemos com ele, {N}?'],
    ['luis', 'Vai ajudar a arranjar o que estragou. E começa pela cozinha.'], ['baraoB', 'Eu... sei descascar batatas.'], ['baraoB', 'Majestade, a porta do Coração abriu-se no campo de batalha, a sul do portão. Acaba com isto!'],
  ],
  dobros: () => [['d0', 'Chegou a hora, {pequeno rei|pequena rainha}. A Besta tem nível 100.'], ['luis', `E eu tenho ${meuNivel()}. Ainda falta tanto...`], ['d2', 'Nós somos nove. E cada um de nós vai dar-te três níveis.'], ['d8', 'Três, mais três, mais três, mais... já me perdi!'], ['luis', 'Nove vezes três. Vamos a isso!']],
  bestaFim: [['besta', 'NÃO... PODE... SER... VENCIDA POR... {UM RAPAZ|UMA RAPARIGA} QUE COMEÇOU NO NÍVEL 1...'], ['luis', 'Era isso que eu era. E ainda sou. Só que nunca mais estive sozinh{o|a}.']],
  cercoPergunta: [['guarda', 'Os homens da Besta estão a chegar ao campo de batalha. Já comeste? Os soldados já comeram? Então é só dizeres, Majestade.']],
});
GUIAO.mestra[0][1] = `Eu sou a Mestra Aurora. Na minha torre há ${ANDARES.length} enigmas. Cada um que resolves dá-te mais poder!`;

/* O que dizem no dia a dia: depois da Fenda do Mar, depois da Tempestade e depois do fim */
const MAIS_FALAS = {
  ferreira: ['Cheiras a peixe, Majestade. Mas a tua espada brilha como nunca!', 'Com as duas chaves na mão, até eu tremia. Tu não tremes?', 'Já não preciso de fazer espadas. Agora faço panelas!'],
  guarda: ['Os nove dragões ressonam no telhado do quartel. Ninguém dorme!', 'Fala comigo quando quiseres começar a grande batalha.', 'Hoje não há bandidos. Amanhã também não. Que maravilha!'],
  menina: ['O dragão mais pequeno é o meu melhor amigo. Não digas à Inês!', 'Se tiveres medo, dá-me a mão. Eu também dou.', 'Contas-me outra vez como venceste a Besta? Desde o princípio!'],
  princesa: ['Fiz poções com sabor a coco. Leva todas. E volta depressa.', 'Aconteça o que acontecer, eu espero por ti aqui.', 'Queres dançar? Eu ensino-te. Prometo que não te piso os pés.'], ines: ['', '', ''],
  mestra: ['Um elemental ao teu lado e um dragão no peito. E a cabeça, não te esqueças da cabeça!', 'Nove vezes três. Pensa nisso esta noite.', '{O melhor aluno|A melhor aluna} que eu tive. Agora ensina tu os outros!'],
  mae: ['Limpaste os pés antes de entrar? Vens chei{o|a} de areia!', 'Um beijinho antes da batalha. Mesmo que sejas {rei|rainha}.', '{O meu filho, o rei|A minha filha, a rainha}. Mas a loiça é para lavar na mesma!'],
  pai: ['Quando eu tinha a tua idade, tinha medo de caranguejos.', 'Não é a espada que faz {o homem, filho. É por quem ele luta|a mulher, filha. É por quem ela luta}.', 'Vamos pescar amanhã? Só nós dois.'],
  dragaoL: ['Os meus irmãos não se calam! Tinha tantas saudades disto.', 'No campo de batalha, olha para o céu. Nós estamos lá.', 'Queres dar uma volta às nuvens? Levo-te sempre que quiseres.'],
  avo: ['Areia não serve para plantar, menin{o|a}. Mas as conchas são bonitas!', 'Leva um lanche para a batalha. E um casaco.', 'As sementes, agora, até no telhado crescem.'],
  padeiro: ['Os dragões comem doze pães cada um. São cento e oito pães por dia!', 'Hoje cozi pão em forma de coroa. Dá sorte.', 'O Barão descasca batatas muito bem. Quem diria?'],
  kiala: ['A Mimosa apaixonou-se por um dragão. Não sei o que hei de fazer.', 'As cabras estão nervosas. Vem aí tempestade.', 'Ouves? É o silêncio. É o melhor som do mundo.'],
  nzinga: ['Tenho nove alunos novos. O mais pequeno comeu o giz!', 'Cem é dez vezes dez. Não é um bicho-papão: é só um número.', 'You did it! Conseguiste! Agora vem ajudar-me a dar aulas.'],
  cacador: ['Vi pegadas de caranguejo do tamanho de uma mesa.', 'As flechas estão prontas. E eu também.', 'Hoje só vim ouvir os pássaros.'],
  marinheira: ['Venceste o Kraken! Conta-me tudo, e não inventes!', 'Marinheiro que é marinheiro não foge da tempestade.', 'Vou construir um barco novo. Vens dar a volta ao mundo?'],
  gigante: ['GOLIAS DEU BEIJINHO AO DRAGÃO. DRAGÃO COROU!', 'GOLIAS SEGURA O PORTÃO!', 'GOLIAS NUNCA FOI TÃO FELIZ!'],
  baraoB: ['', '', 'Já vou na batata número quatrocentos. Quem diria que isto me fazia tão bem.'],
};
for (const q in MAIS_FALAS) { FALAS[q] = FALAS[q] || ['', '', '', '', '', '']; while (FALAS[q].length < 6) FALAS[q].push(''); FALAS[q] = FALAS[q].slice(0, 6).concat(MAIS_FALAS[q]); }

Object.assign(DESAFIOS, {
  multiplos: { nome: 'Bolhas', curto: 'Bolhas', texto: 'As bolhas andam à roda, cada uma com um número. Rebenta só os múltiplos do número pedido. Os múltiplos são os números da tabuada!', dica: 'Rebenta só as bolhas da tabuada!' },
  palavras: { nome: 'Inglês', curto: 'Inglês', texto: 'Bate no cristal que tem a palavra certa. Precisas de três certas.', dica: 'Bate no cristal com a palavra certa!' },
  mundo: { nome: 'Cultura geral', curto: 'Perguntas', texto: 'Bate no cristal que tem a resposta certa. Precisas de três certas.', dica: 'Bate no cristal com a resposta certa!' },
  padrao: { nome: 'Sequência', curto: 'Sequência', texto: 'Descobre a regra dos números e bate no cristal que vem a seguir. Precisas de três certos.', dica: 'Que número vem a seguir?' },
});

/* ---------- Missões novas ---------- */
Object.assign(FALAS_M, {
  exercito: {
    pede: [['guarda', 'Majestade, três soldados chegavam para uma vila. Mas agora temos um reino!'], ['luis', 'Quantos precisas?'], ['guarda', 'Oito soldados. O quartel tem de estar no nível três. E o celeiro bem cheio, que eles comem muito!']],
    meio: [['guarda', 'Ainda não chegámos aos oito soldados, Majestade.']], fim: [['guarda', 'Oito soldados em fila! Um, dois, três... oito! Que bonito!'], ['guarda', 'Quando a grande batalha chegar, vamos estar prontos.']],
  },
  banquete: {
    pede: [['avo', 'Nove dragões à mesa, e eu só com três tomates! Menin{o|a}, isto é uma vergonha.'], ['luis', 'O que é que os dragões comem?'], ['avo', 'Peixe! Oito peixes chegam, que o mais pequeno só come bolachas. A Rosa pesca-os.']],
    meio: [['avo', 'Faltam peixes. A Rosa vai trazendo alguns enquanto lutas.']], fim: [['avo', 'Cheira tão bem! Ninguém me queima o peixe... Ei! TU AÍ, nada de cuspir fogo na cozinha!'], ['avo', 'Comeram tudo e lamberam os pratos. São uns queridos.']],
  },
  aulaD: {
    pede: [['nzinga', 'Os nove dragões querem aprender a ler! Mas têm vergonha de vir sozinhos.'], ['luis', 'E se eu for com eles?'], ['nzinga', 'Era isso mesmo que eu ia pedir. Joga jogos de cinco disciplinas diferentes, e eles aprendem contigo.']],
    meio: [['nzinga', 'Cinco disciplinas diferentes. Os dragões estão a tomar nota de tudo!']], fim: [['nzinga', 'O mais pequeno já escreve o nome dele. Ao contrário, mas escreve!'], ['nzinga', 'Quem ensina aprende duas vezes. Obrigada, Majestade.']],
  },
  conchas: {
    pede: [['marinheira', 'Na Fenda do Mar há conchas que cantam. A minha avó contava-me essa história para eu dormir.'], ['luis', 'E cantam mesmo?'], ['marinheira', 'Traz-me quatro e já descobrimos. Se não as vires, volta a explorar uma fenda.']],
    meio: [['marinheira', 'As conchas brilham. Segue a seta branca!']], fim: [['marinheira', 'Ouve! Encosta a orelha... É a canção da minha avó!'], ['marinheira', 'Hoje vou dormir como um bebé. Obrigada, marinheir{o|a}.']],
  },
  trovoes: {
    pede: [['ferreira', 'Dizem que na Fenda da Tempestade há pedras com trovões lá dentro.'], ['luis', 'E isso serve para quê?'], ['ferreira', 'Para fazer um sino que se oiça no reino inteiro! Traz-me quatro.']],
    meio: [['ferreira', 'As pedras de trovão são roxas e fazem cócegas nas mãos.']], fim: [['ferreira', 'Tapa os ouvidos! Três, dois, um... DOOOONG!'], ['ferreira', 'Ouviu-se até ao mar. Que sino, {N}, que sino!']],
  },
});
Object.assign(NOME_ACHADO, { concha: ['concha', 'conchas'], pedraT: ['pedra de trovão', 'pedras de trovão'] });
Object.assign(DESENHO_ACHADO, {
  concha: () => { F('M-13 0 C-16 -10 -9 -20 0 -21 C9 -20 16 -10 13 0 C7 4 -7 4 -13 0Z', '#ffc4b0'); D('M4 -20.4 C11 -17 15 -9 13 0 C10 1.8 6 2.8 2 2.9 C8 -5 9 -14 4 -20.4Z', '#ef9583'); d('M0 -19 V1 M-5 -17 L-6 1 M5 -17 L6 1', '#d97e6c', 1.6); },
  pedraT: () => { F('M-12 0 L-14 -9 L-6 -18 L5 -19 L13 -10 L11 0Z', '#8a63d8'); D('M5 -19 L13 -10 L11 0 H2Z', '#6240ab'); D('M2 -16 L-5 -7 H0 L-3 -1 L6 -10 H1Z', '#ffe04a'); },
});
/* Quem trabalha na vila depois da batalha */
PESSOAL.push({ quem: 'baraoB', x: -262, y: 330, nivel: 1, raio: 30, quando: () => !!J.feitos.cerco });
