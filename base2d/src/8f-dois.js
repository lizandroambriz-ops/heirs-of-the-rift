/* =====================================================================
   8f. A DOIS NO ECRÃ: escolher, comandos de cada um, desenho e cartões
   ===================================================================== */
const CHAVE_2 = 'luis-e-as-fendas-dois', CORES_2 = ['#ff7a6a', '#5cb8ff'];
const MODOS_2 = {
  juntos: { nome: 'Juntos', txt: 'Os dois contra os monstros. Se um bater pela frente e o outro por trás, o golpe quase dobra!' },
  contra: { nome: 'Um contra o outro', txt: 'Ganha quem vencer três lutas. Quem souber a resposta dos cristais ganha um prémio.' },
  corrida: { nome: 'Corrida de cabeças', txt: 'Contas, inglês e cultura geral. Cada resposta certa é um passo: quem chega primeiro ao castelo?' },
};
const ICONES_2 = {
  aqui: '<rect x="13" y="4" width="22" height="40" rx="5" fill="#8fd0ff" stroke="#1c1320" stroke-width="3"/><circle cx="24" cy="15" r="4.4" fill="#ff7a6a" stroke="#1c1320" stroke-width="2"/><path d="M16.5 24 h15" stroke="#1c1320" stroke-width="2" stroke-dasharray="3 2.4"/><circle cx="24" cy="33" r="4.4" fill="#ffd23c" stroke="#1c1320" stroke-width="2"/>',
  longe: '<rect x="3" y="9" width="17" height="31" rx="4" fill="#8fd0ff" stroke="#1c1320" stroke-width="3"/><rect x="28" y="9" width="17" height="31" rx="4" fill="#ffd9a8" stroke="#1c1320" stroke-width="3"/><circle cx="11.5" cy="23" r="4" fill="#ff7a6a" stroke="#1c1320" stroke-width="2"/><circle cx="36.5" cy="23" r="4" fill="#ffd23c" stroke="#1c1320" stroke-width="2"/><path d="M20.5 18 l3.5 -3 l3.5 3 M20.5 28 l3.5 3 l3.5 -3" stroke="#1c1320" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  juntos: '<path d="M12 36 L31 12 M31 12 l5 -1 l-1 5 L16 39" fill="#e9eef6" stroke="#1c1320" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M36 36 L17 12 M17 12 l-5 -1 l1 5 L32 39" fill="#e9eef6" stroke="#1c1320" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 33 l8 8 M40 33 l-8 8" stroke="#ffc022" stroke-width="5" stroke-linecap="round"/>',
  contra: '<path d="M6 12 L20 24 L6 36Z" fill="#ff7a6a" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M42 12 L28 24 L42 36Z" fill="#5cb8ff" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M24 8 v32" stroke="#ffd84a" stroke-width="3" stroke-dasharray="4 4"/>',
  corrida: '<path d="M10 43 V7" stroke="#1c1320" stroke-width="5" stroke-linecap="round"/><path d="M11 8 H40 L34 17 L40 26 H11Z" fill="#fff" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path d="M11 8 h7 v6 h-7Z M25 8 h7 v6 h-7Z M18 14 h7 v6 h-7Z M32 14 h3 v6 h-3Z M11 20 h7 v6 h-7Z M25 20 h7 v6 h-7Z" fill="#1c1320"/>',
};
const svg2 = (k, t) => `<svg viewBox="0 0 48 48" width="${t || 44}" height="${t || 44}" aria-hidden="true">${ICONES_2[k]}</svg>`;

