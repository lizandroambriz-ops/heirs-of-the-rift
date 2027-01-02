/* O que muda nas partes do 2D quando vêm para o 3D. Cada remendo tem de encontrar o seu sítio: se o 2D mudar, o montar.cjs avisa. */
exports.js = {
  /* depois do capítulo 30 os bandidos voltam a atacar a aldeia (entre o 21 e o 30 quem manda nos ataques é a saga) */
  '1e-vila.js': [["!(J.fechadas === CORACAO && !J.feitos.cerco) && !J.feitos.fim2;", "!(J.fechadas === CORACAO && !J.feitos.cerco) && (!J.feitos.fim2 || !!J.feitos.cap30);"]],
  /* durante um ataque ninguém diz que a vila está bonita */
  '8b-aldeia.js': [["ola({ p }) { if (!M.parado &&", "ola({ p }) { if (!M.parado && !M.raide &&"]],
  /* quem luta sozinho não lê «a tua equipa» */
  '8k-lugares.js': [["P.todos ? 'Ficaste de pé!'", "P.todos || !(P.nossos || []).length ? 'Ficaste de pé!'"]],
  '8d-niveis.js': [['return q ? `Ganha-se no nível', 'return PODERES[p] && PODERES[p].ilha ? MAGIAS3.ondeT(p) : PODERES[p] && PODERES[p].cap ? `Ganha-se na história, no capítulo ${PODERES[p].cap}.` : q ? `Ganha-se no nível'], ['J.equip.filter(Boolean).length > 2', 'J.equip.filter(Boolean).length > 4']],
  '7-historia.js': [['escolher a tua arma e três poderes.', 'escolher a tua arma e cinco poderes.'], ['Só podes levar uma arma e três poderes.', 'Só podes levar uma arma e cinco poderes.']],
  /* errar numa pergunta não magoa: ver site/tres/pergunta3.js */
  /* os capítulos depois do 20 e os dois poderes novos: ver saga3.js */
  '1h-livro.js': [['for (let n = 1; n <= 20; n++) if (capExiste', 'for (let n = 1; n < CAPITULOS.length; n++) if (capExiste']],
  '8l-livro.js': [['capAgora() || 21', 'capAgora() || 999'], ["'Os 20 capítulos'", "'Todos os capítulos'"], ['for (let c = 0; c < 5; c++) { let l = \'\'; for (let n = c * 4 + 1; n < c * 4 + 5; n++) {', 'for (let c = 0; c < 6; c++) { let l = \'\'; for (let n = c * 4 + 1; n < (c > 4 ? CAPITULOS.length : c * 4 + 5); n++) {'], ['<p class="mTit2">${NOMES_CAT[c]}</p>', '<p class="mTit2">${c > 4 ? \'A Vingança do Conde\' : NOMES_CAT[c]}</p>']],
  '2b-multidao.js': [['  if (p === \'sopro\') { q.sopro = 1.9', '  if (window.PODER9M) PODER9M(p, f, gr, q, vis);\n  if (p === \'sopro\') { q.sopro = 1.9']],
  '2-mundo.js': [['  if (p === \'sopro\') { L.sopro = 1.9', '  if (window.PODER9) PODER9(p, f, gr, L, perto);\n  if (p === \'sopro\') { L.sopro = 1.9'], ['const erra = (o, dano) =>', 'let erra = (o, dano) =>']],
  /* o mapa de Angola era pequeno: quando há poucas peças, ocupa o ecrã todo de lado a lado */
  '7d-jogos.js': [['parte: gr > 3 ? 0.55 : 0.62, maxK: 0.95', 'parte: [0.74, 0.68, 0.62, 0.6, 0.55][lim(gr, 0, 4)], maxK: 0.95']],
  /* havia contas com «-2 moedas» */
  /* e duas perguntas só se percebiam no meio da sua lição («destes nove países», «essa Convenção»): agora também saem noutros sítios */
  '1i-licoes.js': [['Como se chama a comunidade destes nove países?', 'Que comunidade junta os nove países que falam português?'], ['Até que idade és criança, para essa Convenção?', 'Até que idade és criança, na Convenção dos Direitos da Criança?'], ['const d = n(2, 5), q = n(3, 8), e2 = n(2, 9); return [`Juntas', 'const d = n(2, 5), q = n(3, 8), e2 = n(2, Math.min(9, d * q - 2)); return [`Juntas']],
  /* no 2D as sombras da memória ficam do lado de fora do anel e não atacam: aqui ficam lá dentro, como a história conta */
  /* o tempo da corrida chegava com o nome do acontecimento no lugar dos segundos: aparecia «NaN segundos!» */
  '2g-academia.js': [["diz('pistaFim', { t: P.t, bates: P.bates })", "diz('pistaFim', { seg: P.t, bates: P.bates })"]],
  '8j-capitulos.js': [['pistaFim({ t }) {', 'pistaFim({ seg: t }) {']],
  '2k-ultimos.js': [["{ mem: true, alerta: true, vidaMax: 3.2,", "{ mem: true, preso: true, alerta: true, vidaMax: 3.2,"]],
  '3i-herdeiros.js': [['const azrakh = (t, o) =>', 'let azrakh = (t, o) =>'], ['const darian = (t, o) =>', 'let darian = (t, o) =>'], ['const mira = (t, o) =>', 'let mira = (t, o) =>']],
  '3k-abismos.js': [['const espiao = (t, o) =>', 'let espiao = (t, o) =>'], ['const vigia = (t, o) =>', 'let vigia = (t, o) =>'], ['const malakar = (t, o) =>', 'let malakar = (t, o) =>']],
  '3l-reinos.js': [['const campeao = (t, o) =>', 'let campeao = (t, o) =>'], ['const cavaleiroN = (t, o) =>', 'let cavaleiroN = (t, o) =>']],
  '3m-ultimos.js': [['const sombraM = (t, o) =>', 'let sombraM = (t, o) =>'], ['const sombraG = (t, o) =>', 'let sombraG = (t, o) =>']],
  /* as cenas da história passam a ser filmadas num palco 3D: ver site/tres/cinema3.js */
  '4-cenario.js': [['const poe = (c, x, y, esc) =>', 'let poe = (c, x, y, esc) =>']],
  '5-cenas.js': [['const luzinhas = q =>', 'let luzinhas = q =>']],
  '5b-longe.js': [['const batatas = (q, x, y) =>', 'let batatas = (q, x, y) =>']],
  '5d-lugares.js': [['const portaCena = (q, x, y, k, acesos, t) =>', 'let portaCena = (q, x, y, k, acesos, t) =>'], ['const pedrasCaem = (q, t, n) =>', 'let pedrasCaem = (q, t, n) =>']],
  '5f-reinos.js': [['const F9torre = (X, Y, u, s) =>', 'let F9torre = (X, Y, u, s) =>']],
  '5g-ultimos.js': [['const ESPELHO_C = (q, t, dentro) =>', 'let ESPELHO_C = (q, t, dentro) =>']],
  '6b-voz.js': [["h: 'barao baraoS", "h: 'barao conde baraoS"], ["const CHAVE_VOZ = 'luis-e-as-fendas-voz';", "const CHAVE_VOZ = 'herdeiros-3d-voz';"], ["const semNomeV = (t, nome, vila, menina, dragoes) => {\n", "/* um herói ou uma aldeia que se chame «A» ou «Eu»: não se pode trocar essa palavra em todas as frases */\nconst COMUM9 = /^(\\p{L}|eu|tu|um|os|as|de|da|do|em|no|na|se|ou|ir|já|aí|ao|não|sim|que|com|por|uma|ele|ela|the|you|is|to|it)$/iu;\nconst semNomeV = (t, nome, vila, menina, dragoes) => {\n  t = t.replace(/\u2060/g, ''); if (nome && COMUM9.test(nome)) nome = ''; if (vila && COMUM9.test(vila)) vila = '';\n  if (/^(Chamo-me|My name is) Luís\\.?$/.test(t)) return t; /* no jogo dos pares esta frase está gravada inteira */\n"]],
  '7c-multidao.js': [['for (let k = 0; k < 3; k++) botaoPoder(k, Q', 'for (let k = 0; k < 5; k++) botaoPoder(k, Q'], ['const vista = () =>', 'let vista = () =>'], ['const emZ = (v, x, z) =>', 'let emZ = (v, x, z) =>']],
  /* no 3D há sempre uma muralha: antes da primeira paliçada, são as ruínas da antiga */
  '8i-vila.js': [["'Não há muralha: corre para as casas!'", "'A muralha está em ruínas: corre para as casas!'"]],
  '8f-dois.js': [['conta(GRAU_CONTA_2[+v]).txt', 'conta(GRAU_CONTA_2[+v], 1).txt'], /* o exemplo do jogo a dois é o do nível que se escolhe, e não o da idade de quem jogava sozinho */ ["CHAVE_2 = 'luis-e-as-fendas-dois'", "CHAVE_2 = 'herdeiros-3d-dois'"], ["at: 'f', es: 'g', p0: 'r', p1: 't' }", "at: 'f', es: 'g', sa: 'e', p0: 'r', p1: 't' }"], ["at: 'l', es: 'k', p0: 'o', p1: 'p' }];", "at: 'l', es: 'k', sa: 'i', p0: 'o', p1: 'p' }];"], ["<button class=\"po2 pa\" data-t=\"${tec(T9.p0)}\"", "<button class=\"sa2\" data-t=\"${tec(T9.sa)}\" aria-label=\"Saltar\"><svg viewBox=\"0 0 64 64\" aria-hidden=\"true\"><path d=\"M32 8 L52 30 H40 V44 H24 V30 H12 Z\" fill=\"#fff\" stroke=\"#1c1320\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M16 54 Q32 47 48 54\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg></button><button class=\"po2 pa\" data-t=\"${tec(T9.p0)}\""], ["bt('.es2', () => faz2(k, 'es'));", "bt('.es2', () => faz2(k, 'es')); bt('.sa2', () => faz2(k, 'sa'));"], ["comRival(P, () => { if (que === 'at') atacar();", "comRival(P, () => { if (que === 'sa') { if (!DOIS.online && window.SALTO9) SALTO9.saltar(); } else if (que === 'at') atacar();"], ["if (k9 === T9.es) faz2(l, 'es');", "if (k9 === T9.es) faz2(l, 'es'); if (k9 === T9.sa && !DOIS.online) faz2(l, 'sa');"], ["Botão grande: atacar. Bota: esquivar. Redondos: os teus poderes.", "Botão grande: atacar. Verde: saltar. Bota: esquivar. Redondos: os teus poderes."]],
  /* os dois ficam na praça: ver site/tres/praca3.js */
  '8g-online.js': [['R.sala = await R.rm.join(sal);', 'R.sala = PRACA3(R.rm, sal);']],
  /* a espada dos elementos (site/tres/espada3.js): o elemento aceso manda, e o nível dele soma ao golpe certeiro */
  '1-regras.js': [['equip: [null, null, null], corD', 'equip: [null, null, null, null, null], corD'], 
    ['const eficacia = (ataque, alvo, arma) => (', 'const eficacia = (ataque, alvo, arma) => { const q9 = eficacia0(ataque, alvo, arma); return arma && q9 > 1 && window.ESPADA3 ? q9 + ESPADA3.mais(ataque) : q9; }; const eficacia0 = (ataque, alvo, arma) => ('],
    ['const elemEspada = () => (', 'const elemEspada = () => (window.ESPADA3 && ESPADA3.el()) || ('],
  ],
  '8-jogo.js': [
    /* cinco poderes na barra, em vez de três; e a cor do dragão, igual no ar e na terra: ver ceu3.js */
    ['J = carrega(s); J.livro = s.livro || 0;', 'J = carrega(s); if (window.CORES3) CORES3.lugares(J); J.livro = s.livro || 0;'],
    ['for (let q = 0; q < 3; q++) botaoPoder(q, L.cds);', 'for (let q = 0; q < 5; q++) botaoPoder(q, L.cds);'],
    ["if (estado === 'jogo' && M && M.luis.dragao > 0) { botaoDragao(k); return; }", "if (estado === 'jogo' && M && M.luis.dragao > 0) { if (k > 2) { poeOculto('bP' + k, true); delete ultimo['pod' + k]; return; } botaoDragao(k); return; }"],
    ["const poderK = k => { if (pausado || conversa) return;", "const poderK = k => { if (pausado || conversa || (k > 2 && estado === 'jogo' && M && M.luis.dragao > 0)) return;"],
    ["if ('123'.includes(k)) poderK(+k - 1);", "if ('12345'.includes(k)) poderK(+k - 1);", 2],
    ["for (const k of [0, 1, 2]) botao('bP' + k", "for (const k of [0, 1, 2, 3, 4]) botao('bP' + k"],
    ["'Já está num dos teus três botões.'", "'Já está num dos teus botões.'"], ['Podes levar três poderes de cada vez.', 'Podes levar cinco poderes de cada vez.'],
    ['<p class="mTit">Três poderes</p>', '<p class="mTit">Cinco poderes</p>'], ['`Já levas três poderes!', '`Já levas cinco poderes!'], ['Levas uma arma e três poderes. Muda-os na mochila.', 'Levas uma arma e cinco poderes. Muda-os na mochila.'], ['Poderes: 1, 2 e 3.', 'Poderes: 1, 2, 3, 4 e 5.'],
    ["b.onclick = () => { J.corD = el; mau = false;", "b.onclick = () => { J.corD = el; if (J.voo3) J.voo3.c = ''; mau = false;"],
    ["${svgElem(el, 30)}</button>`).join('')}</span>`", "${svgElem(el, 30)}</button>`).join('')}</span>${window.CORES3 ? CORES3.html() : ''}`"],
    ["    for (const b of c.querySelectorAll('[data-c]'))", "    if (window.CORES3) CORES3.liga(c, x => { txt = x; mau = false; faz(); });\n    for (const b of c.querySelectorAll('[data-c]'))"],
    ['const qualEspada = () => ', 'const qualEspada = () => (window.ESPADA3 && ESPADA3.lam()) || '],
    ['function perguntaElem(i, depois) {', 'function perguntaElem(i, depois) { if (window.ESPADA3) { ESPADA3.pergunta(i, depois); return; }'],
    ['${ARMAS[a].texto}${textoElem(elemArma())}`; }', "${ARMAS[a].texto}${textoElem(elemArma())}${a === 'espada' && window.ESPADA3 ? ESPADA3.fichas() : ''}`; }"],
    ["for (const b of c.querySelectorAll('[data-a]')) { const a = b.dataset.a, ok", "if (window.ESPADA3) ESPADA3.ligaFichas(c, x => { txt = x; mau = false; faz(); }); for (const b of c.querySelectorAll('[data-a]')) { const a = b.dataset.a, ok"],
    /* o nome da espada vai no jogo guardado: ao abrir na outra língua, passa para essa língua (é pelo nome que se sabe de que fenda ela é) */
    ["const carrega = s => { const n = novoLuis(); s = JSON.parse(JSON.stringify(s));", "const ESPADAS9 = /*SD*/[['Espada', 'Sword'], ['Espada do Pai', \"Dad's Sword\"], ['Espada de Ferro', 'Iron Sword'], ['Espada de Gelo', 'Ice Sword'], ['Espada de Fogo', 'Fire Sword'], ['Espada do Rei', \"King's Sword\"], ['Espada das Marés', 'Sword of the Tides'], ['Espada do Trovão', 'Thunder Sword']]; let carrega = s => { const n = novoLuis(); s = JSON.parse(JSON.stringify(s)); if (s.espada) { const q9 = ESPADAS9.find(x => x.includes(s.espada.nome)); if (q9) s.espada.nome = q9[window.LINGUA9 === 'en' ? 1 : 0]; }"],
    ["'Anda com WASD ou com as setas.'}</li>", "'Anda com WASD ou com as setas.'}</li><li>${dedo ? 'Arrasta o dedo no lado direito para olhares à volta.' : 'Arrasta com o botão direito do rato, ou usa Z e X, para olhares à volta.'}</li>"],
    ["pincel = tela.getContext('2d', { alpha: false });", "pincel = tela.getContext('2d');"],
    ['const cenasAgora = () =>', 'let cenasAgora = () =>'],
    /* espaço salta (e fala, abre ou fecha, quando há alguma coisa para isso). Atacar é com o rato ou com J: ver salto3.js */
    ["if (k === ' ' || k === 'j') { ataque(true); segura = false;", "if (k === ' ' && window.SALTAR3 && M && !M.contexto) { SALTAR3(); return; } if (k === ' ' || k === 'j') { ataque(true); segura = false;"],
    ["'Ataca com espaço ou com o rato!'", "'Ataca com o rato ou com J!'"],
    ["'Ataca com espaço, J ou o rato.'}</li>", "'Ataca com o rato ou com J.'}</li><li>${dedo ? 'O botão verde salta. Carrega outra vez no ar para saltares mais alto.' : 'Salta com espaço. Outra vez no ar, e saltas mais alto.'} No ar, ataca para caíres com toda a força!</li><li>A espada gasta luz a lutar. Quando a luz acaba, o tempo pára: acerta nas respostas para a acenderes outra vez.</li>"], ['const treme = v =>', 'let treme = v =>'], ['const clareia = (v, cor)', 'let clareia = (v, cor)'], ['const anel = (x, y, r1', 'let anel = (x, y, r1'], ['const letreiro = (txt, x', 'let letreiro = (txt, x'], ['const enf = (tipo', 'let enf = (tipo'],
    ["const CHAVE = 'luis-e-as-fendas-2', CHAVE_1 = 'luis-e-as-fendas-1', CHAVE_REC = 'luis-e-as-fendas-recorde-2', CHAVE_SOM = 'luis-e-as-fendas-som';", "const CHAVE = 'herdeiros-3d-2', CHAVE_1 = 'herdeiros-3d-0', CHAVE_REC = 'herdeiros-3d-recorde', CHAVE_SOM = 'herdeiros-3d-som';"],
    ['const guarda = () => { if (!DOIS) poeCaixa(CHAVE, J); };', 'let guarda = () => { if (!DOIS) poeCaixa(CHAVE, J); };'],
    ["tela.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca();", "tela.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); if (window.TOQUE3 && TOQUE3('baixo', ev)) return;"],
    ["tela.addEventListener('pointermove', ev => {", "tela.addEventListener('pointermove', ev => { if (window.TOQUE3 && TOQUE3('move', ev)) return;"],
    ["tela.addEventListener(n, ev => { if (V9) dedoM(ev, 'cima');", "tela.addEventListener(n, ev => { if (window.TOQUE3) TOQUE3('cima', ev); if (V9) dedoM(ev, 'cima');"],
    /* a pausa só tem o que se usa muito; o resto está nas definições (site/tres/opcoes3.js) */
    ["bts.push([Som.ligado ? 'Desligar o som' : 'Ligar o som', () => { mudaSom(); fecha(); pausado = false; cartaPausa(); }, 'outro']);", "bts.push(['Definições', () => { DEFS3(() => { pausado = false; cartaPausa(); }); }, multi || M.i >= 0 ? 'outro' : 'outro meio longoB']);"],
    ["if (Voz.ha) bts.push([Voz.quer ? 'Leitura em voz alta: sim' : 'Leitura em voz alta: não', () => { fecha(); cartaVoz(() => { pausado = false; cartaPausa(); }); }, 'outro']);", ""],
    ["function cartaAjuda() { abre(", "function cartaAjuda(volta9) { abre("], ["botoes: [['Percebi', fecha]] }); }\nfunction mudaSom", "botoes: [['Percebi', () => { fecha(); if (typeof volta9 === 'function') volta9(); }]] }); }\nfunction mudaSom"],
    ["$('bComeca').textContent = tem ? 'Continuar' : 'Começar';", "$('bComeca').textContent = tem ? 'Continuar' : 'Jogar';"],
    // a pausa em pares, para caber no ecrã (como na versão 15 do 2D)
    ["if (M.i >= 0) bts.push(['Voltar à vila', sai(vaiVila), 'outro']); bts.push(['Sair para o início', sai(vaiCapa), 'outro']);", "{ const par = 'outro meio longoB'; if (M.i >= 0) bts.push(['Voltar à vila', sai(vaiVila), par]); bts.push(['Sair', sai(vaiCapa), par]); }"],
    ["bts.push(['Os meus níveis', sai(() => cartaNiveis()), 'outro'], ['Mochila', sai(() => { pausado = true; cartaMochila(() => { pausado = false; if (M) M.parado = null; }); }), 'outro']);", "bts.push(['Os meus níveis', sai(() => cartaNiveis()), 'outro meio longoB'], ['Mochila', sai(() => { pausado = true; cartaMochila(() => { pausado = false; if (M) M.parado = null; }); }), 'outro meio longoB']);"],
    ["b.onclick = () => { Som.toca('toque'); fn(); }; cx.append(b); }\n", "b.onclick = () => { Som.toca('toque'); fn(); }; cx.append(b); } if (cx.children.length > 5) cx.classList.add('muitos');\n"],
    ["if (estado === 'capa') capa(relogio); else", "if (estado === 'capa') { if (window.CAPA3) CAPA3(pausado ? 0 : dt); else capa(relogio); } else"],
    ['  const postas = [];\n', '  if (window.SETAS3) { SETAS3(alvos); return; }\n  const postas = [];\n'],
    ["requestAnimationFrame(a => { antes = a; quadro(a); });", "window.COMECA3 = () => requestAnimationFrame(a => { antes = a; quadro(a); });"],
  ],
};
exports.corpo = [
  /* o ecrã inicial só tem o nome do jogo e um botão; o que lá estava a mais fica escondido e chama-se das definições (site/tres/opcoes3.js) */
  ['<section id="capa">\n  <h1 id="capaT">Os Herdeiros das Fendas</h1>\n  <p id="capaS">Força e Saber</p><p id="capaQ" hidden></p>\n  <div class="linha dupla"><button class="bt" id="bComeca">Começar</button><button class="bt outro" id="bDois">Jogar a dois</button></div>\n', '<section id="capa">\n  <div id="capaC"><div id="bLing" role="group" aria-label="Língua" hidden></div><button id="bDefs" aria-label="Definições"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6v7M24 35v7M6 24h7M35 24h7M11.3 11.3l5 5M31.7 31.7l5 5M36.7 11.3l-5 5M16.3 31.7l-5 5" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="24" r="10.5" fill="none" stroke="#fff" stroke-width="6.5"/></svg></button></div>\n  <h1 id="capaT">Os Herdeiros das Fendas</h1>\n  <button class="bt" id="bComeca">Jogar</button><div id="capaL" hidden></div><p id="capaQ" hidden></p>\n  <div id="capaV" hidden><p id="capaS">Força e Saber</p><div class="linha dupla"><button class="bt outro" id="bDois">Jogar a dois</button></div>\n'],
  ['<button id="bP2" class="pod" data-t="3" aria-label="Poder 3" hidden><canvas width="116" height="116"></canvas><span></span></button>', '<button id="bP2" class="pod" data-t="3" aria-label="Poder 3" hidden><canvas width="116" height="116"></canvas><span></span></button><button id="bP3" class="pod" data-t="4" aria-label="Poder 4" hidden><canvas width="116" height="116"></canvas><span></span></button><button id="bP4" class="pod" data-t="5" aria-label="Poder 5" hidden><canvas width="116" height="116"></canvas><span></span></button>'],
  ['<claude-share></claude-share></div>\n</section>', '<claude-share></claude-share></div></div>\n</section>'],
  ['<button id="bAtaca" data-t="Espaço" aria-label="Atacar">', '<button id="bAtaca" data-t="Rato ou J" aria-label="Atacar">'], ['<button id="bEsquiva" data-t="Shift" aria-label="Esquivar">', '<button id="bSaltar" data-t="Espaço" aria-label="Saltar"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 L52 30 H40 V44 H24 V30 H12 Z" fill="#fff" stroke="#1c1320" stroke-width="4" stroke-linejoin="round"/><path d="M16 54 Q32 47 48 54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></button>\n    <button id="bEsquiva" data-t="Shift" aria-label="Esquivar">'], ['<button class="fio" id="bSom1">Som: ligado</button>', '<button class="fio" id="bSom1">Som: ligado</button><button class="fio" id="bConta" hidden>Outros jogos</button>'], ['<canvas id="tela" role="img" aria-label="O jogo: Os Herdeiros das Fendas"></canvas>', '<canvas id="mundo3" aria-hidden="true"></canvas>\n<canvas id="tela" role="img" aria-label="O jogo: Os Herdeiros das Fendas, em 3D"></canvas>']];

