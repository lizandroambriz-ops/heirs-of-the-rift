// Junta todas as frases que a versão inglesa pode ter de dizer e escreve-as em voz3/frases_en.json, para grava_en.py as gravar.
//   node voz3/colhe_en.cjs [vezes]
// É o gravar/colhe.js do 2D passado para inglês: 1) os textos do código (site/jogo.en.js); 2) os do 3D (TEXTOS3 e o voo, lidos na página);
// 3) as perguntas, inventadas milhares de vezes; 4) números e contas; 5) ouvidas_en.json, o que os robôs pediram e não havia.
// «e» = 1 é a língua que se ensina, que aqui é o português
const fs = require('fs'), path = require('path'), acorn = require('../robos/teste/navegador.js').acha('acorn'), SITE = path.join(__dirname, '../site'), H = '\uE000', MAX = 48, vezes = +process.argv[2] || 60;
const inteiro9 = fs.readFileSync(SITE + '/jogo.en.js', 'utf8'), partes = new Map(); { const l = inteiro9.split(/^\/\* ===== ([\w.-]+) ===== \*\/$/m); for (let i = 1; i < l.length; i += 2) partes.set(l[i], l[i + 1]); } partes.set('8-jogo.js', partes.get('8-jogo.js').replace(/const ESPADAS9 = [^;]*;/, '')); /* a lista dos nomes das espadas nas duas línguas não se diz */ const le = f => partes.get(f), ord = [...partes.keys()];
const src6b = le('6b-voz.js'), V = new Function(src6b.slice(0, src6b.indexOf('const Voz = (')) + '; return { unidadesV, semNomeV, linguasV, chaveV, enN, QUEM_V };')(); const QUEM = new Set([...Object.keys(V.QUEM_V), 'c0', 'c1', 'c2', 'c3', 'c4']);

/* ---------- 1. Os textos do código, com todas as escolhas (a ? 'x' : 'y'). H = um bocado que só se sabe a jogar ---------- */
const junta = (a, b) => { const l = []; for (const x of a) for (const y of b) { l.push(x + y); if (l.length >= MAX) return l; } return l; }, uni = l => [...new Set(l)].slice(0, MAX);
function val(n) {
  if (!n) return [H];
  switch (n.type) {
    case 'Literal': return typeof n.value === 'string' ? [n.value] : typeof n.value === 'number' ? [String(n.value)] : [H];
    case 'TemplateLiteral': { let l = ['']; n.quasis.forEach((q, i) => { l = junta(l, [q.value.cooked]); if (n.expressions[i]) l = junta(l, val(n.expressions[i])); }); return l; }
    case 'ConditionalExpression': return uni([...val(n.consequent), ...val(n.alternate)]);
    case 'LogicalExpression': return n.operator === '&&' ? uni([...val(n.right), '']) : uni([...val(n.left), ...val(n.right)]);
    case 'BinaryExpression': return n.operator === '+' ? junta(val(n.left), val(n.right)) : [H];
    case 'AssignmentExpression': return val(n.right);
    case 'SequenceExpression': return val(n.expressions[n.expressions.length - 1]);
    case 'CallExpression': { const c = n.callee, nome = c.type === 'Identifier' ? c.name : c.type === 'MemberExpression' && c.property.type === 'Identifier' ? '.' + c.property.name : ''; if (['adapta', 'cola', 'escolhe'].includes(nome) && n.arguments[0]) return val(n.arguments[0]); if (nome === '.trim') return val(c.object); if (nome === 'meuNome') return ['{N}']; return [H]; }
    case 'ArrayExpression': return uni(n.elements.flatMap(e => (e ? val(e) : [])));
    case 'MemberExpression': return n.object.type === 'ArrayExpression' && n.computed ? val(n.object) : [H];
    default: return [H];
  }
}
const ehTexto = n => n && ['Literal', 'TemplateLiteral', 'BinaryExpression', 'ConditionalExpression', 'LogicalExpression'].includes(n.type), nomeDe9 = n => (!n ? '' : n.type === 'Identifier' ? n.name : n.type === 'MemberExpression' && n.object.type === 'Identifier' ? n.object.name : '');
function textos() {
  const out = [], filhos = (n, q, d) => { for (const k in n) if (k !== 'type' && k !== 'start' && k !== 'end') vai(n[k], q, d); }; let f;
  function vai(n, q, dono) {
    if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { n.forEach(x => vai(x, q, dono)); return; } if (!n.type) return;
    if (n.type === 'VariableDeclarator') { const d = nomeDe9(n.id); vai(n.init, d === 'FALAS_AZ' ? 'azrakh' : q, d); return; }
    if (n.type === 'AssignmentExpression') { const d = nomeDe9(n.left), p = n.left.type === 'MemberExpression' && n.left.property.type === 'Identifier' ? n.left.property.name : ''; vai(n.right, /^FALAS/.test(d) && QUEM.has(p) ? p : q, d || dono); return; }
    if (n.type === 'Property' && !n.computed) { const k = n.key.name || n.key.value; vai(n.value, /^FALAS(_A)?$/.test(dono || '') && QUEM.has(k) ? k : q, dono); return; }
    if (n.type === 'ArrayExpression' && n.elements.length === 2 && n.elements[0]) { const a = val(n.elements[0]).filter(x => QUEM.has(x)); if (a.length && ehTexto(n.elements[1])) { for (const t of val(n.elements[1])) for (const v of a) out.push({ f, t, q: v }); dentro(n.elements[1], q, dono); return; } }
    if (['Literal', 'TemplateLiteral'].includes(n.type) || (n.type === 'BinaryExpression' && n.operator === '+')) { const l = val(n); if (l.some(x => x !== H && /[A-Za-zÀ-ú]/.test(x))) { for (const t of l) out.push({ f, t, q: q || '' }); dentro(n, q, dono); return; } }
    filhos(n, q, dono);
  }
  function dentro(n, q, d) { if (n.type === 'TemplateLiteral') n.expressions.forEach(e => vai(e, q, d)); else if (n.type === 'BinaryExpression') [n.left, n.right].forEach(x => { if (x.type === 'TemplateLiteral' || x.type === 'BinaryExpression') dentro(x, q, d); else if (x.type !== 'Literal') vai(x, q, d); }); else if (n.type !== 'Literal') filhos(n, q, d); }
  for (f of ord) if (!/^6b/.test(f)) vai(acorn.parse(le(f), { ecmaVersion: 'latest', sourceType: 'script' }), '', ''); return out;
}