/* ---------- Quem joga: fica guardado para a próxima vez ---------- */
let CONF2 = null, temAventura = false;
const armasLivres = () => Object.keys(ARMAS).filter(a => LIVRES_2.armas.includes(a) || J.armas.includes(a)), poderesLivres = () => PODERES_2.filter(p => LIVRES_2.poderes.includes(p) || J.poderes.includes(p));
function limpaFicha(q, k) {
  q = q && typeof q === 'object' ? q : {}; const n = (v, max, d2) => (Number.isInteger(v) && v >= 0 && v <= max ? v : d2), p = n(q.p, HEROIS.length - 1, k ? 1 : 0), po = Array.isArray(q.poderes) ? [...new Set(q.poderes)].filter(x => PODERES_2.includes(x)).slice(0, 2) : []; while (po.length < 2) po.push(['terra', 'sol', 'escudo'].find(x => !po.includes(x)));
  return { nome: limpaNome(q.nome) || HEROIS[p].nome, p, c: n(q.c, ROUPAS.length - 1, k ? 1 : 0), arma: ARMAS[q.arma] ? q.arma : k ? 'machado' : 'espada', poderes: po, grau: n(q.grau, 3, k ? 1 : 0), vida: n(q.vida, 2, 0) };
}
function conf2() {
  if (CONF2) return CONF2; const s = leCaixa(CHAVE_2) || {}, eu = temAventura && J.heroi ? { nome: J.nome, p: J.heroi.p, c: J.heroi.c } : {}, l = Array.isArray(s.ps) ? s.ps : [Object.assign({ grau: 0 }, eu), { p: eu.p === 1 ? 2 : 1, c: eu.c === 1 ? 0 : 1 }];
  CONF2 = { modo: MODOS_2[s.modo] ? s.modo : 'juntos', onde: 'aqui', ps: [0, 1].map(k => limpaFicha(l[k], k)), nivel: 1, max: lim(Number.isInteger(s.max) ? s.max : 1, 1, 99) }; CONF2.nivel = lim(Number.isInteger(s.nivel) ? s.nivel : 1, 1, CONF2.max); return CONF2;
}
const guardaConf2 = () => { const c = CONF2; poeCaixa(CHAVE_2, { modo: c.modo, ps: c.ps.map(q => ({ nome: q.nome, p: q.p, c: q.c, arma: q.arma, poderes: q.poderes, grau: q.grau, vida: q.vida })), nivel: c.nivel, max: c.max }); };
/* Antes de jogar a dois, abre o jogo guardado: é lá que estão as armas ganhas, e é para lá que vão os pontos */
function abreDois() { const s = leCaixa(CHAVE); temAventura = !!(valido(s) && s.v > 4 && s.heroi); if (temAventura) abreJogo(s); CONF2 = null; conf2(); cartaDois(); }
function cartaDois(aviso) {
  const c = conf2(), longe = c.onde === 'longe', faz = () => cartaDois();
  abre({ titulo: 'Jogar a dois', semFoco: true, fixo: true, corpo: `<div class="d2o"><button data-o="aqui" class="${longe ? '' : 'on'}">${svg2('aqui', 40)}<b>Neste aparelho</b></button><button data-o="longe" class="${longe ? 'on' : ''}">${svg2('longe', 40)}<b>Cada um no seu</b></button></div>
    <div class="d2m">${Object.keys(MODOS_2).map(m => `<button data-m="${m}" class="${c.modo === m ? 'on' : ''}">${svg2(m, 46)}<b>${MODOS_2[m].nome}</b></button>`).join('')}</div><p class="d2t">${MODOS_2[c.modo].txt}</p>
    <div class="d2q">${c.ps.slice(0, longe ? 1 : 2).map((q, k) => `<button data-q="${k}" style="--c:${CORES_2[k]}"><canvas width="132" height="132"></canvas><span><b>${q.nome}</b><small>Mudar</small></span></button>`).join('')}</div>
    ${c.modo === 'juntos' && c.max > 1 ? `<div class="d2n"><button data-n="-1" aria-label="Nível anterior">‹</button><b>Nível ${c.nivel}</b><button data-n="1" aria-label="Nível seguinte">›</button></div>` : ''}${aviso ? `<p>${aviso}</p>` : ''}`, botoes: [[longe ? 'Procurar jogador' : 'Começar!', () => { guardaConf2(); fecha(); longe ? vaiOnline() : comecaDois(); }], ['Voltar', () => { guardaConf2(); fecha(); vaiCapa(); }, 'outro']] });
  const C = $('cartao'); for (const b of C.querySelectorAll('[data-o]')) b.onclick = () => { Som.toca('toque'); c.onde = b.dataset.o; faz(); }; for (const b of C.querySelectorAll('[data-m]')) b.onclick = () => { Som.toca('toque'); c.modo = b.dataset.m; faz(); };
  for (const b of C.querySelectorAll('[data-q]')) { const q = c.ps[+b.dataset.q]; pintaHeroi(b.querySelector('canvas'), { p: q.p, c: q.c }, 2.2, 62, 140); b.onclick = () => { Som.toca('toque'); cartaFicha2(+b.dataset.q, faz); }; }
  for (const b of C.querySelectorAll('[data-n]')) b.onclick = () => { Som.toca('toque'); c.nivel = lim(c.nivel + +b.dataset.n, 1, c.max); faz(); };
}
/* A ficha de cada jogador: nome, aspeto, arma, dois poderes e perguntas à medida */
function cartaFicha2(k, volta) {
  const q = conf2().ps[k], al = armasLivres(), pl = poderesLivres(); let txt = 'Escolhe uma arma e dois poderes.', mau = false; const guardaN = () => { const n = $('f2Nome'); if (n) q.nome = limpaNome(n.value) || HEROIS[q.p].nome; };
  abre({ titulo: `Jogador ${k + 1}`, semFoco: true, fixo: true, corpo: '<div id="f2"></div>', botoes: [['Pronto', () => { guardaN(); if (q.poderes.length < 2) { mau = true; txt = 'Faltam poderes: escolhe dois.'; Som.toca('nao'); faz(); return; } guardaConf2(); volta(); }]] });
  const faz = () => {
    const c = $('f2'); c.innerHTML = `<input id="f2Nome" type="text" maxlength="12" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="Nome"><div class="f2p">${HEROIS.map((h, i) => `<button data-p="${i}" class="${q.p === i ? 'on' : ''}" aria-label="${h.nome}"><canvas width="110" height="110"></canvas></button>`).join('')}</div><div class="f2c">${ROUPAS.map((r, i) => `<button data-c="${i}" class="${q.c === i ? 'on' : ''}" aria-label="Roupa: ${r.nome}" style="background:linear-gradient(135deg,${r.roupa} 0 56%,${r.capa} 57%)"></button>`).join('')}</div>
      <p class="mTit">Uma arma</p><div class="f2a">${Object.keys(ARMAS).map(a => `<button data-a="${a}" class="${al.includes(a) ? '' : 'falta'} ${q.arma === a ? 'on' : ''}" aria-label="${al.includes(a) ? ARMAS[a].nome : 'Arma por ganhar'}"><canvas width="120" height="120"></canvas></button>`).join('')}</div>
      <p class="mTit">Dois poderes</p><div class="f2a">${PODERES_2.map(p => `<button data-w="${p}" class="${pl.includes(p) ? '' : 'falta'} ${q.poderes.includes(p) ? 'on' : ''}" aria-label="${pl.includes(p) ? PODERES[p].nome : 'Poder por ganhar'}"><canvas width="120" height="120"></canvas></button>`).join('')}</div><p class="mTxt ${mau ? 'mau' : ''}" role="status">${txt}</p>
      <p class="mTit">Perguntas</p><div class="f2g">${GRAUS_2.map((g2, i) => `<button data-g="${i}" class="${q.grau === i ? 'on' : ''}">${g2}</button>`).join('')}</div><p class="mTit">Vida</p><div class="f2g">${['Normal', 'Mais', 'Muita'].map((g2, i) => `<button data-v="${i}" class="${q.vida === i ? 'on' : ''}">${g2}</button>`).join('')}</div>`; colaEm(c);
    const n = $('f2Nome'); n.value = q.nome; n.placeholder = HEROIS[q.p].nome; n.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') ev.target.blur(); }); const eNome = () => HEROIS.some(h => h.nome === q.nome);
    const liga = (at, fn) => { for (const b of c.querySelectorAll(`[data-${at}]`)) b.onclick = () => { guardaN(); mau = false; const s = $('cartao').scrollTop; fn(b.dataset[at], b); faz(); $('cartao').scrollTop = s; }; };
    for (const b of c.querySelectorAll('[data-p]')) pintaHeroi(b.querySelector('canvas'), { p: +b.dataset.p, c: q.c }, 1.95, 52, 122); for (const b of c.querySelectorAll('[data-a]')) pintaIcone(b.querySelector('canvas'), () => iconeArmaE(b.dataset.a, LAMINAS[0])); for (const b of c.querySelectorAll('[data-w]')) pintaIcone(b.querySelector('canvas'), () => iconePoderE(b.dataset.w));
    liga('p', v => { if (eNome()) q.nome = HEROIS[+v].nome; q.p = +v; Som.toca('toque'); }); liga('c', v => { q.c = +v; Som.toca('toque'); }); liga('g', v => { q.grau = +v; Som.toca('toque'); txt = `Exemplo de conta: ${conta(GRAU_CONTA_2[+v]).txt}`; }); liga('v', v => { q.vida = +v; Som.toca('toque'); });
    liga('a', a => { if (al.includes(a)) { q.arma = a; Som.toca('encaixa'); txt = `<b>${ARMAS[a].nome}.</b> ${ARMAS[a].texto}`; } else { mau = true; Som.toca('nao'); txt = `<b>${ARMAS[a].nome}.</b> Ganha-a primeiro na aventura!`; } });
    liga('w', p => { if (!pl.includes(p)) { mau = true; Som.toca('nao'); txt = `<b>${PODERES[p].nome}.</b> Ganha-o primeiro na aventura!`; return; } const i = q.poderes.indexOf(p); if (i >= 0) { q.poderes.splice(i, 1); txt = `Tiraste ${PODERES[p].nome}.`; Som.toca('toque'); } else { if (q.poderes.length > 1) q.poderes.shift(); q.poderes.push(p); txt = `<b>${PODERES[p].nome}.</b> ${PODERES[p].dica}`; Som.toca('evolui'); } });
  }; faz();
}