/* ---------- Etapa 1 (2-1-2027): 21 enganos que se ensinavam como certos ----------
   A tradução inglesa destas frases está no fim de idioma/en/22.txt, e os enganos que só havia em inglês estão no fim de idioma/remendos_en.cjs */
const junta9 = (p, l) => { exports.js[p] = (exports.js[p] || []).concat(l); };
junta9('1i-licoes.js', [
  ['porque sim=because', 'porque=because'],
  ['e depois mais ${x}. Quantos quilómetros são?', 'e depois mais ${x} quilómetros. Quantos são ao todo?'],
  /* «Uma cesta tem 3 maçãs. Quantas são ao todo, em 4?» */
  ["const PORDEZ = [['Um pinguim', 'peixe', 'peixes'], ['Uma cesta', 'maca', 'maçãs'], ['Um ninho', 'ovo', 'ovos'], ['Um saco', 'laranja', 'laranjas'], ['Uma árvore', 'banana', 'bananas']];", "const PORDEZ = [['caixa', 'peixe', 'peixes', 'caixas'], ['cesta', 'maca', 'maçãs', 'cestas'], ['ninho', 'ovo', 'ovos', 'ninhos'], ['saco', 'laranja', 'laranjas', 'sacos'], ['árvore', 'banana', 'bananas', 'árvores']];"],
  ["const [q, f, p] = escolhe(PORDEZ);", "const [q, f, p, qs] = escolhe(PORDEZ);"],
  ["`${q} tem ${a} ${p}. Quantas são ao todo, em ${b}?`.replace('Quantas são', p.endsWith('as') || p.endsWith('ãs') ? 'Quantas são' : 'Quantos são')", "`Cada ${q} tem ${a} ${p}. ${p.endsWith('as') || p.endsWith('ãs') ? 'Quantas' : 'Quantos'} há em ${b} ${qs}?`"],
  ['Quantas moedas valem ao todo?', 'Quanto valem ao todo?'],
  ['mas o barco dele chegou.', 'mas um dos seus cinco barcos chegou.'],
  ['De que reino foi líder Kimpa Vita?', 'Em que reino viveu Kimpa Vita?'],
  ['`${c} centenas, ${d} dezenas e ${u} unidades.`', "`${um9(c, 'centena')}, ${um9(d, 'dezena')} e ${um9(u, 'unidade')}.`"],
  ['`${m} milhares, ${c} centenas e ${d} dezenas: ${numero(v)}.`', "`${um9(m, 'milhar')}, ${um9(c, 'centena')} e ${um9(d, 'dezena')}: ${numero(v)}.`"],
  ['MAT[6] = gr => tabuadaL([2, 5, 10], gr);', "const um9 = (n, w) => `${n} ${n === 1 ? w : w.endsWith('r') ? w + 'es' : w + 's'}`;\nMAT[6] = gr => tabuadaL([2, 5, 10], gr);"],
  ['Até ${n + r} faltam ${r}.`', "Até ${n + r} ${r === 1 ? 'falta' : 'faltam'} ${r}.`"],
  ['juntas dois zeros: ${numero(n * 100)}.', 'cada algarismo anda duas casas para a esquerda. ${numero(n * 100)}.'],
]);
junta9('1c-longe.js', [["'O animal mais rápido', 'Chita'", "'O animal mais rápido em terra', 'Chita'"]]);
junta9('1g-perguntas.js', [["'Palanca-negra', ['Zebra'", "'Palanca-negra-gigante', ['Zebra'"]]);
/* o relógio do chão e o caminho às escuras seguem a idade das perguntas que servem a quem joga, e não o nível */
junta9('2i-lugares.js', [
  ["gr = grauLicao(8, 'matematica'), ms = [[0, 30], [0, 15, 30], [15, 30, 10, 20, 5]][gr];", "D9 = window.MEDIDA3 && MEDIDA3.mede() ? MEDIDA3.degrau('matematica') : -1, gr = D9 < 0 ? grauLicao(8, 'matematica') : lim(D9 - 1, 0, 2), ms = D9 === 0 ? [0] : [[0, 30], [0, 15, 30], [15, 30, 10, 20, 5]][gr];"],
  ["fazCaminho(grauLicao(8, 'ingles'))", "fazCaminho(window.MEDIDA3 && MEDIDA3.mede() ? lim(MEDIDA3.degrau('ingles') - 1, 0, 2) : grauLicao(8, 'ingles'))"],["'Go up!'", "'Go straight on!'"], ["'Vai para cima!'", "'Segue em frente!'"]]);
