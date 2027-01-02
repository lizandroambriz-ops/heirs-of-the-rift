/* =====================================================================
   À MEDIDA: as perguntas são do tamanho de quem joga.
   1. Pergunta-se a idade, uma vez só. Quem não quer dizer, não diz.
   2. Cada matéria tem o seu alvo: a idade das perguntas que lhe servem
      agora. Começa um ano abaixo da idade dele. Uma resposta certa sobe
      0,10 anos e um engano desce 0,46: com estas quantidades fica parado
      quando se acerta em 82 de cada 100 (é fácil o bastante para dar
      gosto e difícil o bastante para se aprender). Quem não disse a idade
      começa perto dos 8 anos, e no princípio os passos são maiores.
   3. Cada lista de perguntas do jogo tem aqui escrita a idade para que
      serve (as tabelas IDADE_). Primeiro procura-se no tema do capítulo;
      se for grande ou pequeno de mais, vai-se buscar outro tema.
   As idades seguem o que se aprende na escola em Portugal: até 20 aos 6,
   tabuadas aos 7 e 8, dividir aos 9, frações aos 10, percentagens aos 11.
   Não mexe nos jogos a dois, que têm a sua escolha de perguntas.
   ===================================================================== */
const el = id => document.getElementById(id), entre9 = (v, a, b) => Math.max(a, Math.min(b, v)), sorte = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), acaso = k => (Math.random() - 0.5) * k;
const MATERIAS = ['matematica', 'ingles', 'cultura', 'logica'];
export const MEDIDA = { ligada: 1, ult: {}, ultima: null };

/* ---------- 1. A idade ---------- */
/* J.idade3: não existe = ainda não se perguntou; 0 = não quis dizer; 5 a 12; 13 = treze ou mais */
export const mede = () => !!MEDIDA.ligada && !DOIS && !!J && J.idade3 !== undefined;
export const idade9 = () => (J && J.idade3) || 8;
export function poeIdade(n) { if (n !== J.idade3) J.med3 = {}; J.idade3 = n; if (J.feitos && J.feitos.chegada) guardaSe(); }
export function pedeIdade(depois, op = {}) {
  if (J.idade3 !== undefined && !op.mudar) { depois(); return; }
  const vai = n => { fecha(); Voz.para(); poeIdade(n); depois(); };
  abre({ titulo: 'How old are you?', semFoco: true, corpo: `<p>That way the questions are the right size for you.</p><div class="idades9">${[5, 6, 7, 8, 9, 10, 11, 12].map(n => `<button type="button" data-i="${n}" class="${J.idade3 === n ? 'on' : ''}">${n}</button>`).join('')}<button type="button" data-i="13" class="mais9i ${J.idade3 === 13 ? 'on' : ''}">13 or more</button></div>`, botoes: [[op.mudar ? 'Back' : 'Not now', () => (op.mudar ? (fecha(), depois()) : vai(0)), 'outro']] });
  for (const b of el('cartao').querySelectorAll('.idades9 button')) b.onclick = () => { Som.toca('certo'); vai(+b.dataset.i); };
}
/* antes de escolher o herói, e uma vez a quem já tinha um jogo começado */
{ const h0 = vaiHeroi; vaiHeroi = (depois, antigo) => pedeIdade(() => h0(depois, antigo)); }
el('bComeca').onclick = () => { Som.toca('toque'); perguntaVoz(() => { const s = leCaixa(CHAVE); if (valido(s)) { abreJogo(s); if (J.heroi) pedeIdade(vaiVila); else vaiVila(); } else comecaNovo(); }); };

/* ---------- 2. A escada ---------- */
const ficha = h => { const m = J.med3 || (J.med3 = {}); if (!Array.isArray(m[h])) m[h] = [+entre9(idade9() - (J.idade3 ? 1 : 0.7), 4.4, 13.4).toFixed(2), 0, 0]; return m[h]; };
/* a idade das perguntas que lhe servem agora, nesta matéria */
export const alvo = h => ficha(MATERIAS.includes(h) ? h : 'logica')[0];
export function regista(h, certo, b, peso = 1) {
  if (!mede()) return; h = MATERIAS.includes(h) ? h : 'logica'; const f = ficha(h), sei = !!J.idade3, fase = sei ? 2 : f[1] < 10 ? 0 : f[1] < 24 ? 1 : 2; let d = certo ? [0.4, 0.16, 0.1][fase] : -[1.1, 0.6, 0.46][fase]; f[1]++; f[2] = certo ? f[2] + 1 : 0;
  if (certo && f[2] > 5) d *= f[2] > 9 ? 2 : 1.5;      // muitas seguidas: estava fácil de mais
  if (b !== undefined) { if (certo && b < f[0] - 1.1) d *= 0.3; if (!certo && b > f[0] + 1.1) d *= 0.4; }      // acertar uma muito fácil, ou falhar uma muito difícil, diz pouco
  f[0] = +entre9(f[0] + d * peso, sei ? Math.max(4.4, J.idade3 - 3) : 4.4, sei ? Math.min(13.6, J.idade3 + 3.5) : 13.6).toFixed(2);
}
const marca9 = (h, b) => { MEDIDA.ult[h] = b; MEDIDA.ultima = { h, b }; };
{ const f0 = afina; afina = (h, certo) => { regista(h, certo, MEDIDA.ult[h]); f0(h, certo); }; }
/* quantas perguntas seguidas aguenta uma lição (foi o que as crianças disseram: três aos 5, quatro aos 7, cinco aos 9) */
export const seguidas = () => (idade9() < 7 ? 3 : idade9() < 9 ? 4 : 5);
/* para o que só tem 5 degraus: 0 = até aos 5 anos e meio, 4 = mais de 9 e meio */
export const degrau = h => { const a = alvo(h); return a < 5.6 ? 0 : a < 6.7 ? 1 : a < 8 ? 2 : a < 9.6 ? 3 : 4; };
const perto9 = (l, a, folga = 0.45) => { const d = l.map(q => Math.abs(q[0] - a)), m = Math.min(...d), s = l.filter((q, i) => d[i] <= Math.max(m + 0.05, Math.min(folga, m + 0.4))); return s[Math.floor(Math.random() * s.length)]; };

