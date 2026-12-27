/* =====================================================================
   1d. NÍVEIS 1, 2, 3...  (aqui não se desenha nada)
   O herói treina seis coisas. Cada nível, em todas elas, são 100 pontos.
   O nível dele é a soma de tudo o que já subiu: treinar a cabeça também
   o faz mais forte a lutar.
   ===================================================================== */
const PONTOS = 100, HABS = ['forca', 'logica', 'matematica', 'ingles', 'cultura', 'aldeia'];
const HAB = {
  forca: { nome: 'Força', cor: '#e2503a', luz: '#ffb9a6', como: 'Luta! Cada inimigo vencido dá pontos.' },
  logica: { nome: 'Lógica', cor: '#8a5cd0', luz: '#ddc8ff', como: 'Enigmas, puzzles e jogos de memória dão pontos.' },
  matematica: { nome: 'Matemática', cor: '#12a396', luz: '#b6f5ea', como: 'Contas, sequências e balanças dão pontos.' },
  ingles: { nome: 'Inglês', cor: '#2f7fe0', luz: '#bfe0ff', como: 'Jogos e brechas de inglês dão pontos.' },
  cultura: { nome: 'Cultura geral', cor: '#e0862a', luz: '#ffdfae', como: 'Países, bandeiras, províncias e perguntas dão pontos.' },
  aldeia: { nome: 'Aldeia', cor: '#3fa84f', luz: '#c4f0b8', como: 'Constrói, ajuda as pessoas e recruta soldados.' },
};
/* A Aldeia não se treina a jogar: vem da força da vila (25 de força são um nível) e nunca desce */
const pontosVila = () => Math.max(0, Math.round((forcaAldeia() - 10) * 4));
const xpDe = h => (h === 'aldeia' ? Math.max(J.aldeiaM || 0, pontosVila()) : J.xp[h] || 0);
const nivelH = h => 1 + Math.floor(xpDe(h) / PONTOS), restoH = h => xpDe(h) % PONTOS;
const totalXP = () => HABS.reduce((a, h) => a + xpDe(h), 0) + (J.presente || 0);
const meuNivel = () => 1 + Math.floor(totalXP() / PONTOS), restoN = () => totalXP() % PONTOS;

/* O que cada fenda pede para se abrir, por esta ordem: Força, Lógica, Matemática, Inglês, Cultura geral e Aldeia.
   Para ser Guerreiro (a Fenda do Gelo) pede-se o mesmo nas seis. As outras ainda não mudaram: a Lógica de antes foi dividida pela Lógica e pela Matemática. */
const PEDE_NIVEIS = [[1, 1, 1, 1, 1, 1], [3, 3, 3, 3, 3, 3], [5, 3, 3, 3, 3, 7], [8, 4, 5, 4, 4, 11], [10, 5, 5, 5, 5, 14], [12, 6, 6, 6, 6, 17], [14, 7, 7, 7, 7, 20], [16, 8, 8, 8, 8, 22]].map(l => Object.fromEntries(HABS.map((h, k) => [h, l[k]])));
/* Nos jogos começados com os 20 capítulos, cada categoria pede o mesmo nas seis: Guerreiro 3, Elite 6, Campeão 9 e, no fim, 13 */
const PEDE_LIVRO = [[1, 1, 1, 1, 1, 1], [3, 3, 3, 3, 3, 3], [5, 4, 4, 3, 3, 5], [6, 6, 6, 6, 6, 6], [8, 7, 7, 7, 7, 8], [9, 9, 9, 9, 9, 9], [11, 10, 10, 10, 10, 11], [13, 13, 13, 13, 13, 13]].map(l => Object.fromEntries(HABS.map((h, k) => [h, l[k]])));
const pedeN = i => (J.feitos.livro20 ? PEDE_LIVRO : PEDE_NIVEIS)[i];
/* Uma porta que já estava aberta num jogo antigo continua aberta (J.feitos.livre1, livre2...) */
const faltaPara = i => (pedeN(i) && !J.feitos['livre' + i] ? HABS.filter(h => nivelH(h) < pedeN(i)[h]) : []);
const proximaFenda = () => (J.fechadas <= CORACAO ? J.fechadas : -1);

