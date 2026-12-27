/* =====================================================================
   1f. OS CAPÍTULOS 1 A 4: onde vai a história, o Azrakh, os colegas da
   Academia e o Torneio dos Aprendizes  (aqui não se desenha nada)
   O que já aconteceu guarda-se em J.feitos: visita_*, sombra, aca, ex_*,
   azrakh, cap3, convite. O torneio guarda-se em J.torneio (0 a 3).
   ===================================================================== */
const CAPITULOS = ['', 'O Dia da Fenda', 'A Academia', 'A Fenda das Raízes', 'O Torneio dos Aprendizes', 'A Aldeia de Pé', 'A Fenda do Gelo', 'A Fenda do Fogo', 'A Prova dos Guardiões', 'Os Sete Abismos', 'O Castelo do Corvo', 'A Traição de Darian', 'A Torre dos Dragões',
  'O Despertar de Azrakh', 'A Fenda do Mar', 'A Fenda da Tempestade', 'O Torneio dos Sete Reinos', 'A Guerra dos Sete Reinos', 'A Verdade de Malakar', 'O Desafio dos Guardiões', 'O Último Guardião'];      // onde vai a história e que portas fecha: ver 1h

/* Num jogo novo ele chega às fendas já com o exame e o torneio feitos, e por isso com mais níveis. Os inimigos também sobem, para a luta ser justa */
const MAIS_NIVEL = [3, 4, 3, 1, 1];
FENDAS.forEach((F, i) => {
  const n9 = MAIS_NIVEL[i]; if (!n9) return; const mais = () => (J && J.feitos && J.feitos.porCapitulos ? n9 : 0), nasce = F.nasce, sobe = (o, k) => { if (!o) return; const v = o[k]; Object.defineProperty(o, k, { get: () => v + mais(), enumerable: true, configurable: true }); };
  Object.defineProperty(F, 'nasce', { get: () => nasce.map(v => v + mais()), enumerable: true, configurable: true }); sobe(F.guarda, 'nivel'); sobe(F.tenente, 'nivel');
});

/* ---------- As cinco categorias, uma por cada quatro capítulos ---------- */
const NOMES_CAT = ['Aprendiz', 'Guerreir{o|a}', 'Elite', 'Campe{ão|ã}', 'Lendári{o|a}'];
const categoria = () => NOMES_CAT[lim(J.categoria || 0, 0, 4)];

/* ---------- Capítulo 1: antes de anoitecer, três vizinhos precisam dele ---------- */
const VISITAS = { avo: 'matematica', menina: 'ingles', padeiro: 'cultura' };
const fezVisita = q => !!J.feitos['visita_' + q], visitasN = () => Object.keys(VISITAS).filter(fezVisita).length;
const pedeVisita = q => !!VISITAS[q] && J.feitos.treino && J.feitos.porCapitulos && !J.feitos.sombra && !fezVisita(q);

/* ---------- O Azrakh: vive na sombra dele e come respostas certas ---------- */
const SABERES = ['logica', 'matematica', 'ingles', 'cultura'];
/* Quanto mais ele sabe, mais tempo fica dragão: um segundo por cada dois níveis que subiu nas quatro matérias, até 12 */
const forcaAzrakh = () => (J.feitos.azrakh ? Math.min(12, Math.floor(SABERES.reduce((a, h) => a + nivelH(h) - 1, 0) / 2)) + (formaAz() - 1) * 2 : 0);
/* A forma do Azrakh: 2 = depois do capítulo 11; 3 = quando abre as asas, no capítulo 13 */
const formaAz = () => (J.sangue ? 3 : J.feitos.cap11 ? 2 : 1), tamanhoAz = () => 0.62 + Math.min(0.2, (J.comeu || 0) / 1500) + (formaAz() - 1) * 0.13;
function comeResposta(n, x, y) { if (DOIS) return; J.comeu = (J.comeu || 0) + n; if (J.feitos.azrakh) diz('nham', { n, x, y }); }

/* ---------- O exame de entrada: quatro salas e o circuito, por qualquer ordem. No fim, o Boneco de Pau ---------- */
const PROVAS_E = ['logica', 'matematica', 'ingles', 'cultura', 'forca'];
const passouE = h => !!J.feitos['ex_' + h], provasN = () => PROVAS_E.filter(passouE).length, faltaBoneco = () => provasN() >= PROVAS_E.length && !J.feitos.azrakh;

/* ---------- Os colegas: têm a cara das personagens que se podem escolher, mas nunca a do herói ---------- */
const COLEGAS = [10, 5, 4, 7, 2, 3];                                    // Kael, Sofia, Kilu, Mei, Tiago e Weza
const colegas = () => COLEGAS.filter(p => p !== heroiAgora().p).slice(0, 5).map((p, k) => ({ q: 'c' + k, p, c: [5, 1, 2, 3, 4][k], nome: HEROIS[p].nome, f: HEROIS[p].f }));
const colega = q => colegas()[+q.slice(1)] || colegas()[0];
const nomeColega = q => (/^r\d$/.test(q) ? campeaoDe(q).nome : q === 'mira' ? 'Mira' : q === 'darian' ? 'Darian' : colega(q).nome);

/* ---------- O Torneio dos Aprendizes: três rondas, e cada ronda tem duas metades ---------- */
/* nivel = o nível de cada um; menos = quanto fica abaixo de quem já é muito forte; sabe = quantas das cinco perguntas acerta */
const RONDAS_T = [
  { quem: 'c0', nivel: 6, menos: 2, vida: 36, murro: 0.95, golpes: ['some', 'corte'], perto: 70, sabe: 2, tema: 'contas' },
  { quem: 'mira', nivel: 8, menos: 1, vida: 46, murro: 1.05, golpes: ['onda', 'tiro3', 'corte'], perto: 120, sabe: 3, tema: 'ingles' },
  { quem: 'darian', nivel: 10, menos: 0, vida: 52, murro: 1.05, golpes: ['corteG', 'salta', 'gira'], perto: 74, r: 20, sabe: 2, tema: 'perguntas' },
];
const NOMES_RONDA = ['Quartos de final', 'Meia-final', 'Final'];
const nivelRonda = r => Math.max(RONDAS_T[r].nivel, meuNivel() - RONDAS_T[r].menos);
/* O quadro dos oito. Cada par: [quem, quem, quem ganha quando não é o herói a jogar] */
const QUADRO_T = [['eu', 'c0'], ['mira', 'c1'], ['darian', 'c2'], ['c3', 'c4']];
/* Quem já passou cada ronda, conforme as que o herói já ganhou */
const passaramT = r => [[QUADRO_T.map((p, k) => (k ? p[0] : 'eu'))], ['eu', 'darian'], ['eu']][r];
/* Quem perde uma ronda pode repeti-la, e o outro chega um bocadinho mais cansado */
const tentouT = () => Math.min(5, J.feitos.tentouT || 0);