/* ---------- 3. Contas de cabeça, dos 4 anos e meio aos 13 ---------- */
const S = (a, b) => [`${a} + ${b}`, a + b], D = (a, b) => [`${a + b} − ${b}`, a], X = (a, b) => [`${a} × ${b}`, a * b], Q = (a, b) => [`${a * b} ÷ ${a}`, b];
const CONTAS = [
  [4.6, () => S(sorte(1, 3), sorte(1, 2))], [5.1, () => D(sorte(1, 3), sorte(1, 2))], [5.4, () => S(sorte(2, 6), sorte(1, 4))], [5.9, () => D(sorte(2, 6), sorte(1, 4))], [6.3, () => S(sorte(5, 10), sorte(3, 9))], [6.6, () => S(10, sorte(2, 9))], [6.9, () => D(sorte(6, 12), sorte(3, 8))],
  [7.3, () => S(10 * sorte(1, 5), 10 * sorte(1, 4))], [7.6, () => S(sorte(11, 28), sorte(5, 19))], [7.7, () => X(sorte(2, 5), sorte(2, 5))], [7.8, () => X(escolhe([2, 5, 10]), sorte(2, 10))], [8.1, () => D(sorte(12, 30), sorte(5, 18))], [8.2, () => S(sorte(24, 58), sorte(13, 38))],
  [8.6, () => X(sorte(3, 6), sorte(4, 9))], [8.7, () => D(sorte(24, 58), sorte(13, 38))], [8.7, () => { const n = 2 * sorte(6, 25); return [`half of ${n}`, n / 2]; }], [9.0, () => X(sorte(6, 9), sorte(6, 9))], [9.2, () => { const a = sorte(3, 9), b = sorte(3, 9); return [`${a} × ? = ${a * b}`, b]; }], [9.2, () => Q(sorte(3, 9), sorte(3, 9))],
  [9.4, () => S(sorte(120, 480), sorte(35, 190))], [9.7, () => { const a = sorte(3, 9), b = sorte(3, 9), c = sorte(2, 12); return [`${a} × ${b} + ${c}`, a * b + c]; }], [9.9, () => X(sorte(11, 19), sorte(3, 7))], [10.2, () => { const a = sorte(3, 9), b = sorte(2, 6), c = sorte(2, 6); return [`(${a} + ${b}) × ${c}`, (a + b) * c]; }], [10.3, () => { const q = escolhe([3, 4, 5]), n = sorte(4, 15); return [`1/${q} of ${q * n}`, n]; }], [10.6, () => Q(sorte(4, 9), sorte(12, 25))],
  [11.1, () => { const [k, q] = escolhe([[2, 3], [3, 4], [2, 5], [3, 5]]), n = sorte(3, 10); return [`${k}/${q} of ${q * n}`, k * n]; }], [11.2, () => X(sorte(12, 24), sorte(11, 15))], [11.5, () => { const a = sorte(4, 12); return [`${a}²`, a * a]; }], [11.6, () => { const [p, d] = escolhe([[50, 2], [25, 4], [10, 10], [20, 5]]), n = d * sorte(3, 14); return [`${p}% of ${n}`, n / d]; }],
  [12.0, () => { const x = sorte(3, 12), a = sorte(2, 7), b = sorte(3, 25); return [`${a} × ? + ${b} = ${a * x + b}`, x]; }], [12.3, () => { const a = sorte(6, 12), b = sorte(3, 6), c = sorte(3, 6); return [`${a}² − ${b} × ${c}`, a * a - b * c]; }], [12.6, () => { const a = sorte(2, 9), b = a + sorte(2, 9); return [`${a} − ${b}`, a - b]; }], [12.9, () => { const [p, k] = escolhe([[15, 20], [30, 10], [35, 20], [75, 4], [5, 20]]), n = k * sorte(2, 9); return [`${p}% of ${n}`, p * n / 100]; }],
];
/* uma conta para esta idade: { txt, certa, opcoes } como a do jogo */
/* quem escolhe a conta e quem fica a saber qual foi: a memória (memoria3.js). escolhe() devolve [conta, resposta, idade] ou nada */
export const CONTAS9 = { escolhe: null, saiu: null }; export const respostas9 = 0;
export function contaDe(a, pede9) {
  const q9 = pede9 || (CONTAS9.escolhe && CONTAS9.escolhe(a)), [b0, faz] = perto9(CONTAS, a), b = q9 ? q9[2] : b0, [txt, certa] = q9 || faz(), er = new Set(), n = a < 6.4 ? 2 : 3; if (CONTAS9.saiu) CONTAS9.saiu(txt, certa, b); for (const d of baralha([1, -1, 2, -2, 3, ...(Math.abs(certa) > 14 ? [10, -10, 5] : []), ...(certa < 0 ? [-2 * certa] : [])])) { const v = certa + d; if ((v > 0 || (certa < 1 && v !== certa)) && v !== certa) er.add(v); if (er.size === n) break; }
  marca9('matematica', b); return { txt, certa, opcoes: baralha([certa, ...er]), b9: b };
}
{ const c0 = conta; conta = (g, igual) => (igual || !mede() ? c0(g) : contaDe(alvo('matematica') + acaso(0.7))); }

