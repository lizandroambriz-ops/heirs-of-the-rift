/* =====================================================================
   6b. A VOZ QUE LÊ: os textos do jogo em voz alta, em português e em inglês,
   para quem ainda não sabe ler.
   As frases estão gravadas na pasta voz/ (como se gravam: gravar/LEIA-ME.md).
   Se as gravações não chegarem, lê a voz do aparelho, quando ele tem uma.
   O que se lê em cada ecrã está em 8p.
   ===================================================================== */
const CHAVE_VOZ = 'luis-e-as-fendas-voz';

/* ---------- Do que está escrito para o que se diz ----------
   Estas contas também correm fora da página, quando se gravam as frases:
   o que o jogo pede tem de ser, letra por letra, o que foi gravado */
const UNI_V = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split(' '), DEZ_V = '- - vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' '), CEM_V = '- cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' ');
function porExtenso(n, fem) {
  const f = s => (!fem ? s : s === 'um' ? 'uma' : s === 'dois' ? 'duas' : s.replace(/entos$/, 'entas')), resto = (r, e9) => (r ? (e9 ? ' e ' : ' ') + porExtenso(r, fem) : '');
  if (n < 20) return f(UNI_V[n]); if (n < 100) return DEZ_V[n / 10 | 0] + (n % 10 ? ' e ' + f(UNI_V[n % 10]) : ''); if (n === 100) return 'cem'; if (n < 1000) return f(CEM_V[n / 100 | 0]) + resto(n % 100, true);
  if (n < 1e6) { const m = n / 1000 | 0, r = n % 1000; return (m > 1 ? porExtenso(m, fem) + ' ' : '') + 'mil' + resto(r, r <= 100 || r % 100 === 0); }
  if (n < 1e9) { const m = n / 1e6 | 0, r = n % 1e6; return porExtenso(m) + (m > 1 ? ' milhões' : ' milhão') + resto(r, r <= 100 || r % 1000 === 0); } return String(n).split('').map(x => UNI_V[+x]).join(' ');
}
const EN_NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), EN_DEZ = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const inglesN = n => (n < 20 ? EN_NUM[n] : n < 100 ? EN_DEZ[n / 10 | 0] + (n % 10 ? ' ' + EN_NUM[n % 10] : '') : n < 1000 ? EN_NUM[n / 100 | 0] + ' hundred' + (n % 100 ? ' and ' + inglesN(n % 100) : '') : String(n));
/* Uma moeda, duas horas, vinte e uma vezes: o número muda com a palavra que vem a seguir */
const FEM_V = new Set('vez vezes semente sementes parte partes noite noites flor flores árvore árvores cor cores chave chaves ponte pontes torre torres mãe mães nuvem nuvens viagem viagens mensagem mensagens imagem imagens ave aves parede paredes pele peles luz luzes cruz cruzes raiz raízes mulher mulheres vitória vitórias rede redes'.split(' ')), MASC_V = new Set('dia dias mapa mapas planeta planetas problema problemas sistema sistemas guarda guardas poema poemas grama gramas cometa cometas tema temas programa programas pirata piratas atleta atletas coração corações pijama pijamas'.split(' '));
const eFemV = p => { p = (p || '').toLowerCase(); return FEM_V.has(p) || (!MASC_V.has(p) && /(as?|ãs?|ção|ções|dades?|gens?)$/.test(p)); };
const ROMANO_V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, deRomano = r => [...r].reduce((a, c, i, l) => a + (ROMANO_V[c] < (ROMANO_V[l[i + 1]] || 0) ? -ROMANO_V[c] : ROMANO_V[c]), 0), LETRA_V = { I: 'i', V: 'vê', X: 'xis', L: 'éle', C: 'cê', D: 'dê', M: 'éme' };
const FRAC_V = ['', '', 'meio', 'terço', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo'];
const SIGLA_V = { ONU: 'ónu', CPLP: 'cê pê éle pê', RD: 'república democrática do', WASD: 'dáblio, á, ésse, dê' };
/* Sinais, números e siglas passam a palavras. A pontuação fica, porque é ela que dá a música à frase */
function ditoV(t, en) {
  t = t.replace(/[\u2060\u00ad\u200b]/g, '').replace(/[\u00a0\s]+/g, ' ').replace(/[«»“”"]/g, '').replace(/’/g, "'").replace(/([!?…])\.+/g, '$1').replace(/\bhm+\b/gi, 'hum').replace(/\bch{2,}\b/gi, 'xiu').replace(/\bps{2,}t\b/gi, 'psiu').replace(/(\p{L})\1{2,}/gu, '$1').replace(/(\p{L}+): (\p{L}+(?:-\p{L}+)+)(?=[.!]|$)/gu, (z, a, b) => (a.toLowerCase() === b.replace(/-/g, '').toLowerCase() ? a : z)).replace(/(\d)[. ](?=\d{3}(?!\d))/g, '$1');
  if (en) return t.replace(/_{2,}/g, '…').replace(/\d+/g, n => inglesN(+n)).trim();
  t = t.replace(/\b(s[ée]culos?) ([IVXLC]+)\b/gi, (_, s, r) => `${s} ${porExtenso(deRomano(r))}`).replace(/\b(ONU|CPLP|RD|WASD)\b/g, s => SIGLA_V[s])
    .replace(/(^|[\s(])([IVXLCDM]{1,8})(?=$|[\s.,!?):])/g, (z, a, r) => (r.length < 2 && !/^[\s(]*[IVXLCDM][.!?]?\s*$|vale/.test(t) ? z : a + [...r].map(c => LETRA_V[c]).join(', ')));
  t = t.replace(/²/g, ' ao quadrado').replace(/³/g, ' ao cubo').replace(/(\d+) s(?![\p{L}])/gu, (_, n) => `${n} segundo${+n === 1 ? '' : 's'}`).replace(/\b(\d{1,2})h(\d\d)\b/g, (_, h, m) => `${porExtenso(+h, true)} e ${porExtenso(+m)}`).replace(/\b(\d{1,2}) e (?=meia|um quarto)/g, (_, h) => `${porExtenso(+h, true)} e `).replace(/(um quarto para as? )(\d{1,2})\b/g, (_, a, h) => a + porExtenso(+h, true)).replace(/\b(\d+):(\d\d)\b/g, (_, m, s) => `${+m} minuto${+m === 1 ? '' : 's'} e ${+s} segundo${+s === 1 ? '' : 's'}`).replace(/\s*=\s*\?\s*$/, '?')
    .replace(/(\d+)\s*\/\s*(\d+)/g, (_, a, b) => (+a && +a < +b && +b < 11 ? `${porExtenso(+a)} ${FRAC_V[+b]}${+a > 1 ? 's' : ''}` : `${a} de ${b}`))
    .replace(/([×+−=÷]) \?/g, '$1 quanto').replace(/\? ([×+−=÷])/g, 'quanto $1').replace(/\s*×\s*/g, ' vezes ').replace(/\s*÷\s*/g, ' a dividir por ').replace(/\s*=\s*/g, ' igual a ').replace(/\s*\+\s*/g, ' mais ').replace(/(^|\s)[−-]\s?(?=\d|quanto)/g, '$1menos ').replace(/(\d)\s*−\s*/g, '$1 menos ').replace(/\s*%/g, ' por cento').replace(/_{2,}/g, '…').replace(/[›→•·|]/g, ' ');
  t = t.replace(/\d+(?=([ªa]?)(\s+(?:mais |novas? |novos? |das? |de )?([\p{L}]+))?)/gu, (n, ord, z, prox) => porExtenso(+n, eFemV(prox))).replace(/[()]/g, ', ').replace(/\s+([,.;:!?…])/g, '$1').replace(/\.{3,}/g, '…');
  return t.replace(/(^|[^\p{L}])(\p{Lu}{2,})(?![\p{L}])/gu, (_, a, p) => a + p.toLowerCase()).replace(/\s+/g, ' ').replace(/^[\s,.;:!?…]+/, '').trim();
}

/* ---------- Inglês no meio do português ----------
   Palavras que só existem em inglês, e palavras que existem nas duas línguas: estas vão com as vizinhas */
const EN_V = new Set(('about act afraid africa after ago all ally alone always am ambassador anchor and angry answer ant antelope apple apples are ask at ate aunt away baby bad bag ball baobab basket battle be beach beans beast beautiful became because '
  + 'become bed bedroom bee been before behind best between big bike bird birds black blue board boat book boots bottom box boy brave brazil brazilian bread bridge brother brothers brown brush build bus but butterfly buy buys by cake '
  + 'call calm can candle cannot captain car careful carrot cassava castle cat cats cave century chair chairs change chapter cheap cheese chicken city clap clean clever climb close closed cloud clue coat code coin coins cold coliseum '
  + 'colour congratulations cook cool corn corner country cousin cow crown custom cute dad dance danger dangerous dark daughter day desk did difficult dirty dog done door doors down dragon dragons draw dress drink drive drum dry '
  + 'dungeon ear early easy eat eats egg egypt eight elephant eleven empty england english europe ever every everybody expensive eye eyes family far fast father father\'s fear feels fight finally find finding finds fine fire first fish '
  + 'fishing five flag flower fly flying fog follow food foot forecast forest forgive forgot found four fox france french fresh friend friends from fruit full funny future garden gate germany gets gift giraffe girl give gives gloves go '
  + 'goat goes going good goodbye grandfather grandmother grandparents grandson grapes grass great greece green guard had hand hands happened happy harbour has hat have he heavy hello help here hi him his home honey hope hot house how '
  + 'hungry husband ice if in inside is island it italian italy japan jealous juice jump key kind king kingdom kingdoms kitchen knight know language languages lantern last late later leaf learn learned left let let\'s letter library lie '
  + 'light lightning like likes lion lions listen little live lives locked london long look looked lost love luck man many map market may meat medal meet men message milk mill monday money monkey month moon more morning morocco mother '
  + 'mother\'s mountain mouth much mum museum mushroom music my name near need needs neighbour nephew never new next nice niece night nine nobody nose not now o\'clock octopus of off old on one only open opened orange oranges orchestra '
  + 'our out outside own page paint painter painting parents peace peanut pencil people pig pink plan plane play plays please poem polite portuguese potato price princess protect protects proud purple pushed put queen questions rabbit '
  + 'rain rained raining read ready red remember rest rice ride right road roof root rope run running sable sad same sand saturday saved saw scared scarf school sculpture sea secret see seed seeing sees sell seven shadow share shark '
  + 'she shell shield ship shirt shoe shoes shop shopping short shout show sing singer sister sister\'s sisters sit six sky sleep sleeping slow slowly small snake snow so socks soldier some something sometimes son song soon sorry soup '
  + 'south spain spanish speak speaks spies stairs stand star stars start statue stayed steps stone stop storm story straight strong stronger student summer sun sunny surprised swim sword swords table take tall taller taught teach '
  + 'teacher team tell ten than thank that the then there they thief think thirsty this thought three thunder time times tired to today together tom tomato tomorrow too took top touch tower train travel tree trip trousers trust truth '
  + 'turn turtle twelve twins two umbrella uncle uncle\'s under up us very victory wait walk wall want war warm was water wave way we weak wear weather week welcome well welwitschia went were wet whale whales what what\'s when where '
  + 'again back champion head horse job river try village which white who why wife will win wind window windy winter with woman word words world worried worry would wow write writer writes written wrote year years yellow yes yesterday you young your zero ').trim().split(' '));
const DUAS_V = new Set('a an as come do for i me no animal banana capital final piano real zebra mira darian azrakh aurora mestra angola portugal paris rio sara rui eva mia ana leo noa luis luís tom'.split(' '));
const limpaP = p => p.toLowerCase().replace(/’/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
/* Parte um texto em frases, e cada frase em bocados de uma só língua: [[texto, é inglês?]...]. dica = 1 (tudo inglês) ou 0 (tudo português) */
function linguasV(t, dica) {
  const fora = []; for (const fr of t.replace(/(\d)[. ](?=\d{3}(?!\d))/g, '$1').match(/[^.!?…]*[.!?…]+[»”")']*\s*|[^.!?…]+$/g) || []) {
    const ps = fr.trim().split(/\s+/).filter(Boolean); if (!ps.some(p => /[\p{L}\p{N}]/u.test(p))) continue; if (dica === 0 || dica === 1) { fora.push([ps.join(' '), dica]); continue; } if (ps.length === 1 && /^No[!.,]*$/.test(ps[0])) { fora.push([ps[0], 1]); continue; }
    const w = ps.map(limpaP), c = w.map((x, i) => (!x || /^\d/.test(x) || DUAS_V.has(x) || (w[i + 1] === 'quer' && w[i + 2] === 'dizer') && DUAS_V.has(x) ? 2 : EN_V.has(x) ? 1 : 0)), borda = ps.map((p, i) => /[:;»]$/.test(p) || /^«/.test(ps[i + 1] || ''));
    for (let i = 0; i < c.length; i++) if (c[i] === 2) {                       // as das duas línguas vão com quem está ao lado
      let j = i; while (j + 1 < c.length && c[j + 1] === 2 && !borda[j]) j++; const e9 = i > 0 && !borda[i - 1] ? c[i - 1] : -1, d9 = j + 1 < c.length && !borda[j] ? c[j + 1] : -1;
      let v = e9 < 0 ? Math.max(0, d9) : d9 < 0 ? e9 : e9 === d9 ? e9 : /^(a|an|as|do|no|for|i)$/.test(w[j]) ? d9 : e9; if (w[j + 1] === 'quer' && w[j + 2] === 'dizer' && !/^\d/.test(w[j])) v = 1; if (w[i - 1] === 'diz-se' || (w[i - 1] === 'escreve-se' && e9 === 1)) v = 1; for (let k = i; k <= j; k++) c[k] = v; i = j;
    }
    let a = 0; for (let i = 1; i <= c.length; i++) if (i === c.length || c[i] !== c[a]) { fora.push([ps.slice(a, i).join(' '), c[a]]); a = i; }
  } return fora;
}
/* O nome de quem joga, o da aldeia e os dos dragões são inventados, e por isso não estão gravados: «Espera, Rui!» lê-se «Espera!», e «o Rui venceu» lê-se «o herói venceu» */
const semNomeV = (t, nome, vila, menina, dragoes) => {
  const seg = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), h = menina ? 'heroína' : 'herói', a = menina ? 'a' : 'o', R = (s, f) => new RegExp(s, f || 'gu'), F9 = '(?![\\p{L}\\p{N}])', C9 = '(?<![\\p{L}\\p{N}])';
  if (nome && t.includes(nome)) { const N = C9 + seg(nome) + F9, so = t.trim().match(R(`^${N}([!?.…]*)$`, 'u')); if (so) return (menina ? 'Heroína' : 'Herói') + so[1]; t = t.replace(R(`${C9}(rei|rainha) ${N}`, 'giu'), '$1').replace(R(`(é(?:\\.{3}|…) )${N}`), `$1${a} ${h}`).replace(R(`,\\s*${N}(?=\\s*(?:[!?.,…:;»]|$))`), '').replace(R(`(^|[.!?…»:]\\s+|«)${N}[,!?….:]+\\s*`), '$1').replace(R(`${C9}(is|am|Go|Hi|Hello) ${N}`), '$1').replace(R(`${C9}(o|a|O|A|do|da|ao|à|no|na|pelo|pela) ${N}`), `$1 ${h}`).replace(R(`${C9}de ${N}`), `d${a} ${h}`).replace(R(`^([^.!?…]*[\\p{L}]) ${N}$`), '$1').replace(R(N), `${a} ${h}`); }
  if (vila && vila !== 'a aldeia' && t.includes(vila)) { const V9 = C9 + seg(vila) + F9; t = t.replace(R(`da aldeia (?:de )?${V9}`), 'da aldeia').replace(R(`${C9}de ${V9}`), 'da aldeia').replace(R(`${C9}em ${V9}`), 'na aldeia').replace(R(`${C9}a ${V9}`), 'à aldeia').replace(R(V9), 'a aldeia'); }
  for (const d of dragoes || []) if (t.includes(d)) { const D9 = C9 + seg(d) + F9; t = t.replace(R(`(${C9}(?:dragão|Dragão|DRAGÃO)) ${D9}`), '$1').replace(R(`${D9}(?=\\s+(?!e\\s)\\p{Ll})`), 'o dragão'); }
  return t;
};
/* A chave de uma frase: só palavras, sem pontuação; a pergunta guarda-se à parte, porque se diz com outra música */
const chaveV = t => { const k = (t.toLowerCase().replace(/[’`]/g, "'").match(/[\p{L}\p{N}]+(?:'[\p{L}]+)?/gu) || []).join(' '); return k && /\?[»”")']*\s*$/.test(t) ? k + ' ?' : k; };
/* Tudo o que se tem de dizer para ler um texto: [{ t: como se diz, en, k: chave, p: pausa a seguir (ms) }] */
function unidadesV(t, dica) {
  t = t.replace(/([×+−=÷]\s*)\?(?=\s*[=×+−÷])/g, '$1quanto').replace(/^\s*\?(?=\s*[×+−÷=])/, 'quanto'); const l = []; for (const [x, en] of linguasV(t, dica)) { const d9 = ditoV(x, en), k = chaveV(d9); if (k) l.push({ t: d9, en, k, p: /[.!?…]$/.test(d9) ? 260 : /[,:;]$/.test(d9) ? 150 : 40 }); } return l;
}

/* ---------- As gravações ----------
   voz/indice.json diz em que ficheiro e em que lugar está cada frase. Cada ficheiro tem centenas de frases seguidas
   e só se vai buscar quando é preciso. QUEM_V = que voz tem cada pessoa; o que ninguém diz é lido pela narradora (n) */
const PASTA_V = 'voz/', OUTRAS_V = 'smlfjvbgpdkthoia';
const QUEM_V = Object.fromEntries(Object.entries({
  l: 'luis', f: 'ferreira marinheira trovoada flecha r0 r3', j: 'ines princesa nzinga auroraN r4', s: 'mestra', v: 'avo', m: 'mae', b: 'menina', i: 'mira', g: 'guarda soldado cacador faca polvora espiao9 malaNovo r1 r2', p: 'pai padeiro baraoB', k: 'kiala malakarB', d: 'darian darianC golias2 r5',
  a: 'azrakh sombra9 eraio einfinito', t: 'terra agua sol raio dragaoL eterra d0 d1 d2 d3 d4 d5 d6 d7 d8', h: 'barao baraoS machadao barbatana malakar gigante cavaleiroN', o: 'tronco mamute golem devorador dragaoG vigia besta kraken tita pedraG sombraG g0 g1 g2 g3 g4',
}).flatMap(([v, l]) => l.split(' ').map(q => [q, v])));
/* Os colegas da Academia mudam com a personagem escolhida: rapariga ou rapaz */
const vozDe = q => (/^c\d$/.test(q || '') && typeof colega === 'function' ? (colega(q).f ? 'b' : 'd') : QUEM_V[q] || 'n');
/* 10 letras por frase: língua, voz e chave juntas */
function marcaV(s) { let a = 0x811c9dc5, b = 0x9e3779b9; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x5bd1e995); b ^= b >>> 15; } return (a >>> 0).toString(36).padStart(7, '0') + ((b >>> 0) % 46656).toString(36).padStart(3, '0'); }
const idV = (voz, en, k) => marcaV(`${en ? 'e' : 'p'}|${voz}|${k}`);

const Voz = (() => {
  let ind = null, pede = null, falhou = 0, quandoF = 0, vez = 0, ler = 0, fonte = null, larga = null, marcado = null, meu = null, auto = false, aviso = null, falsa = null;
  const pac = new Map(), sons = new Map(), tem = (voz, en, k) => { const h = idV(voz, en, k); return ind.has(h) ? h : null; };
  const espera = ms => new Promise(r => setTimeout(r, ms)), vai = (url, como) => fetch(PASTA_V + url).then(r => (r.ok ? r[como]() : Promise.reject(new Error(url))));
  /* O índice: { v, f: [[ficheiro, marcas todas juntas (10 letras cada), [tamanhos]], ...] } */
  function traz() {
    if (ind || falsa) return Promise.resolve(true); if (pede) return pede; if (location.protocol === 'file:' || (falhou && performance.now() - quandoF < 15000)) { if (!falhou) { falhou = 1; if (aviso) setTimeout(aviso, 0); } return Promise.resolve(false); }
    pede = vai('indice.json', 'json').then(j => { const m = new Map(); for (const [f, hs, l] of j.f) { let p = 0; l.forEach((n, i) => { m.set(hs.slice(i * 10, i * 10 + 10), [f, p, n]); p += n; }); } ind = m; return true; }).catch(() => { pede = null; falhou++; quandoF = performance.now(); return false; }).then(q => { if (aviso) aviso(); return q; }); return pede;
  }
  const ficheiro = f => { let p = pac.get(f); if (!p) { p = vai(f, 'arrayBuffer').catch(() => espera(700).then(() => vai(f, 'arrayBuffer'))); p.catch(() => pac.delete(f)); pac.set(f, p); if (pac.size > 16) pac.delete(pac.keys().next().value); } return p; };
  async function som(h) {
    let s = sons.get(h); if (!s) { const [f, p, n] = ind.get(h); s = ficheiro(f).then(b => new Promise((sim, nao) => { const q = Som.fio().ac.decodeAudioData(b.slice(p, p + n), sim, nao); if (q && q.catch) q.catch(nao); })); s.catch(() => sons.delete(h)); sons.set(h, s); if (sons.size > 18) sons.delete(sons.keys().next().value); } return s;
  }
  /* Uma frase que não foi gravada inteira monta-se com bocados: «conta do» + «sete» + «até ao» + «doze». O que falta (um nome inventado) salta-se */
  function monta(k, en, voz) {
    const pq = / \?$/.test(k), w = k.replace(/ \?$/, '').split(' '), n = w.length; if (n > 60) return null; const m = Array(n + 1).fill(null); m[n] = [0, 0, null, 0];
    for (let i = n - 1; i >= 0; i--) { m[i] = [m[i + 1][0] + 3.2, m[i + 1][1] + 1, null, i + 1]; let s = ''; for (let j = i; j < Math.min(n, i + 16); j++) { s += (j > i ? ' ' : '') + w[j]; const fim = j === n - 1, h = (fim ? (pq && tem(voz, en, s + ' ?')) || tem(voz, en, s) || tem(voz, en, s + ' ,') : tem(voz, en, s + ' ,') || tem(voz, en, s)); if (h && m[j + 1][0] + 1 < m[i][0]) m[i] = [m[j + 1][0] + 1, m[j + 1][1], h, j + 1]; } }
    if (m[0][1] > Math.max(1, n * 0.34)) return null; const l = []; for (let i = 0; i < n; i = m[i][3]) if (m[i][2]) l.push(m[i][2]); l.saltos = m[0][1]; return l.length ? l : null;
  }
  const memo = new Map();
  function acha(u, q) { const id = vozDe(q) + (u.en ? 'e' : 'p') + u.k; if (memo.has(id)) return memo.get(id); const v = vozDe(q), sem = u.k.replace(/ \?$/, ''), h = tem(v, u.en, u.k) || tem('n', u.en, u.k) || (sem !== u.k && (tem(v, u.en, sem) || tem('n', u.en, sem))); let r = h ? [h] : monta(u.k, u.en, 'n'); if (!r || r.saltos) for (const o of OUTRAS_V) { const h2 = tem(o, u.en, u.k); if (h2) { r = [h2]; break; } } if (memo.size > 400) memo.clear(); memo.set(id, r); return r; }
  /* A voz do aparelho, para quando não há gravações */
  const vozes = () => { try { return window.speechSynthesis && window.SpeechSynthesisUtterance ? speechSynthesis.getVoices() : []; } catch (x) { return []; } }, daqui = en => { const l = vozes(), c = s => l.filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(s)); return (en ? c('en-gb')[0] || c('en')[0] : c('pt-pt')[0] || c('pt-ao')[0] || c('pt')[0]) || null; };
  const falaAqui = (t, en, minha) => new Promise(fim => { try { const v = daqui(en); if (!v) { fim(); return; } const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = en ? 0.8 : 0.92; let ok = false; const acaba = () => { if (!ok) { ok = true; clearTimeout(t9); fim(); } }, t9 = setTimeout(acaba, 2500 + t.length * 130); u.onend = u.onerror = acaba; larga = () => { speechSynthesis.cancel(); acaba(); }; meu = u; if (minha === vez) speechSynthesis.speak(u); else acaba(); } catch (x) { fim(); } });
  /* Toca um som e só volta quando ele acaba, ou quando alguém manda calar */
  const toca = (b, minha) => new Promise(fim => {
    if (minha !== vez) { fim(); return; } const { ac, voz } = Som.fio(), s = ac.createBufferSource(); s.buffer = b; s.connect(voz); let ok = false; const acaba = () => { if (ok) return; ok = true; clearInterval(t9); if (fonte === s) fonte = null; fim(); };
    s.onended = acaba; fonte = s; larga = () => { try { s.onended = null; s.stop(); } catch (x) { /* já tinha parado */ } acaba(); }; const fimT = ac.currentTime + b.duration + 0.4, t9 = setInterval(() => { if (minha !== vez) larga(); else if (ac.state === 'running' && ac.currentTime > fimT) acaba(); }, 120); s.start();
  });
  /* Uma frase feita de bocados: tiram-se os silêncios das pontas e junta-se tudo num som só, para não se ouvirem as emendas */
  async function cose(hs) {
    const bs = []; for (const h of hs) try { bs.push(await som(h)); } catch (x) { /* este não chegou */ } if (bs.length < 2) return bs[0] || null; const { ac } = Som.fio(), tx = bs[0].sampleRate, ms = v => Math.round(tx * v / 1000);
    const ps = bs.map(b => { const d = b.getChannelData(0); let i = 0, j = d.length - 1; while (i < j && Math.abs(d[i]) < 0.012) i++; while (j > i && Math.abs(d[j]) < 0.012) j--; return d.subarray(Math.max(0, i - ms(14)), Math.min(d.length, j + ms(26))); }), s = ac.createBuffer(1, ps.reduce((n, p) => n + p.length + ms(24), 0), tx), d = s.getChannelData(0); let q = 0; for (const p of ps) { d.set(p, q); q += p.length + ms(24); } return s;
  }
  const marca = el => { if (marcado === el) return; if (marcado) marcado.classList.remove('lendo'); marcado = el || null; if (el) { el.classList.add('lendo'); if (el.closest('#cartao')) { const c = $('cartao'), a = c.getBoundingClientRect(), b = el.getBoundingClientRect(); if (!c.mexeu && (b.bottom > a.bottom - 8 || b.top < a.top)) c.scrollTop += b.top < a.top || b.height > a.height ? b.top - a.top - 14 : b.bottom - a.bottom + 60; } } };
  function para() { vez++; const l = larga; larga = null; if (l) l(); marca(null); if (ler) { ler = 0; Som.baixa(false); if (aviso) aviso(); } }
  /* itens = [{ t: texto, el: o que brilha enquanto se lê, q: quem fala, en: 1 se for tudo inglês, us: unidades já feitas, faz(): quando começa }].
     Devolve true se leu até ao fim, false se foi calada a meio */
  async function le(itens, op) {
    para(); const minha = vez; op = op || {}; ler = op.peso || 1; Som.arranca(); Som.baixa(true); if (aviso) aviso();
    const fila = itens.map(it => ({ it, us: it.us || unidadesV(op.nome ? it.t : semNomeV(it.t, meuNome(), J && J.vila && J.vila.nome, eMenina(), J ? [J.dragao, ...(J.nomesD || [])].filter(d => d && !(ind && tem('n', 0, chaveV(d)))) : []), it.en) })).filter(x => x.us.length), acaba = v => { if (minha === vez) { marca(null); ler = 0; larga = null; Som.baixa(false); if (aviso) aviso(); } return v; };
    if (falsa) { for (const { it, us } of fila) { marca(it.el); if (it.faz) it.faz(); for (const u of us) { await falsa(u, it); if (minha !== vez) return false; } if (it.fim) it.fim(); } return acaba(true); }
    await traz(); if (minha !== vez) return false; const seg = [];
    for (const { it, us } of fila) us.forEach((u, i) => { const hs = ind ? acha(u, it.q) : null; if (hs || daqui(u.en)) seg.push({ it, u, hs, ini: i === 0, fim: i === us.length - 1 }); });
    const antes = i => { for (let j = i, n = 0; j < seg.length && n < 3; j++) for (const h of seg[j].hs || []) { if (n++ > 2) break; som(h).catch(() => {}); } };
    for (let i = 0; i < seg.length; i++) {
      const { it, u, hs, ini, fim } = seg[i]; antes(i); if (ini && it.faz) it.faz();
      if (hs) { const b = await cose(hs); if (minha !== vez) return false; marca(it.el); if (b) await toca(b, minha); else await falaAqui(u.t, u.en, minha); if (minha !== vez) return false; }
      else { marca(it.el); await falaAqui(u.t, u.en, minha); if (minha !== vez) return false; }
      if (fim && it.fim) it.fim(); if (i < seg.length - 1) { await espera(u.p + (fim ? it.p === undefined ? 190 : it.p : 0)); if (minha !== vez) return false; }
    } return acaba(true);
  }
  return {
    le, para, traz, get aLer() { return ler; }, get auto() { return auto && this.ha; }, set auto(v) { auto = !!v; if (!v) para(); }, get quer() { return auto; }, get ha() { return !!(ind || falsa || (falhou && daqui(false))); }, get gravada() { return !!(ind || falsa); }, get doAparelho() { return !!daqui(false); },
    quandoMuda(fn) { aviso = fn; }, acha: (t, q, en) => unidadesV(t, en).map(u => [u.t, ind ? acha(u, q) : null]), procura: (u, q) => (ind ? acha(u, q) : null), finge(fn) { falsa = fn; if (aviso) aviso(); },
  };
})();
