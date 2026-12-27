/* =====================================================================
   1m. OS CAPÍTULOS 17 A 20: dividir pelos quatro portões, a escola velha,
   as cinco portas, os três finais e a Fenda Sem Fim  (aqui não se desenha nada)
   ===================================================================== */
/* ---------- Capítulo 17: dividir soldados e comida pelos quatro portões ----------
   Devolve o que se pede, quanto há para dividir e quanto vai para cada portão (pela ordem N, L, S, O) */
function geraDivide(gr, k) {
  gr = lim(gr, 0, 2); const tipo = k % 3 === 0 ? 'partes' : k % 3 === 1 ? 'soldados' : 'cantis'; let certa, diz, nota = ['', '', '', ''], coisa, porque;
  if (tipo === 'partes') {
    if (gr < 1) { const n = inteiro(2, 4); certa = [n, n, n, n]; coisa = 'escudo'; diz = `Divide ${n * 4} escudos em partes iguais pelos quatro portões.`; porque = () => `${n * 4} a dividir por 4 dá ${n}.`; }
    else { const terco = gr > 1 && Math.random() < 0.6, n = inteiro(1, terco ? 2 : 3), tot = terco ? 9 * n : 6 * n, sul = terco ? 3 * n : 3 * n, outros = terco ? 2 * n : n; certa = [outros, outros, sul, outros]; coisa = 'soldado'; diz = `Há ${tot} soldados. ${terco ? 'Um terço' : 'Metade'} vai para o portão sul. Os outros dividem-se em partes iguais pelos outros três.`; porque = i => (i === 2 ? `${terco ? 'Um terço' : 'Metade'} de ${tot} é ${sul}.` : `Sobram ${tot - sul}. A dividir por 3, dá ${outros}.`); }
  } else {
    const r = tipo === 'soldados' ? [2, escolhe([3, 4]), escolhe([5, 6, 7])][gr] : [2, 3, 4][gr], max = tipo === 'soldados' ? [3, 4, 4][gr] : 3, s = []; do { s.length = 0; for (let i = 0; i < 4; i++) s.push(inteiro(1, max)); } while (new Set(s).size < 2);
    if (tipo === 'soldados') { certa = s; coisa = 'soldado'; nota = s.map(v => `${v * r} bandidos`); diz = `Cada soldado aguenta ${r} bandidos. Quantos soldados vão para cada portão?`; porque = i => `${s[i] * r} a dividir por ${r} dá ${s[i]}.`; }
    else { certa = s.map(v => v * r); coisa = 'cantil'; nota = s.map(v => (v === 1 ? '1 soldado' : `${v} soldados`)); diz = `Cada soldado leva ${r} cantis de água. Quantos cantis vão para cada portão?`; porque = i => `${s[i]} × ${r} = ${s[i] * r}.`; }
  }
  return { tipo, certa, diz, nota, coisa, porque, total: certa.reduce((a, b) => a + b, 0) };
}

/* ---------- Capítulo 18: a escola velha. J.feitos.c18 ----------
   0 = ainda não entrou, 1 = apanha as memórias (m18_0 a m18_3), 2 = já as pôs por ordem, 3 = viu a memória do Malakar */
const passo18 = () => J.feitos.c18 || 0, temMemoria = k => !!J.feitos['m18_' + k], memoriasN = () => [0, 1, 2, 3].filter(temMemoria).length;
const BILHETE = ['', ['VOLTA', 'PARA', 'CASA'], 'Volta para casa. Aurora.'];                // a mensagem em código dentro do livro
/* A história por ordem: [grau, o que se pede, os passos do mais antigo para o mais novo, o que se diz no fim] */
const HIST18 = [
  [0, 'Põe por ordem: do mais antigo para o mais novo.', ['Os dinossauros', 'As pirâmides do Egito', 'Os castelos', 'Os telemóveis'], 'Dos dinossauros aos telemóveis passaram milhões de anos!'],
  [0, 'Como se viajava? Do mais antigo para o mais novo.', ['A pé', 'A cavalo', 'De comboio', 'De avião'], 'Primeiro a pé, e só muito depois a voar.'],
  [0, 'Como se mandavam recados? Do mais antigo para o mais novo.', ['Desenhos nas grutas', 'Cartas levadas a cavalo', 'Telefone com fio', 'Mensagens no telemóvel'], 'As pessoas sempre quiseram contar coisas umas às outras.'],
  [1, 'A história de Angola, por ordem.', ['1482: Diogo Cão chega à foz do rio Congo', '1576: nasce a cidade de Luanda', '1624: Njinga torna-se rainha', '1975: Angola fica independente', '2002: chega a paz'], 'Foram mais de quinhentos anos de história!'],
  [1, 'A história de Portugal, por ordem.', ['1143: Portugal é um reino', '1500: Cabral chega ao Brasil', '1755: o grande terramoto de Lisboa', '1910: nasce a República', '1974: o 25 de Abril'], 'Portugal tem quase novecentos anos.'],
  [1, 'A história do mundo, por ordem.', ['1492: Colombo chega à América', '1789: a Revolução Francesa', '1903: voa o primeiro avião', '1969: alguém pisa a Lua'], 'Entre o primeiro avião e a Lua passaram só 66 anos!'],
  [2, 'Lê os séculos e põe por ordem.', ['Século XII: Portugal é um reino', 'Século XV: Diogo Cão chega ao Congo', 'Século XVII: a rainha Njinga', 'Século XIX: o Brasil fica independente', 'Século XX: Angola fica independente', 'Século XXI: a paz em Angola'], 'XII, XV, XVII, XIX, XX, XXI: já lês números romanos!'],
  [2, 'O Reino do Congo, século a século.', ['Século XIV: nasce o Reino do Congo', 'Século XV: chegam os navios de Diogo Cão', 'Século XVI: nasce Luanda', 'Século XX: a independência'], 'Mbanza Congo, a capital do reino, é Património Mundial.'],
  [2, 'O mundo, século a século.', ['Século V: cai o Império Romano do Ocidente', 'Século XIV: Mansa Musa, o rei do ouro do Mali', 'Século XV: Gutenberg imprime livros', 'Século XVIII: a Revolução Francesa', 'Século XX: alguém pisa a Lua'], 'O V vale 5, o X vale 10 e o I vale 1.'],
];

