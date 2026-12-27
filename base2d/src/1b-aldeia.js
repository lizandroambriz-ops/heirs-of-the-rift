/* =====================================================================
   1b. A ALDEIA: comida, animais, lojas, soldados, missões e títulos
   (aqui também não se desenha nada)
   ===================================================================== */

/* ---------- O que se colhe, se come e se vende ---------- */
/* alim = quanto enche a barra da fome; agua = quanto enche a da sede */
const BENS = {
  milho: { nome: 'milho', muitos: 'milhos', preco: 2, alim: 16, foto: 'milho' },
  tomate: { nome: 'tomate', muitos: 'tomates', preco: 3, alim: 12, agua: 10, foto: 'tomate' },
  feijao: { nome: 'feijão', muitos: 'feijões', preco: 3, alim: 20, foto: 'feijao' },
  banana: { nome: 'banana', muitos: 'bananas', preco: 4, alim: 18, foto: 'banana' },
  mandioca: { nome: 'mandioca', muitos: 'mandiocas', preco: 5, alim: 26, foto: 'mandioca' },
  ovo: { nome: 'ovo', muitos: 'ovos', preco: 3, alim: 18, foto: 'ovo' },
  leite: { nome: 'garrafa de leite', muitos: 'garrafas de leite', preco: 5, alim: 16, agua: 22, foto: 'leite' },
  carne: { nome: 'pedaço de carne', muitos: 'pedaços de carne', preco: 9, alim: 42, foto: 'carne' },
  peixe: { nome: 'peixe', muitos: 'peixes', preco: 7, alim: 34, foto: 'peixe' },
  pao: { nome: 'pão', muitos: 'pães', preco: 4, alim: 28, foto: 'pao' },
};
const quantos = (b, n) => `${n} ${n === 1 ? BENS[b].nome : BENS[b].muitos}`;
const temComida = () => Object.keys(BENS).reduce((a, b) => a + (J.bens[b] || 0), 0);
const guardaBem = (b, n) => { J.bens[b] = Math.min(999, (J.bens[b] || 0) + n); };

/* ---------- A horta: semeia-se, espera-se e colhe-se (1e) ---------- */
const PLANTAS = { milho: { t: 45, n: 3, abre: 0 }, tomate: { t: 75, n: 4, abre: 0 }, feijao: { t: 120, n: 5, abre: 1 }, banana: { t: 170, n: 6, abre: 2 }, mandioca: { t: 220, n: 7, abre: 3 } };
const canteiros = () => [0, 5, 10, 15][J.obras.horta];
const cresceu = c => (c && c.p ? lim((J.tempo - c.t) * (J.trab.avo ? 1.5 : 1) / PLANTAS[c.p].t, 0, 1) : 0);
function colhe(k, quem) {                                              // quem = o trabalhador, se não for ele a colher
  const c = J.horta[k]; if (!c || cresceu(c) < 1) return 0; const b = c.p, n = PLANTAS[b].n; guardaBem(b, n); J.horta[k] = { p: null, t: J.tempo, u: b }; conta1('colhe', b, n); diz('colheu', { k, b, n, quem }); return n;
}
/* ---------- A quinta: cada animal come um milho e dá uma coisa ---------- */
const ANIMAIS = { galinha: { nome: 'galinha', muitos: 'galinhas', custo: 15, da: 'ovo', t: 50 }, cabra: { nome: 'cabra', muitos: 'cabras', custo: 35, da: 'leite', t: 85 }, vaca: { nome: 'vaca', muitos: 'vacas', custo: 70, da: 'carne', t: 140 } };
const lugaresQuinta = () => [0, 4, 8, 12][J.obras.quinta], quantosBichos = () => Object.values(J.bichos).reduce((a, b) => a + b, 0);
/* ---------- As pessoas que trabalham para ele ---------- */
const TRABALHOS = {
  avo: 'A horta cresce mais depressa', padeiro: 'Faz pão para a vila', kiala: 'Os animais dão mais', cacador: 'Traz carne da caça', marinheira: 'Traz peixe do mar', gigante: 'As obras ficam mais baratas',
  nzinga: 'A escola dá mais moedas', guarda: 'Os soldados lutam melhor', menina: 'Encontra moedas perdidas', ferreira: 'As armas ficam mais baratas',
};
const PRODUZ = { padeiro: ['pao', 60, 8], cacador: ['carne', 95, 5], marinheira: ['peixe', 80, 6] };       // o que trazem, de quanto em quanto tempo e quanto cabe
const quantosTrab = () => Object.keys(J.trab).filter(k => J.trab[k]).length;

