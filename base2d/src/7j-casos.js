/* =====================================================================
   7j. ENIGMAS DOS CAPÍTULOS 9 A 12: mensagens em código, suspeitos e quem
   está a mentir. As regras que os inventam estão em 1j
   ===================================================================== */
const COR_FIG = { estrela: '#ffc022', circulo: '#ff8a3c', quadrado: '#3f9fe6', triangulo: '#5fc04c', coracao: '#ff5a8f', gota: '#5fc0f5', lua: '#8a5cd0', cruz: '#e2503a', coroa: '#e0a11c', losango: '#22a79c' };
const figC = f => svg('-2 -2 52 52', figura(f, COR_FIG[f], 1));
Object.assign(ENIGMAS, {
  /* Uma palavra em código por ronda. op.frase é o que se lê quando se juntam as três */
  cifra: { nome: 'Mensagem em Código', texto: '', rondas: 3, faz(mesa, gr, api, q) {
    q.g = q.g === undefined ? gr : q.g; if (!q.msg) { const l = MENSAGENS.filter(m => m[0] === lim(gr, 0, 2)); q.msg = q.op.msg || escolhe(l); } const palavra = q.msg[1][api.ronda % 3], C9 = geraCifra(palavra, lim(gr, 0, 2)), n = C9.letras.length; let k = 0, maus = 0;
    $('eTexto').textContent = ['Cada desenho é uma letra. Que palavra é?', 'Cada número é o lugar da letra no alfabeto. Que palavra é?', 'Cada letra andou uma casa para a frente. Volta uma casa para trás!'][C9.tipo];
    const cx = elem('div', 'cifraC'), chave = elem('div', 'chaveC' + (C9.tipo ? ' abcC' : '')); if (C9.tipo < 1) for (const [c, f] of C9.chave) chave.append(elem('span', '', `${figC(f)}${c}`)); else [...ABC].forEach((c, i) => chave.append(elem('span', '', C9.tipo < 2 ? `${c}<i>${i + 1}</i>` : c)));
    const linhaC = elem('div', 'palavraC'), casas = C9.codigo.map((c, i) => elem('span', i ? '' : 'aqui', `<em>${C9.tipo < 1 ? figC(c) : c}</em><b></b>`)); linhaC.style.setProperty('--n', Math.max(5, n)); casas.forEach(c => linhaC.append(c));
    const tec = elem('div', 'teclasX'), bs = {}; for (const c of C9.teclas) { bs[c] = bot('teclaC', c, () => { if (!api.vale() || mesa.classList.contains('feito')) return; if (c !== C9.letras[k]) { maus++; q.erros = (q.erros || 0) + 1; Som.toca('nao'); bs[c].classList.remove('treme'); void bs[c].offsetWidth; bs[c].classList.add('treme'); afina('logica', false); api.aviso(maus > 1 ? [`Procura o mesmo desenho na chave, lá em cima.`, `O ${C9.codigo[k]} é a letra ${C9.letras[k]}.`, `Antes do ${C9.codigo[k]} vem o ${C9.letras[k]}.`][C9.tipo] : 'Essa não é. Olha para a chave!'); if (maus > 1) { bs[C9.letras[k]].classList.add('brilha'); setTimeout(() => bs[C9.letras[k]] && bs[C9.letras[k]].classList.remove('brilha'), 2200); } return; }
      maus = 0; casas[k].querySelector('b').textContent = c; casas[k].classList.remove('aqui'); k++; Som.toca('pilar', k); api.aviso(''); if (k < n) casas[k].classList.add('aqui'); else { acertou('logica'); api.certo(api.ronda >= 2 ? `«${q.msg[2]}»` : `A palavra é ${palavra}!`); } }, 'Letra ' + c); tec.append(bs[c]); }
    cx.append(chave, linhaC, tec); mesa.append(cx); return { ajuda: () => bs[C9.letras[k]] };
  } },
  /* Os suspeitos: três pistas, e uma delas em inglês. Só um serve às três */
  suspeitos: { nome: 'Os Suspeitos', texto: 'Lê as três pistas. Quem é?', rondas: (gr, op) => op.rondas || 3, faz(mesa, gr, api, q) {
    q.g = q.g === undefined ? gr : q.g; const S9 = geraSuspeitos(lim(q.g, 0, 2)), ps = elem('div', 'pistasS'), qd = elem('div', 'suspS'); qd.style.setProperty('--c', S9.l.length > 4 ? 3 : 2);
    for (const p of S9.pistas) { const c = elem('p', '', `<span>${p.txt}</span>`); if (p.en && temVoz()) c.append(botaoOuvir(p.txt)); ps.append(c); }
    const bs = S9.l.map((p, i) => { const [nome, , cor, cor2] = CAPAS_S[p.c], b = bot('', '', () => { if (!api.vale() || mesa.classList.contains('feito') || bs.some(x => x.classList.contains('nao'))) return; bs[S9.certa].classList.add('sim'); if (i === S9.certa) { q.g = lim(q.g + 1, 0, 2); acertou('logica'); acertou('ingles'); api.certo('Bate tudo certo!'); } else { b.classList.add('nao'); q.g = lim(q.g - 1, 0, 2); afina('logica', false); const f = S9.falha(i); api.outra(`Esse não pode ser. A pista diz: «${f.pt || f.txt}»`); } }, `Capa ${nome}, com ${LEVA_S[p.l][0]}, ${SITIO_S[p.s][0]}`);
      b.append(quadroE(() => { grupo(37, 18, 0, 1.12, 1.12, SITIO_D[p.s]); grupo(-22, 33, 0, 1.28, 1.28, () => espiao(1, { cor, cor2, leva: p.l, ox: 0.3, vira: 1 })); }, 2.2, 110, 100, 230, 186)); qd.append(b); return b; });
    mesa.append(ps, qd); return { ajuda: () => bs[S9.certa], dica() { const l = baralha(bs.filter((b, i) => i !== S9.certa && !b.disabled)); for (const b of l.slice(0, Math.max(1, S9.l.length >> 1) - 1)) { b.disabled = true; b.style.opacity = 0.35; } } };
  } },
  /* Só uma pessoa mente */
  mentira: { nome: 'Verdade ou Mentira', texto: '', rondas: (gr, op) => op.rondas || 3, faz(mesa, gr, api, q) {
    q.g = q.g === undefined ? gr : q.g; const T9 = geraMentira(lim(q.g, 0, 2)), n = T9.l.length, qd = elem('div', 'genteM'); qd.style.setProperty('--c', n > 3 ? 2 : 3); qd.style.setProperty('--n', n); $('eTexto').textContent = T9.pede;
    const bs = T9.l.map((p, i) => { const b = bot('', '', () => { if (!api.vale() || mesa.classList.contains('feito') || bs.some(x => x.classList.contains('nao'))) return; bs[T9.certa].classList.add('sim'); if (i === T9.certa) { q.g = lim(q.g + 1, 0, 2); acertou('logica'); api.certo(T9.porque()); } else { b.classList.add('nao'); q.g = lim(q.g - 1, 0, 2); afina('logica', false); api.outra(T9.porque()); } }, nomeColega(p.q));
      b.append(elem('p', '', cola(T9.ditos[i])), quadroE(() => { if (T9.olha) { const [, , cor, cor2] = CAPAS_S[p.c]; grupo(0, 0, 0, 1, 1, () => { F('M-13 -24 C-20 -14 -20 -6 -18 -2 H18 C20 -6 20 -14 13 -24Z', cor); D('M6 -24 H13 C20 -14 20 -6 18 -2 H9 C12 -10 11 -18 6 -24Z', cor2); }); quemC(1, { quem: p.q, ox: 0.3, vira: 1, humor: 'calmo' }); F('M-11 -25 C-6 -20 6 -20 11 -25 L9 -20 C4 -17 -4 -17 -9 -20Z', cor); grupo(19, -11, 0, 0.95, 0.95, LEVA_D[p.l]); } else quemC(1, { quem: p.q, ox: 0.3, vira: 1, humor: 'calmo' }); }, 2.7, 92, 186, 190, 196), elem('b', '', nomeColega(p.q))); qd.append(b); return b; });
    mesa.append(qd); return { ajuda: () => bs[T9.certa], dica() { const l = bs.filter((b, i) => i !== T9.certa && !b.disabled); if (l.length > 1) { const b = escolhe(l); b.disabled = true; b.style.opacity = 0.35; } else bs[T9.certa].classList.add('brilha'); } };
  } },
});