/* ---------- 4. Sequências ---------- */
const FILAS = [[4.7, () => [sorte(1, 4), 1]], [5.4, () => [sorte(5, 14), 1]], [5.9, () => [sorte(8, 14), -1]], [6.3, () => [2 * sorte(0, 4), 2]], [6.7, () => [5 * sorte(0, 4), 5]], [6.8, () => [10 * sorte(0, 5), 10]], [7.4, () => [2 * sorte(6, 12), -2]], [7.7, () => [3 * sorte(0, 3), 3]]];
{ const p0 = perguntaPadrao; perguntaPadrao = g => {
  if (!mede()) return p0(g); const a = alvo('logica') + acaso(0.7); if (a > 7.9) { const q = Math.round(entre9((a - 8.1) / 0.6, 0, 7)); marca9('logica', 8.1 + 0.6 * q); return p0(q); }
  const [b, faz] = perto9(FILAS, a), [x, p] = faz(), l = [0, 1, 2, 3].map(k => x + p * k), certa = x + p * 4, er = new Set(); for (const v of baralha([certa + 1, certa - 1, certa + 2, certa + 5, certa + 10])) { if (v > 0 && v !== certa && v !== l[3]) er.add(v); if (er.size === (a < 6.4 ? 2 : 3)) break; } marca9('logica', b); return { txt: `${l.join(', ')}, ?`, certa, opcoes: baralha([certa, ...er]), cru: true };
}; }

/* ---------- 5. A idade de cada tema, por capítulo e por grau (0, 1 e 2). 0 = não usar ---------- */
const IDADE_M = { 5: [5.2, 5.7, 0], 6: [7.6, 8.0, 8.8], 7: [7.8, 8.6, 9.0], 8: [7.2, 8.2, 8.9], 9: [8.4, 8.8, 9.2], 10: [8.7, 9.2, 9.9], 11: [8.5, 9.6, 10.5], 12: [7.3, 9.2, 10.2], 13: [8.0, 9.0, 9.8], 14: [9.4, 10.0, 11.4], 15: [7.8, 10.8, 11.7], 16: [9.0, 10.8, 11.2], 17: [7.5, 9.2, 11.2], 18: [8.8, 10.4, 11.0], 19: [9.7, 10.4, 11.0], 20: [8.6, 10.2, 10.9] };
const IDADE_I = { 5: [7.2, 8.4, 9.6], 6: [7.4, 8.6, 9.6], 7: [7.8, 9.0, 10.0], 8: [8.0, 9.2, 10.4], 9: [8.0, 9.4, 10.5], 10: [8.0, 9.2, 10.4], 11: [8.0, 9.4, 10.8], 12: [7.6, 9.0, 10.7], 13: [7.8, 9.2, 10.4], 14: [7.8, 9.2, 10.6], 15: [8.2, 9.4, 10.6], 16: [8.6, 9.7, 10.8], 17: [8.6, 9.6, 10.8], 18: [8.2, 10.5, 11.8], 19: [8.8, 10.4, 11.8], 20: [8.4, 9.8, 11.0] };
const IDADE_C = { 5: [7.0, 8.0, 9.4], 6: [7.4, 8.6, 9.8], 7: [7.4, 8.6, 10.0], 8: [8.4, 9.8, 11.0], 9: [8.0, 9.6, 11.2], 10: [6.8, 9.0, 10.4], 11: [9.0, 10.8, 12.0], 12: [6.4, 8.8, 10.4], 13: [8.4, 9.4, 11.0], 14: [7.8, 9.4, 10.8], 15: [7.0, 9.0, 10.8], 16: [8.0, 9.4, 10.8], 17: [6.2, 8.8, 11.2], 18: [9.6, 10.8, 12.2], 19: [6.6, 9.4, 11.6], 20: [7.8, 9.2, 10.8] };
export const IDADES = { matematica: IDADE_M, ingles: IDADE_I, cultura: IDADE_C };