/* ---------- O exército ---------- */
const maxTropa = () => [0, 3, 6, 10][J.obras.quartel], REFEICAO = 240;                 // de quatro em quatro minutos, cada soldado come uma coisa
const tropaBoa = () => J.tropa * (J.tropaFome ? 0.5 : 1);
function daDeComer(manual) {
  let falta2 = J.tropa; if (!falta2) return 0; if (temComida() < falta2) { J.tropaFome = true; diz('tropaFome', { n: falta2 }); return 0; }
  for (const b of Object.keys(BENS).filter(q => J.bens[q] > 0).sort((a, b2) => BENS[a].preco - BENS[b2].preco)) { const n = Math.min(falta2, J.bens[b]); J.bens[b] -= n; falta2 -= n; if (!falta2) break; }
  J.tropaFome = false; J.tropaT = J.tempo + REFEICAO; diz('tropaComeu', { n: J.tropa, manual }); return J.tropa;
}

/* ---------- A mochila: fome, sede, lanche e cantil ---------- */
const MALAS = [{ armas: 1, lanche: 2, cantil: 3, poc: 1 }, { armas: 2, lanche: 3, cantil: 4, poc: 2, custo: 60 }, { armas: 2, lanche: 4, cantil: 5, poc: 3, custo: 130 }, { armas: 3, lanche: 6, cantil: 6, poc: 4, custo: 220 }];
const mala = () => MALAS[lim(J.mala || 0, 0, 3)];
function encheMala() { while (J.lanche.length < mala().lanche) { const l = Object.keys(BENS).filter(b => J.bens[b] > 0).sort((a, b) => BENS[b].alim - BENS[a].alim); if (!l.length) break; J.bens[l[0]]--; J.lanche.push(l[0]); } J.cantil = mala().cantil; }
/* Come o que faz mais jeito: em casa tira do celeiro, na fenda tira da mochila */
function come(b) {
  const L = M && M.luis, casa2 = M && M.i < 0; if (!M || L.vida <= 0) return false; if (J.fome > 90) { diz('cheioC', {}); return false; }
  const l = casa2 ? Object.keys(BENS).filter(q => J.bens[q] > 0) : J.lanche.slice(), falta2 = 100 - J.fome; if (!l.length) { diz('semComida', { casa: casa2 }); return false; }
  b = b && l.includes(b) ? b : l.sort((x, y) => Math.abs(BENS[x].alim - falta2) - Math.abs(BENS[y].alim - falta2))[0]; if (casa2) J.bens[b]--; else J.lanche.splice(J.lanche.indexOf(b), 1);
  J.fome = Math.min(100, J.fome + BENS[b].alim * 1.25); J.sede = Math.min(100, J.sede + (BENS[b].agua || 0)); L.vida = Math.min(vidaMax(), L.vida + 6); diz('comeu2', { b }); return true;
}
function bebe() {
  const L = M && M.luis; if (!M || L.vida <= 0) return false; if (J.sede > 90) { diz('cheioA', {}); return false; } if (M.i >= 0 && J.cantil < 1) { diz('semAgua', {}); return false; }
  if (M.i >= 0) J.cantil--; J.sede = Math.min(100, J.sede + 45); diz('bebeu2', {}); return true;
}
/* A cada passo do jogo: a fome aperta, os animais trabalham e o exército come */
let bateT = 0;
function passoAldeia(dt) {
  if (!J.feitos.treino) return; const L = M.luis, luta = M.chefe || M.desafio || M.raide, k = M.i < 0 || M.academia ? 0.45 : luta ? 0.6 : 1;
  J.fome = Math.max(0, J.fome - dt * k * 100 / 600); J.sede = Math.max(0, J.sede - dt * k * 100 / 480);
  if (J.fome < 6 || J.sede < 6) { M.fraqueza = (M.fraqueza || 0) + dt; if (M.fraqueza > 2.2) { M.fraqueza = 0; if (L.vida > 14) { L.vida -= 3; diz('fraqueza', { fome: J.fome < 6, sede: J.sede < 6 }); } } } else M.fraqueza = 0;
  if (M.fonte && (J.sede < 99 || J.cantil < mala().cantil) && dist(M.fonte, L) < M.fonte.r + 34 && !M.chefe) { J.sede = Math.min(100, J.sede + dt * 45); J.cantil = mala().cantil; }
  bateT -= dt; if (bateT <= 0) { bateT = 1; relogioAldeia(); }
}
function relogioAldeia() {
  const T0 = J.relT || (J.relT = {});
  for (const a in ANIMAIS) {                                          // os animais só trabalham se houver milho
    const n = J.bichos[a]; if (!n) { delete T0[a]; continue; } const A = ANIMAIS[a], cada = A.t / n / (J.trab.kiala ? 1.4 : 1), max = n * 3; if (!T0[a]) T0[a] = J.tempo + cada; let v = 0;
    while (J.tempo >= T0[a] && v++ < 60) { if ((J.prontos[a] || 0) >= max) { T0[a] = J.tempo + cada; break; } if (J.bens.milho > 0) { J.bens.milho--; J.semMilho = false; } else { J.semMilho = true; T0[a] = J.tempo + 6; break; } J.prontos[a] = (J.prontos[a] || 0) + 1; T0[a] += cada; }
  }
  for (const q in PRODUZ) if (J.trab[q]) { const [b, t, max] = PRODUZ[q]; if (!T0[q]) T0[q] = J.tempo + t; let v = 0; while (J.tempo >= T0[q] && v++ < 60) { T0[q] += t; if ((J.trouxe[b] || 0) < max) { J.trouxe[b] = (J.trouxe[b] || 0) + 1; guardaBem(b, 1); } } }
  if (J.trab.menina) { if (!T0.menina) T0.menina = J.tempo + 15; while (J.tempo >= T0.menina) { T0.menina += 15; if ((J.trouxe.moedas || 0) < 24) { J.trouxe.moedas = (J.trouxe.moedas || 0) + 1; J.moedas++; } } }
  if (J.tropa > 0 && J.tempo >= (J.tropaT || 0)) { if (!J.tropaT) J.tropaT = J.tempo + REFEICAO; else if (!daDeComer()) J.tropaT = J.tempo + 45; }
  relogioVila();
}