junta9('7d-jogos.js', [['A rainha Nzinga', 'A rainha Njinga']]);
junta9('7i-licoes.js', [
  ["'Um casulo fechado', 'O casulo abre-se'", "'Uma crisálida fechada', 'A crisálida abre-se'"],
  ["'Abrir a torneira', 'Pôr sabão', 'Esfregar bem', 'Secar na toalha'", "'Molhar as mãos', 'Esfregar com sabão', 'Passar por água', 'Secar na toalha'"],
  ["'Pôr água na panela', 'Acender o lume', 'Esperar que ferva', 'Tirar a casca'", "'Pô-lo na panela com água', 'Acender o lume', 'Esperar que coza', 'Tirar a casca'"],
]);

/* ---------- Etapa 1: um começo mais leve. Das cinco provas da Academia escolhem-se três ----------
   Quem já tinha três ou mais feitas passa logo ao Boneco de Pau. Quem não escolhe o inglês conhece a Mira na mesma, antes do Boneco */
junta9('1f-capitulos.js', [["faltaBoneco = () => provasN() >= PROVAS_E.length && !J.feitos.azrakh;", "PRECISA_E = 3, faltaBoneco = () => provasN() >= PRECISA_E && !J.feitos.azrakh;"]]);
junta9('7g-capitulos.js', [
  ['O exame de entrada tem cinco provas. Podes fazê-las pela ordem que quiseres.', 'Há cinco provas de entrada. Escolhe três, as que quiseres!'],
  ['Cinco provas feitas! Falta a última: o Boneco de Pau.', 'Três provas feitas! Falta a última: o Boneco de Pau.'],
]);
junta9('8l-livro.js', [['{N} passou cinco provas e conheceu', '{N} passou as provas e conheceu']]);
junta9('8j-capitulos.js', [
  ['de 5 provas. Segue as setas!', 'de 3 provas. Segue as setas!'],
  ['Cinco provas, pela ordem que quiseres. As setas mostram onde são!', 'Escolhe três provas! As setas mostram onde são.'],
  ["if (n > 4 && !J.feitos.azrakh) quandoDer(() => fala(GUIAO.boneco, () => dica('Vai até ao meio da arena para lutares com o Boneco de Pau!', 6)), 1); else if (!J.feitos.azrakh) dica(n === 4 ? 'Já só falta uma prova!' : `Já fizeste ${n} de 5 provas.`, 4);",
    "if (n === PRECISA_E && !J.feitos.azrakh) { ganha('forca', 60); guarda(); const boneco9 = () => fala(GUIAO.boneco, () => dica('Vai até ao meio da arena para lutares com o Boneco de Pau!', 6)); quandoDer(() => { if (J.feitos.miraVi) boneco9(); else fala(GUIAO.miraChega, () => { cumpre('miraVi'); quandoDer(boneco9, 1); }, 'barco'); }, 1); } else if (!J.feitos.azrakh) dica(n > PRECISA_E ? 'O Boneco de Pau espera por ti, no meio da arena!' : n === PRECISA_E - 1 ? 'Já só falta uma prova!' : `Já fizeste ${n} de 3 provas.`, 4);"],
  ['`Exame ${provasN()}/5`', '`Exame ${provasN()}/3`'],
]);

