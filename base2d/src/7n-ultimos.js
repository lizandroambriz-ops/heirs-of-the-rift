/* =====================================================================
   7n. OS CAPÍTULOS 17 A 20: quem fala e o que diz
   ===================================================================== */
Object.assign(VOZES, {
  malaNovo: { nome: 'Malakar', fn: malaNovo, esc: 1.75, tom: 260, o: () => ({ humor: 'calmo' }) }, malakarB: { nome: 'Malakar', fn: malakar, esc: 1.75, tom: 120, o: () => ({ bom: 1, humor: 'calmo' }) }, auroraN: { nome: 'Aurora', fn: gente, esc: 2.4, tom: 430, o: () => ({ quem: 'auroraN' }) },
  sombraG: { nome: 'A Sombra', fn: sombraG, esc: 0.98, tom: 50, o: () => ({ humor: 'raiva' }) },
});
for (let k = 0; k < 5; k++) VOZES['g' + k] = { nome: 'Guardião', fn: guardiaoP, esc: 1.5, tom: [85, 100, 110, 95, 90][k], o: () => ({ quem: 'g' + k, humor: 'calmo' }) };

/* ---------- Capítulo 17: A Guerra dos Sete Reinos ---------- */
Object.assign(GUIAO, {
  regresso7r: [
    ['ferreira', 'As duas chaves! Nunca vi metal assim. Até zumbem.'], ['', 'De repente, o céu ficou todo cor-de-rosa.'], ['malakar', '{N}... TENS AS MINHAS CHAVES E O MEU DRAGÃO. VOU BUSCÁ-LOS.'], ['luis', 'Malakar!'], ['azrakh', 'Eu não sou de ninguém! Eu sou {do|da} {N}!'],
    ['mestra', 'Ele vai atacar primeiro. Mas desta vez não estás sozinh{o|a}.'], ['r3', 'Os cavaleiros do Corvo já vêm a caminho.'], ['r0', 'E as Raízes também! E o Gelo, e o Fogo, e o Mar, e a Tempestade.'], ['guarda', 'Sete reinos na nossa muralha! Quando estiveres pront{o|a}, fala comigo, Majestade.'],
  ],
  divide17: [['guarda', 'Os inimigos vêm pelos quatro portões ao mesmo tempo. Se faltar gente num deles, entram todos por aí.'], ['r3', 'Temos soldados e água. Mas não chegam para desperdiçar.'], ['luis', 'Então temos de os dividir bem. Dá-me o mapa da muralha.']],
  divide17Fim: [['guarda', 'Nem um a mais, nem um a menos! Nunca vi contas tão bem feitas.'], ['r2', 'Cada soldado no seu lugar. A muralha está pronta!']],
  cercoFimR: [
    ['baraoB', 'A sombra... foi-se embora. Onde estou? O que é que eu fiz?'], ['menina', 'Fizeste asneiras! Muitas, muitas, muitas!'], ['baraoB', 'Perdoem-me. Eu queria mandar em tudo, e acabei mandado por ela.'], ['luis', 'Vais ajudar a arranjar o que estragaste. E começas pela cozinha.'], ['baraoB', 'Eu... sei descascar batatas.'],
    ['baraoB', '{N}, ouve. A Besta não dá só ordens. Às vezes, de noite, ela chora. E diz sempre o mesmo nome: Aurora.'], ['mestra', '...'], ['mestra', 'Então é verdade. {N}, chegou a hora de te contar tudo.'],
  ],
});
/* ---------- Capítulo 18: A Verdade de Malakar ---------- */
Object.assign(GUIAO, {
  falta18: [['mestra', 'Espera, {N}! Não podes entrar aí sem saber a verdade.'], ['mestra', 'Vem comigo à escola velha. É importante.']],
  cap18: [
    ['mestra', 'Lembras-te do meu melhor amigo? O que ganhou comigo o Torneio dos Sete Reinos?'], ['luis', 'Disse que um dia me contava o que lhe aconteceu.'], ['mestra', 'É hoje. Por baixo das ruínas há uma escola muito antiga. Foi lá que tudo começou.'],
    ['azrakh', '{N}... eu conheço esse sítio. Não sei porquê, mas tenho frio.'], ['mestra', 'Eu vou contigo.'],
  ],
  velha: [
    ['', 'Era uma sala de aula. As mesas ainda estavam no sítio, cheias de pó.'], ['mestra', 'Há cinquenta anos que não entrava aqui.'], ['azrakh', 'Olha! Há bocadinhos de luz pelo chão.'],
    ['mestra', 'São memórias. Quando uma sombra engole uma pessoa, as memórias caem, como migalhas.'], ['luis', 'Então vamos apanhá-las todas.'],
  ],
  velhaFim: [['mestra', 'Estão as quatro. Agora leva-as ao mural, na parede do fundo.'], ['mestra', 'Uma história só se percebe quando está por ordem.']],
  espelho: [['', 'O mural rodou, e atrás dele apareceu um espelho. Mas o espelho não mostrava a cara {do|da} {N}.'], ['luis', 'Quem é este rapaz?'], ['mestra', 'É ele. É o Malakar, no dia em que fechou os livros.'], ['mestra', 'Se tocares no espelho, vês a última memória. Com os olhos dele.'], ['azrakh', 'Não tenhas medo. Eu seguro-te a sombra.']],
  memoria: [['malaNovo', 'Tenho toda a força do mundo. E nunca mais preciso de estudar!']],
  engolido: [['sombraG', 'TENS A FORÇA TODA. MAS NÃO SABES RESPONDER.'], ['malaNovo', 'Eu sabia! Eu sabia isto tudo... Porque é que já não consigo ler?!'], ['sombraG', 'PORQUE FECHASTE OS LIVROS. AGORA ÉS MEU.'], ['malaNovo', 'Aurora... AURORA!'], ['', 'E a sombra fechou-se por cima dele.']],
  verdade: [
    ['luis', 'Ele tinha a força toda do mundo. E não chegou.'], ['mestra', 'A sombra cresceu, cresceu, e ficou do tamanho de uma montanha. Hoje chamam-lhe a Besta das Fendas.'], ['luis', 'A Besta... é o Malakar?!'], ['mestra', 'É. Já ninguém sabe o nome verdadeiro dela. Só nós.'],
    ['azrakh', 'Agora já me lembro. Eu nasci nessa noite. Sou o bocadinho dele que ainda queria aprender.'], ['luis', 'Então é por isso que ele te quer de volta.'], ['mestra', 'Se um dia estiveres à frente da Besta, lembra-te do nome dela. Pode ser que ela te oiça.'],
  ],
});
/* As quatro memórias: o que se encontra e o que se ouve depois de acordar cada uma */
const MEMORIAS = [
  { antes: [['', 'Na madeira da mesa estavam gravados dois nomes: AURORA e MALAKAR.'], ['luis', 'O Malakar andou nesta escola?!'], ['mestra', 'Era o melhor aluno da turma. E o meu melhor amigo.']], depois: [['malaNovo', 'Aurora, despacha-te! Se acabares a conta, mostro-te um ninho de dragões.'], ['auroraN', 'Só um minuto! Ainda me falta a última.']] },
  { antes: [['', 'No quadro havia uma conta escrita com números romanos.'], ['mestra', 'Fomos nós que a escrevemos. Ele ensinou-me a lê-los em cinco minutos.']], depois: [['malaNovo', 'Viste? O X vale dez e o V vale cinco. É fácil, quando alguém explica com calma.'], ['auroraN', 'Vais ser o melhor professor do mundo!']] },
  { antes: [['', 'Entre os livros da estante estava um bilhete em inglês.'], ['mestra', 'Escrevíamos recados em inglês, para mais ninguém perceber.']], depois: [['malaNovo', 'We were friends yesterday. We are friends today.'], ['auroraN', 'And we will be friends tomorrow!']] },
  { antes: [['', 'Em cima do banco estava um livro fechado com correntes. A capa estava queimada.'], ['mestra', 'Foi nessa noite. Apareceu-lhe uma sombra, e disse-lhe: «Fecha os livros, e dou-te toda a força do mundo.»'], ['luis', 'E ele disse que sim?'], ['mestra', 'Disse. E eu escondi uma mensagem dentro do livro dele. Será que ele a leu?']], depois: [['mestra', 'Volta para casa. Foi o que eu lhe escrevi.'], ['luis', 'Ele nunca abriu o livro...'], ['mestra', 'Não. Nunca mais abriu nenhum.']] },
];
/* ---------- Capítulo 19: O Desafio dos Guardiões ---------- */
Object.assign(GUIAO, {
  falta19: [['guarda', 'Majestade! Antes do Coração há cinco portas mais pequenas. E cada uma tem um guardião!'], ['guarda', 'Venha ver. O caminho está no mapa.']],
  cap19: [
    ['guarda', 'Majestade! No campo de batalha abriu-se uma escada. Lá em baixo há cinco portas de pedra.'], ['mestra', 'São as portas dos Guardiões. Foram feitas para ninguém chegar à Besta sem estar preparado.'], ['mestra', 'Cada porta tem um guardião, e cada guardião tem uma matéria.'],
    ['mira', 'Five doors? We can do it together!'], ['menina', '{N}... Eu espreitei. O Darian está lá no fundo. Está a chorar.'], ['luis', 'O Darian?! Vamos já!'],
  ],
  darian19: [
    ['', 'Atrás da última porta estava o Darian, de joelhos. O martelo dele deitava faíscas cor-de-rosa.'], ['darianC', 'Não te aproximes! A força... já não me obedece!'], ['luis', 'Eu não vim lutar contigo. Vim buscar-te.'], ['mira', 'We are here, Darian!'], ['darianC', 'FOGE, {N}!'],
    ['azrakh', 'É o Caos que manda nele! Cansa-o, {N}, e eu como o resto.'],
  ],
  volta19: [
    ['', 'O Azrakh abriu a boca e engoliu o Caos todo, até à última faísca.'], ['azrakh', 'Burp! Perdão.'], ['darian', '{N}? Mira? Onde é que eu estou?'], ['mira', 'You are with your friends.'], ['darian', 'Eu queria ser o mais forte. E fiquei sozinho.'], ['luis', 'Sozinho, nunca. Nós não desistimos de ti.'],
    ['darian', 'Desculpa. E... ensinas-me as tabuadas? Eu nunca percebi a do sete.'], ['azrakh', 'Eu ajudo! Tu acertas, e eu como.'], ['luis', 'Vamos os três. Só falta uma porta.'],
  ],
});
/* O que diz cada guardião, antes da pergunta e depois de vencido */
const FALA_G = [
  { antes: [['g1', 'EU GUARDO A PORTA DA LÓGICA. QUEM NÃO PENSA NÃO PASSA.']], depois: [['g1', 'PENSAS BEM E LUTAS BEM. PASSA.']] }, { antes: [['g2', 'EU GUARDO A PORTA DOS NÚMEROS. MOSTRA-ME AS TUAS CONTAS.']], depois: [['g2', 'CONTAS CERTAS. PASSA.']] },
  { antes: [['g3', 'I GUARD THE DOOR OF WORDS. SHOW ME WHAT YOU KNOW.']], depois: [['g3', 'WELL DONE. YOU MAY GO.']] }, { antes: [['g4', 'EU GUARDO A PORTA DO MUNDO. CONHECES A TERRA ONDE PÕES OS PÉS?']], depois: [['g4', 'CONHECES O MUNDO. PASSA.']] },
  { antes: () => [['g0', 'EU GUARDO A ÚLTIMA PORTA. PERGUNTO SEMPRE AQUILO EM QUE CADA UM PRECISA DE MAIS TREINO.'], ['g0', `E TU PRECISAS DE TREINAR ${HAB[materia19(4)].nome.toUpperCase()}.`], ['luis', 'Como é que sabes?!'], ['g0', 'EU VEJO TUDO O QUE JÁ APRENDESTE. E É MUITO.']], depois: [['g0', 'JÁ NÃO TENS NENHUM PONTO FRACO. PASSA.']] },
];
/* ---------- Capítulo 20: O Último Guardião ---------- */
GUIAO.entraCap[20] = [['darian', 'É aqui. Vamos contigo até à porta.'], ['mira', 'We are a team!'], ['mestra', 'Lembra-te de tudo o que aprendeste, {N}. E lembra-te do nome dele.'], ['azrakh', 'E, aconteça o que acontecer... lembra-te de mim.']];
{
  const antes9 = GUIAO.guarda[CORACAO], comNome = [['besta', 'EU SOU O PRINCÍPIO E O FIM DE TODAS AS FENDAS.'], ['luis', 'Não. Tu tens um nome.'], ['besta', 'NINGUÉM SABE O MEU NOME!'], ['luis', 'Nível 100. Quando eu comecei, o meu era 1. E não vim sozinh{o|a}!']];
  Object.defineProperty(GUIAO.guarda, CORACAO, { get: () => (sabeNome() ? comNome : antes9), enumerable: true, configurable: true });
  const dobros9 = GUIAO.dobros; GUIAO.dobros = () => (meuNivel() < 97 ? dobros9() : [['d0', 'Chegou a hora, {pequeno rei|pequena rainha}. A Besta tem nível 100.'], ['luis', `E eu tenho ${meuNivel()}. Já somos parecidos!`], ['d2', 'Estudaste tanto que já nem precisas de nós. Mas vamos ajudar-te na mesma.'], ['d8', 'Três níveis de cada um! Somos nove. São... muitos!'], ['luis', 'Nove vezes três. Vamos a isso!']]);
}
GUIAO.bestaCai = [['besta', 'NÃO... PODE... SER...'], ['', 'A Besta caiu de joelhos. No meio da sombra, alguém respirava devagarinho.'], ['azrakh', '{N}... agora és tu que escolhes como é que isto acaba.']];
