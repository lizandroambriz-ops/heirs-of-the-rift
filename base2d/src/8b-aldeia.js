/* =====================================================================
   8b. A ALDEIA NO ECRÃ: desenho, painel, lojas, missões, mapa e coroa
   ===================================================================== */
let baloes = [];
const balao = (p, txt, dura) => { txt = adapta(txt); baloes = baloes.filter(b => b.p !== p); if (baloes.length > 4) baloes.shift(); baloes.push({ p, txt, vida: dura || 2.4, max: dura || 2.4 }); };
const junta = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]);
const nomeV = q => (VOZES[q] ? VOZES[q].nome : '');
/* O que uma pessoa tem para dizer: 'novo' = missão nova, 'ok' = missão pronta, 'meio' = a meio */
const sinalM = q => { if (pedeVisita(q) || (capV().sinal && capV().sinal(q))) return 'novo'; const l = missoesDe(q); return l.some(prontaM) ? 'ok' : l.some(id => !estadoM(id)) ? 'novo' : l.length ? 'meio' : ''; };
const moedasTxt = n => (n === 1 ? '1 moeda' : `${numero(n)} moedas`);

/* ---------- Desenhar a aldeia ---------- */
const fotoC = (k, x, y, esc) => poe(carimbo('foto.' + k, 68, 68, 34, FOTOS[k][1]), x, y, esc);
function chaoAldeia(t, tema) {
  const terra = mistura(tema.chao, '#c08a54', 0.62), claro = mistura(tema.chao, '#e0b878', 0.62);
  if (J.obras.quinta) { const C = CURRAL; g.fillStyle = terra; g.beginPath(); g.roundRect(C.x0 - 6, C.y0 - 14, C.x1 - C.x0 + 12, C.y1 - C.y0 + 18, 16); g.fill(); g.strokeStyle = '#e8c86a'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); const r = semente(8); for (let k = 0; k < 26; k++) { const x = lerp(C.x0 + 8, C.x1 - 8, r()), y = lerp(C.y0 + 4, C.y1 - 8, r()), a = r() * 3; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 5); } g.stroke(); }
  if (J.obras.quartel) { g.fillStyle = claro; g.beginPath(); g.roundRect(518, 324, 250, 122, 26); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.roundRect(530, 336, 226, 98, 18); g.stroke(); }
  for (let k = 0; k < canteiros(); k++) canteiroChao(k); void t;
}
/* Tudo o que se mexe na aldeia entra na fila do desenho, da frente para trás */
function filaAldeia(fila, ve) {
  if (M.i < 0) {
    for (const p of M.gente) if (!p.fora && ve(p.x, p.y, 90)) fila.push([p.y, 30, p]); for (const s of M.tropa) if (ve(s.x, s.y, 80)) fila.push([s.y, 31, s]);
    if (J.obras.quinta && ve(meioCurral.x, meioCurral.y, 220)) { for (const b of M.bichosV) fila.push([b.y, 32, b]); fila.push([CURRAL.y0, 35, 0], [CURRAL.y1, 36, 0]); }
    for (let k = 0; k < canteiros(); k++) if (J.horta[k] && ve(CANTEIROS[k].x, CANTEIROS[k].y, 80)) fila.push([CANTEIROS[k].y + 8, 38, k]);
    for (const c of M.cabras) if (ve(c.x, c.y, 60)) fila.push([c.y, 33, c]); filaVila(fila, ve);
  }
  for (const c of M.amigos) if (ve(c.x, c.y, 80)) fila.push([c.y, 34, c]); if (M.saida && !M.academia && ve(M.saida.x, M.saida.y, 110)) fila.push([M.saida.y, 37, M.saida]);
}
function desenhaAldeia(tipo, o, t, nums) {
  const L = M.luis;
  if (tipo === 30) {
    const esc = o.quem === 'gigante' ? 1.24 : o.quem === 'menina' ? 0.92 : 1.02, alto = 62 * esc + (o.quem === 'guarda' ? 4 : 0) + (o.quem === 'princesa' || o.quem === 'padeiro' ? 7 : 0), s = M.raide ? '' : falta(o) ? 'novo' : sinalM(o.quem), perto = dist(o, L) < 180;
    e(o.x, o.y + 2, 14 * esc, 5 * esc, 'rgba(12,6,16,.25)'); ator(gente, o.x, o.y, esc, o.vira, o.t + o.cx, { quem: o.quem, humor: o.humor, anda: o.anda, armado: M.raide && o.quem === 'guarda', ox: 0.6, oy: 0.1, vira: 1 });
    nums.push([perto ? nomeV(o.quem) : numero(o.nivel), o.x, o.y - alto, perto ? 16 : 17, perto ? '#ffffff' : '#dfe9ff', 1]); if (s) marcas4.push([s, o.x, o.y - alto - 24]);
  } else if (tipo === 31) {
    if (o.caido) { g.save(); g.translate(o.x, o.y - 5); g.rotate(-1.35 * o.vira); ator(gente, 0, 0, 0.96, o.vira, 1, { quem: o.arco ? 'arqueiro' : 'soldado', humor: 'tonto', anda: 0, ox: 0, oy: 0, vira: 1 }); g.restore(); for (let i = 0; i < 3; i++) { const q = t * 4 + i * 2.1; e(o.x - 26 * o.vira + Math.cos(q) * 13, o.y - 20 + Math.sin(q) * 4, 3, 3, '#ffe27a'); } return; }
    e(o.x, o.y + 2, 14, 5, 'rgba(12,6,16,.25)'); ator(gente, o.x, o.y, 0.98, o.vira, o.t, { quem: o.arco ? 'arqueiro' : 'soldado', humor: J.tropaFome ? 'medo' : M.raide ? 'raiva' : 'calmo', anda: o.anda, armado: 1, fase: o.gesto > 0 ? 'ativo' : undefined, f: o.gesto > 0 ? 1 - o.gesto / 0.24 : 0, ox: 0.6, oy: 0, vira: 1 });
    if (o.k === 0 && J.tropaFome && !M.raide) marcas4.push(['fome', o.x, o.y - 84]);
  } else if (tipo === 32) { e(o.x, o.y + 1, o.a === 'vaca' ? 24 : o.a === 'cabra' ? 16 : 10, 4.4, 'rgba(12,6,16,.22)'); const n = o.anda ? Math.floor(o.t * 9 / TAU * 8) % 8 : o.a === 'galinha' && Math.sin(o.t * 1.7) > 0.6 ? 9 : 8, c = carimbo(`bv.${o.a}.${n}`, 100, 84, 16, () => BICHOS_V[o.a](n < 8 ? n / 8 * TAU / 9 : n > 8 ? 0.55 : 0, { anda: n < 8 ? 1 : 0 })); g.save(); g.translate(o.x, o.y); g.scale(o.vira, 1); poe(c, 0, 0, 1); g.restore(); }
  else if (tipo === 33) { e(o.x, o.y + 1, 16, 5, 'rgba(12,6,16,.22)'); ator(BICHOS_V.cabra, o.x, o.y, 1.06, L.x < o.x ? -1 : 1, o.t, { anda: 0.3 }); nums.push(['Bééé!', o.x + 6, o.y - 52 - Math.abs(Math.sin(t * 3)) * 5, 19, '#ffffff', 1]); }
  else if (tipo === 34) { const A = amigoF(o.q), esc = o.q === 'gigante' ? 1.22 : 1, luta = o.gesto > 0; e(o.x, o.y + 2, 14 * esc, 5 * esc, 'rgba(12,6,16,.25)'); ator(/^r\d$/.test(o.q) ? campeao : gente, o.x, o.y, esc, o.vira, o.t, { quem: o.q, humor: luta ? 'raiva' : 'calmo', anda: o.anda, armado: 1, fase: luta ? 'ativo' : undefined, f: luta ? 1 - o.gesto / 0.26 : 0, ox: 0.6, oy: 0, vira: 1, halo: '#9be7ff' }); nums.push([A.nome, o.x, o.y - 66 * esc, 15, '#bff0ff', 1]); }
  else if (tipo === 35 || tipo === 36) { cercaCurral(tipo === 36); if (tipo === 36) { const l = Object.keys(ANIMAIS).filter(a => J.prontos[a] > 0); l.forEach((a, i) => { const x = CURRAL.x0 + 112 + i * 62, y = CURRAL.y1 + 20 - Math.abs(Math.sin(t * 3 + i)) * 6; fotoC(BENS[ANIMAIS[a].da].foto, x, y, 0.66); nums.push(['×' + J.prontos[a], x + 20, y + 14, 17, '#ffffff', 1]); }); if (J.semMilho && quantosBichos() && dist(meioCurral, L) < 260) nums.push(['Precisam de milho!', meioCurral.x, CURRAL.y0 - 34, 18, '#ffb08a', 1]); } }
  else if (tipo === 37) { const p = Math.sin(t * 3); e(o.x, o.y + 4, 46, 14, 'rgba(120,200,255,.45)'); for (const [w, c] of [[30, '#1f5cb0'], [23, '#4fb8f5'], [15, '#bff0ff']]) e(o.x, o.y - 46, w + p, 48 * w / 30 + p * 2, c); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; for (const s of [-1, 1]) F(`M${o.x + s * 30} ${o.y + 5} C${o.x + s * 44} ${o.y - 30} ${o.x + s * 44} ${o.y - 78} ${o.x} ${o.y - 104} L${o.x} ${o.y - 92} C${o.x + s * 30} ${o.y - 70} ${o.x + s * 32} ${o.y - 34} ${o.x + s * 20} ${o.y + 5}Z`, '#b9b3c4'); } passe = 0; nums.push(['Voltar à vila', o.x, o.y + 24, 17, '#ffffff', 1]); }
  else if (tipo === 38) canteiroPlantas(o, t);
}
/* Os sinais por cima das pessoas: «!» missão nova, visto verde missão pronta, prato vazio soldados com fome */
let marcas4 = [];
function desenhaMarcas4(t) {
  for (const [s, x, y] of marcas4) { const p = s === 'meio' ? 0 : Math.abs(Math.sin(t * 4)) * 6; g.save(); g.translate(x, y - p); for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 5; if (s === 'meio') E(0, 4, 8, 8, '#8d8799'); else E(0, 0, 13, 13, s === 'ok' ? '#4fb83c' : s === 'fome' ? '#ff6b5e' : '#ffd23c'); } passe = 0;
    if (s === 'ok') d('M-6 0 L-1.6 5 L6.4 -5', '#ffffff', 4); else if (s === 'novo') { D('M-2.8 -8.4 H2.8 L1.7 2 H-1.7Z', TINTA); e(0, 6, 2.4, 2.4, TINTA); } else if (s === 'meio') for (const k of [-4, 0, 4]) e(k, 4, 1.5, 1.5, '#ffffff'); else d('M-5 -6 V-1 C-5 2 -1 2 -1 -1 V-6 M-3 1 V7 M5 7 V-6 C2 -5 2 0 5 1', '#ffffff', 2.2); g.restore(); } marcas4 = [];
}
function desenhaBaloes() {
  if (!baloes.length) return; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 17px Grenze, Georgia, serif';
  for (const b of baloes) {
    if (b.p.fora || b.p.caido) continue; const a = lim(b.vida * 4, 0, 1) * lim((b.max - b.vida) * 7, 0, 1), w = g.measureText(b.txt).width + 22, x = b.p.x, y = b.p.y - (b.p.quem === 'gigante' ? 116 : 100); g.globalAlpha = a;
    g.fillStyle = TINTA; g.beginPath(); g.roundRect(x - w / 2 - 3, y - 17, w + 6, 34, 16); g.fill(); g.beginPath(); g.moveTo(x - 10, y + 13); g.lineTo(x, y + 27); g.lineTo(x + 10, y + 13); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x - w / 2, y - 14, w, 28, 13); g.fill(); g.beginPath(); g.moveTo(x - 6, y + 12); g.lineTo(x, y + 21); g.lineTo(x + 6, y + 12); g.fill(); g.fillStyle = TINTA; g.fillText(b.txt, x, y + 1);
  } g.globalAlpha = 1;
}
/* As setas que ajudam a encontrar as missões */
function setasAldeia(alvos) {
  if (M.i < 0) {
    setasVila(alvos); if (M.cabras.length) alvos.push([M.cabras.slice().sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0], '#ffffff', 'cabra']);
    const l = M.gente.filter(p => !p.fora).map(p => [p, sinalM(p.quem)]), perto = q => l.filter(x => x[1] === q).sort((a, b) => dist(a[0], M.luis) - dist(b[0], M.luis))[0], a = perto('ok') || perto('novo'); if (a) alvos.push([a[0], a[1] === 'ok' ? '#8fe05a' : '#ffd84a', a[1] === 'ok' ? 'prémio' : 'missão']);
  } else {
    if (M.passeio && M.saida) alvos.push([M.saida, '#8fdcf7', 'vila']); const a = M.itens.filter(i => i.tipo === 'achado').sort((x, y) => dist(x, M.luis) - dist(y, M.luis))[0]; if (a) alvos.push([a, '#ffffff', NOME_ACHADO[a.que][0]]);
  }
}

