/* Uma criança a fingir, dentro da página do jogo. Não é uma criança a sério: é um modelo, com contas à vista.
   Serve para comparar maneiras de afinar o jogo e para achar sítios onde se fica preso, perdido ou aborrecido.
     sabe    a probabilidade de acertar numa pergunta, pela idade e pela dificuldade dela
     pensa   quanto tempo leva a ler e a responder
     gosto   0 a 100: sobe com luta, vitórias, novidades e respostas certas; desce com esperas, repetição, derrotas e coisas difíceis de mais
     útil    uma pergunta útil é a que nem é fácil nem difícil de mais para ela (60 a 95 % de acerto)                                          */
(() => {
  const P = window.PERFIL, I = P.idade, sig = x => 1 / (1 + Math.exp(-x)), lm = (v, a, b) => Math.max(a, Math.min(b, v)), T9 = I - 8;
  /* leitura (palavras por minuto): a metade das crianças de cada ano, segundo Hasbrouck e Tindal (2017); aos 5 anos ainda não lê */
  const WPM = lm(({ 5: 0, 6: 25, 7: 60, 8: 100, 9: 112, 10: 133, 11: 146, 12: 150 })[I] * (1 + P.ler * 0.3), 0, 220), le = WPM >= 40 || !P.voz;
  /* tempo de reação: 465 ms aos 5 anos, a descer em linha reta num gráfico log-log até 190 ms aos 15; num jogo soma-se a escolha */
  const RT = 0.465 * Math.pow(I / 5, Math.log(190 / 465) / Math.log(3)) + 0.12;
  const GOSTA = { acao: [1.35, 0.7, 0.9, 0.7], impaciente: [1.2, 0.75, 1, 0.5], curiosa: [0.95, 1, 1.45, 1], pensa: [0.85, 1.5, 1, 1], historias: [0.85, 0.95, 1.2, 1.5], cuidadosa: [0.8, 1.05, 1.1, 1.1], competitivo: [1.25, 1, 0.95, 0.75] }[P.jeito], [gL, gA, gN, gH] = GOSTA, pac = { acao: 0.75, impaciente: 0.55, curiosa: 1.05, pensa: 1.3, historias: 1.4, cuidadosa: 1.1, competitivo: 0.85 }[P.jeito];
  const ATEN = ({ 5: 11, 6: 13, 7: 16, 8: 19, 9: 22, 10: 25, 11: 28, 12: 31 })[I];      // minutos até começar a cansar-se
  const C = window.CRI = { gosto: 66, t: 0, saiu: null, pensa: 0, eventos: [], linha: [], q: [], uteis: 0, dificeis: 0, faceis: 0, certas: 0, erradas: 0, seguidas: 0, mal: 0, mortes: 0, ultMorte: -999, vitorias: 0, golpes: 0, cat: '', catT: 0, tempo: {}, baixo: 0, exp: {}, ganho: { matematica: 0, ingles: 0, cultura: 0, logica: 0 }, lugares: {}, maxParado: 0, nada: 0, cartas: {}, aldeia: { acao: 0.22, impaciente: 0.12, curiosa: 0.85, pensa: 0.5, historias: 0.65, cuidadosa: 0.6, competitivo: 0.35 }[P.jeito], fe: 0, min: 66, minT: 0, WPM, RT, porque: {} };
  const PREMIO = /^(Escolhe uma carta|Poder novo|Arma nova|Ganhaste|Missão cumprida|Baú aberto|Chegou uma prenda|Capítulo \d+ feito|Amigo novo|Presente)/;
  const muda = (d, porque) => { C.gosto = lm(C.gosto + d, 0, 100); C.porque[porque] = (C.porque[porque] || 0) + d; }, ev = (n, x) => C.eventos.push([Math.round(C.t), n, x === undefined ? '' : x]); C.ev = ev; C.muda = muda;

  /* ---------- Que idade pede uma pergunta ----------
     (revisto por quem avaliou) A idade vem do texto da pergunta e não do que o jogo diz dela, e leva um erro à sorte, sempre o mesmo para o mesmo texto
     (uns 6 meses para cima ou para baixo): assim o modelo não concorda sempre com as idades escritas no jogo. Antes, a cultura geral e o inglês dos capítulos
     só olhavam para o grau, e uma pergunta do capítulo 18 valia o mesmo que uma do capítulo 5. Vale para o jogo de antes e para o novo. */
  const marca9 = s => { let a = 2166136261; for (const c of String(s)) a = Math.imul(a ^ c.charCodeAt(0), 16777619); a ^= a >>> 15; return ((a >>> 0) % 10007) / 10007; }, erro9 = s => { const u = Math.max(0.002, marca9(s)), v = marca9(s + '#'); return Math.max(-1.1, Math.min(1.1, 0.5 * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * v))); };
  const conta9 = tx => { const n = (tx.match(/\d+/g) || []).map(Number), m = Math.max(...n, 0); let r;
    if (/^\s*(\d+) − (\d+)\s*(= \?)?\s*$/.test(tx) && n[0] < n[1]) return 12.4; if (/× \? \+/.test(tx)) return 12; if (/²|%/.test(tx)) return 11.6; if (/\d+\/\d+ de/.test(tx)) return /^1\//.test(tx) ? 10.2 : 11.2; if (/metade/.test(tx)) return 8.6; if (/\(/.test(tx)) return 10.2;
    if (/×/.test(tx) && /[+−]/.test(tx)) return 9.7; if (/×/.test(tx)) { const [a, b] = n; return /\?/.test(tx) && /=/.test(tx) ? 9.2 : a > 10 && b > 10 ? 11.2 : m > 10 ? 10 : a <= 5 && b <= 5 ? 7.6 : 8.6; } if (/÷/.test(tx)) return m > 100 ? 10.6 : /\+/.test(tx) ? 9.8 : 9.2;
    if (/−/.test(tx)) return m <= 5 ? 5.0 : m <= 10 ? 5.8 : m <= 20 ? 6.9 : m <= 50 ? 8.1 : m <= 100 ? 8.7 : 9.6; if (/\+/.test(tx)) { r = n.reduce((a, b) => a + b, 0); return r <= 5 ? 4.6 : r <= 10 ? 5.3 : r <= 20 ? 6.3 : r <= 50 ? 7.6 : r <= 100 ? 8.2 : 9.2; } return 8; };
  const EN = new Map(); PALAVRAS_EN.forEach((l, i) => l.forEach(([a, b]) => { EN.set(a, i); EN.set(b, i); }));
  const ingles9 = tx => { const m = /«([^»]+)»/.exec(tx); let i = m && EN.has(m[1]) ? EN.get(m[1]) : null; if (i === null) for (const w of String(tx).toLowerCase().split(/[^a-zà-ÿ]+/)) if (EN.has(w)) i = i === null ? EN.get(w) : Math.min(i, EN.get(w)); return i === null ? 8.4 : [6.6, 7.5, 8.3, 9.1, 10.5][i]; };
  /* o que se aprende em cada tema, por capítulo e por grau (1.º ciclo e 2.º ciclo em Portugal) */
  const T_C = { 5: [7.0, 8.0, 9.4], 6: [7.4, 8.6, 9.8], 7: [7.4, 8.6, 10.0], 8: [8.4, 9.8, 11.0], 9: [8.0, 9.6, 11.2], 10: [6.8, 9.0, 10.4], 11: [9.0, 10.8, 12.0], 12: [6.4, 8.8, 10.4], 13: [8.4, 9.4, 11.0], 14: [7.8, 9.4, 10.8], 15: [7.0, 9.0, 10.8], 16: [8.0, 9.4, 10.8], 17: [6.2, 8.8, 11.2], 18: [9.6, 10.8, 12.2], 19: [6.6, 9.4, 11.6] }, T_I = { 5: [7.2, 8.4, 9.6], 6: [7.4, 8.6, 9.6], 7: [7.8, 9.0, 10.0], 8: [8.0, 9.2, 10.4], 9: [8.0, 9.4, 10.5], 10: [8.0, 9.2, 10.4], 11: [8.0, 9.4, 10.8], 12: [7.6, 9.0, 10.7], 13: [7.8, 9.2, 10.4], 14: [7.8, 9.2, 10.6], 15: [8.2, 9.4, 10.6], 16: [8.6, 9.7, 10.8], 17: [8.6, 9.6, 10.8], 18: [8.2, 10.5, 11.8], 19: [8.8, 10.4, 11.8] }, T_M = { 5: [5.2, 5.7, 8.4], 8: [7.2, 8.2, 8.9], 11: [8.5, 9.6, 10.5], 12: [7.3, 9.2, 10.2], 13: [8.0, 9.0, 9.8], 14: [9.4, 10.0, 11.4], 15: [7.8, 10.2, 11.2], 16: [9.0, 10.8, 11.2], 17: [7.5, 9.2, 11.2], 18: [8.8, 10.4, 11.0], 20: [8.6, 10.2, 10.9] };
  const n9 = s => String(s).toLowerCase().replace(/[\u2060«»?!.,…:]/g, '').replace(/\s+/g, ' ').trim(), CUL = new Map(), ING = new Map(), poeM = (m, k, b) => { k = n9(k); if (k && (!m.has(k) || m.get(k) > b)) m.set(k, b); };
  for (const n in T_C) for (const q of SAB[n]) poeM(CUL, q[1], T_C[n][q[0]]); MUNDO_C.forEach((l, g) => l.forEach(q => poeM(CUL, q[0], 6.7 + 0.95 * g))); PERGUNTAS.forEach(q => poeM(CUL, q[1], [5.9, 7.4, 8.8, 10.2][q[0]])); for (const [l, a] of [[OFICIOS, [5.3]], [OFICIOS_2, [5.3, 6.7, 7.6]], [ESTACOES, [6.6, 7.6, 8.4]], [NATUREZA, [7.2, 8.2, 9.6]], [DESPORTOS, [7.4, 8.4, 9.4]]]) l.forEach(q => poeM(CUL, q[1], a[q[0]]));
  for (const n in T_I) { PAL[n].forEach((l, g) => l.forEach(q => { poeM(ING, q[0], T_I[n][g]); poeM(ING, q[1], T_I[n][g]); })); (FRA[n] || []).forEach(q => poeM(ING, q[1], T_I[n][q[0]] + 0.2)); (RES[n] || []).forEach(q => poeM(ING, q[1], [8.8, 9.9, 11][q[0]])); } RES[20].forEach(q => poeM(ING, q[1], [8.8, 10.2, 11.6][q[0]])); PASSADO.forEach(q => poeM(ING, q[1], [10, 10.8, 11.6][q[0]])); TEXTOS_EN.forEach(q => poeM(ING, q[2], [9.2, 10.6, 11.8][q[0]])); CUMPRIMENTOS.forEach(q => poeM(ING, q[0], 6.2)); CORES_BIA.forEach(q => poeM(ING, q[0], 5.9)); ORDENS_EN.forEach(q => poeM(ING, q[0], 6.6)); ORDENS_EN2.forEach(q => poeM(ING, q[0], 8.4)); PALAVRAS_EN.forEach((l, i) => l.forEach(q => { poeM(ING, q[0], [6.6, 7.5, 8.3, 9.1, 10.5][i]); poeM(ING, q[1], [6.6, 7.5, 8.3, 9.1, 10.5][i]); }));
  /* uma sequência de números: conta o passo e se ele muda */
  const fila9 = tx => { const l = (tx.match(/\d+/g) || []).map(Number); if (l.length < 4) return 8; const d = [l[1] - l[0], l[2] - l[1], l[3] - l[2]], p = Math.abs(d[0]); if (d[0] === d[1] && d[1] === d[2]) return d[0] > 0 ? (p === 1 ? (l[3] <= 9 ? 4.8 : 5.5) : p === 2 ? 6.4 : p === 10 ? 6.8 : p === 5 && l[0] % 5 === 0 ? 6.8 : p < 5 ? 7.9 : p < 8 ? 8.5 : 9) : p === 1 ? 5.9 : p === 2 ? 7.3 : p < 6 ? 8.4 : 9; return l[1] === 2 * l[0] && l[2] === 2 * l[1] ? 8.7 : 9.3; };
  const palavras9 = tx => { const m = /«([^»]+)»/.exec(tx); return ING.get(n9(m ? m[1] : tx)); };
  C.idadeDe = (h, tx, grau) => { const b = h === 'matematica' ? conta9(tx) : h === 'ingles' ? (palavras9(tx) || ingles9(tx)) : h === 'cultura' ? (CUL.get(n9(tx)) || 5.3 + (grau || 0) * 0.95) : fila9(tx); return b + erro9(tx); };
  /* os enigmas de construir e as lições com figuras: a idade em que a maior parte das crianças os faz sem ajuda (grau 0) */
  const TIPO = { quebra: 4.2, pares: 4.6, sumiu: 5, intruso: 5.2, labirinto: 5, sombra: 5, pecas: 5.6, padrao: 6.2, canos: 6.6, caminho: 6.6, ordena: 6.6, programa: 6.8, blocos: 7, relogio: 7, sequencia: 7.2, piramide: 7.2, letras: 7.2, equipa: 7.2, sudoku: 7.4, hanoi: 7.6, troco: 7.6, adivinha: 7.6, kiela: 7.6, balanca: 7.8, deslizar: 7.8, detetive: 7.8, suspeitos: 7.8, luzes: 8, cofre: 8, alvo: 8.2, cifra: 8.2, mentira: 8.2, bandeiras: 8.2, provincias: 8.4, fracoes: 8.6, mapa: 8.6 };
  const LICAO9 = { 'A colheita da Avó': 4.9, 'Quem faz o quê?': 5.3, 'Inglês com a Bia': 6.5, 'Dias, meses e estações': 6.9, 'Conversa com a Mira': 7.2 };
  /* uma lição: lê-se a pergunta (eTexto) e o que está por cima das respostas. Num enigma com ajuda, a peça seguinte brilha: é só seguir */
  C.idadeE = (q, h, tx) => {
    if (q.guia) return I - 2.4; const g = Math.max(0, q.grau); if (q.tipo !== 'aula') return TIPO[q.tipo] ? TIPO[q.tipo] + g : C.idadeDe(h, tx, g + 1);
    const diz = $('eTexto').textContent, h9 = MEDE9(q, h), fig = document.querySelectorAll('#eMesa .gruposE canvas').length, e = erro9(diz + tx);
    if (h9 === 'matematica') { if (fig) return (fig <= 5 ? 4.7 : fig <= 7 ? 5.1 : fig <= 10 ? 5.7 : 6.2) + e; if (document.querySelector('#eMesa .dezE')) return conta9(tx) - 0.4 + e; if (/\d\s*[+−×÷%²]|\/\d|metade/.test(tx)) return conta9(tx) + e; const n = Object.keys(TEMA_C).find(k => TEMA_C[k][0] === q.op.titulo); return (n && T_M[n] ? T_M[n][Math.min(2, Math.max(0, q.g || 0))] : 8.4) + e; }
    if (h9 === 'ingles') { if (fig) return 5.9 + e; const cor = document.querySelector('#eMesa .corE'), f9 = document.querySelectorAll('#eMesa .opsE.figuras canvas').length, b = palavras9(tx) || palavras9(diz) || (/anos (tem|faz)/.test(diz) ? 7.4 : /Mira|nome/.test(diz) ? 7.2 : 8.4); return (cor ? 5.8 : f9 && !/ordem/.test(diz) ? 5.1 : b) + e; }
    if (h9 === 'cultura') { if (/^Que dia vem/.test(diz)) return 6.7 + e; if (/^Que mês vem/.test(diz)) return 7.2 + e; return (CUL.get(n9(diz)) || (document.querySelector('#eMesa .opsE.figuras canvas') ? 5 : 7.6)) + e; } return C.idadeDe(h, tx, g + 1);
  };
  const MEDE9 = (q, h) => h;
  const sei = h => I + ({ matematica: P.mate, ingles: P.ing, cultura: P.cult, logica: P.log }[h] || 0) + C.ganho[h] * 0.035;
  /* uma pergunta já vista lembra-se melhor (com a resposta certa mostrada) */
  C.prob = (h, b, chave, op = 4) => { const x = C.exp[chave] || 0, p0 = 1 / op, p = p0 + (1 - p0) * sig(1.5 * (sei(h) - b) + 0.1); return lm(p + (1 - p) * (1 - Math.pow(0.62, x)), 0, 0.985); };
  C.tempoP = (h, b, tx) => { const pal = String(tx).split(/\s+/).length, ler = WPM > 20 ? pal / WPM * 60 : pal / 2.5; return lm((1.5 + 1.15 * Math.max(0, b - sei(h) + 1.4)) * (1.3 - 0.05 * (I - 5)) + ler, 1.1, 15) / (pac < 0.8 ? 1.35 : 1); };
  /* responde: devolve se acerta, regista e espera o tempo de pensar */
  C.responde = (h, tx, grau, op = 4) => { const b = C.idadeDe(h, tx, grau), k = h + '|' + String(tx).replace(/\d+ (\+|×) \d+/, m => m), p = C.prob(h, b, k, op), certo = Math.random() < p; C.pensa = Math.max(C.pensa, C.tempoP(h, b, tx)); C.ultima = { h, b, p, certo, k, tx: String(tx).slice(0, 60) }; return certo; };
  const util = p => (p < 0.6 ? 'dificeis' : p > 0.95 ? 'faceis' : 'uteis'), zona = p => Math.exp(-Math.pow((p - 0.82) / 0.17, 2));
  C.fez = (h, certo, p, b, k) => {      // depois de cada resposta
    if (!p) p = 0.75; C[util(p)]++; C[certo ? 'certas' : 'erradas']++; const z = zona(p); C.ganho[h] = (C.ganho[h] || 0) + z * (certo ? 1 : 0.55); if (k) C.exp[k] = (C.exp[k] || 0) + 1; C.q.push([Math.round(C.t), h, +(b || 0).toFixed(1), +p.toFixed(2), certo ? 1 : 0]);
    if (certo) { C.mal = 0; C.seguidas++; muda((p > 0.95 ? (C.seguidas > 7 ? -0.35 : 0.35) : 1.25 + (1 - p) * 1.6) * gA, p > 0.95 ? 'perguntas fáceis' : 'acertar'); } else { C.seguidas = 0; C.mal++; muda(-(C.mal === 1 ? 1.1 : C.mal === 2 ? 2.4 : 3.8) * (2 - Math.min(1.4, pac)), C.mal > 1 ? 'errar várias seguidas' : 'errar'); if (C.mal === 3) ev('três erradas seguidas', [h, C.ultima && C.ultima.tx]); }
  };
  /* tudo o que o jogo dá por certo ou errado passa por aqui */
  { const a0 = acertou; acertou = (h, x, y) => { const u = C.ultima && C.ultima.h === (h || 'logica') ? C.ultima : null; C.fez(h || 'logica', true, u && u.p, u && u.b, u && u.k); C.ultima = null; a0(h, x, y); }; const f0 = afina; afina = (h, certo) => { if (!certo) { const u = C.ultima && C.ultima.h === h ? C.ultima : null; C.fez(h, false, u && u.p, u && u.b, u && u.k); C.ultima = null; } f0(h, certo); }; }
  /* quantos enganos já fez: depois de cada um a criança volta a pensar, em vez de repetir para sempre a mesma escolha */
  C.enganos = 0; { const e0 = REACOES.errado; REACOES.errado = ev9 => { C.enganos++; return e0(ev9); }; }
  { const v0 = REACOES.vitoria; REACOES.vitoria = ev9 => { evento('vitoria', ev9 || {}); return v0(ev9); }; }
  const evento = (n, o) => { if (n === 'vitoria') { C.vitorias++; muda((0.42 + (o.m && chefao(o.m) ? 7 : 0)) * gL * Math.pow(0.985, C.vitorias), o.m && chefao(o.m) ? 'vencer um chefe' : 'vencer monstros'); if (o.m && chefao(o.m)) ev('venceu um chefe', o.m.esp); } else if (n === 'nivel' || n === 'subiu') muda(2.2, 'subir de nível'); };
  { const f0 = fereLuis; fereLuis = (dano, m, emp) => { const v = M.luis.vida; const r = f0(dano, m, emp); if (M.luis.vida < v) { C.golpes++; muda(-0.12, 'levar golpes'); } return r; }; }

  /* ---------- As mãos ---------- */
  C.mexe = cmd => { if (C.pensa > 0) return { x: 0, y: 0, ataca: false }; const e = lm(0.42 - 0.035 * (I - 5) - P.mao * 0.08, 0.04, 0.5), a = (C.t * 1.7 + Math.sin(C.t * 0.9) * 2) , s = Math.sin(a) * e; return { x: cmd.x * Math.cos(s) - cmd.y * Math.sin(s), y: cmd.x * Math.sin(s) + cmd.y * Math.cos(s), ataca: cmd.ataca && Math.random() > 0.25 - 0.015 * I }; };

  /* ---------- Quanto tempo leva a ler ---------- */
  C.ler = txt => { const n = String(txt || '').trim().split(/\s+/).filter(Boolean).length, r = le ? n / Math.max(40, WPM) * 60 : 0, voz = P.voz ? n / 2.6 : 0, t = P.voz && WPM < 90 ? voz : r; const teto = (3.5 + 3.5 * pac) * (gH > 1.1 ? 1.5 : 1); return lm(t, 0.5, teto); };

  /* ---------- A cada instante ---------- */
  let ch0 = null, i0 = null, n0 = null, luz0 = null, cap0 = null, mortoJa = false, p0x = 0, p0y = 0;
  C.passo = dt => {
    if (C.saiu) return; C.t += dt; if (C.pensa > 0) C.pensa -= dt; const min = dt / 60, F = window.LUZ3 && LUZ3.LUZ.f, D = M && M.desafio;
    const cat = estado === 'heroi' ? 'escolher o herói' : estado === 'historia' || estado === 'epilogo' || (window.CENA3 && CENA3.CENA.on) || (window.ESTRADA3 && ESTRADA3.EST.on) ? 'cena' : conversa ? 'conversa' : enigma || F || (D && !['onda', 'corrida'].includes(D.tipo)) ? 'aprender' : !$('fundo').hidden ? 'cartão' : estado === 'multidao' || estado === 'voo' || estado === 'duelo' || (M && (M.chefe || M.peleja || M.monstros.some(m => m.alerta && !m.morto && !m.dorme && dist(m, M.luis) < 430))) || (D && ['onda', 'corrida'].includes(D.tipo)) ? 'lutar' : 'andar';
    C.tempo[cat] = (C.tempo[cat] || 0) + dt; if (cat === 'cartão') { const t9 = $('cTitulo').textContent.replace(/[\u2060\d]+/g, '').slice(0, 26); C.cartas[t9] = (C.cartas[t9] || 0) + dt; } if (cat === C.cat) C.catT += dt; else { C.cat = cat; C.catT = 0; } const s = C.catT;
    /* o que cada coisa faz ao gosto, por minuto */
    if (cat === 'lutar') muda((9 * Math.exp(-s / 70) - 1.5 - Math.max(0, s - 150) / 40) * gL * min, 'lutar'); else if (cat === 'aprender') muda((-2.2 - Math.max(0, s - 45) / 14) * (2 - Math.min(1.5, gA)) * min, 'estar parado a pensar');
    else if (cat === 'conversa' || cat === 'cena') { const tol = 4 + 5 * pac; muda((s < tol ? 2 * gH : -(13 - 0.7 * (I - 5)) / pac) * min, 'conversas e cenas'); } else if (cat === 'cartão') { const premio = PREMIO.test($('cTitulo').textContent); if (premio && s <= dt * 1.5) muda(0.9 * gN, 'receber um prémio'); muda((s < (premio ? 9 : 5) ? 0 : -(P.voz || WPM > 60 ? 8 : 15) / pac) * min, 'cartões e menus'); } else if (cat === 'escolher o herói') muda(3 * min, 'escolher o herói');
    else { muda((s < 9 ? 1.5 * gN : -(9 - 0.4 * (I - 5)) / pac) * min, 'andar sem nada acontecer'); if (s > C.nada) C.nada = s; }
    /* um desafio que dura de mais: é assim que se descobre onde se fica preso */
    if (D && D === C.dAnt) { C.dT += dt; if (C.dT > 80 && !C.dDito) { C.dDito = 1; ev('preso num desafio', [D.tipo, D.luz9 ? 'da espada' : 'da fenda', 'ronda ' + D.ronda, D.fase || '', 'enganos ' + (D.mal9 || D.errou || 0), 'peças ' + M.objs.length, D.q ? D.q.txt : '', 'espera ' + (D.espera || 0).toFixed(1), Math.round(Math.hypot(M.luis.x - D.b.x, M.luis.y - D.b.y))]); } } else { C.dAnt = D; C.dT = 0; C.dDito = 0; }
    /* cansaço e novidade */
    if (C.t / 60 > ATEN) muda(-1.1 * (C.t / 60 - ATEN) * min, 'cansaço'); C.gosto += (52 - C.gosto) * 0.05 * min;
    if (M) { const lug = M.i + '|' + (M.lugar || '') + (M.academia ? 'a' : ''); if (!C.lugares[lug]) { C.lugares[lug] = Math.round(C.t); if (C.t > 5) { muda(6 * gN, 'um sítio novo'); ev('sítio novo', M.academia ? 'Academia' : M.lugar || (M.i >= 0 ? FENDAS[M.i].nome : 'aldeia')); } } const morto = M.parado === 'morto'; if (morto && !mortoJa) { C.mortes++; const perto = C.t - C.ultMorte < 180; muda(-(perto ? 8 : 4) * (P.jeito === 'cuidadosa' ? 1.5 : 1), 'cair'); C.ultMorte = C.t; ev('caiu', M.i); } mortoJa = morto; }
    const n = J && J.xp ? meuNivel() : 0; if (n0 !== null && n > n0) { muda(1.6, 'subir de nível'); if (n % 5 === 0) ev('nível', n); } n0 = n; const cp = J && J.feitos ? capAgora() : null; if (cap0 !== null && cp !== cap0) { muda(5, 'capítulo novo'); ev('capítulo', cp); } cap0 = cp;
    if (F && !luz0) { ev('a espada apagou-se', F.tipo); if (C.pertoLuta) muda(-1.8 * gL, 'parar a luta para pensar'); C.luzT = C.t; } if (!F && luz0) { muda(4.5, 'acender a espada'); ev('acendeu a espada', Math.round(C.t - C.luzT) + ' s'); } luz0 = F; C.pertoLuta = cat === 'lutar';
    if (C.gosto < C.min) { C.min = C.gosto; C.minT = C.t; } if (Math.floor(C.t / 10) !== Math.floor((C.t - dt) / 10)) C.linha.push(Math.round(C.gosto));
    C.baixo = C.gosto < 24 ? C.baixo + dt : 0; if (C.baixo > 20 && !window.OLHOS9) { C.saiu = 'aborreceu-se'; ev('largou o jogo', cat); } else if (C.t > (window.MAXT || 1800)) C.saiu = 'fim da sessão';
  };
})();