/* ---------- Poções especiais: quanto mais forte a vila, mais variedade ---------- */
const POCOES = {
  forca: { nome: 'Poção da Força', cor: '#ff6a2a', luz: '#ffe0a0', custo: 18, nivel: 1, dura: 20, dica: 'Durante 20 segundos bates com muito mais força.' },
  pressa: { nome: 'Poção da Pressa', cor: '#4fb8f5', luz: '#dff6ff', custo: 18, nivel: 1, dura: 20, dica: 'Durante 20 segundos andas e atacas mais depressa.' },
  pedra: { nome: 'Poção de Pedra', cor: '#9aa3b3', luz: '#ffffff', custo: 24, nivel: 2, dura: 20, dica: 'Durante 20 segundos só levas metade do dano.' },
  energia: { nome: 'Poção da Energia', cor: '#b07cf0', luz: '#f0e2ff', custo: 30, nivel: 2, dura: 25, dica: 'Durante 25 segundos os teus poderes voltam ao dobro da velocidade.' },
  dragao: { nome: 'Poção do Dragão', cor: '#ffc022', luz: '#fff6c9', custo: 40, nivel: 3, dura: 0, dica: 'Viras dragão na hora, sem esperar, e durante mais tempo!' },
};
const quantasPoc = () => Object.values(J.pocE).reduce((a, b) => a + b, 0);
function bebeEspecial() {
  const L = M && M.luis, p = J.pocSel; if (!M || M.parado || L.vida <= 0 || !p || !(J.pocE[p] > 0)) return false; if (p === 'dragao' && L.dragao > 0) return false;
  J.pocE[p]--; if (p === 'dragao') { viraDragao(); L.dragao += 8; L.dragaoMax = L.dragao; } else L.efeito[p] = POCOES[p].dura; diz('pocaoE', { p }); if (!(J.pocE[p] > 0)) J.pocSel = Object.keys(POCOES).find(q => J.pocE[q] > 0) || null; return true;
}

