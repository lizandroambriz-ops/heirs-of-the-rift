// Junta todas as frases que o jogo pode ter de dizer e escreve-as em gravar/frases.json, para grava.py as gravar.
//   node gravar/colhe.js [vezes] [--limpa]      (precisa do acorn: npm install acorn, ou NODE_PATH com ele)
// De onde vêm: 1) os textos escritos no código, com quem os diz; 2) as perguntas, inventadas milhares de vezes;
// 3) números e contas; 4) gravar/ouvidas.json, o que os robôs pediram e não havia (ver teste/voz20.js).
const fs = require('fs'), path = require('path'), acorn = require('acorn'), R = path.join(__dirname, '..', 'src'), H = '\uE000', MAX = 48, vezes = +process.argv[2] || 60;
const le = f => fs.readFileSync(path.join(R, f), 'utf8'), ord = [...le('pagina.html').matchAll(/\/\*@([\w.-]+)\*\//g)].map(m => m[1]);
/* As mesmas contas que o jogo faz ao pedir uma frase */
const src6b = le('6b-voz.js'), V = new Function(src6b.slice(0, src6b.indexOf('const Voz = (')) + '; return { unidadesV, semNomeV, linguasV, chaveV, porExtenso, eFemV, QUEM_V, EN_V, DUAS_V };')();
const QUEM = new Set([...Object.keys(V.QUEM_V), 'c0', 'c1', 'c2', 'c3', 'c4']);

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
  for (f of ord) vai(acorn.parse(le(f), { ecmaVersion: 'latest', sourceType: 'script' }), '', ''); return out;
}

/* ---------- A lista ---------- */
const N = 'Xzq', VL = 'Wqz', ad = (t, m) => t.replace(/\{N\}/g, N).replace(/\{V\}/g, VL).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, m ? '$2' : '$1');
const U = new Map(), NUM = /(^| )(zero|uma?|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|catorze|quinze|dezasseis|dezassete|dezoito|dezanove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|(?:duz|trez|quatroc|quinh|seisc|setec|oitoc|novec)ent[oa]s|mil)(?= |$)/u;
/* corte: 0 = a frase acaba aqui; 1 = continua (vai com uma vírgula, para a voz não descer) */
const limpo = t => t.replace(/[\/{}|]/g, ' ').replace(/\s+/g, ' ').trim();
function poe(voz, u, g, corte) { const k = corte ? u.k.replace(/ \?$/, '') + ' ,' : u.k, id = `${u.en ? 'e' : 'p'}|${voz}|${k}`; if (!U.has(id)) U.set(id, { v: voz, e: u.en, k, t: corte ? limpo(u.t).replace(/[\s,.;:!?…]+$/, '') + ',' : limpo(u.t), g, n: 0 }); const a = U.get(id); a.n++; if (!corte && !/[.!?…]$/.test(a.t) && /[.!?…]$/.test(u.t) && !/[,:;]$/.test(limpo(u.t))) a.t = limpo(u.t); else if (!corte && /[,:;]$/.test(a.t) && !/[,:;]$/.test(limpo(u.t))) a.t = limpo(u.t); }
const vozes9 = q => (/^c\d$/.test(q) ? ['b', 'd'] : [V.QUEM_V[q] || 'n']);
function pega(t, q, g, dica) {
  for (const m of [0, 1]) { const ps = V.semNomeV(ad(t, m), N, VL, !!m).split(H); ps.forEach((p, i) => { if (!/[\p{L}\p{N}]/u.test(p)) return; const us = V.unidadesV(p, dica); us.forEach((u, j) => { const furo = (i < ps.length - 1 && j === us.length - 1), antes = i > 0 && j === 0; for (const v of furo || antes ? ['n'] : vozes9(q)) poe(v, u, g, furo ? 1 : 0); }); }); }
}
const codigo = t => /[{}=;_#\\]|=>|\bpx\b|\dpx|serif|prefers-|^[a-z]+\d+\.?$|^\w+\.\w+$|rgba|function|\.js|^[MmLlHhVvCcZz]-?\d|^\s*[-\d.\s]+$|^\w+[A-Z]\w*$|^\.[\w-]|^[a-z]+-[a-z]+$/.test(t.replace(/\{[^{}]*\}/g, ''));
const blocos = t => t.replace(/<(canvas|svg|path|i|input|circle|text|rect|g)\b[^>]*>|<\/(canvas|svg|path|i|text|g)>/g, ' ').split(/<\/?(?:p|div|li|ul|h2|h3|button|td|th|tr|table|small|em|span|label|section|ol|b class|br)\b[^>]*>/).map(x => x.replace(/<\/?b\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/<.*$|^[^<]*>/g, ' ').replace(/&nbsp;/g, ' ').trim());
const SEM = /^(0|3c|3d|3e|3h|3i|3j|3k|3l|3m|4|6)/;                          // só desenhos, sons e listas: nada que se leia
for (const x of textos()) {
  const g = x.f.replace('.js', ''); if (x.q) { if (!codigo(x.t)) pega(x.t, x.q, g); if (x.q === 'azrakh' || !/\uE000/.test(x.t)) continue; }
  if (SEM.test(x.f)) continue; for (const y of /</.test(x.t) ? blocos(x.t) : [x.t]) { if (codigo(y) || !/\p{L}{2,}/u.test(y)) continue; if (!/[ .!?]/.test(y) && !/^\p{Lu}/u.test(y)) continue; if (/^[a-z][\w-]*( [a-z][\w-]*)*$/.test(y) && !/[à-ú]/.test(y) && y.length < 26) continue; pega(y, '', g); }
}
/* E os que estão na própria página */
{ const pg = le('pagina.html').replace(/<(style|script)\b[\s\S]*?<\/\1>/g, ' '); for (const y of blocos(pg.slice(pg.indexOf('<body')))) if (/\p{L}{2,}/u.test(y) && !codigo(y)) pega(y, '', 'pagina'); }
const nTextos = U.size;

/* ---------- 2. As perguntas ---------- */
const T = new Function(ord.filter(f => /^1/.test(f)).map(le).join('\n') + '; J = novoLuis(); J.nome = "Xzq"; return { LICAO, cristalDe, PAL, conta, perguntaPalavra, perguntaMundo, perguntaPadrao, perguntaMultiplos, perguntaNatEn, BENS, geraDivide, geraSuspeitos, geraMentira, HIST18, P: { perguntaAvo, perguntaBia, perguntaPadeiro, perguntaAte20, perguntaMira, perguntaCalendario, perguntaNatureza, perguntaTorneio1, perguntaTorneio2, perguntaTorneio3 } };')();
const inglesas = ts => { const w = ts.filter(t => /\p{L}/u.test(t)); if (!w.length) return undefined; const e = w.filter(t => V.linguasV(t).every(x => x[1])).length; return e && e * 2 >= w.length ? 1 : undefined; };
const pergunta = (q, g) => { pega(q.diz, '', g); const o = q.ops.filter(x => typeof x !== 'object').map(String), d = inglesas(o); o.forEach(x => pega(x, '', g, d)); if (q.porque) pega(q.porque, '', g); const t = q.topo; if (typeof t === 'string') pega(t, '', g); else if (t) for (const k of ['fala', 'mira', 'texto', 'conta']) if (t[k]) pega(t[k], '', g, k === 'conta' ? 0 : 1); };
for (const f in T.P) for (let gr = 0; gr < 4; gr++) for (let v = 0; v < vezes; v++) { const us = []; for (let k = 0; k < 6; k++) try { pergunta(T.P[f](gr, k, us), 'q1'); } catch (e) { /* esta não tem este grau */ } }
for (let c = 5; c <= 20; c++) for (const h of ['ingles', 'cultura', 'matematica']) for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes; v++) { const us = []; for (let k = 0; k < 12; k++) try { pergunta(T.LICAO[h](c, gr, k, us), 'l' + (h === 'matematica' ? 'm' : h[0]) + String(c).padStart(2, '0')); } catch (e) { break; } }
for (let c = 1; c <= 20; c++) for (const h of ['ingles', 'cultura', 'matematica']) for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes; v++) try { const q = T.cristalDe(c, h, gr, []); if (!q) break; const g = 'l' + (h === 'matematica' ? 'm' : h[0]) + String(c).padStart(2, '0'); pega(q.txt.replace(/ (em português|em inglês)$/, '. $1'), '', g); const o = q.opcoes.map(String), d = inglesas(o); o.forEach(x => pega(x, '', g, d)); } catch (e) { break; }
/* As perguntas das lutas e dos cofres: a pergunta em cima, as respostas nos cristais */
const cristais = (q, g) => { if (!q) return; const t = q.cru || q.bolhas || q.txt.includes('=') ? q.txt : q.txt + ' = ?', o = (q.opcoes || []).map(String), d = inglesas(o); pega(t.replace(/ (em português|em inglês)$/, '. $1'), '', g); o.forEach(x => pega(x, '', g, d)); };
for (let gr = 0; gr < 9; gr++) for (let v = 0; v < vezes * 4; v++) for (const f of [() => T.conta(gr), () => T.perguntaPalavra([], gr), () => T.perguntaMundo([], gr), () => T.perguntaPadrao(gr), () => T.perguntaMultiplos(gr), () => T.perguntaNatEn([], gr)]) try { cristais(f(), 'q3'); } catch (e) { /* este grau não existe */ }
for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes * 3; v++) { const S9 = T.geraSuspeitos(gr); S9.pistas.forEach(p => { pega(p.txt, '', 'q2'); if (p.pt) pega(p.pt, '', 'q2'); }); const M9 = T.geraMentira(gr); M9.ditos.forEach(x => pega(x, '', 'q2')); pega(M9.pede, '', 'q2'); try { pega(M9.porque(), '', 'q2'); } catch (e) { /* precisa da página */ } for (let k = 0; k < 3; k++) { const D9 = T.geraDivide(gr, k); pega(D9.diz, '', 'q2'); D9.nota.forEach(x => x && pega(x, '', 'q2')); } }

