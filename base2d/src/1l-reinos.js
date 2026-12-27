/* =====================================================================
   1l. OS CAPÍTULOS 13 A 16: os nove países que falam português, os
   campeões dos sete reinos e a kiela  (aqui não se desenha nada)
   ===================================================================== */
/* ---------- Capítulo 13: cada dragão da cela nasceu por cima de um país ----------
   Pela ordem de NOVE (Sol, Raio, Espírito, Terra, Água, Infinito e os três sem nome): o lugar do país em NOVE_PAISES */
const PAIS_D = [0, 1, 6, 5, 2, 7, 8, 4, 3], ORDEM_PD = [6, 4, 1, 3, 7, 2, 5, 8, 0];       // o Sol, com Angola, vem no fim
const paisDoDragao = k => NOVE_PAISES[PAIS_D[k]];
/* Uma pergunta por dragão: a do país dele */
const perguntaDragao = (gr, k, usadas) => { const d9 = ORDEM_PD[k % 9], P = perguntaPais(lim(gr, 0, 2), k, usadas, paisDoDragao(d9)); return { ...P, topo: { ...(P.topo || {}), dragao: d9 } }; };

/* ---------- Capítulo 16: os campeões dos outros seis reinos ----------
   q = quem é (3l); jogo = o que se joga antes da luta; h = a matéria do escudo */
const CAMPEOES = [
  { q: 'r0', nome: 'Zola', art: 'a', reino: 0, jogo: 'kiela', nomeJ: 'Kiela', h: 'matematica', elem: 'terra', golpes: ['raizes', 'corteG'], perto: 96 },
  { q: 'r1', nome: 'Siku', art: 'o', reino: 1, jogo: 'bandeiras', nomeJ: 'Bandeiras do mundo', h: 'cultura', elem: 'gelo', golpes: ['investe', 'chuva', 'corte'], perto: 90 },
  { q: 'r2', nome: 'Tarek', art: 'o', reino: 2, jogo: 'costumes', nomeJ: 'Costumes do mundo', h: 'cultura', elem: 'fogo', golpes: ['salta', 'bombas', 'corteG'], perto: 84 },
  { q: 'r3', nome: 'Leonor', art: 'a', reino: 3, jogo: 'capitais', nomeJ: 'Capitais do mundo', h: 'cultura', elem: 'luz', golpes: ['corte2', 'investe', 'gira'], perto: 80 },
  { q: 'r4', nome: 'Noa', art: 'a', reino: 4, jogo: 'ingles', nomeJ: 'Where are you from?', h: 'ingles', elem: 'agua', golpes: ['onda', 'bolhas', 'corte'], perto: 110 },
  { q: 'r5', nome: 'Zéfiro', art: 'o', reino: 5, jogo: 'tabela', nomeJ: 'A tabela dos pontos', h: 'matematica', elem: 'raio', golpes: ['some', 'raios', 'tiro3'], perto: 120 },
];
/* J.feitos.r16_0 a r16_5: 1 = já ganhou o jogo de cabeça, 2 = já venceu a luta e o reino é amigo */
const reinoR = i => J.feitos['r16_' + i] || 0, aliados = () => CAMPEOES.filter((c, i) => reinoR(i) > 1).length;
const campeaoDe = q => CAMPEOES[+String(q).slice(1)] || CAMPEOES[0];
/* As capitais do mundo, a partir da lista de países de 7d */
function perguntaCapital(gr, usadas) {
  const pool = PAISES.filter(q => q[2] && q[4] <= gr + 1), q = escolhe(novasQ(pool, usadas)), nop = gr < 1 ? 2 : 3, outras = algumas(pool.filter(x => x !== q), nop); usadas.push(q[0]);
  if (gr > 1 && Math.random() < 0.4) { const o = comOps(q[1], outras.map(x => x[1]), nop); return { diz: `${q[2]} é a capital de que país?`, topo: null, ...o, porque: `${q[2]} é a capital ${q[5]}.`, cls: cabem(o.ops) }; }
  const o = comOps(q[2], outras.map(x => x[2]), nop); return { diz: `Qual é a capital ${q[5]}?`, topo: { bandeira: q[0] }, ...o, porque: `A capital ${q[5]} é ${q[2]}.`, cls: cabem(o.ops) };
}
/* Os costumes: as perguntas do capítulo 16 que não são de capitais */
const perguntaCostume = (gr, usadas) => daLista(SAB[16].filter(q => !/capital/.test(q[1])), lim(gr, 0, 2), usadas);
/* O que se pergunta em cada jogo de cabeça (menos na kiela) */
const PERGUNTA_R = {
  bandeiras: (gr, k, u) => perguntaBandeira(lim(gr, 0, 2), u), costumes: (gr, k, u) => perguntaCostume(gr, u), capitais: (gr, k, u) => perguntaCapital(lim(gr, 0, 2), u),
  ingles: (gr, k, u) => LICAO.ingles(16, gr, k, u), tabela: (gr, k, u) => LICAO.matematica(16, gr, k, u),
};

