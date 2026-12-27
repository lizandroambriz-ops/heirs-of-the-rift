/* =====================================================================
   8d. OS NÍVEIS NO ECRÃ: a barra, os seis treinos e os prémios
   ===================================================================== */
const ICONES_H = {
  matematica: '<rect x="5" y="5" width="38" height="38" rx="9" fill="#17b3a4" stroke="#1c1320" stroke-width="3"/><path d="M12 17 h9 M16.5 12.5 v9 M27 17 h9 M13.3 28.3 l6.4 6.4 M19.7 28.3 l-6.4 6.4 M27 31.5 h9 M31.5 26.8 h.1 M31.5 36.2 h.1" stroke="#fff" stroke-width="3.7" stroke-linecap="round" fill="none"/>',
  forca: '<path d="M8 40 C6 30 9 21 15 16 C14 10 17 5 22 5 C27 5 29 9 27 14 L24 20 C28 18 33 18 37 21 C44 26 44 37 37 41 C29 45 15 45 8 40Z" fill="#ffb28f" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M24 20 C21 24 20 27 21 31 M30 27 C35 27 38 31 37 35" stroke="#1c1320" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M17 9 l6 1" stroke="#1c1320" stroke-width="2" stroke-linecap="round"/>',
  logica: ICONES_D.log, ingles: ICONES_D.ing,
  aldeia: '<path d="M6 24 L24 7 L42 24 L37 25 V42 H11 V25Z" fill="#ffe9c4" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M4 25 L24 6 L44 25" stroke="#d0304a" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 42 V31 h8 v11Z" fill="#8a5a3c" stroke="#1c1320" stroke-width="2.4"/><path d="M15 27 h5 v5 h-5Z M29 27 h5 v5 h-5Z" fill="#5fc0f5" stroke="#1c1320" stroke-width="1.8"/>',
  cultura: ICONES_D.mun,
};
const svgHab = (h, t) => `<svg class="icH" viewBox="0 0 48 48" width="${t || 30}" height="${t || 30}" aria-hidden="true">${ICONES_H[h]}</svg>`;
const fichaHab = (h, n) => `<p class="fichaH" style="--c:${HAB[h].cor}">${svgHab(h, 26)}<b>${HAB[h].nome}</b><span>nível ${n}</span></p>`;
const nivelDesafio = t => ({ palavras: grauH('ingles') + 1, mundo: grauH('cultura') + 1, onda: Math.max(1, M.i + 1), corrida: Math.max(1, M.i + 1) }[t] || grauConta());
const textoAbre = p => { const q = ONDE_ABRE[p]; return q ? `Ganha-se no nível ${q[1]} de ${HAB[q[0]].nome}. Estás no nível ${nivelH(q[0])}.` : 'Ganha-o a vencer brechas e enigmas!'; };