/* ---------- 6. Perguntas com figuras, para quem ainda não lê ---------- */
/* [pergunta, a figura certa, as outras, porquê] */
const FIGURAS = [
  ['Which animal gives us milk?', 'vaca', ['cobra', 'peixe', 'abelha'], 'Cows give us milk.'], ['Which animal makes honey?', 'abelha', ['gato', 'galinha', 'peixe'], 'Bees make honey.'], ['Which animal lays eggs?', 'galinha', ['cao', 'vaca', 'coelho'], 'Hens lay eggs.'], ['Which animal has a trunk?', 'elefante', ['leao', 'macaco', 'coelho'], 'The elephant has a long trunk.'],
  ['Which animal lives in water?', 'peixe', ['gato', 'galinha', 'leao'], 'Fish live in water.'], ['Which animal can fly?', 'passaro', ['cao', 'porco', 'tartaruga'], 'Birds have wings and they fly.'], ['What do we see in the sky at night?', 'lua', ['flor', 'barco', 'casa'], 'The Moon shines in the sky at night.'], ['What do we use when it rains?', 'guardachuva', ['livro', 'cama', 'bola'], 'With an umbrella we don\'t get wet.'],
  ['What do we see with?', 'olho', ['orelha', 'nariz', 'mao'], 'We see with our eyes.'], ['What do we hear with?', 'orelha', ['olho', 'boca', 'pe'], 'We hear with our ears.'], ['Where do we sleep?', 'cama', ['mesa', 'barco', 'arvore'], 'We sleep in a bed.'], ['What sails on the sea?', 'barco', ['carro', 'casa', 'cadeira'], 'Boats sail on the sea.'],
  ['Which of these is a fruit?', 'banana', ['pao', 'queijo', 'ovo'], 'The banana is a fruit.'], ['What is very hot?', 'fogo', ['neve', 'peixe', 'livro'], 'Fire burns. Never touch it!'], ['What do we use to open the door?', 'chave', ['lapis', 'chapeu', 'maca'], 'A key opens the door.'], ['Which animal carries its house on its back?', 'tartaruga', ['gato', 'passaro', 'vaca'], 'The turtle carries its house on its back.'],
];
const novas9 = (l, usadas, k) => { const q = l.filter(x => !usadas.includes(k(x))); return escolhe(q.length ? q : l); }, porOps = (certa, er, n) => { const ops = baralha([certa, ...baralha(er).slice(0, n)]); return { ops, certa: ops.indexOf(certa) }; };
const poucas = () => (alvo('cultura') < 5.6 ? 2 : 3);
/* depois de um engano numa palavra ou num facto, vê-se a resposta e a mesma pergunta volta logo, com menos respostas: é aí que se aprende. Nas contas vem outra, mais fácil */
function outraVez(q) { const P = q.P9; if (!P || !(q.erros > (q.errosV || 0))) return null; q.errosV = q.erros; if (P.ops.length < 2 || q.op.rival) return null; const certa = P.ops[P.certa], er = baralha(P.ops.filter((o, i) => i !== P.certa)).slice(0, Math.max(1, P.ops.length - 2)), ops = baralha([certa, ...er]); return { ...P, ops, certa: ops.indexOf(certa), repete9: 1, cls: /figuras/.test(P.cls || '') ? (ops.length > 3 ? 'figuras duas' : 'figuras tres') : P.cls }; }
function figuraC(k, usadas) { const q = novas9(FIGURAS, usadas, x => x[0]), o = porOps(q[1], q[2], poucas()); usadas.push(q[0]); return { diz: q[0], topo: null, ops: o.ops.map(f => ({ foto: f })), certa: o.certa, porque: q[3], cls: o.ops.length > 3 ? 'figuras duas' : 'figuras tres' }; }
const PRIMEIRAS = ['cao', 'gato', 'vaca', 'peixe', 'passaro', 'sol', 'lua', 'estrela', 'ovo', 'leite', 'maca', 'banana', 'casa', 'bola'];
function figuraEn(k, usadas) { const c = novas9(PRIMEIRAS, usadas, x => x), o = porOps(c, PRIMEIRAS.filter(x => x !== c), alvo('ingles') < 5.3 ? 1 : 2), w = FOTOS[c][0]; usadas.push(c); return { diz: 'Tap the right picture.', topo: { fala: w }, voz: w, ops: o.ops.map(f => ({ foto: f })), certa: o.certa, porque: `${w} means ${NOME_PT[c]}.`, cls: 'figuras tres' }; }
function contaEn(k, usadas) { let v, t = 0; do v = sorte(1, 6); while (usadas.includes('n' + v) && t++ < 9); usadas.push('n' + v); const o = porOps(v, [1, 2, 3, 4, 5, 6].filter(x => x !== v && Math.abs(x - v) < 4), 2); return { diz: 'How many are there? Count in Portuguese!', topo: { fotos: [[escolhe(['maca', 'banana', 'ovo', 'bola', 'estrela']), v]] }, ops: o.ops.map(x => NUMEROS_EN[x]), certa: o.certa, porque: `There are ${v}: ${NUMEROS_EN[v]}.`, cls: 'palavras' }; }
/* a colheita da Avó também cresce: primeiro conta-se, depois são cestos todos iguais, depois reparte-se */
const COLHE = ['milho', 'tomate', 'banana', 'ovo', 'cenoura', 'maca'], cestos = (a, b) => { const q = escolhe(COLHE), v = a * b; return { diz: `${CESTO[q]} are there in all?`, topo: { cestos: [q, a, b] }, ...comNumeros(v, 1, 200, 3), porque: `${a} × ${b} = ${v}.` }; }, reparte = (a, b) => ({ diz: 'How many go in each basket, if they are all the same?', topo: { conta: `${a * b} ÷ ${a}` }, ...comNumeros(b, 1, 99, 3), porque: `${a} × ${b} = ${a * b}. So ${a * b} ÷ ${a} = ${b}.` });
export const contaL = (a, pede9) => { const q = contaDe(a, pede9), o = porOps(q.certa, q.opcoes.filter(v => v !== q.certa), 3); return { diz: /\?/.test(q.txt) ? 'Which number is missing?' : 'How much is it?', topo: { conta: /\?/.test(q.txt) ? q.txt : `${q.txt} = ?` }, ops: o.ops.map(String), certa: o.certa, porque: `The right answer is: ${q.certa}`, cls: 'numeros', b9: q.b9 }; };