/* ---------- Capítulo 19: as cinco portas. J.feitos.c19 = portas já abertas (0 a 5); 6 = o Darian está livre ---------- */
const passo19 = () => J.feitos.c19 || 0;
/* A última porta pergunta a matéria em que ele precisa de mais treino. Fica escolhida da primeira vez que lá chega */
const fracaDele = () => SABERES.slice().sort((a, b) => nivelH(a) + jeito(a) * 0.5 - nivelH(b) - jeito(b) * 0.5)[0], materia19 = k => (k < 4 ? SABERES[k] : (J.fraca = J.fraca || fracaDele()));
/* Que guardião está em cada porta: ver guardiaoP, em 3j */
const GUARDA19 = [1, 2, 3, 4, 0];
{ const base4 = novoLuis; novoLuis = () => Object.assign(base4(), { fraca: null, final: null, recSF: 0 }); J = novoLuis(); }

/* ---------- Capítulo 20: os três finais. J.final = o último que escolheu; J.feitos.fim_* = os que já viu ---------- */
const FINAIS = ['vencer', 'libertar', 'guardar'], viuFinal = q => !!J.feitos['fim_' + q], finaisN = () => FINAIS.filter(viuFinal).length, sabeNome = () => !!J.feitos.nomeB || !!J.feitos.cap18;

/* ---------- A Fenda Sem Fim: grupos cada vez mais fortes, e uma pergunta entre eles ----------
   Cada andar é uma luta. De cinco em cinco há um chefe. A vida não volta sozinha: quem acerta na pergunta recupera */
const BICHOS_SF = ['gosma', 'cogumelo', 'cristal', 'morcego', 'yeti', 'brasa', 'raposa', 'diabrete', 'olho', 'espectro', 'cavaleiro', 'caranguejo', 'alforreca', 'tubarao', 'centelha', 'aguia', 'armadura'];
const nivelSF = n => Math.max(1, meuNivel() - 5 + Math.floor(n * 0.7));
/* Quanto valem os inimigos: a vida e o murro no primeiro andar, e quanto sobem em cada um. Afinado com heróis a sério (simula20 com REAL) */
const PESO_SF = { vida: 0.5, murro: 0.32, sobeV: 0.02, sobeM: 0.007, chefeV: 0.7, chefeM: 0.4, sobeC: 0.004 };
function andarSF(n) {
  const N9 = nivelSF(n), q9 = Math.min(6, 3 + Math.floor(n / 3)), tipos = algumas(BICHOS_SF, 2 + (n > 3 ? 1 : 0)); return Array.from({ length: q9 }, (_, i) => { const esp = tipos[i % tipos.length], C = CORPOS[esp]; return { esp, nome: '', nivel: N9, vida: lim(C.vida, 7, 19) * PESO_SF.vida * (1 + Math.min(0.9, n * PESO_SF.sobeV)), murro: PESO_SF.murro * (n < 4 ? 0.55 + n * 0.12 : 1) + Math.min(0.45, n * PESO_SF.sobeM), golpes: C.golpes, perto: C.perto, r: C.r }; });
}
/* O chefe de cada cinco andares: um dos que ele já conhece */
const CHEFES_SF = [() => ({ ...ADV.vigia(), vida: 56 }), () => { const i = inteiro(0, 5); return { ...CAMPEAO(i), vida: 56 }; }, () => ({ esp: 'guardiaoP', quem: 'g' + inteiro(0, 4), nome: 'Guardião de Pedra', vida: 60, murro: 0.66, r: 25, golpes: ['corteG', 'salta', 'onda'], perto: 78 }), () => ({ ...ADV.cavaleiro(), vida: 62 })];
const chefeSF = n => { const c = CHEFES_SF[(Math.floor(n / 5) - 1) % CHEFES_SF.length](); return { ...c, vida: Math.round(c.vida * PESO_SF.chefeV * (1 + Math.min(0.5, n * 0.012))), nivel: nivelSF(n) + 2, murro: PESO_SF.chefeM + Math.min(0.3, n * PESO_SF.sobeC), materias: baralha(TRES_M.slice()), capQ: 20, cortes: [0.5] }; };
