/* =====================================================================
   8n. OS CAPÍTULOS 13 A 16 NO ECRÃ: os nove países dos dragões, as asas do
   Azrakh e o Torneio dos Sete Reinos
   ===================================================================== */
/* ---------- Capítulo 13: cada dragão mostra o país dele ---------- */
let adiaPaises = 0;
function paisesDragoes(depois) {
  if (relogio < adiaPaises) { if (M && M.i < 0) dica('Os dragões ainda te querem mostrar os países deles. Abre o mapa!', 6); else vaiVila(); return; }
  const joga = () => abreEnigma('aula', grauLicao(13, 'cultura'), g2 => {
    if (g2) { J.feitos.paises9 = 1; J.enigmas++; ganha('cultura', 40); guarda(); fala(GUIAO.paises9Fim, depois, 'cela'); return; }
    if (M) M.parado = 'carta'; abre({ titulo: 'Nove países', corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Os dragões ainda não te mostraram os países todos.</p>', botoes: [['Continuar', () => { fecha(); joga(); }], ['Descansar um bocadinho', () => { adiaPaises = relogio + 150; fecha(); if (M && M.i < 0) segue(); else vaiVila(); }, 'outro']] }); pintaEm($('cRetrato'), dragaoC(8), 2.7, 220, 318);
  }, { titulo: 'Nove dragões, nove países', h: 'cultura', pergunta: perguntaDragao, rondas: 9, semPontos: true });
  fala(GUIAO.paises9, joga, 'cela');
}
/* Depois de escolher o sangue de dragão, o Azrakh abre as asas */
function acorda13(depois) {
  if (M) M.parado = 'fala'; fala(GUIAO.asas, () => cartaCap(13, { titulo: 'O Azrakh abriu as asas!', texto: `<p>Ele cresceu contigo. ${J.sangue === 'inteiro' ? 'E tu, quando viras dragão, ficas ENORME!' : 'E tu também já tens asas!'}</p>`, desenho: () => azrakh(1, { voa: 1, grande: 1, humor: 'calmo' }), esc: 4.6, botoes: [['Boa!', () => { fecha(); depois(); }]] }), 'asas');
}
CAPS_V[13] = { sitio: () => (J.cela && !J.sangue ? ['Dragões', () => { adiaPaises = 0; if (M.i >= 0) vaiVila(); fecha(); depoisDaCela(); }] : null) };

/* ---------- Capítulo 16: o Torneio dos Sete Reinos ---------- */
const on16 = () => J.extra === 16 || J.fechadas === CORACAO;
function comecaCap16() { abreCap(16); quandoLivre(2600, () => { if (!J.feitos.cap16v) fala(GUIAO.cap16, () => { cumpre('cap16v'); dica('Vai ao Grande Coliseu. Está no mapa, ou pelo caminho do portão leste!', 7); }); }, -1); }
CAPS_V[16] = {
  novidades() { if (!on16()) return false; if (!J.feitos.cap16v) { comecaCap16(); return true; } dica(`O Torneio dos Sete Reinos é no Grande Coliseu. Já tens ${aliados()} de 6 reinos amigos.`, 6); return true; },
  sitio: () => (on16() && J.feitos.cap16v ? ['Coliseu', () => vaiReinos()] : null), aSeguir: () => (!on16() ? '' : aliados() > 5 ? 'Vence a final do Torneio dos Sete Reinos, no Coliseu.' : `Faz amizade com os outros reinos, no Grande Coliseu (${aliados()} de 6).`),
};
/* Cada campeão fica ao pé da bandeira do seu reino */
const lugarCamp = k => { const a = -Math.PI * 0.93 + k / 6 * Math.PI * 0.86; return [COLI.arena.x + Math.cos(a) * 214, COLI.arena.y + Math.sin(a) * 190 + 16]; };
function vaiReinos(calado) {
  Som.toca('portal'); criarColiseu({ evento: 'reinos', dz: 6, pessoas: [...CAMPEOES.map((c, i) => [c.q, ...lugarCamp(c.reino), {}]), ['mira', -118, 296]] }); for (const p of M.pessoas) if (/^r\d$/.test(p.q)) { const i = +p.q[1]; p.sinal = () => reinoR(i) < 2 && !M.chefe; }
  mostraLugar(); if (calado) return; M.parado = 'carta'; if (!J.feitos.reinosVi) fala(GUIAO.reinos7, () => { cumpre('reinosVi'); cartaReinos(); }, 'reinos7'); else if (J.feitos.final16v && !J.feitos.cap16) cartaCavaleiro(); else cartaReinos();
}
/* O quadro dos seis reinos: escolhe-se a ordem */
function cartaReinos(aviso) {
  M.parado = 'carta'; const n = aliados(), fim9 = !!J.feitos.cap16;
  abre({ titulo: 'Torneio dos Sete Reinos', semFoco: true, corpo: `<p>${aviso ? `<b class="ouroT">${aviso}</b>` : fim9 ? 'Os sete reinos são amigos. Podes jogar outra vez com quem quiseres!' : n > 5 ? 'Os seis reinos são teus amigos. Só falta a final!' : 'Escolhe um campeão. Primeiro a cabeça, depois a espada!'}</p><div class="reinosT">${CAMPEOES.map((c, i) => `<button data-i="${i}" class="${reinoR(i) > 1 ? 'ok' : ''}" style="--c:${COR_R[c.reino][0]};--d:${COR_R[c.reino][1]}"><canvas width="116" height="116"></canvas><b>${c.nome}</b><span>${REINOS[c.reino][0].replace('Reino ', '')}</span>${reinoR(i) > 1 ? '<i>✓</i>' : ''}</button>`).join('')}</div>`,
    botoes: [...(n > 5 && !fim9 ? [['A final', final16]] : []), ['Escolher arma e poderes', () => cartaMochila(() => cartaReinos(aviso)), 'outro'], ['Descansar', () => { segue(); dica('Quando quiseres jogar, fala com um campeão ou com a Mestra Aurora.', 5); }, 'outro']] });
  $('cartao').querySelectorAll('.reinosT button').forEach((b, i) => { pintaEm(b.querySelector('canvas'), () => campeao(1, { quem: 'r' + i, ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 1.75, 60, 110); b.onclick = () => { Som.toca('toque'); cartaCampeao(i); }; });
}
function cartaCampeao(i) {
  const c = CAMPEOES[i], r = reinoR(i), Art = Maiu(c.art); M.parado = 'carta';
  abre({ titulo: REINOS[c.reino][0], corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>${REINOS[c.reino][2]}</p><p>${r > 1 ? `${Art} ${c.nome} já é ${c.art === 'a' ? 'tua amiga' : 'teu amigo'}. Queres jogar outra vez?` : r ? `Já ganhaste o jogo de cabeça. Agora ${c.art} ${c.nome} quer lutar, no nível ${CAMPEAO(i).nivel}.` : `${Art} ${c.nome} quer jogar: <b>${c.nomeJ}</b>. Depois vem a luta, no nível ${CAMPEAO(i).nivel}.`}</p>`,
    botoes: r > 1 ? [[i ? 'Responder outra vez' : 'Jogar kiela', () => { fecha(); jogoR(i, g2 => { if (g2) ganha(c.h, 12); cartaReinos(); }); }], ['Lutar outra vez', () => { fecha(); lutaCampeao(i); }, 'azul'], ['Voltar', () => cartaReinos(), 'outro']] : [[r ? 'Lutar' : 'Jogar', () => { fecha(); if (r) lutaCampeao(i); else jogaCampeao(i); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaCampeao(i)), 'outro'], ['Voltar', () => cartaReinos(), 'outro']] });
  pintaEm($('cRetrato'), () => campeao(1, { quem: c.q, ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 4.7, 220, 318);
}
/* O jogo de cabeça de cada reino */
function jogoR(i, depois) {
  const c = CAMPEOES[i]; if (c.jogo === 'kiela') abreEnigma('kiela', grauLicao(16, 'logica'), depois, { titulo: 'Kiela', contra: c.nome, dela: 'da ' + c.nome, semPontos: true }); else abreEnigma('aula', grauLicao(16, c.h), depois, { titulo: c.nomeJ, h: c.h, pergunta: PERGUNTA_R[c.jogo], rondas: 5, semPontos: true });
}
function jogaCampeao(i) {
  const c = CAMPEOES[i]; fala(FALA_R[i].antes, () => jogoR(i, g2 => { if (!g2) { cartaReinos(`${Maiu(c.art)} ${c.nome} fica à tua espera.`); return; } J.feitos['r16_' + i] = Math.max(1, reinoR(i)); J.enigmas++; ganha(c.jogo === 'kiela' ? 'logica' : c.h, 28); guarda(); fala(FALA_R[i].luta, () => lutaCampeao(i)); }));
}
function lutaCampeao(i) {
  const c = CAMPEOES[i]; M.pessoas = M.pessoas.filter(p => p.q !== c.q); for (const p of M.pessoas) if (p.q !== 'mestra') p.claque = 1;
  comecaChefeS({ ...CAMPEAO(i), tentou: J.feitos.tentou16 || 0, vence: () => venceuCampeao(i), perde: () => { J.feitos.tentou16 = (J.feitos.tentou16 || 0) + 1; guarda(); cartaQuaseL(`${Maiu(c.art)} ${c.nome} venceu. Mas ficou de língua de fora!`, () => vaiReinos(true), () => lutaCampeao(i)); } }, COLI.arena);
}
function venceuCampeao(i) {
  const novo = reinoR(i) < 2; vaiReinos(true); M.parado = 'fala'; J.feitos.tentou16 = 0; if (novo) { J.feitos['r16_' + i] = 2; ganha('forca', 26); J.moedas += 25; } guarda();
  if (!novo) { cartaReinos('Que bela luta! Outra?'); return; } const n = aliados(); fala(FALA_R[i].fim, () => { if (n > 5) final16(); else cartaReinos(n === 1 ? 'Já tens 1 reino amigo. Faltam 5!' : `Já tens ${n} reinos amigos. ${n === 5 ? 'Falta 1!' : `Faltam ${6 - n}!`}`); });
}
/* A final, contra um cavaleiro que ninguém conhece */
function final16() { M.parado = 'fala'; fecha(); fala(GUIAO.final16, () => { cumpre('final16v'); cartaCavaleiro(); }, 'cavaleiro16'); }
function cartaCavaleiro() {
  M.parado = 'carta'; abre({ titulo: 'O Cavaleiro Sem Nome', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Nível ${ADV.cavaleiro().nivel}. Ele levanta o escudo três vezes, e de cada vez pergunta uma matéria diferente.</p>`, botoes: [['Lutar', () => { fecha(); lutaCavaleiro(); }], ['Escolher arma e poderes', () => cartaMochila(cartaCavaleiro), 'outro'], ['Ainda não', () => { segue(); dica('Quando estiveres pront{o|a} para a final, fala com um campeão.', 5); }, 'outro']] });
  pintaEm($('cRetrato'), () => cavaleiroN(1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }), 3.6, 190, 322);
}
function lutaCavaleiro() {
  M.pessoas = M.pessoas.filter(p => p.q !== 'mestra'); for (const p of M.pessoas) p.claque = 1;
  comecaChefeS({ ...ADV.cavaleiro(), tentou: J.feitos.tentou16 || 0, vence: venceuCavaleiro, perde: () => { J.feitos.tentou16 = (J.feitos.tentou16 || 0) + 1; guarda(); cartaQuaseL('O cavaleiro ficou de pé. Mas ouviste? Ele disse «ai»!', () => vaiReinos(true), lutaCavaleiro); } }, COLI.arena);
}
function venceuCavaleiro() {
  vaiReinos(true); M.parado = 'fala'; J.feitos.tentou16 = 0; ganha('forca', 44); J.moedas += 120; J.escolhas += 2; guarda();
  fala(GUIAO.cavaleiroFim, () => { const nova = (J.categoria || 0) < 4; J.categoria = 4; J.capa = 'reinos'; cumpre('cap16'); fimExtra(16); cartaCap(16, { titulo: adapta('{Campeão|Campeã} dos Sete Reinos!'), texto: '<p>A tua capa nova tem as cores dos sete reinos.</p><p>+120 moedas e dois poderes à escolha.</p>', cat: nova ? 4 : undefined, desenho: () => { [...COR_R.keys()].forEach(k => grupo(-42 + k * 14, -4 + Math.abs(k - 3) * 2, (k - 3) * 0.12, 0.62, 0.62, () => { linha(0, 0, 0, -104, '#7a4a35', 5); F('M3 -102 C18 -106 30 -98 46 -102 V-62 C30 -58 18 -66 3 -62Z', COR_R[k][0]); })); luis(1, { patamar: patamar(), rei: J.rei, espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }); }, esc: 3.7, y: 318, botoes: [['Voltar à aldeia', () => { fecha(); vaiVila(); }]] }); }, 'semElmo');
}
FAZ_LUGAR['coliseu.pessoa'] = (antes9 => c => {
  if (M.evento !== 'reinos') { antes9(c); return; } const q = c.p.q, f = J.feitos; if (q === 'mira') { fala([['mira', f.cap16 ? 'Seven friends. Seven kingdoms. So cool!' : 'You can do it! Go, {N}!']], () => {}); return; }
  if (f.final16v && !f.cap16) cartaCavaleiro(); else if (/^r\d$/.test(q)) cartaCampeao(+q[1]); else cartaReinos();
})(FAZ_LUGAR['coliseu.pessoa']);