/* ---------- 7. Todas as lições do jogo, com a idade para que servem ---------- */
const L0 = { ...LICAO }, FONTES = { matematica: [], ingles: [], cultura: [] }, fonte = (h, n, g, b, faz) => { if (b) FONTES[h].push({ h, n, g, b, faz }); };
for (const h of ['matematica', 'ingles', 'cultura']) for (const n in IDADES[h]) IDADES[h][n].forEach((b, g) => fonte(h, +n, g, b, (k, u) => L0[h](+n, g, k, u)));
[[4.8, (k, u) => perguntaAvo(0, k, u)], [5.6, (k, u) => perguntaAvo(1, k, u)], [6.1, (k, u) => perguntaAvo(2, k, u)], [7.6, () => cestos(sorte(2, 5), sorte(2, 5))], [8.6, () => cestos(sorte(4, 9), sorte(4, 9))], [9.2, () => reparte(sorte(3, 9), sorte(3, 9))], [10, () => cestos(sorte(6, 12), sorte(6, 12))]].forEach(([b, f], g) => fonte('matematica', 1, g, b, f));
[5.9, 6.6, 7.0, 7.5].forEach((b, g) => fonte('matematica', 2, g, b, (k, u) => perguntaAte20(g, k, u))); [6.9, 8.0, 8.8].forEach((b, g) => fonte('matematica', 4, g, b, (k, u) => perguntaTorneio1(g, k, u)));
fonte('ingles', 1, 0, 4.9, figuraEn); fonte('ingles', 1, 1, 5.7, (k, u) => perguntaBia(0, k, u)); fonte('ingles', 1, 2, 6.0, contaEn); fonte('ingles', 1, 3, 6.4, (k, u) => perguntaBia(1, k, u)); [7.0, 7.6, 8.0].forEach((b, g) => fonte('ingles', 2, g, b, (k, u) => perguntaMira(g, [0, 1, 3, 2, 4][k % 5], u))); [6.4, 8.2, 8.8].forEach((b, g) => fonte('ingles', 4, g, b, (k, u) => perguntaTorneio2(g, k, u)));
/* a Mira continua a conversar com quem é mais velho: ela diz uma coisa e escolhe-se a melhor resposta */
for (const [n, l] of [[9, [9.0, 9.8, 10.8]], [16, [8.6, 9.8, 11.0]], [20, [8.8, 10.2, 11.6]]]) l.forEach((b, g) => fonte('ingles', 2, 3 + g, b, (k, u) => L0.ingles(n, g, 1, u)));
fonte('cultura', 1, 0, 4.9, figuraC); fonte('cultura', 1, 1, 5.4, (k, u) => perguntaPadeiro(0, k, u)); fonte('cultura', 1, 2, 6.7, (k, u) => perguntaPadeiro(1, k, u)); fonte('cultura', 1, 3, 7.6, (k, u) => perguntaPadeiro(2, k, u)); [6.8, 7.5, 8.2].forEach((b, g) => fonte('cultura', 2, g, b, (k, u) => perguntaCalendario(g, k, u))); [7.2, 8.2, 9.6].forEach((b, g) => fonte('cultura', 3, g, b, (k, u) => perguntaNatureza(g, k, u))); [7.4, 8.4, 9.4].forEach((b, g) => fonte('cultura', 4, g, b, (k, u) => perguntaTorneio3(g, k, u)));
/* o tema (capítulo) que serve: o do próprio capítulo, se não ficar a mais de 9 meses; senão, o que estiver mais perto */
const SO_NO_SEU = { matematica: [8, 12, 16, 18], ingles: [], cultura: [20] };      // horas, medidas, tabelas e números romanos só aparecem no capítulo deles
export function temaPara(h, n) { const a = alvo(h), F = FONTES[h], d = F.filter(f => f.n === n).reduce((m, f) => Math.min(m, Math.abs(f.b - a)), 9); if (d <= 0.75) return n; const l = F.filter(f => !SO_NO_SEU[h].includes(f.n)).map(f => [Math.abs(f.b - a), f.n]), m = Math.min(...l.map(q => q[0])); return escolhe([...new Set(l.filter(q => q[0] < m + 0.3).map(q => q[1]))]); }
function lanca(h, n, k, usadas) {
  const q0 = enigma; if (q0 && q0.tipo === 'aula' && h !== 'matematica') { const P = outraVez(q0); if (P) { marca9(h, (P.b9 || alvo(h)) - 1.5); q0.P9 = P; return P; } }
  const a = alvo(h) + acaso(0.6), F = FONTES[h], meu = F.filter(f => f.n === n), dist9 = f => Math.abs(f.b - a), melhor = l => { const m = Math.min(...l.map(dist9)); return escolhe(l.filter(f => dist9(f) <= m + 0.12)); }; let f = meu.length ? melhor(meu) : null; if (!f || dist9(f) > 1) { if (h === 'matematica' && a > 7.6) return contaL(a); f = melhor(F.filter(q => !SO_NO_SEU[h].includes(q.n))); } marca9(h, f.b); const P = f.faz(k, usadas); P.b9 = f.b; if (q0) q0.P9 = P; return P;
}
const TITULO_N = { matematica: 'Maths', ingles: 'Portuguese', cultura: 'World knowledge' }, tituloDe = (h, n) => (n > 4 ? temaDe(n, h) : TITULO_N[h]);
/* as lições dos capítulos 5 a 20: cada pergunta vem daqui, no tema que a lição tiver */
for (const h of ['matematica', 'ingles', 'cultura']) LICAO[h] = (n, gr, k, usadas) => { if (!mede()) return L0[h](n, gr, k, usadas); const q = enigma; if (q && q.op) { const t = q.op.temas9 || (q.op.temas9 = {}); if (t[h + n] === undefined) t[h + n] = temaPara(h, n); return lanca(h, t[h + n], k, usadas); } return lanca(h, n, k, usadas); };
{ const l0 = licao; licao = (n, h, depois, op) => { if (!mede() || !L0[h]) { l0(n, h, depois, op); return; } op = op || {}; const t = temaPara(h, n); l0(n, h, depois, { ...op, temas9: { [h + n]: t }, ...(t !== n && !op.titulo ? { titulo: tituloDe(h, t) } : {}) }); }; }

