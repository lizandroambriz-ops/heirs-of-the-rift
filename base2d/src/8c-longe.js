/* =====================================================================
   8c. A SEGUNDA PARTE NO ECRÃ: cartões, escolhas e o fio da história
   ===================================================================== */
const numeroM = n => numero(n);
const escolheC = (titulo, texto, ops, bts) => {                      // cartão com opções grandes: ops = [nome, frase, cor, desenho, escala, y, faz, marca]
  if (M) M.parado = 'carta'; abre({ titulo, semFoco: true, corpo: `${texto ? `<p>${texto}</p>` : ''}<div class="cartasP ${ops.length === 2 ? 'dois' : ''}">${ops.map((o, k) => `<button data-k="${k}" style="--c:${o[2]}"><canvas width="150" height="150"></canvas><span><b>${o[0]}</b>${o[7] ? `<em class="novo">${o[7]}</em>` : ''}${o[1]}</span></button>`).join('')}</div>`, botoes: bts || [] });
  $('cartao').querySelectorAll('.cartasP button').forEach((b, k) => { const o = ops[k]; pintaEm(b.querySelector('canvas'), o[3], o[4], 75, o[5]); b.onclick = () => { Som.toca('toque'); o[6](); }; });
};
const dragaoC = (k, o) => () => dragaoG(1, { livre: 1, cor: NOVE[k].cor, luz: NOVE[k].luz, humor: 'calmo', ox: 0.2, oy: 0.2, vira: 1, anda: 0, ...o });