/* ---------- A Casa das Armas ---------- */
const ARMAS_LOJA = { chicote: { nivel: 1, custo: 70 }, tridente: { nivel: 1, custo: 95 }, varinha: { nivel: 2, custo: 140 }, martelo: { nivel: 3, custo: 200 } };
Object.assign(ARMAS, {
  chicote: { nome: 'Chicote de Espinhos', elem: 'terra', tipo: 'corte', longo: true, golpes: [{ dur: 0.36, ini: 0.24, fim: 0.66, alc: 104, arco: 1.5, mult: 1.35, n: 0 }, { dur: 0.36, ini: 0.24, fim: 0.66, alc: 104, arco: 1.5, mult: 1.35, n: 1 }, { dur: 0.5, ini: 0.26, fim: 0.72, alc: 112, arco: TAU, mult: 1.9, n: 2 }], anda: 0.55, texto: 'Chega muito longe e apanha vários inimigos de uma vez.', como: 'Compra-o na Casa das Armas.' },
  tridente: { nome: 'Tridente do Mar', elem: 'agua', tipo: 'corte', longo: true, golpes: [{ dur: 0.3, ini: 0.2, fim: 0.66, alc: 78, arco: 1.1, mult: 1.4, n: 0 }, { dur: 0.3, ini: 0.2, fim: 0.66, alc: 78, arco: 1.1, mult: 1.4, n: 1 }, { dur: 0.46, ini: 0.24, fim: 0.7, alc: 96, arco: 1.4, mult: 2.7, n: 2 }], anda: 0.5, texto: 'Três pontas de água. O terceiro golpe é muito forte.', como: 'Compra-o na Casa das Armas.' },
  varinha: { nome: 'Varinha de Fogo', elem: 'fogo', tipo: 'tiro', cad: 0.36, mult: 1.35, vel: 360, alc: 330, segue: true, anda: 0.85, bala: 'chamaV', r: 9, texto: 'As chamas vão sozinhas atrás dos inimigos.', como: 'Compra-a na Casa das Armas.' },
  martelo: { nome: 'Martelo do Trovão', elem: 'raio', tipo: 'corte', golpes: [{ dur: 0.66, ini: 0.44, fim: 0.78, alc: 70, arco: TAU, mult: 3, n: 2 }], choque: true, anda: 0.38, texto: 'Cada pancada solta raios que saltam para os inimigos ao lado.', como: 'Compra-o na Casa das Armas.' },
});

