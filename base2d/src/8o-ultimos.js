/* =====================================================================
   8o. OS CAPÍTULOS 17 A 20 NO ECRÃ: a grande batalha, a escola velha, as
   cinco portas, os três finais e a Fenda Sem Fim
   ===================================================================== */
Object.assign(TEMAS, {
  velha: { chao: '#7a5f44', m1: '#6f553c', m2: '#866a4d', fora: '#1c1622', borda: '#4a3828', luz: '#d9b98a', ar: 'esporo' }, portas: { chao: '#5a5262', m1: '#514a59', m2: '#655c6e', fora: '#120c1a', borda: '#38313f', luz: '#a79bc4', ar: 'estrela' }, semfim: { chao: '#3a2255', m1: '#321c4b', m2: '#44295f', fora: '#0c0618', borda: '#1e1440', luz: '#8a5cd0', ar: 'estrela' },
});
const estradaS = (cor, larg9, y0, y1) => { g.strokeStyle = cor; g.lineWidth = larg9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, y0); g.lineTo(0, y1); g.stroke(); };
const chaoArena = (A9, c) => { e(A9.x, A9.y + 5, A9.r + 14, (A9.r + 14) * 0.92, c[0]); e(A9.x, A9.y, A9.r + 6, (A9.r + 6) * 0.92, c[1]); e(A9.x, A9.y, A9.r, A9.r * 0.92, c[2]); g.strokeStyle = c[3]; g.lineWidth = 5; for (const k of [0.82, 0.5]) { g.beginPath(); g.ellipse(A9.x, A9.y, A9.r * k, A9.r * k * 0.92, 0, 0, TAU); g.stroke(); } };

/* ---------- Capítulo 17: dividir, e depois a batalha com os seis campeões ---------- */
const on17 = () => J.fechadas === CORACAO && !!J.feitos.regresso7 && !J.feitos.cerco;
CAPS_V[17] = { sinal: q => q === 'guarda' && podeCerco(), aSeguir: () => (podeCerco() ? 'Fala com o Guarda e prepara a grande batalha.' : J.fechadas === CORACAO && !J.feitos.regresso7 ? 'Volta à aldeia. Está a acontecer alguma coisa!' : '') };
const divide17 = () => fala(GUIAO.divide17, () => abreEnigma('divide', grauLicao(17, 'matematica'), g2 => { if (!g2) { if (M) M.parado = null; dica('Os soldados ainda não sabem para onde ir. Volta a falar com o Guarda.', 5); return; } J.feitos.dividiu = 1; J.enigmas++; ganha('matematica', 30); guarda(); fala(GUIAO.divide17Fim, cartaCerco); }, { titulo: 'Os quatro portões', rondas: 3, semPontos: true }));

