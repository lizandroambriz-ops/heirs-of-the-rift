/* =====================================================================
   8h. A CORRIDA DE CABEÇAS: cada um com as suas perguntas, à sua medida
   ===================================================================== */
let CORR = null; const META_2 = 12;
const novoCorredor = (q, k) => ({ k, q, pos: 0, vis: 0, certas: 0, erradas: 0, seguidas: 0, falhas: 0, preso: 0, espera: 0, usadas: [], tema: inteiro(0, 2), per: null, passo: 0, anda: 0, pulo: 0 });
function comecaCorrida(qs, op) {
  DOIS = null; CORR = Object.assign({ ps: qs.map(novoCorredor), fase: 'entra', t: 0, contagem: 9, venceu: -1, i: escolhe([0, 1, 5]), ganhos: { forca: 0, matematica: 0, ingles: 0, cultura: 0 }, moedas: 0, online: false, eu: 0 }, op); M = null; cam.x = cam.y = 0; grao = []; aneis = []; letreiros = []; enfs = []; entraDois(); Som.musica('vila'); clareia(1, '#ffffff'); for (const k of ladosC()) { const c = $('lado' + (CORR.online ? 0 : k)); c.style.setProperty('--c', CORES_2[k]); mostraPergunta(k); }
}
const ladosC = () => (CORR.online ? [CORR.eu] : [0, 1]), ladoC = k => $('lado' + (CORR.online ? 0 : k)).querySelector('.quiz2');
function novaPergunta(k) { const P = CORR.ps[k]; P.tema = (P.tema + 1) % 3; P.per = pergunta2((P.q.grau || 0) - (P.falhas > 1 ? 1 : 0), P.tema, P.usadas); mostraPergunta(k); }
function mostraPergunta(k) {
  const P = CORR.ps[k], c = ladoC(k), q = P.per; c.hidden = false; c.innerHTML = q ? `<p class="${q.t2.length > 17 ? 'longa' : ''}"></p><div>${q.opcoes.slice(0, 4).map((v, i) => `<button data-i="${i}" data-t="${(k && !CORR.online ? '7890' : '1234')[i]}"></button>`).join('')}</div>` : `<p class="nome"></p>`;
  c.querySelector('p').textContent = q ? q.t2 : P.q.nome; if (q) c.querySelectorAll('button').forEach((b, i) => { b.textContent = q.opcoes[i]; if (String(q.opcoes[i]).length > 9) b.className = 'longa'; b.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); respondeC(k, i); }); b.addEventListener('click', ev => { if (ev.detail === 0) respondeC(k, i); }); });
}
const teclaCorrida = t => { const a = '1234'.indexOf(t), b = '7890'.indexOf(t); if (a >= 0) respondeC(CORR.online ? CORR.eu : 0, a); if (b >= 0 && !CORR.online) respondeC(1, b); };
function respondeC(k, i) {
  const C9 = CORR, P = C9.ps[k], q = P.per; if (!q || C9.fase !== 'corre' || pausado || P.preso > 0 || P.espera > 0 || !$('fundo').hidden || !(i in q.opcoes)) return; const bs = ladoC(k).querySelectorAll('button'), certo = q.opcoes[i] === q.certa;
  if (certo) {
    P.certas++; P.seguidas++; P.falhas = 0; const turbo = P.seguidas % 3 === 0 ? 2 : 1; P.pos = Math.min(META_2, P.pos + turbo); P.espera = 0.28; bs[i].classList.add('sim'); C9.ganhos[q.h] += 4; Som.toca('certo'); const [x, y] = ondeC(P); faiscas(x, y - 20, turbo > 1 ? 24 : 10, [CORES_2[k], '#ffffff', '#ffd84a'], turbo > 1 ? 230 : 130, 5); if (turbo > 1) { letreiro('Turbo!', x, y - 78, '#ffd84a', 28, 1.1); Som.toca('forte'); }
    if (P.pos >= META_2 && !C9.online && C9.venceu < 0) acabaCorrida(k);
  } else { P.erradas++; P.falhas++; P.seguidas = 0; P.preso = 1.7; bs[i].classList.add('nao'); bs.forEach((b, j) => { if (q.opcoes[j] === q.certa) b.classList.add('era'); }); Som.toca('nao'); }
}
function acabaCorrida(k) { const C9 = CORR; if (C9.venceu >= 0) return; C9.venceu = k; C9.fase = 'fim'; C9.t = 0; const P = C9.ps[k]; anuncia2(`${P.q.nome} ganhou!`, CORES_2[k], 2.4); clareia(0.7); treme(10); Som.toca('grande'); const [x, y] = ondeC(P); faiscas(x, y - 20, 60, ['#ffd84a', '#ffffff', CORES_2[k]], 320, 7); for (const q of ladosC()) ladoC(q).querySelectorAll('button').forEach(b => { b.disabled = true; }); }
const PISTA_2 = [116, -92];
const ondeC = P => [lerp(-196, 168, P.vis / META_2), PISTA_2[P.k]];
function avancaCorrida(dt) {
  const C9 = CORR; passoEfeitos(dt); if (anun2) { anun2.t += dt; if (anun2.t > anun2.dura) anun2 = null; } if (pausado) return; C9.t += dt;
  if (C9.fase === 'entra') { const n = 3 - Math.floor(C9.t / 0.8); if (n !== C9.contagem && $('fundo').hidden) { C9.contagem = n; anuncia2(n > 0 ? String(n) : 'Já!', n > 0 ? '#ffd84a' : '#ffffff', 0.78); Som.toca(n > 0 ? 'toque' : 'sino'); if (n <= 0) { C9.fase = 'corre'; C9.t = 0; for (const k of ladosC()) novaPergunta(k); } } }
  for (const P of C9.ps) { const antes2 = P.vis; if (P.vis < P.pos) P.vis = Math.min(P.pos, P.vis + dt * 2.2); P.anda = P.vis > antes2 ? 1 : 0; P.passo += dt * (3 + P.anda * 10); if (P.anda && Math.random() < 0.3) { const [x, y] = ondeC(P); grao.push({ x: x - 12, y, vx: -30, vy: -20, vida: 0.3, r: 4, cor: '#e8d6b0' }); } if (P.espera > 0 && (P.espera -= dt) <= 0 && C9.fase === 'corre') novaPergunta(P.k); if (P.preso > 0 && (P.preso -= dt) <= 0 && C9.fase === 'corre' && ladosC().includes(P.k)) novaPergunta(P.k); }
  if (C9.online) corridaOnline(dt); if (C9.fase === 'fim' && C9.t > 2.3 && !C9.mostrou) { C9.mostrou = true; cartaCorrida(); }
}
function cartaCorrida() {
  const C9 = CORR, V = C9.ps[C9.venceu], fr = q => `<div>${q.q.nome}<b style="color:${CORES_2[q.k]}">${q.certas}</b></div>`; C9.moedas += 10; const tx = paga2();
  abre({ titulo: `${V.q.nome} chegou primeiro!`, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Respostas certas</p><div class="conta">${C9.ps.map(fr).join('')}</div>${tx}`, botoes: C9.online && C9.eu === 1 ? [['Sair', saiDois, 'outro']] : [['Outra corrida', () => { fecha(); C9.online ? outraCorridaOnline() : comecaCorrida(C9.ps.map(P => P.q)); }], ['Sair', saiDois, 'outro']] }); pintaHeroi($('cRetrato'), { p: V.q.p, c: V.q.c }, 5.2, 210, 316, { patamar: 0, espada: null });
}
function desenhaCorrida(dt) {
  const C9 = CORR, t = relogio, S = ESC * DPR, id = FENDAS[C9.i].id, tema = TEMAS[id], tr = tremor ? tremor * 0.7 * S : 0, ox = V2.cx * DPR + (Math.random() - 0.5) * tr, oy = V2.cy * DPR + (Math.random() - 0.5) * tr, claro = '#e9cf9c', escuro = '#c9a56a';
  g.setTransform(1, 0, 0, 1, 0, 0); const a = fazChao(tema, id), lado = AZ * S; for (let j = Math.floor(-oy / lado); j * lado + oy < tela.height; j++) for (let i = Math.floor(-ox / lado); i * lado + ox < tela.width; i++) { const x = Math.round(ox + i * lado), y = Math.round(oy + j * lado); g.drawImage(a.c, x, y, Math.round(ox + (i + 1) * lado) - x, Math.round(oy + (j + 1) * lado) - y); }
  g.setTransform(S, 0, 0, S, ox, oy); passe = 0; g.lineJoin = 'round'; const en = ENFEITES[id], rnd = semente(FENDAS[C9.i].semente); for (let k = 0; k < 34; k++) { const x = (rnd() * 2 - 1) * 260, y = (rnd() * 2 - 1) * 330; if (PISTA_2.some(q => Math.abs(y - q) < 46)) continue; const n = Math.floor(rnd() * 97) % en.length; poe(carimbo(`enf.${C9.i}.${n}`, 36, 28, 10, () => { if (!passe) en[n](); }), x, y, 1); }
  for (const P of C9.ps) {
    const y = PISTA_2[P.k]; g.fillStyle = escuro; g.beginPath(); g.roundRect(-226, y - 28, 446, 60, 28); g.fill(); g.fillStyle = claro; g.beginPath(); g.roundRect(-222, y - 27, 438, 52, 25); g.fill();
    for (let k = 1; k < META_2; k++) { const x = lerp(-196, 168, k / META_2), on = P.pos >= k; e(x, y + 6, 9, 5.4, TINTA); e(x, y + 6, 7, 3.8, on ? CORES_2[P.k] : k % 3 ? '#b98f55' : '#fff3c4'); } for (let q = 0; q < 6; q++) for (let w = 0; w < 2; w++) { g.fillStyle = (q + w) % 2 ? '#ffffff' : TINTA; g.fillRect(162 + w * 7, y - 26 + q * 8.6, 7, 8.6); }
  }
  { const q = COISAS['casaL.5']; e(168, 58, 50, 12, 'rgba(12,6,16,.3)'); poe(carimbo('casaL.5|c', q[0], q[1], q[2], q[3]), 168, 56, 0.56); }
  for (const P of C9.ps.slice().sort((x, y) => y.k - x.k)) {
    const [x, y] = ondeC(P), z = 1.08, tonto = P.preso > 0; g.strokeStyle = CORES_2[P.k]; g.lineWidth = 3.4; g.beginPath(); g.ellipse(x, y + 2, 20, 8.4, 0, 0, TAU); g.stroke(); e(x, y + 2, 15, 5.6, 'rgba(12,6,16,.3)');
    ator(luis, x, y - (P.anda ? 0 : C9.fase === 'fim' && C9.venceu === P.k ? Math.abs(Math.sin(t * 7)) * 16 : 0), z, 1, P.passo, { h: { p: P.q.p, c: P.q.c }, patamar: 0, arma: 'nada', espada: null, anda: P.anda, ox: 0.6, oy: 0, vira: 1, humor: tonto ? 'tonto' : 'calmo', pisca: (t + P.k) % 3.8 < 0.12, halo: '#ffffff' }); if (tonto) for (let i = 0; i < 4; i++) { const q = t * 5 + i * 1.57; e(x + Math.cos(q) * 18, y - 62 + Math.sin(q) * 5, 3.6, 3.6, '#ffd84a'); } escreve(P.q.nome, x, y - 76 * z, 19, CORES_2[P.k], 1);
  }
  for (const q of aneis) { const f = 1 - q.vida / q.max; g.globalAlpha = 1 - f; g.strokeStyle = q.cor; g.lineWidth = q.w * (1 - f) + 1; g.beginPath(); g.ellipse(q.x, q.y, q.r1 * Math.sqrt(f), q.r1 * Math.sqrt(f) * 0.84, 0, 0, TAU); g.stroke(); } for (const p of grao) { g.globalAlpha = lim(p.vida * 3, 0, 1); e(p.x, p.y, p.r, p.r, p.cor); } g.globalAlpha = 1; for (const q of letreiros) { const f = 1 - q.vida / q.max; g.globalAlpha = lim(q.vida * 3, 0, 1); escreve(q.txt, q.x, q.y - 30 * Math.sqrt(f), q.tam, q.cor, f < 0.12 ? 0.6 + f * 4 : 1.08); } g.globalAlpha = 1; void dt;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } if (anun2) desenhaAnuncio2();
}