const s7i = le('7i-licoes.js'), geraEquipa = new Function(ord.filter(f => /^1/.test(f)).map(le).join('\n') + s7i.slice(s7i.indexOf('const COR_T'), s7i.indexOf('/* ---------- Capítulo 5')) + '; return geraEquipa;')();
for (let gr = 0; gr < 3; gr++) for (let v = 0; v < vezes * 4; v++) geraEquipa(gr).pistas.forEach((p, i) => pega(p.txt, ['darian', 'mira', 'luis'][i], 'q2', i === 1 ? 1 : 0));

/* As perguntas inventam-se à sorte. As que já estavam na lista ficam, para não se gravarem outras de cada vez que isto corre (--limpa começa do princípio) */
if (!process.argv.includes('--limpa')) try { for (const [v, e, k, t, g] of JSON.parse(fs.readFileSync(path.join(__dirname, 'frases.json'), 'utf8'))) { const id = `${e ? 'e' : 'p'}|${v}|${k}`, u = /^(l[imc]\d\d|q\d)$/.test(g) && !U.has(id) && V.unidadesV(t, e); if (u && u.length === 1 && u[0].k === k.replace(/ ,$/, '')) U.set(id, { v, e, k, t, g, n: 1 }); } } catch (e) { /* ainda não há lista */ }