/* ---------- A lista ---------- */
const N = 'Xzq', VL = 'Wqz', ad = (t, m) => t.replace(/\{N\}/g, N).replace(/\{V\}/g, VL).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, m ? '$2' : '$1');
const U = new Map(), NUM = /(^| )(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)(?= |$)/u;
const limpo = t => t.replace(/[\/{}|]/g, ' ').replace(/\s+/g, ' ').trim();
function poe(voz, u, g, corte) { const k = corte ? u.k.replace(/ \?$/, '') + ' ,' : u.k, id = `${u.en ? 'e' : 'p'}|${voz}|${k}`; if (!U.has(id)) U.set(id, { v: voz, e: u.en, k, t: corte ? limpo(u.t).replace(/[\s,.;:!?…]+$/, '') + ',' : limpo(u.t), g, n: 0 }); const a = U.get(id); a.n++; if (!corte && !/[.!?…]$/.test(a.t) && /[.!?…]$/.test(u.t) && !/[,:;]$/.test(limpo(u.t))) a.t = limpo(u.t); else if (!corte && /[,:;]$/.test(a.t) && !/[,:;]$/.test(limpo(u.t))) a.t = limpo(u.t); }
const vozes9 = q => (/^c\d$/.test(q) ? ['b', 'd'] : [V.QUEM_V[q] || 'n']);
function pega(t, q, g, dica) {
  for (const m of /\{[^{}|]*\|/.test(t) ? [0, 1] : [0]) { const ps = V.semNomeV(ad(t, m), N, VL, !!m).split(H); ps.forEach((p, i) => { if (!/[\p{L}\p{N}]/u.test(p)) return; const us = V.unidadesV(p, dica); us.forEach((u, j) => { const furo = (i < ps.length - 1 && j === us.length - 1), antes = i > 0 && j === 0; for (const v of furo || antes ? ['n'] : vozes9(q)) poe(v, u, g, furo ? 1 : 0); }); }); }
}
const codigo = t => /[{}=;_#\\]|=>|\bpx\b|\dpx|serif|prefers-|^[a-z]+\d+\.?$|^\w+\.\w+$|rgba|function|\.js|^[MmLlHhVvCcZz]-?\d|^\s*[-\d.\s]+$|^\w+[A-Z]\w*$|^\.[\w-]|^[a-z]+-[a-z]+$/.test(t.replace(/\{[^{}]*\}/g, ''));
const blocos = t => t.replace(/<(canvas|svg|path|i|input|circle|text|rect|g)\b[^>]*>|<\/(canvas|svg|path|i|text|g)>/g, ' ').split(/<\/?(?:p|div|li|ul|h2|h3|button|td|th|tr|table|small|em|span|label|section|ol|b class|br)\b[^>]*>/).map(x => x.replace(/<\/?b\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/<.*$|^[^<]*>/g, ' ').replace(/&nbsp;/g, ' ').trim());
const SEM = /^(0|3c|3d|3e|3h|3i|3j|3k|3l|3m|4|6)/, CLASSES = /^(?:bt|topoE|opsE|opE|palavras?E?|figuras|contaE|setaE|teclaC|moedaE|conta|outro|azul|meio|frase|adivinha|quadro|gruposE|topoAula|filaK|contaK|quebraQ|sumiuQ|corE|fotoE|doisT|um|casasL|passoP|sudoE|sombraE|sel|figurasN?|numeros|visiveis)(?: |$)/;
for (const x of textos()) {
  const g = x.f.replace('.js', ''); if (x.q) { if (!codigo(x.t)) pega(x.t, x.q, g); if (x.q === 'azrakh' || !/\uE000/.test(x.t)) continue; }
  if (SEM.test(x.f)) continue; for (const y of /</.test(x.t) ? blocos(x.t) : [x.t]) { if (codigo(y) || !/\p{L}{2,}/u.test(y)) continue; if (!/[ .!?]/.test(y) && !/^\p{Lu}/u.test(y)) continue; if (/^[a-z][\w-]*( [a-z][\w-]*)*$/.test(y) && (CLASSES.test(y) || y.length < 9)) continue; pega(y, '', g); }
}
/* O que está escrito na própria página */
{ const D = JSON.parse(fs.readFileSync(__dirname + '/../idioma/pagina_en.json', 'utf8')).t; for (const k in D) pega(D[k], '', 'pagina'); }
const nTextos = U.size;

/* ---------- 3. As perguntas ---------- */
const um = ord.filter(f => /^1/.test(f)).map(le).join('\n'); const T = new Function(um + '; J = novoLuis(); J.nome = "Xzq"; return { LICAO, cristalDe, PAL, conta, perguntaPalavra, perguntaMundo, perguntaPadrao, perguntaMultiplos, perguntaNatEn, BENS, geraDivide, geraSuspeitos, geraMentira, HIST18, P: { perguntaAvo, perguntaBia, perguntaPadeiro, perguntaAte20, perguntaMira, perguntaCalendario, perguntaNatureza, perguntaTorneio1, perguntaTorneio2, perguntaTorneio3 } };')();
const inglesas = ts => { const w = ts.filter(t => /\p{L}/u.test(t)); if (!w.length) return undefined; const e = w.filter(t => V.linguasV(t).every(x => x[1])).length; return e && e * 2 >= w.length ? 1 : undefined; };
const pergunta = (q, g) => { pega(q.diz, '', g); const o = q.ops.filter(x => typeof x !== 'object').map(String), d = inglesas(o); o.forEach(x => pega(x, '', g, d)); if (q.porque) pega(q.porque, '', g); const t = q.topo; if (typeof t === 'string') pega(t, '', g); else if (t) for (const k of ['fala', 'mira', 'texto', 'conta']) if (t[k]) pega(t[k], '', g, k === 'conta' ? 0 : 1); };
for (const f in T.P) for (let gr = 0; gr < 4; gr++) for (let v = 0; v < vezes; v++) { const us = []; for (let k = 0; k < 6; k++) try { pergunta(T.P[f](gr, k, us), 'q1'); } catch (e) { /* esta não tem este grau */ } }
for (let c = 5; c <= 20; c++) for (const h of ['ingles', 'cultura', 'matematica']) for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes; v++) { const us = []; for (let k = 0; k < 12; k++) try { pergunta(T.LICAO[h](c, gr, k, us), 'l' + (h === 'matematica' ? 'm' : h[0]) + String(c).padStart(2, '0')); } catch (e) { break; } }
for (let c = 1; c <= 20; c++) for (const h of ['ingles', 'cultura', 'matematica']) for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes; v++) try { const q = T.cristalDe(c, h, gr, []); if (!q) break; const g = 'l' + (h === 'matematica' ? 'm' : h[0]) + String(c).padStart(2, '0'); pega(q.txt.replace(/ (in English|in Portuguese)$/, '. $1'), '', g); const o = q.opcoes.map(String), d = inglesas(o); o.forEach(x => pega(x, '', g, d)); } catch (e) { break; }
const cristais = (q, g) => { if (!q) return; const t = q.cru || q.bolhas || q.txt.includes('=') ? q.txt : q.txt + ' = ?', o = (q.opcoes || []).map(String), d = inglesas(o); pega(t.replace(/ (in English|in Portuguese)$/, '. $1'), '', g); o.forEach(x => pega(x, '', g, d)); if (q.porque) pega(String(q.porque), '', g); };
for (let gr = 0; gr < 9; gr++) for (let v = 0; v < vezes * 4; v++) for (const f of [() => T.conta(gr), () => T.perguntaPalavra([], gr), () => T.perguntaMundo([], gr), () => T.perguntaPadrao(gr), () => T.perguntaMultiplos(gr), () => T.perguntaNatEn([], gr)]) try { cristais(f(), 'q3'); } catch (e) { /* este grau não existe */ }
for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes * 3; v++) { const S9 = T.geraSuspeitos(gr); S9.pistas.forEach(p => { pega(p.txt, '', 'q2'); if (p.pt) pega(p.pt, '', 'q2'); }); const M9 = T.geraMentira(gr); M9.ditos.forEach(x => pega(x, '', 'q2')); pega(M9.pede, '', 'q2'); try { pega(M9.porque(), '', 'q2'); } catch (e) { /* precisa da página */ } for (let k = 0; k < 3; k++) { const D9 = T.geraDivide(gr, k); pega(D9.diz, '', 'q2'); D9.nota.forEach(x => x && pega(x, '', 'q2')); for (let i = 0; i < 4; i++) try { pega(D9.porque(i), '', 'q2'); } catch (e) { /* nada */ } } }
const s7i = le('7i-licoes.js'), geraEquipa = new Function(um + s7i.slice(s7i.indexOf('const COR_T'), s7i.indexOf('/* ---------- Capítulo 5')) + '; return geraEquipa;')(); for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes * 4; v++) geraEquipa(gr).pistas.forEach((p, i) => pega(p.txt, ['darian', 'mira', 'luis'][i], 'q2', i === 1 ? 1 : 0));

