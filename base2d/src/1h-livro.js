/* =====================================================================
   1h. O LIVRO DOS 20 CAPÍTULOS: quando está feito cada um, que portas
   fecha, e a passagem dos jogos começados antes  (aqui não se desenha nada)
   Um capítulo está feito quando FEITO_C[n]() é verdadeiro. Nos jogos que já
   iam mais à frente, os capítulos novos ficam como extra: J.feitos.sem8 = 1.
   ===================================================================== */
const FEITO_C = [() => 1,
  () => J.feitos.sombra, () => J.feitos.azrakh, () => J.fechadas >= 1, () => J.torneio >= 3,
  () => J.feitos.cap5, () => J.fechadas >= 2 && J.feitos.rapto, () => J.fechadas >= 3, () => J.feitos.cap8,
  () => J.feitos.cap9, () => J.feitos.salva, () => J.feitos.cap11, () => J.feitos.pais,
  () => J.sangue, () => J.fechadas >= 6, () => J.fechadas >= 7, () => J.feitos.cap16,
  () => J.feitos.cerco, () => J.feitos.cap18, () => J.feitos.cap19, () => J.feitos.fim2,
];
/* Os capítulos que não havia na versão 9, e até onde é que esta versão já os tem prontos */
const CAP_NOVOS = [5, 8, 9, 11, 16, 18, 19], PRONTOS = 20;
const capExiste = n => !CAP_NOVOS.includes(n) || n <= PRONTOS, capFeito = n => !!FEITO_C[n](), capSolto = n => !!J.feitos['sem' + n];
/* Em que capítulo vai a história. 0 = já acabou tudo o que há */
const capAgora = () => { for (let n = 1; n <= 20; n++) if (capExiste(n) && !capSolto(n) && !capFeito(n)) return n; return 0; };
/* O capítulo que se está a jogar: o da história, ou um dos extras, se ele o escolheu no livro */
const capJoga = () => J.extra || capAgora();
const catDe = n => Math.min(4, Math.floor((n - 1) / 4));

/* ---------- Que capítulos têm de estar feitos antes de cada fenda ---------- */
const ANTES_DE = { 1: [5], 3: [8, 9], 4: [11], 7: [18, 19] };
const falta1 = l => l.find(n => capExiste(n) && !capSolto(n) && !capFeito(n)) || 0;
const faltaCap = i => (J.livro ? falta1(ANTES_DE[i] || []) : 0);
/* Nos jogos novos a Academia vem antes da primeira fenda e o torneio antes do gelo. Num jogo antigo, nada disto fecha portas */
const portaCap = i => (!!J.feitos.porCapitulos && ((i === 0 && !J.feitos.azrakh) || (i === 1 && J.torneio < 3))) || faltaCap(i) > 0;

/* ---------- Passar um jogo antigo para esta versão: o que estava aberto continua aberto ---------- */
const abertaAntes = i => J.fechadas > i || (J.fechadas === i && !(J.feitos.porCapitulos && ((i === 0 && !J.feitos.azrakh) || (i === 1 && J.torneio < 3))) && !faltaPara(i).length);
const JA_PASSOU = {
  5: () => abertaAntes(1), 8: () => abertaAntes(3), 9: () => abertaAntes(3), 11: () => J.fechadas > 4 || (J.fechadas === 4 && !!J.feitos.salva && abertaAntes(4)),
  16: () => !!J.feitos.cerco || (J.fechadas === CORACAO && !!J.feitos.regresso7), 18: () => J.fechadas > CORACAO || (!!J.feitos.cerco && abertaAntes(CORACAO)), 19: () => J.fechadas > CORACAO || (!!J.feitos.cerco && abertaAntes(CORACAO)),
};
/* Quem começou antes de haver capítulos (até à versão 8) nunca encontra um capítulo novo na porta onde já está */
const PORTA_DE = { 5: 1, 8: 3, 9: 3, 11: 4, 16: 7, 18: 7, 19: 7 };
function poeLivro() {
  const de = J.livro || 4; if (de >= PRONTOS) return; for (const n of CAP_NOVOS) if (n > de && n <= PRONTOS && !capFeito(n) && (JA_PASSOU[n]() || (de < 5 && !J.feitos.porCapitulos && J.fechadas >= PORTA_DE[n]))) J.feitos['sem' + n] = 1;
  if (de < 5 && !J.feitos.porCapitulos) for (const n of [1, 2, 4]) if (!capFeito(n)) J.feitos['sem' + n] = 1;      // a Academia e o torneio já eram um extra
  if (de < 5) J.categoria = Math.max(J.categoria || 0, J.feitos.cerco ? 4 : J.feitos.pais ? 3 : J.feitos.salva ? 2 : J.fechadas > 1 ? 1 : 0); J.livro = PRONTOS;
}
{ const base2 = novoLuis; novoLuis = () => Object.assign(base2(), { livro: PRONTOS, extra: 0 }); J = novoLuis(); }

/* Os capítulos novos, menos o 5, precisam do Darian e da Mira: quem saltou a Academia tem de passar o exame primeiro */
const precisaAca = n => n > 5 && CAP_NOVOS.includes(n) && !J.feitos.azrakh;

/* Do fim do capítulo 8 até ao 19, o Darian não está com o herói */
const semDarian = () => darianFora() && J.torneio > 2;      // no recreio da Academia também não está
const darianFora = () => (!!J.feitos.cap8 || !!J.feitos.cap11) && !J.feitos.cap19 && capExiste(19);

/* O nível de um adversário dos capítulos: o do livro, mas nunca muito longe do nível do herói. Assim serve para quem chega cedo e para quem volta atrás */
const nivelCap = (base, menos, mais) => lim(base, meuNivel() - (menos === undefined ? 2 : menos), meuNivel() + (mais === undefined ? 2 : mais));
/* A dureza dos inimigos dos sítios novos: a da altura da história em que ele está */
const zonaCap = min => lim(J.fechadas, min, 7);

/* ---------- Capítulo 5, A Aldeia de Pé: quatro pessoas pedem ajuda, e depois vêm bandidos pelos quatro portões ---------- */
const TAREFAS5 = { avo: 'logica', padeiro: 'matematica', mira: 'ingles', guarda: 'cultura' };
const cap5On = () => capJoga() === 5 && !!J.feitos.cap5v, fezTarefa = q => !!J.feitos['t5_' + q], tarefasN = () => Object.keys(TAREFAS5).filter(fezTarefa).length;
const pedeTarefa = q => !!TAREFAS5[q] && cap5On() && !fezTarefa(q), faltaQuatro = () => cap5On() && tarefasN() > 3;
/* A ordem por que os portões são atacados. Cada um uma vez */
const ORDEM_Q = ['N', 'L', 'S', 'O'];

/* ---------- Capítulo 8, A Prova dos Guardiões: J.feitos.c8 diz até onde já chegou ----------
   0 = o torneio de equipas ainda não começou, 1 = ganhou a meia-final, 2 = ganhou a final,
   3 a 6 = salas das ruínas já passadas, 7 = venceu os Guardiões de Pedra */
const passo8 = () => J.feitos.c8 || 0, cap8On = () => capJoga() === 8;
const EQUIPAS = [
  { nome: 'Os Relâmpagos', quem: ['c0', 'c1', 'c2'], nivel: 31, vida: [54, 47, 47], sabe: 3 },
  { nome: 'Os Rochedos', quem: ['c3', 'c4', 'golias2'], nivel: 33, vida: [56, 56, 80], sabe: 3 },
];