/* O que cada nível abre: poderes que se ganham na hora e armas que passam a estar à venda */
const ABRE = {
  forca: { 2: 'escudo', 5: 'gigante', 8: 'martelo' }, logica: { 2: 'tempo', 4: 'chicote' }, matematica: { 2: 'soma' }, ingles: { 2: 'clone', 4: 'varinha', 6: 'sopro' }, aldeia: { 2: 'cura' }, cultura: { 2: 'vento', 4: 'tridente', 6: 'meteoro' },
};
const ONDE_ABRE = {}; for (const h of HABS) for (const n in ABRE[h]) ONDE_ABRE[ABRE[h][n]] = [h, +n];      // de cada poder ou arma, o que é preciso
const abreJa = p => !ONDE_ABRE[p] || !!J.feitos['ja_' + p] || nivelH(ONDE_ABRE[p][0]) >= ONDE_ABRE[p][1];
const proximoPremio = h => { const n = nivelH(h), l = Object.keys(ABRE[h]).map(Number).filter(q => q > n)[0]; return l ? [l, ABRE[h][l]] : null; };
const nomePremio = p => (PODERES[p] ? PODERES[p].nome : ARMAS[p] ? ARMAS[p].nome : '');
/* Até onde pode crescer cada poder: os que se ganharam numa habilidade pedem mais dois níveis dela por cada passo (um, na Lógica e na Matemática); os dos dragões olham para o nível dele */
const passoH = h => (h === 'logica' || h === 'matematica' ? 1 : 2);
const PEDE_GRAU = [0, 0, 10, 20, 34, 50];
const tetoPoder = p => { const q = ONDE_ABRE[p]; if (q) return lim(1 + Math.floor((nivelH(q[0]) - q[1]) / passoH(q[0])), 1, GRAU_MAX); const n = meuNivel(); let g2 = 1; while (g2 < GRAU_MAX && n >= PEDE_GRAU[g2 + 1]) g2++; return g2; };
const pedeSubir = p => { const g2 = grauDe(p) + 1, q = ONDE_ABRE[p]; return g2 > GRAU_MAX ? '' : q ? `${HAB[q[0]].nome} ${q[1] + (g2 - 1) * passoH(q[0])}` : `nível ${PEDE_GRAU[g2]}`; };      // o que falta para crescer
/* Subiu de nível em alguma coisa: moedas sempre, e às vezes um poder ou uma arma à venda */
function premia(h, n) {
  const p = ABRE[h][n]; J.moedas += 6 + 2 * n; if (p && PODERES[p] && !J.poderes.includes(p)) recebePoder(p);
  if (p) J.novos.push({ h, n, p }); diz('subiuH', { h, n, p: p || null, moedas: 6 + 2 * n });
}
/* Quem já sabe muito de uma coisa ganha menos pontos nela: compensa treinar as outras */
const adianto = h => { const i = proximaFenda(); return i < 0 ? 0 : nivelH(h) - pedeN(i)[h]; };
const rende = h => (h === 'forca' ? 1 : [1, 1, 1, 0.7, 0.5][lim(adianto(h), 0, 4)] * (adianto(h) > 5 ? 0.6 : 1));
/* Dá pontos. x e y dizem onde aconteceu, para se ver o número a subir */
function ganha(h, n, x, y) {
  if (DOIS) { ganha2(h, n); return; } if (h === 'aldeia') return; n = n > 0 ? Math.max(1, Math.round(n * rende(h))) : Math.round(n); if (!n) return; const a = nivelH(h), A9 = meuNivel(); J.xp[h] = Math.max(0, (J.xp[h] || 0) + n); const b = nivelH(h), B9 = meuNivel();
  diz('pontos', { h, n, x, y }); for (let k = a + 1; k <= b; k++) premia(h, k); if (B9 > A9) diz('nivel', { n: B9 });
}
/* A vila cresceu? Então a Aldeia também ganha pontos */
function confereAldeia() {
  const v = pontosVila(), m = J.aldeiaM || 0; if (v <= m) return; const A9 = 1 + Math.floor((totalXP() - (v - m)) / PONTOS), a = 1 + Math.floor(m / PONTOS); J.aldeiaM = v; const b = nivelH('aldeia'), B9 = meuNivel();
  diz('pontos', { h: 'aldeia', n: v - m }); for (let k = a + 1; k <= b; k++) premia('aldeia', k); if (B9 > A9) diz('nivel', { n: B9 });
}
/* Uma conta ou uma pergunta certa, no meio do jogo */
const HAB_DESAFIO = { onda: 'forca', corrida: 'forca', contas: 'matematica', memoria: 'logica', ordem: 'matematica', soma: 'matematica', luz: 'logica', multiplos: 'matematica', padrao: 'logica', palavras: 'ingles', mundo: 'cultura' };
function acertou(h, x, y) { h = h || 'logica'; J.contas++; afina(h, true); comeResposta(1, x, y); ganha(h, 5, x, y); }
/* As perguntas ajustam-se a quem joga: quem acerta muito recebe um grau acima, quem se engana recebe um grau abaixo.
   Com 0,25 por cada certa e 0,5 por cada errada, fica parado quando se acertam duas em cada três */
