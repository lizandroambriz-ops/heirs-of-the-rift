/* =====================================================================
   7k. OS CAPÍTULOS 9 A 12: quem fala e o que diz
   ===================================================================== */
Object.assign(VOZES, {
  espiao9: { nome: 'O espião', fn: espiao, esc: 2.5, tom: 330, o: () => ({ cor: '#4c9a3f', cor2: '#33702a', vista: 1 }) },
  vigia: { nome: 'O Vigia', fn: vigia, esc: 1.7, tom: 60, o: () => ({ humor: 'raiva' }) },
  darianC: { nome: 'Darian', fn: darian, esc: 2.5, tom: 170, o: () => ({ caos: 1, humor: 'raiva' }) },
  malakar: { nome: 'Malakar', fn: malakar, esc: 1.75, tom: 90, o: () => ({}) },
});
/* ---------- Capítulo 9: Os Sete Abismos ---------- */
Object.assign(GUIAO, {
  falta9: [['guarda', 'Espera, {N}! Há um espião na nossa aldeia. Não a podes deixar sozinha agora.'], ['guarda', 'Primeiro, descobrimos quem é. Depois, o castelo!']],
  cap9: [
    ['azrakh', 'Psst! {N}! Anda alguém a seguir a nossa sombra. E a nossa sombra sou eu!'], ['luis', 'Quem anda aí?!'], ['', 'Um vulto de capuz fugiu por entre as árvores. No chão, ficou um papel.'],
    ['mira', 'Look! A message! But I can not read it.'], ['luis', 'Nem eu... Está em código! Vamos decifrá-lo.'],
  ],
  cap9Codigo: [
    ['mestra', 'Conheço este sinal. É o dos Sete Abismos. São eles que mandam nos bandidos.'], ['guarda', 'E têm um espião dentro da nossa aldeia! Eu bem o vi, ontem à noite.'],
    ['mira', 'Who was he? Where was he? Why?'], ['luis', 'Quem, onde e porquê. É isso mesmo, Mira! Vamos falar com o Guarda.'],
  ],
  cap9Guarda: [['guarda', 'Ontem entraram na aldeia muitas pessoas de capa. Só uma é o espião.'], ['guarda', 'Tenho pistas. E a Mira também viu qualquer coisa. Ajuda-me a juntar tudo!']],
  cap9Espiao: [
    ['espiao9', 'Está bem, está bem! Apanhaste-me. Eu só levo recados!'], ['luis', 'Recados de quem?'], ['espiao9', 'Dos Sete. Encontram-se debaixo da ponte velha. Toma a chave da entrada.'],
    ['espiao9', 'Mas tem cuidado com os vigias. As lanternas deles veem tudo!'], ['menina', 'E o Darian? Ninguém o vê há dias.'], ['luis', 'Ele volta, Bia. Ele volta sempre.'],
  ],
  salaA: [
    [['', 'Debaixo da ponte velha havia uma escada. Lá em baixo, as tochas ardiam cor-de-rosa.'], ['azrakh', 'Chiu! Os vigias têm lanternas. Se a luz te apanhar, voltas para trás.'], ['luis', 'Então vou de coluna em coluna, como uma sombra.'], ['azrakh', 'Disso percebo eu!']],
    [['luis', 'Uma porta com três fechaduras.'], ['azrakh', 'A primeira tem números, a segunda está em inglês, e a terceira tem um mapa. Que banquete!']],
    [['', 'Era uma sala redonda. No meio, uma mesa. E à volta da mesa, sete cadeiras.'], ['luis', 'Seis têm dono. E a sétima... tem o meu nome.']],
  ],
  mesa7: [
    ['barao', 'Bem-vind{o|a}, {N}. Estávamos à tua espera.'], ['machadao', 'Olha quem é {ele|ela}! Ainda me dói a cabeça.'], ['flecha', 'Eu nunca falho um tiro. Contigo, falhei. Isso quer dizer alguma coisa.'], ['barbatana', 'Arrr! Uma mesa sem sete não se aguenta.'], ['trovoada', 'Zás! Senta-te depressa, que eu não gosto de esperar.'],
    ['barao', 'A sétima cadeira é tua. Traz o teu dragão do Caos, e o Malakar dá-te toda a força do mundo.'], ['luis', 'E o que é que ele quer em troca?'], ['barao', 'Uma coisa de nada: que nunca mais abras um livro.'], ['azrakh', 'NUNCA MAIS?! E o que é que eu comia?!'],
  ],
  mesaSenta: [['azrakh', 'Nem penses! Essa cadeira cheira a fumo.'], ['luis', 'Tens razão. Que ideia a minha!']],
  mesaNao: [['luis', 'Não. Força sem cabeça é só caos.'], ['barao', 'Que pena. Então a cadeira será de outra pessoa. Há sempre alguém farto de estudar...'], ['', 'Os seis levantaram-se e desapareceram dentro da fenda. A porta fechou-se com estrondo.'], ['vigia', 'EU VEJO TUDO. E ESTOU A VER-TE A TI.']],
  vigiaFim: [
    ['vigia', 'O MEU OLHO... TÃO CANSADO... HÁ CEM ANOS QUE NÃO DURMO...'], ['', 'A máscara caiu. E de dentro da capa saiu um mocho pequenino, que adormeceu logo ali.'], ['luis', 'Coitado! Era só sono.'],
    ['mira', 'Look! There is a map on the table!'], ['luis', 'É o mapa dos sete reinos! Agora já sei onde fica tudo.'], ['azrakh', 'Mas a sétima cadeira ainda está vazia. Quem é que se vai sentar nela?'],
  ],
});
/* ---------- Capítulo 10: O Castelo do Corvo ---------- */
GUIAO.entraCap[10] = [['', 'As letras do portão acenderam-se, uma a uma: SÓ ENTRAM GUARDIÕES.'], ['luis', 'Eu tenho a medalha.'], ['', 'E o portão abriu-se, devagarinho, com um rangido.'], ['mira', 'A real castle! The king is not at home, I hope.'], ['azrakh', 'Cheira a coroas enferrujadas. E a contas de dividir!']];
/* ---------- Capítulo 11: A Traição de Darian ---------- */
Object.assign(GUIAO, {
  falta11: [['mestra', 'Espera, {N}! Antes da torre, preciso da tua ajuda no Coliseu.'], ['mestra', 'Aconteceu lá uma coisa muito estranha.']],
  cap11: [
    ['mestra', '{N}! Hoje há o Grande Torneio do Coliseu. Entram oito, e só um fica de pé. Chama-se Torneio da Sobrevivência.'], ['guarda', 'Mas temos um problema. Ontem à noite, alguém abriu o portão do Coliseu e deixou entrar uma sombra.'],
    ['menina', 'Eu vi! Tinha olhos cor-de-rosa!'], ['mestra', 'Estes alunos estavam lá. Mas há sempre um que mente. Se descobrires quem é, ficamos a saber a verdade.'],
  ],
  cap11Fim: () => [
    ['c0', 'Está bem, eu conto! Menti porque tive medo.'], ['c0', 'Quem abriu o portão foi o Darian.'], ['luis', 'O Darian?! Não pode ser!'], ['mira', 'Darian? No! He is our friend. I am so sad.'],
    ['mestra', 'Ele vai estar no torneio, {N}. Vai lá, e vê com os teus olhos.'],
  ],
  sobrevive: [
    ['mestra', 'Oito lutadores, e cada um por si! Quem cair, sai. No fim há perguntas, e quem sabe responder ganha força.'], ['darianC', 'Olá, {N}. Já não preciso de companheiros.'], ['luis', 'Darian! Andámos à tua procura por todo o lado!'],
    ['darianC', 'Toda a gente me dizia: estuda, espera, pensa. O Malakar só me disse uma palavra: toma.'], ['mira', 'Darian, please! Come back!'], ['darianC', 'Que comece a luta.'],
  ],
  restamDois: [['mestra', 'Restam dois! {N} e Darian!'], ['darianC', 'Só nós dois. Como sempre.'], ['luis', 'Essa força não é tua, Darian.'], ['darianC', 'É MINHA AGORA!'], ['azrakh', 'É o Caos! Consigo cheirá-lo daqui. Deixa-me comer umas respostas primeiro!']],
  darianFim: [
    ['darianC', 'Como... como é que ainda me vences?!'], ['luis', 'Porque não luto sozinh{o|a}. Volta connosco, Darian.'], ['mira', 'Please, come home. We are your friends.'], ['darianC', 'Amigos? Tu ganhas sempre. E eu fico sempre em segundo!'], ['luis', 'Eu não te quero vencer. Quero-te de volta!'],
    ['', 'Por um instante, os olhos dele voltaram a ser castanhos.'], ['darian', '{N}... é tarde. A sétima cadeira... já é minha.'], ['', 'Abriu-se uma fenda atrás dele. E o Darian desapareceu.'],
  ],
  azrakh2: [['mira', 'I am sorry, {N}.'], ['luis', 'Ele olhou para mim, Mira. O nosso amigo ainda está lá dentro.'], ['azrakh', 'Glup! Engoli um bocadinho do Caos que ele trazia. Sinto-me... esquisito. Sinto-me... MAIOR!']],
});
/* ---------- Capítulo 12: A Torre dos Dragões ---------- */
GUIAO.entraCap[12] = [['luis', 'É aqui. A Torre dos Dragões.'], ['mira', 'Your mum and dad are up there. Go, {N}!'], ['azrakh', 'Três fechaduras, três enigmas. Deixa-me comer o primeiro!']];
