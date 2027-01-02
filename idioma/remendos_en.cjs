/* O que tem de mudar no código para a versão em inglês, além dos textos do dicionário (en.json).
   Na versão inglesa a matéria «Inglês» passa a ser português: as listas trocam de lado, e é isso que quase todos estes remendos fazem.
   Cada remendo tem de encontrar o seu sítio uma vez (ou o número de vezes que se diz em terceiro lugar); se não encontrar, o traduz.cjs avisa.
   São aplicados antes do dicionário. Uma lista com o comentário SD à frente já está como deve ser, e o dicionário não lhe mexe. */
exports.js = {
  '1i-licoes.js': [
    ['romano(s), [romano(s + 1), romano(s - 1), romano(s + 2)]', 'ord9(s), [ord9(s + 1), ord9(s - 1), ord9(s + 2)]'], ['É o século ${romano(s)}.', 'É o século ${ord9(s)}.'],
    ["`${um9(c, 'centena')}, ${um9(d, 'dezena')} e ${um9(u, 'unidade')}.`", "`${um9(c, 'hundred')}, ${um9(d, 'ten')} and ${um9(u, 'unit')}.`"], ["`${um9(m, 'milhar')}, ${um9(c, 'centena')} e ${um9(d, 'dezena')}: ${numero(v)}.`", "`${um9(m, 'thousand')}, ${um9(c, 'hundred')} and ${um9(d, 'ten')}: ${numero(v)}.`"],
    [/const CONTRARIOS = \[\n[\s\S]*?\n\];/, `const CONTRARIOS = /*SD*/[
  [['hot', 'quente', 'frio'], ['big', 'grande', 'pequeno'], ['day', 'dia', 'noite'], ['yes', 'sim', 'não'], ['happy', 'feliz', 'triste'], ['up', 'cima', 'baixo']],
  [['fast', 'rápido', 'lento'], ['open', 'aberto', 'fechado'], ['new', 'novo', 'velho'], ['full', 'cheio', 'vazio'], ['tall', 'alto', 'baixo'], ['good', 'bom', 'mau'], ['clean', 'limpo', 'sujo']],
  [['strong', 'forte', 'fraco'], ['first', 'primeiro', 'último'], ['light', 'leve', 'pesado'], ['early', 'cedo', 'tarde'], ['easy', 'fácil', 'difícil'], ['dry', 'seco', 'molhado'], ['inside', 'dentro', 'fora']],
];`],
    [/const PASSADO = \[\n[\s\S]*?\n\];/, `const PASSADO = /*SD*/[
  [0, 'Ontem eu ___ feliz.', 'estava', ['estou', 'está', 'estão'], 'With eu, in the past, you say estava.'], [0, 'Eles ___ amigos há muito tempo.', 'eram', ['são', 'era', 'sou'], 'With eles, in the past, you say eram.'], [0, 'Ela ___ a minha professora no ano passado.', 'era', ['eram', 'são', 'sou'], 'With ela, in the past, you say era.'],
  [1, 'Nós ___ no castelo ontem.', 'estávamos', ['estamos', 'estava', 'estão'], 'With nós, in the past, you say estávamos.'], [1, 'Ontem à noite ele ___ um dragão.', 'viu', ['vê', 'ver', 'vejo'], 'The past of vê is viu.'], [1, 'Ontem eu ___ à escola.', 'fui', ['vou', 'vai', 'ir'], 'The past of vou is fui.'],
  [2, 'Ele ___ uma carta comprida na semana passada.', 'escreveu', ['escreve', 'escrever', 'escrevo'], 'The past of escreve is escreveu.'], [2, 'Ela ___ o livro perdido hoje de manhã.', 'encontrou', ['encontra', 'encontrar', 'encontro'], 'The past of encontra is encontrou.'], [2, '___ cansado ontem à noite?', 'Estavas', ['Estás', 'Está', 'Estou'], 'With tu, in the past, you say estavas.'],
];`],
    [/const TEXTOS_EN = \[\n[\s\S]*?\n\];/, `const TEXTOS_EN = /*SD*/[
  [0, 'Este é o Tomás. O Tomás tem um cão. O cão é preto.', 'What colour is the dog?', 'Black', ['White', 'Brown', 'Yellow'], 'O cão é preto: the dog is black.'], [0, 'A Ana tem sete anos. Gosta de gatos e de maçãs vermelhas.', 'What colour are the apples?', 'Red', ['Green', 'Yellow', 'Blue'], 'Maçãs vermelhas are red apples.'],
  [0, 'O rei está na torre. A chave está na mesa.', 'Where is the key?', 'On the table', ['In the tower', 'In the door', 'In the garden'], 'Na mesa means on the table.'], [0, 'Tenho dois irmãos e uma irmã.', 'How many brothers and sisters are there, in all?', '3', ['1', '2', '4'], 'Dois irmãos e uma irmã: 2 + 1 = 3.'],
  [1, 'O Leo levanta-se às sete. Come pão e depois vai para a escola de autocarro.', 'How does he go to school?', 'By bus', ['On foot', 'By car', 'By train'], 'De autocarro means by bus.'], [1, 'Estava a chover, por isso a Mia ficou em casa e leu um livro sobre baleias.', 'Why did Mia stay at home?', 'It was raining', ['She was ill', 'It was late', 'She was hungry'], 'Estava a chover: it was raining.'],
  [1, 'O leão velho é lento, mas é muito esperto. Os leões novos pedem-lhe ajuda.', 'Why do they ask him for help?', 'He is clever', ['He is fast', 'He is strong', 'He is young'], 'Esperto means clever.'], [1, 'No sábado vamos ao mercado. A minha mãe compra peixe e eu compro laranjas.', 'What does the mother buy?', 'Fish', ['Oranges', 'Bread', 'Meat'], 'A minha mãe compra peixe: my mother buys fish.'],
  [2, 'Ninguém abria o portão, porque todos pensavam que estava trancado. Uma menina empurrou-o, e ele abriu-se.', 'Why did the gate open?', 'It was not locked', ['The girl had the key', 'Someone broke it', 'The guard opened it'], 'Everyone thought it was locked, but nobody had tried.'],
  [2, 'O capitão tinha um mapa, mas o vento levou-o. Ele olhou para as estrelas e encontrou o caminho para casa.', 'How did he find the way?', 'With the stars', ['With the map', 'With the wind', 'With a compass'], 'Ele olhou para as estrelas: he looked at the stars.'],
  [2, 'A Sara é mais alta do que o Rui, e o Rui é mais alto do que a Eva.', 'Who is the shortest of the three?', 'Eva', ['Sara', 'Rui', 'They are the same'], 'Sara is taller than Rui, and Rui is taller than Eva.'], [2, 'Se fores educado, as pessoas ajudam-te. Se gritares, elas vão-se embora.', 'What makes people go away?', 'Shouting', ['Helping', 'Being polite', 'Saying sorry'], 'Se gritares means if you shout.'],
];`],
    ["nomes = { Seg: 'segunda', Ter: 'terça', Qua: 'quarta', Qui: 'quinta' }", "nomes = /*SD*/{ Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday' }"],
    ["escolhe([['soldado', 'soldados', 'pão', 'pães'], ['dragão', 'dragões', 'peixe', 'peixes'], ['portão', 'portões', 'guarda', 'guardas']])", "escolhe(/*SD*/[['soldier', 'soldiers', 'loaf', 'loaves'], ['dragon', 'dragons', 'fish', 'fish'], ['gate', 'gates', 'guard', 'guards']])"],
    [/const NOMES_H = \[[^\]]*\];/, "const ord9 = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'), um9 = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`; const NOMES_H = /*SD*/['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];"],
    [/const dizHoras = \(h, m\) => \([\s\S]*?\), Maiu = /, "const dizHoras = (h, m) => (m === 0 ? `${NOMES_H[h]} o'clock` : m === 15 ? `quarter past ${NOMES_H[h]}` : m === 30 ? `half past ${NOMES_H[h]}` : m === 45 ? `quarter to ${NOMES_H[h % 12 + 1]}` : m < 30 ? `${m} past ${NOMES_H[h]}` : `${60 - m} to ${NOMES_H[h % 12 + 1]}`), Maiu = "],
  ],
  '1j-casos.js': [['o = p => `${p.art} ${p.nome}`', 'o = p => p.nome']],
  '7b-enigmas.js': [["chave ${c ? 'azul' : 'dourada'}", "chave ${c ? 'blue' : 'golden'}"], ["chave ${i ? 'azul' : 'dourada'}", "chave ${i ? 'blue' : 'golden'}"], [/const CATEGORIAS = \[\n[\s\S]*?\n\];/, `const CATEGORIAS = /*SD*/[
  ['animals', ['dog', 'cat', 'horse', 'hen', 'lion', 'monkey', 'rabbit', 'elephant', 'fish']], ['fruit', ['banana', 'apple', 'grape', 'pear', 'watermelon', 'papaya', 'pineapple']], ['colours', ['blue', 'green', 'red', 'yellow', 'black', 'white']],
  ['parts of the body', ['hand', 'nose', 'ear', 'knee', 'arm', 'eye', 'mouth']], ['clothes', ['shirt', 'trousers', 'socks', 'coat', 'hat', 'skirt']], ['weapons', ['sword', 'bow', 'spear', 'axe', 'cannon']], ['months', ['January', 'March', 'May', 'July', 'August', 'December']],
  ['musical instruments', ['drum', 'guitar', 'flute', 'piano', 'trumpet']], ['school things', ['pencil', 'notebook', 'rubber', 'ruler', 'school bag']], ['people in the family', ['mother', 'father', 'uncle', 'grandma', 'cousin', 'sister']], ['ways to travel', ['car', 'plane', 'boat', 'train', 'bicycle']], ['furniture', ['table', 'chair', 'bed', 'cupboard', 'sofa']],
];`]],
  '7d-jogos.js': [/* a língua que se aprende é o português: a bandeira também */ [/ing: '<rect x="4" y="11"[^']*'/, "ing: '<rect x=\"4\" y=\"11\" width=\"40\" height=\"27\" rx=\"3\" fill=\"#dc2f2f\" stroke=\"#1c1320\" stroke-width=\"3\"/><path d=\"M5.5 12.5 H20.5 V36.5 H5.5Z\" fill=\"#128a4a\"/><circle cx=\"20.5\" cy=\"24.5\" r=\"6.6\" fill=\"#ffd93b\" stroke=\"#1c1320\" stroke-width=\"1.4\"/><path d=\"M17.4 20.8 h6.2 v4.6 a3.1 3.1 0 0 1 -6.2 0Z\" fill=\"#fff\" stroke=\"#dc2f2f\" stroke-width=\"1.7\"/>'"], ["['Espanhol', 'Inglês', 'Francês']", "/*SD*/['Spanish', 'French', 'German']"], ['{ \'+\': \'mais\', \'−\': \'menos\', \'×\': \'vezes\' }', '{ \'+\': \'plus\', \'−\': \'minus\', \'×\': \'times\' }'], 
    ["mais + ' minutos'", "mais + ' minutes'"], ['const CORES_EN = [', 'const CORES_EN = /*SD*/['], ['const VERBOS_EN = [', 'const VERBOS_EN = /*SD*/['], ['const FRASES_EN = [', 'const FRASES_EN = /*SD*/['],
    ["const NUMEROS_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];", "const NUMEROS_EN = /*SD*/['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];"],
    [/const ORDENA_EN = .*;/, "const ORDENA_EN = /*SD*/[[['Tenho', 'um', 'dragão', 'vermelho'], 'I have a red dragon'], [['A', 'vaca', 'dá', 'leite'], 'The cow gives milk'], [['Ela', 'é', 'uma', 'princesa'], 'She is a princess'], [['Nós', 'somos', 'muito', 'fortes'], 'We are very strong'], [['O', 'sol', 'é', 'amarelo'], 'The sun is yellow'], [['Eu', 'sei', 'voar'], 'I can fly'], [['Dá-me', 'a', 'chave'], 'Give me the key'], [['O', 'meu', 'pai', 'está', 'aqui'], 'My father is here'], [['O', 'cão', 'gosta', 'de', 'carne'], 'The dog likes meat'], [['Há', 'cinco', 'pássaros'], 'There are five birds'], [['Eu', 'bebo', 'água'], 'I drink water'], [['O', 'rei', 'tem', 'um', 'castelo'], 'The king has a castle']];"],
    ["const ONDE_EN = [['in', 'dentro da'], ['on', 'em cima da'], ['under', 'debaixo da'], ['next to', 'ao lado da']];", "const ONDE_EN = /*SD*/[['dentro da', 'in'], ['em cima da', 'on'], ['debaixo da', 'under'], ['ao lado da', 'next to']]; for (const q of CORES_EN) [q[0], q[1]] = [q[1], q[0]]; for (const q of VERBOS_EN) q.reverse(); for (const q of FRASES_EN.flat()) q.reverse();"],
    [/const SILABAS = \{.*?\};/, "const SILABAS = /*SD*/{ gato: 'C-AT', vaca: 'C-OW', cabra: 'G-OAT', macaco: 'MON-KEY', coelho: 'RAB-BIT', galinha: 'CHICK-EN', bola: 'B-ALL', casa: 'H-OUSE', mesa: 'TA-BLE', porta: 'D-OOR', livro: 'B-OOK', bolo: 'C-AKE', banana: 'BA-NA-NA', tomate: 'TO-MA-TO', milho: 'C-ORN', queijo: 'CH-EESE', cadeira: 'CH-AIR', cama: 'B-ED', barco: 'B-OAT', carro: 'C-AR', lua: 'M-OON', nuvem: 'CL-OUD', cobra: 'SN-AKE', abelha: 'B-EE', peixe: 'F-ISH', ovo: 'E-GG', cenoura: 'CAR-ROT', estrela: 'ST-AR', chave: 'K-EY', fogo: 'F-IRE', neve: 'SN-OW', porco: 'P-IG', tartaruga: 'TUR-TLE', borboleta: 'BUT-TER-FLY', elefante: 'EL-E-PHANT', montanha: 'MOUN-TAIN', mandioca: 'CAS-SA-VA' };"],
    ["['PA', 'LO', 'TI', 'BU', 'ZÉ', 'RÃ']", "['PA', 'LO', 'TI', 'BU', 'ZOO', 'RUN']"],
    [/const horaTxt = .*;/, "const horaTxt = (h, m) => (m === 0 ? `${h} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${h % 12 + 1}` : `${h}:${String(m).padStart(2, '0')}`), ROUPA_EN9 = { azul: 'blue', vermelha: 'red', verde: 'green', amarela: 'yellow' };"],
    ['`A roupa não é ${outra}.`', '`The clothes are not ${ROUPA_EN9[outra]}.`'], ['`A roupa é ${C.roupa}.`', '`The clothes are ${ROUPA_EN9[C.roupa]}.`'],
  ],
  '1c-longe.js': [['const PALAVRAS_EN = [', 'const PALAVRAS_EN = /*SD*/['], [/const CONTRARIOS_EN = .*;/, "const CONTRARIOS_EN = /*SD*/[['grande', 'pequeno'], ['rápido', 'lento'], ['quente', 'frio'], ['feliz', 'triste'], ['novo', 'velho'], ['dia', 'noite'], ['aberto', 'fechado'], ['cima', 'baixo'], ['sim', 'não'], ['bom', 'mau']]; for (const l9 of PALAVRAS_EN) for (const q9 of l9) q9.reverse();"]],
  '1g-perguntas.js': [['const NATUREZA_EN = [', 'const NATUREZA_EN = /*SD*/['], ['function perguntaNatEn(', 'for (const l9 of NATUREZA_EN) for (const q9 of l9) q9.reverse();\nfunction perguntaNatEn(']],
  '3d-fotos.js': [['const FOTOS = {', 'const FOTOS = /*SD*/{'], ['const NOME_PT = {', 'const NOME_PT = /*SD*/{']],
  '1b-aldeia.js': [["nome: 'milho', muitos: 'milhos'", "nome: 'corn', muitos: 'corn'"], ["nome: 'tomate', muitos: 'tomates'", "nome: 'tomato', muitos: 'tomatoes'"], ["nome: 'mandioca', muitos: 'mandiocas'", "nome: 'cassava', muitos: 'cassavas'"], ["nome: 'ovo', muitos: 'ovos'", "nome: 'egg', muitos: 'eggs'"], ["nome: 'galinha', muitos: 'galinhas'", "nome: 'hen', muitos: 'hens'"], ["nome: 'cabra', muitos: 'cabras'", "nome: 'goat', muitos: 'goats'"], ["nome: 'vaca', muitos: 'vacas'", "nome: 'cow', muitos: 'cows'"], ["nome: 'peixe', muitos: 'peixes'", "nome: 'fish', muitos: 'fish'"]],
  '8b-aldeia.js': [['({ leite: \'leite\', carne: \'carne\' }[b]', '({ leite: \'milk\', carne: \'meat\', pao: \'bread\' }[b]'], ['\'#ffffff\', \'cabra\']', '\'#ffffff\', \'goat\']'], ['aria-label="Nível ${J.obras[k]} de ${maxObra(k)}"', 'aria-label="Level ${J.obras[k]} of ${maxObra(k)}"'], ['`Semear ${BENS[p].nome}`', '`Semear ${BENS[p].muitos}`'], ["replace('Poção ', '').replace(/^d[aeo] /, m => (m ? '' : ''))", "replace(' Potion', '')"]],
  '8c-longe.js': [['placeholder="Escreve aqui" aria-label="Nome do dragão"', 'placeholder="Write here" aria-label="Dragon\'s name"']],
  '8e-heroi.js': [['aria-label="Roupa: ', 'aria-label="Clothes: ']],
  '1e-vila.js': [['const LADOS = { N: \'norte\', L: \'leste\', S: \'sul\', O: \'oeste\' }', 'const LADOS = { N: \'north\', L: \'east\', S: \'south\', O: \'west\' }']],
  '7j-casos.js': [['`«${q.msg[2]}»`', '`“${q.msg[2]}”`']],
  '8-jogo.js': [['\'#cdb4ff\', \'enigma\']', '\'#cdb4ff\', \'puzzle\']'], ["z.valor + ' moedas'", "z.valor + ' coins'"], ['aria-label="Nível ${n} de ${max || GRAU_MAX}"', 'aria-label="Level ${n} of ${max || GRAU_MAX}"'], ['aria-label="Dragão de ${ELEM[el].nome}"', 'aria-label="${ELEM[el].nome} Dragon"'], ['aria-label="${J.andar} de ${n} andares"', 'aria-label="${J.andar} of ${n} floors"'], ['aria-label="Baú ${i + 1}"', 'aria-label="Chest ${i + 1}"'], ["replace('.', ',')", "replace('.', '.')"], ["const faltam = (n, que) => (", "const faltam = (n, q9, que = { brecha: 'crack', selo: 'seal' }[q9] || q9) => ("]],
  '8i-vila.js': [['\'#bff0ff\', \'ajuda\']', '\'#bff0ff\', \'help\']'], ['\'#ffc22e\', \'reconstruir\']', '\'#ffc22e\', \'rebuild\']'], ['perdes, \'ataque\']', 'perdes, \'attack\']'], ['aria-label="${CUIDA[k].nome}: ${v} de 100"', 'aria-label="${CUIDA[k].nome}: ${v} of 100"'], ['aria-label="Lado ${LADOS[l]}: muralha ', 'aria-label="${LADOS[l]} side: wall '], ["'coisa', 'coisas'", "'thing', 'things'"], ["'pessoa', 'pessoas'", "'person', 'people'"], ["'arqueiro', 'arqueiros'", "'archer', 'archers'", 2], ["'casa', 'casas'", "'house', 'houses'", 2], ['`um ${BENS[b].nome}`', "({ ovo: 'an egg', tomate: 'a tomato', pao: 'some bread', feijao: 'some beans' }[b] || 'some ' + BENS[b].nome)"], ['`Portão ${LADOS[o]}`', '`${Maius(LADOS[o])} gate`']],
  '8j-capitulos.js': [['\'#8fdcf7\', \'aldeia\']', '\'#8fdcf7\', \'village\']', 2], ["replace('.', ',')", "replace('.', '.')", 3], ['`${artigo(v)} ${nomeV(v)}`', 'nomeV(v)'], ['`${artigo(q)} ${nomeV(q)}`', 'nomeV(q)']],
  '8k-lugares.js': [['\'dela\' : \'dele\'', '\'her\' : \'him\''], ['`${artigo(q)} ${nomeV(q).split(\',\')[0]}`', "nomeV(q).split(',')[0]"], ['`Portão ${LADOS[l]}!`', '`${Maiu(LADOS[l])} gate!`']],
  '8f-dois.js': [['aria-label="Atacar"', 'aria-label="Attack"'], ['aria-label="Esquivar"', 'aria-label="Dodge"'], ['aria-label="Saltar"', 'aria-label="Jump"'], ['aria-label="Poder 1"', 'aria-label="Power 1"'], ['aria-label="Poder 2"', 'aria-label="Power 2"'], ["return `${HEROIS[P.q.p].f ? 'a' : 'o'} ${P.q.nome}`;", 'return P.q.nome;']],
  '7f-longe.js': [["concha: ['concha', 'conchas']", "concha: ['shell', 'shells']"]],
  '7l-kiela.js': [['/apanhou/', '/caught/'], ["escudo: ['escudo', 'escudos', ", "escudo: ['shield', 'shields', "], ["soldado: ['soldado', 'soldados', ", "soldado: ['soldier', 'soldiers', "], ["cantil: ['cantil', 'cantis', ", "cantil: ['bottle', 'bottles', "]],
  /* as figuras: o nome que se ensina passa a ser o português */
  '7g-capitulos.js': [["Object.assign(FOTOS, {", "Object.assign(FOTOS, /*SD*/{"], [/Object\.assign\(NOME_PT, \{[^}]*\}\);/, "Object.assign(NOME_PT, /*SD*/{ imbondeiro: 'imbondeiro', palanca: 'palanca', welwitschia: 'welwitschia', mucua: 'múcua', ginguba: 'ginguba', medalha: 'medalha' }); for (const k9 in FOTOS) if (NOME_PT[k9]) { const a9 = FOTOS[k9][0]; FOTOS[k9][0] = NOME_PT[k9]; NOME_PT[k9] = a9; }"]],
  '1-regras.js': [["replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.')", "replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',')"]],
  /* a voz: ver voz_en.cjs */
  '6b-voz.js': require('./voz_en.cjs').remendos,
  '8p-voz.js': [['/ (em português|em inglês)$/', '/ (in English|in Portuguese)$/']],
  'tres/luz3.js': [['/ (em português|em inglês)$/', '/ (in English|in Portuguese)$/']],
  'tres/pergunta3.js': [['/ (em português|em inglês)$/', '/ (in English|in Portuguese)$/']],
  'tres/ritmo3.js': [["`Conversas: ${RITMO.curto ? 'curtas' : 'completas'}`", "`Talking: ${RITMO.curto ? 'short' : 'full'}`"]],
  'tres/voo3.js': [
    ["'#ffc22e', 'argolas']", "'#ffc22e', 'rings']"], ["'#ff7ab8', 'fenda']", "'#ff7ab8', 'rift']"],
    ['aria-label="Pausa"', 'aria-label="Pause"'],
    ['/ (em português|em inglês)$/', '/ (in English|in Portuguese)$/'], ["'×1,5'", "'×1.5'", 2], ['/\\b(dest[ea]s?|est[ea]s?|aquel[ea]s?|nest[ea]s?)\\b/i', '/\\b(this|these|those)\\b/i'],
    ["const curada9 = (i, s = 'curad') => s + (/^(Castelo|Coração)/.test(FENDAS[i].nome) ? 'o' : 'a');", "const curada9 = (i, s = 'healed') => s;"], ["curada9(I.i, 'trancad')", "'locked'"], ["curada9(i, 'trancad')", "'locked'"], ["curada9(I.i, 'abert') + '! '", "'open! '"], ["'#ffd84a', 'estrela']", "'#ffd84a', 'star']"], ["s[0] === 'a' ? '#ff9cc2' : s[0] === 'c'", "s[0] === 'o' ? '#ff9cc2' : s[0] === 'h'"],
    ['<span>Força</span>', '<span>Strength</span>'], ['<span>Aterrar</span>', '<span>Land</span>'], ['data-t="Espaço" aria-label="Cuspir fogo"', 'data-t="Space" aria-label="Breathe fire"'],
  ],
  'tres/ceu3.js': [["'#ffc22e', 'argola']", "'#ffc22e', 'ring']"], ["'#ff7ab8', 'chave']", "'#ff7ab8', 'key']"], ["'#8fe8ff', 'corrida']", "'#8fe8ff', 'race']"]],
  'tres/opcoes3.js': [["'Português.', ", ''], ["['English', '', 1]", "['English', ''], ['Português', '', 1]"]],
};