/* ---------- Etapa 2: entre uma resposta certa e a pergunta seguinte pode ver-se o que ela fez (a muralha do capítulo 22) ---------- */
junta9('7b-enigmas.js', [
  ['const segue9 = () => { if (!vale()) return; q.feita = false; if (q.ronda >= q.rondas) fimE(true); else novaRondaE(true); }', 'const vai9 = () => { if (!vale()) return; q.feita = false; if (q.ronda >= q.rondas) fimE(true); else novaRondaE(true); }, segue9 = () => { if (!vale()) return; if (q.op && q.op.entre) q.op.entre(vai9); else vai9(); }'],
]);

/* ---------- Etapa 3: nenhum golpe tira mais de 45 % da vida, e o segundo de dois golpes seguidos também avisa (luta3.js) ---------- */
junta9('2-mundo.js', [
  ["const v = Math.max(1, Math.round(dano * folga * (gi ? 0.5 : 1) * (L.efeito.pedra > 0 ? 0.5 : 1) * murroAqui() * (m ? pesoDano(m.nivel, m.chefao || chefao(m)) : 1) * dif().dano * (m && m.elite ? 1.15 : 1) * ((m && m.murro) || 1)));", "const v = Math.min(window.TETO9 ? TETO9() : 1e9, Math.max(1, Math.round(dano * folga * (gi ? 0.5 : 1) * (L.efeito.pedra > 0 ? 0.5 : 1) * murroAqui() * (m ? pesoDano(m.nivel, m.chefao || chefao(m)) : 1) * dif().dano * (m && m.elite ? 1.15 : 1) * ((m && m.murro) || 1))));"],
  ['a.dur = G.prep * 0.6 / m.ritmo; return; }', 'a.dur = window.AVISO2 ? AVISO2(G.prep * 0.6 / m.ritmo, m) : G.prep * 0.6 / m.ritmo; return; }'],
]);