/* ---------- Capítulo 18: a escola velha ---------- */
Object.assign(LUGAR.velha, {
  nome: 'Escola velha', musica: () => (M.mem ? 'luta' : 'enigma'), larg: 96,
  chao(t) {
    if (M.sala) { chaoArena(VEL.arena, ['#120722', '#2b1846', '#3a2159', '#5a3486']); const p = 0.5 + 0.2 * Math.sin(t * 2); e(VEL.arena.x, VEL.arena.y, 60, 54, `rgba(255,46,126,${0.12 * p})`); return; }
    g.fillStyle = '#5a4330'; g.beginPath(); g.roundRect(-392, -252, 784, 520, 26); g.fill(); for (let y = -244, k = 0; y < 262; y += 34, k++) { g.fillStyle = k % 2 ? '#8a6a4a' : '#927150'; g.fillRect(-384, y, 768, 32); g.fillStyle = 'rgba(58,40,26,.45)'; for (let x = -384 + (k % 3) * 74; x < 384; x += 190) g.fillRect(x, y, 3, 32); } for (const [x, y, r] of [[-120, 170, 34], [250, 170, 26], [-20, -110, 22], [130, -20, 18]]) e(x, y, r * 1.5, r * 0.8, 'rgba(58,40,26,.35)');
  },
  fila(fila) { if (M.sala) return; VEL.pedacos.forEach((q, k) => { if (!temMemoria(k)) fila.push([q.y + 2, 86, k]); }); fila.push([M.muralT.y, 87, 0]); },
  porCima(t) { if (!M.mem) return; const Q = M.mem, f = lim(Q.fase * 0.25 + Q.t / 60, 0, 0.6), lz = g.createRadialGradient(M.luis.x, M.luis.y - 20, 90, M.luis.x, M.luis.y - 20, 420); lz.addColorStop(0, 'rgba(18,7,34,0)'); lz.addColorStop(1, `rgba(18,7,34,${0.35 + f})`); g.fillStyle = lz; g.fillRect(M.luis.x - 900, M.luis.y - 900, 1800, 1800); void t; },
  texto: () => (M.mem ? (M.mem.fase ? '' : `Sombras vencidas: ${M.mem.mortos}`) : passo18() > 2 ? 'Escola velha' : memoriasN() < 4 ? `Memórias ${memoriasN()}/4` : passo18() > 1 ? 'O espelho' : 'O mural'),
  setas(alvos) { if (M.sala || passo18() > 2) return; const l = VEL.pedacos.filter((q, k) => !temMemoria(k)).sort((a, b) => dist(a, M.luis) - dist(b, M.luis)); alvos.push(l.length ? [l[0], '#ffd84a', 'Memória'] : [M.muralT, '#ffd84a', passo18() > 1 ? 'Espelho' : 'Mural']); },
});
Object.assign(DESENHA_L, {
  86(k, t, nums) { const q = VEL.pedacos[k]; pedacoM(q.x, q.y, k, t); if (dist(q, M.luis) < 130) nums.push(['Memória', q.x, q.y - 74, 16, '#ffffff', 1]); },
  87(o, t) { muralM(M.muralT.x, M.muralT.y, memoriasN(), passo18() > 1, t); }, 88(p, t, nums) { portaG(p.x, p.y, M.sala, M.aberta ? (M.portaT || 0) * 1.4 : 0, t); if (M.aberta) nums.push(['Entra!', p.x, p.y + 26, 19, '#8fe05a', 1 + 0.05 * Math.sin(t * 6)]); },
});
const on18 = () => J.extra === 18 || (J.fechadas === CORACAO && !!J.feitos.cerco);
function comecaCap18() { abreCap(18); quandoLivre(2600, () => { if (!J.feitos.cap18v) fala(GUIAO.cap18, () => { cumpre('cap18v'); dica('A escola velha está no mapa, ou pelo caminho do portão leste.', 6); }); }, -1); }
CAPS_V[18] = {
  novidades() { if (!on18()) return false; if (!J.feitos.cap18v) { comecaCap18(); return true; } dica('A Mestra Aurora espera por ti na escola velha. Está no mapa!', 6); return true; },
  sitio: () => (on18() && J.feitos.cap18v ? ['Escola velha', entraVelha] : null), aSeguir: () => (!on18() ? '' : passo18() < 2 ? `Apanha as quatro memórias na escola velha (${memoriasN()} de 4).` : 'Toca no espelho da escola velha.'),
};
function entraVelha() { Som.toca('portal'); criarVelha(0); mostraLugar(); M.parado = 'carta'; const vai = () => { M.parado = null; if (passo18() < 3) dica(memoriasN() < 4 ? 'Procura os bocadinhos de luz. São quatro!' : passo18() > 1 ? 'Toca no espelho, na parede do fundo.' : 'Leva as memórias ao mural, na parede do fundo.', 5); }; if (!J.feitos.velhaVi) fala(GUIAO.velha, () => { cumpre('velhaVi'); vai(); }, 'velha'); else vai(); }
/* Cada memória acorda com um jogo de cabeça diferente */
const JOGO_M = [
  fn => licao(18, 'cultura', fn, { titulo: 'A mesa dos dois nomes', rondas: 4 }), fn => licao(18, 'matematica', fn, { titulo: 'O quadro', rondas: 4 }), fn => licao(18, 'ingles', fn, { titulo: 'O bilhete', rondas: 4 }),
  fn => abreEnigma('cifra', grauLicao(18, 'logica'), fn, { titulo: 'O livro com correntes', msg: BILHETE, semPontos: true }),
];
FAZ_LUGAR['velha.pedaco'] = c => {
  const k = c.k; fala(MEMORIAS[k].antes, () => JOGO_M[k](g2 => {
    if (!g2) { M.parado = null; dica('A memória continua à tua espera.', 4); return; } J.feitos['m18_' + k] = 1; J.feitos.c18 = Math.max(1, passo18()); J.enigmas++; ganha(['cultura', 'matematica', 'ingles', 'logica'][k], 26); guarda(); const q = VEL.pedacos[k]; Som.toca('evolui'); faiscas(q.x, q.y - 30, 30, [...COR_MEM[k], '#ffffff'], 240, 6); anel(q.x, q.y - 26, 90, COR_MEM[k][0], 0.6, 9);
    fala(MEMORIAS[k].depois, () => { if (memoriasN() > 3) fala(GUIAO.velhaFim, () => dica('Vai ao mural, na parede do fundo.', 5)); else dica(memoriasN() === 3 ? 'Falta uma memória!' : `Faltam ${4 - memoriasN()} memórias.`, 4); }, 'velha');
  }));
};
FAZ_LUGAR['velha.pessoa'] = () => fala([['mestra', passo18() > 2 ? 'Obrigada por teres vindo comigo. Não era capaz de vir sozinha.' : memoriasN() < 4 ? 'Ele sentava-se ali, ao pé da janela. E eu ao lado dele.' : 'Vai ao mural, {N}. Eu fico aqui, se não te importas.']], () => {});
FAZ_LUGAR['velha.mural'] = () => {
  const n = memoriasN(); if (n < 4) { fala([['mestra', n === 3 ? 'Ainda falta uma memória. Está aqui na sala.' : `Ainda faltam ${4 - n} memórias. Estão todas aqui na sala.`]], () => {}); return; } if (passo18() > 1) { cartaEspelho(); return; }
  abreEnigma('ordena', grauLicao(18, 'cultura'), g2 => { if (!g2) { M.parado = null; dica('O mural espera. A história não foge!', 4); return; } J.feitos.c18 = 2; J.enigmas++; ganha('cultura', 34); guarda(); Som.toca('bau'); treme(8); fala(GUIAO.espelho, cartaEspelho, 'espelho'); }, { titulo: 'O mural do tempo', listas: HIST18, rondas: 3, h: 'cultura', semPontos: true });
};
function cartaEspelho() {
  M.parado = 'carta'; abre({ titulo: 'A memória do Malakar', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Durante um minuto, vais ser ele: nível 76 e toda a força do mundo.</p><p>Não tenhas medo. É só uma memória.</p>', botoes: [['Tocar no espelho', () => { fecha(); entraMemoria(); }], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => malaNovo(1, { ox: 0.2, oy: 0, vira: 1, humor: 'calmo', armado: 1 }), 3.7, 220, 322);
}
function entraMemoria() { Som.toca('portal'); criarVelha(1); mostraLugar(); M.mascara = 'malakar'; M.parado = 'fala'; fala(GUIAO.memoria, () => { M.parado = null; comecaMemoria(); }); }
/* O herói, enquanto é o Malakar */
function desenhaMascara(t, nums) {
  const L = M.luis, G = L.golpe, f = G ? lim(G.t / G.dur, 0, 1) : 0; if (L.invul > 0.3 && !L.esq && Math.sin(t * 24) > 0.1) g.globalAlpha = 0.5; e(L.x, L.y + 2, 20, 7, 'rgba(0,0,0,.4)'); for (let k = 0; k < 5; k++) { const a = t * 2.6 + k * TAU / 5; e(L.x + Math.cos(a) * 30, L.y - 26 + Math.sin(a) * 13, 4.4, 4.4, k % 2 ? '#ff2e7e' : '#8f6bd6'); }
  ator(malaNovo, L.x, L.y, 0.82, L.vira, L.passo + t * 0.8, { armado: G ? 1 : 0, fase: G ? 'ativo' : undefined, f, nome: 'corteG', humor: 'raiva', anda: L.anda, ox: 0.5, oy: 0, vira: 1, halo: '#c08cff' }); g.globalAlpha = 1; nums.push(['76', L.x, L.y - 78, 24, '#ffffff', 1]);
}
Object.assign(REACOES_V, {
  memoria() { Som.musica('luta'); Som.toca('rugeD'); treme(10); clareia(0.8, '#c08cff'); letreiro('Nível 76!', M.luis.x, M.luis.y - 120, '#e6d4ff', 38, 1.8); dica('És o mais forte de todos! Vence as sombras.', 5); },
  sombraCai({ x, y, n }) { faiscas(x, y - 14, 12, ['#8f6bd6', '#2a1546', '#ff8fc0'], 210, 5); anel(x, y - 10, 44, '#c08cff', 0.3, 6); Som.toca('bate', 1); if (n === 4) dica('Cada sombra que cai faz nascer outras duas!', 4.5); if (n === 11) dica('São cada vez mais. A força toda não chega?', 4.5); },
  sombraG({ m }) { treme(22); Som.toca('rugeD'); Som.toca('bum'); clareia(0.9, '#2a1546'); letreiro('A Sombra!', m.x, m.y - 160, '#ff8fc0', 40, 2); dica('Os cristais têm letras que ele já não sabe ler...', 6); },
  runaErrada({ n }) { letreiro(['O que é isto?!', 'Não consigo ler!', 'Já não me lembro...'][lim(n - 1, 0, 2)], M.luis.x, M.luis.y - 104, '#ffd3e4', 26, 1.6); },
  engolido() { const m9 = M; Som.toca('aterra'); treme(26); clareia(1.4, '#120722'); largaTudo(); setTimeout(() => { if (M !== m9) return; M.monstros = []; M.chefe = null; M.objs = []; fala(GUIAO.engolido, fimMemoria, 'engolido'); }, 900); },
});
function fimMemoria() {
  Som.toca('portal'); criarVelha(0); J.feitos.c18 = 3; guarda(); mostraLugar(); M.parado = 'fala';
  fala(GUIAO.verdade, () => { J.moedas += 80; J.escolhas += 2; J.feitos.nomeB = 1; cumpre('cap18'); fimExtra(18); cartaCap(18, { titulo: 'O nome da Besta', texto: `<p>A Besta das Fendas chama-se <b class="ouroT">Malakar</b>.</p><p>${J.feitos.fim2 ? 'Este segredo abre um final diferente. Está no livro, no capítulo 20!' : 'Este segredo abre um final diferente.'}</p><p>+80 moedas e dois poderes à escolha.</p>`, desenho: () => { grupo(-30, 0, 0, 0.62, 0.62, () => sombraG(1, { ox: 0.3, oy: 0, humor: 'calmo' })); grupo(34, 4, 0, 0.86, 0.86, () => malaNovo(1, { ox: -0.4, oy: 0, vira: 1, humor: 'calmo' })); }, esc: 3.3, y: 316, botoes: [['Voltar à aldeia', () => { fecha(); vaiVila(); }]] }); }, 'verdade');
}

/* ---------- Capítulo 19: as cinco portas ---------- */
Object.assign(LUGAR.portas, {
  nome: 'As cinco portas', musica: () => 'enigma', larg: 92,
  chao(t) {
    if (M.sala > 4) { chaoArena(POR.arena, ['#1a1026', '#3a2a50', '#4a3666', '#6a4f92']); if (passo19() < 6) { const p = 0.5 + 0.3 * Math.sin(t * 4); e(0, -90, 90, 70, `rgba(255,46,126,${0.2 * p})`); } return; }
    const [lz, lz2] = COR_G[GUARDA19[M.sala]]; estradaS('#3a3346', 104, M.entrada.y, POR.porta + 20); estradaS(lz2, 84, M.entrada.y, POR.porta + 20); g.globalAlpha = 0.28; estradaS(lz, 62, M.entrada.y, POR.porta + 20); g.globalAlpha = 1; chaoArena({ ...POR.arena, r: POR.arena.r }, ['#2c2636', '#6d6378', '#7f748c', lz2]);
  },
  fila(fila) { if (M.porta) fila.push([M.porta.y, 88, M.porta]); },
  texto: () => (M.chefe ? '' : M.sala > 4 ? (passo19() < 6 ? 'O Darian' : 'As cinco portas') : `Porta ${M.sala + 1} de 5`),
  setas(alvos) { if (M.chefe) return; const g9 = M.pessoas.find(p => p.guarda19 || p.preso19); if (g9) alvos.push([g9, '#ffd84a', g9.guarda19 ? 'Guardião' : 'Darian']); else if (M.porta && M.aberta) alvos.push([{ x: 0, y: M.porta.y + 20 }, '#8fe05a', 'Porta']); },
});
/* O Darian preso pelo Caos e os guardiões não são pessoas como as outras: desenham-se à parte */
const DESENHA_P = { darianC(o, t, nums) { correntesC(o.x, o.y, t); ator(darian, o.x, o.y, 1.06, o.vira, o.t, { caos: 1, humor: 'medo', ox: 0.4, oy: 0.2, vira: 1, halo: '#ff5fa2' }); nums.push(['Darian', o.x, o.y - 76, 17, '#ffd3e4', 1]); }, guarda19(o, t, nums) { e(o.x, o.y + 3, 28, 9, 'rgba(12,6,16,.3)'); ator(guardiaoP, o.x, o.y, 1.14, 1, o.t, { quem: o.q, humor: dist(o, M.luis) < 220 ? 'calmo' : 'dorme', ox: 0, oy: 0.3, vira: 1 }); nums.push([`Guardião ${NOME_G[M.sala]()}`, o.x, o.y - 128, 17, '#ffffff', 1]); } };
const NOME_G = [() => 'da Lógica', () => 'da Matemática', () => 'do Inglês', () => 'da Cultura', () => 'da Última Porta'];
const on19 = () => J.extra === 19 || (J.fechadas === CORACAO && !!J.feitos.cerco && (!!J.feitos.cap18 || capSolto(18)));
function comecaCap19() { abreCap(19); quandoLivre(2600, () => { if (!J.feitos.cap19v) fala(GUIAO.cap19, () => { cumpre('cap19v'); dica('As cinco portas estão no mapa.', 6); }); }, -1); }
CAPS_V[19] = {
  novidades() { if (!on19()) return false; if (!J.feitos.cap19v) { comecaCap19(); return true; } dica(passo19() > 4 ? 'O Darian precisa de ti! As cinco portas estão no mapa.' : `Já abriste ${passo19()} das cinco portas. Estão no mapa!`, 6); return true; },
  sitio: () => (on19() && J.feitos.cap19v ? ['Cinco portas', () => entraPortas(passo19())] : null), aSeguir: () => (!on19() ? '' : passo19() > 4 ? 'Vai buscar o Darian, atrás da última porta.' : `Passa as cinco portas dos Guardiões (${passo19()} de 5).`),
};
function entraPortas(sala) { sala = lim(sala, 0, 5); Som.toca('portal'); criarPortas(sala); mostraLugar(); for (const p of M.pessoas) if (p.guarda19) p.desenha = DESENHA_P.guarda19; else if (p.preso19) p.desenha = DESENHA_P.darianC; if (sala > 4 && passo19() < 6) dica('Chega-te ao Darian, devagarinho.', 5); else if (sala < 5 && !M.aberta) dica(sala ? 'Outra porta, outro guardião.' : 'Fala com o guardião da porta.', 5); }
const falaG = l => (typeof l === 'function' ? l() : l);
FAZ_LUGAR['portas.guarda'] = () => { const k = M.sala; if (J.feitos['p19_' + k]) { cartaGuarda(k); return; } fala(falaG(FALA_G[k].antes), () => pergunta19(k)); };
function pergunta19(k) {
  const h = materia19(k), fim9 = g2 => { if (!g2) { M.parado = null; dica('O guardião não tem pressa. Volta quando quiseres.', 4); return; } J.feitos['p19_' + k] = 1; J.enigmas++; ganha(h, 26); guarda(); cartaGuarda(k); }, titulo9 = `Porta ${k + 1}: ${HAB[h].nome}`;
  if (h === 'logica') abreEnigma(k > 3 ? 'padrao' : 'intruso', lim(grauLicao(19, 'logica') + 1, 0, 3), fim9, { titulo: titulo9, semPontos: true }); else licao(19, h, fim9, { titulo: titulo9, rondas: 4 });
}
function cartaGuarda(k) {
  M.parado = 'carta'; const G9 = GUARDIAO(k); abre({ titulo: `Guardião ${NOME_G[k]()}`, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Respondeste bem. Agora, a espada!</p><p>Ele tem nível ${G9.nivel}.${k ? ' É mais forte do que o anterior.' : ''}</p>`, botoes: [['Lutar', () => { fecha(); lutaGuarda(k); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaGuarda(k)), 'outro'], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => guardiaoP(1, { quem: 'g' + GUARDA19[k], humor: 'raiva', ox: 0, oy: 0.2, vira: 1 }), 2.75, 212, 318);
}
function lutaGuarda(k) {
  M.pessoas = M.pessoas.filter(p => !p.guarda19 && p.q !== 'mira'); comecaChefeS({ ...GUARDIAO(k), tentou: J.feitos.tentou19 || 0, vence: () => venceuGuarda(k), perde: () => { J.feitos.tentou19 = (J.feitos.tentou19 || 0) + 1; guarda(); cartaQuaseL('O guardião ficou de pé. Mas já tem uma racha!', () => entraPortas(k), () => lutaGuarda(k)); } }, POR.arena);
}
function venceuGuarda(k) {
  entraPortas(k); calaDica(); M.parado = 'fala'; M.pessoas = M.pessoas.filter(p => !p.guarda19); J.feitos.tentou19 = 0; J.feitos.c19 = Math.max(k + 1, passo19()); ganha('forca', 26); J.moedas += 20; guarda(); fala(falaG(FALA_G[k].depois), () => { abrePortaS(); dica(k > 3 ? 'A última porta abriu-se!' : 'A porta abriu-se. Entra!', 4); });
}
FAZ_LUGAR['portas.darian'] = () => fala(GUIAO.darian19, cartaDarian19, 'darian19');
FAZ_LUGAR['portas.pessoa'] = c => { const q = c.p.q; fala([[q, q === 'mira' ? (M.sala > 4 && passo19() < 6 ? 'Help him, {N}!' : 'I am right behind you!') : 'Nunca mais vou atrás de atalhos. Prometo.']], () => {}); };
function cartaDarian19() {
  M.parado = 'carta'; abre({ titulo: 'Libertar o Darian', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>O Caos manda nele, no nível ${ADV.darian19().nivel}. Parte os três escudos com as respostas certas, e o Azrakh trata do resto.</p>`, botoes: [['Lutar', () => { fecha(); lutaDarian19(); }], ['Escolher arma e poderes', () => cartaMochila(cartaDarian19), 'outro'], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => { darian(1, { caos: 1, armado: 1, humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }); }, 4.3, 176, 320);
}
function lutaDarian19() {
  M.pessoas = []; comecaChefeS({ ...ADV.darian19(), tentou: J.feitos.tentou19 || 0, vence: venceuDarian19, perde: () => { J.feitos.tentou19 = (J.feitos.tentou19 || 0) + 1; guarda(); cartaQuaseL('O Caos venceu desta vez. Mas ouviste? O Darian chamou por ti!', () => entraPortas(5), lutaDarian19); } }, POR.arena);
}
function venceuDarian19() {
  J.feitos.c19 = 6; J.feitos.tentou19 = 0; entraPortas(5); M.parado = 'fala'; ganha('forca', 44); J.moedas += 100; J.escolhas += 2; guarda();
  fala(J.feitos.fim2 ? GUIAO.volta19.slice(0, -1).concat([['luis', 'Vamos para casa. Os três!']]) : GUIAO.volta19, () => { cumpre('cap19'); fimExtra(19); cartaCap(19, { titulo: 'O Darian voltou!', texto: '<p>O teu amigo já pode ir contigo às fendas outra vez.</p><p>+100 moedas e dois poderes à escolha.</p>', desenho: () => { for (const [fn, x, o] of [[darian, -34, { semMartelo: 1 }], [mira, 34, { acena: 1 }], [luis, 0, { patamar: patamar(), rei: J.rei, espada: LAMINAS[qualEspada()] }]]) grupo(x, x ? -2 : 4, 0, 1, 1, () => fn(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', ...o })); }, esc: 3.6, y: 306, botoes: [['Voltar à aldeia', () => { fecha(); vaiVila(); }]] }); }, 'volta19');
}
REACOES_V.passouPorta = (antes9 => v => { if (M.lugar === 'portas') { fecha(); entraPortas(v.sala + 1); } else antes9(v); })(REACOES_V.passouPorta);

/* ---------- Capítulo 20: os três finais ---------- */
function vaiFinal(q) { J.final = q; J.feitos['fim_' + q] = 1; guarda(); fecha(); vaiEpilogo2(); }
/* volta = se se veio do livro, para onde se regressa */
function cartaFinais(volta, aviso) {
  const visto = q => (viuFinal(q) ? 'Já viste' : ''), sabe = sabeNome();
  escolheC('Como acaba a história?', aviso || (volta ? `Já viste ${finaisN()} de 3 finais.` : 'Agora és tu que escolhes.'), [
    ['Vencer', 'As fendas fecham-se para sempre. E o Azrakh vai com elas.', '#ffc92e', () => { ESPADAFIM(); }, 2.2, 92, () => vaiFinal('vencer'), visto('vencer')],
    ['Libertar', sabe ? 'Chamas a Besta pelo nome verdadeiro.' : 'Precisas de saber o nome verdadeiro da Besta. Está no capítulo 18.', '#8fd4ee', () => { malakar(1, sabe ? { bom: 1, ox: 0.2, oy: 0, vira: 1, humor: 'calmo' } : { ox: 0.2, oy: 0, vira: 1, humor: 'calmo' }); }, 1.5, 138, () => { if (sabe) vaiFinal('libertar'); else { Som.toca('nao'); cartaFinais(volta, 'Procura o capítulo 18 no livro da história!'); } }, visto('libertar')],
    ['Guardar', 'Ficas a tomar conta das fendas. Abre a Fenda Sem Fim!', '#c08cff', () => { grupo(0, 6, 0, 1, 1, () => { rasgo(0, -24, 17, 44, 1, 61, true); }); grupo(0, 24, 0, 0.6, 0.6, () => azrakh(1, { voa: 1, grande: 1, humor: 'calmo' })); }, 1.55, 96, () => vaiFinal('guardar'), visto('guardar')],
  ], volta ? [['Voltar', volta, 'outro']] : []);
}
const ESPADAFIM = () => grupo(0, 14, 0.5, 1, 1, () => { F('M-5 -4 L-5 -40 L0 -49 L5 -40 L5 -4Z', '#fff3a8'); D('M0 -49 L5 -40 V-4 H0Z', '#ffc92e'); F('M-13 -5 H13 V1 H-13Z', '#d18f14'); linha(0, 2, 0, 12, '#5a2630', 5); E(0, 15, 4, 4, '#ff2e7e'); });
CAPS_V[20] = { aSeguir: () => (J.fechadas === CORACAO && J.feitos.cerco ? 'Entra no Coração das Fendas, a sul do portão.' : '') };

/* ---------- A Fenda Sem Fim ---------- */
Object.assign(LUGAR.semfim, {
  nome: 'Fenda Sem Fim', musica: () => 'final', larg: 96,
  chao(t) { chaoArena(SF.arena, ['#120722', '#3a2159', '#4a2b70', '#7a4fb8']); for (let k = 0; k < 7; k++) { const a = t * 0.12 + k / 7 * TAU; e(SF.arena.x + Math.cos(a) * SF.arena.r * 0.66, SF.arena.y + Math.sin(a) * SF.arena.r * 0.6, 9, 8, COR_R[k][0]); } },
  fila(fila) { fila.push([SF.arena.y - SF.arena.r - 26, 89, 0]); }, texto: () => (M.andar ? `Andar ${M.andar} · Recorde ${J.recSF || 0}` : 'Fenda Sem Fim'), setas(alvos) { if (!M.peleja && !M.chefe) alvos.push([SF.arena, '#ffd84a', 'Começar']); },
});
DESENHA_L[89] = (o, t) => rasgo(0, SF.arena.y - SF.arena.r - 70, 44, 104, t, 61);
function entraSemFim() { Som.toca('portal'); criarSemFim(); encheMala(); mostraLugar(); dica(`Até que andar consegues ir? ${J.recSF ? `O teu recorde é ${J.recSF}.` : 'De cinco em cinco há um chefe!'}`, 6); }
FAZ_LUGAR['semfim.comeca'] = () => { M.vidaSF = vidaMax(); M.certas = 0; comecaAndar(1); };
function comecaAndar(n) {
  fecha(); M.andar = n; const ops = { vence: () => venceuAndar(n), perde: () => perdeuAndar(n) }; if (n % 5) comecaPeleja({ lugar: SF.arena, deles: andarSF(n), max: 3, ate: 0, tentou: 0, ...ops }); else comecaChefeS({ ...chefeSF(n), tentou: 0, ...ops }, SF.arena); M.luis.vida = Math.max(12, M.vidaSF); letreiro(`Andar ${n}`, M.luis.x, M.luis.y - 150, '#ffe27a', 34, 1.8);
}
function venceuAndar(n) {
  M.parado = 'carta'; M.peleja = null; M.anel = null; const novo = n > (J.recSF || 0); J.recSF = Math.max(J.recSF || 0, n); J.moedas += 3 + Math.min(9, n); guarda(); const m9 = vidaMax(), antes9 = lim(M.sobrou === undefined ? m9 : M.sobrou, 1, m9);
  abreEnigma('aula', lim(1 + jeito(MAT_SF[n % 3]) + Math.floor(n / 8), 0, 2), (g2, q) => { const ok = g2 && !(q.erros > 0); if (ok) M.certas++; M.vidaSF = Math.min(m9, antes9 + m9 * (ok ? 0.45 : 0.12)); cartaAndar(n, ok, novo); }, { titulo: `Andar ${n} feito!`, h: MAT_SF[n % 3], pergunta: aulaMista(20, [MAT_SF[n % 3]]), rondas: 1, semPontos: true });
}
const MAT_SF = ['matematica', 'ingles', 'cultura'];
function cartaAndar(n, ok, novo) {
  M.parado = 'carta'; abre({ titulo: `Andar ${n + 1}`, corpo: `<p>${ok ? '<b class="ouroT">Certo!</b> Recuperaste muita vida.' : 'Recuperaste só um bocadinho de vida.'}</p><div class="conta"><div>Vida<b>${Math.round(M.vidaSF / vidaMax() * 100)}%</b></div><div>Respostas certas<b>${M.certas}</b></div><div>Recorde<b>${J.recSF}</b></div></div><p>${(n + 1) % 5 === 0 ? 'Vem aí um chefe!' : novo ? 'É o teu novo recorde!' : `Monstros de nível ${nivelSF(n + 1)}.`}</p>`, botoes: [['Continuar', () => comecaAndar(n + 1)], ['Escolher arma e poderes', () => cartaMochila(() => cartaAndar(n, ok, novo)), 'outro'], ['Parar aqui', () => fimSF(n), 'outro']] });
}
function perdeuAndar(n) { M.peleja = null; M.anel = null; fimSF(n - 1, true); }
function fimSF(n, caiu9) {
  M.parado = 'carta'; M.andar = 0; Som.musica(musicaDaqui()); levantaAca(0, 250); M.luis.vida = vidaMax(); const pts = M.certas * 6; for (const h of MAT_SF) if (pts) ganha(h, Math.round(pts / 3)); guarda(); abre({ titulo: 'Fenda Sem Fim', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>${n ? `Passaste <b>${n}</b> ${n === 1 ? 'andar' : 'andares'}${caiu9 ? ', e depois caíste' : ''}.` : 'Desta vez não passaste do primeiro andar.'}</p><p>O teu recorde é <b class="ouroT">${J.recSF || 0}</b>.</p>`, botoes: [['Outra vez', () => { fecha(); FAZ_LUGAR['semfim.comeca'](); }], ['Escolher arma e poderes', () => cartaMochila(() => fimSF(n, caiu9)), 'outro'], ['Voltar à aldeia', () => { fecha(); vaiVila(); }, 'outro']] });
  pintaEm($('cRetrato'), () => { azrakh(1, { voa: 1, grande: 1, humor: n > 4 ? 'calmo' : 'raiva' }); }, 4.4, 220, 320); M.certas = 0;
}