/* ---------- 3. Números e contas ---------- */
const nu = (t, corte) => { const u = V.unidadesV(t, 0)[0]; if (u) poe('n', u, 'num', corte); };
for (let n = 0; n <= 100; n++) for (const fem of [false, true]) { const t = V.porExtenso(n, fem); if (fem && t === V.porExtenso(n)) continue; nu(t + '.'); nu(t, 1); }
for (const c of ['cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos']) { nu(c + ' e', 1); if (c !== 'cento') { nu(c + '.'); nu(c, 1); if (/entos$/.test(c)) { nu(c.replace(/os$/, 'as') + '.'); nu(c.replace(/os$/, 'as'), 1); } } } for (let n = 1; n < 21; n++) { const m = n > 1 ? V.porExtenso(n) + ' ' : ''; nu(m + 'mil.'); nu(m + 'mil', 1); nu(m + 'mil e', 1); } for (const n of [30, 40, 50, 60, 70, 80, 90, 100]) { nu(V.porExtenso(n) + ' mil.'); nu(V.porExtenso(n) + ' mil', 1); }
for (const s of ['mais', 'menos', 'vezes', 'a dividir por', 'igual a', 'quanto', 'por cento de', 'de', 'e', 'a', 'em', 'são', 'é', 'dá', 'ou', 'com']) nu(s, 1); nu('por cento.'); nu('por cento', 1); nu('quanto?');
for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++) { const x = `${V.porExtenso(a, true)} vezes ${V.porExtenso(b)}`; nu(x + '.'); if (a <= 10 && b <= 10) nu(x, 1); }
for (let a = 1; a <= 15; a++) for (let b = 1; b <= 10; b++) { nu(`${V.porExtenso(a)} mais ${V.porExtenso(b)}.`); if (a > b && a) nu(`${V.porExtenso(a + 5)} menos ${V.porExtenso(b)}.`); } for (let b = 2; b <= 10; b++) for (let q = 2; q <= 10; q++) nu(`${V.porExtenso(b * q)} a dividir por ${V.porExtenso(b)}.`);
for (let n = 0; n <= 100; n++) nu(`igual a ${V.porExtenso(n)}.`);
for (let b = 2; b <= 10; b++) for (let a = 1; a < b; a++) nu(`${a}/${b}.`);
for (const x of ['mais meia hora dá', 'mais uma hora dá', 'mais um quarto de hora dá', 'mais três quartos de hora dá', 'mais uma hora e meia dá', 'agora são']) nu(x, 1);