const jeito = h => Math.round((J.jeito && J.jeito[h]) || 0);
function afina(h, certo) { if (DOIS) return; if (!certo && J.feitos.azrakh) diz('azErro', {}); J.jeito[h] = lim((J.jeito[h] || 0) + (certo ? 0.25 : -0.5), -1.4, 1.4); }
/* Cada jogo de pensar treina uma das habilidades */
const HAB_JOGO = { piramide: 'matematica', alvo: 'matematica', relogio: 'matematica', fracoes: 'matematica', sequencia: 'matematica', balanca: 'matematica', troco: 'matematica', ingles: 'ingles', mapa: 'cultura', bandeiras: 'cultura', quiz: 'cultura', provincias: 'cultura', letras: 'cultura', adivinha: 'cultura' };
const habJogo = tipo => HAB_JOGO[tipo] || 'logica';
const grauH = h => lim(Math.floor((nivelH(h) - 1) / passoH(h)), 0, 4);                      // a dificuldade dos jogos acompanha o nível
/* Quantos pontos de Força vale um inimigo. Os mais fracos do que ele valem pouco */
function pontosLuta(m) {
  const b = m.treino ? 12 : m.tenente ? 42 : m.chefe ? 64 : m.cerco ? 60 : m.nove !== undefined ? 34 : m.lutador ? 20 : m.pel ? 12 : m.prova ? 24 : m.elite ? 12 : m.ladraoVila ? 3.4 : m.peso > 1.5 ? 4.4 : 3;
  return Math.max(1, Math.round(b * lim(1 + (m.nivel - meuNivel()) * 0.06, 0.3, 1.3)));
}