/* ---------- Obras novas ---------- */
Object.assign(OBRAS, {
  horta: { nome: 'Horta', custo: [25, 80, 170], texto: n => (n ? `${[0, 5, 10, 15][n]} canteiros para semear` : 'Ainda não há canteiros') },
  quinta: { nome: 'Quinta', custo: [40, 110, 210], texto: n => (n ? `Cabem ${[0, 4, 8, 12][n]} animais` : 'Ainda não há animais') },
  mercado: { nome: 'Mercado', custo: [20, 90, 200], texto: n => (n ? `Vendes por ${['', 'preço normal', 'mais 25%', 'mais 50%'][n]}` : 'Ainda não há onde vender') },
  armaria: { nome: 'Casa das Armas', custo: [60, 140, 240], texto: n => ['Ainda não há armas à venda', 'Duas armas à venda', 'Três armas à venda', 'Todas as armas à venda'][n] },
  quartel: { nome: 'Quartel', custo: [50, 130, 230], texto: n => (n ? `Cabem ${[0, 3, 6, 10][n]} soldados` : 'Ainda não há soldados') },
  escola: { nome: 'Escola', custo: [35, 100, 190], texto: n => (n ? `Cada jogo dá ${['', 'as moedas normais', 'mais 25% de moedas', 'mais 50% de moedas'][n]}` : 'A Professora Nzinga ainda não tem sala') },
});
OBRAS.botica.nome = 'Casa das Poções'; OBRAS.botica.texto = n => `Levas ${2 + n} poções de vida. ${['', 'Vendem-se poções de Força e de Pressa', 'Mais poções: Pedra e Energia', 'Também há a Poção do Dragão'][n] || 'Cada uma cura ' + (40 + n * 12)}`;
const TODAS_OBRAS = ['casa', 'forja', 'botica', 'muralha', 'horta', 'quinta', 'mercado', 'armaria', 'quartel', 'escola'];
/* O que já se pode construir, conforme a história */
const obraAberta = k => (k === 'botica' ? J.ines > 0 : k === 'casa' || k === 'forja' || k === 'muralha' || k === 'horta' || k === 'mercado' ? true : J.fechadas >= 1);
const custoObra = k => { const c = J.obras[k] < maxObra(k) ? OBRAS[k].custo[J.obras[k]] : undefined; return c === undefined ? undefined : Math.round(c * (J.trab.gigante ? 0.8 : 1)); };
const ganhoMercado = () => [1, 1, 1.25, 1.5][J.obras.mercado], ganhoEscola = m => Math.round(m * [1, 1, 1.25, 1.5][J.obras.escola] * (J.trab.nzinga ? 1.4 : 1));

const custoSoldado = () => 15 + 5 * J.tropa;
/* ---------- Quanto vale a vila: é daqui que sai o nível da Aldeia (1d) ---------- */
const partesVila = () => ({ obras: TODAS_OBRAS.reduce((a, k) => a + J.obras[k], 0) * 8, gente: quantosTrab() * 10, tropa: Math.round(tropaBoa() * 5) + arqueiros() * 3, povo: J.vila.aberta ? J.vila.casas * 4 + J.vila.poco * 5 + J.vila.jardim * 5 + quantosTrabV() * 4 + Math.max(0, J.vila.povo - 7) : 0, extra: (J.rei ? 40 : 0) + (J.feitos.pais ? 20 : 0) + (heroiAgora().f === 'bondoso' ? 25 : 0) });
const forcaAldeia = () => 10 + Object.values(partesVila()).reduce((a, b) => a + b, 0);

/* ---------- Títulos: de rapaz da aldeia até rei ---------- */
const TITULOS = [[0, '{Rapaz|Rapariga} da aldeia'], [1, 'Ajudante da vila'], [3, 'Amig{o|a} do povo'], [5, 'Cavaleir{o|a} da vila'], [7, 'Capit{ão|ã} da vila'], [9, 'Protetor{|a} da vila']];
const titulo = () => (J.rei ? '{Rei|Rainha}' : TITULOS.filter(t => quantosTrab() >= t[0]).pop()[1]);

