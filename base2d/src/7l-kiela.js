/* =====================================================================
   7l. A KIELA NO ECRÃ: o jogo de tabuleiro do norte de Angola, contra o
   computador. As regras estão em 1l
   ===================================================================== */
/* As sementes de uma cova: até doze veem-se todas; daí para cima, um monte e o número */
const SITIOS_K = [[0, 0], [-9, -3], [9, 3], [0, 10], [0, -11], [-9, 8], [9, -8], [-17, 3], [17, -3], [-6, -19], [7, 18], [-16, -12]];
const sementesK = n => svg(n < 5 ? '-23 -23 46 46' : '-29 -30 58 58', Array.from({ length: Math.min(n, 12) }, (_, i) => { const [x, y] = SITIOS_K[n < 2 ? 0 : (i + (n < 4 ? 1 : 0)) % 12]; return `<ellipse cx="${x}" cy="${y}" rx="7" ry="5.4" transform="rotate(${i * 47 % 180} ${x} ${y})" fill="${['#d9b27a', '#c4965a', '#e6c896'][i % 3]}" stroke="#3a2115" stroke-width="2.2"/>`; }).join(''));
const quantasK = n => (n === 1 ? '1 semente' : `${n} sementes`);
Object.assign(ENIGMAS, {
  kiela: { nome: 'Kiela', texto: 'Escolhe uma cova tua com 2 ou mais sementes. Cai uma em cada cova seguinte.', rondas: 1, faz(mesa, gr, api, q) {
    const op = q.op, c = gr < 1 ? 4 : 6, K = novaKiela(c), V = K.l.map(x => x.slice()), quem = op.contra || 'O outro lado', jeito = [0, 0.45, 0.85][lim(gr, 0, 2)] * (q.erros ? 0.4 : 1), covas = [[], []], conta = [0, 1].map(j => elem('b', 'contaK k' + j)); let ocupado = false, dito = '';
    const qd = elem('div', 'kielaK'), corpo = elem('div', 'tabK'); corpo.style.setProperty('--c', c);
    const pinta = (j, p, efeito) => { const b = covas[j][p], n = V[j][p]; b.innerHTML = sementesK(n) + (n > 1 ? `<i>${n}</i>` : ''); b.classList.toggle('vazia', !n); b.setAttribute('aria-label', `${j ? 'Cova ' + (op.dela || 'do outro lado') : 'A tua cova'} com ${quantasK(n)}`); if (efeito) { b.classList.remove('cai', 'pega', 'foge'); void b.offsetWidth; b.classList.add(efeito); } };
    const somaV = () => [0, 1].forEach(j => { conta[j].innerHTML = `${j ? quem : 'Tu'}<em>${V[j].reduce((a, b) => a + b, 0)}</em>`; }), diz9 = t => { dito = t; api.aviso(t); };
    const poeVez = () => { const minha = !ocupado && K.vez === 0; covas[0].forEach((b, p) => { const ok = minha && K.l[0][p] > 1; b.classList.toggle('pode', ok); b.disabled = !ok; }); qd.classList.toggle('dela', K.vez === 1); };
    /* Mostra uma jogada, semente a semente. Quantas mais são, mais depressa caem */
    const anda = (passos, fim) => { let i = 0, caem = 0; const um = () => { if (!api.vale()) return; if (i >= passos.length) { fim(); return; } const [t, j, a, b, n] = passos[i++]; let espera = 260;
      if (t === 'pega') { V[j][a] = 0; pinta(j, a, 'pega'); Som.toca('encaixa'); espera = i < 2 ? 330 : 300; } else if (t === 'cai') { V[j][a]++; caem++; pinta(j, a, 'cai'); Som.toca('pilar', caem % 8); espera = caem > 24 ? 80 : caem > 12 ? 115 : 170; } else { V[j][a] = V[j][b] = 0; pinta(j, a, 'foge'); pinta(j, b, 'foge'); Som.toca('moeda'); diz9(j ? `Apanhaste ${quantasK(n)}!` : `${quem} apanhou ${quantasK(n)} ${n === 1 ? 'tua' : 'tuas'}.`); espera = 620; } somaV(); api.depois(espera, um); }; um(); };
    const joga = p => { const j = K.vez, passos = []; ocupado = true; if (!j) diz9(''); kJoga(K, j, p, passos); poeVez(); covas[j][p].classList.add('escolhida'); anda(passos, () => { covas[j].forEach(b => b.classList.remove('escolhida')); ocupado = false; for (const l of [0, 1]) K.l[l].forEach((n, k) => { V[l][k] = n; pinta(l, k); }); somaV(); segueK(); }); };
    const segueK = () => {
      const g9 = kFim(K); if (g9 >= 0) { ocupado = true; poeVez(); const sino = K.jogadas >= 28; if (g9 === 0) { acertou('logica'); acertou('matematica'); api.certo(sino ? `Tocou o sino! Tens ${quantasK(kSoma(K, 0))}. Ganhaste!` : 'Ganhaste! O outro lado já não pode jogar.'); } else { afina('logica', false); api.outra(sino ? `Tocou o sino! ${quem} tem mais sementes.` : 'Já não tens nenhuma cova com 2 sementes. Desta vez perdeste.'); } return; }
      poeVez(); if (K.vez === 0) { if (!/apanhou/.test(dito)) diz9('É a tua vez!'); return; } api.depois(520, () => { diz9(`${quem} está a pensar...`); api.depois(760, () => joga(kEscolhe(K, 1, jeito))); });
    };
    /* As quatro filas, de cima para baixo: a de trás e a da frente do outro, a da frente e a de trás do herói */
    for (const [j, frente, seta] of [[1, false, '‹'], [1, true, '›'], [0, true, '‹'], [0, false, '›']]) { const l = elem('div', 'filaK k' + j + (frente ? ' frente' : '')); l.dataset.s = seta; for (let x = 0; x < c; x++) { const p = kCova(K, j, x, frente), b = bot('covaK', '', () => { if (!api.vale() || ocupado || j || K.vez || K.l[0][p] < 2 || mesa.classList.contains('feito')) return; joga(p); }); b.dataset.p = p; if (j) b.disabled = true; covas[j][p] = b; l.append(b); } corpo.append(l); }
    qd.append(conta[1], corpo, conta[0]); mesa.append(qd); for (const j of [0, 1]) V[j].forEach((n, p) => pinta(j, p)); somaV(); segueK();
    return { ajuda: () => (ocupado || K.vez || kFim(K) >= 0 ? null : covas[0][kEscolhe(K, 0, 1)]) };
  } },
});
HAB_JOGO.kiela = 'logica';
/* ---------- Dividir pelos quatro portões ----------
   Cada portão tem um número que se sobe e desce. O que há para dividir é certo: quando acaba, carrega-se em Pronto */