/* ---------- Os jogos guardados de antes, quando os números eram enormes ---------- */
function doNumeros(s) {
  const f = lim(s.fechadas || 0, 0, 7), P = PEDE_NIVEIS[f], sa = s.saber || {}, k = q => sa[q] || 0, pts = (h, mais) => (P[h] - 1) * PONTOS + Math.round(lim(mais, 0, 240));
  s.xp = { forca: pts('forca', 30 + Math.min(60, (s.vitorias || 0) * 0.2)), logica: pts('logica', 20 + (s.enigmas || 0) * 3), matematica: pts('matematica', 20 + k('mat') * 11), ingles: pts('ingles', 20 + k('ing') * 11), cultura: pts('cultura', 20 + (k('mun') + k('por')) * 7) };
  if (s.cela === 'lutou') s.xp.forca += 300; s.presente = (s.dobros || 0) * CADA_DRAGAO * PONTOS; s.aldeiaM = 0; s.novos = [];
  if (s.espada) { const e2 = FENDAS.slice().reverse().find(q => q.espada.nome === s.espada.nome); s.espada = { nome: s.espada.nome, nivel: (e2 ? e2.espada.nivel : 1) + 1, pts: 0 }; if (e2 && e2.espada.elem) s.espada.elem = e2.espada.elem; }
  s.feitos.numeros = 1; delete s.nivel; return s;
}
/* Os jogos guardados de quando a Matemática ainda contava dentro da Lógica: metade dos pontos para cada uma.
   A soma é a mesma, por isso o nível do herói não muda. O que já estava aberto continua aberto */
const PEDIA_ANTES = [[1, 1, 1, 1, 1], [3, 3, 2, 4, 2], [5, 5, 3, 7, 3], [8, 8, 4, 11, 4], [10, 9, 5, 14, 5], [12, 11, 6, 17, 6], [14, 13, 7, 20, 7], [16, 15, 8, 22, 8]];      // Força, Lógica, Inglês, Aldeia, Cultura
function parteLogica() {
  const v = J.xp.logica || 0, i = proximaFenda(), n = Math.floor(v / 2), tinha = [nivelH('forca'), nivelH('logica'), nivelH('ingles'), nivelH('aldeia'), nivelH('cultura')];
  if (i >= 0 && PEDIA_ANTES[i].every((q, k) => tinha[k] >= q)) J.feitos['livre' + i] = 1; if (tinha[1] >= 5) J.feitos.ja_chicote = 1;
  J.xp.logica = v - n; J.xp.matematica = n; J.feitos.matNova = 1; poeEmDia();
}
/* Quem já tinha níveis fica logo com os poderes que eles abrem */
function poeEmDia() { J.aldeiaM = xpDe('aldeia'); for (const h of HABS) for (const n in ABRE[h]) if (nivelH(h) >= +n && PODERES[ABRE[h][n]] && !J.poderes.includes(ABRE[h][n])) recebePoder(ABRE[h][n]); }