/* ---------- O painel: fome, sede, segunda arma, poção especial e mapa ---------- */
const levadas = () => [J.arma].concat(J.armas2.filter(a => a !== J.arma && J.armas.includes(a))).slice(0, mala().armas);
function usaArma(a) { const l = levadas().filter(x => x !== a); J.arma = a; J.armas2 = l.slice(0, mala().armas - 1); }
function trocaArma() { const l = levadas(), L = M && M.luis; if (estado !== 'jogo' || pausado || !M || M.parado || conversa || l.length < 2 || L.dragao > 0 || L.golpe) return; J.arma = l[1]; J.armas2 = l.slice(2).concat(l[0]); L.armaCd = 0.15; L.recarga = 0; L.balas = 0; Som.toca(J.arma === 'espada' ? 'espada' : 'encaixa'); letreiro(J.arma === 'espada' && J.espada ? J.espada.nome : ARMAS[J.arma].nome, L.x, L.y - 100, '#ffffff', 20, 0.9); }
const podeUsar = () => estado === 'jogo' && !pausado && !conversa && M && !M.parado && M.luis.vida > 0;
function painelAldeia() {
  painelVila();
  const L = M.luis, sim = !!J.feitos.treino, luta = !!(M.chefe || M.desafio || M.raide); poeOculto('hCorpo', !sim); if (!sim) { poeOculto('bMapa', true); poeOculto('bTroca', true); poeOculto('bPocE', true); return; }
  muda('fome', Math.ceil(J.fome / 2) * 2, v => { $('bFome').style.setProperty('--v', v + '%'); $('bFome').classList.toggle('pouca', v < 26); }); muda('sede', Math.ceil(J.sede / 2) * 2, v => { $('bSede').style.setProperty('--v', v + '%'); $('bSede').classList.toggle('pouca', v < 26); });
  poeOculto('bMapa', M.i >= 0 || luta); muda('avisoMapa', Object.keys(MISSOES).some(prontaM), v => $('bMapa').classList.toggle('aviso', v));
  const l = levadas(); poeOculto('bTroca', l.length < 2 || L.dragao > 0); if (l.length > 1) muda('troca', l[1] + (J.espada ? qualEspada() : 0), () => pintaEm($('bTroca').querySelector('canvas'), () => iconeArma(l[1], LAMINAS[J.espada ? qualEspada() : 0]), 1.24, 42, 42));
  const p = J.pocSel && J.pocE[J.pocSel] > 0 ? J.pocSel : null; poeOculto('bPocE', !p); if (p) { muda('pocE', p, v => { pintaEm($('bPocE').querySelector('canvas'), () => iconePocao(v), 1.36, 48, 52); $('bPocE').setAttribute('aria-label', POCOES[v].nome); }); poeTxt('nPocE', J.pocE[p]); }
}