const COISA_D = { escudo: ['escudo', 'escudos', () => { F('M-10 -12 C-4 -10 4 -10 10 -12 C11 0 6 9 0 13 C-6 9 -11 0 -10 -12Z', '#2f7fe0'); D('M0 -10.6 C4 -10.6 7 -11 10 -12 C11 0 6 9 0 13Z', '#1f57a4'); grupo(0, 0, 0, 0.3, 0.3, () => F(ESTRELA5, '#ffc22e')); }], soldado: ['soldado', 'soldados', () => grupo(0, 14, 0, 0.52, 0.52, () => gente(1, { quem: 'soldado', ox: 0.3, oy: 0, vira: 1, humor: 'calmo' }))], cantil: ['cantil', 'cantis', () => { F('M-4 -13 H4 V-8 H-4Z', '#7a4a35'); F('M-11 2 C-11 -7 -6 -9 0 -9 C6 -9 11 -7 11 2 C11 10 6 13 0 13 C-6 13 -11 10 -11 2Z', '#4fb0e8'); D('M3 -8.8 C8 -8 11 -6 11 2 C11 10 6 13 1 13 C7 8 8 -2 3 -8.8Z', '#2f86c0'); d('M-9 -6 C-16 -12 -12 -18 -2 -14', '#7a4a35', 2.2); }] };
const PORTAO_D = ['Norte', 'Leste', 'Sul', 'Oeste'];
ENIGMAS.divide = { nome: 'Os Quatro Portões', texto: '', rondas: (gr, op) => op.rondas || 3, faz(mesa, gr, api, q) {
  q.g = q.g === undefined ? gr : q.g; const P = geraDivide(lim(q.g, 0, 2), api.ronda), [um, muitos, desenho] = COISA_D[P.coisa], n = [0, 0, 0, 0], quadros = [], cx = elem('div', 'divideD'), falta9 = elem('p', 'sobraD'); $('eTexto').textContent = cola(P.diz); let pronto;
  const sobra = () => P.total - n.reduce((a, b) => a + b, 0), pinta = () => { const s = sobra(); falta9.innerHTML = s ? `Por dividir: <b>${s}</b> ${s === 1 ? um : muitos}` : 'Está tudo dividido!'; quadros.forEach((k, i) => { k.num.textContent = n[i]; k.menos.disabled = !n[i]; k.mais.disabled = !s; }); pronto.disabled = !!s; };
  const muda9 = (i, v) => { if (!api.vale() || mesa.classList.contains('feito') || q.feita || (v > 0 ? !sobra() : !n[i])) return; n[i] += v; Som.toca(v > 0 ? 'pilar' : 'toque', v > 0 ? n[i] % 8 : 0); quadros[i].q.classList.remove('mal'); pinta(); };
  /* Quem fica com o dedo em cima não precisa de carregar muitas vezes */
  const segura = (b, i, v) => { let t1 = null; const para2 = () => { clearInterval(t1); clearTimeout(t1); t1 = null; }; b.addEventListener('pointerdown', () => { para2(); t1 = setTimeout(() => { t1 = setInterval(() => { if (!api.vale() || b.disabled) para2(); else muda9(i, v); }, 105); }, 360); }); for (const e9 of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(e9, para2); };
  P.certa.forEach((c, i) => { const k = elem('div', 'portaD'), linha9 = elem('div', 'contaD'), num = elem('b', '', '0'), menos = bot('passoD', '−', () => muda9(i, -1), `Tirar um do portão ${PORTAO_D[i].toLowerCase()}`), mais = bot('passoD', '+', () => muda9(i, 1), `Pôr mais um no portão ${PORTAO_D[i].toLowerCase()}`); linha9.append(menos, num, mais); const topo9 = elem('span', 'topoD'); topo9.append(quadroE(desenho, 2.3, 42, 46, 84, 88), elem('em', '', PORTAO_D[i])); k.append(topo9, linha9, elem('small', '', P.nota[i] || '&nbsp;')); segura(menos, i, -1); segura(mais, i, 1); quadros.push({ q: k, num, menos, mais }); cx.append(k); });
  pronto = bot('bt prontoD', 'Pronto!', () => { if (!api.vale() || mesa.classList.contains('feito') || q.feita || sobra()) return; const mal = P.certa.map((c, i) => (n[i] === c ? -1 : i)).filter(i => i >= 0); if (!mal.length) { q.g = lim(q.g + 1, 0, 2); acertou('matematica'); api.certo(P.tipo === 'partes' ? P.porque(2) : 'Chega para todos, e não sobra nenhum!'); return; } for (const i of mal) quadros[i].q.classList.add('mal'); q.g = lim(q.g - 1, 0, 2); afina('matematica', false); api.outra(`Portão ${PORTAO_D[mal[0]].toLowerCase()}: ${P.porque(mal[0])}`); });
  mesa.append(falta9, cx, pronto); pinta(); return { ajuda: () => { const i = P.certa.findIndex((c, k) => n[k] > c); if (i >= 0) return quadros[i].menos; const j = P.certa.findIndex((c, k) => n[k] < c); return j >= 0 ? quadros[j].mais : pronto; } };
} };
HAB_JOGO.divide = 'matematica';