/* ---------- A placa do canto: nível e barra ---------- */
function painelNivel() {
  poeTxt('hNivel', 1 + Math.floor(vistoX / PONTOS)); const p = Math.floor(((vistoX % PONTOS) + PONTOS) % PONTOS); muda('bn', p, v => { $('hBarraN').style.setProperty('--v', v + '%'); }); poeTxt('hFalta', `faltam ${PONTOS - p}`);
  if (ganhoT > 0) { ganhoT -= 1 / 60; if (ganhoT <= 0) $('ganho').classList.remove('ve'); }
}
/* Os pontos que se acabaram de ganhar aparecem por baixo da placa, com a barra dessa habilidade a encher */
let ganhoT = 0, ganhoH = '', ganhoN = 0;
function mostraGanho(h, n, txt) {
  const c = $('ganho'); if (ganhoT > 0.3 && ganhoH === h) ganhoN += n; else ganhoN = n; const novo = ganhoH !== h || ganhoT <= 0; ganhoH = h; ganhoT = txt ? 3.4 : 2.4;
  c.style.setProperty('--c', HAB[h].cor); if (novo) c.innerHTML = `${svgHab(h, 28)}<div><b></b><i class="barraD"><i style="width:${Math.max(0, restoH(h) - n)}%"></i></i></div>`; c.querySelector('b').textContent = txt || `${HAB[h].nome} ${ganhoN > 0 ? '+' : ''}${ganhoN}`; const b = c.querySelector('.barraD i'); requestAnimationFrame(() => { b.style.width = restoH(h) + '%'; }); c.classList.add('ve'); c.classList.toggle('sobe', !!txt);
}
const REACOES_N = {
  pontos({ h, n, x, y }) { if (x !== undefined && M) letreiro(`+${n}`, x, y - 78, HAB[h].luz, 23, 1.2); if (h === 'forca' && x === undefined) return; if (n > 0) mostraGanho(h, n); },
  subiuH({ h, n }) { mostraGanho(h, 0, `${HAB[h].nome}: nível ${n}!`); Som.toca('chave'); },
  nivel({ n }) {
    if (!M || estado !== 'jogo') return; const L = M.luis; setTimeout(() => { if (!M || estado !== 'jogo') return; anel(L.x, L.y - 20, 120, '#ffd84a', 0.8, 11); faiscas(L.x, L.y - 24, 28, ['#ffd84a', '#ffffff', '#8fe05a'], 220); letreiro(`Nível ${n}!`, L.x, L.y - 124, '#ffd84a', 33, 1.8); Som.toca('evolui'); }, 520);
    const t = { 7: 'Ganhaste ombreiras de ferro!', 15: 'Ganhaste uma armadura completa!', 30: 'Ganhaste uma armadura dourada!' }[n]; if (t) { medidas.clear(); quandoDer(() => dica(t, 4)); } guarda();
  },
};