/* ---------- Ir à cela ---------- */
const podeIrCela = () => J.rei && !J.cela && J.feitos.chave;
function cartaVaiCela(sai) {
  M.parado = 'carta'; abre({ titulo: 'A cela dos dragões', corpo: '<canvas class="retrato larga" id="cRetrato" width="600" height="280"></canvas><p>Os nove dragões estão à tua espera, no fundo do castelo do Barão.</p>', botoes: [['Descer à cela', () => { fecha(); entraCela(); }], ['Escolher arma e poderes', () => cartaMochila(() => cartaVaiCela(sai)), 'outro'], ['Ainda não', () => { segue(); if (sai) sai(); }, 'outro']] });
  pintaEm($('cRetrato'), () => { grupo(-92, 0, 0, 0.72, 0.72, dragaoC(4)); grupo(92, 0, 0, 0.72, 0.72, dragaoC(3)); dragaoC(0)(); }, 2.1, 300, 262);
}
function entraCela() {
  Som.toca('portal'); criarCela(); encheMala(); chamaAmigo(); M.entrou = meuNivel(); enfeita(); estado = 'jogo'; mostra('hud'); clareia(1.2, ROSA); Som.musica('final'); J.pocoes = Math.max(J.pocoes, 1); guarda(); const d9 = () => dica(M.cela.foram.length ? 'Chega-te aos dragões para continuar a luta.' : 'Chega-te à cela para escolher.', 5);
  if (!J.feitos.celaVi) fala(GUIAO.celaChega, () => { J.feitos.celaVi = 1; guarda(); d9(); }, 'cela'); else d9();
}
const ENIGMAS_CELA = [['programa', 3], ['canos', 2], ['detetive', 3]];
function cartaCela() {
  const C2 = M.cela; M.parado = 'carta';
  if (C2.foram.length) { const falta9 = 9 - C2.foram.length; abre({ titulo: falta9 === 1 ? 'Falta 1 dragão' : `Faltam ${falta9} dragões`, corpo: '<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Vêm três de cada vez. Os que já venceste não voltam a lutar.</p>', botoes: [['Continuar a luta', () => { segue(); comecaNove(); Som.musica('luta'); Som.toca('rugeD'); }], ['Ainda não', segue, 'outro']] }); pintaEm($('cRetrato'), dragaoC(C2.leva > 1 ? 0 : 1, { humor: 'raiva' }), 2.7, 220, 318); return; }
  const n = J.celaN || 0; escolheC('Libertar ou lutar?', 'As duas maneiras abrem a cela. E, no fim, os dragões ficam teus amigos.', [
    ['Libertar', `Resolve ${n ? `mais ${3 - n}` : '3'} enigma${3 - n === 1 ? '' : 's'}. Ganhas 3 cartas à escolha.`, '#7fe0d8', () => { T('M-12 -6 C-12 -28 12 -28 12 -6', '#cdd5e0', 5); F('M-19 -8 H19 V20 C9 25 -9 25 -19 20Z', '#ffc022'); D('M6 -8 H19 V20 C14 22 10 23 6 23.4Z', '#d18f14'); if (!passe) { g.font = '800 26px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#5a2a10'; g.fillText('?', 0, 8); } }, 2.2, 76, libertaNove],
    ['Lutar', 'Luta contra os nove, três de cada vez. Ganhas muitos pontos de Força.', '#ff6a4d', dragaoC(0, { humor: 'raiva' }), 1.12, 136, () => { segue(); comecaNove(); Som.musica('luta'); Som.toca('rugeD'); dica('Vêm aí três dragões! Usa o poder certo contra cada um.', 5); }],
  ], [['Ainda não', segue, 'outro']]);
}
function libertaNove() {
  const n = J.celaN || 0, [t, gr] = ENIGMAS_CELA[n]; abreEnigma(t, gr, ganhou => {
    if (!ganhou) { cartaCela(); return; } J.celaN = n + 1; J.enigmas++; J.moedas += 15; guarda(); Som.toca('bau'); if (n < 2) { libertaNove(); return; }
    J.cela = 'livres'; J.escolhas += 3; M.cela.fase = 'fim'; Som.toca('grande'); treme(14); clareia(1, '#fff3bf'); guarda(); fala(GUIAO.livres, depoisDaCela, 'cela');
  }, { titulo: `Fechadura ${n + 1} de 3: ${ENIGMAS[t].nome}` });
}
/* Depois da cela: nomes, o segredo da Besta e a escolha do sangue de dragão. Se o jogo for fechado a meio, recomeça daqui */
function depoisDaCela() {
  if (!J.poderes.includes('nove')) { recebePoder('nove'); guarda(); cartaPoder('nove', depoisDaCela); return; }
  escolhePoderes(() => {
    if (!J.feitos.paises9) { paisesDragoes(depoisDaCela); return; }
    const segredo = () => fala(GUIAO.segredo(), () => cartaSangue(() => { guarda(); acorda13(() => { vaiVila(); quandoDer(() => dica('A Fenda do Mar abriu-se a noroeste da vila!', 7)); }); }), 'nove');
    if (J.nomesD.length < 3) fala(GUIAO.semNome, () => cartaNomesD(segredo)); else segredo();
  });
}
function cartaNomesD(depois) {
  const k = J.nomesD.length; if (k > 2) { guarda(); depois(); return; } const N = NOVE[6 + k]; if (M) M.parado = 'carta';
  const poe2 = () => { const v = $('cNome').value.replace(/[<>&"'`]/g, '').trim() || N.ideias[0]; J.nomesD.push(v[0].toUpperCase() + v.slice(1)); medidas.clear(); guarda(); Som.toca('evolui'); cartaNomesD(depois); };
  abre({ titulo: 'Dá-lhe um nome', semFoco: true, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>«${N.diz}»</p><input id="cNome" type="text" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Escreve aqui" aria-label="Nome do dragão"><div class="nomes"></div>`, botoes: [['É este!', poe2]] });
  pintaEm($('cRetrato'), dragaoC(6 + k), 2.7, 220, 318); const cx = $('cartao').querySelector('.nomes'); for (const n of N.ideias) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { $('cNome').value = n; Som.toca('toque'); }; cx.append(b); }
  $('cNome').addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') poe2(); });
}
/* Meio dragão ou dragão inteiro */
function cartaSangue(depois, mudar) {
  const luisC = () => luis(1, { patamar: patamar(), rei: J.rei, meio: J.corD, espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), escolheS = q => () => { J.sangue = q; guarda(); Som.toca('rugeD'); Som.toca('evolui'); segue(); clareia(0.9, CORES_D[J.corD][1]); if (M) faiscas(M.luis.x, M.luis.y - 24, 40, [CORES_D[J.corD][0], CORES_D[J.corD][1], '#ffffff'], 320, 7); depois(); };
  escolheC(mudar ? 'Mudar o teu sangue' : 'O sangue de dragão', mudar ? '' : 'Que parte dos dragões queres levar contigo?', [
    ['Meio dragão', 'Asas, cornos e cauda, sempre! Andas mais depressa, bates com mais força e deixas fogo quando te esquivas.', '#ffb020', luisC, 2, 138, escolheS('meio'), J.sangue === 'meio' ? 'É o que tens agora' : ''],
    ['Dragão inteiro', 'Quando viras dragão, ficas maior, bates muito mais e duras mais 12 segundos.', '#ff5a3c', () => dragaoLuis(1, { el: J.corD, rei: J.rei, humor: 'raiva', ox: 0.3, oy: 0, vira: 1 }), 1.12, 132, escolheS('inteiro'), J.sangue === 'inteiro' ? 'É o que tens agora' : ''],
  ], mudar ? [['Ficar como estou', () => { segue(); }, 'outro']] : []);
}
/* O elemental que vai com ele. Os outros dois ficam na vila, e pode trocar-se na bolsa */
function cartaElemental(depois) {
  escolheC('Quem vai contigo?', '', Object.keys(ELEMENTAIS).map(q => { const E9 = ELEMENTAIS[q]; return [`${E9.nome}, ${q === 'terra' ? 'da' : 'do'} ${E9.de}`, E9.dica, E9.cor, () => elemental(1, { q, ox: 0.2, oy: 0, vira: 1, humor: 'calmo' }), 2.5, 126, () => { J.elemental = q; if (M) chamaElementalV(); guarda(); Som.toca('evolui'); segue(); depois(); }]; }));
}
const chamaElementalV = () => { M.elemental = null; };

/* ---------- O cerco à vila ---------- */
const podeCerco = () => J.fechadas === CORACAO && J.feitos.regresso7 && !J.feitos.cerco;
function cartaCerco() {
  if (J.livro > 16 && !J.feitos.dividiu) { divide17(); return; }
  M.parado = 'carta'; abre({ titulo: 'A grande batalha', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Quatro grupos de inimigos e um chefe. ${aliados() > 5 ? 'Os seis campeões dos reinos vieram ajudar!' : 'Os teus soldados, os teus amigos e os dragões lutam contigo.'}</p><div class="conta"><div>Soldados<b>${J.tropa}</b></div>${aliados() > 5 ? '<div>Campeões<b>6</b></div>' : `<div>Amigos<b>${amigosVila().length}</b></div>`}<div>Dragões<b>10</b></div></div>`, botoes: [['Tocar o sino!', () => { segue(); Som.toca('sino'); fala(GUIAO.cerco, () => { comecaCerco(); }, 'sombra'); }], ['Escolher arma e poderes', () => cartaMochila(cartaCerco), 'outro'], ['Ainda não', segue, 'outro']] });
  pintaEm($('cRetrato'), () => baraoS(1, { humor: 'raiva', ox: 0.3, oy: 0, vira: 1 }), 3.4, 205, 322);
}

/* ---------- Nove presentes: cada dragão dá três níveis, e ele faz a conta ---------- */
function cartaDobros(depois) {
  let k = J.dobros || 0; if (M) M.parado = 'carta';
  const passa = () => { J.presente = (J.presente || 0) + CADA_DRAGAO * PONTOS; J.dobros = ++k; guarda(); Som.toca('evolui'); Som.toca('p_sopro'); if (M) { clareia(0.5, NOVE[k - 1].luz); vistoX = totalXP(); } };
  const vez = () => {
    if (k >= DOBROS) { J.feitos.dobros = 1; guarda(); Som.toca('grande'); abre({ titulo: 'Nove presentes!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>9 × 3 = <b>27</b> níveis</p><p>Agora o teu nível é</p><div class="contaG">${meuNivel()}</div>`, botoes: [[eMenina() ? 'Estou pronta!' : 'Estou pronto!', () => { segue(); depois(); }]] }); pintaEm($('cRetrato'), () => luis(1, { ...VOZES.luis.o(), espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'raiva' }), 4.3, 214, 326); return; }
    const N = NOVE[[3, 4, 1, 2, 5, 6, 7, 8, 0][k]], c = meuNivel(), d5 = c + CADA_DRAGAO, tipo = k % 3 === 2 && d5 < 100 ? 2 : k % 3 === 1 ? 1 : 0;
    const [perg, certa] = [[`Tens nível ${c}. Com mais 3, ficas com...`, d5], [`Já são ${k + 1} dragões. ${k + 1} × 3 = ?`, (k + 1) * 3], [`Vais ficar com nível ${d5}. Quanto falta para 100?`, 100 - d5]][tipo];
    const er = new Set(); for (const v of baralha([certa + 1, certa - 1, certa + 5, certa - 5, certa + 10, certa + 2])) { if (v > 0 && v !== certa) er.add(v); if (er.size === 3) break; }
    abre({ titulo: `Presente número ${k + 1}`, semFoco: true, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><div class="fechos nove9">${Array.from({ length: DOBROS }, (_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div><p><b>${VOZES['d' + NOVE.indexOf(N)].nome}</b> dá-te 3 níveis.</p><p>${perg}</p><div class="opcoes">${baralha([certa, ...er]).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>` });
    const bs = [...$('cartao').querySelectorAll('.opcoes button')]; bs.forEach(b => { b.onclick = () => { const ok = +b.dataset.v === certa; bs.forEach(x => { x.onclick = null; if (+x.dataset.v === certa) x.classList.add('sim'); }); if (ok) { acertou('matematica'); Som.toca('certo'); } else { b.classList.add('nao'); Som.toca('nao'); } setTimeout(() => { if ($('fundo').hidden) return; passa(); vez(); }, ok ? 700 : 1700); }; });
    pintaEm($('cRetrato'), dragaoC(NOVE.indexOf(N), { humor: 'calmo' }), 2.7, 220, 318);
  }; vez();
}

/* ---------- A porta do Coração das Fendas ---------- */
function cartaCoracao() {
  M.parado = 'carta'; const F9 = FENDAS[CORACAO], luta = () => { if (J.multi[CORACAO]) entraFenda(CORACAO); else fala(GUIAO.multidao[CORACAO], () => vaiMultidao(CORACAO, false, venceu => { if (venceu) entraFenda(CORACAO); else { M.parado = null; afastaDoPortal(CORACAO); dica('Volta quando estiveres pronto.', 4); } })); };
  abre({ titulo: F9.nome, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><div class="conta pilha"><div>O teu nível<b>${meuNivel()}</b></div><div>A Besta das Fendas<b>${F9.guarda.nivel}</b></div></div><p>Ela muda de elemento cinco vezes. Quando mudar, muda tu também de poder!</p>`, botoes: [['Enfrentar a Besta', () => { fecha(); luta(); }], ['Escolher arma e poderes', () => cartaMochila(cartaCoracao), 'outro'], ['Ainda não', () => { segue(); afastaDoPortal(CORACAO); }, 'outro']] });
  pintaEm($('cRetrato'), () => besta(1, { humor: 'raiva', faseB: 4, ox: 0, oy: 0.2, vira: 1 }), 2.6, 220, 312);
}
function portalLonge(i) {                                          // devolve verdadeiro se tratou do portal
  if (i < MAR) return false; if (faltaPara(i).length) { portaFechada(i); return true; }
  if (i === CORACAO) { if (!J.feitos.dobros) fala(GUIAO.dobros(), () => cartaDobros(cartaCoracao), 'campo'); else cartaCoracao(); return true; }
  return false;
}
const TEXTO_FENDA = { 5: 'Na água andas mais devagar, e os remoinhos puxam-te. Corre à volta deles!', 6: 'Ilhas no céu, cheias de relâmpagos. Se os quadrados acenderem, sai de cima!' };

/* ---------- O que há de novo na vila, na segunda parte. Devolve verdadeiro se houver alguma coisa ---------- */
function novidadesLonge() {
  if (J.fechadas > CORACAO && !J.feitos.fim2) { if (J.livro > 19 && !J.final) fala(GUIAO.bestaCai, () => cartaFinais(), 'bestaCai'); else vaiEpilogo2(); return true; }
  if (J.rei && !J.cela && !J.feitos.chave) { fala(GUIAO.chave(), () => { J.feitos.chave = 1; guarda(); cartaVaiCela(() => dica('A cela fica no Castelo do Corvo. Vai ao portal do castelo quando quiseres.', 7)); }); return true; }
  if (podeIrCela()) { dica('Os nove dragões esperam por ti no Castelo do Corvo!', 6); return true; }
  if (J.cela && !J.sangue) { depoisDaCela(); return true; }
  if (J.fechadas === MAR && J.sangue) { dica('A Fenda do Mar está a noroeste da vila.', 6); return true; }
  if (J.fechadas === TEMPESTADE && !J.elemental) { fala(GUIAO.elementais, () => cartaElemental(() => { if (!J.poderes.includes('infinito')) recebePoder('infinito'); guarda(); cartaPoder('infinito', () => { vaiVila(); quandoDer(() => dica(`${ELEMENTAIS[J.elemental].nome} vai contigo! A Fenda da Tempestade abriu-se a nordeste.`, 7)); }); }), 'praia'); return true; }
  if (J.fechadas === TEMPESTADE) { dica('A Fenda da Tempestade está a nordeste da vila.', 6); return true; }
  if (J.fechadas === CORACAO && !J.feitos.regresso7) { fala(J.feitos.cap16 ? GUIAO.regresso7r : GUIAO.regresso7, () => { J.feitos.regresso7 = 1; guarda(); dica('Prepara a vila. Depois, fala com o Guarda para começar a batalha.', 7); }, J.feitos.cap16 ? 'sombraSete' : undefined); return true; }
  if (podeCerco()) { dica('Quando estiveres pront{o|a} para a grande batalha, fala com o Guarda.', 6); return true; }
  if (J.fechadas === CORACAO) { dica('O Coração das Fendas está no campo de batalha, a sul do portão.', 7); return true; }
  if (J.feitos.fim2) { dica('O reino está em paz. Podes explorar, treinar e jogar à vontade!', 5); return true; }
  return false;
}
/* Uma linha no mapa que diz sempre o que vem a seguir */
function aSeguir() {
  const c9 = aSeguirCap() || aSeguirLivro(); if (c9) return c9;
  const px = proximaFenda(), fal = px < 0 ? [] : faltaPara(px); if (J.fechadas < MAR || !J.feitos.pais) return fal.length ? `${FENDAS[px].nome}. Falta ${junta(fal.map(h => `${HAB[h].nome} ${pedeN(px)[h]}`))}.` : ''; if (!J.rei) return `Torna-te {rei|rainha}: precisas de ${REI_PEDE.gente} ajudantes e de nível ${aldeiaRei()} na Aldeia.`; if (!J.cela) return 'Vai à cela dos dragões, pelo portal do Castelo do Corvo.'; if (fal.length && !podeCerco()) return `${FENDAS[px].nome}. Falta ${junta(fal.map(h => `${HAB[h].nome} ${pedeN(px)[h]}`))}.`; if (J.fechadas === MAR) return 'Fecha a Fenda do Mar, a noroeste.';
  if (J.fechadas === TEMPESTADE) return 'Fecha a Fenda da Tempestade, a nordeste.'; if (podeCerco()) return 'Fala com o Guarda para começar a grande batalha.'; if (J.fechadas === CORACAO) return 'Entra no Coração das Fendas, a sul do portão.'; return finaisN() < 3 ? ['A história tem três finais. Estão no livro, no capítulo 20!', 'Já viste um final. Os outros dois estão no livro, no capítulo 20!', 'Já viste dois finais. O outro está no livro, no capítulo 20!'][finaisN()] : `O reino é todo teu! ${J.recSF ? `O teu recorde na Fenda Sem Fim é o andar ${J.recSF}.` : 'Experimenta a Fenda Sem Fim.'}`;
}

/* ---------- O segundo fim ---------- */
function vaiEpilogo2() { estado = 'epilogo'; cenaN = -1; mostra('historia'); guarda(); segueHistoria(); }
function cartaFinal2() {
  const K = CHAVE_REC + 'b', r = leCaixa(K), novo = !J.feitos.fim2 && (!r || J.tempo < r.tempo); if (novo) poeCaixa(K, { tempo: J.tempo }); J.feitos.fim2 = 1; guarda();
  abre({ titulo: 'Fim!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Começaste no nível 1. Acabaste no nível</p><div class="contaG">${meuNivel()}</div><div class="conta"><div>Tempo<b>${tempoTxt(J.tempo)}</b></div><div>Enigmas<b>${J.enigmas}</b></div><div>${J.livro > 19 ? `Finais<b>${finaisN()} de 3</b>` : `Contas certas<b>${J.contas}</b>`}</div></div><p>${novo ? 'Novo recorde! Quem consegue mais depressa?' : r ? `O recorde é ${tempoTxt(r.tempo)}.` : ''}</p>`, botoes: [['Voltar ao meu reino', () => { fecha(); vaiVila(); }], ...(J.livro > 19 ? [['Ver outro final', () => cartaFinais(cartaFinal2), 'azul']] : []), ['Jogar outra vez', () => { fecha(); comecaNovo(); }, 'outro']] });
  pintaEm($('cRetrato'), () => luis(1, { ...VOZES.luis.o(), espada: LAMINAS[qualEspada()], ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }), 4.3, 214, 326);
}

/* ---------- Desenho: coisas que só há na segunda parte ---------- */
function filaLonge(fila) { if (M.cela) fila.push([M.grade.y + 10, 19, M.grade]); if (M.elemental) fila.push([M.elemental.y, 20, M.elemental]); }
function desenhaLago(o, t) { e(o.x, o.y + 3, o.r + 6, o.r * 0.94 + 5, '#fff7de'); e(o.x, o.y, o.r, o.r * 0.9, '#3fa9cf'); e(o.x + o.r * 0.06, o.y + o.r * 0.06, o.r * 0.84, o.r * 0.74, '#56bfe0'); g.strokeStyle = '#d9f6ff'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); for (const [x, y, w] of [[-0.45, -0.3, 0.36], [0.08, 0.1, 0.42], [-0.3, 0.42, 0.3]]) { const d2 = Math.sin(t * 1.6 + x * 9) * 5; g.moveTo(o.x + x * o.r + d2, o.y + y * o.r); g.quadraticCurveTo(o.x + (x + w * 0.5) * o.r + d2, o.y + (y - 0.1) * o.r, o.x + (x + w) * o.r + d2, o.y + y * o.r); } g.stroke(); }
function desenhaBolha(o, t, nums) { const y = o.y - 24 + Math.sin(t * 3 + o.t) * 3; e(o.x, o.y + 4, 15, 5, 'rgba(12,6,16,.22)'); e(o.x, y, 24, 24, TINTA); e(o.x, y, 21, 21, '#6fd0ef'); e(o.x - 2, y - 2, 17, 17, '#a4e6f8'); e(o.x - 9, y - 10, 5, 3.4, '#ffffff', -0.6); nums.push([String(o.valor), o.x, y + 1, 25, '#ffffff', 1]); }

/* ---------- O que se vê e ouve ---------- */
Object.assign(REACOES_V, {
  bolha({ x, y }) { faiscas(x, y - 24, 18, ['#a4e6f8', '#ffffff', '#6fd0ef'], 210, 5); anel(x, y - 24, 48, '#ffffff', 0.35, 6); Som.toca('bolha'); letreiro('Boa!', x, y - 58, '#8fe05a', 22, 0.7); },
  chamaEsq({ x, y, el }) { const [c, luz] = CORES_D[el]; enf('bum', x, y - 4, 0.3, { r: 52, c: [c, luz] }); faiscas(x, y - 8, 12, [c, luz], 190, 5); },
  elemental({ q, el, x0, y0, x, y }) { const c = el ? CORES_D[el] || ['#ffffff', '#ffffff'] : ['#ff5fa2', '#ffe0ec']; if (q === 'raio') { enf('salto', x0, y0, 0.24, { x1: x - x0, y1: y - y0 }); Som.toca('faiscaE'); } else if (q === 'terra') { enf('bum', x, y + 8, 0.32, { r: 38, c: ['#8a9a5a', '#e6f7b8'] }); Som.toca('bate', 1); } else { enf('bum', x, y + 6, 0.3, { r: 30, c }); Som.toca('pilar', 5); } faiscas(x, y, 7, c, 170, 4); },
  escudoPedra() { const L = M.luis; anel(L.x, L.y - 18, 50, '#c9d2a0', 0.5, 8); Som.toca('encaixa'); }, pedraParte() { const L = M.luis; faiscas(L.x, L.y - 20, 22, ['#9aa37a', '#e6f7b8', '#6f7a54'], 260, 6); Som.toca('parte'); letreiro('A Pedrinha defendeu-te!', L.x, L.y - 96, '#e6f7b8', 20, 1.1); },
  socorro({ k, x, y }) { const N = NOVE[k], c = [N.cor, N.luz]; enf('bum', x, y, 0.42, { r: 104, c }); anel(x, y, 130, N.luz, 0.5, 14); faiscas(x, y - 10, 26, c.concat('#ffffff'), 320, 7); treme(11); Som.toca('rugeD'); Som.toca('bum'); letreiro(`${nomeN(k)}!`, x, y - 150, N.luz, 27, 1); umaVez('socorro', 'Os dragões vieram ajudar!', 4); },
  trovaoT({ x, y }) { faiscas(x, y - 4, 9, ['#fff06a', '#ffffff'], 190, 4); if (!longe({ x, y })) { treme(4); Som.toca('trovao'); } },
  nove() { J.cela = 'lutou'; guarda(); Som.musica('final'); Som.toca('grande'); treme(16); clareia(0.9, '#fff3bf'); quandoLivre(900, () => fala(GUIAO.nove, depoisDaCela, 'cela'), 3); },
  cercoFim({ salvos, total }) { J.feitos.cerco = 1; const pr = 100 + salvos * 8; J.moedas += pr; J.escolhas++; for (const p of M.predios) p.fogo = 0; M.luis.vida = vidaMax(); guarda(); Som.musica('festa'); Som.toca('grande'); clareia(1, '#ffffff'); quandoLivre(900, () => fala(capJoga() === 18 && !J.feitos.cap18 ? GUIAO.cercoFimR : GUIAO.cercoFim, () => { for (const p of M.predios) p.ardido = false; guarda(); vaiVila(); quandoDer(() => dica(`Salvaste ${salvos} de ${total} casas: +${pr} moedas.`, 6)); }, 'perdao'), -1); },
});