/* ---------- Missões: cada pessoa pede uma coisa e depois vem trabalhar com ele ---------- */
/* alvo: [tipo, o quê, quantos]. Tipos: colhe, entrega, jogo, vence, acha, arena, tropa, cabras, obra, bichos */
const MISSOES = {
  horta: { de: 'avo', nome: 'As sementes da Avó', alvo: ['colhe', 'milho', 12], quando: () => J.feitos.treino, moedas: 25, trab: 'avo', aceita: () => { if (!J.obras.horta) J.obras.horta = 1; arrumaHorta(); } },
  pao: { de: 'padeiro', nome: 'Pão para todos', alvo: ['entrega', 'milho', 5], quando: () => J.trab.avo || J.fechadas > 0, moedas: 25, trab: 'padeiro' },
  desenho: { de: 'menina', nome: 'O desenho da Bia', alvo: ['jogo', 'quebra', 1], quando: () => J.feitos.treino, moedas: 20, trab: 'menina' },
  cabras: { de: 'kiala', nome: 'As cabras fugiram', alvo: ['cabras', '', 3], quando: () => J.fechadas >= 1, moedas: 25, trab: 'kiala', aceita: () => { J.cabrasF = [0, 0, 0]; }, da: () => { if (!J.obras.quinta) J.obras.quinta = 1; J.bichos.cabra += 1; J.bichos.galinha += 2; guardaBem('milho', 6); } },
  aula: { de: 'nzinga', nome: 'Três aulas diferentes', alvo: ['jogo', 'escola', 3], quando: () => J.fechadas >= 1, moedas: 30, trab: 'nzinga', aceita: () => { if (!J.obras.escola) J.obras.escola = 1; } },
  soldados: { de: 'guarda', nome: 'Um exército a sério', alvo: ['tropa', '', 3], quando: () => J.fechadas >= 1 && J.raides >= 1, moedas: 35, trab: 'guarda' },
  caca: { de: 'cacador', nome: 'A grande caçada', alvo: ['vence', 'bichos', 15], quando: () => J.fechadas >= 1, moedas: 30, trab: 'cacador' },
  perolas: { de: 'marinheira', nome: 'As pérolas perdidas', alvo: ['acha', 'perola', 4], quando: () => J.fechadas >= 1, moedas: 40, trab: 'marinheira' },
  arena: { de: 'gigante', nome: 'O desafio do Golias', alvo: ['arena', '', 4], quando: () => J.fechadas >= 2, moedas: 40, trab: 'gigante' },
  ferro: { de: 'ferreira', nome: 'Ferro da fenda', alvo: ['acha', 'ferro', 4], quando: () => J.fechadas >= 2 && J.armas.includes('pistola'), moedas: 40, trab: 'ferreira' },
  bolo: { de: 'mestra', nome: 'Quem comeu o bolo?', alvo: ['jogo', 'detetive', 1], quando: () => J.fechadas >= 2, moedas: 35 },
  carta: { de: 'princesa', nome: 'A carta em inglês', alvo: ['jogo', 'ingles', 1], quando: () => J.ines === 3, moedas: 45 },
  jantar: { de: 'mae', nome: 'O jantar da família', alvo: ['entrega', 'jantar', 1], quando: () => J.feitos.pais, moedas: 60 },
  espada: { de: 'pai', nome: 'A muralha do pai', alvo: ['obra', 'muralha', 3], quando: () => J.feitos.pais, moedas: 60 },
};
const JANTAR = { carne: 2, mandioca: 2, tomate: 3 };
const estadoM = id => (J.missoes[id] ? J.missoes[id].e : 0);                          // 0 por aceitar, 1 a meio, 2 feita
function quantoM(id) {
  const m = MISSOES[id], [t, q, n] = m.alvo, s = J.missoes[id] || { n: 0 };
  if (t === 'entrega') return q === 'jantar' ? [Object.keys(JANTAR).every(b => J.bens[b] >= JANTAR[b]) ? 1 : 0, 1] : [Math.min(n, J.bens[q] || 0), n];
  if (DERIVA[t]) return [Math.min(n, DERIVA[t]()), n]; if (t === 'arena') return [Math.min(n, J.arena), n]; if (t === 'tropa') return [Math.min(n, J.tropa), n]; if (t === 'obra') return [Math.min(n, J.obras[q]), n]; return [Math.min(n, s.n || 0), n];
}
const prontaM = id => estadoM(id) === 1 && quantoM(id)[0] >= quantoM(id)[1];
/* No primeiro dia ainda não há missões: primeiro ajudam-se os vizinhos e vem a noite da sombra (1f) */
const primeiroDia = () => !!J.feitos.porCapitulos && !J.feitos.sombra;
const missoesDe = q => (primeiroDia() ? [] : Object.keys(MISSOES)).filter(id => MISSOES[id].de === q && estadoM(id) < 2 && (estadoM(id) === 1 || MISSOES[id].quando()));
const ativas = () => Object.keys(MISSOES).filter(id => estadoM(id) === 1);
/* Um acontecimento do jogo pode fazer avançar uma missão */
function conta1(tipo, que, n) {
  for (const id of ativas()) { const [t, q] = MISSOES[id].alvo; if (t !== tipo) continue; const s = J.missoes[id]; if (tipo === 'jogo' && q === 'escola') { s.vistos = s.vistos || []; if (que.disc && !s.vistos.includes(que.disc)) { s.vistos.push(que.disc); s.n = s.vistos.length; diz('missao', { id }); } continue; } if (tipo === 'jogo' ? que.tipo !== q : q !== que && q !== 'bichos' && q) continue; const antes2 = s.n || 0, max = MISSOES[id].alvo[2]; if (antes2 >= max) continue; s.n = Math.min(max, antes2 + (n || 1)); diz('missao', { id }); }
}
function aceitaM(id) { J.missoes[id] = { e: 1, n: 0 }; if (MISSOES[id].aceita) MISSOES[id].aceita(); }
function acabaM(id) {
  const m = MISSOES[id], [t, q, n] = m.alvo; if (t === 'entrega') { if (q === 'jantar') for (const b in JANTAR) J.bens[b] -= JANTAR[b]; else J.bens[q] -= n; }
  J.missoes[id] = { e: 2 }; J.moedas += m.moedas; if (m.trab) J.trab[m.trab] = 1; if (m.da) m.da(); J.escolhas++;
}
/* Os dois primeiros canteiros já trazem milho: assim aprende-se logo a colher. Os outros estão por semear */
const arrumaHorta = () => { const n = canteiros(); while (J.horta.length < n) J.horta.push(J.horta.length < 2 ? { p: 'milho', u: 'milho', t: J.tempo - 60 } : { p: null, t: J.tempo }); };