/* ---------- Etapa 1: enganos que só havia em inglês ---------- */
const junta9 = (p, l) => { exports.js[p] = (exports.js[p] || []).concat(l); };
junta9('1i-licoes.js', [
  ["const um9 = (n, w) => `${n} ${n === 1 ? w : w.endsWith('r') ? w + 'es' : w + 's'}`;\n", ''],   /* o inglês tem o seu */
  ["'Fogo', ['Sal', 'Maio', 'Boa Vista']", "/*SD*/['Fogo'][0], /*SD*/['Sal', 'Maio', 'Boa Vista']"],   /* nomes de terras não passam pelo dicionário */
  ["['Bragança', 'Guarda', 'Braga']", "/*SD*/['Bragança', 'Guarda', 'Braga']"],
  ["'Em que continente fica o Brasil?', 'América',", "'Em que continente fica o Brasil?', 'América do Sul',"],
]);
junta9('1c-longe.js', [["'Continente do Brasil', 'América',", "'Continente do Brasil', 'América do Sul',"]]);
junta9('7d-jogos.js', [["['O cão', 'A vaca', 'O coelho']", "/*SD*/['The dog', 'The cow', 'The rabbit']"]]);

/* ---------- Etapa 2: o bilhete da Inês vem em português, e as casas decimais levam ponto ---------- */
junta9('tres/licoes3.js', [['const ALHEIA = 0;', 'const ALHEIA = 1;'], ["String(v).replace('.', ',')", 'String(v)']]);