/* ---------- 8. As lições dos capítulos 1, 2 e 4, e o tamanho de todos os enigmas ---------- */
/* de que capítulo é cada uma, e como se chama quando o conteúdo é outro */
const PRIMEIROS = new Map([[perguntaAvo, [1, '']], [perguntaBia, [1, '']], [perguntaPadeiro, [1, 'World knowledge']], [perguntaAte20, [2, 'Maths test']], [perguntaMira, [2, '']], [perguntaCalendario, [2, 'World knowledge test']], [perguntaTorneio1, [4, '']], [perguntaTorneio2, [4, '']], [perguntaTorneio3, [4, '']]]);
/* a idade de cada enigma no grau 0; cada grau são mais 12 meses */
export const TIPO9 = { quebra: 4.2, pares: 4.6, sumiu: 5, intruso: 5.2, labirinto: 5, sombra: 5, pecas: 5.6, padrao: 6.2, canos: 6.6, caminho: 6.6, ordena: 6.6, programa: 6.8, blocos: 7, relogio: 7, sequencia: 7.2, piramide: 7.2, letras: 6.6, equipa: 7.2, sudoku: 7.4, hanoi: 7.6, troco: 7.6, adivinha: 7.6, kiela: 7.6, balanca: 7.8, deslizar: 7.8, detetive: 7.8, suspeitos: 7.8, luzes: 8, cofre: 8, alvo: 8.2, cifra: 8.2, mentira: 8.2, bandeiras: 8.2, provincias: 8.4, fracoes: 8.6, mapa: 8.6, divide: 7.8, natureza: 7.2, ingles: 5.8, quiz: 6, tijolos: 4.9, eus: 5.4, vento: 5.4 };
const PASSO9 = { quiz: 1.4, ingles: 1.3, natureza: 1.2, tijolos: 1.4, eus: 1.5, vento: 1.6 }, TETO9 = { eus: 3, vento: 3, natureza: 2, divide: 2, cifra: 2, suspeitos: 2, mentira: 2, equipa: 2, ordena: 2, quebra: 4 };
export const idadeEnigma = (tipo, g) => (TIPO9[tipo] === undefined ? undefined : TIPO9[tipo] + Math.max(0, g) * (PASSO9[tipo] || 1));
const teto9 = tipo => (GRAU_JOGO[tipo] !== undefined ? GRAU_JOGO[tipo] : TETO9[tipo] !== undefined ? TETO9[tipo] : 4);
export const grauPara = (tipo, h) => { const a = alvo(h), t = TIPO9[tipo]; return entre9(Math.round((a - t - 0.15) / (PASSO9[tipo] || 1)), tipo === 'pares' && a < 5.6 ? -1 : 0, teto9(tipo)); };
{ const a0 = abreEnigma; abreEnigma = (tipo, grau, depois, op) => {
  if (!mede()) { a0(tipo, grau, depois, op); return; } op = { ...(op || {}) };
  if (tipo === 'aula') {
    const p = PRIMEIROS.get(op.pergunta), h = op.h; if (p && h) { const n = p[0], t = temaPara(h, n); if (t !== n && p[1] && !op.rival) op.titulo = p[1]; op.pergunta = t !== n && h === 'matematica' && alvo(h) > 7.6 ? () => contaL(alvo(h) + acaso(0.6)) : (g, k, usadas) => lanca(h, t, k, usadas); }
    if (!op.rival && op.rondas) op.rondas = Math.min(op.rondas, seguidas());
  } else if (TIPO9[tipo] !== undefined && !op.grauFixo) { grau = grauPara(tipo, op.h || habJogo(tipo)); if (tipo === 'quebra') grau = J.enigmas < 2 ? 0 : Math.min(grau, 2); if (tipo === 'pares') grau = J.enigmas < 8 || idade9() < 7 ? -1 : Math.min(grau, idade9() < 10 ? 0 : 1); /* mais peças e mais cartas é mais tempo, não é mais pensar */ }
  a0(tipo, grau, depois, op); if (enigma && enigma.tipo !== 'aula') marca9(op.h || habJogo(tipo), idadeEnigma(tipo, grau));
}; }
/* no fim de um enigma: ganhar limpo sobe a escada, precisar de ajuda sobe menos, desistir desce */
{ const f0 = fimE; fimE = ganhou => { const q = enigma; if (q && mede() && q.tipo !== 'aula' && !['cifra', 'suspeitos', 'mentira'].includes(q.tipo)) { const h = q.op.h || habJogo(q.tipo), b = idadeEnigma(q.tipo, q.grau); if (ganhou) { regista(h, true, b, Math.min(3, q.rondas) * (q.guia ? 0.2 : q.dicas < 3 ? 0.6 : 1)); for (let k = 0; k < Math.min(3, q.erros || 0); k++) regista(h, false, b, 0.7); } else regista(h, false, b, 0.8); } f0(ganhou); }; }