/* ---------- Prémios: esperam por um momento calmo e aparecem num cartão ---------- */
let calmaT = 0;
function vigiaNovos(dt) {
  if (!J.novos.length) return; if (conversa || !$('fundo').hidden || estado !== 'jogo' || M.chefe || M.desafio || M.raide || M.anel || M.pista || fecho || M.luis.vida <= 0 || inimigos().some(m => m.alerta && dist(m, M.luis) < 300)) { calmaT = 0; return; }
  calmaT += dt; if (calmaT < 1.3) return; calmaT = 0; const q = J.novos.shift(); guarda(); cartaNovo(q);
}
function cartaNovo({ h, n, p }) {
  M.parado = 'carta'; const poder = !!PODERES[p], q = PODERES[p] || ARMAS[p], k = J.equip.indexOf(p); Som.toca('grande'); if (!q) { segue(); return; }
  const fim2 = () => { segue(); if (poder && k < 0 && J.equip.filter(Boolean).length > 2) cartaMochila(null, `${q.nome} está na mochila. Só podes levar três: escolhe quais!`); };
  abre({ titulo: poder ? 'Poder novo!' : 'Arma nova à venda!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p><b>${q.nome}</b></p>${fichaHab(h, n)}<p>${poder ? q.dica : `${q.texto} Compra na Casa das Armas${J.obras.armaria < (ARMAS_LOJA[p] || { nivel: 1 }).nivel ? `, no nível ${ARMAS_LOJA[p].nivel}` : ''}.`}</p>`, botoes: [['Boa!', fim2]] });
  pintaEm($('cRetrato'), () => (poder ? iconePoderE(p) : iconeArmaE(p)), poder ? 5 : 4.6, 220, 172);
}

/* ---------- Os meus níveis: as seis barras, o que a próxima fenda pede e o botão para treinar ---------- */
const barraH = (h, alvo) => { const n = nivelH(h), ok = !alvo || n >= alvo; return ok ? restoH(h) : Math.max(3, (xpDe(h) / ((alvo - 1) * PONTOS)) * 100); };
function cartaNiveis(volta, aviso, fenda) {
  if (M) { M.parado = 'carta'; confereAldeia(); } const i = fenda === undefined ? proximaFenda() : fenda, P = pedeN(i), fal = i < 0 ? [] : faltaPara(i), sai = () => { if (volta) volta(); else segue(); }, eu = (av => cartaNiveis(volta, av, fenda)), tr = !!J.feitos.treino;
  abre({ titulo: `Nível ${meuNivel()}`, semFoco: true, fixo: true, corpo: `<div class="nivG"><canvas id="cEu" width="150" height="150"></canvas><div><b>{N}</b><small>${titulo()} · ${categoria()}</small><i class="barraD"><i style="width:${restoN()}%"></i></i><em>Faltam ${PONTOS - restoN()} pontos para o nível ${meuNivel() + 1}</em></div></div>${J.feitos.azrakh ? `<p class="azL"><canvas id="cAz" width="100" height="100"></canvas><span>O Azrakh já comeu <b>${J.comeu}</b> ${J.comeu === 1 ? 'resposta certa' : 'respostas certas'}. ${forcaAzrakh() ? `Ficas dragão mais <b>${forcaAzrakh()} s</b>.` : 'Quanto mais aprendes, mais tempo ficas dragão.'}</span></p>` : ''}${aviso ? `<p>${aviso}</p>` : ''}
    ${i > 0 ? `<p class="mTit2">${fal.length ? `${FENDAS[i].nome}: o que falta para abrir` : `${FENDAS[i].nome}: tudo pronto!`}</p>` : ''}<div class="nivL">${HABS.map(h => { const n = nivelH(h), a = P ? P[h] : 0, ok = n >= a, pr = proximoPremio(h); return `<div class="nivH ${ok ? 'ok' : ''}" style="--c:${HAB[h].cor}">${svgHab(h, 40)}<div><b>${HAB[h].nome}</b><em>nível ${n}${ok ? '' : ` de ${a}`}</em><i class="barraD"><i style="width:${barraH(h, a)}%"></i></i><small>${ok ? `Faltam ${PONTOS - restoH(h)} pontos` : `Faltam ${(a - 1) * PONTOS - xpDe(h)} pontos`}${pr ? `. Nível ${pr[0]}: ${nomePremio(pr[1])}` : ''}</small></div>${tr ? `<button data-h="${h}" class="${ok ? '' : 'pede'}">${h === 'aldeia' ? 'Ver' : h === 'forca' ? 'Lutar' : 'Treinar'}</button>` : ''}</div>`; }).join('')}</div>`, botoes: [['Fechar', sai, 'outro']] });
  pintaHeroi($('cEu'), null, 2.05, 66, 122, { patamar: patamar(), rei: J.rei, espada: LAMINAS[qualEspada()] }); if ($('cAz')) pintaEm($('cAz'), () => azrakh(1, { voa: 1, humor: 'calmo' }), 1.18, 50, 92);
  for (const b of $('cartao').querySelectorAll('.nivH button')) b.onclick = () => { Som.toca('toque'); treinar(b.dataset.h, eu); };
}
function treinar(h, volta) {
  if (h === 'aldeia') { if (M && M.i < 0) cartaForca(volta); else volta('A Aldeia cresce na vila: ajuda as pessoas, constrói prédios e recruta soldados.'); return; }
  if (h === 'forca') { if (M && M.i < 0 && J.feitos.arena) cartaArena(volta); else volta(M && M.i >= 0 ? 'Vence os inimigos desta fenda. Os mais fortes dão mais pontos!' : 'Entra na fenda e vence inimigos. Os mais fortes dão mais pontos!'); return; }
  const l = Object.keys(DISCIPLINAS).filter(k => DISCIPLINAS[k].h === h); let k = escolhe(l.length > 1 ? l.filter(q => q !== J.ultDisc) : l); J.ultDisc = k; jogaDisc(k, volta);
}
const abreNiveis = () => { if (estado !== 'jogo' || pausado || conversa || enigma || !M || M.parado || !$('fundo').hidden || M.chefe || M.desafio || M.raide || inimigos().some(m => m.alerta && dist(m, M.luis) < 260)) return; Som.toca('toque'); largaTudo(); cartaNiveis(); };
/* A porta de uma fenda que ainda pede mais níveis */
function portaFechada(i) { const ve2 = () => { afastaDoPortal(i); cartaNiveis(null, null, i); }; if (J.feitos['porta' + i]) { ve2(); return; } fala(GUIAO.portaFechada(i), () => { J.feitos['porta' + i] = 1; guarda(); ve2(); }); }