/* ---------- 4. Números e contas ---------- */
const nu = (t, corte) => { const u = V.unidadesV(t, 0)[0]; if (u) poe('n', u, 'num', corte); }, e9 = V.enN;
for (let n = 0; n <= 100; n++) { nu(e9(n) + '.'); nu(e9(n), 1); } for (let c = 1; c < 10; c++) { nu(e9(c) + ' hundred and', 1); nu(e9(c) + ' hundred.'); nu(e9(c) + ' hundred', 1); } for (let n = 1; n < 21; n++) { nu(e9(n) + ' thousand.'); nu(e9(n) + ' thousand', 1); nu(e9(n) + ' thousand and', 1); } for (const n of [30, 40, 50, 60, 70, 80, 90, 100]) { nu(e9(n) + ' thousand.'); nu(e9(n) + ' thousand', 1); }
for (const s of ['plus', 'minus', 'times', 'divided by', 'equals', 'what', 'percent of', 'of', 'and', 'to', 'in', 'is', 'are', 'makes', 'or', 'with', 'a', 'from', 'level', 'point']) nu(s, 1); nu('percent.'); nu('percent', 1); nu('what?');
for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++) { const x = `${e9(a)} times ${e9(b)}`; nu(x + '.'); if (a <= 10 && b <= 10) nu(x, 1); } for (let a = 1; a <= 15; a++) for (let b = 1; b <= 10; b++) { nu(`${e9(a)} plus ${e9(b)}.`); if (a > b && a) nu(`${e9(a + 5)} minus ${e9(b)}.`); } for (let b = 2; b <= 10; b++) for (let q = 2; q <= 10; q++) nu(`${e9(b * q)} divided by ${e9(b)}.`); for (let n = 0; n <= 100; n++) nu(`equals ${e9(n)}.`); for (let b = 2; b <= 10; b++) for (let a = 1; a < b; a++) nu(`${a}/${b}.`);
for (const x of ['plus half an hour makes', 'plus one hour makes', 'plus a quarter of an hour makes', 'plus three quarters of an hour makes', 'plus one hour and a half makes', 'now it is']) nu(x, 1); for (let h = 1; h <= 12; h++) for (const x of [`${e9(h)} o'clock`, `half past ${e9(h)}`, `quarter past ${e9(h)}`, `quarter to ${e9(h)}`, ...[5, 10, 20, 25].flatMap(m => [`${e9(m)} past ${e9(h)}`, `${e9(m)} to ${e9(h)}`])]) nu(x + '.');
const plur = x => (/(?:s|ch|sh|x)$/.test(x) ? x + 'es' : /[^aeiou]y$/.test(x) ? x.replace(/y$/, 'ies') : x + 's'), coisas = [...Object.values(T.BENS).flatMap(b => [b.nome, b.muitos]), ...'coin point level second minute house archer soldier enemy star pearl memory hour day seed potion question sum friend hit bed bandit floor crystal kingdom road tower arrow puzzle mission dragon rift crack wave ring gate shape card weapon power sip snack step tile box round win card king'.split(' ').flatMap(x => [x, plur(x)]), 'person', 'people', 'piece of iron', 'pieces of iron', 'minute and', 'minutes and', 'a minute', 'squared', 'cubed', 'squared plus', 'squared minus', 'the wall', 'wall', 'more archers', 'more soldiers', 'current level', 'each', 'more', 'times one and a half', 'left', 'to go'];
for (const c of coisas) { nu(c + '.'); nu(c, 1); }