/* ---------- O ecrã dividido ---------- */
const V2 = { cx: 0, cy: 0, lado: 390, z: 200, deitado: false }, man2 = [0, 1].map(() => ({ id: null, x: 0, y: 0, dx: 0, dy: 0 })), seg2 = [false, false], TECLAS_2 = [{ e: 'a', d: 'd', c: 'w', b: 's', at: 'f', es: 'g', p0: 'r', p1: 't' }, { e: 'ArrowLeft', d: 'ArrowRight', c: 'ArrowUp', b: 'ArrowDown', at: 'l', es: 'k', p0: 'o', p1: 'p' }];
let anun2 = null, sobra2 = 0, prontos2 = false;
const soEu = () => !!((DOIS && DOIS.online) || (CORR && CORR.online)), lados2 = () => (soEu() ? [DOIS.eu] : [0, 1]);
function medir2() {
  const so = soEu(), d2 = W > H * 1.02; V2.deitado = d2; let z, l;
  if (so && !d2) { l = Math.min(W, H - 58 - 190); z = H - 58 - l; V2.cx = W / 2; V2.cy = 58 + l / 2; } else if (so) { z = Math.max(150, (W - H) / 2); l = Math.min(H, W - 2 * z); V2.cx = W / 2; V2.cy = H / 2; } else { z = d2 ? Math.max(172, (W - H) / 2) : Math.max(138, (H - W) / 2); l = d2 ? Math.min(H, W - 2 * z) : Math.min(W, H - 2 * z); V2.cx = W / 2; V2.cy = H / 2; }
  V2.z = z; V2.lado = l; ESC = l / (2 * MEIO_2); const c = $('dois'); c.style.setProperty('--z', z + 'px'); c.style.setProperty('--u', String(lim(z / (d2 ? 200 : 180), 0.74, d2 ? 1.25 : 1.12))); c.classList.toggle('deitado', d2); c.classList.toggle('so', so);
}
function montaLados() {
  if (prontos2) return; prontos2 = true;
  for (const k of [0, 1]) {
    const c = $('lado' + k), T9 = TECLAS_2[k], tec = q => ({ ArrowLeft: '←' }[q] || q.toUpperCase()); c.innerHTML = `<div class="toca2"></div><div class="placa2"><canvas class="ros2" width="88" height="88"></canvas><div class="viz2"><b class="no2"></b><i class="vi2"></i></div><b class="pt2"></b></div><p class="per2" role="status" hidden></p>
      <div class="bot2"><button class="at2" data-t="${tec(T9.at)}" aria-label="Atacar"><canvas width="148" height="148"></canvas></button><button class="es2" data-t="${tec(T9.es)}" aria-label="Esquivar"><canvas width="128" height="128"></canvas></button><button class="po2 pa" data-t="${tec(T9.p0)}" aria-label="Poder 1"><canvas width="116" height="116"></canvas><span></span></button><button class="po2 pb" data-t="${tec(T9.p1)}" aria-label="Poder 2"><canvas width="116" height="116"></canvas><span></span></button></div><div class="quiz2" hidden></div>`;
    const z = c.querySelector('.toca2'), m = man2[k]; z.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); if (m.id !== null) return; m.id = ev.pointerId; m.x = ev.clientX; m.y = ev.clientY; m.dx = m.dy = 0; try { z.setPointerCapture(ev.pointerId); } catch (x) { /* nem todos deixam */ } });
    z.addEventListener('pointermove', ev => { if (ev.pointerId !== m.id) return; const R = 40; let dx = ev.clientX - m.x, dy = ev.clientY - m.y; const n = Math.hypot(dx, dy); if (n > R) { m.x += dx * (1 - R / n) * 0.6; m.y += dy * (1 - R / n) * 0.6; dx *= R / n; dy *= R / n; } m.dx = dx / R; m.dy = dy / R; }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) z.addEventListener(n, ev => { if (ev.pointerId === m.id) { m.id = null; m.dx = m.dy = 0; } });
    const bt = (q, fn, solta2) => { const b = c.querySelector(q); b.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); fn(); }); if (solta2) for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, solta2); }; bt('.at2', () => ataca2(k), () => { seg2[k] = false; }); bt('.es2', () => faz2(k, 'es')); bt('.pa', () => faz2(k, 'p0')); bt('.pb', () => faz2(k, 'p1'));
  }
  $('d2Pausa').onclick = () => pausa2();
}
/* Os lados do ecrã são sempre dois; quando cada um joga no seu, só se usa o de baixo */
const ladoDe = k => $('lado' + (soEu() ? 0 : k)), comandoDe = k => (soEu() ? 0 : k);
function largaDois() { for (const m of man2) { m.id = null; m.dx = m.dy = 0; } seg2[0] = seg2[1] = false; }
function cmd2(k) {
  const q = comandoDe(k); let x = 0, y = 0, at = seg2[q]; for (const T9 of soEu() ? TECLAS_2 : [TECLAS_2[q]]) { if (teclas[T9.e]) x--; if (teclas[T9.d]) x++; if (teclas[T9.c]) y--; if (teclas[T9.b]) y++; if (teclas[T9.at]) at = true; } if (soEu() && teclas[' ']) at = true; if (x || y) return { x: lim(x, -1, 1), y: lim(y, -1, 1), ataca: at }; const m = man2[q], n = Math.hypot(m.dx, m.dy); if (n < 0.16) return { x: 0, y: 0, ataca: at }; const f = Math.min(1, n * 1.35) / n; return { x: m.dx * f, y: m.dy * f, ataca: at };
}
const podeDois = k => estado === 'dois' && DOIS && M && !pausado && $('fundo').hidden && !DOIS.ps[k].caido && (DOIS.fase === 'luta' || DOIS.fase === 'cristais' || DOIS.fase === 'pausa' || DOIS.fase === 'venceu');
function ataca2(q) { seg2[q] = true; faz2(q, 'at'); }
/* Uma ação do jogador que carregou no botão. q é o lado do ecrã */
function faz2(q, que) {
  const k = soEu() ? DOIS.eu : q; if (!podeDois(k)) return; if (DOIS.online && DOIS.eu === 1) { acaoConvidado(que); return; }
  aplica2(k, que, cmd2(k));
}
function aplica2(k, que, cmd) { vez(k, P => { if (P.longe && que === 'at' && M.luis.golpe) { M.luis.fila = true; return; } comRival(P, () => { if (que === 'at') atacar(); else if (que === 'es') esquivar(cmd); else { const n = que === 'p1' ? (M.luis.dragao > 0 ? 2 : 1) : 0, p = J.equip[n]; if (!usaPoder(n) && p && M.luis.cds[p] > 0 && !P.longe) Som.toca('nao'); } }); trata2(); }); }
function tecla2(k9, ev) {
  if (k9 === 'Escape') { pausa2(); return; } if (ev.repeat) return; teclas[k9] = true; if (CORR) { teclaCorrida(k9); return; }
  for (const q of [0, 1]) { const T9 = TECLAS_2[q], l = soEu() ? 0 : q; if (k9 === T9.at) faz2(l, 'at'); if (k9 === T9.es) faz2(l, 'es'); if (k9 === T9.p0) faz2(l, 'p0'); if (k9 === T9.p1) faz2(l, 'p1'); } if (soEu() && k9 === ' ') faz2(0, 'at');
}

