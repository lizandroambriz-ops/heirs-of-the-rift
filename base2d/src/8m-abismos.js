/* =====================================================================
   8m. OS CAPÍTULOS 9 A 12 NO ECRÃ: o espião, o esconderijo dos Sete
   Abismos, o mapa dos sete reinos e a traição do Darian
   ===================================================================== */
TEMAS.abismos = { chao: '#33255c', m1: '#2c2050', m2: '#3b2c69', fora: '#0c0618', borda: '#1e1440', luz: '#6a52ac', ar: 'estrela' };
Object.assign(LUGAR.abismos, {
  nome: 'Esconderijo dos Sete Abismos', musica: () => 'enigma', larg: 94,
  chao(t) {
    if (M.porta) { g.strokeStyle = '#443278'; g.lineWidth = 70; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, M.entrada.y); g.lineTo(0, M.porta.y + 20); g.stroke(); } if (M.vigias) { for (let k = 1; k < ABI.descansos.length; k++) { const y = ABI.descansos[k], on = M.descanso >= k; e(0, y, 30, 14, on ? 'rgba(143,224,90,.35)' : 'rgba(255,255,255,.12)'); } for (const q of M.vigias) coneLuz(q, t); }
    if (M.sala === 2) { const A9 = ABI.arena; e(A9.x, A9.y, A9.r + 10, (A9.r + 10) * 0.92, '#1e1440'); e(A9.x, A9.y, A9.r, A9.r * 0.92, '#3f2f72'); g.strokeStyle = '#5c469c'; g.lineWidth = 5; for (const k of [0.82, 0.5]) { g.beginPath(); g.ellipse(A9.x, A9.y, A9.r * k, A9.r * k * 0.92, 0, 0, TAU); g.stroke(); } }
  },
  fila(fila) { if (M.porta && M.sala === 1) fila.push([M.porta.y, 82, M.porta]); if (M.vigias) for (const q of M.vigias) fila.push([q.y, 83, q]); if (M.sala === 2 && passo9() < 7) { fila.push([ABI.mesa.y + 10, 84, 0]); for (let k = 0; k < 7; k++) { const a = Math.PI / 2 + k / 7 * TAU; fila.push([ABI.mesa.y + Math.sin(a) * 92, 85, { x: ABI.mesa.x + Math.cos(a) * 122, y: ABI.mesa.y + Math.sin(a) * 92, vazia: !k }]); } } },
  texto: () => (M.chefe ? '' : M.sala === 0 ? 'Não te deixes ver' : M.sala === 1 ? `Fechaduras ${lim(passo9() - 3, 0, 3)}/3` : 'A sala das cadeiras'),
  setas(alvos) { if (M.sala === 0) alvos.push([{ x: 0, y: M.porta.y + 20 }, '#ffd84a', 'Saída']); else if (M.sala === 1) alvos.push([{ x: 0, y: M.porta.y + 30 }, '#ffd84a', 'Porta']); else if (!M.chefe) alvos.push([passo9() < 7 ? ABI.mesa : ABI.arena, '#ffd84a', '']); },
});
/* Os espiões, a mesa e as cadeiras: 83 a 85 */
const DESENHA_L = {
  83(o, t) { e(o.x, o.y + 2, 14, 5, 'rgba(0,0,0,.35)'); ator(espiao, o.x, o.y, 1.06, Math.cos(o.a) < 0 ? -1 : 1, o.t * (o.anda ? 7 : 1), { leva: 'lanterna', anda: o.anda, ox: 0.6, oy: Math.sin(o.a) * 0.6, vira: 1, humor: 'calmo', halo: o.ve ? '#ff6b5e' : null }); if (o.ve) escreve('!', o.x, o.y - 78, 32, '#ffde4a', 1 + 0.2 * Math.sin(t * 24)); },
  84(o, t) { g.save(); g.translate(ABI.mesa.x, ABI.mesa.y); mesaA(ABI.mesa.r, t); g.restore(); },
  85(o, t) { if (o.vazia) { const p = 0.35 + 0.15 * Math.sin(t * 3); e(o.x, o.y - 24, 34, 40, `rgba(255,210,90,${p})`); } poe(carimbo('abismo.cadeira' + (o.vazia ? 'V' : ''), ...COISAS['abismo.cadeira' + (o.vazia ? 'V' : '')].slice(0, 4)), o.x, o.y, 1); },
};
/* ---------- Passar sem ser visto ---------- */
Object.assign(REACOES_V, {
  quaseVisto() { Som.toca('alerta'); umaVez('quaseVisto', 'A luz está a apanhar-te! Esconde-te atrás de uma coluna.', 4); },
  apanhado({ vezes }) { treme(9); clareia(0.7, '#ffe27a'); Som.toca('nao'); cam.x = M.luis.x; cam.y = M.luis.y; letreiro('Viram-te!', M.luis.x, M.luis.y - 100, perdes, 30, 1.6); dica(vezes > 2 ? 'Os vigias já estão cansados, e andam mais devagar. Espera que a luz passe!' : 'Voltaste ao último sítio seguro. Vê para onde roda a luz, e só depois corre.', 5.5); },
  descanso({ k }) { if (k < 3) { letreiro('Sítio seguro!', M.luis.x, M.luis.y - 96, '#8fe05a', 24, 1.5); Som.toca('pilar', 3 + k); } },
});
function entraAbismos(sala) {
  sala = lim(sala, 0, 2); Som.toca('portal'); criarAbismos(sala); mostraLugar(); M.acesos = sala === 1 ? lim(passo9() - 3, 0, 3) : 0; M.parado = 'carta'; const k = 'salaA' + sala, vai = () => { cumpre(k); M.parado = null; dica(['Vai até à saída, lá em cima, sem tocar na luz.', 'Vai até à porta das três fechaduras.', 'Chega-te à mesa.'][sala], 5); };
  if (passo9() > 7) { M.parado = null; return; } if (!J.feitos[k]) fala(GUIAO.salaA[sala], vai); else vai();
}
/* A porta com três fechaduras: números, inglês e um mapa */
FAZ_LUGAR['abismos.porta'] = () => {
  const n = lim(passo9() - 3, 0, 2), h = FECHOS9[n]; licao(9, h, g2 => { if (!g2) { M.parado = null; dica('A fechadura continua à tua espera.', 4); return; } ganha(h, 20); J.feitos.c9 = Math.max(passo9(), n + 4); M.acesos = n + 1; guarda(); Som.toca('chave'); faiscas(M.porta.x, M.porta.y - 60, 24, [HAB[h].cor, HAB[h].luz, '#ffffff'], 220, 5); if (n > 1) { J.enigmas++; abrePortaS(); M.parado = null; dica('A porta abriu-se!', 4); } else { M.parado = null; dica(n ? 'Falta uma fechadura: a do mapa.' : 'Faltam duas fechaduras.', 4); } }, { titulo: `Fechadura ${n + 1}: ${HAB[h].nome}`, rondas: 4 });
};
/* A sétima cadeira */
FAZ_LUGAR['abismos.mesa'] = () => fala(GUIAO.mesa7, escolheCadeira, 'mesa7');
function escolheCadeira() {
  M.parado = 'carta'; const nao = () => { fecha(); J.feitos.c9 = Math.max(passo9(), 7); guarda(); criarAbismos(2); mostraLugar(); Object.assign(M.luis, { x: 0, y: 190 }); fala(GUIAO.mesaNao, () => cartaVigia()); };
  abre({ titulo: 'A sétima cadeira', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Toda a força do mundo, e nunca mais abrir um livro. O que respondes?</p>', botoes: [['Não! Força sem cabeça é só caos.', nao], ['Não, obrigad{o|a}. Gosto dos meus livros.', nao, 'azul'], ['E se eu me sentasse só um bocadinho?', () => { fecha(); fala(GUIAO.mesaSenta, escolheCadeira); }, 'outro']] }); for (const b of $('cartao').querySelectorAll('.botoes .bt')) b.classList.add('longoB'); pintaEm($('cRetrato'), () => { if (!passe) { e(0, -30, 46, 46, 'rgba(255,210,90,.35)'); } cadeiraA(true); }, 4, 220, 316);
}
const VIGIA = () => ({ ...ADV.vigia(), tentou: J.feitos.tentou9 || 0, vence: venceuVigia, perde: () => { J.feitos.tentou9 = (J.feitos.tentou9 || 0) + 1; guarda(); cartaQuaseL('O Vigia ficou de pé. Mas o olho dele já se fecha sozinho!', () => { criarAbismos(2); mostraLugar(); }, lutaVigia); } });
function cartaVigia() { M.parado = 'carta'; abre({ titulo: 'O Vigia', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Nível ${ADV.vigia().nivel}. Quando ele levantar o escudo, bate no cristal com a resposta certa.</p>`, botoes: [['Lutar', () => { fecha(); lutaVigia(); }], ['Escolher arma e poderes', () => cartaMochila(cartaVigia), 'outro'], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => vigia(1, { humor: 'raiva', ox: 0, oy: 0.2, vira: 1 }), 3.5, 205, 322); }
FAZ_LUGAR['abismos.vigia'] = cartaVigia;
const lutaVigia = () => comecaChefeS(VIGIA(), ABI.arena);
function venceuVigia() {
  criarAbismos(2); mostraLugar(); J.feitos.c9 = 8; J.feitos.tentou9 = 0; J.feitos.mapa7 = 1; ganha('forca', 40); J.moedas += 60; J.escolhas += 2; guarda();
  fala(GUIAO.vigiaFim, () => { cumpre('cap9'); fimExtra(9); cartaCap(9, { titulo: 'O mapa dos sete reinos!', texto: '<p>Agora podes ver Eryndor inteiro e viajar pelos reinos que já conheces.</p><p>+60 moedas e dois poderes à escolha.</p>', desenho: () => mapaMundo(1, reinoAberto, 6), esc: 1.06, x: 220, y: 178, botoes: [['Ver o mapa', () => { fecha(); vaiVila(); quandoDer(() => cartaMundo(), 1); }], ['Voltar à aldeia', () => { fecha(); vaiVila(); }, 'outro']] }); }, 'mocho');
}

/* ---------- O mapa dos sete reinos ---------- */
const reinoAberto = i => { const f = REINOS[i][1]; return f < 0 || J.fechadas > f || (J.fechadas === f && !portaCap(f) && !faltaPara(f).length); };
function cartaMundo(volta, sel) {
  if (M) M.parado = 'carta'; const s = sel === undefined ? 6 : sel, [nome, f, txt] = REINOS[s], F9 = f >= 0 ? FENDAS[f] : null, fechada = f >= 0 && J.fechadas > f, agora = f >= 0 && J.fechadas === f, ab = reinoAberto(s), sai = volta || segue;
  const estado9 = f < 0 ? 'É aqui que tu vives.' : fechada ? 'A fenda deste reino está fechada. Podes voltar para explorar.' : ab ? `A ${F9.nome} está aberta! Monstros de nível ${F9.nasce[0]} a ${F9.nasce[1] + 2}.` : agora ? (faltaCap(f) ? `Primeiro, acaba o capítulo ${faltaCap(f)}.` : `Falta ${junta(faltaPara(f).map(h => `${HAB[h].nome} ${pedeN(f)[h]}`))}.`) : `Ainda é perigoso: há lá monstros de nível ${F9.nasce[1] + 2}.`;
  abre({ titulo: 'Os sete reinos', semFoco: true, corpo: `<div class="mundoM"><canvas id="cMundo" width="680" height="610"></canvas>${REINO_XY.map(([x, y], i) => `<button data-i="${i}" class="${i === s ? 'on' : ''}" style="left:${((x + 170) / 340 * 100).toFixed(1)}%;top:${((y + 160) / 305 * 100).toFixed(1)}%" aria-label="${REINOS[i][0]}"></button>`).join('')}</div><p class="premio">${nome}</p><p>${txt}<br>${estado9}</p>`, botoes: [...(M && M.i < 0 && f >= 0 && ab ? [[fechada ? 'Explorar' : 'Viajar até lá', () => { if (fechada) cartaExplora(f); else { const p = M.portais.find(q => q.i === f); if (p) viaja(p.x, p.y + 74); else segue(); } }]] : []), ['Fechar', sai, 'outro']] });
  pintaEm($('cMundo'), () => mapaMundo(1, reinoAberto, s), 2, 340, 320); for (const b of $('cartao').querySelectorAll('.mundoM button')) b.onclick = () => { Som.toca('toque'); cartaMundo(volta, +b.dataset.i); };
}

/* ---------- Capítulo 9, na aldeia ---------- */
const on9 = () => J.extra === 9 || (J.fechadas === 3 && !!J.feitos.cap8);
function comecaCap9() { abreCap(9); quandoLivre(2600, () => { if (!J.feitos.cap9v) fala(GUIAO.cap9, codigo9, 'segue9'); }, -1); }
const codigo9 = () => abreEnigma('cifra', grauLicao(9, 'logica'), g2 => { if (!g2) { dica('O papel continua contigo. Fala com a Mestra Aurora para tentar outra vez.', 6); J.feitos.cap9v = 1; guarda(); return; } J.enigmas++; ganha('logica', 24); J.feitos.c9 = Math.max(1, passo9()); cumpre('cap9v'); fala(GUIAO.cap9Codigo, () => dica('Fala com o Guarda. Segue a seta amarela!', 5)); }, { titulo: 'Mensagem em código', semPontos: true });
const suspeitos9 = () => fala(GUIAO.cap9Guarda, () => abreEnigma('suspeitos', grauLicao(9, 'logica'), g2 => { if (!g2) { dica('Quando quiseres continuar, volta a falar com o Guarda.', 5); return; } J.enigmas++; ganha('logica', 20); ganha('ingles', 12); J.feitos.c9 = Math.max(2, passo9()); guarda(); fala(GUIAO.cap9Espiao, () => dica('Vai ao esconderijo. Está no mapa, ou pelo caminho do portão leste.', 6)); }, { titulo: 'Quem é o espião?', semPontos: true }));
CAPS_V[9] = {
  novidades() { if (!on9()) return false; if (!J.feitos.cap9v) { comecaCap9(); return true; } dica(passo9() < 1 ? 'Fala com a Mestra Aurora sobre a mensagem em código.' : passo9() < 2 ? 'Fala com o Guarda para descobrires o espião.' : 'O esconderijo dos Sete Abismos espera por ti. Está no mapa!', 6); return true; },
  sitio: () => (on9() && passo9() > 1 ? ['Esconderijo', () => entraAbismos(passo9() < 3 ? 0 : passo9() < 6 ? 1 : 2)] : null), aSeguir: () => (!on9() ? '' : passo9() < 1 ? 'Decifra a mensagem em código, com a Mestra Aurora.' : passo9() < 2 ? 'Fala com o Guarda e descobre o espião.' : 'Entra no esconderijo dos Sete Abismos.'),
  sinal: q => on9() && !!J.feitos.cap9v && ((q === 'mestra' && passo9() < 1) || (q === 'guarda' && passo9() === 1)), fala(q) { if (!this.sinal(q)) return false; if (q === 'mestra') codigo9(); else suspeitos9(); return true; },
};
REACOES_V.passouPorta = (antes9 => v => { if (M.lugar === 'abismos') { fecha(); if (v.sala === 0) { J.feitos.c9 = Math.max(3, passo9()); ganha('forca', 16); guarda(); } entraAbismos(v.sala + 1); } else antes9(v); })(REACOES_V.passouPorta);

/* ---------- Capítulo 11: A Traição de Darian ---------- */
const on11 = () => J.extra === 11 || (J.fechadas === 4 && !!J.feitos.regresso4);
function comecaCap11() { abreCap(11); quandoLivre(2600, () => { if (!J.feitos.cap11v) fala(GUIAO.cap11, mentira11); }, -1); }
const mentira11 = () => abreEnigma('mentira', grauLicao(11, 'logica'), g2 => { J.feitos.cap11v = 1; if (!g2) { guarda(); dica('Quando quiseres continuar, fala com a Mestra Aurora.', 5); return; } J.enigmas++; ganha('logica', 28); J.feitos.c11 = Math.max(1, passo11()); guarda(); fala(GUIAO.cap11Fim(), () => dica('Vai ao Grande Coliseu. Está no mapa!', 6)); }, { titulo: 'Quem está a mentir?', semPontos: true });
CAPS_V[11] = {
  novidades() { if (!on11()) return false; if (!J.feitos.cap11v) { comecaCap11(); return true; } dica(passo11() < 1 ? 'Fala com a Mestra Aurora: alguém está a mentir.' : 'O Torneio da Sobrevivência é no Grande Coliseu. Está no mapa!', 6); return true; },
  sitio: () => (on11() && passo11() > 0 ? ['Coliseu', vaiSobrevive] : null), aSeguir: () => (!on11() ? '' : passo11() < 1 ? 'Descobre quem está a mentir, com a Mestra Aurora.' : 'Entra no Torneio da Sobrevivência, no Grande Coliseu.'),
  sinal: q => on11() && !!J.feitos.cap11v && q === 'mestra' && passo11() < 1, fala(q) { if (!this.sinal(q)) return false; mentira11(); return true; },
};
function vaiSobrevive(calado) {
  Som.toca('portal'); criarColiseu({ evento: 'sobrevive', dz: 4, pessoas: [['mira', -118, 296]] }); mostraLugar(); if (calado) return; M.parado = 'carta'; const vai = () => (passo11() < 2 ? cartaOito() : cartaDarianC());
  if (!J.feitos.oitoVi) fala(GUIAO.sobrevive, () => { cumpre('oitoVi'); vai(); }, 'sobrevive'); else vai();
}
function cartaOito() {
  M.parado = 'carta'; const l = OITO(); abre({ titulo: 'Oito na arena', semFoco: true, corpo: `<div class="oitoA">${['eu', ...l.map(q => q.quem)].map(() => '<canvas width="96" height="96"></canvas>').join('')}</div><p>Cada um luta por si, e só um fica de pé. Nível ${l[0].nivel} a ${l[l.length - 1].nivel}.</p><p>Deixa-os lutar uns com os outros, e escolhe bem a tua hora!</p>`, botoes: [['Começar', lutaOito], ['Escolher arma e poderes', () => cartaMochila(cartaOito), 'outro'], ['Ainda não', () => { segue(); dica('Quando quiseres jogar, fala com a Mestra Aurora.', 5); }, 'outro']] });
  const cs = [...$('cartao').querySelectorAll('.oitoA canvas')]; ['eu', ...l.map(q => q.quem)].forEach((q, k) => pintaEm(cs[k], () => (q === 'eu' ? luis : quemC)(1, { ox: 0.3, oy: 0, vira: 1, humor: 'calmo', quem: q, caos: q === 'darian' ? 1 : 0, ...(q === 'eu' ? { patamar: patamar(), rei: J.rei } : {}) }), 1.55, 48, 104));
}
function lutaOito() {
  fecha(); M.pessoas = M.pessoas.filter(p => p.q !== 'mira'); comecaPeleja({ lugar: COLI.arena, deles: OITO(), todos: true, max: 2, ate: 1, tentou: J.feitos.tentou11 || 0, vence: () => { J.feitos.c11 = Math.max(2, passo11()); J.feitos.tentou11 = 0; ganha('forca', 24); J.moedas += 30; guarda(); vaiSobrevive(true); fala(GUIAO.restamDois, intervalo11, 'sobrevive'); }, perde: () => { J.feitos.tentou11 = (J.feitos.tentou11 || 0) + 1; guarda(); cartaQuaseL('Caíste, mas ainda ficaram muitos de pé. Da próxima vez vai ser melhor!', () => vaiSobrevive(true), lutaOito); } });
}
/* No intervalo, cada resposta certa dá força para a luta que vem a seguir */
const intervalo11 = () => abreEnigma('aula', grauLicao(11, 'matematica'), (g2, q) => { const n = g2 ? Math.max(0, 6 - (q.erros || 0)) : 0; J.feitos.ajuda11 = n > 3 ? 1 : 0; M.parado = 'carta'; cartaDarianC(n > 3 ? 'O Azrakh comeu tantas respostas que está cheio de força!' : ''); }, { titulo: 'As perguntas do Coliseu', h: 'matematica', pergunta: aulaMista(11, ['matematica', 'ingles', 'cultura']), rondas: 6, semPontos: true });
const DARIAN_C = () => ({ ...ADV.darianC(), tentou: (J.feitos.tentou11 || 0) + (J.feitos.ajuda11 || 0), vence: venceuDarianC, perde: () => { J.feitos.tentou11 = (J.feitos.tentou11 || 0) + 1; guarda(); cartaQuaseL('O Darian venceu. Mas viste? A mão dele tremeu.', () => vaiSobrevive(true), lutaDarianC); } });
function cartaDarianC(aviso) { M.parado = 'carta'; abre({ titulo: 'O último de pé', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>${aviso ? `<b class="ouroT">${aviso}</b> ` : ''}O Darian tem nível ${ADV.darianC().nivel}, e a força do Caos não é dele. Parte-lhe os escudos com as respostas certas.</p>`, botoes: [['Lutar', () => { fecha(); lutaDarianC(); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaDarianC(aviso)), 'outro'], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), () => darian(1, { caos: 1, armado: 1, humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }), 4.7, 196, 322); }
const lutaDarianC = () => { M.pessoas = M.pessoas.filter(p => p.q !== 'mira'); comecaChefeS(DARIAN_C(), COLI.arena); };
function venceuDarianC() {
  vaiSobrevive(true); M.parado = 'fala'; J.feitos.c11 = 3; J.feitos.tentou11 = J.feitos.ajuda11 = 0; ganha('forca', 40); J.moedas += 80; J.escolhas += 2; if (J.amigo === 'darian') J.amigo = null; guarda();
  fala(GUIAO.darianFim, () => fala(GUIAO.azrakh2, () => { cumpre('cap11'); fimExtra(11); cartaCap(11, { titulo: 'O Azrakh cresceu!', texto: '<p>Ganhaste a luta e perdeste um amigo. Mas não para sempre.</p><p>O Azrakh está maior: agora ficas dragão durante mais tempo.</p>', desenho: () => azrakh(1, { voa: 1, grande: 1, humor: 'calmo' }), esc: 4.6, botoes: [['Voltar à aldeia', () => { fecha(); vaiVila(); }]] }); }), 'adeus11');
}
FAZ_LUGAR['coliseu.pessoa'] = (antes9 => c => { if (M.evento === 'sobrevive' && c.p.q === 'mestra') { if (passo11() < 2) cartaOito(); else if (passo11() < 3) cartaDarianC(); else fala([['mestra', 'O Coliseu está sempre aberto para quem quiser treinar.']], () => {}); return; } antes9(c); })(FAZ_LUGAR['coliseu.pessoa']);
