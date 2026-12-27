/* =====================================================================
   8k. OS SÍTIOS NOVOS NO ECRÃ, e os capítulos 5 a 8: a aldeia de pé, o
   torneio de equipas no Coliseu e as ruínas dos Guardiões
   ===================================================================== */
/* ---------- Entrar e sair de um sítio ---------- */
function mostraLugar(depois) { enfeita(); estado = 'jogo'; mostra('hud'); clareia(0.9, '#ffffff'); Som.musica(musicaDaqui()); calaDica(); guarda(); if (depois) depois(); }
Object.assign(TEMAS, {
  coliseu: { chao: '#d9b67e', m1: '#cda769', m2: '#e3c491', fora: '#8a5a34', borda: '#a4763f', luz: '#ffe9b8', ar: 'faulha' }, ruinas: { chao: '#5f5648', m1: '#544b3f', m2: '#6d6353', fora: '#1c1622', borda: '#3a3226', luz: '#c9b88f', ar: 'esporo' },
});
Object.assign(LUGAR.coliseu, { nome: 'Grande Coliseu', musica: () => 'torneio', larg: 118, chao: chaoColiseu, fila(fila) { for (let k = 0; k < 7; k++) { const a = -Math.PI * 0.93 + k / 6 * Math.PI * 0.86; fila.push([COLI.arena.y + Math.sin(a) * 236, 81, { x: COLI.arena.x + Math.cos(a) * 252, y: COLI.arena.y + Math.sin(a) * 236, k }]); } }, setas(alvos) { const q = M.pessoas.find(p => p.q === 'mestra'); if (!M.peleja && !M.chefe && q) alvos.push([q, '#ffd84a', 'Torneio']); }, texto: () => (M.peleja ? textoPeleja() : M.chefe ? '' : M.evento === 'reinos' ? `Reinos amigos ${aliados()}/6` : 'Coliseu') });
Object.assign(LUGAR.ruinas, {
  nome: 'Ruínas dos Guardiões', musica: () => 'enigma', larg: 96, fila(fila) { if (M.porta) fila.push([M.porta.y, 82, M.porta]); },
  chao(t) { if (M.porta) { g.strokeStyle = '#7a6d55'; g.lineWidth = 66; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, M.entrada.y); g.lineTo(0, M.porta.y + 20); g.stroke(); } if (M.sala === 1) chaoRelogio(t); if (M.sala === 3) chaoCaminho(t); if (M.sala === 4) { const A9 = RUI.arena; e(A9.x, A9.y + 5, A9.r + 18, (A9.r + 18) * 0.92, '#3a3226'); e(A9.x, A9.y, A9.r + 12, (A9.r + 12) * 0.92, '#8d8066'); e(A9.x, A9.y, A9.r, A9.r * 0.92, '#a39573'); g.strokeStyle = '#6e614c'; g.lineWidth = 5; for (const k of [0.8, 0.5]) { g.beginPath(); g.ellipse(A9.x, A9.y, A9.r * k, A9.r * k * 0.92, 0, 0, TAU); g.stroke(); } grupo(A9.x, A9.y, 0, 4.6, 4.2, () => { g.globalAlpha = 0.35; passe = 0; SIMB_GUARDA(); g.globalAlpha = 1; }); } },
  porCima() { if (M.sala === 3) { const q = M.pessoas[0]; escuro([[M.luis.x, M.luis.y - 20, 112], [q.x, q.y - 20, 150], ...M.cam.pisadas.slice(-9).map(([c, r]) => { const p = casaXY(c, r); return [p.x, p.y, 48]; })], 0.93); } },
  texto: () => (M.peleja ? textoPeleja() : M.sala === 1 && M.rel.vivo ? `Horas ${M.rel.ronda}/${M.rel.rondas}` : `Sala ${M.sala + 1} de 5`),
  pergunta: () => (M.sala === 1 && M.rel.vivo && M.rel.alvo ? Maiu(dizHoras(...M.rel.alvo)) : M.sala === 3 && M.cam.vivo && passoCam() ? passoCam().en : ''),
  setas(alvos) { if (M.sala === 4) { if (!M.peleja && passo8() < 7) alvos.push([RUI.arena, '#ffd84a', 'Guardiões']); } else if (M.sala === 1 && !M.aberta) { if (!M.rel.vivo) alvos.push([RUI.rel, '#ffd84a', '']); } else if (M.porta) alvos.push([{ x: 0, y: M.porta.y + 30 }, '#ffd84a', 'Porta']); },
});
const textoPeleja = () => { const n = M.monstros.filter(m => m.pel && !m.aliado).length; return M.peleja.todos ? `De pé: ${n + 1}` : `Adversários: ${n}`; };
/* Desenha as pessoas e as coisas de um sítio. Os números 80 a 99 são daqui */
function desenhaLugar(tipo, o, t, nums) {
  if (DESENHA_L[tipo]) { DESENHA_L[tipo](o, t, nums); return; }
  if (tipo === 80) {
    const esc = o.q === 'gigante' ? 1.24 : 1.02, quem = !['darian', 'mira', 'golias2'].includes(o.q) && !/^[cr]\d$/.test(o.q), alto = o.q === 'gigante' ? 96 : o.q === 'darian' ? 70 : 66, y = o.y - (o.pulo > 0 ? Math.sin((0.5 - o.pulo) / 0.5 * Math.PI) * 13 : 0), per = dist(o, M.luis) < 170;
    if (o.desenha) { o.desenha(o, t, nums); return; } e(o.x, o.y + 2, 14 * esc, 5 * esc, 'rgba(12,6,16,.25)'); ator(quem ? gente : quemC, o.x, y, esc, o.vira, (o.t + o.cx) * (o.anda ? 7 : 1), { quem: o.q, humor: o.sente || o.humor, anda: o.anda, acena: o.q === 'mira' && (per || o.claque), ox: 0.6, oy: 0.1, vira: 1 }); if (o.lanterna) lanterna(o.x + 22, o.y + 2, t);
    if ((per || o.fixo) && !o.claque) nums.push([quem ? nomeV(o.q) : VOZES[o.q] ? nomeV(o.q) : nomeColega(o.q), o.x, o.y - alto - 6, 16, '#ffffff', 1]); if (o.sinal && o.sinal()) marcas4.push(['novo', o.x, o.y - alto - 32]);
  } else if (tipo === 81) bandR(o.x, o.y, 1, o.k, t); else if (tipo === 82) { portaRuina(o.x, o.y, M.aberta ? 3 : M.acesos || 0, M.aberta ? (M.portaT || 0) * 1.4 : 0, t, M.sala); if (!M.aberta && dist(o, M.luis) < 210 && M.sala !== 1) nums.push([M.sala ? 'Parede das estátuas' : 'Porta dos três olhos', o.x, o.y + 22, 16, '#ffffff', 1]); if (M.aberta) nums.push(['Entra!', o.x, o.y + 26, 19, '#8fe05a', 1 + 0.05 * Math.sin(t * 6)]); }
}
function filaLugar(fila, ve) { for (const p of M.pessoas) if (ve(p.x, p.y, 110)) fila.push([p.y, 80, p]); const L9 = LUGAR[M.lugar]; if (L9.fila) L9.fila(fila, ve); }
/* O botão de ação, num destes sítios */
function fazLugar(c) { const f = FAZ_LUGAR[`${M.lugar}.${c.a}`]; if (f) f(c); else M.parado = null; }
const FAZ_LUGAR = {};

