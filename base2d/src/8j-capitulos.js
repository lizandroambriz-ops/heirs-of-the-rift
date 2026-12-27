/* =====================================================================
   8j. OS CAPÍTULOS 1 A 4 NO ECRÃ: o nome da aldeia, as visitas, a noite da
   sombra, a Academia, o Azrakh e o Torneio dos Aprendizes
   ===================================================================== */
/* ---------- O título de cada capítulo, por cima de tudo, sem parar o jogo ---------- */
let capitT = null;
function tituloCap(n) { const c = $('capit'); clearTimeout(capitT); c.innerHTML = `<b>Capítulo ${n}</b><span>${CAPITULOS[n]}</span>`; c.hidden = false; c.classList.remove('ve'); void c.offsetWidth; c.classList.add('ve'); Som.toca('grande'); vozTitulo(n); capitT = setTimeout(() => { c.hidden = true; }, 3400); }
const musicaDaqui = () => (!M ? 'capa' : M.lugar ? LUGAR[M.lugar].musica() : M.academia ? (M.festa ? 'torneio' : 'academia') : M.i < 0 ? 'vila' : FENDAS[M.i].id);
const cumpre = (k, fn) => { J.feitos[k] = 1; guarda(); if (fn) fn(); };

/* ---------- O nome da aldeia: escolhe-o quem joga, com ideias para quem não souber ---------- */
const limpaVila = s => limpaNome(s, 16).replace(/(\s)(D[aeo]s?|E|N[ao]s?)(?=\s)/g, (x, a, b) => a + b.toLowerCase());
function cartaNomeVila(depois, muda) {
  if (M) M.parado = 'carta'; let l = baralha(NOMES_VILA.filter(n => n !== J.vila.nome)), k = 0;
  const aceita = () => { const v = limpaVila($('cNome').value); if (!v) { Som.toca('nao'); $('cartao').querySelector('.avisoN').textContent = 'Escreve um nome ou toca numa ideia.'; return; } if (document.activeElement) document.activeElement.blur(); J.vila.nome = v; guarda(); medidas.clear(); Som.toca('evolui'); segue(); depois(true); };
  abre({ titulo: muda ? 'Mudar o nome' : 'Como se chama a aldeia?', semFoco: true, corpo: `<canvas class="placa9" id="cRetrato" width="560" height="216"></canvas><input id="cNome" type="text" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Escreve aqui o nome" aria-label="Nome da aldeia"><p class="mTit2">Ou escolhe uma ideia</p><div class="nomes"></div><p class="avisoN" role="status"></p>`, botoes: [['É este nome!', aceita], ...(muda ? [['Deixar como está', () => { segue(); depois(false); }, 'outro']] : [])] });
  const cx = $('cartao').querySelector('.nomes'), inp = $('cNome'), pinta2 = () => pintaEm($('cRetrato'), () => { placaNome(0, limpaVila(inp.value) || '?'); passe = 0; }, 2.5, 280, 190), poeN = n => { inp.value = n; Som.toca('toque'); $('cartao').querySelector('.avisoN').textContent = ''; pinta2(); };
  const ideias = () => { cx.innerHTML = ''; for (const n of [0, 1, 2, 3].map(i => l[(k + i) % l.length])) { const b = bot('', n, () => poeN(n)); cx.append(b); } cx.append(bot('mais9', 'Outras ideias', () => { k += 4; Som.toca('carta'); ideias(); })); };
  inp.value = J.vila.nome || ''; ideias(); pinta2(); inp.addEventListener('input', pinta2); inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') aceita(); });
}
function cartaPlaca() {
  if (!J.vila.nome) { cartaNomeVila(placaNova); return; } M.parado = 'carta';
  abre({ titulo: '{V}', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Foi {N} que deu este nome à aldeia.</p>', botoes: [['Fechar', segue], ['Mudar o nome', () => cartaNomeVila(m => { if (m) placaNova(); }, true), 'outro']] }); pintaEm($('cRetrato'), () => { COISAS['casa0.1'][3](); }, 2.15, 220, 304);
}
function placaNova() { if (!M || M.i >= 0) return; const p = PLACA_XY; faiscas(p.x, p.y - 34, 30, ['#ffd23c', '#ffffff', '#ff9ac0'], 240, 6); anel(p.x, p.y - 26, 110, '#ffd23c', 0.7, 11); Som.toca('obra'); letreiro('{V}!', M.luis.x, M.luis.y - 112, '#ffe27a', 30, 2); }

/* ---------- Capítulo 1: O Dia da Fenda ---------- */
function fimDoTreino() {
  if (!M || M.i >= 0) return; J.feitos.porCapitulos = 1; const enig = () => fala(GUIAO.placaFim(), () => enigmaDaFerreira(() => fala(GUIAO.tarde, () => { J.feitos.treino = 1; J.feitos.vila4 = 1; J.fome = 62; J.sede = 70; guarda(); dica('Segue as setas amarelas: a Avó Kiesse, a Bia e o Tomás precisam de ti!', 7); })));
  if (J.vila.nome) enig(); else fala(GUIAO.placa, () => cartaNomeVila(() => { placaNova(); guarda(); quandoLivre(900, enig, -1); }));
}
const AULA_V = { avo: ['A colheita da Avó', perguntaAvo, 3], menina: ['Inglês com a Bia', perguntaBia, 4], padeiro: ['Quem faz o quê?', perguntaPadeiro, 4] };
function comecaVisita(q) {
  const h = VISITAS[q], [titulo2, pergunta, rondas] = AULA_V[q];
  fala(GUIAO.visita[q], () => abreEnigma('aula', grauAula(h), ganhou => {
    if (!ganhou) { fala(GUIAO.visitaNao); return; } J.enigmas++; if (q === 'avo') { guardaBem('milho', 4); guardaBem('tomate', 3); } else if (q === 'padeiro') guardaBem('pao', 2); else J.moedas += 5; ganha(h, 10); Som.toca('moeda'); cumpre('visita_' + q);
    fala(GUIAO.visitaFim[q], () => { const l = Object.keys(VISITAS).filter(v => !fezVisita(v)); if (l.length) dica(`Boa! Falta ${junta(l.map(v => `${artigo(v)} ${nomeV(v)}`))}.`, 5); else setTimeout(() => quandoDer(() => noiteDaSombra(), 1), 300); });
  }, { titulo: titulo2, h, pergunta, rondas, semPontos: true }));
}
/* A sombra mexe-se sozinha pela primeira vez. No dia seguinte chega a carta da Academia */
function noiteDaSombra(antiga) {
  if (!M || M.i >= 0 || J.feitos.sombra) return; Som.musica('enigma'); fala(antiga ? GUIAO.noiteAntiga : GUIAO.noiteAz, () => { cumpre('sombra'); Som.musica('vila'); clareia(1, '#fff3d0'); cartaAcademia(); }, 'noiteAz');
}
const envelope = () => { F('M-52 -30 H52 V34 H-52Z', '#fff6df'); D('M-52 34 L-6 2 L6 2 L52 34Z', '#ecdcb4'); F('M-52 -30 L0 12 L52 -30Z', '#fffaf0'); d('M-52 34 L-10 0 M52 34 L10 0', '#d9c28c', 2); E(0, 8, 15, 14.4, '#c4175a'); D('M4 -6 C11 -4 15 2 15 8 C15 15 10 21 3 22.2 C9 14 10 2 4 -6Z', '#96124a'); if (!passe) grupo(0, 8, 0, 0.62, 0.62, () => { D('M-12 -9 C-6 -13 -2 -11 0 -8 C2 -11 6 -13 12 -9 V8 C6 5 2 7 0 10 C-2 7 -6 5 -12 8Z', '#ffd9e6'); d('M0 -8 V10', '#96124a', 2); }); };
function cartaAcademia() {
  M.parado = 'carta'; Som.toca('carta'); abre({ titulo: 'Chegou uma carta!', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="280"></canvas><p class="fala">«{N}, o céu está cheio de fendas, e os crescidos já não chegam para as fechar. É a vez dos herdeiros. Vem fazer o exame da Academia! Traz a tua espada, e traz a tua cabeça.»</p><p>Assinado: <b>Mestra Aurora</b></p>', botoes: [['Ir para a Academia', () => { fecha(); vaiAcademia(); }], ['Vou mais tarde', () => { segue(); dica('O caminho para a Academia começa no portão leste. Também está no mapa!', 6); }, 'outro']] }); pintaEm($('cRetrato'), envelope, 3, 220, 134);
}

/* ---------- Capítulo 2: A Academia ---------- */
function vaiAcademia() {
  if (!J.feitos.sombra) return; Som.toca('portal'); criarAcademia(); enfeita(); estado = 'jogo'; mostra('hud'); clareia(1, '#ffffff'); Som.musica(musicaDaqui()); calaDica(); guarda(); const d9 = () => { if (faltaBoneco()) dica('O Boneco de Pau espera por ti, no meio da arena!', 5); else if (!J.feitos.azrakh) dica(`Exame: já fizeste ${provasN()} de 5 provas. Segue as setas!`, 5); else dica('Podes treinar nas salas e correr na pista do Golias.', 5); };
  if (!J.feitos.aca) { tituloCap(2); M.parado = 'carta'; setTimeout(() => { if (M && M.academia) fala(GUIAO.chegaAca(), () => { cumpre('aca'); dica('Cinco provas, pela ordem que quiseres. As setas mostram onde são!', 6); }, 'recreio'); }, 2300); } else d9();
}
const TXT_SALA = { logica: 'Encontra os pares e descobre o intruso.', matematica: 'Cinco contas de somar e de subtrair, até 20.', ingles: 'Uma conversa com a Mira. Ela só fala inglês!', cultura: 'Os dias, os meses e as estações do ano.' };
const EXAME = { matematica: [perguntaAte20, 'Contas até 20'], ingles: [perguntaMira, 'Conversa com a Mira'], cultura: [perguntaCalendario, 'Dias, meses e estações'] };
function cartaSala(h, aviso) {
  M.parado = 'carta'; const feito = passouE(h) || J.feitos.azrakh;
  abre({ titulo: feito ? `Sala de ${HAB[h].nome}` : `Prova de ${HAB[h].nome}`, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>${fichaHab(h, nivelH(h))}<p>${aviso || (feito ? 'Já passaste esta prova. Queres treinar mais um bocadinho?' : TXT_SALA[h])}</p>`, botoes: [feito ? ['Treinar', () => treinar(h, av => cartaSala(h, av))] : ['Começar a prova', () => comecaExame(h)], [feito ? 'Sair da sala' : 'Agora não', segue, 'outro']] });
  if (h === 'ingles') pintaEm($('cRetrato'), () => mira(1, { acena: 1, ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 5, 216, 322); else pintaEm($('cRetrato'), COISAS['sala.' + h][3], 2.35, 220, 314);
}
function comecaExame(h) {
  const nao = () => { M.parado = null; dica('Não faz mal. Podes voltar a tentar quando quiseres.', 4); }, acaba = () => { ganha(h, 15); J.enigmas++; J.moedas += 6; cumpre('ex_' + h); fala(GUIAO.salaFim[h](), () => provaFeita(h)); };
  if (h === 'logica') {
    const dois = () => abreEnigma('intruso', 0, g2 => { if (!g2) { nao(); return; } comeResposta(3); ganha('logica', 12); acaba(); }, { titulo: 'Prova de Lógica: O Intruso', semPontos: true });
    if (J.feitos.ex_pares) dois(); else abreEnigma('pares', -1, g1 => { if (!g1) { nao(); return; } comeResposta(2); ganha('logica', 13); cumpre('ex_pares'); dois(); }, { titulo: 'Prova de Lógica: Os Pares', semPontos: true }); return;
  }
  const [pergunta, titulo2] = EXAME[h], aula = () => abreEnigma('aula', grauAula(h), g2 => (g2 ? acaba() : nao()), { titulo: titulo2, h, pergunta, rondas: 5, max: h === 'matematica' ? 3 : 2, semPontos: true });
  if (h === 'ingles' && !J.feitos.miraVi) { fecha(); fala(GUIAO.miraChega, () => { cumpre('miraVi'); aula(); }, 'barco'); } else aula();
}
function provaFeita(h) {
  const L = M.luis, n = provasN(); Som.toca('evolui'); letreiro(`${HAB[h].nome}: prova feita!`, L.x, L.y - 112, HAB[h].luz, 27, 2); faiscas(L.x, L.y - 26, 26, [HAB[h].cor, HAB[h].luz, '#ffffff'], 230, 6); anel(L.x, L.y - 12, 110, HAB[h].luz, 0.7, 10); guarda();
  if (n > 4 && !J.feitos.azrakh) quandoDer(() => fala(GUIAO.boneco, () => dica('Vai até ao meio da arena para lutares com o Boneco de Pau!', 6)), 1); else if (!J.feitos.azrakh) dica(n === 4 ? 'Já só falta uma prova!' : `Já fizeste ${n} de 5 provas.`, 4);
}
/* A pista do Golias: no exame, basta chegar ao fim; depois joga-se pelo recorde */
function falaGolias() {
  if (!passouE('forca')) { fala(GUIAO.pistaComeca, comecaPista); return; } const r = J.feitos.recP; M.parado = 'carta';
  abre({ titulo: 'A pista do Golias', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Apanha as oito bandeiras por ordem, o mais depressa que conseguires.</p>${r ? `<div class="conta"><div>O teu recorde<b>${String(r).replace('.', ',')} s</b></div></div>` : ''}`, botoes: [['Correr', () => { segue(); comecaPista(); }], ['Agora não', segue, 'outro']] }); pintaEm($('cRetrato'), () => gente(1, { quem: 'gigante', humor: 'calmo', ox: 0.3, oy: 0, vira: 1 }), 4.4, 214, 322);
}
function falaAlunoA(p) {
  const q = p.q; if (q === 'gigante' && !M.festa) { falaGolias(); return; } if (q === 'mira' && !passouE('ingles') && !J.feitos.azrakh) { cartaSala('ingles'); return; } if (M.festa && q === 'mestra') { cartaQuadro(); return; }
  p.vira = M.luis.x < p.x ? -1 : 1; fala([[q, falaAluno(q)]], () => {});
}

/* O Boneco de Pau e, a seguir, quem vivia na sombra */
function lutaBoneco() { if (J.feitos.tentouB) comecaBoneco(); else fala([['gigante', 'BONECO PRONTO? {N} PRONT{O|A}? LUTEM!']], comecaBoneco); }
const comecaBoneco = () => { M.semBoneco = true; return comecaProva({ ...BONECO(), vence: venceBoneco, perde: () => { M.semBoneco = false; J.feitos.tentouB = (J.feitos.tentouB || 0) + 1; guarda(); cartaQuase('O Boneco de Pau ficou de pé. Mas já está mais cansado!', comecaBoneco); } }); };
function cartaQuase(txt, outra) { M.parado = 'carta'; abre({ titulo: 'Quase!', corpo: `<p>${txt}</p><p>Não perdeste pontos nenhuns.</p>`, botoes: [['Tentar outra vez', () => { fecha(); levantaAca(); outra(); }], ['Descansar um bocadinho', () => { fecha(); levantaAca(); Som.musica(musicaDaqui()); }, 'outro']] }); }
function venceBoneco() {
  levantaAca(ACA.arena.x - 34, ACA.arena.y + 34); if (J.feitos.azrakh) return; const L = M.luis; L.vira = 1; chamaAz({ fixo: true, dura: 1e9, lado: 1, x: L.x + 74, y: L.y + 2 }); treme(8); clareia(0.7, '#b07cf0'); anel(L.x, L.y - 6, 130, '#8f6bea', 0.8, 12); faiscas(L.x, L.y - 20, 34, ['#8f6bea', '#ff9d1f', '#ffffff'], 260, 6); Som.toca('nham');
  fala(GUIAO.azrakh, () => { M.azr = null; J.comeu = Math.max(J.comeu || 0, 1); J.moedas += 30; J.escolhas++; J.pocoes = maxPocoes(); cumpre('azrakh'); chamaAz({ dura: 3 }); cartaAzrakh(); });
}
function cartaAzrakh() {
  M.parado = 'carta'; Som.toca('grande'); abre({ titulo: 'O Azrakh vai contigo!', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><ul class="listaA"><li>Ele vive na tua sombra e come as tuas respostas certas.</li><li>Quanto mais aprendes, mais tempo consegues ficar dragão.</li><li>O Darian e a Mira também podem ir contigo. Escolhe um na mochila!</li></ul>', botoes: [['Boa!', () => { segue(); escolhePoderes(() => { if (J.fechadas < 1) dica('Já podes entrar na Fenda das Raízes. Volta à aldeia!', 6); else dica('Volta à aldeia quando quiseres.', 5); }); }]] }); pintaEm($('cRetrato'), () => azrakh(1, { voa: 1, grande: 1, humor: 'calmo' }), 4.4, 220, 322);
}

/* ---------- O Azrakh come, fala e volta para a sombra ---------- */
let nhamT = -9, erroT = -9;
function falaAz(txt, dura) { if (!M || estado !== 'jogo' || M.parado === 'morto' || !chamaAz({ dura: dura || 2.8 })) return; balao(M.azr, txt, dura || 2.6); Som.toca('fala', 640); if (Voz.auto && !Voz.aLer) lerV([{ t: adapta(txt), q: 'azrakh' }], { peso: 1 }); }
/* Durante um enigma, aparece no canto do ecrã */
function azNoEnigma(txt, come) {
  const cx = $('enigma'); let a = $('azE'); if (a) a.remove(); a = elem('div', come ? 'come' : ''); a.id = 'azE'; a.append(quadroE(() => azrakh(1, { voa: 1, come, humor: 'calmo' }), 1.7, 70, 134, 140, 140), elem('b', '', txt)); cx.append(a); setTimeout(() => a.remove(), 1500);
}
Object.assign(REACOES_V, {
  nham() { if (relogio - nhamT < 4) return; nhamT = relogio; const txt = escolhe(FALAS_AZ.nham); if (enigma) { azNoEnigma(txt, 1); Som.toca('nham'); return; } if (!M || estado !== 'jogo' || !chamaAz({ come: 1 })) return; Som.toca('nham'); balao(M.azr, txt, 1.5); umaVez('azNham', 'O Azrakh comeu a tua resposta certa! Quanto mais aprendes, mais ele te ajuda.', 5); },
  azErro() { if (relogio - erroT < 14) return; erroT = relogio; const txt = escolhe(FALAS_AZ.erro); if (enigma) azNoEnigma(txt); else falaAz(txt); },
  olaA({ p, medo }) { if (M.parado || M.pista) return; if (medo) balao(p, escolhe(['A sombra {dele|dela}!', 'Tem olhos!', 'Ai! Mexeu-se!', 'Não te chegues!']), 2.2); else if (Math.random() < 0.8) balao(p, p.q === 'mira' ? escolhe(['Hello!', 'Hi, {N}!', 'Good morning!']) : p.q === 'gigante' ? escolhe(['GOLIAS TREINA!', 'CORRE, {N}!']) : p.q === 'darian' ? escolhe(['{N}! Aqui!', 'Queres lutar?', 'Olha o meu martelo!']) : escolhe(['Olá, {N}!', 'Olá, Azrakh!', 'Bom dia!']), 2.2); },
  pista() { Som.toca('apito'); letreiro('Já!', M.luis.x, M.luis.y - 100, '#8fe05a', 36, 1.1); dica('Segue as bandeiras pela ordem dos números. Os sacos empurram-te!', 5); },
  bandeira({ k, x, y }) { Som.toca('pilar', k - 1); letreiro(k < 8 ? String(k) : 'Meta!', x, y - 60, '#8fe05a', 28, 0.9); faiscas(x, y - 30, 12, ['#8fe05a', '#ffffff', '#ffe27a'], 190, 5); anel(x, y - 6, 54, '#8fe05a', 0.4, 7); },
  saco({ x, y }) { Som.toca('pancada'); treme(5); letreiro('Ups!', x, y - 70, '#ffb08a', 24, 0.8); faiscas(x, y - 26, 8, ['#ffffff', '#d8cbbd'], 170, 4); },
  pistaFim({ t }) {
    const s = Math.round(t * 10) / 10, r = J.feitos.recP, novo = !r || s < r, antes9 = passouE('forca'); if (novo) J.feitos.recP = s; Som.toca('grande'); faiscas(M.luis.x, M.luis.y - 24, 30, ['#ffd84a', '#ffffff', '#8fe05a'], 260, 6); ganha('forca', antes9 ? 5 : 40, M.luis.x, M.luis.y); guarda();
    if (antes9) { J.moedas += 3; dica(`${String(s).replace('.', ',')} segundos! ${novo ? 'É um recorde novo!' : `O teu recorde é ${String(r).replace('.', ',')}.`} +3 moedas`, 5); return; } J.enigmas++; J.moedas += 6; J.feitos.ex_forca = 1; guarda(); quandoLivre(700, () => fala(GUIAO.pistaFim, () => provaFeita('forca')), 0);
  },
  pistaFalhou() { Som.toca('nao'); guarda(); quandoLivre(200, () => fala([['gigante', 'O TEMPO ACABOU! Não faz mal. Agora GOLIAS dá mais tempo. OUTRA VEZ?']], () => {}), 0); },
});

/* ---------- Capítulo 4: O Torneio dos Aprendizes ---------- */
let T9 = null;                                          // a ronda que está a decorrer: { r, luta, m }
const podeTorneio = () => !!J.feitos.convite && J.torneio < 3;
const caraT = q => (q === 'eu' ? [luis, { patamar: patamar(), rei: J.rei }, 'Tu'] : [quemC, { quem: q }, nomeColega(q)]);
function vaiTorneio(calado) {
  const quem = RONDAS_T[Math.min(2, J.torneio)].quem; criarAcademia(quem); M.alunos.push({ ...novoAluno(quem, 0, -20, 0), fixo: 1, claque: 1, rival: 1 }); enfeita(); estado = 'jogo'; mostra('hud'); Object.assign(M.luis, { x: 0, y: 150, dy: -1 }); cam.y = 150; if (calado) return;
  Som.toca('portal'); clareia(1, '#ffffff'); Som.musica(musicaDaqui()); calaDica(); guarda(); M.parado = 'carta'; if (!J.feitos.torneioVi) fala(GUIAO.torneio, () => { cumpre('torneioVi'); cartaQuadro(); }); else cartaQuadro();
}
/* O quadro dos oito: quem joga com quem e quem já passou */
function cartaQuadro(aviso) {
  M.parado = 'carta'; const r = J.torneio, caras = [], casa = (q, vivo, novo) => { caras.push(q); return `<i class="caraT ${q ? (vivo ? '' : 'fora') : 'vaga'} ${q === 'eu' ? 'eu' : ''} ${novo ? 'novo' : ''}">${q ? `<canvas width="96" height="96"></canvas><b>${caraT(q)[2]}</b>` : '<b>?</b>'}</i>`; };
  const g1 = r > 0 ? ['eu', 'mira', 'darian', 'c3'] : [0, 0, 0, 0], g2 = r > 1 ? ['eu', 'darian'] : [0, 0], linha9 = (l, prox, cls) => `<div class="linhaT ${cls}">${l.map(q => casa(q, !prox || prox.every(x => !x) || prox.includes(q))).join('')}</div>`, R = RIVAL(Math.min(2, r));
  abre({ titulo: r > 2 ? 'O Torneio acabou!' : NOMES_RONDA[r], semFoco: true, corpo: `<div class="quadroT">${linha9(r > 2 ? ['eu'] : [0], null, r > 2 ? 'um' : 'um vagas')}${linha9(g2, r > 2 ? ['eu'] : null, r > 1 ? 'doisT' : 'doisT vagas')}${linha9(g1, g2, 'quatroT')}<div class="linhaT oitoT ${r > 1 ? 'velha' : ''}">${QUADRO_T.map(l => `<div class="parT">${l.map(q => casa(q, !r || g1.includes(q))).join('')}</div>`).join('')}</div></div>${r > 2 ? '' : `<p>${aviso ? `<b class="ouroT">${aviso}</b> ` : ''}Vais jogar contra <b>${R.nome}</b>, de nível ${R.nivel}. Uma luta e cinco perguntas de ${HAB[PERGUNTAS_T[RONDAS_T[r].tema][1]].nome}.</p>`}`,
    botoes: r > 2 ? [['Boa!', segue]] : [['Começar', comecaRonda], ['Escolher arma e poderes', () => cartaMochila(() => cartaQuadro(aviso)), 'outro'], ['Ainda não', () => { segue(); dica('Quando quiseres jogar, fala com a Mestra Aurora.', 5); }, 'outro']] });
  const cs = [...$('cartao').querySelectorAll('.caraT canvas')]; caras.filter(Boolean).forEach((q, k) => { const [fn, o] = caraT(q); pintaEm(cs[k], () => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o }), 1.62, 48, 106); });
}
function comecaRonda() {
  const r = J.torneio, R = RIVAL(r), rv = M.alunos.find(p => p.rival); fecha(); if (!M.festa || !rv || rv.q !== R.quem) vaiTorneio(true); T9 = { r, luta: null, R };
  fala(GUIAO.rondaAntes[r](), () => { M.alunos = M.alunos.filter(p => !p.rival); comecaProva({ ...R, vence: () => fimLutaT(true), perde: () => fimLutaT(false) }); });
}
function fimLutaT(v) {
  T9.luta = v; levantaAca(); const { r, R } = T9, h = PERGUNTAS_T[RONDAS_T[r].tema][1]; Som.musica(musicaDaqui()); M.parado = 'carta';
  abre({ titulo: v ? 'Ganhaste a luta!' : 'Perdeste a luta', corpo: `<div class="placarG"><b>${v ? 1 : 0}</b><i>a</i><b>${v ? 0 : 1}</b></div><p>${v ? 'Mas ainda não acabou. Agora é a vez da cabeça!' : 'Ainda não acabou! No duelo de cabeça podes empatar.'}</p>${fichaHab(h, nivelH(h))}<p>Cinco perguntas. Os dois respondem ao mesmo tempo, e não há relógio.</p>`, botoes: [['Começar o duelo de cabeça', cabecaT]] }); void R;
}
/* Quantas perguntas o outro acerta. Quem já tentou várias vezes encontra-o mais distraído */
const planoRival = r => { const n = Math.max(1, RONDAS_T[r].sabe - (tentouT() > 1 ? 1 : 0)); return baralha([0, 1, 2, 3, 4].map(k => k < n)); };
function cabecaT() {
  const { r, R } = T9, [pergunta, h] = PERGUNTAS_T[RONDAS_T[r].tema], [fn, o] = caraT(R.quem);
  abreEnigma('aula', grauAula(h), (g2, q) => { const s = l => (l || []).filter(Boolean).length, v = g2 && s(q.meus) > s(q.deles); fimCabecaT(v, s(q.meus), s(q.deles)); }, { titulo: 'Duelo de cabeça', h, pergunta, rondas: 5, semPontos: true, rival: { nome: R.nome, fn, o, plano: planoRival(r) } });
}
function fimCabecaT(v, a, b) {
  const { luta, R } = T9; if (v === luta) { fimRonda(v); return; } M.parado = 'carta'; Som.toca('sino');
  abre({ titulo: 'Um a um!', corpo: `<div class="placarG"><b>1</b><i>a</i><b>1</b></div><p>No duelo de cabeça ficou ${a} a ${b}. ${v ? 'Tu ganhaste as perguntas, e o outro ganhou a luta.' : 'Tu ganhaste a luta, e o outro ganhou as perguntas.'}</p><p class="premio">Resolve-se à Velho Oeste!</p>`, botoes: [['Vamos a isso!', () => { fecha(); comecaDuelo({ esp: 'aluno', quem: R.quem, nome: R.nome, nivel: R.nivel }, meuNivel(), false, { titulo: 'Um a um!', depois: fimRonda }); }]] });
}
function fimRonda(v) {
  const { r, R } = T9; T9 = null; levantaAca(ACA.arena.x - 32, ACA.arena.y + 36); M.luis.vira = 1; M.alunos = M.alunos.filter(p => !p.rival); M.alunos.push({ ...novoAluno(R.quem, ACA.arena.x + 34, ACA.arena.y + 36, 0), fixo: 1, claque: 1, rival: 1, sente: v && r > 1 ? 'serio' : '' }); Som.musica(musicaDaqui());
  if (!v) { J.feitos.tentouT = (J.feitos.tentouT || 0) + 1; guarda(); vaiTorneio(true); fala(GUIAO.rondaPerdida[r](), () => cartaQuadro('Podes repetir a ronda as vezes que quiseres.')); return; }
  const pr = [20, 30, 60][r]; J.torneio = r + 1; J.feitos.tentouT = 0; J.moedas += pr; ganha('forca', 12); guarda(); Som.toca('grande'); clareia(0.6, '#ffe9a0'); faiscas(M.luis.x, M.luis.y - 30, 40, ['#ffd23c', '#ffffff', '#8fe05a'], 280, 6); letreiro(r < 2 ? 'Passaste!' : 'CAMPE{ÃO|Ã}!', M.luis.x, M.luis.y - 116, '#ffe27a', 34, 2);
  fala(GUIAO.rondaFim[r](), () => { if (r < 2) { vaiTorneio(true); cartaQuadro(`Ganhaste ${pr} moedas!`); } else podioT(); });
}
function podioT() { Som.musica('festa'); fala(GUIAO.podio, () => { J.categoria = Math.max(1, J.categoria || 0); J.capa = 'campeao'; J.escolhas += 2; medidas.clear(); guarda(); cartaGuerreiro(); }, 'podio'); }
function cartaGuerreiro() {
  M.parado = 'carta'; Som.toca('coroa'); abre({ titulo: 'És {Guerreiro|Guerreira}!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Já não és Aprendiz. Ganhaste a tua primeira capa de campe{ão|ã} e 60 moedas.</p><p class="premio">${J.livro && !capSolto(5) && !capFeito(5) ? 'E na aldeia há quem precise de ti!' : J.fechadas < 2 ? 'Os Guerreiros podem entrar na Fenda do Gelo!' : 'A capa vai contigo para todo o lado!'}</p>`, botoes: [['Boa!', () => { fecha(); vaiVila(); }]] }); pintaEm($('cRetrato'), () => luis(1, { patamar: patamar(), rei: J.rei, espada: J.espada ? LAMINAS[qualEspada()] : LAMINAS[0], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 4.5, 222, 322);
}

/* ---------- À porta da Academia, do lado da aldeia ---------- */
function cartaArco() {
  if (sitioCap()) { cartaArcoCap(); return; } if (!podeTorneio()) { vaiAcademia(); return; } M.parado = 'carta';
  abre({ titulo: 'Academia', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Hoje há Torneio dos Aprendizes! ${J.torneio ? `Já passaste ${J.torneio === 1 ? 'uma ronda' : 'duas rondas'}.` : 'Oito alunos, e só um ganha.'}</p>`, botoes: [['Ir ao torneio', () => { fecha(); vaiTorneio(); }], ['Treinar nas salas', () => { fecha(); vaiAcademia(); }, 'outro'], ['Agora não', segue, 'outro']] }); pintaEm($('cRetrato'), () => taca(), 3.5, 220, 300);
}
const taca = () => { for (const p of [-1, 1]) T(`M${p * 18} -62 C${p * 36} -64 ${p * 36} -38 ${p * 14} -36`, '#ffc22e', 6); F('M-22 -70 H22 C22 -44 14 -30 0 -28 C-14 -30 -22 -44 -22 -70Z', '#ffd45a'); D('M8 -70 H22 C22 -44 14 -30 1 -28.2 C9 -40 11 -56 8 -70Z', '#dba528'); F('M-4.6 -29 H4.6 L7 -14 H-7Z', '#ffc22e'); F('M-17 -15 H17 V0 H-17Z', '#8a5a3c'); D('M8 -15 H17 V0 H8Z', '#6b4330'); D('M0 -62 L2.6 -55 L10 -54.4 L4.4 -49.6 L6.2 -42.4 L0 -46.4 L-6.2 -42.4 L-4.4 -49.6 L-10 -54.4 L-2.6 -55Z', '#ffffff'); };
/* O que acontece quando se toca no portal e a história ainda não chegou lá. Devolve verdadeiro se tratou dele */
function portalCap(i) {
  if (portaCap(i)) { afastaDoPortal(i); fala(!J.feitos.sombra ? GUIAO.faltaVisitas : i === 0 ? GUIAO.faltaAca : GUIAO.faltaTorneio, () => { if (i !== 1 || J.feitos.convite) return; if (faltaConvite()) daConvite(); else novidades(); }); return true; }
  if (i === 0 && J.feitos.azrakh && !J.feitos.cap3) { fala(GUIAO.cap3, () => { cumpre('cap3'); M.parado = 'carta'; cartaFenda(0); }); return true; } return false;
}
/* O convite para o torneio: chega quando ele volta à aldeia ou, num jogo novo, um bocadinho depois de abrir a Casa do Povo */
const faltaConvite = () => !!J.feitos.azrakh && J.fechadas >= 1 && !!J.feitos.regresso1 && !J.feitos.convite && J.torneio < 3;
function daConvite() { calaDica(); fala(GUIAO.convite, () => { cumpre('convite'); tituloCap(4); quandoDer(() => dica('O torneio é na Academia. O caminho começa no portão leste, ou vai pelo mapa!', 7), 5); }); }
/* O que há de novo na aldeia por causa destes capítulos. Devolve verdadeiro se houver alguma coisa */
function novidadesCap() {
  if (!J.feitos.treino || (J.fechadas === 4 && !J.feitos.salva) || (J.fechadas > TORRE && !J.feitos.pais)) return false;
  if (!J.vila.nome) { fala(J.feitos.matNova && !J.feitos.viuMat ? GUIAO.matNova : GUIAO.semAldeia, () => { J.feitos.viuMat = 1; cartaNomeVila(() => { placaNova(); guarda(); quandoDer(novidades, 3); }); }); return true; }
  if (J.torneio > 2 && !J.categoria) { podioT(); return true; }            // fechou o jogo entre a final e o pódio
  if (!J.feitos.porCapitulos && !J.feitos.sombra) { noiteDaSombra(true); return true; }
  if (J.feitos.porCapitulos && !J.feitos.sombra) { if (visitasN() > 2) noiteDaSombra(); else dica('Há pessoas na aldeia à tua espera. Segue as setas amarelas!', 5); return true; }
  if (J.feitos.porCapitulos && !J.feitos.azrakh) { dica('O exame da Academia espera por ti. O caminho começa no portão leste.', 6); return true; }
  if (J.feitos.porCapitulos && J.fechadas < 1 && !J.feitos.cap3t) { cumpre('cap3t'); tituloCap(3); quandoDer(() => dica('A Fenda das Raízes está a norte. Leva a tua melhor arma!', 6), 5); return true; }
  if (faltaConvite()) { daConvite(); return true; }
  return false;
}
/* A linha «A seguir», no mapa */
function aSeguirCap() {
  if (!J.feitos.treino) return ''; const pc = J.feitos.porCapitulos; if (pc && !J.feitos.sombra) return `Ajuda ${junta(Object.keys(VISITAS).filter(q => !fezVisita(q)).map(q => `${artigo(q)} ${nomeV(q)}`)) || 'a aldeia'}.`; if (pc && !J.feitos.azrakh) return 'Passa o exame da Academia. O caminho começa no portão leste.'; if (pc && J.fechadas < 1) return 'Fecha a Fenda das Raízes, a norte.'; if (pc && J.fechadas === 1 && J.feitos.convite && J.torneio < 3) return 'Ganha o Torneio dos Aprendizes, na Academia.'; return '';
}

/* ---------- Desenho: a Academia e o que há de novo na aldeia ---------- */
TEMAS.academia = { chao: '#86c46a', m1: '#7bba60', m2: '#93cf78', fora: '#2f6b47', borda: '#4f9150', luz: '#b9e39a', ar: 'esporo' };
function chaoAcademia(t) {
  const A9 = ACA.arena, terra = '#d8b27c', terra2 = '#b08a5a', P = ACA.pista; g.lineCap = 'round'; g.lineJoin = 'round';
  const trilho = new Path2D(); trilho.moveTo(0, 560); trilho.lineTo(0, 260); trilho.moveTo(0, -150); trilho.lineTo(0, -300); for (const h of SABERES) { const s = ACA.salas[h]; trilho.moveTo(s.x * 0.62, A9.y + (s.y - A9.y) * 0.62); trilho.lineTo(s.x, s.y + 30); }
  g.strokeStyle = terra2; g.lineWidth = 42; g.stroke(trilho); g.strokeStyle = terra; g.lineWidth = 33; g.stroke(trilho);
  g.save(); g.translate(A9.x, A9.y); for (const [q, c, w] of [[0, '#a4523a', 82], [0, '#c8694a', 72]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(0, 0, P.rx + q, P.ry + q, 0, 0, TAU); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.6; for (const q of [-33, 0, 33]) { g.setLineDash(q ? [] : [16, 13]); g.beginPath(); g.ellipse(0, 0, P.rx + q, P.ry + q, 0, 0, TAU); g.stroke(); } g.setLineDash([]);
  for (let i = 0; i < 2; i++) for (let k = 0; k < 7; k++) { g.fillStyle = (i + k) % 2 ? '#ffffff' : '#1c1320'; g.fillRect(-7 + i * 7, P.ry - 35 + k * 10, 7, 10); } g.restore();
  desenhaArena(A9, t); if (!M.anel) for (const s of M.sacos) { const q = sacoXY(s); e(q.x, q.y + 2, 16, 6, 'rgba(12,6,16,.25)'); } e(ACA.saida.x, ACA.saida.y + 8, 62, 18, '#e8c890');
}
function filaAcademia(fila, ve) {
  for (const p of M.alunos) if (ve(p.x, p.y, 90)) fila.push([p.y, 60, p]); for (let k = 0; k < 8; k++) { const b = bandeiraXY(k); if (ve(b.x, b.y, 70)) fila.push([b.y - 2, 61, k]); } if (!M.anel && !M.festa) for (const s of M.sacos) fila.push([sacoXY(s).y, 62, s]);
  fila.push([ACA.arena.y - 100, 63, 0], [ACA.arena.y + 108, 64, 0], [ACA.saida.y, 65, 0]); if (M.festa) fila.push([-190, 66, -1], [ACA.arena.y + 240, 66, 1]);
}
const fitas = (x0, x1, y, t, cai) => { g.strokeStyle = '#6b4a30'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + cai * 2, x1, y); g.stroke(); for (let k = 1; k < 9; k++) { const f = k / 9, x = lerp(x0, x1, f), y2 = y + cai * 4 * f * (1 - f), b = Math.sin(t * 3 + k) * 2; g.fillStyle = TINTA; g.beginPath(); g.moveTo(x - 9, y2 - 2); g.lineTo(x + 9, y2 - 2); g.lineTo(x + b, y2 + 20); g.fill(); g.fillStyle = ['#ff5a8f', '#ffd23c', '#5fd0ff', '#8fe05a'][k % 4]; g.beginPath(); g.moveTo(x - 6.4, y2); g.lineTo(x + 6.4, y2); g.lineTo(x + b, y2 + 15); g.fill(); } };
const contorna = fn => { for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; fn(); } passe = 0; };
function desenhaAcademia(tipo, o, t, nums) {
  const L = M.luis;
  if (tipo === 60) {
    const quem = ['mestra', 'gigante'].includes(o.q) || AMIGOS_PLATEIA.includes(o.q), esc = o.q === 'gigante' ? 1.24 : o.q === 'menina' ? 0.92 : 1.02, alto = (o.q === 'gigante' ? 76 : o.q === 'darian' ? 70 : 64) * (o.q === 'menina' ? 0.92 : 1), y = o.y - (o.pulo > 0 ? Math.sin((0.5 - o.pulo) / 0.5 * Math.PI) * 13 : 0), per = dist(o, L) < 150;
    e(o.x, o.y + 2, 14 * esc, 5 * esc, 'rgba(12,6,16,.25)'); ator(quem ? gente : quemC, o.x, y, esc, o.vira, (o.t + o.cx) * (o.anda ? 7 : 1), { quem: o.q, humor: o.sente || o.humor, anda: o.anda, acena: o.q === 'mira' && (per || o.claque), bracos: o.q === 'darian' && M.festa, ox: 0.6, oy: 0.1, vira: 1 });
    if (!o.claque || o.rival) { if (per || o.fixo) nums.push([quem ? nomeV(o.q) : nomeColega(o.q), o.x, o.y - alto - (o.q === 'gigante' ? 16 : 6), 16, '#ffffff', 1]); if (!M.festa && !M.pista && !J.feitos.azrakh && ((o.q === 'gigante' && !passouE('forca')) || (o.q === 'mira' && !passouE('ingles')))) marcas4.push(['novo', o.x, o.y - alto - 32]); if (M.festa && o.q === 'mestra' && J.torneio < 3 && !T9 && !M.anel) marcas4.push(['novo', o.x, o.y - alto - 32]); }
  } else if (tipo === 61) { const b = bandeiraXY(o), P = M.pista; g.save(); g.translate(b.x, b.y); contorna(() => bandeiraC(o, P && P.k === o, P && P.k > o, t)); g.restore(); if (P && P.k === o) { g.strokeStyle = 'rgba(255,226,122,.9)'; g.lineWidth = 4; g.beginPath(); g.ellipse(b.x, b.y, 30 + Math.sin(t * 7) * 4, 22 + Math.sin(t * 7) * 3, 0, 0, TAU); g.stroke(); } }
  else if (tipo === 62) { const q = sacoXY(o); g.save(); g.translate(q.x, q.y); g.rotate(M.pista ? Math.cos(o.t * 1.65 + o.f) * 0.22 : 0); contorna(() => sacoT(t)); g.restore(); }
  else if (tipo === 63) postesArena(ACA.arena, t, false); else if (tipo === 64) { postesArena(ACA.arena, t, true); if (faltaBoneco() && !M.anel && !M.semBoneco) { ator(bonecoPau, ACA.arena.x, ACA.arena.y - 14, 1.02, 1, t, { humor: 'calmo', ox: 0, oy: 0.2, vira: 1 }); marcas4.push(['novo', ACA.arena.x, ACA.arena.y - 104]); } else if (!M.anel && !M.festa && dist(ACA.arena, L) > ACA.R + 16) nums.push(['Arena', ACA.arena.x, ACA.arena.y - 6, 22, '#ffffff', 1]); }
  else if (tipo === 65) { const c = COISAS.saidaA; e(0, ACA.saida.y + 3, 54, 10, 'rgba(12,6,16,.2)'); poe(carimbo('saidaA', c[0], c[1], c[2], c[3]), ACA.saida.x, ACA.saida.y, 1); }
  else if (tipo === 66) { for (const s of [-1, 1]) { g.lineCap = 'round'; for (const [w, c] of [[8, TINTA], [4, '#8a6242']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(s * 300, o < 0 ? -186 : 268); g.lineTo(s * 300, o < 0 ? -276 : 178); g.stroke(); } } fitas(-300, 0, o < 0 ? -272 : 182, t, 16); fitas(0, 300, o < 0 ? -272 : 182, t + 2, 16); }
  else if (tipo === 67) { const c = COISAS.arcoA; e(o.x, o.y + 4, 74, 14, 'rgba(12,6,16,.22)'); poe(carimbo('arcoA', c[0], c[1], c[2], c[3]), o.x, o.y, 1); if ((J.feitos.porCapitulos && !J.feitos.azrakh) || podeTorneio()) marcas4.push(['novo', o.x, o.y - 164]); }
  else if (tipo === 68) { e(o.x, o.y + 3, 34, 7, 'rgba(12,6,16,.22)'); g.save(); g.translate(o.x, o.y); if (J.vila.nome) placaNome(t, J.vila.nome); else contorna(COISAS['placaN.0'][3]); g.restore(); }
  else if (tipo === 69) { const a = o; if (a.t0 === undefined) a.t0 = t; const f = Math.min(1, (a.fixo ? t - a.t0 : a.t) * 5) * (a.fixo ? 1 : Math.min(1, (a.dura - a.t) * 5)), z = tamanhoAz() * lim(f, 0.05, 1) * (a.fixo ? 1.35 : 1), voa = 20 + Math.sin(t * 4) * 4; e(a.x, a.y + 3, 13 * f, 4.4 * f, 'rgba(60,20,110,.35)'); g.globalAlpha = lim(f * 1.6, 0, 1); ator(azrakh, a.x, a.y - voa * f, z, a.lado < 0 ? 1 : -1, t * 1.4, { voa: 1, grande: a.fixo || formaAz() > 2, come: a.come && a.t < 1 && Math.sin(a.t * 22) > -0.3, humor: 'calmo', halo: '#cdb4ff' }); g.globalAlpha = 1; if (a.come && a.t < 0.5) { const k = a.t / 0.5; e(lerp(L.x, a.x, k), lerp(L.y - 84, a.y - 40, k), 7 * (1.1 - k * 0.5), 7 * (1.1 - k * 0.5), TINTA); e(lerp(L.x, a.x, k), lerp(L.y - 84, a.y - 40, k), 5 * (1.1 - k * 0.5), 5 * (1.1 - k * 0.5), '#ffe27a'); } }
}
const AMIGOS_PLATEIA = ['padeiro', 'avo', 'ferreira', 'menina', 'guarda'];
/* O arco da Academia e a placa com o nome, na aldeia; e o Azrakh, em todo o lado */
function filaCap(fila, ve) {
  if (M.academia) filaAcademia(fila, ve); if (M.azr) fila.push([M.azr.y + 1, 69, M.azr]); if (M.i >= 0) return;
  if (temAcademia() && ve(ARCO_A.x, ARCO_A.y, 160)) fila.push([ARCO_A.y, 67, ARCO_A]); if (ve(PLACA_XY.x, PLACA_XY.y, 120)) fila.push([PLACA_XY.y, 68, PLACA_XY]);
}
/* As setas à volta do ecrã */
function setasCap(alvos) {
  if (M.academia) {
    if (M.pista) { alvos.push([bandeiraXY(M.pista.k), '#ffd84a', String(M.pista.k + 1)]); return; } if (M.festa) { const p = M.alunos.find(x => x.q === 'mestra'); if (J.torneio < 3 && p) alvos.push([p, '#ffd84a', 'Torneio']); else alvos.push([M.saida, '#8fdcf7', 'aldeia']); return; }
    if (faltaBoneco()) { alvos.push([ACA.arena, '#ffd84a', 'Boneco']); return; } if (J.feitos.azrakh) { alvos.push([M.saida, '#8fdcf7', 'aldeia']); return; } for (const h of PROVAS_E) if (!passouE(h)) alvos.push([h === 'forca' ? M.alunos.find(x => x.q === 'gigante') : h === 'ingles' ? M.alunos.find(x => x.q === 'mira') : { x: ACA.salas[h].x, y: ACA.salas[h].y + 20 }, HAB[h].luz, HAB[h].nome]); return;
  }
  if (J.feitos.porCapitulos && J.feitos.azrakh && J.fechadas < 1) { const p = M.portais.find(q => q.i === 0); if (p) alvos.push([{ x: p.x, y: p.y - 40 }, '#ff9cc2', 'Raízes']); }
  for (const p of M.gente) if (!p.fora && pedeVisita(p.quem)) alvos.push([p, '#ffd84a', nomeV(p.quem).split(',')[0]]); if ((J.feitos.porCapitulos && temAcademia() && !J.feitos.azrakh) || podeTorneio()) alvos.push([ARCO_A, '#cdb4ff', podeTorneio() ? 'Torneio' : 'Academia']);
}
/* O que se lê no canto, durante o exame e o torneio */
const textoAca = () => (M.chefe ? '' : M.pista ? `Bandeiras ${M.pista.k}/8 · ${Math.max(0, Math.ceil(M.pista.max - M.pista.t))} s` : M.festa ? 'Torneio' : J.feitos.azrakh ? 'Academia' : faltaBoneco() ? 'Última prova!' : `Exame ${provasN()}/5`);