/* ---------- O que se vê e ouve quando acontece alguma coisa na aldeia ---------- */
let fracoT = 0;
const REACOES_V = {
  colheu({ k, b, n, quem }) { const { x, y } = CANTEIROS[k]; if (quem && (M.i >= 0 || longe({ x, y }))) return; letreiro(`+${n}`, x + 16, y - 34, '#ffe27a', 25, 1.1); enfs.push({ tipo: 'foto', foto: BENS[b].foto, x: x - 14, y: y - 30, vida: 0.9, max: 0.9 }); faiscas(x, y - 10, 9, ['#8fd05a', '#ffe27a', '#ffffff'], 150, 4); if (quem) return; Som.toca('colhe'); umaVez('colhe', 'Colheste milho! Come-o ou vende-o no mercado. Depois semeia outra vez: carrega em SEMEAR.', 6); },
  recolheu({ a, b, n }) { const x = M.luis.x, y = M.luis.y - 96; letreiro(`+${n}`, x + 16, y, '#ffe27a', 24, 1.1); enfs.push({ tipo: 'foto', foto: BENS[b].foto, x: x - 14, y: y + 2, vida: 0.9, max: 0.9 }); Som.toca(a); },
  apanhou({ b }) { const L = M.luis; enfs.push({ tipo: 'foto', foto: BENS[b].foto, x: L.x, y: L.y - 88, vida: 0.8, max: 0.8 }); Som.toca('colhe'); umaVez('lanche', 'Comida! Vai para a mochila. Toca na barra da fome para comer.', 4.5); },
  achou({ que, x, y }) { anel(x, y - 8, 90, '#bff0ff', 0.6, 9); faiscas(x, y - 8, 20, ['#ffffff', '#bff0ff', '#ffe27a'], 210, 5); letreiro(Maius(NOME_ACHADO[que][0]) + '!', x, y - 44, '#ffffff', 25, 1.4); Som.toca('chave'); },
  tropaFome() { if (M.i < 0) { if (M.tropa[0]) balao(M.tropa[0], 'Temos fome!', 3); dica('Os soldados têm fome! Vai ao quartel e dá-lhes de comer.', 5); Som.toca('fraco'); } }, tropaComeu({ manual }) { if (M.i < 0 && manual) { for (const s of M.tropa.slice(0, 3)) balao(s, escolhe(['Que bom!', 'Obrigado!', 'Estava com fome!', 'Mais, por favor!']), 2.4); Som.toca('come2'); } },
  cheioC() { dica('Já tens a barriga cheia!', 2); Som.toca('nao'); }, cheioA() { dica('Não tens sede agora.', 2); Som.toca('nao'); },
  semComida({ casa }) { dica(casa ? 'O celeiro está vazio! Planta na horta ou espera pela próxima colheita.' : 'Não tens comida na mochila. Parte potes e vence javalis, ou volta à vila.', 4.5); Som.toca('nao'); }, semAgua() { dica('O cantil está vazio! Procura a fonte da vida ou volta à vila.', 4); Som.toca('nao'); },
  comeu2({ b }) { const L = M.luis; enfs.push({ tipo: 'foto', foto: BENS[b].foto, x: L.x, y: L.y - 84, vida: 0.8, max: 0.8 }); letreiro('Nham!', L.x, L.y - 108, '#ffe27a', 22, 0.9); Som.toca('come2'); }, bebeu2() { const L = M.luis; letreiro('Glu, glu!', L.x, L.y - 100, '#bff0ff', 22, 0.9); faiscas(L.x, L.y - 24, 8, ['#5fc0f5', '#ffffff'], 110, 4); Som.toca('bebe'); },
  fraqueza({ fome, sede }) { const L = M.luis; letreiro('−3', L.x, L.y - 88, perdes, 22, 0.8); dorT = Math.max(dorT, 0.3); Som.toca('fraco'); if (relogio - fracoT > 7) { fracoT = relogio; dica(fome && sede ? 'Tens fome e sede! Come e bebe depressa!' : fome ? 'Estás chei{o|a} de fome! Toca na barra laranja para comer.' : 'Estás chei{o|a} de sede! Toca na barra azul para beber.', 4); } },
  pocaoE({ p }) { const L = M.luis, q = POCOES[p]; anel(L.x, L.y - 10, 120, q.cor, 0.7, 13); faiscas(L.x, L.y - 20, 28, [q.cor, q.luz, '#ffffff'], 240, 6); letreiro(q.nome + '!', L.x, L.y - 104, q.luz, 25, 1.3); Som.toca('bebe'); if (p === 'dragao') { treme(16); clareia(0.7, CORES_D[L.corD][1]); Som.toca('rugeD'); } else Som.toca('poder'); },
  missao({ id }) { if (estadoM(id) !== 1) return; const [n, max] = quantoM(id), L = M.luis; if (n >= max) { quandoDer(() => dica(`Missão pronta: ${MISSOES[id].nome}! ${M.i < 0 ? 'Vai ter com' : 'Na vila, fala com'} ${artigo(MISSOES[id].de)} ${nomeV(MISSOES[id].de)}.`, 6)); Som.toca('evolui'); } else if (max > 1) { letreiro(`${MISSOES[id].nome}: ${n}/${max}`, L.x, L.y - 124, '#ffe27a', 18, 1.1); if (n % 5 === 0 || max < 6) Som.toca('chave'); } },
  cabra({ x, y }) { Som.toca('cabra'); faiscas(x, y - 12, 14, ['#ffffff', '#f3e8d4'], 170, 5); letreiro('Já para casa!', x, y - 58, '#ffffff', 21, 1.2); },
  ola({ p }) { if (!M.parado && Math.random() < 0.75 && !sinalM(p.quem)) balao(p, escolhe(OLAS())); }, soldadoCai({ s }) { faiscas(s.x, s.y - 14, 10, ['#b8c2d0', '#ffffff'], 150, 4); Som.toca('bate', 1); },
  faiscaR({ x0, y0, x, y }) { enfs.push({ tipo: 'salto', x: x0, y: y0, x1: x - x0, y1: y - y0, vida: 0.26, max: 0.26, s: Math.random() * 1e6 | 0 }); Som.toca('trovao'); },
};
const artigo = q => (['mira', 'mestra', 'ferreira', 'menina', 'avo', 'nzinga', 'marinheira', 'princesa', 'mae', 'ines'].includes(q) ? 'a' : 'o');
/* Uma dica que espera que não haja nada aberto por cima. Uma cena da história nunca se perde: se esperou de mais, fica marcada em M.novidade e aparece assim que ele estiver livre */
function quandoDer(fn, v) { v = v || 0; setTimeout(() => { if (!M) return; if (v > 24) { if (fn === novidades && M.i < 0) M.novidade = 1; return; } if (M.parado || conversa || enigma || estado !== 'jogo' || !$('fundo').hidden) { quandoDer(fn, v + 1); return; } fn(); }, v ? 500 : 900); }
function desenhaEnfV(q, f) {
  if (q.tipo === 'foto') { g.globalAlpha = Math.min(1, (1 - f) * 2.4); fotoC(q.foto, 0, -34 * Math.sqrt(f) + 16, 0.6 + 0.1 * Math.sin(f * 3)); g.globalAlpha = 1; }
  else if (q.tipo === 'salto') { g.globalAlpha = 1 - f; const r = semente(q.s), pts = [0.25, 0.5, 0.75].map(k => [q.x1 * k + (r() - 0.5) * 34, q.y1 * k + (r() - 0.5) * 34]); for (const [w, c] of [[12, 'rgba(255,240,120,.5)'], [5.4, '#ffe03a'], [2.2, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, 0); for (const [x, y] of pts) g.lineTo(x, y); g.lineTo(q.x1, q.y1); g.stroke(); } g.globalAlpha = 1; }
}
/* Cada poção especial deixa uma luz da sua cor à volta dele */
function auraPocoes(t) { const L = M.luis, l = Object.keys(L.efeito); l.forEach((p, i) => { const c = POCOES[p].cor, f = L.efeito[p] < 3 && Math.sin(t * 18) > 0 ? 0.25 : 1; g.globalAlpha = 0.85 * f; for (let k = 0; k < 4; k++) { const a = t * 3.4 + k * TAU / 4 + i * 0.7, r = 24 + i * 5; e(L.x + Math.cos(a) * r, L.y - 22 + Math.sin(a) * r * 0.5, 4, 4, c); } g.globalAlpha = 0.3 * f; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.ellipse(L.x, L.y + 1, 23 + i * 6, 10 + i * 3, 0, 0, TAU); g.stroke(); }); g.globalAlpha = 1; }

/* ---------- Lojas: uma grelha de fichas, um texto e os botões ---------- */
const pontosO = k => `<div class="estrelas" aria-label="Nível ${J.obras[k]} de ${maxObra(k)}">${OBRAS[k].custo.slice(0, maxObra(k)).map((_, i) => `<i class="${i < J.obras[k] ? 'on' : ''}"></i>`).join('')}</div>`;
function loja(o) {
  if (M) M.parado = 'carta'; let sel = o.sel || null, aviso = '';
  const faz = av => {
    aviso = av || ''; const l = o.fichas ? o.fichas() : []; if (!l.some(q => q.k === sel)) sel = l.length ? l[0].k : null; const c = o.obra && custoObra(o.obra);
    const bts = o.botoes(sel, faz).concat(o.obra && c !== undefined ? [[`Melhorar (${c})`, () => cartaMelhora(o.obra, o.volta), 'outro meio']] : []); bts.push(['Fechar', segue, 'outro' + (bts.filter(b => /\bmeio/.test(b[2] || '')).length % 2 ? ' meio' : '')]);
    abre({ titulo: o.titulo, semFoco: true, fixo: true, corpo: `${o.obra ? pontosO(o.obra) : ''}<p class="topoL">${o.topo()}</p>${o.antes ? o.antes() : ''}${l.length ? `<div class="lojaG n${l.length > 3 && l.length < 5 ? 2 : 3}">${l.map(q => `<button data-k="${q.k}" class="${q.k === sel ? 'sel ' : ''}${q.off ? 'off' : ''}"><canvas width="132" height="132"></canvas><b>${q.nome}</b><em>${q.txt || ''}</em>${q.n ? `<i>${q.n}</i>` : ''}</button>`).join('')}</div>` : ''}<p class="mTxt2 ${aviso ? 'av' : ''}" role="status">${aviso || o.texto(sel)}</p>`, botoes: bts });
    $('cartao').querySelectorAll('.lojaG button').forEach((b, i) => { pintaEm(b.querySelector('canvas'), l[i].pinta, l[i].esc || 1.85, 66, l[i].py || 66); b.onclick = () => { sel = l[i].k; Som.toca('toque'); faz(); }; }); if (o.depois) o.depois();
  }; faz();
}
const curtoB = b => Maius({ leite: 'leite', carne: 'carne' }[b] || BENS[b].nome), valorB = (b, n) => Math.max(n ? 1 : 0, Math.round(BENS[b].preco * n * ganhoMercado()));
const pagou = n => { J.moedas -= n; Som.toca('moeda'); guarda(); }, falta3 = n => `Faltam ${moedasTxt(n - J.moedas)}`;

function cartaMercado() {
  loja({ titulo: 'Mercado', obra: 'mercado', volta: cartaMercado, topo: () => `Tens <b>${moedasTxt(J.moedas)}</b>.${J.vila.aberta ? ` Guarda comida: o povo gasta ${comemDia()} por minuto${J.tropa ? ', e os soldados também comem' : ''}.` : J.tropa ? ` Guarda comida para ${J.tropa === 1 ? 'o soldado' : `os ${J.tropa} soldados`}!` : ''}`,
    fichas: () => Object.keys(BENS).filter(b => J.bens[b] > 0).map(b => ({ k: b, nome: curtoB(b), txt: moedasTxt(BENS[b].preco), n: J.bens[b], pinta: FOTOS[BENS[b].foto][1] })),
    texto: b => (b ? `Se fizeres bem as contas a um cliente, ele paga <b>mais 50%</b>!` : 'Não tens nada para vender. Colhe na horta e volta cá!'),
    botoes: (b, faz) => (b ? [['Atender um cliente', cartaCliente], [`Vender 1 (+${valorB(b, 1)})`, () => { const v = valorB(b, 1); J.bens[b]--; J.moedas += v; Som.toca('vende'); guarda(); faz(); }, 'azul meio'], [`Vender ${J.bens[b]} (+${valorB(b, J.bens[b])})`, () => { const v = valorB(b, J.bens[b]); J.bens[b] = 0; J.moedas += v; Som.toca('vende'); guarda(); faz(`Vendeste tudo! Ganhaste ${moedasTxt(v)}.`); }, 'azul meio']] : []) });
}
/* Um cliente pede coisas e é preciso saber quanto custam. Se a conta estiver certa, paga mais. */
function pedidoCliente() {
  const g2 = J.fechadas, todos = Object.keys(BENS).filter(b => J.bens[b] > 0), mais = todos.filter(b => J.bens[b] > 1), tem = baralha(mais.length ? mais : todos), l = tem.slice(0, g2 > 1 && tem.length > 1 ? 2 : 1).map(b => [b, Math.min(J.bens[b], inteiro(2, g2 > 2 ? 7 : g2 > 0 ? 5 : 4))]), soma = l.reduce((a, [b, n]) => a + n * BENS[b].preco, 0), troco = g2 > 2 && Math.random() < 0.5, paga = troco ? [20, 50, 100, 200].find(v => v > soma) : 0, certa = troco ? paga - soma : soma, er = new Set();
  for (const v of baralha([certa + 1, certa - 1, certa + 2, certa - 2, certa + 5, certa + 10, certa - 3, soma + 3])) { if (v > 0 && v !== certa) er.add(v); if (er.size === 3) break; } return { l, soma, troco, paga, certa, ops: baralha([certa, ...er]) };
}
function cartaCliente() {
  if (!Object.keys(BENS).some(b => J.bens[b] > 0)) { cartaMercado(); return; } M.parado = 'carta'; const q = pedidoCliente(), quem = escolhe(['avo', 'kiala', 'nzinga', 'mestra', 'padeiro', 'cacador', 'marinheira'].concat(J.feitos.pais ? ['mae', 'pai'] : []));
  abre({ titulo: nomeV(quem), semFoco: true, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p class="fala">«Quero ${junta(q.l.map(([b, n]) => quantos(b, n)))}.${q.troco ? ` Pago com ${q.paga} moedas.` : ''}»</p><div class="precos">${q.l.map(([b]) => `<span><canvas data-f="${b}" width="80" height="80"></canvas>${moedasTxt(BENS[b].preco)} cada</span>`).join('')}</div><p><b>${q.troco ? 'Quanto lhe dás de troco?' : 'Quanto é tudo?'}</b></p><div class="opcoes">${q.ops.map(v => `<button data-v="${v}">${v}</button>`).join('')}</div><p class="elR" role="status"></p>` });
  pintaEm($('cRetrato'), () => gente(1, { quem, humor: 'calmo', ox: 0.3, oy: 0, vira: 1 }), 5, 212, 322); for (const c of $('cartao').querySelectorAll('[data-f]')) pintaEm(c, FOTOS[BENS[c.dataset.f].foto][1], 1.2, 40, 40);
  const bs = [...$('cartao').querySelectorAll('.opcoes button')]; bs.forEach(b => { b.onclick = () => {
    const ok = +b.dataset.v === q.certa, ganho = Math.max(1, Math.round(q.soma * ganhoMercado() * (ok ? 1.5 : 1))); bs.forEach(x => { x.onclick = null; if (+x.dataset.v === q.certa) x.classList.add('sim'); }); for (const [k, n] of q.l) J.bens[k] -= n; J.moedas += ganho; if (ok) { acertou('matematica'); Som.toca('certo'); setTimeout(() => Som.toca('vende'), 260); } else { afina('matematica', false); b.classList.add('nao'); Som.toca('nao'); } guarda();
    const conta2 = q.l.map(([k, n]) => `${n} × ${BENS[k].preco}`).join(' + ') + ` = ${q.soma}`; $('cartao').querySelector('.elR').innerHTML = `${ok ? `<b class="bom">Certo! Ganhaste ${moedasTxt(ganho)}.</b>` : `<b class="mal">Quase!</b> ${conta2}${q.troco ? `, e ${q.paga} − ${q.soma} = ${q.certa}` : ''}. Ganhaste ${moedasTxt(ganho)}.`}`;
    const f = (txt, fn, cls) => { const x = document.createElement('button'); x.className = 'bt ' + (cls || ''); x.textContent = txt; x.onclick = () => { Som.toca('toque'); fn(); }; $('cartao').querySelector('.botoes').append(x); }; if (Object.keys(BENS).some(k => J.bens[k] > 0)) f('Outro cliente', cartaCliente); f('Voltar ao mercado', cartaMercado, 'outro'); $('cartao').scrollTop = 9999;
  }; });
}
const fichaPlanta = p => { const P = PLANTAS[p], ok = J.fechadas >= P.abre; return { k: p, nome: curtoB(p), txt: ok ? `${P.n} em ${tempoTxt(P.t / (J.trab.avo ? 1.5 : 1))}` : `Fenda ${P.abre}`, off: !ok, pinta: FOTOS[BENS[p].foto][1] }; };
const textoPlanta = p => { const P = PLANTAS[p]; return J.fechadas < P.abre ? `Fecha a fenda ${P.abre} para teres sementes de ${BENS[p].nome}.` : `Cada canteiro dá <b>${P.n} ${BENS[p].muitos}</b>, a ${moedasTxt(BENS[p].preco)} cada. ${SEMENTE[p] ? `A semente custa ${moedasTxt(SEMENTE[p])}.` : 'A semente é grátis.'}`; };
/* Escolher a semente e pegar no saco. Depois é só passar por cima da terra vazia */
function cartaHorta() {
  const conta4 = () => { let v = 0, m = 0; for (let k = 0; k < canteiros(); k++) { if (vazio(k)) v++; else if (maduro(k)) m++; } return [v, m]; };
  loja({ titulo: 'Horta', obra: 'horta', sel: J.vila.semente, volta: cartaHorta, topo: () => { const [v, m] = conta4(); return `Tens ${canteiros()} canteiros: <b>${v} por semear</b>, ${canteiros() - v - m} a crescer e ${m} para colher.`; }, fichas: () => Object.keys(PLANTAS).map(fichaPlanta), texto: textoPlanta,
    botoes: p => [[conta4()[0] ? `Semear ${BENS[p].nome}` : 'Não há terra vazia', () => { segue(); const L = M.luis; if (!naHorta(L)) { L.x = -430; L.y = 60; cam.x = L.x; cam.y = L.y; } pegaSaco(p); guarda(); }, '', J.fechadas < PLANTAS[p].abre || !conta4()[0]], ...(J.vila.aberta && temTrab('semeador') < 2 ? [['Contratar ajuda', () => cartaTrabs(), 'azul']] : [])] });
}
function cartaQuinta() {
  const cheia = () => quantosBichos() >= lugaresQuinta(); loja({ titulo: 'Quinta', obra: 'quinta', volta: cartaQuinta, topo: () => `Tens ${quantosBichos()} de ${lugaresQuinta()} animais e <b>${moedasTxt(J.moedas)}</b>. ${J.semMilho && quantosBichos() ? '<b class="mal">Eles têm fome: precisam de milho!</b>' : `No celeiro há ${quantos('milho', J.bens.milho || 0)}.`}`,
    fichas: () => Object.keys(ANIMAIS).map(a => ({ k: a, nome: Maius(ANIMAIS[a].nome), txt: moedasTxt(ANIMAIS[a].custo), n: J.bichos[a], pinta: () => BICHOS_V[a](1, { anda: 0 }), esc: { galinha: 3.9, cabra: 2.8, vaca: 2.05 }[a], py: 118 })),
    texto: a => `Come um milho e dá ${{ galinha: 'um ovo', cabra: 'uma garrafa de leite', vaca: 'um pedaço de carne' }[a]} (vale ${moedasTxt(BENS[ANIMAIS[a].da].preco)}).`,
    botoes: (a, faz) => { const c = ANIMAIS[a].custo; return [[cheia() ? 'A quinta está cheia' : J.moedas < c ? falta3(c) : `Comprar ${a === 'vaca' || a === 'galinha' || a === 'cabra' ? 'uma' : 'um'} ${ANIMAIS[a].nome}`, () => { pagou(c); J.bichos[a]++; refazVila(); guarda(); Som.toca(a); faz(`${Maius(ANIMAIS[a].nome)} nova na quinta!`); }, '', cheia() || J.moedas < c]]; } });
}
const custoArma = a => Math.round(ARMAS_LOJA[a].custo * (J.trab.ferreira ? 0.75 : 1));
function cartaArmaria() {
  loja({ titulo: 'Casa das Armas', obra: 'armaria', volta: cartaArmaria, topo: () => `Tens <b>${moedasTxt(J.moedas)}</b>.`, fichas: () => Object.keys(ARMAS_LOJA).map(a => { const tem = J.armas.includes(a), nv = abreJa(a), ab = nv && J.obras.armaria >= ARMAS_LOJA[a].nivel; return { k: a, nome: ARMAS[a].nome, txt: tem ? 'Já é tua!' : ab ? moedasTxt(custoArma(a)) : !nv ? `${HAB[ONDE_ABRE[a][0]].nome} ${ONDE_ABRE[a][1]}` : `Loja nível ${ARMAS_LOJA[a].nivel}`, off: !tem && !ab, pinta: () => iconeArmaE(a), esc: 1.9 }; }),
    texto: a => `${ARMAS[a].texto}${textoElem(ARMAS[a].elem)}`,
    botoes: (a, faz) => { const c = custoArma(a), tem = J.armas.includes(a), nv = abreJa(a), ab = nv && J.obras.armaria >= ARMAS_LOJA[a].nivel; void faz; return [[tem ? 'Já tens esta arma' : !nv ? `Precisas de ${HAB[ONDE_ABRE[a][0]].nome} ${ONDE_ABRE[a][1]}` : !ab ? 'Melhora a loja primeiro' : J.moedas < c ? falta3(c) : `Comprar por ${moedasTxt(c)}`, () => { pagou(c); J.armas.push(a); guarda(); cartaArma(a, () => {}); }, '', tem || !ab || J.moedas < c]]; } });
}
function cartaPocoes() {
  loja({ titulo: 'Casa das Poções', obra: 'botica', volta: cartaPocoes, topo: () => `Tens <b>${moedasTxt(J.moedas)}</b>. Levas ${quantasPoc()} de ${mala().poc} ${mala().poc === 1 ? 'poção especial' : 'poções especiais'}.`, fichas: () => Object.keys(POCOES).map(p => { const ab = J.obras.botica >= POCOES[p].nivel; return { k: p, nome: POCOES[p].nome.replace('Poção ', '').replace(/^d[aeo] /, m => (m ? '' : '')), txt: ab ? moedasTxt(POCOES[p].custo) : `Casa nível ${POCOES[p].nivel}`, off: !ab, n: J.pocE[p] || 0, pinta: () => iconePocao(p), esc: 2 }; }),
    texto: p => `<b>${POCOES[p].nome}.</b> ${POCOES[p].dica}`,
    botoes: (p, faz) => { const c = POCOES[p].custo, ab = J.obras.botica >= POCOES[p].nivel, cheia = quantasPoc() >= mala().poc; return [[!ab ? 'Melhora a casa primeiro' : cheia ? 'Não cabem mais na mochila' : J.moedas < c ? falta3(c) : `Comprar por ${moedasTxt(c)}`, () => { pagou(c); J.pocE[p] = (J.pocE[p] || 0) + 1; J.pocSel = p; Som.toca('pocao'); guarda(); faz(`${POCOES[p].nome}! Usa-a no botão redondo${dedo ? '' : ' ou na tecla E'}.`); }, '', !ab || cheia || J.moedas < c]]; } });
}
function cartaQuartel() {
  const fome = () => J.tropa && J.tropaFome; loja({ titulo: 'Quartel', obra: 'quartel', volta: cartaQuartel, topo: () => `Tens <b>${J.tropa} de ${maxTropa()} soldados</b> e ${moedasTxt(J.moedas)}.`, antes: () => '<canvas class="retrato larga" id="cRetrato" width="560" height="260"></canvas>',
    depois: () => pintaEm($('cRetrato'), () => { const n = Math.min(6, Math.max(1, J.tropa)); for (let k = 0; k < n; k++) grupo((k - (n - 1) / 2) * 25, (k % 2) * 3, 0, 1, 1, () => { if (!J.tropa) g.globalAlpha = 0.35; gente(1 + k, { quem: k % 3 === 2 ? 'arqueiro' : 'soldado', humor: J.tropaFome ? 'medo' : 'calmo', armado: 1, ox: 0.3, oy: 0, vira: 1 }); g.globalAlpha = 1; }); }, 3.5, 280, 246),
    texto: () => (fome() ? '<b class="mal">Têm fome e não conseguem lutar!</b> Dá-lhes de comer.' : J.tropa ? `No celeiro há ${temComida()} ${temComida() === 1 ? 'refeição' : 'refeições'}. Cada soldado come uma de quatro em quatro minutos.` : 'Os soldados defendem a vila dos bandidos. Mas atenção: também comem!'),
    botoes: (_, faz) => { const c = custoSoldado(), cheio = J.tropa >= maxTropa(); return [[cheio ? 'O quartel está cheio' : J.moedas < c ? falta3(c) : `Recrutar por ${moedasTxt(c)}`, () => { pagou(c); J.tropa++; if (J.tropa === 1) J.tropaT = J.tempo + REFEICAO; refazVila(); Som.toca('espada'); if (J.missoes.soldados && J.missoes.soldados.e === 1) diz('missao', { id: 'soldados' }); guarda(); confereAldeia(); faz(`Tens mais um soldado! A Aldeia está no nível ${nivelH('aldeia')}.`); }, fome() ? 'azul' : '', cheio || J.moedas < c]].concat(J.tropa ? [[temComida() < J.tropa ? 'Falta comida no celeiro' : 'Dar de comer', () => cartaRefeicao(), fome() ? '' : 'azul', temComida() < J.tropa]] : []); } });
}
/* A conta do cozinheiro: se estiver certa, os soldados ficam satisfeitos o dobro do tempo */
function cartaRefeicao() {
  const g2 = J.fechadas, cada = g2 < 2 ? inteiro(2, 3) : inteiro(3, 6), dias = g2 > 3 ? inteiro(2, 3) : 1, s = Math.max(2, J.tropa), certa = s * cada * dias, er = new Set(); for (const v of baralha([certa + s, certa - s, certa + cada, certa + 1, certa - 1, certa + 2])) { if (v > 0 && v !== certa) er.add(v); if (er.size === 3) break; }
  abre({ titulo: 'A conta do cozinheiro', semFoco: true, corpo: `<p>${s} soldados. Cada um come <b>${cada} pães</b>${dias > 1 ? ` por dia, durante <b>${dias} dias</b>` : ''}. Quantos pães são?</p><div class="opcoes">${baralha([certa, ...er]).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div><p class="elR" role="status"></p>` });
  const bs = [...$('cartao').querySelectorAll('.opcoes button')]; bs.forEach(b => { b.onclick = () => { const ok = +b.dataset.v === certa; bs.forEach(x => { x.onclick = null; if (+x.dataset.v === certa) x.classList.add('sim'); }); daDeComer(true); if (ok) { acertou('matematica'); J.tropaT += REFEICAO; Som.toca('certo'); } else { afina('matematica', false); b.classList.add('nao'); Som.toca('nao'); } guarda(); $('cartao').querySelector('.elR').innerHTML = ok ? '<b class="bom">Certo! Os soldados ficaram satisfeitos o dobro do tempo.</b>' : `<b class="mal">Quase!</b> ${s} × ${cada}${dias > 1 ? ` × ${dias}` : ''} = ${certa}. Mas eles comeram na mesma.`; const x = document.createElement('button'); x.className = 'bt'; x.textContent = 'Voltar ao quartel'; x.onclick = () => { Som.toca('toque'); cartaQuartel(); }; $('cartao').querySelector('.botoes').append(x); }; });
}

/* ---------- Construir e melhorar ---------- */
const LOJAS = { horta: () => cartaHorta(), quinta: () => cartaQuinta(), mercado: () => cartaMercado(), armaria: () => cartaArmaria(), quartel: () => cartaQuartel(), escola: () => cartaEscola(), botica: () => cartaPocoes() };
function cartaObra(k) { if (k === 'muralha') cartaForte(); else if (J.vila.danos[k]) cartaArranja(k); else if (J.obras[k] && LOJAS[k]) { if (k === 'escola') cartaEscolaV(); else LOJAS[k](); } else cartaMelhora(k); }
function cartaEscolaV() { const c = custoObra('escola'); if (c === undefined) { cartaEscola(); return; } M.parado = 'carta'; abre({ titulo: 'Escola', corpo: `${pontosO('escola')}<p>${OBRAS.escola.texto(J.obras.escola)}.</p>`, botoes: [['Entrar na aula', () => cartaEscola(cartaEscolaV)], [`Melhorar (${c})`, () => cartaMelhora('escola', cartaEscolaV), 'outro meio'], ['Fechar', segue, 'outro meio']] }); }
function cartaMelhora(k, volta) {
  M.parado = 'carta'; const O = OBRAS[k], n = J.obras[k], c = custoObra(k), pode = c !== undefined && J.moedas >= c, bts = [], antes2 = forcaAldeia();
  if (c !== undefined) bts.push([pode ? `${n ? 'Melhorar' : 'Construir'} por ${moedasTxt(c)}` : falta3(c), () => {
    J.moedas -= c; J.obras[k]++; const p = LUGARES[k]; segue(); M.luis.vida = vidaMax(); if (k === 'botica') J.pocoes = maxPocoes(); refazVila(); guarda(); Som.toca('obra'); setTimeout(() => Som.toca('evolui'), 450); faiscas(p.x, p.y - 30, 46, ['#ffd23c', '#ffffff', '#d8cbbd'], 270, 7); anel(p.x, p.y - 10, 170, '#ffd23c', 0.8, 14); treme(7);
    letreiro(`Aldeia +${(forcaAldeia() - antes2) * 4}`, p.x, p.y - 96, HAB.aldeia.luz, 28, 1.8); dica(`${O.nome}: nível ${J.obras[k]}! E a Aldeia ficou mais forte.`, 5); if (J.missoes.espada && J.missoes.espada.e === 1 && k === 'muralha') diz('missao', { id: 'espada' });
  }, '', !pode]);
  if (k === 'casa' && n) bts.push(['Descansar e recuperar a vida', () => { segue(); M.luis.vida = vidaMax(); clareia(1, '#1c1320'); Som.toca('cura'); guarda(); }, 'outro']); bts.push([volta ? 'Voltar' : 'Fechar', volta || segue, 'outro']);
  abre({ titulo: O.nome, corpo: `${pontosO(k)}<div class="conta"><div>Agora<p>${O.texto(n)}</p></div>${c !== undefined ? `<div class="novo">Depois<p>${O.texto(n + 1)}</p></div>` : ''}</div><p>Tens <b>${moedasTxt(J.moedas)}</b>.${c !== undefined ? ' Dá 32 pontos de Aldeia.' : ''}</p>${k === 'casa' && n > 2 && !J.rei ? '<p class="premio">Quando fores {rei|rainha}, a tua casa pode crescer até ser um palácio!</p>' : ''}`, botoes: bts });
}
/* Põe no terreiro o que se acabou de comprar, sem voltar a criar a vila toda */
function refazVila() {
  if (!M || M.i >= 0) return; arrumaHorta(); for (const a in ANIMAIS) for (let k = M.bichosV.filter(b => b.a === a).length; k < (J.bichos[a] || 0); k++) M.bichosV.push(novoBicho(a)); for (let k = M.tropa.length; k < J.tropa; k++) M.tropa.push({ ...novoSoldado(k), x: LUGARES.quartel.x, y: LUGARES.quartel.y + 30 }); M.cabras = cabrasSoltas(); refazPovo(); refazFixos();
}

/* ---------- Missões ---------- */
const retratoV = (q, cv, esc, x, y) => { const v = VOZES[q]; pintaEm(cv, () => v.fn(1, { ...POSE, ...v.o(), ox: 0.3 }), esc, x, y); };
const GRAU_MISSAO = { quebra: () => Math.min(2, J.fechadas), detetive: () => Math.min(3, Math.max(1, J.fechadas - 1)), ingles: () => grauH('ingles') };
function falaMissao(q) {
  const l = missoesDe(q), id = l.find(prontaM) || l.find(i => !estadoM(i)) || l[0]; if (!id) return false;
  if (prontaM(id)) { fala(FALAS_M[id].fim, () => { acabaM(id); confereAldeia(); if (M.i < 0) refazVila(); guarda(); cartaPremioM(id); }, id === 'jantar' ? 'jantar' : undefined); return true; }
  if (!estadoM(id)) { fala(FALAS_M[id].pede, () => cartaMissao(id)); return true; }
  fala(FALAS_M[id].meio, () => { const [t, j] = MISSOES[id].alvo; if (t === 'jogo' && j !== 'escola') { cartaMissao(id); return; } if (t === 'jogo') { if (J.obras.escola) cartaEscola(); return; } const [n, max] = quantoM(id); dica(`${META_M(id)}. Já tens ${n} de ${max}.`, 5); }); return true;
}
function cartaMissao(id) {
  const m = MISSOES[id], ja = estadoM(id) === 1, [t, j] = m.alvo, jogo = t === 'jogo' && j !== 'escola'; M.parado = 'carta';
  const joga = () => abreEnigma(j, GRAU_MISSAO[j](), ganhou => { if (!ganhou) { dica(`Quando quiseres, volta a falar com ${artigo(m.de)} ${nomeV(m.de)}.`, 4); return; } J.enigmas++; falaMissao(m.de); }, { titulo: m.nome });
  abre({ titulo: m.nome, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p class="metaM">${META_M(id)}</p><p class="premio">Prémio: ${moedasTxt(m.moedas)} e uma carta à escolha</p>${m.trab ? `<p class="trabM"><b>${Maius(artigo(m.de))} ${nomeV(m.de)} passa a trabalhar contigo.</b> ${TRABALHOS[m.trab]}.</p>` : ''}`,
    botoes: [[ja ? 'Vamos a isso!' : 'Aceito a missão!', () => { if (!ja) { aceitaM(id); Som.toca('evolui'); if (M.i < 0) refazVila(); guarda(); } if (jogo) { joga(); return; } segue(); const [n, max] = quantoM(id); if (n >= max) diz('missao', { id }); else dica(META_M(id) + '.', 5); }], ['Agora não', segue, 'outro']] }); retratoV(m.de, $('cRetrato'), m.de === 'gigante' ? 4.4 : 4.9, 214, 322);
}
let tituloAntes = '';
function cartaPremioM(id) {
  const m = MISSOES[id], t = titulo(), novo = tituloAntes && t !== tituloAntes; M.parado = 'carta'; Som.toca('grande'); faiscas(M.luis.x, M.luis.y - 30, 40, ['#ffd23c', '#ffffff', '#8fe05a'], 260, 6);
  abre({ titulo: 'Missão cumprida!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>${m.trab ? `<p><b>${Maius(artigo(m.de))} ${nomeV(m.de)} trabalha para ti!</b><br>${TRABALHOS[m.trab]}.</p>` : `<p>${Maius(artigo(m.de))} ${nomeV(m.de)} ficou muito feliz.</p>`}<div class="conta"><div>Moedas<b>+${m.moedas}</b></div><div>Aldeia<b>Nível ${nivelH('aldeia')}</b></div></div>${novo ? `<p class="premio">Novo título: ${t}!</p>` : ''}`, botoes: [['Boa!', () => { tituloAntes = t; segue(); escolhePoderes(() => { if (novo) letreiro(t + '!', M.luis.x, M.luis.y - 118, '#ffe27a', 28, 1.8); }); }]] });
  retratoV(m.de, $('cRetrato'), m.de === 'gigante' ? 4.4 : 4.9, 214, 322);
}

/* ---------- O mapa: força da vila, missões e atalhos ---------- */
function viaja(x, y) { segue(); const L = M.luis; Object.assign(L, { x, y, vx: 0, vy: 0, ex: 0, ey: 0 }); empurra(L, 15); prende(M, L, 18); cam.x = L.x; cam.y = L.y; clareia(0.9, '#ffffff'); Som.toca('voo'); faiscas(L.x, L.y - 20, 18, ['#ffffff', '#bff0ff'], 190, 5); }
const REI_PEDE = { gente: 7, aldeia: 15 }, aldeiaRei = () => (J.feitos.livro20 ? 9 : REI_PEDE.aldeia), podeSerRei = () => !J.rei && J.feitos.pais && J.fim && quantosTrab() >= REI_PEDE.gente && nivelH('aldeia') >= aldeiaRei();
const ONDE_M = id => ({ horta: LUGARES.horta, quinta: LUGARES.quinta }[id] || null);
/* A Academia passa para o princípio da lista enquanto houver lá alguma coisa para fazer */
const sitioAca = () => [podeTorneio() ? 'Torneio' : 'Academia', ARCO_A.x - 22, ARCO_A.y + 58], chamaAca = () => temAcademia() && (!J.feitos.azrakh || podeTorneio());
const sitiosV = () => (chamaAca() ? [sitioAca()] : []).concat([['Horta', 'horta', 0, 50], ['Quinta', 'quinta', 0, 60], ['Mercado', 'mercado', 0, 62], ['Armas', 'armaria', 0, 54], ['Poções', 'botica', 0, 50], ['Quartel', 'quartel', -120, 60], ['Escola', 'escola', 0, 56], ['Casa', 'casa', 0, 50], ['Forja', 'forja', 0, 50], ['Povo', 'povo', 0, 52]].filter(q => (q[1] === 'povo' ? J.vila.aberta : obraAberta(q[1]))).map(([n, k, dx, dy]) => [n, LUGARES[k].x + dx, LUGARES[k].y + dy]), [['Enigmas', LUGARES.torre.x, LUGARES.torre.y + 60], ['Norte', 0, PORTAS.N.y + 62], ['Sul', 0, PORTAS.S.y - 52], ['Leste', PORTAS.L.x - 84, PORTAS.L.y + 6], ['Oeste', PORTAS.O.x + 84, PORTAS.O.y + 6]], J.feitos.arena ? [['Arena', LUGARES.arena.x, LUGARES.arena.y + 130]] : [], temAcademia() && !chamaAca() ? [sitioAca()] : []);
function cartaMapa() {
  M.parado = 'carta'; confereAldeia(); const prox = proximaFenda(), ids = (primeiroDia() ? [] : Object.keys(MISSOES)).filter(id => estadoM(id) === 1 || (!estadoM(id) && MISSOES[id].quando())).sort((a, b) => prontaM(b) - prontaM(a) || estadoM(b) - estadoM(a)), P = podeIrCela() ? M.portais[3] : podeCerco() || portaCap(prox) ? null : M.portais.find(p => p.i === prox);
  abre({ titulo: titulo() + ' {N}', semFoco: true, fixo: true, corpo: `${J.vila.nome ? '<p class="vilaN">Aldeia: <b>{V}</b></p>' : ''}<button class="forcaV" id="bNivM" aria-label="Ver os meus níveis"><b>Nível ${meuNivel()}</b><i class="barraD"><i style="width:${restoN()}%"></i></i><span class="habs6">${HABS.map(h => `<span style="--c:${HAB[h].cor}">${svgHab(h, 25)}<b>${nivelH(h)}</b></span>`).join('')}</span></button>${J.feitos.pais && !J.rei ? `<p class="premio">Já tens ${Math.min(REI_PEDE.gente, quantosTrab())} de ${REI_PEDE.gente} ajudantes</p>` : ''}
    ${J.feitos.treino ? botaoLivro() : ''}${aSeguir() ? `<p class="premio">A seguir: ${aSeguir()}</p>` : ''}${ids.length ? `<p class="mTit2">Missões</p><div class="missoesL">${ids.map(id => { const s = prontaM(id) ? 'ok' : estadoM(id) ? 'meio' : 'novo', [n, max] = quantoM(id); return `<button data-m="${id}" class="${s}"><canvas width="104" height="104"></canvas><span><b>${MISSOES[id].nome}</b><em>${s === 'ok' ? 'Pronta! Vai buscar o prémio.' : s === 'novo' ? `Fala com ${artigo(MISSOES[id].de)} ${nomeV(MISSOES[id].de)}.` : `${META_M(id)}${max > 1 ? ` (${n} de ${max})` : ''}`}</em></span></button>`; }).join('')}</div>` : ''}
    <p class="mTit2">Ir depressa para</p><div class="atalhos">${sitioCap() ? `<button data-s="-2" class="fd">${sitioCap()[0]}</button>` : ''}${temMundo() ? '<button data-s="-3" class="fd">Reinos</button>' : ''}${viuFinal('guardar') ? '<button data-s="-4" class="fd">Sem Fim</button>' : ''}${P ? `<button data-s="-1" class="fd">${podeIrCela() ? 'Cela' : 'Fenda'}</button>` : ''}${sitiosV().map(([n], k) => `<button data-s="${k}" class="${!k && chamaAca() ? 'fd' : ''}">${n}</button>`).join('')}</div>`, botoes: [['Fechar', segue, 'outro']] });
  for (const b of $('cartao').querySelectorAll('.missoesL button')) { const id = b.dataset.m, q = MISSOES[id].de; retratoV(q, b.querySelector('canvas'), q === 'gigante' ? 1.7 : 2, 50, 106); b.onclick = () => { const p = M.gente.find(x => x.quem === q); if (!p) return; const lado = p.x > 0 ? -1 : 1; viaja(p.x + lado * 46, p.y + 14); }; }
  $('bNivM').onclick = () => { Som.toca('toque'); cartaNiveis(cartaMapa); }; if ($('bLivro')) $('bLivro').onclick = () => { Som.toca('toque'); cartaLivro(cartaMapa); };
  const l = sitiosV(); for (const b of $('cartao').querySelectorAll('.atalhos button')) b.onclick = () => { const k = +b.dataset.s; if (k < -3) { fecha(); entraSemFim(); } else if (k < -2) cartaMundo(cartaMapa); else if (k < -1) { fecha(); sitioCap()[1](); } else if (k < 0) viaja(P.x, P.y + 74); else viaja(l[k][1], l[k][2]); };
}
/* Como fazer crescer a Aldeia, com o que já se pode fazer agora */
function cartaForca(volta) {
  M.parado = 'carta'; confereAldeia(); const p = partesVila(), l = [['Prédios', p.obras], ['Povo', p.povo], ['Ajudantes', p.gente], ['Defesa', p.tropa], ['Família', p.extra]].filter(q => q[1]), V = J.vila.aberta;
  abre({ titulo: J.vila.nome || 'A tua aldeia', corpo: `<div class="forcaV"><b>${svgHab('aldeia', 30)} Nível ${nivelH('aldeia')}</b><i class="barraD"><i style="width:${restoH('aldeia')}%"></i></i><span>Faltam ${PONTOS - restoH('aldeia')} pontos para o nível ${nivelH('aldeia') + 1}</span></div>${l.length ? `<p>${l.map(q => `${q[0]} ${q[1] * 4}`).join(' · ')}</p>` : ''}<ul class="comoF"><li>Cumpre a missão de uma pessoa: <b>+40</b></li><li>Constrói ou melhora um prédio: <b>+32</b></li><li>Recruta um soldado: <b>+20</b></li>${V ? '<li>Faz uma casa ou contrata alguém: <b>+16</b></li>' : ''}</ul>`, botoes: [...(V ? [['Casa do Povo', () => cartaPovo(), 'azul']] : []), ['Missões e lugares', cartaMapa], ['Mudar o nome da aldeia', () => cartaNomeVila(() => cartaForca(volta), true), 'outro'], ['Voltar', volta || segue, 'outro']] });
}
/* Voltar a uma fenda já fechada: para treinar, apanhar moedas, comida e coisas perdidas */
function cartaExplora(i) {
  M.parado = 'carta'; const F = FENDAS[i], l = ativas().filter(id => MISSOES[id].alvo[0] === 'acha').map(id => { const [n, max] = quantoM(id); return `Faltam ${max - n} ${NOME_ACHADO[MISSOES[id].alvo[1]][1]}.`; });
  abre({ titulo: F.nome, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Esta fenda já está fechada. Podes voltar para treinar, apanhar moedas e comida.</p>${l.length ? `<p class="premio">${l.join(' ')}</p>` : ''}<p class="elF">Inimigos de ${svgElem(ELEM_FENDA[i], 30)} <b>${ELEM[ELEM_FENDA[i]].nome}</b></p>`, botoes: [...(i === 3 && J.rei && !J.cela ? [['Descer à cela dos dragões', () => cartaVaiCela()]] : []), ['Explorar', () => { fecha(); entraFenda(i); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaExplora(i)), 'outro'], ['Agora não', segue, 'outro']] });
  pintaEm($('cRetrato'), () => BICHOS[F.especies[2]](1, { humor: 'raiva', ox: 0, oy: 0.3, vira: 1, esp: F.especies[2] }), 4.6, 220, 312);
}

/* ---------- A bolsa: comida, água, poções especiais, amigo e tamanho da mochila ---------- */
function bolsa(faz) {                                                // devolve o que se escreve na segunda página da mochila
  const m = mala(), am = amigosDe(), prox = MALAS[(J.mala || 0) + 1];
  return { corpo: `<p class="mTit">Um amigo para as fendas</p><div class="mAm"><button data-am="" class="${J.amigo ? '' : 'on'}" aria-label="Ir sem ninguém"><b>Ninguém</b></button>${Object.keys(AMIGOS).map(q => `<button data-am="${q}" class="${am.includes(q) ? '' : 'falta'} ${J.amigo === q ? 'on' : ''}" aria-label="${am.includes(q) ? AMIGOS[q].nome : 'Amigo por conquistar'}"><canvas width="120" height="120"></canvas></button>`).join('')}</div>
    ${J.elemental ? `<p class="mTit">O teu elemental</p><div class="mAm el3">${Object.keys(ELEMENTAIS).map(q => `<button data-el="${q}" class="${J.elemental === q ? 'on' : ''}" aria-label="${ELEMENTAIS[q].nome}"><canvas width="120" height="120"></canvas></button>`).join('')}</div>` : ''}<p class="mTit">Poções especiais: ${quantasPoc()} de ${m.poc}</p><div class="mPoc">${Object.keys(POCOES).map(p => `<button data-pe="${p}" class="${J.pocE[p] ? '' : 'falta'} ${J.pocSel === p && J.pocE[p] ? 'on' : ''}" aria-label="${POCOES[p].nome}"><canvas width="120" height="120"></canvas>${J.pocE[p] ? `<i>${J.pocE[p]}</i>` : ''}</button>`).join('')}</div>
    <p class="mTit">Lanche e água para as fendas</p><div class="mLan">${Array.from({ length: m.lanche }, (_, k) => `<span class="${J.lanche[k] ? 'on' : ''}">${J.lanche[k] ? `<canvas data-l="${J.lanche[k]}" width="100" height="100"></canvas>` : ''}</span>`).join('')}<em>${svgElem('agua', 26)} ${J.cantil} de ${m.cantil}</em></div>
    ${prox ? `<button class="bt azul" id="bMala" ${J.moedas < prox.custo ? 'disabled' : ''}>${J.moedas < prox.custo ? `Mochila maior: faltam ${moedasTxt(prox.custo - J.moedas)}` : `Mochila maior: ${moedasTxt(prox.custo)}`}</button>` : ''}`,
  liga(c, diz2) {
    for (const b of c.querySelectorAll('[data-am]')) { const q = b.dataset.am; if (q) pintaEm(b.querySelector('canvas'), () => gente(1, { quem: q, ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), q === 'gigante' ? 1.75 : 2.05, 58, 112); b.onclick = () => { if (q && !am.includes(q)) { Som.toca('nao'); diz2(`<b>Ainda não.</b> ${q === 'princesa' ? 'Salva a princesa Inês primeiro.' : q === 'darian' && darianFora() ? 'O Darian foi-se embora. Mas um dia há de voltar.' : AMIGOS[q].escola ? 'Passa primeiro o exame da Academia.' : `Cumpre a missão ${artigo(q) === 'a' ? 'da' : 'do'} ${nomeV(q)}.`}`, true); } else { J.amigo = q || null; Som.toca('evolui'); diz2(q ? `<b>${AMIGOS[q].nome} vai contigo!</b> ${AMIGOS[q].dica}` : adapta('Vais sozinh{o|a}.')); } faz(); }; }
    for (const b of c.querySelectorAll('[data-el]')) { const q = b.dataset.el; pintaEm(b.querySelector('canvas'), () => elemental(1, { q, ox: 0.2, oy: 0, vira: 1, humor: 'calmo' }), 2, 60, 100); b.onclick = () => { J.elemental = q; Som.toca('evolui'); diz2(`<b>${ELEMENTAIS[q].nome} vai contigo!</b> ${ELEMENTAIS[q].dica}`); faz(); }; }
    for (const b of c.querySelectorAll('[data-pe]')) { const p = b.dataset.pe; pintaEm(b.querySelector('canvas'), () => iconePocao(p), 1.75, 60, 64); b.onclick = () => { if (J.pocE[p]) { J.pocSel = p; Som.toca('pocao'); diz2(`<b>${POCOES[p].nome}.</b> ${POCOES[p].dica}`); } else { Som.toca('nao'); diz2(`<b>${POCOES[p].nome}.</b> Compra-a na Casa das Poções${J.obras.botica < POCOES[p].nivel ? `, no nível ${POCOES[p].nivel}` : ''}.`, true); } faz(); }; }
    for (const q of c.querySelectorAll('[data-l]')) pintaEm(q, FOTOS[BENS[q.dataset.l].foto][1], 1.5, 50, 50);
    const mb = c.querySelector('#bMala'); if (mb) mb.onclick = () => { J.moedas -= prox.custo; J.mala++; if (M && M.i < 0) encheMala(); guarda(); Som.toca('evolui'); const n = mala(); diz2(`<b>Mochila maior!</b> Agora levas ${n.armas === 1 ? 'uma arma' : `${n.armas} armas`}, ${n.lanche} lanches, ${n.cantil} goles de água e ${n.poc} poções especiais.`); faz(); };
  } };
}

/* ---------- Chegar à vila, bandidos de vez em quando e a coroa ---------- */
function trouxeram() { const t = J.trouxe, l = Object.keys(t).filter(b => t[b] > 0).map(b => (b === 'moedas' ? moedasTxt(t[b]) : quantos(b, t[b]))); J.trouxe = {}; return l.length ? `Enquanto estiveste fora, ${l.length > 1 || !/^1 /.test(l[0]) ? 'trouxeram-te' : 'trouxeram-te'} ${junta(l)}!` : ''; }
function vigiaVila() {
  if (!M || M.i >= 0 || M.raide || M.chefe || M.anel || M.parado || conversa || !$('fundo').hidden || !J.feitos.treino) return; if (!tituloAntes) tituloAntes = titulo();
  if (podeSerRei() && M.tempo > 1.5) { coroacao(); return; } if (M.novidade) { M.novidade = 0; quandoDer(novidades, 1); return; }
  if (!J.vila.aberta && J.fechadas >= 1 && J.feitos.regresso1 && J.feitos.vila4 && !podeCerco() && M.tempo > (J.fechadas > 1 ? 2.5 : 24)) { abreVila(); return; }
  if (J.vila.aberta && M.tempo > 46 && faltaConvite() && !podeCerco() && !(podeAtacar() && faltaAtaque() < 12)) { daConvite(); return; }
  vigiaAtaque();
}
function coroacao() { calaDica(); Som.musica('festa'); fala(GUIAO.coroa(), () => { J.rei = 1; J.moedas += 100; J.escolhas++; medidas.clear(); guarda(); Som.toca('coroa'); clareia(1, '#fff3bf'); treme(8); for (let k = 0; k < 4; k++) setTimeout(() => { if (M) faiscas(M.luis.x + entre(-120, 120), M.luis.y - entre(20, 140), 34, ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a', '#ffffff'], 300, 7); }, k * 260); cartaRei(); }, 'coroa'); }
function cartaRei() { M.parado = 'carta'; tituloAntes = titulo(); confereAldeia(); abre({ titulo: '{Rei|Rainha} {N}!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Começaste como {um rapaz normal. Agora és o rei|uma rapariga normal. Agora és a rainha} desta vila!</p><div class="conta"><div>Aldeia<b>+160</b></div><div>Os teus golpes<b>+10%</b></div><div>Moedas<b>+100</b></div></div><p class="premio">{Um rei|Uma rainha} protege toda a gente.</p>`, botoes: [['Viva {o rei|a rainha}!', () => { segue(); Som.musica('vila'); escolhePoderes(() => { for (const p of M.gente.slice(0, 5)) balao(p, escolhe(['Viva {o rei|a rainha}!', 'Majestade!', 'Viva!']), 3); quandoDer(novidades, 4); }); }]] }); pintaEm($('cRetrato'), () => luis(1, { patamar: patamar(), rei: 1, espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 4.6, 214, 326); }