/* ---------- Lutas de equipas: o que se vê e o que vem a seguir ---------- */
/* O nome e a vida de cada lutador: azul para os amigos, vermelho para os outros */
function barraPel(m, alto, nums) {
  const w = 46, y = alto + 13, k = lim(m.vida / m.vidaMax, 0, 1); g.fillStyle = TINTA; g.beginPath(); g.roundRect(m.x - w / 2 - 3, y - 3, w + 6, 11, 5); g.fill(); g.fillStyle = m.aliado ? '#1f4fa0' : '#5a2440'; g.fillRect(m.x - w / 2, y, w, 5); g.fillStyle = m.aliado ? '#5fd0ff' : '#ff5a5f'; g.fillRect(m.x - w / 2, y, w * k, 5); nums.push([m.nome, m.x, alto - 2, 16, m.aliado ? '#bff0ff' : '#ffffff', 1]);
}
/* Um amigo caído: fica sentado, com estrelas à volta, e um círculo que se enche quando o herói está ao pé */
function desenhaCaido(m, t, nums) {
  const k = 1 - lim(m.fora / 8, 0, 1), per = dist(m, M.luis) < 56; g.save(); g.translate(m.x, m.y - 4); g.rotate(-1.3 * m.vira); ator(BICHOS[m.esp], 0, 0, escala(m), m.vira, 1, { quem: m.quem, humor: 'tonto', anda: 0, ox: 0, oy: 0, vira: 1 }); g.restore(); for (let i = 0; i < 3; i++) { const q = t * 4 + i * 2.1; e(m.x - 30 * m.vira + Math.cos(q) * 14, m.y - 24 + Math.sin(q) * 5, 3.2, 3.2, '#ffe27a'); }
  g.lineWidth = 9; g.strokeStyle = TINTA; g.beginPath(); g.arc(m.x, m.y - 6, 50, 0, TAU); g.stroke(); g.lineWidth = 5; g.strokeStyle = per ? '#8fe05a' : '#5fd0ff'; g.beginPath(); g.arc(m.x, m.y - 6, 50, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.02, k)); g.stroke(); nums.push([per ? 'Força!' : 'Ajuda!', m.x, m.y - 78, 19, per ? '#8fe05a' : '#ffffff', 1 + 0.06 * Math.sin(t * 8)]);
}
Object.assign(REACOES_V, {
  peleja() { Som.toca('ruge'); Som.musica('luta'); largaTudo(); calaDica(); letreiro('Lutem!', M.luis.x, M.luis.y - 120, '#ffe27a', 38, 1.3); },
  golpeL({ m, por }) { if (longe(m)) return; faiscas(m.x, m.y - 24, 6, [m.aliado ? '#ff8a8a' : '#ffffff', '#ffd84a'], 140, 4); Som.toca('bate', 0); void por; },
  amigoCai({ m }) { letreiro(`${m.nome} caiu!`, m.x, m.y - 86, perdes, 22, 1.4); Som.toca('perde'); umaVez('amigoCai', `${m.nome} caiu! Fica ao pé ${m.quem === 'mira' ? 'dela' : 'dele'} para ${m.quem === 'mira' ? 'a' : 'o'} ajudares a levantar-se.`, 5); },
  levantou({ m }) { letreiro('De pé outra vez!', m.x, m.y - 86, '#8fe05a', 22, 1.3); anel(m.x, m.y - 10, 70, '#8fe05a', 0.5, 8); Som.toca('cura'); },
  tombou({ m, por }) { faiscas(m.x, m.y - 14, 30, ['#ffffff', '#ffd84a'], 260, 6); anel(m.x, m.y - 8, 70, '#ffffff', 0.4); Som.toca('grande'); letreiro(`${por && por.nome ? por.nome : 'Alguém'} venceu ${m.nome}!`, m.x, m.y - 84, '#ffffff', 19, 1.6); },
  pelejaFim({ ganhou }) {
    const L = M.luis, P = M.peleja; if (ganhou) { treme(14); clareia(0.8); Som.toca('grande'); letreiro(M.andar ? `Andar ${M.andar} feito!` : P.todos ? 'Ficaste de pé!' : 'A tua equipa venceu!', L.x, L.y - 124, '#ffe27a', 32, 2); faiscas(L.x, L.y - 30, 44, ['#ffd23c', '#ffffff', '#8fe05a'], 280, 6); } else { faiscas(L.x, L.y - 20, 30, ['#ffffff', '#ffc22e', '#2d6fd2'], 230, 5); treme(12); clareia(0.5, '#ff4a4a'); Som.toca('perde'); }
    const m9 = M; if (ganhou) M.parado = 'fala'; setTimeout(() => { if (M !== m9 || M.peleja !== P) return; M.peleja = null; M.anel = null; (ganhou ? P.vence : P.perde)(); }, 1400);
  },
  portaS({ x, y }) { treme(10); Som.toca('aterra'); Som.toca('bau'); faiscas(x, y - 40, 34, ['#ffe27a', '#ffffff', '#c4b694'], 260, 6); anel(x, y - 30, 120, '#ffe27a', 0.7, 12); },
  passouPorta({ sala }) { if (M.lugar === 'ruinas') { fecha(); entraRuinas(sala + 1); } },
  horaS({ h, m }) { Som.toca('sino'); letreiro(Maiu(dizHoras(h, m)), RUI.rel.x, RUI.rel.y - 60, '#ffe27a', 34, 2.4); if (M.rel.ronda < 1) dica('Pisa a pedra das horas. Depois, pisa a pedra dos minutos.', 6); },
  horaMeio() { const R = M.rel, m9 = R.alvo[1]; letreiro('Agora os minutos!', M.luis.x, M.luis.y - 100, '#8fdcf7', 24, 1.5); if (R.ronda < 1) dica(m9 ? `${m9} minutos: conta de cinco em cinco, a partir do 12.` : 'Sem minutos, o ponteiro grande fica no 12.', 5); },
  horaErro({ n, vezes }) { const [h, m9] = M.rel.alvo; dica(vezes > 1 ? `Procura a pedra verde. ${Maiu(dizHoras(h, m9))}: primeiro o ${h}, depois o ${m9 / 5 || 12}.` : `Pisaste o ${n}. Vamos outra vez: ${dizHoras(h, m9)}. Primeiro as horas!`, 6); },
  horaFim() { J.feitos.c8 = Math.max(passo8(), 4); ganha('matematica', 20); guarda(); quandoLivre(200, () => fala(GUIAO.salaFim8[1], () => abrePortaS()), 0); },
  ordemEn({ p, k, outra }) { const q = M.pessoas[0]; q.vira = M.luis.x < q.x ? -1 : 1; balao(q, p.en, 30); falaEn(p.en, 'mira'); Som.toca('fala', 480); if (outra) dica(M.cam.vezes > 1 ? `A Mira disse: ${p.pt.toLowerCase().replace('!', '.')}` : 'Não era por aí! Ouve outra vez a Mira.', 4.5); else if (k === 0) dica('Vai devagar. A Mira diz-te por onde ir.', 5); else if (p.espera) umaVez('waitEn', 'Wait quer dizer espera. Não te mexas!', 3.5); },
  pedraCai({ x, y }) { Som.toca('parte'); Som.toca('aterra'); treme(8); faiscas(x, y, 18, ['#c4b694', '#8d8066'], 190, 5); letreiro('Oh no!', x, y - 50, '#ffb08a', 26, 1); },
  caminhoFim({ quedas }) { J.feitos.c8 = Math.max(passo8(), 6); ganha('ingles', 20); guarda(); baloes = []; Som.toca('grande'); clareia(0.8, '#fff3bf'); letreiro('Well done!', M.luis.x, M.luis.y - 110, '#8fe05a', 32, 1.8); void quedas; quandoLivre(700, () => fala(GUIAO.salaFim8[3], () => { fecha(); entraRuinas(4); }, 'escuroC'), 0); },
  quatroFim({ salvos, total, queimou }) {
    J.moedas += 40; M.luis.vida = vidaMax(); poePovo(); guarda(); Som.musica('festa'); Som.toca('grande'); faiscas(M.luis.x, M.luis.y - 30, 44, ['#ffd23c', '#ffffff', '#8fe05a'], 280, 6); fala(GUIAO.quatroFim, () => fimCap5(salvos, total, queimou));
  },
});