/* ---------- A kiela, o jogo de tabuleiro do norte de Angola ----------
   A verdadeira tem quatro filas de dez covas. Aqui joga-se num tabuleiro de treino, com quatro filas de quatro ou de seis.
   Cada jogador tem as duas filas do seu lado. K.l[j] = as covas do jogador j, pelo caminho das sementes: primeiro a fila de
   trás, depois a da frente. Joga-se assim: escolhe-se uma cova com duas ou mais sementes e deixa-se uma em cada cova
   seguinte. Se a última cair numa cova cheia, continua-se: com as do adversário, se essa cova for da frente e tiver sementes
   do outro lado; se não, com as dessa cova. Se cair numa cova vazia, acaba a vez. Quem não puder jogar perde. */
const novaKiela = c => ({ c, l: [Array(c * 2).fill(2), Array(c * 2).fill(2)], vez: 0, jogadas: 0 });
const kFrente = (K, p) => p >= K.c, kColuna = (K, j, p) => (j ? (p < K.c ? K.c - 1 - p : p - K.c) : p < K.c ? p : 2 * K.c - 1 - p);
const kCova = (K, j, x, frente) => { for (let p = 0; p < 2 * K.c; p++) if (kFrente(K, p) === frente && kColuna(K, j, p) === x) return p; return 0; };
const kPode = (K, j) => K.l[j].map((n, p) => (n > 1 ? p : -1)).filter(p => p >= 0), kSoma = (K, j) => K.l[j].reduce((a, b) => a + b, 0);
/* Joga a cova p do jogador j. Em passos fica tudo o que aconteceu, para se ver no ecrã */
function kJoga(K, j, p0, passos) {
  let n = K.l[j][p0], p = p0, tot = 0, cap = 0; const nota = (...x) => { if (passos) passos.push(x); }; K.l[j][p0] = 0; nota('pega', j, p0, n);
  while (n > 0 && tot < 160) {
    p = (p + 1) % (2 * K.c); const antes = K.l[j][p]; K.l[j][p]++; n--; tot++; nota('cai', j, p, n); if (n || !antes) continue; const x = kColuna(K, j, p), o = 1 - j;
    if (kFrente(K, p)) { const f = kCova(K, o, x, true), a = kCova(K, o, x, false); if (K.l[o][f]) { const q = K.l[o][f] + K.l[o][a]; K.l[o][f] = K.l[o][a] = 0; cap += q; n = q; nota('apanha', o, f, a, q); continue; } }
    n = K.l[j][p]; K.l[j][p] = 0; nota('pega', j, p, n);
  } K.jogadas++; K.vez = 1 - j; return { cap, tot };
}
const kVale = (K, j, p) => { const c = { ...K, l: K.l.map(x => x.slice()) }, r = kJoga(c, j, p); return [r.cap + (kPode(c, 1 - j).length ? 0 : 1000), c]; };
/* A melhor jogada: a que apanha mais e deixa menos ao outro. jeito 0 = à sorte, 1 = sempre a melhor */
function kEscolhe(K, j, jeito) {
  const l = kPode(K, j); if (!l.length) return -1; if (Math.random() > jeito) return escolhe(l); let m = -1e9, b = l[0];
  for (const p of l) { let [v, c] = kVale(K, j, p); if (v < 900) { let pior = 0; for (const q of kPode(c, 1 - j)) pior = Math.max(pior, kVale(c, 1 - j, q)[0]); v -= pior * 0.7; } v += Math.random() * 0.1; if (v > m) { m = v; b = p; } } return b;
}
/* Quem ganhou? -1 = ainda ninguém. Ao fim de muitas jogadas toca o sino, e ganha quem tiver mais sementes */
const kFim = K => (!kPode(K, K.vez).length ? 1 - K.vez : K.jogadas >= 28 ? (kSoma(K, 0) >= kSoma(K, 1) ? 0 : 1) : -1);