/* ---------- Quem é o herói: nome, aspeto, cor da roupa e feitio ---------- */
const HEROIS = [
  { nome: 'Luís', f: 0, pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', brilho: '#55383a', estilo: 'crespo' },
  { nome: 'Nayara', f: 1, pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', brilho: '#4a3034', estilo: 'totos', laco: '#ffd23c' },
  { nome: 'Tiago', f: 0, pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', brilho: '#b5663c', estilo: 'franja' },
  { nome: 'Weza', f: 1, pele: '#7a4428', pele2: '#5f321c', cabelo: '#1a1014', brilho: '#453036', estilo: 'trancas', contas: ['#ff5a8f', '#ffd23c', '#5fd0ff'] },
  { nome: 'Kilu', f: 0, pele: '#6f3f27', pele2: '#55301d', cabelo: '#24161a', brilho: '#4d3338', estilo: 'rastas', fita: '#e2503a' },
  { nome: 'Sofia', f: 1, pele: '#f2c8a6', pele2: '#dba680', cabelo: '#e3a83e', brilho: '#ffd984', cabelo2: '#b97f22', estilo: 'comprido', laco: '#ff5a8f' },
  { nome: 'Dário', f: 0, pele: '#c98a5e', pele2: '#a96f48', cabelo: '#2c1c1a', brilho: '#5a3c34', estilo: 'bone', bone: '#e2333f', bone2: '#a81f2c' },
  { nome: 'Mei', f: 1, pele: '#f0cba0', pele2: '#d8aa78', cabelo: '#1c1a26', brilho: '#4c4866', estilo: 'rabo', laco: '#7fe0d8' },
  { nome: 'Luna', f: 1, pele: '#9c5f3a', pele2: '#7e4a2b', cabelo: '#3a1f1c', brilho: '#6d4238', estilo: 'afro', oculos: '#ffc022' },
  { nome: 'Adelmo', f: 0, pele: '#a8683f', pele2: '#8c5230', cabelo: '#1f1418', brilho: '#4a3034', estilo: 'curto', barba: '#1f1418' },
  { nome: 'Kael', f: 0, pele: '#d8a274', pele2: '#b67f54', cabelo: '#26203a', brilho: '#9a7be8', estilo: 'madeixa', madeixa: '#8f6bea' },
];
const ROUPAS = [
  { nome: 'Azul', roupa: '#2d6fd2', roupa2: '#1f4fa0', capa: '#ffc22e', capa2: '#e39a12' }, { nome: 'Vermelho', roupa: '#d0304a', roupa2: '#9c1f38', capa: '#fff1dc', capa2: '#d9c3a2' }, { nome: 'Verde', roupa: '#3f9a52', roupa2: '#2c7340', capa: '#ff9a4a', capa2: '#cf6a24' },
  { nome: 'Roxo', roupa: '#7a4fc0', roupa2: '#573391', capa: '#ff9acb', capa2: '#d3689e' }, { nome: 'Laranja', roupa: '#ef7f2a', roupa2: '#bd5c17', capa: '#35b5ab', capa2: '#23857e' }, { nome: 'Preto', roupa: '#46405e', roupa2: '#2f2a44', capa: '#e2333f', capa2: '#a81f2c' },
];
/* Cada feitio começa com uma habilidade no nível 2, e com o poder que esse nível dá */
const FEITIOS = {
  corajoso: { nome: 'Coraj{oso|osa}', h: 'forca', txt: 'Não tem medo de nada.' }, esperto: { nome: 'Espert{o|a}', h: 'logica', txt: 'Descobre todos os truques.' }, certinho: { nome: 'Certinh{o|a}', h: 'matematica', txt: 'Faz contas de cabeça, sem dedos.' }, falador: { nome: 'Falador{|a}', h: 'ingles', txt: 'Fala com toda a gente, até em inglês.' },
  bondoso: { nome: 'Bond{oso|osa}', h: 'aldeia', txt: 'Ajuda quem precisa.' }, curioso: { nome: 'Curi{oso|osa}', h: 'cultura', txt: 'Quer saber tudo sobre o mundo.' },
};
const heroiAgora = () => J.heroi || { p: 0, c: 0, f: '' }, eMenina = () => !!HEROIS[heroiAgora().p].f, meuNome = () => J.nome || 'Luís';
/* Só letras, espaços e hífenes: o nome vai aparecer em todo o lado, e também no aparelho de quem joga com ele */
const limpaNome = (s, max) => String(s || '').replace(/[^\p{L}\p{M}' -]/gu, '').replace(/['\s]+/g, ' ').trim().slice(0, max || 12).trim().replace(/(^|[\s-])\p{Ll}/gu, c => c.toUpperCase());
/* Nos textos, {N} é o nome dele, {V} é o nome da aldeia e {o|a} escolhe a palavra para rapaz ou rapariga */
const adapta = (s, menina) => (typeof s === 'string' && s.includes('{') ? s.replace(/\{N\}/g, meuNome()).replace(/\{V\}/g, nomeVila()).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (menina === undefined ? eMenina() : menina) ? '$2' : '$1') : s);
function poeFeitio(f) { if (!FEITIOS[f]) return; const h = FEITIOS[f].h; J.heroi.f = f; if (h !== 'aldeia') J.xp[h] = Math.max(J.xp[h], 0) + PONTOS; poeEmDia(); }
