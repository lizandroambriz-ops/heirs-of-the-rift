/* =====================================================================
   LIÇÕES DA HISTÓRIA: nos capítulos 21 a 30 só se pergunta o que a história
   precisa de saber.
     tijolos  22  quantos tijolos tapam o buraco da muralha
     eus      26  três heróis iguais: só um diz a verdade
     vento    27  que vento leva o dragão ao ninho
     bilhete  23  o bilhete da Inês: lê-se, e vai-se lá a pé
   O grau (0 a 4) vem da idade: TIPO9, em medida3.js.
   ===================================================================== */
import { lerp, TAU } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { brilho } from './cinema3.js';

const el = id => document.getElementById(id), entre9 = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), um9 = l => l[Math.floor(Math.random() * l.length)];
/* um da lista que ainda não saiu nesta lição */
export const novo9 = (q, l) => { const u = q.usadas || (q.usadas = []), r = l.filter(x => !u.includes(x)), x = um9(r.length ? r : l); u.push(x); return x; };
/* três respostas, sem repetidas nem negativas, por ordem de tamanho */
const tres9 = (v, erros) => { const s = new Set([v]); for (const e of erros) if (s.size < 3 && e > 0 && !s.has(e)) s.add(e); for (let k = 1; s.size < 3; k++) s.add(v + k); return [...s].sort((a, b) => a - b); };
/* os botões: escolhe(i) mostra o que acontece e devolve a frase */
export function botoes9(mesa, api, l, certa, escolhe, cls) {
  const cx = elem('div', 'opsE ' + (cls || '')), bs = l.map((o, i) => { const b = bot('opE', typeof o === 'string' ? o : '', () => { if (!api.vale() || mesa.classList.contains('feito') || b.disabled || bs.some(x => x.classList.contains('nao'))) return; const t = escolhe(i, bs); bs[certa].classList.add('sim'); if (i === certa) api.certo(t); else { b.classList.add('nao'); api.outra(t); } }); if (typeof o !== 'string') b.append(o); cx.append(b); return b; }); mesa.append(cx); return bs;
}
export const tira9 = (bs, certa) => { const b = bs.find((x, i) => i !== certa && !x.disabled); if (b) b.disabled = true; };

/* ---------- 22. Os tijolos ----------
   Cada linha: [largura, altura] e mais o que o grau pede. São poucos, e todos têm voz gravada */
