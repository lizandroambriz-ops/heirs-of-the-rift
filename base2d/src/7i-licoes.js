/* =====================================================================
   7i. AS LIÇÕES NO ECRÃ e os enigmas novos dos capítulos 5 a 20:
   pôr por ordem, e pistas para três
   ===================================================================== */
/* ---------- Desenhos para as perguntas de 1i ---------- */
const COM_FOTO = () => { const m = {}; for (const k in FOTOS) if (!m[FOTOS[k][0]]) m[FOTOS[k][0]] = k; return m; };
let fotosEn = null; const fotoIng = en => (fotosEn = fotosEn || COM_FOTO())[en];
const moedinha = v => `<i class="moedaL t${v}">${v}</i>`;
function topoLicao(P) {
  const q = P.topo; if (!q) { const k = P.fotoDe && fotoIng(P.fotoDe); if (!k) return null; const cx = elem('div', 'topoAula'); cx.append(foto(k, 'fotoE', 170)); return cx; } if (typeof q === 'string') return null;
  if (q.moedas) return elem('div', 'moedasL', q.moedas.map(moedinha).join(''));
  if (q.precos) { const cx = elem('div', 'precosL'); for (const [k, v] of q.precos) { const c = elem('div', 'precoL'); c.append(foto(k, 'fotoN', 110), elem('b', '', `${v} ${moedinha('')}`)); cx.append(c); } if (q.paga) { const c = elem('div', 'pagaL', `<small>Pagas</small><b>${q.paga}</b>`); cx.append(c); } return cx; }
  if (q.caixas) { const [k, n, a] = q.caixas, cx = elem('div', 'caixasL'); for (let i = 0; i < n; i++) { const c = elem('div', 'caixaL'); c.style.setProperty('--n', a > 4 ? 3 : 2); for (let j = 0; j < a; j++) c.append(foto(k, 'fotoN', 64)); cx.append(c); } return cx; }
  if (q.fotos && q.fotos.length === 1 && q.fotos[0][1] > 10) { const cx = elem('div', 'gruposE muitos'), g2 = elem('div', 'montinho'); g2.style.setProperty('--n', 7); for (let j = 0; j < q.fotos[0][1]; j++) g2.append(foto(q.fotos[0][0], 'fotoN', 60)); cx.append(g2); return cx; }
  if (q.relogio) return elem('div', 'topoAula', relogioE(...q.relogio)); if (q.piza) return elem('div', 'topoAula', pizaE(...q.piza));
  if (q.barras) { const m = Math.max(...q.barras.map(x => x[1])); return elem('div', 'barrasL', q.barras.map(([n, v]) => `<span><b>${v}</b><i style="height:${Math.round(v / m * 100)}%"></i><em>${n}</em></span>`).join('')); }
  if (q.tabela) return elem('table', 'tabelaL', q.tabela.map((l, i) => `<tr>${l.map(c => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join(''));
  if (q.dragao !== undefined) { const N9 = NOVE[q.dragao], cx = elem('div', 'topoAula dragaoL'), c = elem('div', ''); c.append(quadroE(dragaoC(q.dragao), 1.35, 110, 176, 220, 186), elem('b', '', cola(VOZES['d' + q.dragao].nome))); cx.append(c); if (q.bandeira) cx.append(elem('div', 'bandG', bandeira(CODIGO_P[q.bandeira] || q.bandeira))); void N9; return cx; }
  if (q.bandeira) return elem('div', 'topoAula', `<div class="bandG">${bandeira(CODIGO_P[q.bandeira] || q.bandeira)}</div>`);
  if (q.texto) { const cx = elem('div', 'textoL', `<p>${q.texto}</p>`); if (temVoz()) cx.append(botaoOuvir(q.texto)); return cx; } return null;
}
/* Os códigos das bandeiras dos nove países, em 0-mapas */
const CODIGO_P = { Angola: 'AO', Brasil: 'BR', 'Cabo Verde': 'CV', 'Guiné-Bissau': 'GW', 'Guiné Equatorial': 'GQ', 'Moçambique': 'MZ', Portugal: 'PT', 'São Tomé e Príncipe': 'ST', 'Timor-Leste': 'TL' };
/* Uma pergunta sobre uma bandeira do mundo, com a lista de países de 7d */
function perguntaBandeira(gr, usadas) {
  const pool = PAISES.filter(q => q[4] <= gr + 1 && q[0] !== 'IE'), q = escolhe(novasQ(pool, usadas)), outras = algumas(pool.filter(x => x !== q), gr < 1 ? 2 : 3); usadas.push(q[0]); if (gr > 0 && Math.random() < 0.4) { const l = baralha([q, ...outras]); return { diz: `Qual é a bandeira ${q[5]}?`, topo: null, ops: l.map(x => ({ band: x[0] })), certa: l.indexOf(q), porque: `A bandeira ${q[5]} é a que está a verde.`, cls: 'figuras duas bands' }; }
  const o = comOps(q[1], outras.map(x => x[1]), 3); return { diz: 'De que país é esta bandeira?', topo: { bandeira: q[0] }, ...o, porque: `É a bandeira ${q[5]}.`, cls: cabem(o.ops) };
}
/* As pedras das fendas com lições: a matéria é a do capítulo daquela fenda */
const licaoPedra = h => (mesa, gr, api, q) => { q.usadas = q.usadas || []; const n = CAP_DA_FENDA[M && M.i >= 0 ? M.i : 1], P = LICAO[h](n, grauLicao(n, h), api.ronda, q.usadas); $('eTexto').textContent = cola(adapta(P.diz)); if (P.voz && !P.calada && temVoz() && !Voz.auto && Som.ligado) api.depois(420, () => falaEn(P.voz)); return opcoesE(mesa, api, topoQ(P), P.ops.map(o => (typeof o === 'string' ? o : desenhoQ(o))), P.certa, P.porque, P.cls); };
Object.assign(ENIGMAS, {
  licaoI: { nome: 'Palavras de Outra Terra', texto: '', rondas: 4, faz: licaoPedra('ingles') }, licaoC: { nome: 'A Pedra que Sabe Tudo', texto: '', rondas: 4, faz: licaoPedra('cultura') },
  /* Pôr por ordem: op.listas = [[grau, título, [passo, passo...], porquê]] ; um passo é texto ou [texto, desenho] */
  ordena: { nome: 'O Plano', texto: '', rondas: (gr, op) => op.rondas || 3, faz(mesa, gr, api, q) {
    q.g = q.g === undefined ? gr : q.g; q.usadas = q.usadas || []; const todas = q.op.listas, serve = todas.filter(l => l[0] === lim(q.g, 0, 2) && !q.usadas.includes(l[1])), P = q.lista && q.op.fixa ? q.lista : q.op.seguidas ? todas[api.ronda % todas.length] : escolhe(serve.length ? serve : todas.filter(l => !q.usadas.includes(l[1])).concat(todas).slice(0, 4)); q.usadas.push(P[1]); $('eTexto').textContent = cola(adapta(P[1]));
    const n = P[2].length, feitos = elem('div', 'ordF'), faltam9 = elem('div', 'ordP'); let k = 0, maus = 0, ordem; do ordem = baralha([...Array(n).keys()]); while (ordem.every((v, i) => v === i));
    const bs = P[2].map((s, i) => { const [txt, ft] = Array.isArray(s) ? s : [s], b = bot('passoO', '', () => toca2(i)); if (ft) b.append(foto(ft, 'fotoN', 80)); b.append(elem('span', '', cola(adapta(txt)))); return b; }); for (const i of ordem) faltam9.append(bs[i]);
    const toca2 = i => { if (!api.vale() || mesa.classList.contains('feito') || bs[i].disabled) return; if (i !== k) { maus++; q.erros = (q.erros || 0) + 1; Som.toca('nao'); bs[i].classList.remove('treme'); void bs[i].offsetWidth; bs[i].classList.add('treme'); api.aviso(k ? 'Ainda não. O que vem logo a seguir?' : 'Esse não é o primeiro. Por onde se começa?'); afina(q.op.h || 'logica', false); if (maus > 1) { bs[k].classList.add('brilha'); setTimeout(() => bs[k] && bs[k].classList.remove('brilha'), 2600); } return; }
      maus = 0; bs[i].disabled = true; bs[i].classList.add('posto'); bs[i].prepend(elem('b', 'numO', String(k + 1))); feitos.append(bs[i]); k++; Som.toca('pilar', k); api.aviso(''); if (k >= n) { q.g = lim(q.g + 1, 0, 2); acertou(q.op.h || 'logica'); api.certo(P[3] || ''); } };
    mesa.append(feitos, faltam9); return { ajuda: () => bs[k] };
  } },
  /* Pistas para três: o Darian, a Mira e o herói veem coisas diferentes. Só juntando as três se sabe qual é a pedra certa */
  equipa: { nome: 'Pistas para Três', texto: 'Toca em cada um para ouvir a sua pista. Depois, escolhe a pedra certa.', rondas: (gr, op) => op.rondas || 3, faz(mesa, gr, api, q) {
    q.g = q.g === undefined ? gr : q.g; const E9 = geraEquipa(lim(q.g, 0, 2)), ouvi = [0, 0, 0], quem = [['darian', darian, {}, 'Darian'], ['mira', mira, { acena: 1 }, 'Mira'], ['eu', luis, { patamar: patamar(), rei: J.rei }, 'Tu']]; const cx = elem('div', 'pistasT'), qd = elem('div', 'pedrasT');
    const falas = quem.map(([k, fn, o, nome], i) => { const b = bot('pistaT', '', () => { if (!api.vale() || mesa.classList.contains('feito')) return; const p9 = b.querySelector('p'); let fim9 = ''; if (!ouvi[i]) { ouvi[i] = 1; b.classList.add('ouvida'); p9.textContent = cola(E9.pistas[i].txt); Som.toca('carta'); if (ouvi.every(Boolean)) { mesa.classList.add('tudo'); fim9 = 'Agora escolhe a pedra que serve às três pistas.'; avisoE(fim9); } } vozPista(k === 'eu' ? 'luis' : k, E9.pistas[i].txt, p9, fim9); }, 'Pista: ' + nome); b.append(quadroE(() => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o }), 1.7, 50, 108, 100, 104), elem('b', '', nome), elem('p', '', '...')); cx.append(b); return b; });
    const bs = E9.pedras.map((p, i) => { const b = bot('pedraT', fichas(p.f, p.c, p.n), () => { if (!api.vale() || mesa.classList.contains('feito') || bs.some(x => x.classList.contains('nao'))) return; if (!ouvi.every(Boolean)) { Som.toca('nao'); api.aviso('Ouve primeiro as três pistas!'); return; } bs[E9.certa].classList.add('sim'); if (i === E9.certa) { q.g = lim(q.g + 1, 0, 2); acertou('logica'); if (api.ronda % 2) acertou('ingles'); api.certo('As três pistas batem certo!'); } else { b.classList.add('nao'); q.g = lim(q.g - 1, 0, 2); afina('logica', false); api.outra(`Era a pedra a verde. ${E9.falha(i)}`); } }, `Pedra ${i + 1}`); qd.append(b); return b; });
    mesa.append(cx, qd); return { ajuda: () => { const i = ouvi.indexOf(0); return i < 0 ? bs[E9.certa] : falas[i]; } };
  } },
});
Object.assign(HAB_JOGO, { licaoI: 'ingles', licaoC: 'cultura' });
/* Inventa nove pedras e três pistas: as três juntas só servem a uma, e quaisquer duas servem a mais do que uma */
const COR_T = { vermelho: ['vermelha', 'red'], azul: ['azul', 'blue'], amarelo: ['amarela', 'yellow'], verde: ['verde', 'green'], roxo: ['roxa', 'purple'] }, FIG_T = { estrela: ['estrelas', 'stars'], lua: ['luas', 'moons'], coroa: ['coroas', 'crowns'], coracao: ['corações', 'hearts'], gota: ['gotas', 'drops'], cruz: ['cruzes', 'crosses'] };
function geraEquipa(gr) {
  const lugarP = i => [['left', 'middle', 'right'][i % 3], ['top', 'middle', 'bottom'][Math.floor(i / 3)]], frases = { left: 'It is on the left.', right: 'It is on the right.', top: 'It is at the top.', bottom: 'It is at the bottom.' };
  for (let v = 0; v < 4000; v++) {
    const cs = algumas(Object.keys(COR_T), 3), fs2 = algumas(Object.keys(FIG_T), 3), pedras = [], ja = new Set(); while (pedras.length < 9) { const p = { c: escolhe(cs), f: escolhe(fs2), n: inteiro(1, 3) }, k = p.c + p.f + p.n; if (!ja.has(k)) { ja.add(k); pedras.push(p); } }
    const certa = inteiro(0, 8), T9 = pedras[certa], [cl, li] = lugarP(certa), nao = (l, x) => escolhe(l.filter(y => y !== x)), c2 = nao(cs, T9.c), f2 = nao(fs2, T9.f);
    const dD = [{ txt: `Tem ${FIG_T[T9.f][0]}!`, ok: p => p.f === T9.f }, { txt: `É ${COR_T[T9.c][0]}!`, ok: p => p.c === T9.c }, { txt: `Não tem ${FIG_T[f2][0]}!`, ok: p => p.f !== f2, g: 1 }, { txt: `Não é ${COR_T[c2][0]}!`, ok: p => p.c !== c2, g: 1 }];
    const dM = [...[cl, li].filter(x => frases[x]).map(x => ({ txt: frases[x], ok: (p, i) => lugarP(i).includes(x) && (x !== 'middle') })), { txt: `It is ${COR_T[T9.c][1]}.`, ok: p => p.c === T9.c }, { txt: `It is not ${COR_T[c2][1]}.`, ok: p => p.c !== c2, g: 1 }, { txt: `It has no ${FIG_T[f2][1]}.`, ok: p => p.f !== f2, g: 1 }, { txt: `I see ${FIG_T[T9.f][1]}.`, ok: p => p.f === T9.f }];
    const dE = [{ txt: T9.n < 2 ? 'Tem só uma figura.' : `Tem ${T9.n === 2 ? 'duas' : 'três'} figuras.`, ok: p => p.n === T9.n }, { txt: T9.n < 2 ? 'Tem menos de duas figuras.' : 'Tem mais do que uma figura.', ok: p => (T9.n < 2 ? p.n < 2 : p.n > 1), g: 1 }, { txt: T9.n % 2 ? 'O número de figuras é ímpar.' : 'O número de figuras é par.', ok: p => p.n % 2 === T9.n % 2, g: 2 }];
    const tira = l => escolhe(l.filter(x => (x.g || 0) <= gr && (gr < 2 || x.g || Math.random() < 0.4))) || l[0], ps = [tira(dD), tira(dM), tira(dE)], serve = l => pedras.filter((p, i) => l.every(x => x.ok(p, i))).length; if (serve(ps) !== 1 || serve([ps[0], ps[1]]) < 2 || serve([ps[0], ps[2]]) < 2 || serve([ps[1], ps[2]]) < 2) continue;
    return { pedras, certa, pistas: ps, falha: i => { const k = ps.findIndex(x => !x.ok(pedras[i], i)); return `A que escolheste não serve à pista ${['do Darian', 'da Mira', 'que tu viste'][k]}.`; } };
  }
}
/* ---------- Capítulo 5: planear passo a passo ---------- */
const PLANOS5 = [
  [0, 'Como se planta o milho? Toca pela ordem certa.', ['Cavar a terra', ['Pôr as sementes', 'feijao'], 'Regar com água', ['Colher o milho', 'milho']], 'Primeiro prepara-se a terra. No fim, colhe-se!'], [0, 'Como se faz o pão?', ['Colher o trigo', 'Fazer farinha', 'Amassar a massa', ['Cozer no forno', 'pao']], 'Do trigo à farinha, e da farinha ao pão.'], [0, 'Como se lavam as mãos?', ['Abrir a torneira', 'Pôr sabão', 'Esfregar bem', 'Secar na toalha'], 'Agora sim, mãos limpas!'],
  [1, 'Como se faz uma casa?', ['Abrir os alicerces', 'Levantar as paredes', 'Pôr o telhado', 'Pintar a porta', ['Levar os móveis', 'cadeira']], 'Uma casa começa sempre por baixo.'], [1, 'Como se vendem tomates no mercado?', ['Colher os tomates', 'Lavar os tomates', 'Pô-los na cesta', ['Levá-los ao mercado', 'tomate'], 'Receber as moedas'], 'Quem planeia, vende melhor.'], [1, 'Como se faz um ovo cozido?', [['Buscar o ovo', 'ovo'], 'Pôr água na panela', 'Acender o lume', 'Esperar que ferva', 'Tirar a casca'], 'A casca tira-se só no fim.'],
  [2, 'Como nasce uma borboleta?', ['Um ovo numa folha', 'Uma lagarta com fome', 'Um casulo fechado', 'O casulo abre-se', ['A borboleta voa', 'borboleta']], 'Chama-se metamorfose.'], [2, 'Como chega o queijo à mesa?', [['A vaca come erva', 'vaca'], 'Tira-se o leite', 'O leite fica coalhado', 'Põe-se na forma', ['Corta-se à fatia', 'queijo']], 'Sem erva não há queijo!'], [2, 'Como se manda uma carta?', ['Pensar no que dizer', 'Escrever a carta', 'Pô-la no envelope', 'Colar o selo', 'Levá-la ao correio'], 'E depois é só esperar pela resposta.'],
];