/* ---------- Amigos: um deles pode ir com ele para as fendas ---------- */
const AMIGOS = {
  cacador: { nome: 'Nuno', longe: 230, cad: 0.95, mult: 1.1, bala: 'flecha', dica: 'Dispara flechas de longe.' }, marinheira: { nome: 'Rosa', longe: 0, cad: 0.5, mult: 0.75, vel: 225, dica: 'É rápida e nunca para de atacar.' },
  gigante: { nome: 'Golias', longe: 0, cad: 1.15, mult: 2, vel: 165, alc: 44, dica: 'É lento, mas bate muito e afasta os inimigos.' }, princesa: { nome: 'Inês', longe: 260, cad: 1.5, mult: 0.7, cura: 1.1, bala: 'luzA', dica: 'Cura-te devagarinho durante a luta.' },
  darian: { nome: 'Darian', longe: 0, cad: 1.1, mult: 1.35, vel: 178, alc: 36, escola: 1, dica: 'Bate com o martelo e não tem medo de ninguém.' }, mira: { nome: 'Mira', longe: 0, cad: 0.72, mult: 0.8, vel: 212, alc: 32, escola: 1, dica: 'É rápida com o remo. E fala contigo em inglês!' },
};
const amigosDe = () => Object.keys(AMIGOS).filter(q => (q === 'princesa' ? J.ines === 3 : AMIGOS[q].escola ? J.feitos.azrakh && !(q === 'darian' && darianFora()) : J.trab[q]));
/* Os que vivem na aldeia e a defendem nos ataques. Os da Academia só vão às fendas */
const amigosVila = () => amigosDe().filter(q => q !== 'princesa' && !AMIGOS[q].escola);

/* ---------- O que se guarda a mais ---------- */
const novaAldeia = () => ({
  bens: { milho: 0, tomate: 0, feijao: 0, banana: 0, mandioca: 0, ovo: 0, leite: 0, carne: 0, peixe: 0, pao: 2 }, fome: 100, sede: 100, lanche: ['pao'], cantil: 3, mala: 0, horta: [], bichos: { galinha: 0, cabra: 0, vaca: 0 }, prontos: {}, trouxe: {}, relT: {}, semMilho: false,
  tropa: 0, tropaT: 0, tropaFome: false, trab: {}, missoes: {}, armas2: [], pocE: {}, pocSel: null, rei: 0, ultRaide: 0, amigo: null, obras2: 1,
});
{ const base1 = novoLuis; novoLuis = () => { const j = Object.assign(base1(), novaAldeia()); for (const k of TODAS_OBRAS) if (j.obras[k] === undefined) j.obras[k] = 0; return j; }; J = novoLuis(); }