export const TIJOLOS = [
  [[2, 1], [3, 1], [2, 2], [4, 1], [3, 2], [5, 1]],
  [[5, 2], [4, 3], [5, 3], [3, 3], [4, 2], [6, 2]],
  [[6, 4], [7, 3], [8, 4], [6, 5], [7, 5], [9, 3], [8, 6], [9, 4]],
  [[12, 5, 20], [11, 4, 14], [9, 8, 32], [12, 6, 30], [15, 4, 25], [8, 9, 12], [14, 5, 35]],
  [[12, 3, 25], [8, 2.5, 20], [10, 3, 24], [6, 4, 15], [12, 2.5, 30], [14, 2, 25]],
];
const pergT = (gr, [w, h, n]) => [() => 'How many bricks does the hole need?', () => `There are ${h} rows of ${w} bricks. How many are missing?`, () => `The hole is ${w} bricks wide and ${h} bricks high. How many do you ask for?`, () => `Each row takes ${w} bricks, and there are ${h} rows. The Blacksmith has made ${n}. How many are missing?`, () => (h % 1 ? `The hole is ${w} metres wide and ${h | 0} and a half metres high. Each square metre takes ${n} bricks. How many is that in all?` : `The hole is ${w} metres wide and ${h} metres high. Each square metre takes ${n} bricks. How many is that in all?`)][gr]();
const dec9 = v => String(v), contaT = (gr, [w, h, n]) => (gr < 1 ? (w * h < 2 ? 'It is 1.' : `There are ${w * h}.`) : gr < 3 ? `${w} × ${h} = ${w * h}.` : gr < 4 ? `${w} × ${h} − ${n} = ${w * h - n}.` : `That is ${w * h} square metres. ${w * h} × ${n} = ${w * h * n}.`), certaT = (gr, [w, h, n]) => (gr < 3 ? w * h : gr < 4 ? w * h - n : w * h * n);
const errosT = (gr, [w, h, n]) => (gr < 1 ? [w * h - 1, w * h + 1] : gr < 3 ? um9([[w * (h - 1), w * (h + 1)], [w + h, w * (h + 1)], [w * h - 1, w * h + w]]) : gr < 4 ? [w * h, w * (h - 1) - n, w * h - n + 10] : [w * h * (n - 5), w * n, (w + h) * n]);
const DIZT = [c => `Not one too many, not one too few! ${c}`, c => `There is still a gap! ${c}`, c => `Too many bricks! ${c}`];
const COR_T9 = ['#c8704a', '#d98258', '#b9623f'];
/* o muro com o buraco. Cada casa é um tijolo (ou, no grau 4, um metro quadrado) */
function desenhaT(gr, [w, h, n]) {
  const H9 = Math.ceil(h), bw = Math.min(252 / w, gr > 3 ? 42 : gr ? 60 : 84), bh = Math.min(132 / H9, bw * (gr > 3 ? 1 : 0.6), gr ? 40 : 54), W = bw * w, A = bh * h, x0 = (340 - W) / 2, y0 = 188 - A, fora = []; for (let r = 0, y = 188 - 20; y > 6; r++, y -= 20) for (let x = (r % 2 ? -18 : 0); x < 340; x += 36) { if (x + 34 > x0 + 1 && x < x0 + W - 1 && y + 18 > y0 + 1) { for (const [a, b] of [[x, Math.min(x + 34, x0 - 2)], [Math.max(x, x0 + W + 2), x + 34]]) if (b - a > 5) fora.push([a, y, b - a]); } else fora.push([x, y, 34]); }
  const casas = []; for (let r = 0; r < H9; r++) { const a = Math.min(bh, A - r * bh); for (let c = 0; c < w; c++) casas.push([x0 + c * bw, 188 - r * bh - a, a]); } const ja = gr === 3 ? n : 0, traco = gr < 2 || gr > 3;
  return { total: casas.length, ja, html: svg('0 0 340 214', `<rect width="340" height="214" rx="16" fill="#8fd0f0"/><rect y="7" width="340" height="181" fill="#6e6780"/><rect y="186" width="340" height="28" fill="#7ab35a"/>${fora.map(([x, y, l], i) => `<rect x="${x.toFixed(1)}" y="${y}" width="${l.toFixed(1)}" height="18" rx="3" fill="${['#9a93a8', '#aaa3b8', '#8d869c'][(i * 7 + (i >> 2)) % 3]}"/>`).join('')}<rect x="${x0}" y="${y0}" width="${W}" height="${A}" fill="#2a1f38"/>${casas.map(([x, y, a], i) => `<rect class="casaT" x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(a - 2).toFixed(1)}" rx="3" ${traco ? 'stroke="#a795c4" stroke-dasharray="4 3" stroke-width="1.6"' : ''} fill="none"/><rect class="tij9 ${i < ja ? 'posto' : ''}" x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(a - 2).toFixed(1)}" rx="3" fill="${COR_T9[i % 3]}" stroke="#1c1320" stroke-width="1.4"/>`).join('')}<g class="sobra9"></g>${gr > 1 ? `<text x="170" y="${y0 - 8 < 16 ? 18 : y0 - 8}" class="medT">${w}${gr > 3 ? ' m' : ''}</text><text x="${x0 - 8}" y="${y0 + A / 2 + 7}" class="medT" text-anchor="end">${dec9(h)}${gr > 3 ? ' m' : ''}</text>` : gr ? Array.from({ length: h }, (_, r) => `<text x="${x0 - 8}" y="${188 - r * bh - bh / 2 + 7}" class="medT" text-anchor="end">${w}</text>`).join('') : ''}`, 'muroT') };
}
HAB_JOGO.tijolos = HAB_JOGO.vento = 'matematica';
ENIGMAS.tijolos = { nome: 'The bricks of the wall', texto: '', rondas: (g, op) => 4 - ((op && op.ja) || 0), faz(mesa, gr, api, q) {
  const P = novo9(q, TIJOLOS[gr]), v = certaT(gr, P), ops = tres9(v, errosT(gr, P)), certa = ops.indexOf(v), R = desenhaT(gr, P), cx = elem('div', 'topoE', R.html); el('eTexto').textContent = cola(pergT(gr, P)); mesa.append(cx); const tj = [...cx.querySelectorAll('.tij9')];
  const poe = k => tj.forEach((t, i) => { if (i < k && !t.classList.contains('posto')) { t.style.transitionDelay = Math.min(0.9, (i - R.ja) * 0.9 / Math.max(1, k - R.ja)) + 's'; t.classList.add('posto'); } });
  const bs = botoes9(mesa, api, ops.map(String), certa, i => {
    const x = ops[i], k = gr > 3 ? Math.round(x / v * R.total) : R.ja + x; Som.toca('obra'); poe(Math.min(R.total, k < R.total || x >= v ? k : R.total - 1)); if (x > v) cx.querySelector('.sobra9').innerHTML = Array.from({ length: Math.min(9, Math.max(1, k - R.total)) }, (_, j) => `<rect x="${280 + (j % 3) * 19 - (j / 3 | 0) * 2}" y="${192 - (j / 3 | 0) * 11}" width="18" height="10" rx="2" fill="${COR_T9[j % 3]}" stroke="#1c1320" stroke-width="1.4"/>`).join('');
    return DIZT[x === v ? 0 : x < v ? 1 : 2](contaT(gr, P));
  }, 'numeros tres9');
  return { ajuda: () => bs[certa], dica() { /* conta-se fila a fila */ const [w] = P; cx.querySelectorAll('.casaT').forEach((c, i) => setTimeout(() => { c.setAttribute('fill', (i / w | 0) % 2 ? '#8a6fc0' : '#6a4fa0'); }, (i / w | 0) * 380)); if (q.dicas < 2) tira9(bs, certa); } };
} };

/* ---------- 26. Quem és tu? Três iguais, e só um diz a verdade ---------- */
/* [a verdade, mentira, mentira] */
export const DITOS = [
  [['Azrakh is a dragon.', 'Azrakh is a cat.', 'Azrakh is a fish.'], ['The baker makes bread.', 'The baker makes rain.', 'The baker makes swords.'], ['The Sun shines by day.', 'The Sun is made of ice.', 'The Sun shines at midnight.'], ['Bia is my friend.', 'Bia is a dragon.', 'Bia is a tree.']],
  [['The Blacksmith makes swords.', 'The Blacksmith makes bread.', 'The Blacksmith makes shoes.'], ['My sword was my father\'s.', 'My sword was the baker\'s.', 'My sword was the Baron\'s.'], ['The Baron peels potatoes now.', 'The Baron is a king now.', 'The Baron is a cat now.'], ['A week has 7 days.', 'A week has 5 days.', 'A week has 10 days.']],
  [['The Count is the Baron\'s brother.', 'The Count is the Baron\'s father.', 'The Count is the Baron\'s son.'], ['A year has 12 months.', 'A year has 10 months.', 'A year has 24 months.'], ['Water boils at 100 degrees.', 'Water boils at 10 degrees.', 'Water boils at 0 degrees.'], ['The Moon goes round the Earth.', 'The Sun goes round the Earth.', 'The Earth goes round the Moon.']],
];
/* quem está onde: cada frase é [lugar, é?] */
export const LUGAR9 = ['à esquerda', 'in the middle', 'à direita'], frase9 = (k, sim) => [['The real one is on the left.', 'The real one is not on the left.'], ['The real one is in the middle.', 'The real one is not in the middle.'], ['The real one is on the right.', 'The real one is not on the right.']][k][sim ? 0 : 1];
/* todos os casos em que só uma resposta bate certo: o verdadeiro diz a verdade e os outros dois mentem */
export const CASOS9 = (() => { const F = []; for (let k = 0; k < 3; k++) for (const s of [1, 0]) F.push([k, s]); const l = []; for (const a of F) for (const b of F) for (const c of F) { const t = [a, b, c], bom = [0, 1, 2].filter(r => t.every(([k, s], i) => ((k === r) === !!s) === (i === r))); if (bom.length === 1 && new Set(t.map(String)).size === 3 && !(t[bom[0]][0] === bom[0] && t[bom[0]][1])) l.push([t, bom[0]]); } return l; })();
function contaE(gr) { let a, b, v, t; if (gr < 1) { a = entre9(1, 4); b = entre9(1, 3); v = a + b; t = `${a} + ${b}`; } else if (gr < 2) { a = entre9(5, 12); b = entre9(3, 9); v = a + b; t = `${a} + ${b}`; } else if (gr < 3) { a = entre9(3, 9); b = entre9(3, 9); v = a * b; t = `${a} × ${b}`; } else { a = entre9(6, 9); b = entre9(4, 9); const c = entre9(3, 9); v = a * b + c; t = `${a} × ${b} + ${c}`; } const o = tres9(v, baralha(gr < 2 ? [v + 1, v - 1, v + 2] : [v + 1, v - a, v + a, v + 10])).filter(x => x !== v); return [`${t} = ${v}.`, `${t} = ${o[0]}.`, `${t} = ${o[1]}.`]; }
const DIZE = [p => `It's you! The copy did not know that. ${p}`, p => `That one was a copy! ${p}`];
ENIGMAS.eus = { nome: 'Who are you?', texto: '', rondas: 4, faz(mesa, gr, api, q) {
  let l, certa, porque; const log = gr > 2 && api.ronda % 2; if (log) { const [t, r] = novo9(q, CASOS9); l = t.map(([k, s]) => frase9(k, s)); certa = r; porque = 'Only this way does it fit: one tells the truth, and the other two lie.'; } else { const D = api.ronda % 2 ? contaE(gr) : novo9(q, DITOS[Math.min(2, gr)]), o = baralha([0, 1, 2]); l = o.map(i => D[i]); certa = o.indexOf(0); porque = D[0]; }
  el('eTexto').textContent = cola(log ? 'Only the real one tells the truth. The other two lie. Which one is you?' : 'Only one is telling the truth. Which one is you?'); const figs = l.map(t => { const s = elem('span', 'euE'); s.append(quadroE(() => luis(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', patamar: patamar(), rei: J.rei }), 2, 64, 138, 128, 148), elem('b', '', cola(t))); return s; });
  const bs = botoes9(mesa, api, figs, certa, (i, B) => { B.forEach((b, j) => { if (j !== certa) b.classList.add('falso'); }); return log ? porque : DIZE[i === certa ? 0 : 1](porque); }, 'eus9');
  return { ajuda: () => bs[certa], dica: () => tira9(bs, certa) };
} };

/* ---------- 27. O vento ----------
   Três alturas, três bandeiras. f = força, para o lado do ninho se for positiva */
export const TEMPOS = [[60, 2, 24], [90, 3, 22], [80, 4, 26], [120, 4, 25], [150, 5, 24], [140, 4, 27], [180, 6, 21], [100, 4, 30]];
const perg4 = ([d, t, v]) => `The nest is ${d} kilometres away, and its door closes in ${t} hours. Azrakh flies at ${v} kilometres an hour. Which wind gets you there just in time?`;
function ventosDe(gr) {
  if (gr < 1) { const f = baralha([entre9(4, 8), -entre9(4, 8), -entre9(4, 8)]); return { f, certa: f.findIndex(x => x > 0) }; }
  if (gr < 2) { const a = entre9(2, 4), b = entre9(6, 9), f = baralha([a, b, -entre9(7, 9)]); return { f, certa: f.indexOf(b) }; }
  if (gr < 3) for (;;) { const f = baralha([entre9(3, 9), entre9(3, 9), -entre9(2, 6)]), v = f.map(() => entre9(14, 28)), s = f.map((x, i) => x + v[i]), m = Math.max(...s), o = s.slice().sort((a, b) => b - a), mv = v.indexOf(Math.max(...v)); if (o[0] - o[1] > 1 && (mv !== s.indexOf(m) || f.indexOf(Math.max(...f)) !== s.indexOf(m))) return { f, v, certa: s.indexOf(m) }; }
  const [d, t, v] = um9(TEMPOS), w = d / t - v, o = baralha([w, -w, w > 0 ? w * 2 : w - 3].map((x, i) => (i === 2 && x === w ? x + 3 : x))); return { f: o, certa: o.indexOf(w), t: [d, t, v] };
}
/* a bandeira: quanto mais vento, mais esticada. s = de que lado está o ninho */
const bandV = (f, s, k) => { const d = Math.sign(f) * s, l = 20 + Math.min(12, Math.abs(f)) * 4.2, cai = Math.max(0, 9 - Math.abs(f)) * 1.3; return `<g transform="translate(${s > 0 ? 62 : 118} 0)"><path d="M0 8V62" stroke="#1c1320" stroke-width="7" stroke-linecap="round"/><path d="M0 8V62" stroke="#c98a5a" stroke-width="3.4" stroke-linecap="round"/><path class="bandV" d="M0 10 Q${d * l * 0.5} ${4 + cai} ${d * l} ${12 + cai} L${d * l * 0.82} ${22 + cai * 1.2} L${d * l} ${32 + cai * 1.4} Q${d * l * 0.5} ${30 + cai} 0 36Z" fill="${['#ff5a8f', '#ffc022', '#5fd0ff'][k]}" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/></g>${Array.from({ length: 1 + Math.round(Math.min(12, Math.abs(f)) / 4) }, (_, i) => `<path class="sopV" style="--d:${d};animation-duration:${(3.4 - Math.min(12, Math.abs(f)) * 0.2).toFixed(2)}s;animation-delay:${-i * 0.7}s" d="M${20 + i * 46} ${50 + i % 2 * 10}h26" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".85"/>`).join('')}`; };
const ninhoS = svg('0 0 90 80', '<path d="M8 40C8 70 82 70 82 40C64 52 26 52 8 40Z" fill="#6a4a35" stroke="#1c1320" stroke-width="4" stroke-linejoin="round"/><path d="M6 44L26 30M24 52L44 32M46 54L62 32M66 48L84 34M14 58L74 52" stroke="#a97c52" stroke-width="5" stroke-linecap="round"/><path d="M36 34C38 18 52 18 54 34Z" fill="#1c1626" stroke="#1c1320" stroke-width="3"/><circle cx="41" cy="28" r="2.6" fill="#6dff9a"/><circle cx="49" cy="28" r="2.6" fill="#6dff9a"/>');
ENIGMAS.vento = { nome: 'The sums of the wind', texto: '', rondas: 3, faz(mesa, gr, api, q) {
  const V = ventosDe(Math.min(3, gr)), s = Math.random() < 0.5 ? 1 : -1, cx = elem('div', 'ceuV ' + (s > 0 ? '' : 'inv')), dr = quadroE(() => dragaoLuis(1, { el: J.corD, rei: J.rei, humor: 'calmo', ox: 0.4, oy: 0, vira: s }), 1.15, 92, 108, 184, 124, 'dragV'), soma = i => V.v[i] + V.f[i];
  el('eTexto').textContent = cola(gr < 1 ? 'The nest is over there. Which wind takes you there?' : gr < 2 ? 'Two winds blow towards the nest. Which one is stronger?' : gr < 3 ? 'Add a wind that helps you, and take away a wind against you. At which height do you fly fastest?' : perg4(V.t));
  const bs = botoes9(cx, { ...api, certo: t => { mesa.classList.add('feito'); api.certo(t); } }, V.f.map((f, i) => { const b = elem('span', 'faixaV', svg('0 0 180 70', bandV(f, s, i))); if (gr > 0) b.append(elem('b', '', gr < 2 ? String(Math.abs(f)) : gr < 3 ? `${V.v[i]} ${f < 0 ? '−' : '+'} ${Math.abs(f)}` : `${f < 0 ? '−' : '+'} ${Math.abs(f)}`)); return b; }), V.certa, i => {
    const c = V.certa, B = cx.querySelectorAll('.opE')[i], alvo = cx.querySelector('.fimV'), a = dr.getBoundingClientRect(), b = B.getBoundingClientRect(), z = alvo.getBoundingClientRect(), dy = b.top + b.height / 2 - a.top - a.height / 2, vai = V.f[i] > 0; Som.toca(i === c ? 'p_vento' : 'asa'); dr.style.transform = `translate(${i === c ? z.left + z.width / 2 - a.left - a.width / 2 : vai ? (b.left + b.width / 2 - a.left - a.width / 2) : -s * 26}px,${i === c ? z.top - a.top : dy}px)${i === c || vai ? '' : ` rotate(${-s * 24}deg)`}`; dr.classList.add('vai');
    if (gr < 1) return i === c ? 'Good! The wind is helping you.' : 'That wind pushed you back!'; if (gr < 2) return i === c ? 'That\'s it! The stronger the wind, the faster you fly.' : V.f[i] < 0 ? 'That wind pushed you back!' : 'That wind is slow. There is a stronger one!'; if (gr < 3) return `${i === c ? 'That\'s it!' : 'There is a better height!'} ${V.v[c]} ${V.f[c] < 0 ? '−' : '+'} ${Math.abs(V.f[c])} = ${soma(c)}.`; const [d, t, v] = V.t; return `${i === c ? 'You got there just in time!' : 'That way you don\'t get there at the right time!'} ${d} ÷ ${t} = ${d / t}. ${v} ${V.f[c] < 0 ? '−' : '+'} ${Math.abs(V.f[c])} = ${d / t}.`;
  }, 'alturas9'); const ini = elem('div', 'iniV'), fi = elem('div', 'fimV', ninhoS); ini.append(dr); cx.prepend(ini); cx.append(fi); mesa.append(cx);
  return { ajuda: () => bs[V.certa], dica: () => tira9(bs, V.certa) };
} };

/* ---------- 23. O bilhete da Inês: lê-se, e vai-se lá ----------
   Cada passo: [[em inglês, em português], sítio]. Na versão inglesa do jogo, o bilhete vem em português */
const ALHEIA = 1;      // qual das duas se lê no bilhete (0 = inglês)
const SITIOS = { poco: () => [0, -10, 74], torre: () => [LUGARES.torre.x, LUGARES.torre.y + 30, 84], forja: () => [LUGARES.forja.x, LUGARES.forja.y + 20, 76], norte: () => [PORTAS.N.x, PORTAS.N.y + 40, 96], sul: () => [PORTAS.S.x, PORTAS.S.y - 40, 96], entre: () => [0, -104, 62], ferreira: () => gente9('ferreira', 92, 250), avo: () => gente9('avo', -430, 24), guarda: () => gente9('guarda', 66, 478), verm: () => carro9(0), azul: () => carro9(1), verde: () => carro9(2) };
const gente9 = (q, x, y) => { const p = M.gente && M.gente.find(g => g.quem === q && !g.fora); return p ? [p.x, p.y, 76] : [x, y, 86]; }, carro9 = k => { const c = BIL.carros[k]; return c ? [c.x, c.y, 62] : [0, 0, 62]; };
export const BILHETES = /*SD*/[
  [[['Go to the well.', 'Vai até ao poço.'], 'poco'], [['Go to the tower.', 'Vai até à torre.'], 'torre'], [['Look under the red cart.', 'Procura debaixo do carro vermelho.'], 'verm']],
  [[['Go to the place where you find water.', 'Vai ao sítio onde há água.'], 'poco'], [['Go to the house with a hot fire inside.', 'Vai à casa que tem um fogo quente lá dentro.'], 'forja'], [['Look under the blue cart.', 'Procura debaixo do carro azul.'], 'azul']],
  [[['Stand between the well and the tower.', 'Fica entre o poço e a torre.'], 'entre'], [['Find the woman who makes swords.', 'Encontra a mulher que faz espadas.'], 'ferreira'], [['It is not under the red cart. It is under the blue one.', 'Não está debaixo do carro vermelho. Está debaixo do azul.'], 'azul']],
  [[['Go where people drink but never eat.', 'Vai onde as pessoas bebem, mas nunca comem.'], 'poco'], [['Find the man who stays awake while the village sleeps.', 'Encontra o homem que fica acordado enquanto a aldeia dorme.'], 'guarda'], [['Look under the cart that is neither red nor blue.', 'Procura debaixo do carro que não é vermelho nem azul.'], 'verde']],
];
const NOME_S = { poco: 'the well', torre: 'the tower', forja: 'the forge', norte: 'the north gate', sul: 'the south gate', verm: 'the red cart', azul: 'the blue cart', verde: 'the green cart' };
export const BIL = { on: 0, M: null, k: 0, g: 0, t: 0, carros: [], depois: null, mal: 0, nele: '', tn: 0, ult: '', ja: null }; let cx9 = null, engano9 = '';
function caixaB() { if (cx9) return cx9; cx9 = elem('div'); cx9.id = 'bilhete9'; cx9.hidden = true; cx9.setAttribute('role', 'status'); cx9.append(elem('b'), elem('span')); const b = bot('ouve9', svg('0 0 48 48', '<path d="M6 18 H15 L27 8 V40 L15 30 H6Z" fill="#fff" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M33 16 C37 20 37 28 33 32 M38 11 C45 18 45 30 38 37" fill="none" stroke="#1c1320" stroke-width="3.4" stroke-linecap="round"/>'), () => le9(), 'Listen'); cx9.append(b); document.body.append(cx9); return cx9; }
const passoB = () => BILHETES[BIL.g][BIL.k], alvoB = () => { const P = BIL.on && BIL.M === M && passoB(); return P ? SITIOS[P[1]]() : null; }, le9 = () => { const P = passoB(); if (P) Voz.le([{ t: P[0][ALHEIA], q: 'mira', en: 1 }]).catch(() => {}); };
function mostraB(ajuda) { const c = caixaB(), P = passoB(); c.querySelector('b').textContent = P[0][ALHEIA]; const s = c.querySelector('span'); s.textContent = ajuda ? (engano9 ? engano9 + ' ' : '') + P[0][1 - ALHEIA] : ''; engano9 = ''; s.hidden = !ajuda; BIL.ajuda = ajuda ? 1 : 0; }
/* k = em que passo vai (quem sai da aldeia a meio continua onde estava) */
export function comecaBilhete(k, depois) {
  const a9 = window.MEDIDA3 && MEDIDA3.mede() ? MEDIDA3.alvo('ingles') : 7.5, g = a9 < 6.7 ? 0 : a9 < 8.3 ? 1 : a9 < 10 ? 2 : 3; Object.assign(BIL, { on: 1, M, k, g, t: 0, depois, mal: 0, nele: '', tn: 0, ult: '' });
  /* três carros na praça, onde houver lugar */ BIL.carros = []; for (const [x0, y0] of [[-206, -96], [236, 84], [-96, 196]]) { let b = null; for (let r = 0; r < 220 && !b; r += 22) for (let j = 0; j < 8 && !b; j++) { const a = j / 8 * TAU, x = x0 + Math.cos(a) * r, y = y0 + Math.sin(a) * r; if (livre(M, x, y, 34) && !M.gente.some(p => Math.hypot(p.x - x, p.y - y) < 60)) b = { x, y }; } BIL.carros.push(b || { x: x0, y: y0 }); }
  calaDica(); entraB(); Som.toca('carta');
}
function entraB() { BIL.t = 0; BIL.mal = 0; BIL.nele = ''; BIL.ult = ''; BIL.ja = new Set(pertoB()); mostraB(BIL.g < 1 && BIL.k < 1); setTimeout(() => { if (BIL.on && BIL.M === M && Som.ligado) le9(); }, 350); }
/* em que sítios com nome está agora o herói */
const pertoB = () => { const L = M.luis, P = passoB()[1]; return Object.keys(NOME_S).filter(s => s !== P && (() => { const [x, y, r] = SITIOS[s](); return Math.hypot(L.x - x, L.y - y) < r * 0.8; })()); };
export function passaBilhete(dt) {
  if (!BIL.on) return; const c = caixaB(); if (BIL.M !== M || !J) { BIL.on = 0; c.hidden = true; return; } const livre9 = estado === 'jogo' && !M.parado && !conversa && !M.raide && !pausado && el('fundo').hidden; c.hidden = !livre9; if (!livre9) return;
  BIL.t += dt; const L = M.luis, [x, y, r] = alvoB(); if (!BIL.ajuda && BIL.t > 24) mostraB(1);
  if (Math.hypot(L.x - x, L.y - y) < r) { if ((BIL.tn += dt) < 0.25) return; BIL.tn = 0; if (window.MEDIDA3) MEDIDA3.regista('ingles', true, [5.2, 6.8, 8.6, 10.6][BIL.g], BIL.mal || BIL.t > 24 ? 0.5 : 1); Som.toca('tlim'); faiscas(x, y - 10, 16, ['#6dff9a', '#ffffff', '#ffd23c'], 190, 5); BIL.k++; if (J.saga) { J.saga.b = BIL.k; guardaSe(); } if (BIL.k >= BILHETES[BIL.g].length) { BIL.on = 0; c.hidden = true; if (J.saga) J.saga.b = 0; const f = BIL.depois; BIL.depois = null; if (f) f(x, y); } else { letreiro(['', 'Right! Only two to go.', 'Right! Only one to go.'][BIL.k], L.x, L.y - 60, '#8fe05a', 26, 1.4); entraB(); } return; }
  const aqui = pertoB(); for (const s of [...BIL.ja]) if (!aqui.includes(s)) BIL.ja.delete(s); const s = aqui.find(q => !BIL.ja.has(q)) || ''; if (s !== BIL.nele) { BIL.nele = s; BIL.tn = 0; } else if (s && (BIL.tn += dt) > 1.1) { BIL.ja.add(s); BIL.nele = ''; BIL.tn = 0; Som.toca('nao'); engano9 = `This is ${NOME_S[s]}. Read the note again!`; if (Voz.auto) lerV([{ t: engano9 }], { peso: 3 }); if (!BIL.mal++ && window.MEDIDA3) MEDIDA3.regista('ingles', false, [5.2, 6.8, 8.6, 10.6][BIL.g], 0.7); mostraB(1); BIL.te = BIL.t; if (!Voz.auto) le9(); }
}
/* os carros, e uma seta para quem se perdeu */
const CARRO = (a, b) => m => { m.cx(0, 0.52, 0, 1.25, 0.16, 0.78, '#8a5a3c'); for (const s of [-1, 1]) m.cx(0, 0.74, s * 0.38, 1.3, 0.34, 0.08, [a, b]).cx(s * 0.62, 0.74, 0, 0.08, 0.34, 0.78, [a, b]); for (const s of [-1, 1]) m.cil(-0.1, 0.34, s * 0.48, 0.34, 0.09, '#5a3a2a', { r: [Math.PI / 2, 0, 0], s: 14 }).cil(-0.1, 0.34, s * 0.52, 0.1, 0.08, '#ffd23c', { r: [Math.PI / 2, 0, 0], s: 10 }); for (const s of [-1, 1]) m.rolo([0.6, 0.55, s * 0.26], [1.25, 0.28, s * 0.22], 0.045, '#6b4630'); for (let i = 0; i < 5; i++) m.esf(-0.42 + i * 0.21, 0.78 + i % 2 * 0.06, (i % 3 - 1) * 0.2, 0.17, '#e8c86a'); };
const CORES_C = [['#a8202c', '#e03a44'], ['#1f56b0', '#3a86ee'], ['#2c7a3a', '#4fb85a']];
export function pintaBilhete() {
  if (!BIL.on || BIL.M !== M || estado !== 'jogo') return; BIL.carros.forEach((q, k) => FX.F.usa('bl.carro' + k, CARRO(...CORES_C[k]), q.x * U, FX.H(q.x, q.y), q.y * U, 0.5 + k * 0.9, 1, { tinta: 0.03 }));
  if (BIL.t > 42) { const [x, y] = alvoB(), t = relogio; FX.F.usa('bl.seta', m => m.cone(0, 0, 0, 0.3, 0.6, '#6dff9a', { r: [Math.PI, 0, 0], s: 4, luz: 0.6 }), x * U, FX.H(x, y) + 2.9 + Math.sin(t * 4) * 0.18, y * U, t * 2, 1, { tinta: 0.04, sombra: false }); brilho(x * U, FX.H(x, y) + 2.8, y * U, 0.9, '#6dff9a', 0.5); }
}
/* tudo o que estas lições podem dizer: [texto, quem, língua que se aprende, gravar inteira]. Para voz3/junta3.cjs */
const textos9 = () => { const l = [], d = (t, i = 1) => l.push([t, '', 0, i]);
  TIJOLOS.forEach((T9, gr) => T9.forEach(P => { const c = contaT(gr, P); d(pergT(gr, P)); for (const f of DIZT) d(f(c), 0); d(String(certaT(gr, P)), 0); for (const e of errosT(gr, P)) d(String(e), 0); }));
  DITOS.flat(2).forEach(t => d(t)); for (const f of DIZE) d(f(DITOS[0][0][0])); for (const k of [0, 1, 2]) for (const s of [0, 1]) d(frase9(k, s)); for (const t of ['Only this way does it fit: one tells the truth, and the other two lie.', 'Only the real one tells the truth. The other two lie. Which one is you?', 'Only one is telling the truth. Which one is you?', 'The bricks of the wall', 'The sums of the wind']) d(t); d('Who are you?'); for (let gr = 0; gr < 4; gr++) for (let i = 0; i < 160; i++) contaE(gr).forEach(t => d(t, 0));
  for (const t of ['The nest is over there. Which wind takes you there?', 'Two winds blow towards the nest. Which one is stronger?', 'Add a wind that helps you, and take away a wind against you. At which height do you fly fastest?', 'Good! The wind is helping you.', 'That wind pushed you back!', 'That\'s it! The stronger the wind, the faster you fly.', 'That wind is slow. There is a stronger one!', 'That\'s it!', 'There is a better height!', 'You got there just in time!', 'That way you don\'t get there at the right time!']) d(t);
  for (const [D, t, v] of TEMPOS) { d(perg4([D, t, v])); d(`${D} ÷ ${t} = ${D / t}.`, 0); d(`${v} + ${D / t - v} = ${D / t}.`, 0); d(`${v} − ${v - D / t} = ${D / t}.`, 0); } for (let v = 14; v < 29; v++) for (let f = 2; f < 10; f++) { d(`${v} + ${f} = ${v + f}.`, 0); d(`${v} − ${f} = ${v - f}.`, 0); d(`${v} + ${f}`, 0); d(`${v} − ${f}`, 0); } for (let f = 1; f < 16; f++) { d(`+ ${f}`, 0); d(`− ${f}`, 0); }
  for (const B of BILHETES) for (const [t] of B) { l.push([t[ALHEIA], 'mira', 1, 1]); d(t[1 - ALHEIA]); } for (const n of Object.values(NOME_S)) d(`This is ${n}. Read the note again!`); for (const t of ['Right! Only two to go.', 'Right! Only one to go.']) d(t); return l; };
window.LICOES3 = { textos9, BIL, comecaBilhete, alvoB, TIJOLOS, DITOS, CASOS9, TEMPOS, BILHETES, pergT, contaT, certaT, frase9 }; void lerp;
