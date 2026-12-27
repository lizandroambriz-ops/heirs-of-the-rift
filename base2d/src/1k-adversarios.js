/* =====================================================================
   1k. OS ADVERSÁRIOS DOS CAPÍTULOS 5 A 20: nível, vida e jeito de lutar
   Tudo num sítio só, para se poder afinar com os testes (simula20).
   nivelCap(base, menos, mais) faz com que fiquem perto do nível do herói
   ===================================================================== */
/* As fichas dos lutadores de uma equipa rival, com um jeito de lutar para cada um */
const JEITOS_L = [{ golpes: ['some', 'corte'], perto: 70 }, { golpes: ['tiro3', 'corte'], perto: 130 }, { golpes: ['corteG', 'gira'], perto: 74 }, { golpes: ['investe', 'corte'], perto: 90 }, { golpes: ['onda', 'corteG'], perto: 100 }];
const fichasEq = (E9, menos) => E9.quem.map((q, k) => ({ quem: q, nome: q === 'golias2' ? 'Golito' : nomeColega(q), nivel: nivelCap(E9.nivel, menos), vida: E9.vida[k], murro: 0.58, r: q === 'golias2' ? 23 : 18, ...(q === 'golias2' ? { golpes: ['salta', 'corteG'], perto: 78 } : JEITOS_L[(k + (E9.nivel > 32 ? 2 : 0)) % JEITOS_L.length]) }));
const GUARDAS3 = N9 => [[1, ['onda', 'tiro3'], 120, 62, '#8a5cd0', '#cdb0ff'], [4, ['corteG', 'salta'], 76, 80, '#e0862a', '#ffd08a'], [3, ['investe', 'gira'], 80, 62, '#2f7fe0', '#9fd0ff']].map(([v, golpes, perto, vida, cor, luz]) => ({ esp: 'guardiaoP', quem: 'g' + v, nome: 'Guardião', nivel: N9, vida, murro: 0.62, golpes, perto, r: 25, cor, luz, bate: 1.1 }));
/* Oito na arena, cada um por si. O Darian fica sempre para o fim */
const OITO = () => [['c0', ['some', 'corte'], 70], ['c1', ['tiro3', 'corte'], 130], ['c2', ['investe', 'corte'], 90], ['c3', ['onda', 'corteG'], 100], ['c4', ['corteG', 'gira'], 74], ['golias2', ['salta', 'corteG'], 78]].map(([q, golpes, perto]) => ({ quem: q, nome: q === 'golias2' ? 'Golito' : nomeColega(q), nivel: nivelCap(42, 4), vida: q === 'golias2' ? 44 : 30, murro: 0.5, r: q === 'golias2' ? 23 : 18, golpes, perto })).concat([{ quem: 'darian', nome: 'Darian', nivel: nivelCap(44, 2), vida: 60, murro: 0.62, r: 20, golpes: ['corteG', 'salta', 'gira'], perto: 74, bate: 1.5, caos: 1, nunca: 0.35 }]);
/* Os campeões dos outros reinos: cada um mais forte do que o anterior */
const CAMPEAO = i => { const c = CAMPEOES[i]; return { esp: 'aluno', quem: c.q, nome: c.nome, nivel: nivelCap(63 + aliados(), 2, 1), vida: i ? 58 : 50, murro: i ? 0.62 : 0.5, r: 20, golpes: c.golpes, perto: c.perto, elem: c.elem, materias: [c.h], capQ: 16, cortes: [0.5] }; };
/* Os cinco guardiões das portas do capítulo 19: cada um mais forte do que o anterior */
const GOLPES_G = [['onda', 'tiro3'], ['salta', 'corteG'], ['investe', 'gira'], ['chuva', 'corteG'], ['corteG', 'onda', 'salta']], GUARDIAO = k => { const h = materia19(k); return { esp: 'guardiaoP', quem: 'g' + GUARDA19[k], nome: 'Guardião de Pedra', nivel: nivelCap(75 + k, 3 - Math.min(2, k), 1), vida: 48 + k * 4, murro: 0.54 + k * 0.03, r: 25, golpes: GOLPES_G[k], perto: k % 2 ? 78 : 116, materias: [h === 'logica' ? 'matematica' : h], capQ: 19, cortes: k > 3 ? [0.66, 0.33] : [0.5] }; };
/* Os chefes, cada um com as matérias que pergunta quando levanta o escudo */
const TRES_M = ['matematica', 'ingles', 'cultura'], ADV = {
  vigia: () => ({ esp: 'vigia', nome: 'O Vigia', nivel: nivelCap(36, 2), vida: 74, murro: 0.72, golpes: ['feixe', 'corteG', 'leque', 'some'], perto: 104, materias: TRES_M, capQ: 9 }),
  darianC: () => ({ esp: 'aluno', quem: 'darian', nome: 'Darian', caos: 1, nivel: nivelCap(44, 0, 3), vida: 78, murro: 0.76, golpes: ['corteG', 'salta', 'onda', 'gira'], perto: 78, r: 21, materias: TRES_M, capQ: 11, cortes: [0.7, 0.45, 0.2] }),
  darian19: () => ({ esp: 'aluno', quem: 'darian', nome: 'Darian', caos: 1, nivel: nivelCap(80, 0, 3), vida: 80, murro: 0.62, golpes: ['corteG', 'salta', 'onda', 'gira', 'some'], perto: 78, r: 21, materias: TRES_M, capQ: 19, cortes: [0.75, 0.5, 0.25] }),
  cavaleiro: () => ({ esp: 'cavaleiroN', nome: 'Cavaleiro Sem Nome', nivel: nivelCap(70, 1, 3), vida: 84, murro: 0.62, golpes: ['corteG', 'onda', 'salta', 'some', 'feixe'], perto: 100, materias: TRES_M, capQ: 16, cortes: [0.75, 0.5, 0.25] }),
};