/* O que se conta e o que se junta: «dois ovos, três tomates e um pão». O singular e o plural, no meio e no fim da frase */
const coisas = [...Object.values(T.BENS).flatMap(b => [b.nome, b.muitos]), ...'moeda ponto nível segundo minuto pessoa casa arqueiro soldado inimigo estrela pérola memória hora dia semente poção pergunta conta amigo golpe canteiro bandido andar cristal reino estrada torre flecha pedaço enigma missão'.split(' ').flatMap(x => [x, /ão$/.test(x) ? x.replace(/ão$/, 'ões') : /el$/.test(x) ? x.replace(/el$/, 'eis') : /r$/.test(x) ? x + 'es' : /al$/.test(x) ? x.replace(/al$/, 'ais') : x + 's']), 'pedaço de ferro', 'pedaços de ferro', 'dragão', 'dragões', 'minuto e', 'minutos e', 'por minuto', 'ao quadrado', 'ao cubo', 'ao quadrado mais', 'ao quadrado menos', 'muralha', 'arqueiros', 'mais arqueiros', 'mais soldados', 'mais amigos', 'nível atual'].filter(x => x !== 'nívis');
for (const c of coisas) { nu(c + '.'); nu(c, 1); }

/* ---------- 4. O que os robôs pediram e não havia ---------- */
try { for (const [voz, en, t] of JSON.parse(fs.readFileSync(path.join(__dirname, 'ouvidas.json'), 'utf8'))) if (!/zuri|terra do sol|w{4}/i.test(t)) for (const u of V.unidadesV(t, en)) poe(voz, u, 'ouv', /,$/.test(t) ? 1 : 0); } catch (e) { /* ainda não há */ }

/* ---------- Frases com números: se há poucas variantes grava-se inteira; se há muitas, só os bocados entre os números ---------- */
const molde = k => { let s = k, a; do { a = s; s = s.replace(NUM, '$1#'); } while (s !== a); return s.replace(/#( e #| #)*/g, '#'); }, conta = new Map(); for (const u of U.values()) if (u.g !== 'num' && NUM.test(u.k)) { const id = u.e + u.v + molde(u.k); conta.set(id, (conta.get(id) || 0) + 1); }
const fica = [], bocados = [], extra = new Map(); for (const u of U.values()) { if (u.e || u.g === 'num' || !NUM.test(u.k)) { fica.push(u); continue; } if (/^(mais (meia|uma|um quarto|três quartos).* dá|agora são) /.test(u.k)) { extra.set('h' + u.k, null); const r = u.k.replace(/^.*?(dá|são) /, ''); if (!U.has(`p|n|${r}`)) extra.set(`p|n|${r}`, { v: 'n', e: 0, k: r, t: r + '.', g: u.g, n: 1 }); continue; } const m = molde(u.k); if (u.g !== 'ouv' && conta.get(u.e + u.v + m) <= 12) { fica.push(u); continue; } bocados.push([m, u]); }
const poeB = (t, g, corte) => { const u = V.unidadesV(t, 0)[0]; if (!u) return; const k = corte ? u.k + ' ,' : u.k, id = `p|n|${k}`; if (!U.has(id) && !extra.has(id)) extra.set(id, { v: 'n', e: 0, k, t: corte ? u.t.replace(/[\s,.;:!?…]+$/, '') + ',' : u.t, g, n: 1 }); };
for (const [m, u] of bocados) { const ps = m.replace(/ [?,]$/, '').split('#').map(x => x.trim()); ps.forEach((p, i) => { if (!p) return; const fim = i === ps.length - 1; poeB(fim && / \?$/.test(m) ? p + '?' : fim ? p + '.' : p, u.g, !fim || / ,$/.test(m)); }); }
const lista = [...fica, ...[...extra.values()].filter(Boolean)].filter(u => !/^(?:\p{L}|xzq|wqz)( [,?])?$/u.test(u.k) || /^[aeoéài]( ,)?$/.test(u.k)).filter(u => !/xzq|wqz/.test(u.k) && !/[a-zà-ú][A-ZÀ-Ú]/.test(u.t) && !/^(bv|bt|mm)\b/.test(u.k));
/* Palavras inglesas que ainda não estão em EN_V: avisa-se, para a voz não as ler à portuguesa */
const letras = lista.reduce((s, u) => s + u.t.length, 0), porV = {}; for (const u of lista) porV[u.v + (u.e ? 'E' : '')] = (porV[u.v + (u.e ? 'E' : '')] || 0) + u.t.length;
fs.writeFileSync(path.join(__dirname, 'frases.json'), '[\n' + lista.map(u => JSON.stringify([u.v, u.e ? 1 : 0, u.k, u.t, u.g])).join(',\n') + '\n]\n');
console.log(`${lista.length} frases (${nTextos} dos textos, ${bocados.length} contas partidas em ${extra.size} bocados), ${letras} letras, uns ${Math.round(letras / 13.5 / 60)} minutos`); console.log(JSON.stringify(porV));