/* ---------- 9. As perguntas das lutas: cristais curtos ---------- */
const C0 = cristalDe, W0 = perguntaPalavra, N0 = perguntaNatEn, G0 = perguntaMundo, tres9 = q => (q.opcoes.length > 3 ? { ...q, opcoes: baralha([q.certa, ...baralha(q.opcoes.filter(o => o !== q.certa)).slice(0, 2)]) } : q);
const MINI_I = ['blue=azul', 'green=verde', 'red=vermelho', 'yellow=amarelo', 'cat=gato', 'dog=cão', 'one=um', 'two=dois', 'three=três', 'sun=sol', 'moon=lua', 'hello=olá'].map(q => q.split('='));
const MINI_C = [['Who gives milk?', 'Cow', ['Snake', 'Fish']], ['Who lays eggs?', 'Hen', ['Dog', 'Cat']], ['Who makes honey?', 'Bee', ['Cat', 'Cow']], ['Who has a trunk?', 'Elephant', ['Lion', 'Cat']], ['Who lives in water?', 'Fish', ['Cat', 'Lion']], ['Who can fly?', 'Bird', ['Dog', 'Pig']], ['What colour is grass?', 'Green', ['Blue', 'Black']], ['What colour is the sun?', 'Yellow', ['Blue', 'Green']], ['How many legs does a dog have?', '4', ['2', '6']], ['How many fingers are there on one hand, with the thumb?', '5', ['3', '10']], ['How many eyes do you have?', '2', ['1', '4']], ['How many wheels does a car have?', '4', ['2', '3']]];
const miniI = usadas => { const q = novas9(MINI_I, usadas, x => x[1]), er = baralha(MINI_I.filter(x => x !== q)).slice(0, 2).map(x => x[1]); usadas.push(q[1]); return { txt: `“${q[0]}” in Portuguese`, certa: q[1], opcoes: baralha([q[1], ...er]), cru: true }; }, miniC = usadas => { const q = novas9(MINI_C, usadas, x => x[0]); usadas.push(q[0]); return { txt: q[0], certa: q[1], opcoes: baralha([q[1], ...q[2]]), cru: true }; };
const CURTAS = { ingles: [[5.4, u => miniI(u)], [6.8, u => N0(u, 0)], [6.6, u => W0(u, 0)], [7.5, u => W0(u, 1)], [7.6, u => N0(u, 1)], [8.3, u => W0(u, 2)], [8.8, u => N0(u, 2)], [9.1, u => W0(u, 3)], [10.5, u => W0(u, 4)]], cultura: [[5.2, u => miniC(u)], [6.9, u => G0(u, 0)], [7.8, u => G0(u, 1)], [8.8, u => G0(u, 2)], [9.7, u => G0(u, 3)], [10.8, u => G0(u, 4)]] };
for (const h of ['ingles', 'cultura']) for (const n in IDADES[h]) IDADES[h][n].forEach((b, g) => { if (+n < 20 && !(h === 'cultura' && +n === 13)) CURTAS[h].push([b, u => C0(+n, h, g, u), +n]); });
/* n = capítulo de onde se prefere tirar o tema (0 = qualquer um) */
export function curtaDe(h, n, usadas) {
  usadas = usadas || []; const a = alvo(h) + acaso(0.6), l = CURTAS[h], meu = n ? l.filter(q => q[2] === n) : []; let q = null; for (let v = 0; v < 6 && !q; v++) { const e = meu.length && !v && Math.min(...meu.map(x => Math.abs(x[0] - a))) <= 0.6 ? perto9(meu, a, 0.6) : perto9(l, a, 0.5); try { q = e[1](usadas); } catch (x) { q = null; } if (q && (!q.txt || !q.opcoes || q.opcoes.length < 2 || String(q.txt).length > 54)) q = null; if (q) marca9(h, e[0]); }
  return q && a < 6.4 ? tres9(q) : q;
}
cristalDe = (n, h, grau, usadas) => { if (!mede()) return C0(n, h, grau, usadas); if (h !== 'matematica') return curtaDe(h, n, usadas) || C0(n, h, grau, usadas); const a = alvo(h) + acaso(0.6), l = IDADES.matematica[n]; if (l && Math.random() < 0.6) { const d = l.map(b => (b ? Math.abs(b - a) : 9)), m = Math.min(...d); if (m <= 0.55) { const g = d.indexOf(m), q = C0(n, h, g, usadas); if (q) { marca9(h, l[g]); return q; } } } return contaDe(a); };
perguntaPalavra = (usadas, g) => (mede() ? curtaDe('ingles', 0, usadas) || W0(usadas, g) : W0(usadas, g)); perguntaNatEn = (usadas, g) => (mede() ? curtaDe('ingles', 0, usadas) || N0(usadas, g) : N0(usadas, g)); perguntaMundo = (usadas, g) => (mede() ? curtaDe('cultura', 0, usadas) || G0(usadas, g) : G0(usadas, g));

