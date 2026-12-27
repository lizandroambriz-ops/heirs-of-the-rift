/* =====================================================================
   8l. O LIVRO DOS 20 CAPÍTULOS NO ECRÃ: o que já aconteceu, onde vai a
   história e os capítulos novos que ficaram para trás nos jogos antigos
   ===================================================================== */
/* O que aconteceu em cada um. Só se lê depois de o capítulo estar feito */
const RESUMO_CAP = ['',
  'O céu rasgou-se por cima da aldeia. {N} recebeu a espada do pai, ajudou três vizinhos e viu a sua sombra mexer-se sozinha.',
  'Na Academia, {N} passou cinco provas e conheceu o Darian e a Mira. E da sua sombra saiu o Azrakh!',
  'A primeira fenda está fechada. Na aldeia já nascem flores.',
  'Oito alunos, e uma só capa de campe{ão|ã}. {N} ganhou-a com a espada e com a cabeça.',
  'Quatro grupos de bandidos, um em cada portão. Mas a aldeia tinha um plano, e ficou de pé.',
  'No meio do gelo morava alguém que nunca falhava um tiro. {N} venceu, mas o Barão Corvo levou a Inês.',
  'Lava, géiseres e bombas! O fogo apagou-se, e lá ao fundo apareceu o castelo do Barão.',
  'Nas ruínas dos Guardiões, {N} ganhou a medalha. O Darian quis partir a porta, e foi-se embora sozinho.',
  'Sete cadeiras à volta de uma mesa, e um espião na aldeia. {N} descobriu tudo, e disse que não aos Sete Abismos.',
  'O portão do castelo abriu-se. A princesa Inês está livre!',
  'O Darian deixou entrar a força do caos. {N} teve de lutar contra um amigo.',
  'No alto da torre havia um dragão preso por uma coleira. {N} libertou-o, e abraçou a mãe e o pai.',
  'Nove dragões contaram o segredo: há sangue de dragão na família de {N}. E o Azrakh abriu as asas.',
  'No fundo do mar estava a primeira chave do Coração das Fendas.',
  'Por cima das nuvens, entre os relâmpagos, estava a segunda chave.',
  'Sete reinos, sete campeões. A bandeira mais alta foi a da nossa aldeia, e seis reinos ficaram amigos.',
  'O exército da sombra cercou a aldeia. A muralha aguentou, e os amigos vieram de longe.',
  'O Malakar foi o melhor amigo da Mestra Aurora, até fechar os livros. {N} descobriu o nome verdadeiro da Besta.',
  'Cinco portas, cinco Guardiões de Pedra e, lá ao fundo, um amigo. O Darian voltou!',
  'As fendas já não metem medo a ninguém. E agora há {um novo Guardião|uma nova Guardiã}.',
];
/* O convite para jogar um capítulo novo que ficou para trás */
const CONVITE_CAP = {
  5: 'Bandidos pelos quatro portões ao mesmo tempo! Ajuda quatro pessoas e defende a aldeia.', 8: 'Um torneio de três contra três e as ruínas dos Guardiões, com o Darian e com a Mira.',
  9: 'Há um espião na aldeia! Descobre quem é e entra no esconderijo dos Sete Abismos.', 11: 'O Grande Torneio do Coliseu: oito lutadores, cada um por si. E um amigo que mudou.',
  16: 'Sete reinos, sete campeões e um só vencedor.', 18: 'Uma escola por baixo das ruínas, quatro memórias e a verdade sobre o Malakar.', 19: 'Cinco portas de pedra. E, na última, um amigo que quer voltar.',
};
/* Os capítulos novos jogam-se pela ordem, e depois do exame da Academia. Devolve o que falta, ou '' */
function faltaExtra(n) {
  if (n === 5) return J.feitos.regresso1 ? '' : 'Fecha primeiro a Fenda das Raízes.'; if (!J.feitos.azrakh) return 'Passa primeiro o exame da Academia.';
  const a = CAP_NOVOS.find(x => x < n && capExiste(x) && !capFeito(x)); return a ? `Joga primeiro o capítulo ${a}.` : '';
}
const extraN = n => capSolto(n) && !capFeito(n) && capExiste(n) && CAP_NOVOS.includes(n), temExtra = () => CAP_NOVOS.some(extraN);
const botaoLivro = () => { const n = capJoga(); return `<button class="livroB" id="bLivro"><b>${n ? `Capítulo ${n}` : 'O livro da história'}</b><span>${n ? CAPITULOS[n] : temExtra() ? 'Há capítulos novos!' : 'Os 20 capítulos'}</span></button>`; };
function cartaLivro(volta) {
  if (M) M.parado = 'carta'; const a = capAgora() || 21, sai = volta || segue, g9 = [];
  for (let c = 0; c < 5; c++) { let l = ''; for (let n = c * 4 + 1; n < c * 4 + 5; n++) { const feito = capFeito(n), ex = extraN(n), aqui = n === capJoga(), ve = feito || ex || aqui || n < a; l += `<button data-n="${n}" class="${aqui ? 'aqui' : feito ? 'ok' : ex ? 'extra' : ''}" ${ve ? '' : 'disabled'}><b>${n}</b><span>${ve ? CAPITULOS[n] : '?'}</span><i>${feito ? '✓' : aqui ? 'Agora' : ex ? 'Novo!' : ''}</i></button>`; } g9.push(`<p class="mTit2">${NOMES_CAT[c]}</p><div class="livroL">${l}</div>`); }
  abre({ titulo: 'O livro da história', semFoco: true, fixo: true, corpo: `${temExtra() ? '<p>Os capítulos com «Novo!» não existiam quando lá passaste. Podes jogá-los agora!</p>' : ''}${g9.join('')}`, botoes: [['Fechar', sai, 'outro']] });
  for (const b of $('cartao').querySelectorAll('.livroL button')) b.onclick = () => { Som.toca('toque'); cartaCapitulo(+b.dataset.n, volta); };
}
function cartaCapitulo(n, volta) {
  const feito = capFeito(n), ex = extraN(n), aqui = n === capJoga(), fal = ex && !aqui ? faltaExtra(n) : '', outro = J.extra && J.extra !== n;
  abre({ titulo: `Capítulo ${n}`, semFoco: true, corpo: `<p class="premio">${CAPITULOS[n]}</p><p>${feito ? RESUMO_CAP[n] : aqui ? aSeguir() || 'É aqui que vai a tua história.' : CONVITE_CAP[n] || 'Este capítulo já ficou para trás.'}</p>${fal ? `<p><b class="ouroT">${fal}</b></p>` : ''}`, botoes: [...(ex && !aqui && !fal ? [[outro ? 'Jogar este em vez do outro' : 'Jogar este capítulo', () => comecaExtra(n)]] : []), ...(n === 20 && J.feitos.fim2 ? [[`Ver os finais (${finaisN()} de 3)`, () => cartaFinais(() => cartaCapitulo(20, volta))]] : []), ...(J.extra === n ? [['Continuar este capítulo', () => comecaExtra(n)], ['Voltar à história', () => { J.extra = 0; guarda(); cartaLivro(volta); }, 'outro']] : []), ['Voltar ao livro', () => cartaLivro(volta), 'outro']] });
}
function comecaExtra(n) { J.extra = n; guarda(); fecha(); if (M && M.i < 0) { M.parado = null; novidadesLivro(); } else vaiVila(); }
/* Quem já jogava é avisado uma vez de que há capítulos novos */
const avisaLivro = () => { if (J.feitos.livroVi >= PRONTOS || !temExtra() || !J.feitos.azrakh) return false; fala(GUIAO.livroNovo, () => { J.feitos.livroVi = PRONTOS; guarda(); cartaLivro(); }); return true; };