/* ---------- O fim de um capítulo: o prémio e o que vem a seguir ---------- */
function cartaCap(n, op) {
  if (M) M.parado = 'carta'; Som.toca('coroa'); const cat = op.cat; abre({ titulo: op.titulo || `Capítulo ${n} feito!`, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>${op.texto || ''}${cat !== undefined ? `<p class="premio">Nova categoria: ${NOMES_CAT[cat]}</p>` : ''}`, botoes: op.botoes }); pintaEm($('cRetrato'), op.desenho, op.esc || 4.4, op.x || 220, op.y || 322);
}
/* Mostra o número e o nome do capítulo, uma só vez por cada um */
function abreCap(n) { if (J.feitos['tit' + n]) return false; J.feitos['tit' + n] = 1; tituloCap(n); guarda(); return true; }
const fimExtra = n => { if (J.extra === n) J.extra = 0; };

/* ---------- Capítulo 5: A Aldeia de Pé ---------- */
const listaT = l => junta(l.map(q => `${artigo(q)} ${nomeV(q).split(',')[0]}`));
function comecaCap5() { tituloCap(5); J.feitos.tit5 = 1; fala(GUIAO.cap5(), () => { cumpre('cap5v'); if (!M.gente.some(p => p.quem === 'mira')) { const p = PESSOAL.find(q => q.quem === 'mira'); M.gente.push({ ...p, cx: p.x, cy: p.y, t: 1, vira: -1, anda: 0, humor: 'calmo', espera: 2, alvo: null, ola: 0, fora: false }); } dica('Segue as setas amarelas: há quatro pessoas à tua espera.', 6); }); }
function comecaTarefa(q) {
  const h = TAREFAS5[q], nao = () => fala(GUIAO.tarefaNao, () => {}), sim = () => {
    ganha(h, 28); J.enigmas++; Som.toca('moeda'); if (q === 'avo') { guardaBem('milho', 5); guardaBem('feijao', 3); } else if (q === 'padeiro') J.moedas += 25; else if (q === 'mira') { guardaBem('banana', 3); guardaBem('pao', 2); J.pocoes = maxPocoes(); } else { if (J.obras.muralha < 2) J.obras.muralha++; for (const l of NOMES_L) J.vila.lados[l].v = 1; if (M.i < 0) { const m9 = M; m9.muro = fazMuro(); for (const t of m9.muro.torres) if (!m9.obst.some(o => o.torre && Math.hypot(o.x - t.x, o.y - t.y) < 4)) m9.obst.push({ x: t.x, y: t.y, r: 21, tipo: 'nada', torre: 1 }); poeGuardas(); } }
    cumpre('t5_' + q); fala(GUIAO.tarefaFim[q], () => { const l = Object.keys(TAREFAS5).filter(v => !fezTarefa(v)); if (l.length) dica(`Boa! Falta ${listaT(l)}.`, 5); else quandoDer(() => perguntaQuatro(), 1); });
  };
  fala(GUIAO.tarefa[q], () => { if (q === 'avo') abreEnigma('ordena', grauLicao(5, 'logica'), g2 => (g2 ? sim() : nao()), { titulo: 'O plano da Avó', listas: PLANOS5, rondas: 3, h: 'logica', semPontos: true }); else licao(5, h, g2 => (g2 ? sim() : nao()), { titulo: { padeiro: 'A banca do mercado', mira: 'A loja da Mira', guarda: 'A rosa dos ventos' }[q] }); });
}
/* Abre uma lição de um capítulo: rondas perguntas daquela matéria */
function licao(n, h, depois, op) { op = op || {}; abreEnigma('aula', grauLicao(n, h), depois, { titulo: op.titulo || temaDe(n, h), h, pergunta: aulaDe(n, h), rondas: op.rondas || 5, semPontos: true, ...op }); }
function perguntaQuatro() {
  if (!M || M.i >= 0 || !faltaQuatro()) return; M.parado = 'carta'; abre({ titulo: 'Quatro portões!', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="300"></canvas><p>Vêm quatro grupos de bandidos, um por cada portão. O Guarda grita de que lado vêm, e tu corres para lá.</p>', botoes: [['Tocar o sino!', () => { segue(); Som.toca('sino'); fala(GUIAO.quatro, () => comecaQuatro()); }], ['Escolher arma e poderes', () => cartaMochila(perguntaQuatro), 'outro'], ['Ainda não', () => { segue(); dica('Fala com o Guarda, a sul, quando estiveres pront{o|a}.', 5); }, 'outro']] }); pintaEm($('cRetrato'), rosaVentos, 1.95, 220, 150);
}
/* Em cada grupo, o Guarda grita o lado. A seta vermelha só aparece uns segundos depois: primeiro, pensa-se */
const GATE_EN = { N: 'North', L: 'East', S: 'South', O: 'West' };
function levaQuatro(l) { M.raide.viuL = relogio; const L = M.luis; letreiro(`Portão ${LADOS[l]}!`, L.x, L.y - 128, '#ffde4a', 36, 2.6); letreiro(`${GATE_EN[l]} gate!`, L.x, L.y - 94, '#bff0ff', 24, 2.6); dica(`O Guarda grita: «${Maiu(LADOS[l])}!»`, 4); Som.toca('sino'); setTimeout(() => Som.toca('ruge'), 500); }
function rosaPequena() { g.save(); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.translate(48, H < 480 ? H * 0.5 : 268); g.scale(0.62, 0.62); e(0, 0, 78, 78, 'rgba(28,19,32,.55)'); contorna(rosaVentos); g.restore(); }
/* A rosa dos ventos, com as letras dos quatro lados */
const rosaVentos = () => { E(0, 0, 52, 52, '#fff6df'); for (const [a, c, c2] of [[0, '#e2503a', '#ad3322'], [Math.PI / 2, '#2f7fe0', '#1f57a4'], [Math.PI, '#e2503a', '#ad3322'], [-Math.PI / 2, '#2f7fe0', '#1f57a4']]) grupo(0, 0, a, 1, 1, () => { F('M0 -46 L10 -8 L0 0 L-10 -8Z', c); D('M0 -46 L10 -8 L0 0Z', c2); }); E(0, 0, 6, 6, '#ffc22e'); for (const [n, x, y] of [['N', 0, -61], ['L', 62, 0], ['S', 0, 62], ['O', -62, 0]]) letraS(n, x, y, 24, '#ffffff'); };
function fimCap5(salvos, total, queimou) {
  J.feitos.cap5 = 1; J.feitos.quatro = 1; J.escolhas += 2; fimExtra(5); const semeia9 = J.obras.horta > 0 && !temTrab('semeador') && livres() > 0; if (semeia9) J.vila.trabs.semeador = 1; if (M.i < 0) poePovo(); guarda(); confereAldeia(); void queimou;
  cartaCap(5, { titulo: 'A aldeia está de pé!', texto: `<p>Salvaste ${salvos} de ${total} casas. +40 moedas.</p>${semeia9 ? '<p>E já tens o teu primeiro trabalhador: um <b>Semeador</b>, que semeia a horta mesmo quando não estás cá.</p>' : ''}`, desenho: () => { grupo(0, -8, 0, 1.25, 1.25, () => COISAS[`pH.${Math.max(1, J.obras.muralha)}.1`][3](0)); for (const [fn, x, o] of [[darian, -36, {}], [mira, 36, { acena: 1 }], [luis, 0, { patamar: patamar(), rei: J.rei, espada: J.espada ? LAMINAS[qualEspada()] : LAMINAS[0] }]]) grupo(x, x ? 6 : 14, 0, 1, 1, () => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o })); }, esc: 2.6, y: 288, botoes: [['Boa!', () => { segue(); Som.musica('vila'); escolhePoderes(() => quandoDer(novidades, 2)); }]] });
}

/* ---------- Capítulo 8: o torneio de equipas e as ruínas ---------- */
const EQ_NOME = 'Os Três Amigos';
function vaiColiseu(calado) {
  Som.toca('portal'); criarColiseu({ evento: 'equipas', dz: 3, pessoas: [['darian', -60, 268], ['mira', -118, 296]] }); M.pessoas[0].sinal = () => !M.peleja && passo8() < 2; mostraLugar(); if (calado) return; M.parado = 'carta';
  const vai = () => cartaEquipas(); if (!J.feitos.coli) { abreCap(8); setTimeout(() => { if (M && M.lugar === 'coliseu') fala(GUIAO.coliseu, () => { cumpre('coli'); vai(); }, 'coliseu'); }, 2300); } else vai();
}
FAZ_LUGAR['coliseu.pessoa'] = c => { const p = c.p; if (p.q === 'mestra') { cartaEquipas(); return; } fala([[p.q, falaAluno(p.q)]], () => {}); };
/* O quadro das equipas: quem joga com quem */
function cartaEquipas(aviso) {
  M.parado = 'carta'; const n = Math.min(2, passo8()), feito = n > 1, E9 = EQUIPAS[Math.min(1, n)], caras = [], linha9 = (nome, l, cls) => `<div class="equipaL ${cls}"><b>${nome}</b><span>${l.map(q => { caras.push(q); return '<canvas width="96" height="96"></canvas>'; }).join('')}</span></div>`;
  abre({ titulo: feito ? 'A vossa equipa ganhou!' : n ? 'A final' : 'A meia-final', semFoco: true, corpo: `<div class="equipasT">${linha9(EQ_NOME, ['darian', 'eu', 'mira'], 'nossa')}${feito ? '' : `<i>contra</i>${linha9(E9.nome, E9.quem, '')}`}</div>${feito ? '<p>A porta das ruínas está aberta para vocês.</p>' : `<p>${aviso ? `<b class="ouroT">${aviso}</b> ` : ''}Nível ${nivelCap(E9.nivel, 3)}. Três contra três, e depois as pistas para três.</p>`}`,
    botoes: feito ? [['Descer às ruínas', () => { fecha(); entraRuinas(Math.max(0, passo8() - 2)); }], ['Voltar à aldeia', () => { fecha(); vaiVila(); }, 'outro']] : [['Começar', comecaEquipa], ['Escolher arma e poderes', () => cartaMochila(() => cartaEquipas(aviso)), 'outro'], ['Ainda não', () => { segue(); dica('Quando quiseres jogar, fala com a Mestra Aurora.', 5); }, 'outro']] });
  const cs = [...$('cartao').querySelectorAll('.equipaL canvas')]; caras.forEach((q, k) => { const eu = q === 'eu'; pintaEm(cs[k], () => (eu ? luis : quemC)(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', quem: q, ...(eu ? { patamar: patamar(), rei: J.rei } : {}) }), 1.55, 48, 104); });
}
function comecaEquipa() {
  const n = passo8(), E9 = EQUIPAS[n], N9 = nivelCap(E9.nivel, 3); fecha(); fala(GUIAO.equipaAntes[n](), () => { M.pessoas = M.pessoas.filter(p => !['darian', 'mira'].includes(p.q)); comecaPeleja({ lugar: COLI.arena, nossos: [FICHA_DARIAN(N9), FICHA_MIRA(N9)], deles: fichasEq(E9, 3), tentou: J.feitos.tentou8 || 0, vence: () => venceuEquipa(n), perde: () => { J.feitos.tentou8 = (J.feitos.tentou8 || 0) + 1; guarda(); cartaQuaseL('A vossa equipa caiu. Mas os outros também já estão cansados!', () => vaiColiseu(true), comecaEquipa); } }); });
}
function cartaQuaseL(txt, volta, outra) { M.parado = 'carta'; Som.musica(musicaDaqui()); abre({ titulo: 'Quase!', corpo: `<p>${txt}</p><p>Não perdeste pontos nenhuns.</p>`, botoes: [['Tentar outra vez', () => { fecha(); volta(); outra(); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaQuaseL(txt, volta, outra)), 'outro'], ['Descansar um bocadinho', () => { fecha(); volta(); M.parado = null; }, 'outro']] }); }
function venceuEquipa(n) {
  vaiColiseu(true); J.feitos.tentou8 = 0; fala(GUIAO.equipaLuta[n](), () => pistasEquipa(n));
}
function pistasEquipa(n) {
  abreEnigma('equipa', grauLicao(8, 'logica') - (n ? 0 : 1), g2 => { if (!g2) { M.parado = 'carta'; abre({ titulo: 'Pistas para três', corpo: '<p>Só passam se juntarem as três pistas. Queres continuar?</p>', botoes: [['Continuar', () => { fecha(); pistasEquipa(n); }], ['Voltar mais tarde', () => { segue(); }, 'outro']] }); return; }
    ganha('logica', 24); J.enigmas++; J.moedas += 25; J.feitos.c8 = n + 1; guarda(); Som.toca('grande'); fala(GUIAO.equipaFim[n](), () => cartaEquipas(n ? '' : 'Passaram à final!')); }, { titulo: 'Pistas para três', rondas: 2 + n, semPontos: true });
}

/* As salas das ruínas. Quem fecha o jogo a meio volta à mesma sala */
function entraRuinas(sala) {
  sala = lim(sala, 0, 4); Som.toca('portal'); criarRuinas(sala); mostraLugar(); M.acesos = 0; M.parado = 'carta'; const k = 'salaR' + sala, vai = () => { cumpre(k); M.parado = null; if (sala === 0) dica('Vai até à porta dos três olhos.', 5); if (sala === 1) dica('Vai para o meio do relógio.', 5); if (sala === 2) dica('Vai até à parede das estátuas.', 5); if (sala === 3) { M.cam.vivo = true; dizPasso(); } if (sala === 4) dica('Vai para o meio quando estiverem prontos.', 5); };
  if (passo8() > 6) { M.parado = null; return; } if (!J.feitos[k]) fala(GUIAO.sala[sala], vai, ['ruinas', null, null, 'escuroC', 'guardioes'][sala] || undefined); else vai();
}
FAZ_LUGAR['ruinas.pessoa'] = c => { M.parado = null; const q = c.p.q; balao(c.p, q === 'mira' ? escolhe(['Look around!', 'What do you see?', 'We can do it!']) : escolhe(['Vamos, vamos!', 'Isto cheira a mofo.', 'Falta muito?']), 2.4); };
FAZ_LUGAR['ruinas.porta'] = () => {
  if (M.sala === 0) abreEnigma('equipa', grauLicao(8, 'logica'), g2 => { if (!g2) { M.parado = null; dica('A porta continua à vossa espera.', 4); return; } ganha('logica', 24); J.enigmas++; J.feitos.c8 = Math.max(passo8(), 3); M.acesos = 3; guarda(); fala(GUIAO.salaFim8[0], () => abrePortaS()); }, { titulo: 'A porta dos três olhos', rondas: 3, semPontos: true });
  else if (M.sala === 2) licao(8, 'cultura', g2 => { if (!g2) { M.parado = null; dica('As estátuas esperam. Já esperaram cem anos!', 4); return; } ganha('cultura', 28); J.enigmas++; J.feitos.c8 = Math.max(passo8(), 5); guarda(); treme(6); fala(GUIAO.salaFim8[2], () => { treme(24); clareia(1, '#1c1320'); Som.toca('bum'); fecha(); entraRuinas(3); }, 'desaba'); }, { titulo: 'As estátuas', rondas: 4 });
};
FAZ_LUGAR['ruinas.relogio'] = () => { M.parado = null; Object.assign(M.luis, { x: RUI.rel.x, y: RUI.rel.y }); novaHoraS(); };
FAZ_LUGAR['ruinas.guardioes'] = () => {
  M.parado = 'carta'; const N9 = nivelCap(34, 2); abre({ titulo: 'Os Guardiões de Pedra', corpo: `<canvas class="retrato" id="cRetrato" width="520" height="320"></canvas><p>Três guardiões, de nível ${N9}. O Darian e a Mira lutam contigo. Se um deles cair, vai ajudá-lo a levantar-se!</p>`, botoes: [['Lutar', () => { fecha(); lutaGuardioes(); }], ['Escolher arma e poderes', () => cartaMochila(FAZ_LUGAR['ruinas.guardioes']), 'outro'], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => { for (const [x, v] of [[-56, 1], [56, 3], [0, 4]]) grupo(x, v === 4 ? 6 : 0, 0, v === 4 ? 1.12 : 0.9, v === 4 ? 1.12 : 0.9, () => guardiaoP(1, { quem: 'g' + v, humor: 'raiva', ox: 0, oy: 0.2, vira: 1 })); }, 2.35, 260, 300);
};
function lutaGuardioes() {
  const N9 = nivelCap(34, 2); M.pessoas = []; comecaPeleja({ lugar: RUI.arena, nossos: [FICHA_DARIAN(N9), FICHA_MIRA(N9)], deles: GUARDAS3(N9), tentou: J.feitos.tentou8 || 0, vence: venceuGuardioes, perde: () => { J.feitos.tentou8 = (J.feitos.tentou8 || 0) + 1; guarda(); cartaQuaseL('Os Guardiões ficaram de pé. Mas já têm rachas!', () => { criarRuinas(4); mostraLugar(); }, lutaGuardioes); } });
}
function venceuGuardioes() {
  criarRuinas(4); mostraLugar(); M.parado = 'fala'; J.feitos.c8 = 7; J.feitos.tentou8 = 0; ganha('forca', 40); J.moedas += 60; J.escolhas += 2; guarda();
  fala(GUIAO.guardioes, () => { const nova = (J.categoria || 0) < 2; J.categoria = Math.max(2, J.categoria || 0); J.feitos.medalha = 1; cumpre('cap8'); fimExtra(8); cartaCap(8, { titulo: 'Medalha dos Guardiões!', texto: `<p>${J.fechadas < 4 ? 'O portão do Castelo do Corvo só deixa entrar Guardiões. E tu já és um!' : 'Nas portas mais antigas do reino lê-se: SÓ ENTRAM GUARDIÕES. E tu já és um!'}</p><p>+60 moedas e dois poderes à escolha.</p>`.replace('já és um!', eMenina() ? 'já és uma!' : 'já és um!'), cat: nova ? 2 : undefined, desenho: () => medalhaG(['#ffe27a', '#8a6242'], SIMB_GUARDA), esc: 4.6, y: 176, botoes: [['Voltar à aldeia', () => { fecha(); vaiVila(); }]] }); }, 'guardioes');
}

/* ---------- O que cada capítulo novo faz na aldeia ----------
   CAPS_V[n] = { novidades(): verdadeiro se mostrou alguma coisa; sitio(): [nome, vai] do sítio onde se joga;
                 aSeguir(): a linha do mapa; setas(alvos); sinal(q): a pessoa q tem o sinal amarelo; fala(q): verdadeiro se a conversa é com ela } */
const pronto5 = () => !!J.feitos.regresso1 && (capSolto(4) || (J.torneio > 2 && !!J.categoria)), CAPS_V = {
  5: {
    novidades() { if (!pronto5()) return false; if (!J.feitos.cap5v) { comecaCap5(); return true; } if (faltaQuatro()) { perguntaQuatro(); return true; } dica(`Falta ${listaT(Object.keys(TAREFAS5).filter(v => !fezTarefa(v)))}. Segue as setas amarelas!`, 5); return true; },
    aSeguir: () => (!pronto5() ? '' : faltaQuatro() ? 'Fala com o Guarda e defende os quatro portões.' : `Ajuda ${listaT(Object.keys(TAREFAS5).filter(q => !fezTarefa(q)))}.`),
    sinal: q => pedeTarefa(q) || (q === 'guarda' && faltaQuatro()), fala(q) { if (pedeTarefa(q)) { comecaTarefa(q); return true; } if (q === 'guarda' && faltaQuatro()) { perguntaQuatro(); return true; } return false; },
  },
  8: {
    novidades() { if (J.fechadas === 3 && J.feitos.rapto && !J.feitos.regresso3) { fala(GUIAO.regresso3v, () => { J.feitos.regresso3 = 1; guarda(); abreCap(8); quandoDer(() => dica('Vai ao Grande Coliseu. Está no mapa, ou pelo caminho da Academia!', 7), 5); }); return true; } if (!on8()) return false; dica(passo8() < 2 ? 'O torneio de equipas é no Grande Coliseu. Está no mapa!' : 'As ruínas dos Guardiões esperam por vocês. Estão no mapa!', 6); return true; },
    sitio: () => (on8() ? [passo8() < 2 ? 'Coliseu' : 'Ruínas', () => (passo8() < 2 ? vaiColiseu() : entraRuinas(passo8() - 2))] : null), aSeguir: () => (!on8() ? '' : passo8() < 2 ? 'Ganha o torneio de equipas, no Grande Coliseu.' : 'Passa as cinco salas das ruínas dos Guardiões.'),
  },
};
const on8 = () => !!J.feitos.regresso3 || J.extra === 8, capV = () => CAPS_V[capJoga()] || {};
/* O que há de novo na aldeia por causa destes capítulos. Devolve verdadeiro se houver alguma coisa */
function novidadesLivro() {
  const n = capJoga(); if (!J.livro || !n || !J.feitos.treino) return false; if (precisaAca(n) && faltaCap(J.fechadas) === n) { dica('O caminho agora passa pela Academia. Faz primeiro o exame!', 6); return true; }
  if (capV().novidades && capV().novidades()) return true;
  if (prontoTit(n) && !J.feitos['tit' + n]) { abreCap(n); quandoDer(novidades, 6); return true; }
  return false;
}
/* Os capítulos das fendas mostram o título quando já não há nada pelo meio */
const PRONTO_TIT = { 6: () => J.fechadas === 1 && J.feitos.regresso1, 7: () => J.fechadas === 2 && J.feitos.rapto, 10: () => J.fechadas === 3 && J.feitos.regresso3, 12: () => J.fechadas === 4 && J.feitos.regresso4, 13: () => J.fechadas === MAR && J.fim && !J.sangue, 14: () => J.fechadas === MAR && J.sangue, 15: () => J.fechadas === TEMPESTADE && J.elemental, 17: () => J.fechadas === CORACAO && J.feitos.regresso7 && !J.feitos.cerco, 20: () => J.fechadas === CORACAO && J.feitos.cerco };
const prontoTit = n => !!(PRONTO_TIT[n] && PRONTO_TIT[n]());
/* À porta de uma fenda. Devolve verdadeiro se tratou do assunto */
function portalLivro(i) {
  const q = i === 1 && J.feitos.porCapitulos && J.torneio < 3 ? 0 : faltaCap(i); if (q && precisaAca(q)) { afastaDoPortal(i); fala(GUIAO.faltaAcaLivro, () => dica('A Academia está no mapa, ou a seguir ao portão leste.', 5)); return true; } if (q) { afastaDoPortal(i); fala(q === 5 ? (tarefasN() > 3 ? GUIAO.falta5b : GUIAO.falta5) : GUIAO['falta' + q], () => { quandoDer(novidades, 1); }); return true; }
  const n = CAP_DA_FENDA[i]; if (J.livro && i === J.fechadas && GUIAO.entraCap[n] && !J.feitos['entra' + n] && (i !== 2 || J.feitos.rapto) && !faltaPara(i).length) { fala(GUIAO.entraCap[n], () => { cumpre('entra' + n); REACOES.portal({ i }); }); return true; } return false;
}
/* O sítio do capítulo que se está a jogar: aparece em primeiro lugar no mapa */
const sitioCap = () => (precisaAca(capJoga()) || !capV().sitio ? null : capV().sitio());
/* No arco da Academia, quando o capítulo se joga lá perto, pode-se escolher para onde ir */
function cartaArcoCap() {
  M.parado = 'carta'; const [nome, vai] = sitioCap(); abre({ titulo: 'Para onde vais?', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Capítulo ${capJoga()}: <b>${CAPITULOS[capJoga()]}</b></p>`, botoes: [[`${nome} ${nome === 'Ruínas' ? 'dos Guardiões' : ''}`.trim(), () => { fecha(); vai(); }], ['Academia', () => { fecha(); vaiAcademia(); }, 'outro'], ['Agora não', segue, 'outro']] }); pintaEm($('cRetrato'), COISAS.arcoA ? COISAS.arcoA[3] : taca, COISAS.arcoA ? 2 : 3.5, 220, 300);
}
const aSeguirLivro = () => { const n = capJoga(); return precisaAca(n) && (J.extra === n || faltaCap(J.fechadas) === n) ? 'Passa primeiro o exame da Academia.' : capV().aSeguir ? capV().aSeguir() : ''; };
function setasLivro(alvos) { if (!J.livro || M.i >= 0) return; const c = capV(); if (c.sinal) for (const p of M.gente) if (!p.fora && c.sinal(p.quem)) alvos.push([p, '#ffd84a', nomeV(p.quem).split(',')[0]]); if (c.setas) c.setas(alvos); const s = sitioCap(); if (s) alvos.push([ARCO_A, '#cdb4ff', s[0]]); }