/* ---------- Começar e acabar ---------- */
function entraDois() { montaLados(); estado = 'dois'; mostra('dois'); pausado = false; largaTudo(); largaDois(); for (const k in ultimo) if (/^d2/.test(k)) delete ultimo[k]; for (const k of [0, 1]) $('lado' + k).classList.remove('dor'); anun2 = null; sobra2 = 0; tremor = clarao = dorT = 0; medir(); $('dois').classList.toggle('corre', !!CORR); }
function comecaDois(op) {
  const c = conf2(); DOIS = null; CORR = null; if (c.modo === 'corrida') { comecaCorrida(c.ps); return; }
  estado = 'dois'; V2.deitado = W > H * 1.02; criarDois(c.modo, c.ps, Object.assign({ nivel: c.modo === 'juntos' ? c.nivel : 1, deitado: V2.deitado }, op)); entraDois(); abreArena2();
}
/* Cada vez que a arena é nova: outra região, outra música e o nome do sítio */
function abreArena2() { enfeita(); for (const P of DOIS.ps) P.rasto = []; DOIS.mostrou = false; clareia(1, '#ffffff'); Som.toca('portal'); Som.musica(DOIS.modo === 'contra' ? 'luta' : FENDAS[M.i].id); if (DOIS.modo === 'juntos') anuncia2(`Nível ${DOIS.nivel}`, '#ffd84a', 1.6); }
const outraArena2 = () => { if (REDE) REDE.jogo++; arena2(); abreArena2(); };
function anuncia2(txt, cor, dura, sub) { anun2 = { txt, cor: cor || '#ffffff', t: 0, dura: dura || 1.5, sub: sub || '' }; }
/* Os pontos ganhos a dois vão para a aventura de quem tem o jogo guardado neste aparelho */
function paga2() {
  const D = DOIS || CORR; if (!D || !temAventura || !J.heroi) return ''; const g9 = D.ganhos, m = Math.round(D.moedas || 0), a = DOIS; D.ganhos = { forca: 0, matematica: 0, ingles: 0, cultura: 0 }; D.moedas = 0; DOIS = null; const l = [];
  for (const h of ['forca', 'matematica', 'ingles', 'cultura']) { const n = Math.min(60, Math.round(g9[h] || 0)), x = J.xp[h]; if (n > 0) { ganha(h, n); if (J.xp[h] > x) l.push(`+${J.xp[h] - x} ${HAB[h].nome}`); } } if (m) { J.moedas += m; l.push(`+${m} moedas`); } eventos.length = 0; guarda(); DOIS = a; return l.length ? `<p class="d2g">Para a aventura: ${l.join(', ')}.</p>` : '';
}
const placar2 = () => `<div class="conta">${DOIS.ps.map(P => `<div>${P.q.nome}<b style="color:${CORES_2[P.k]}">${DOIS.modo === 'contra' ? P.venceu : P.pts}</b></div>`).join('')}</div>`;
function cartaNivel2() {
  const D = DOIS, c = conf2(); D.moedas += 12 + 3 * D.nivel; D.ganhos.forca += 8; if (!D.online || D.eu === 0) { c.nivel = D.nivel + 1; c.max = Math.max(c.max, c.nivel); guardaConf2(); } const tx = paga2(); Som.toca('grande');
  abre({ titulo: `Nível ${D.nivel} vencido!`, corpo: `${placar2()}<p>${D.duplos ? `Fizeram ${D.duplos} ${D.duplos === 1 ? 'ataque duplo' : 'ataques duplos'}.` : 'Batam no mesmo inimigo, um à frente e outro atrás: é um ataque duplo!'}</p>${tx}`, botoes: D.online && D.eu === 1 ? [['Sair', saiDois, 'outro']] : [['Próximo nível', () => { fecha(); D.nivel++; D.perdas = 0; D.duplos = 0; for (const P of D.ps) P.pts = P.certas = 0; outraArena2(); }], ['Sair', saiDois, 'outro']] });
}
function cartaPerdeu2() { const D = DOIS, tx = paga2(); abre({ titulo: 'Caíram os dois!', corpo: `<p>O nível ${D.nivel} é difícil. Quando um cair, o outro pode ficar ao lado dele para o levantar.</p>${tx}`, botoes: D.online && D.eu === 1 ? [['Sair', saiDois, 'outro']] : [['Tentar outra vez', () => { fecha(); D.perdas++; for (const P of D.ps) P.pts = 0; outraArena2(); }], ['Sair', saiDois, 'outro']] }); }
function cartaContra2() {
  const D = DOIS, V = D.ps.find(P => P.venceu > 2) || D.ps[0], certas = D.ps[0].certas + D.ps[1].certas; D.moedas += 15; D.ganhos.forca += 12; const tx = paga2(); Som.toca('grande');
  abre({ titulo: `${V.q.nome} venceu!`, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas>${placar2()}<p>${certas ? `${certas} ${certas === 1 ? 'resposta certa' : 'respostas certas'} nos cristais.` : 'Os cristais dão prémios a quem acertar!'}</p>${tx}`, botoes: D.online && D.eu === 1 ? [['Sair', saiDois, 'outro']] : [['Desforra!', () => { fecha(); criarDois(D.modo, D.ps.map(P => P.q), D.online ? { online: true, eu: D.eu, grava: D.grava } : { deitado: V2.deitado }); if (REDE) REDE.jogo++; abreArena2(); }], ['Sair', saiDois, 'outro']] });
  pintaHeroi($('cRetrato'), { p: V.q.p, c: V.q.c }, 5.2, 210, 316, { patamar: 0, espada: LAMINAS[2] });
}
function pausa2() {
  if (pausado || !$('fundo').hidden || (!DOIS && !CORR)) return; const on = soEu() || (CORR && CORR.online); if (!on) pausado = true; Som.toca('toque'); largaDois(); const sai = fn => () => { fecha(); pausado = false; if (fn) fn(); };
  abre({ titulo: 'Pausa', corpo: on ? '<p>O outro jogador continua a jogar!</p>' : `<ul class="d2a"><li>Telemóvel em pé: um em cada ponta. Deitado: lado a lado.</li><li>Botão grande: atacar. Bota: esquivar. Redondos: os teus poderes.</li></ul>`, botoes: [['Continuar', sai()], [Som.ligado ? 'Desligar o som' : 'Ligar o som', () => { mudaSom(); fecha(); pausado = false; pausa2(); }, 'outro'], ['Sair', sai(saiDois), 'outro']] });
}
function saiDois() { paga2(); deixaSala(); DOIS = null; CORR = null; M = null; pausado = false; fecha(); eventos.length = 0; largaTudo(); largaDois(); estado = 'capa'; medir(); vaiCapa(); }

/* ---------- O que acontece quando... ---------- */
const pisca2 = k => { const c = soEu() && k !== DOIS.eu ? null : ladoDe(k); if (!c) return; c.classList.remove('dor'); void c.offsetWidth; c.classList.add('dor'); };
const REACOES_2 = {
  dor({ v }) { const L = M.luis; letreiro('−' + v, L.x + entre(-8, 8), L.y - 80, perdes, 23, 0.8); faiscas(L.x, L.y - 20, 8, ['#ff5a5f', '#ffffff'], 170, 4); treme(5); Som.toca('dor'); pisca2(DOIS.k); if (soEu() && DOIS.k === DOIS.eu) dorT = 0.4; },
  golpe(v) { if (v.m.rival) { faiscas(v.m.x, v.m.y - 16, v.forte ? 12 : 6, ['#ffffff', CORES_2[v.m.k]], 180, 4); Som.toca('bate', v.forte); if (v.forte) anel(v.m.x, v.m.y - 14, 44, '#ffffff', 0.25, 6); } else REACOES.golpe(v); },
  eficaz() {}, alerta() {}, tlim(v) { if (!v.m.rival) REACOES.tlim(v); }, enfurece({ m }) { anel(m.x, m.y - 20, 120, perdes, 0.5, 10); Som.toca('ruge'); },
  escudo({ m }) { anel(m.x, m.y - 40, 150, '#7fe0d8', 0.7, 12); Som.toca('gelo'); anuncia2('Escudo!', '#a8f5ea', 1.5, 'Batam na resposta certa'); },
  vence2({ m, n, k, chefe }) { const c = coresDe(m).concat('#ffffff'); faiscas(m.x, m.y - 14, chefe ? 60 : 16, c, chefe ? 330 : 190, chefe ? 8 : 5); anel(m.x, m.y - 8, m.r * 3, '#ffffff', 0.4); letreiro('+' + n, m.x, m.y - m.r * 2 - 10, CORES_2[k], chefe ? 34 : 22, 1.1); Som.toca(chefe ? 'grande' : 'come', 1); if (chefe) { treme(18); clareia(0.9); anuncia2('Venceram!', '#8fe05a', 2); Som.musica(null); } },
  foge({ m }) { faiscas(m.x, m.y - 12, 10, coresDe(m), 150); },
  duplo2({ m }) { letreiro('Ataque duplo!', m.x, m.y - ALTURA[m.esp] * escala(m) - 30, '#ffd84a', 29, 1.2); anel(m.x, m.y - 14, 90, '#ffd84a', 0.4, 12); faiscas(m.x, m.y - 14, 20, ['#ffd84a', '#ffffff', CORES_2[0], CORES_2[1]], 260, 6); treme(7); Som.toca('forte'); },
  caiu2({ k, x, y }) { faiscas(x, y - 20, 28, ['#ffffff', CORES_2[k]], 230, 5); anel(x, y - 10, 90, perdes, 0.5, 9); treme(12); Som.toca('perde'); if (DOIS.modo === 'juntos' && DOIS.fase !== 'perdeu') anuncia2(`Ajuda ${artigo2(k)}!`, CORES_2[k], 1.8); },
  levanta2({ k, x, y }) { anel(x, y - 10, 110, '#8fe05a', 0.6, 11); faiscas(x, y - 20, 24, ['#8fe05a', '#ffffff'], 200); Som.toca('evolui'); letreiro('De pé!', x, y - 90, '#8fe05a', 27, 1.2); void k; },
  chefe2({ m }) { anuncia2(m.nome, perdes, 2.2); Som.toca('ruge'); Som.musica('luta'); treme(10); }, vaga2({ n }) { anuncia2(n === 1 ? 'Lutem juntos!' : `Grupo ${n} de ${VAGAS_2}`, '#ffffff', 1.3); Som.toca('alerta'); },
  cristais2({ k }) { Som.toca('chave'); if (DOIS.modo === 'juntos') anuncia2(`Pergunta para ${artigo2(k)}`, CORES_2[k], 1.7, 'Batam no cristal certo'); },
  resposta2({ certo, x, y, k, premio, certa }) { if (certo) { faiscas(x, y - 20, 30, ['#7fe0d8', '#ffffff', '#ffd84a'], 260, 6); anel(x, y - 20, 90, '#8fe05a', 0.5, 10); letreiro(premio === 'todos' ? 'Certo!' : PREMIOS_2[premio], x, y - 70, '#8fe05a', 29, 1.6); if (premio === 'todos') anuncia2('Certo!', '#8fe05a', 1.6, 'Mais vida e poderes prontos'); Som.toca('certo'); } else { faiscas(x, y - 20, 16, ['#ff6b5e', '#5a4a5c'], 190); letreiro(`Era ${certa}`, x, y - 66, perdes, 25, 1.9); Som.toca('nao'); } void k; },
  conta2({ n }) { if (n > 0) { anuncia2(String(n), '#ffd84a', 0.75); Som.toca('toque'); } else { anuncia2('Luta!', '#ffffff', 0.9); Som.toca('sino'); } },
  ponto2({ k }) { anuncia2(`Ponto para ${artigo2(k)}!`, CORES_2[k], 2.4, DOIS.ps.map(P => P.venceu).join(' a ')); clareia(0.6); treme(12); Som.toca('grande'); }, ronda2() { abreArena2(); },
};
const artigo2 = k => { const P = DOIS.ps[k]; return `${HEROIS[P.q.p].f ? 'a' : 'o'} ${P.q.nome}`; };
function trata2() { while (eventos.length) { const v = eventos.shift(); if (DOIS && DOIS.grava) DOIS.grava(v); const f = REACOES_2[v.t] || REACOES[v.t] || REACOES_V[v.t]; if (f) f(v); if (!DOIS || !M) return; } }

/* ---------- Avançar e desenhar ---------- */
function avancaDois(dt) {
  if (CORR) { avancaCorrida(dt); return; } if (pausado || !DOIS || !M) return; const D = DOIS; if (anun2) { anun2.t += dt; if (anun2.t > anun2.dura) anun2 = null; }
  if (D.online && D.eu === 1) avancaConvidado(dt); else if ($('fundo').hidden) { sobra2 = Math.min(0.1, sobra2 + dt); const cs = [0, 1].map(k => (D.ps[k].longe ? { x: 0, y: 0, ataca: false } : cmd2(k))); while (sobra2 >= 1 / 60) { passo2(1 / 60, cs, trata2); sobra2 -= 1 / 60; if (!DOIS) return; } } if (D.online && D.eu === 0) enviaMundo(dt);
  passoEfeitos(dt); for (const P of D.ps) { for (const q of P.rasto) q.vida -= dt; P.rasto = P.rasto.filter(q => q.vida > 0); }
  if (!D.mostrou && D.t > 2.1 && (D.fase === 'venceu' || D.fase === 'perdeu' || D.fase === 'fim')) { D.mostrou = true; D.fase === 'venceu' ? cartaNivel2() : D.fase === 'fim' ? cartaContra2() : cartaPerdeu2(); } painel2();
}
function painel2() {
  const D = DOIS, q = D.q || (M.chefe && M.chefe.esc ? { t2: contaTxt(M.chefe.esc.q) } : null);
  for (const k of lados2()) {
    const P = D.ps[k], c = ladoDe(k), L = P.L, id = 'd2' + k, vm = 100 + (P.q.vida || 0) * 25, poe2 = (n, v, fn) => muda(id + n, v, fn); poe2('nome', P.q.nome + P.q.p + P.q.c, () => { c.querySelector('.no2').textContent = P.q.nome; c.style.setProperty('--c', CORES_2[k]); pintaHeroi(c.querySelector('.ros2'), { p: P.q.p, c: P.q.c }, 1.5, 41, 94); });
    poe2('vida', Math.round(lim(L.vida / vm, 0, 1) * 100), v => { const b = c.querySelector('.vi2'); b.style.setProperty('--v', v + '%'); b.classList.toggle('pouca', v < 30); }); poe2('pts', D.modo === 'contra' ? '●'.repeat(P.venceu) + '○'.repeat(Math.max(0, 3 - P.venceu)) : String(P.pts), v => { c.querySelector('.pt2').textContent = v; });
    poe2('per', q ? q.t2 : '', v => { const e9 = c.querySelector('.per2'); e9.textContent = v; e9.hidden = !v; e9.classList.toggle('longa', v.length > 19); }); poe2('arma', P.q.arma + (L.dragao > 0 ? L.corD : ''), () => pintaEm(c.querySelector('.at2 canvas'), () => (L.dragao > 0 ? iconeGarra(L.corD) : iconeArmaE(P.q.arma, LAMINAS[vez(k, qualEspada)])), 2.1, 74, 74)); if (!ultimo[id + 'bota']) { ultimo[id + 'bota'] = 1; pintaEm(c.querySelector('.es2 canvas'), iconeBota, 2, 64, 62); }
    poe2('es', L.esqCd > 0 ? Math.ceil(L.esqCd / 0.62 * 10) * 10 : 0, v => c.querySelector('.es2').style.setProperty('--r', v + '%')); const drg = L.dragao > 0;
    for (const n of [0, 1]) { const b = c.querySelector(n ? '.pb' : '.pa'), p = drg ? ORDEM_D[n ? 2 : 0] : P.j.equip[n]; poe2('po' + n, p + (drg ? L.corD : ''), () => { b.hidden = !p; if (!p) return; pintaEm(b.querySelector('canvas'), () => (drg ? iconePoderD(p, L.corD) : iconePoderE(p)), 1.62, 58, 58); b.style.setProperty('--c', drg ? CORES_D[L.corD][0] : PODERES[p].cor); }); if (!p) continue; const cd = drg ? L.cdsD[p] : L.cds[p], tt = drg ? PODERES_D[p].cd : vez(k, () => esperaDe(p)), f = cd > 0 ? cd / tt : 0; poe2('cd' + n, Math.min(100, Math.ceil(f * 25) * 4), v => { b.style.setProperty('--r', v + '%'); b.classList.toggle('pronto', !v); }); poe2('cn' + n, f > 0 ? Math.ceil(cd) : '', v => { b.querySelector('span').textContent = v; }); }
  }
}
/* A arena vista de cima, sempre inteira. É o mesmo desenho da aventura, sem o que aqui não faz falta */
function desenhaDois(dt) {
  if (CORR) { desenhaCorrida(dt); return; } if (!M || !DOIS) return; const t = relogio, D = DOIS, S = ESC * DPR, tema = temaAtual(), tr = tremor ? tremor * 0.7 * S : 0, ox = V2.cx * DPR + (Math.random() - 0.5) * tr, oy = V2.cy * DPR + (Math.random() - 0.5) * tr, nums = []; cam.x = 0; cam.y = 0;
  g.setTransform(1, 0, 0, 1, 0, 0); const a = fazChao(tema, FENDAS[M.i].id), lado = AZ * S; for (let j = Math.floor(-oy / lado); j * lado + oy < tela.height; j++) for (let i = Math.floor(-ox / lado); i * lado + ox < tela.width; i++) { const x = Math.round(ox + i * lado), y = Math.round(oy + j * lado); g.drawImage(a.c, x, y, Math.round(ox + (i + 1) * lado) - x, Math.round(oy + (j + 1) * lado) - y); }
  g.setTransform(S, 0, 0, S, ox, oy); passe = 0; g.lineJoin = 'round'; const en = ENFEITES[FENDAS[M.i].id]; for (const o of M.enfeites) { const k = Math.floor(o.v * 97) % en.length; poe(carimbo(`enf.${M.i}.${k}`, 36, 28, 10, () => { if (!passe) en[k](); }), o.x, o.y, o.e); }
  g.fillStyle = tema.fora; g.fill(M.fora, 'evenodd'); g.strokeStyle = tema.borda; g.lineWidth = 16; g.stroke(M.contorno); for (const [x, y, q, cor] of M.estrelas) e(x, y, q, q, cor);
  desenhaAnel(M.anel, t, !!M.chefe); { const ms = M.monstros, mc = M.marcas; for (const k of [0, 1]) { M.monstros = ms.filter(m => (m.alvoP || 0) === k); M.marcas = k ? [] : mc; vez(k, () => avisosNoChao(t)); } M.monstros = ms; M.marcas = mc; }
  for (const m of M.monstros) if (!(m.some > 0)) { const k = m.nasce > 0 ? 1 - Math.min(1, m.nasce / 0.8) : 1, q = 1 - Math.min(0.5, m.alt / 160); if (k > 0) e(m.x, m.y + 2, m.r * 1.02 * k * q, m.r * 0.38 * k * q, 'rgba(12,6,16,.26)'); }
  for (const P of D.ps) { const L = P.L; g.strokeStyle = CORES_2[P.k]; g.lineWidth = 3.4; g.globalAlpha = P.caido ? 0.4 : 0.9; g.beginPath(); g.ellipse(L.x, L.y + 1, 20, 8.4, 0, 0, TAU); g.stroke(); g.globalAlpha = 1; e(L.x, L.y + 2, 15, 5.6, 'rgba(12,6,16,.3)'); if (P.caido && D.modo === 'juntos') { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; g.beginPath(); g.arc(L.x, L.y, 42, 0, TAU); g.stroke(); if (P.ajuda > 0) { g.strokeStyle = '#8fe05a'; g.beginPath(); g.arc(L.x, L.y, 42, -Math.PI / 2, -Math.PI / 2 + TAU * P.ajuda); g.stroke(); } } }
  const fila = []; for (const o of M.fixos) fila.push([o.y - (o.tipo === 'orla' ? 8 : 0), 0, o]); for (const it of M.itens) fila.push([it.y, 1, it]); for (const m of M.monstros) fila.push([m.y, 4, m]); for (const o of M.objs) fila.push([o.y, 6, o]); for (const P of D.ps) { fila.push([P.caido ? P.L.y - 4 : P.L.y, 5, P]); for (const c of P.clones) fila.push([c.y, 16, c, P]); for (const v of P.ventos) fila.push([v.y, 17, v]); } fila.sort((x, y) => x[0] - y[0]);
  for (const [, tipo, o, P] of fila) {
    if (tipo === 0) poe(carimboDe(o), o.x, o.y, o.e || TAM[o.tipo] || 1); else if (tipo === 1) desenhaItem(o, t); else if (tipo === 4) vez(o.alvoP || 0, () => { desenhaBicho(o, t, forca(), nums); if (o === M.chefe) barraChefe2(o, nums); }); else if (tipo === 5) desenhaJogador2(o, t, nums); else if (tipo === 17) desenhaVento(o, t);
    else if (tipo === 6) { const n0 = nums.length; desenhaObjeto(o, t, nums); if (o.tipo === 'cristal' && frente2()) for (const q of nums.slice(n0)) q.vira = true; } else vez(P.k, () => { e(o.x, o.y + 2, 14, 5, 'rgba(12,6,16,.25)'); g.globalAlpha = 0.6 + 0.3 * Math.min(1, o.t); const f = o.gesto > 0 ? 1 - o.gesto / 0.24 : 0; ator(luis, o.x, o.y, 0.96, o.vira, o.passo + t, { patamar: patamar(), prata: true, espada: LAMINAS[qualEspada()], golpe: o.gesto > 0 ? lerp(-1.4, 2.2, f) : undefined, anda: o.anda, humor: 'raiva', ox: 0.5, oy: 0, vira: 1, halo: '#8ea6ff' }); g.globalAlpha = 1; });
  }
  for (const P of D.ps) for (const q of P.meteoros) if (q.t > 0) desenhaMeteoro(q, t); for (const b of M.tiros) desenhaBala(b, t); for (const o of M.ondas) { const f = 1 - o.r / o.max; for (const [w, c, al] of o.bem ? [[24, '#8fdcf7', 0.4], [9, '#ffffff', 0.9]] : [[26, '#ff5a4d', 0.3], [10, '#ffd0a8', 0.95]]) { g.globalAlpha = al * Math.min(1, f * 3); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.stroke(); } g.globalAlpha = 1; }
  for (const P of D.ps) if (P.L.golpe && !P.caido) vez(P.k, () => desenhaCorte(P.L)); for (const q of enfs) desenhaEnf(q); for (const q of aneis) { const f = 1 - q.vida / q.max; g.globalAlpha = 1 - f; g.strokeStyle = q.cor; g.lineWidth = q.w * (1 - f) + 1; g.beginPath(); g.ellipse(q.x, q.y, q.r1 * Math.sqrt(f), q.r1 * Math.sqrt(f) * 0.84, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
  for (const p of grao) { g.globalAlpha = lim(p.vida * 3, 0, 1); e(p.x, p.y, p.r, p.r, p.cor); } g.globalAlpha = 1; for (const q of nums) { const [txt, x, y, tam, cor, k] = q; escreve(txt, x, y, tam, cor, k); if (q.vira) { g.save(); g.translate(x, y - 36); g.rotate(Math.PI); escreve(txt, 0, 0, tam, cor, k); g.restore(); } }
  for (const q of letreiros) { const f = 1 - q.vida / q.max; g.globalAlpha = lim(q.vida * 3, 0, 1); escreve(q.txt, q.x, q.y - 30 * Math.sqrt(f), q.tam, q.cor, f < 0.12 ? 0.6 + f * 4 : 1.08); } g.globalAlpha = 1; noAr(tema, dt); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (M.paraT > 0) { g.fillStyle = 'rgba(140,80,230,.16)'; g.fillRect(0, 0, W, H); }
  { const v = M.luis; M.luis = { vida: 1e9 }; desenhaVinheta(); M.luis = v; } if (anun2) desenhaAnuncio2(); for (const m of man2) if (m.id !== null) { g.globalAlpha = 0.34; e(m.x, m.y, 48, 48, '#ffffff'); g.globalAlpha = 0.92; e(m.x + m.dx * 32, m.y + m.dy * 32, 22, 22, TINTA); e(m.x + m.dx * 32, m.y + m.dy * 32, 18, 18, '#ffffff'); g.globalAlpha = 1; }
}
/* No telemóvel em pé, cada um está numa ponta: o que se escreve ao centro aparece virado para os dois */
const frente2 = () => !V2.deitado && !soEu() && !(CORR && CORR.online);
function desenhaAnuncio2() {
  const q = anun2, f = lim(q.t / 0.16, 0, 1) * lim((q.dura - q.t) / 0.2, 0, 1), escreveA = () => { g.scale(0.7 + 0.3 * f, 0.7 + 0.3 * f); let tam = Math.min(46, V2.lado * 0.12); g.font = `800 ${tam}px Grenze, Georgia, serif`; const w = g.measureText(q.txt).width; if (w > V2.lado * 0.92) tam *= V2.lado * 0.92 / w; numeroCena(q.txt, 0, 0, tam, q.cor); if (q.sub) numeroCena(q.sub, 0, tam * 0.86, Math.min(24, tam * 0.6), '#ffffff'); };
  g.globalAlpha = f; const d2 = frente2() ? V2.lado * (CORR ? 0.13 : 0.1) : 0; g.save(); g.translate(V2.cx, V2.cy + d2 - (frente2() ? 0 : V2.lado * 0.16)); escreveA(); g.restore(); if (d2) { g.save(); g.translate(V2.cx, V2.cy - d2); g.rotate(Math.PI); escreveA(); g.restore(); } g.globalAlpha = 1;
}
function barraChefe2(m, nums) { const w = 104, x = m.x - w / 2, y = m.y - ALTURA[m.esp] * escala(m) - 14 - m.alt; if (m.nasce > 0.3) return; g.fillStyle = TINTA; g.beginPath(); g.roundRect(x - 3, y - 3, w + 6, 14, 6); g.fill(); g.fillStyle = m.esc ? '#7fe0d8' : '#ff5a5f'; g.beginPath(); g.roundRect(x, y, Math.max(3, w * lim(m.vida / m.vidaMax, 0, 1)), 8, 4); g.fill(); nums.push([m.nome || '', m.x, y - 14, 18, '#ffffff', 1]); }
function desenhaJogador2(P, t, nums) {
  const L = P.L, vm = 100 + (P.q.vida || 0) * 25, z = L.dragao > 0 ? 1.7 : L.gigante > 0 ? 1.5 : 1; if (P.caido) { g.save(); g.translate(L.x, L.y - 6); g.rotate(-L.vira * 1.42); vez(P.k, () => ator(luis, 0, 12, 0.98, L.vira, 0, { patamar: patamar(), arma: 'nada', humor: 'tonto', ox: 0.4, oy: 0.4, vira: 1, halo: CORES_2[P.k] })); g.restore(); if (DOIS.modo === 'juntos') nums.push(['Ajuda!', L.x, L.y - 44 + Math.sin(t * 6) * 3, 21, CORES_2[P.k], 1]); return; }
  const n0 = nums.length, lv = String(vez(P.k, () => { const antes2 = rasto; rasto = P.rasto; desenhaLuis(t, nums); P.rasto = rasto; rasto = antes2; return meuNivel(); })); let y = L.y - 69 * z; for (const q of nums.slice(n0)) if (q[0] === lv) { q[0] = P.q.nome; q[3] = 17; q[4] = CORES_2[P.k]; q[2] -= 7; y = q[2]; }
  const w = 40, f = lim(L.vida / vm, 0, 1); g.fillStyle = TINTA; g.beginPath(); g.roundRect(L.x - w / 2 - 2.4, y + 9, w + 4.8, 9.6, 4); g.fill(); g.fillStyle = f < 0.3 ? '#ff5a4d' : '#5fdc6a'; g.beginPath(); g.roundRect(L.x - w / 2, y + 11.4, Math.max(2, w * f), 4.8, 2.4); g.fill();
  if (L.efeito && (L.efeito.forca > 0 || L.efeito.pressa > 0)) { const k = 0.5 + 0.5 * Math.sin(t * 9); e(L.x, L.y + 1, 24 + k * 4, 11 + k * 2, L.efeito.forca > 0 ? 'rgba(255,122,31,.35)' : 'rgba(95,208,255,.35)'); }
}