/* ---------- 10. As pedras de pisar, os pilares e os múltiplos das fendas ---------- */
{ const o0 = novaOrdem, s0 = novaSoma, m0 = MONTA.memoria, u0 = MONTA.multiplos;
  novaOrdem = d => { if (d.luz9 || !mede()) { o0(d); return; } const a = alvo('matematica'), n = a < 6 ? 3 : a < 7.6 ? 4 : 5, max = a < 5.6 ? 10 : a < 6.6 ? 20 : a < 7.6 ? 60 : a < 8.8 ? 100 : 900, vezes = a > 9 && Math.random() < 0.6, vs = new Map(); while (vs.size < n) { const p = sorte(2, 9), q = sorte(2, 9), v = vezes ? p * q : sorte(1, max); if (!vs.has(v)) vs.set(v, vezes ? `${p}×${q}` : String(v)); } const l = [...vs]; marca9('matematica', vezes ? 9.4 : a < 5.6 ? 4.8 : a < 6.6 ? 5.8 : a < 7.6 ? 6.9 : 7.8); d.certas = l.map(q => q[0]).sort((x, y) => x - y); d.pos = 0; d.pisa = null; M.objs = l.map(([v, txt], k) => ({ tipo: 'placa', valor: v, txt, ...emVolta(d.b, k, n, 108), r: 23 })); };
  novaSoma = d => { if (d.luz9 || !mede()) { s0(d); return; } const a = alvo('matematica'), max = a < 5.6 ? 4 : a < 6.6 ? 7 : a < 7.6 ? 12 : a < 9 ? 25 : 50, n = a < 6.6 ? 4 : a < 8.4 ? 5 : 6, k = a > 8.4 && Math.random() < 0.5 ? 3 : 2, vs = new Set(); while (vs.size < n) vs.add(sorte(1, max)); const l = [...vs]; marca9('matematica', a < 5.6 ? 5.2 : a < 6.6 ? 6 : a < 7.6 ? 7 : a < 9 ? 8.3 : 9.4); d.alvo = baralha(l).slice(0, k).reduce((x, y) => x + y, 0); d.soma = 0; d.pisa = null; M.objs = l.map((v, j) => ({ tipo: 'placa', valor: v, txt: String(v), ...emVolta(d.b, j, n, 112), r: 23 })); };
  MONTA.memoria = d => { m0(d); if (!mede()) return; const a = alvo('logica'); d.rondas = a < 7 ? 2 : 3; d.n = a < 5.8 ? 2 : a < 8.4 ? 3 : 4; d.seq = Array.from({ length: d.n + 2 }, () => sorte(0, 3)); marca9('logica', 4.4 + d.n); };
  MONTA.multiplos = d => { if (!mede() || alvo('matematica') > 7.9) { if (mede()) marca9('matematica', 8.6); u0(d); return; } d.tipo = 'contas'; MONTA.contas(d); }; }

/* ---------- 11. Desenhos novos por cima da pergunta ---------- */
/* os cestos: tantos cestos, cada um com o mesmo número */
{ const t0 = topoQ; topoQ = P => { const q = P && P.topo; if (!q || !q.cestos) return t0(P); const [k, a, b] = q.cestos, cx = elem('div', 'topoAula cestosQ'); cx.append(elem('div', 'cestosL', Array.from({ length: a }, () => `<span><b>${b}</b></span>`).join('')), elem('b', 'cestosT', `${a} × ${b}`)); cx.querySelectorAll('.cestosL span').forEach(s => s.prepend(foto(k, '', 90))); return cx; }; }

/* ---------- 12. Textos que falavam de uma idade só ---------- */
TXT_SALA.matematica = 'Sums that are just your size. The first ones are easy!'; TXT_SALA.cultura = 'Questions about the world around you.';
/* o botão que está no cartão dos crescidos (luz3.js) */
export const textoIdade = () => (J && J.idade3 ? (J.idade3 > 12 ? 'Questions: 13 or more' : `Questions: age ${J.idade3}`) : 'Questions: what age?');
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...['How old are you?', 'That way the questions are the right size for you.', 'Not now', '13 or more', 'Maths', 'Portuguese', 'World knowledge', 'Maths test', 'World knowledge test', 'How many go in each basket, if they are all the same?', 'Questions: what age?', 'Questions: 13 or more', ...[5, 6, 7, 8, 9, 10, 11, 12].flatMap(n => [`Questions: age ${n}`, String(n)]), TXT_SALA.matematica, TXT_SALA.cultura, 'How much is it?', 'Which number is missing?', 'How many are there? Count in Portuguese!', 'Tap the right picture.', ...COLHE.map(q => `${CESTO[q]} are there in all?`), ...PRIMEIRAS.map(c => `${FOTOS[c][0]} means ${NOME_PT[c]}.`), ...[1, 2, 3, 4, 5, 6].map(v => `There are ${v}: ${NUMEROS_EN[v]}.`), ...FIGURAS.flatMap(q => [q[0], q[3]]), ...MINI_C.flatMap(q => [q[0], q[1], ...q[2]])].map(t => [t, '']), ...MINI_I.flatMap(q => [[`“${q[0]}”. in Portuguese`, ''], [q[1], '']]));
window.MEDIDA3 = { MEDIDA, mede, alvo, regista, idade9, pedeIdade, poeIdade, seguidas, degrau, contaDe, curtaDe, temaPara, grauPara, idadeEnigma, FONTES, CONTAS, textoIdade };