(async () => {
  /* ---------- 2. Os textos do 3D, lidos na página inglesa ---------- */
  if (!process.argv.includes('--sem3d')) { process.env.LINGUA = 'en'; const { p, fim } = await require('../robos/teste/nav.js')({ w: 390, h: 760, lingua: 'en' }); const l = [];
    for (const f of [false, true]) l.push(...await p.evaluate(f9 => { J = J || novoLuis(); J.heroi = J.heroi || { p: 0, c: 0, f: 'curioso' }; J.heroi.p = HEROIS.findIndex(h => !!h.f === f9); J.nome = 'Xzq'; return (window.TEXTOS3 || []).map(([t, q, e]) => [adapta(t), q, e]); }, f));
    const fe = await p.evaluate(() => FENDAS.map(f => f.nome)), la = await p.evaluate(() => Object.values(LADOS)); await fim(); const cod = fs.readFileSync(SITE + '/tres-en/voo3.js', 'utf8') + fs.readFileSync(SITE + '/tres-en/principal.js', 'utf8'), d = x => x.replace(/\\(.)/g, '$1'); for (const m of cod.matchAll(/(?:dicaVoo|\bdica)\(([^;]*?)\);/g)) for (const s of m[1].matchAll(/'((?:[^'\\]|\\.){6,})'/g)) l.push([d(s[1])]); for (const m of cod.matchAll(/return '((?:Enemies|Bandit|The Shadow)(?:[^'\\]|\\.)*)'/g)) l.push([d(m[1])]);
    for (let k = 1; k <= 40; k++) l.push([`Mission ${k}: protect the village from up there!`]); for (const s of la) l.push([`Monsters at the ${s} gate!`]); for (const f of fe) l.push([`${f}: healed already!`], [`${f}: still locked.`]);
    for (const t of ['Which gives more?', 'Music: loud', 'Music: quiet', 'Music: off', 'Everything: on', 'Everything: off', 'Effects: on', 'Effects: off', 'Sound and music', 'Keep flying', 'Land in the village', 'Leave to the start', 'Where do you want to start?', 'Choose a chapter. Your hero is strong already and can turn into a dragon. You start flying!', 'Who is going to fly?', 'Start flying!', 'No internet?', "I couldn't get this chapter. Check the internet and try again.", 'Try again', 'Back', 'These games are saved. Which one do you want to continue?', "The one you're playing now is saved too."]) l.push([t]);
    for (let k = 2; k <= 200; k++) l.push([`+${k}`]); for (let k = 2; k <= 9; k++) l.push([`−${k}`]); for (const s of ['×2', '÷2', '÷3', 'times one and a half', 'double − 10', '+25%', '+50%', '+75%']) l.push([s]); for (let a = 3; a <= 12; a++) for (let b = 4; b <= 9; b++) l.push([`+${a}×${b}`]); for (let s = 0; s <= 15; s++) l.push([`Stars. ${s}/15`]); for (let s = 0; s <= 40; s++) l.push([`Missions in the sky. ${s}`]);
    for (const [t, q, e] of l) if (t) pega(t, q || '', '3d', e ? 1 : undefined); }
  /* ---------- 5. O que os robôs pediram e não havia ---------- */
  try { for (const [voz, en, t] of JSON.parse(fs.readFileSync(path.join(__dirname, 'ouvidas_en.json'), 'utf8'))) if (!/zuri|w{4}|xzq/i.test(t)) for (const u of V.unidadesV(t, en)) poe(voz, u, 'ouv', /,$/.test(t) ? 1 : 0); } catch (e) { /* ainda não há */ }
  /* ---------- Frases com números: se há poucas variantes grava-se inteira; se há muitas, só os bocados entre os números ---------- */
  const molde = k => { let s = k, a; do { a = s; s = s.replace(NUM, '$1#'); } while (s !== a); return s.replace(/#( and #| #)*/g, '#'); }, conta = new Map(); for (const u of U.values()) if (u.g !== 'num' && NUM.test(u.k)) { const id = u.e + u.v + molde(u.k); conta.set(id, (conta.get(id) || 0) + 1); }
  const fica = [], bocados = [], extra = new Map(); for (const u of U.values()) { if (u.e || u.g === 'num' || !NUM.test(u.k)) { fica.push(u); continue; } const m = molde(u.k); if (u.g !== 'ouv' && conta.get(u.e + u.v + m) <= 12) { fica.push(u); continue; } bocados.push([m, u]); }
  const poeB = (t, g, corte) => { const u = V.unidadesV(t, 0)[0]; if (!u) return; const k = corte ? u.k + ' ,' : u.k, id = `p|n|${k}`; if (!U.has(id) && !extra.has(id)) extra.set(id, { v: 'n', e: 0, k, t: corte ? u.t.replace(/[\s,.;:!?…]+$/, '') + ',' : u.t, g, n: 1 }); };
  for (const [m, u] of bocados) { const ps = m.replace(/ [?,]$/, '').split('#').map(x => x.trim()); ps.forEach((p, i) => { if (!p) return; const fim = i === ps.length - 1; poeB(fim && / \?$/.test(m) ? p + '?' : fim ? p + '.' : p, u.g, !fim || / ,$/.test(m)); }); }
  const lista = [...fica, ...[...extra.values()].filter(Boolean)].filter(u => !/^(?:\p{L}|xzq|wqz)( [,?])?$/u.test(u.k) || /^(?:a|i)( ,)?$/.test(u.k) || u.e).filter(u => !/xzq|wqz/.test(u.k) && !/[a-zà-ú][A-ZÀ-Ú]/.test(u.t.replace(/\b(Mc|o'C)/g, '')) && !/^(bv|bt|mm)\b/.test(u.k)).filter(u => !/^(?:arvore|orla|enf|medio|foto|meio|sel|ruina|frase|tomba|tombatwo|fixa|largas|vira|nova|agora|volta|curta|linha|bands|pizas)( |$)/.test(u.k) && !/[a-z](?:six|ten|one|two|three|forty|fifty)(?:coins)?$/.test(u.k.replace(/ [,?]$/, '').split(' ').filter(w => w.length > 9).join(' ')));
  const letras = lista.reduce((s, u) => s + u.t.length, 0), porV = {}; for (const u of lista) porV[u.v + (u.e ? 'P' : '')] = (porV[u.v + (u.e ? 'P' : '')] || 0) + 1; fs.writeFileSync(path.join(__dirname, 'frases_en.json'), '[\n' + lista.map(u => JSON.stringify([u.v, u.e ? 1 : 0, u.k, u.t, u.g])).join(',\n') + '\n]\n');
  console.log(`${lista.length} frases (${nTextos} dos textos, ${bocados.length} contas partidas em ${extra.size} bocados), ${letras} letras, uns ${Math.round(letras / 14 / 60)} minutos`); console.log(JSON.stringify(porV));
})();
