/* =====================================================================
   7c. A MULTIDÃO NO ECRÃ
   A estrada vem na nossa direção. Arrasta-se o dedo para os lados, as
   armas disparam sozinhas e as portas mudam o poder do Luís.
   ===================================================================== */
let V9 = null;                                     // o que só interessa ao desenho
const CEU_M = [['#3f9d8c', '#d6f2b8', '#2f6b52'], ['#5fb0e8', '#eefaff', '#9cc6de'], ['#3a0f1c', '#ff8a45', '#5c2230'], ['#1a0a1e', '#a53468', '#3b1433'], ['#355c9c', '#ffdfb0', '#8a7fb8'], ['#2f9fd8', '#f9f0cf', '#7fc4da'], ['#1d2350', '#8a97cf', '#3d487f'], ['#5a0f3a', '#ffb7d3', '#c2185f']];
const vista = () => ({ cx: W / 2, Rw: Math.min(W * 0.46, H * 0.36), vy: H * 0.2, yb: H * (H < 480 ? 0.86 : 0.79) });
const emZ = (v, x, z) => { const s = 1 / (1 + 3.2 * Math.max(-0.22, z)); return [v.cx + x * v.Rw * s, v.vy + (v.yb - v.vy) * s, s]; };

function vaiMultidao(i, semFim, depois) {
  criarMultidao(i, semFim); estado = 'multidao'; V9 = { depois, alvo: 0, id: null, x0: 0, p0: 0, grao: [], txt: [], pop: 0, passo: 0, coice: 0, sobra: 0, visto: Q.P, fila: 0, combo: 0, comboT: 0, fimT: 0, bums: [], moedas: 0, flash: null };
  if (M) M.parado = 'multidao'; largaTudo(); calaDica(); fecha(); mostra('hud'); $('hud').classList.add('multi'); $('hud').classList.remove('quieto', 'apresenta'); Som.musica('multidao'); clareia(1, ROSA); painelM();
  if (!umaVez('multidao', dedo ? 'Arrasta o dedo para os lados. Passa pela porta que te dá mais poder!' : 'Anda com as setas ou com o rato. Passa pela porta que te dá mais poder!', 5)) dica(semFim ? 'Ronda 1. Quantas consegues vencer?' : Q.tropa ? `Os teus soldados deram-te +${Q.tropa} de poder!` : 'Escolhe bem as portas!', 2.5);
}
function saiMultidao(venceu) { const v = V9; V9 = null; Q = null; $('hud').classList.remove('multi'); estado = 'jogo'; if (M && M.parado === 'multidao') M.parado = null; if (M) Som.musica(M.i < 0 ? 'vila' : FENDAS[M.i].id); for (const k in ultimo) if (/^o?(pod|pCd|pr)/.test(k)) delete ultimo[k]; mostra('hud'); v.depois(venceu); }

/* ---------- O que aconteceu neste passo ---------- */
const letraM = (txt, x, y, cor, tam, vida) => { if (V9.txt.length > 14) V9.txt.shift(); for (let k = 0; k < 5 && V9.txt.some(p => Math.abs(p.y - y) < 27 && Math.abs(p.x - x) < 130 && p.vida > p.max * 0.35); k++) y -= 33; V9.txt.push({ txt, x, y, cor, tam: tam || 24, vida: vida || 1, max: vida || 1 }); };
function faiscaM(x, y, n, cores, vel, r) { for (let i = 0; i < n && V9.grao.length < 160; i++) { const a = Math.random() * TAU, v = vel * (0.3 + Math.random()); V9.grao.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - vel * 0.4, vida: 0.3 + Math.random() * 0.4, r: (r || 4) * (0.5 + Math.random()), cor: cores[i % cores.length] }); } }
const REACOES_M = {
  mMorre({ e2, ganho }) { const v = vista(), [x, y, s] = emZ(v, e2.x, e2.z), u = v.Rw / 179; faiscaM(x, y - 22 * s * u, e2.gig ? 26 : 5, coresDe(e2).concat('#ffffff'), e2.gig ? 260 : 150 * s + 40, e2.gig ? 8 : 4); V9.combo = V9.comboT > 0 ? V9.combo + 1 : 0; V9.comboT = 0.5; if (e2.gig) { treme(9); Som.toca('gigCai'); letraM('+' + numero(ganho), x, y - 90 * s * u, ganhas, 34, 1.1); V9.pop = 0.5; } else if (relogio - (V9.somT || 0) > 0.05) { V9.somT = relogio; Som.toca('morreM', V9.combo); } },
  mBate({ e2 }) { if (Math.random() < 0.3) { const v = vista(), [x, y, s] = emZ(v, e2.x, e2.z); faiscaM(x, y - 20 * s, 1, ['#ffffff'], 90, 3); } },
  mDor({ n }) { const v = vista(), [x, y] = emZ(v, Q.px, 0); letraM('−' + numero(n), x, y - 120 * v.Rw / 179, perdes, 34, 1); dorT = 0.5; treme(12); Som.toca('dor'); V9.pop = -0.3; faiscaM(x, y - 30, 14, ['#ff5a5f', '#ffffff'], 210, 5); },
  mPorta({ op, antes, depois, melhor, pergunta, p, k }) {
    const v = vista(), [x, y] = emZ(v, Q.px, 0), bom = depois > antes, u = v.Rw / 179, soma = pergunta ? (op.certa ? 'Certo! ×2' : `Era ${p.ops.find(o => o.certa).txt}`) : `${numero(antes)} ${op.txt.replace(/^([+−×÷])/, '$1 ').replace(' +', ' + ')} = ${numero(depois)}`;
    letraM(soma, W / 2, y - 172 * u, pergunta ? (op.certa ? '#8fe05a' : perdes) : bom ? '#ffffff' : '#ffb0a8', 32, 1.6); V9.pop = bom ? 0.6 : -0.35; V9.flash = { p, k, t: 0.5, cor: bom ? '#7fd0ff' : '#ff6b6b' }; Som.toca(bom ? 'portaBoa' : 'portaMa'); faiscaM(x, y - 40 * u, bom ? 26 : 10, bom ? ['#7fd0ff', '#ffffff', '#ffe27a'] : ['#ff6b6b', '#5a2440'], 240, 5); if (melhor && !pergunta) letraM(escolhe(['Boa escolha!', 'Isso!', 'A melhor!']), W / 2, y - 206 * u, '#ffe27a', 22, 1.3); if (bom) clareia(0.22, '#bfe6ff'); else treme(5);
  },
  mEficaz({ e2, ef }) { if (Math.random() < 0.82 || relogio - (V9.efT || 0) < 0.5) return; V9.efT = relogio; const v = vista(), [x, y, s] = emZ(v, e2.x, e2.z); letraM(ef > 1 ? 'Forte!' : 'Fraco...', x, y - 70 * s, ef > 1 ? '#8fe05a' : '#c9bfd4', 22, 0.7); }, mSopro() { if (Math.random() < 0.5) Som.toca('labareda'); },
  mTiro() { V9.coice = 1; Som.toca('tiroM', J.arma); }, mBum({ x, z }) { V9.bums.push({ x, z, vida: 0.32 }); if (relogio - (V9.bumT || 0) > 0.1) { V9.bumT = relogio; Som.toca('bum'); treme(3); } },
  mAviso() { letraM('A MULTIDÃO!', W / 2, H * 0.36, '#ff6b5e', Math.min(64, W * 0.13), 1.9); Som.toca('ruge'); treme(16); dica('São muitos! Usa os teus poderes!', 3.5); },
  mPoder({ p }) { const q = PODERES[p], v = vista(), [x, y] = emZ(v, Q.px, 0); letraM(q.nome + '!', W / 2, y - 150 * v.Rw / 179, q.luz, 34, 1.2); clareia(0.4, q.cor); faiscaM(x, y - 40, 24, [q.cor, q.luz], 280, 6); treme(7); Som.toca(['terra', 'agua', 'sol', 'raio'].includes(p) ? 'poder' : p === 'dragao' ? 'rugeD' : 'p_' + p); if (p === 'dragao') { treme(14); clareia(0.7, CORES_D[Q.corD][1]); faiscaM(x, y - 60, 40, CORES_D[Q.corD], 380, 8); } if (p === 'agua') Som.toca('gelo'); if (p === 'raio') { Som.toca('trovao'); for (let k = 0; k < 7; k++) V9.bums.push({ x: entre(-0.8, 0.8), z: entre(0.08, 0.6), vida: 0.4, raio: 1 }); } if (p === 'terra') for (let k = 0; k < 14; k++) V9.bums.push({ x: entre(-0.9, 0.9), z: entre(0.04, 0.46), vida: 0.6, raiz: 1 }); if (p === 'sol') for (let k = 0; k < 6; k++) V9.bums.push({ x: entre(-0.7, 0.7), z: entre(0.1, 0.7), vida: 0.36 }); },
  mCura({ v }) { const q = vista(), [x, y] = emZ(q, Q.px, 0); letraM('+' + numero(v), x, y - 118 * q.Rw / 179, '#8fe05a', 34, 1.1); V9.pop = 0.5; }, mEstrela({ x, z }) { V9.bums.push({ x, z, vida: 0.5, estrela: 1 }); if (Math.random() < 0.4) Som.toca('estrelaCai'); },
  mFim({ venceu }) { V9.fimT = 1.5; Som.musica(null); calaDica(); if (venceu) { Som.toca('grande'); clareia(0.7, '#fff3bf'); for (const i of [0.25, 0.5, 0.75]) faiscaM(W * i, H * 0.3, 40, ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a', '#ffffff'], 330, 6); letraM('VENCESTE!', W / 2, H * 0.36, '#ffe27a', Math.min(64, W * 0.14), 1.6); } else { Som.toca('perde'); clareia(0.4, '#ff4a4a'); treme(14); } },
};

function avancaMultidao(dt) {
  const q = Q, v = V9; if (!q || !v) return; if (pausado) return; const tecla = (teclas.ArrowRight || teclas.d ? 1 : 0) - (teclas.ArrowLeft || teclas.a ? 1 : 0); if (tecla) v.alvo = lim(q.px + tecla * 0.5, -0.86, 0.86);
  v.sobra = Math.min(0.1, v.sobra + dt); while (v.sobra >= 1 / 60) { passoMultidao(1 / 60, v.alvo); v.sobra -= 1 / 60; } while (eventos.length) { const e2 = eventos.shift(); if (REACOES_M[e2.t]) REACOES_M[e2.t](e2); if (!V9) return; }
  if (!q.fim) v.passo += dt * 11; if (v.coice > 0) v.coice = Math.max(0, v.coice - dt * 9); if (v.comboT > 0) v.comboT -= dt; v.pop += (0 - v.pop) * Math.min(1, dt * 6); v.visto += (q.P - v.visto) * Math.min(1, dt * 12); if (Math.abs(q.P - v.visto) < 0.6) v.visto = q.P; if (v.flash && (v.flash.t -= dt) <= 0) v.flash = null;
  for (const p of v.grao) { p.vida -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; } v.grao = v.grao.filter(p => p.vida > 0); for (const l of [v.txt, v.bums]) for (const p of l) p.vida -= dt; v.txt = v.txt.filter(p => p.vida > 0); v.bums = v.bums.filter(p => p.vida > 0); for (const b of v.bums) b.z -= q.vel * dt;
  if (q.fim && v.fimT > 0) { v.fimT -= dt; if (v.fimT <= 0) cartaMultidao(); } painelM();
}

/* ---------- Desenho ---------- */
const POSE_M = { humor: 'raiva', ox: 0, oy: 0.55, vira: 1, anda: 1 };
function fotoM(esp, q, gig) { const t = q / 4 * 0.698 + 0.1, k = gig ? 2 : 1; return carimbo(`mm.${esp}.${q}.${k}`, 124 * k, 118 * k, 16 * k, () => grupo(0, 0, 0, k, k, () => BICHOS[esp](t, { ...POSE_M, esp }))); }
function fundoM(v) {
  const q = Q, i = q.i, tema = TEMAS[FENDAS[i].id], [c1, c2, c3] = CEU_M[i], [, hz] = emZ(v, 0, 1.12), t = relogio; const cs = g.createLinearGradient(0, 0, 0, hz + 4); cs.addColorStop(0, c1); cs.addColorStop(1, c2); g.fillStyle = cs; g.fillRect(0, 0, W, hz + 4);
  const r = semente(FENDAS[i].semente + 3); g.fillStyle = c3; g.beginPath(); g.moveTo(-10, hz + 4); for (let x = -10, k = 0; x < W + 60; x += 34 + r() * 30, k++) g.lineTo(x, hz - (k % 2 ? H * (0.045 + r() * 0.06) : H * 0.008)); g.lineTo(W + 20, hz + 4); g.fill();
  // o guardião espera ao fundo, cada vez maior
  const f = lim(q.d / q.fimD, 0, 1), G = FENDAS[i].guarda, kg = (0.62 + f * 0.75) * v.Rw / 179 * ({ dragaoG: 0.72, barao: 0.95, besta: 0.74, tita: 0.86, kraken: 0.94 }[G.esp] || 1), sg = carimbo('somG.' + G.esp, 190, 170, 20, () => { if (passe) return; const po = { humor: 'raiva', ox: 0, oy: 0, vira: 1, anda: 0 }; passe = 1; BICHOS[G.esp](1, po); passe = 0; BICHOS[G.esp](1, po); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#1b0a1c'; g.fillRect(-300, -300, 600, 600); g.globalCompositeOperation = 'source-over'; });
  if (!q.semFim) { poe(sg, W / 2, hz + 5, kg); for (const p of [-1, 1]) e(W / 2 + p * 8 * kg, hz - (G.esp === 'dragaoG' ? 72 : 42) * kg, 2.6 * kg + Math.sin(t * 5) * 0.5, 2 * kg, '#ff4a5e'); }
  g.fillStyle = tema.chao; g.fillRect(0, hz, W, H - hz); const faixa = 0.13, k0 = Math.floor(q.d / faixa) - 2;
  for (let k = k0 + 11; k >= k0; k--) { const z0 = k * faixa - q.d, z1 = z0 + faixa; if (z1 < -0.2 || z0 > 1.12) continue; const y0 = Math.min(H, emZ(v, 0, Math.max(-0.2, z0))[1]), y1 = emZ(v, 0, Math.min(1.12, z1))[1]; if (k % 2) { g.fillStyle = tema.m1; g.fillRect(0, y1, W, y0 - y1 + 1); } }
  const quad = (x0, x1, z0, z1, cor) => { const [a, y0] = emZ(v, x0, z0), [b] = emZ(v, x1, z0), [c, y1] = emZ(v, x1, z1), [d2] = emZ(v, x0, z1); g.fillStyle = cor; g.beginPath(); g.moveTo(a, y0); g.lineTo(b, y0); g.lineTo(c, y1); g.lineTo(d2, y1); g.fill(); };
  const estr = mistura(tema.m2, i === 1 || i === 4 ? '#8a7fb0' : '#fff0d0', i === 1 || i === 4 ? 0.2 : 0.22), estr2 = mistura(estr, '#1c1320', 0.1); quad(-1.09, 1.09, -0.21, 1.12, mistura(tema.borda, '#1c1320', 0.25)); quad(-1.02, 1.02, -0.21, 1.12, estr);
  for (let k = k0 + 11; k >= k0; k--) if (k % 2) { const z0 = Math.max(-0.2, k * faixa - q.d), z1 = Math.min(1.12, k * faixa - q.d + faixa); if (z1 > z0) quad(-1.02, 1.02, z0, z1, estr2); }
  return hz;
}
function ladosM(v) {                                 // árvores, rochas e colunas à beira da estrada
  const q = Q, id = FENDAS[q.i].id, u = v.Rw / 179, l = [], passo2 = 0.115, k0 = Math.floor((q.d - 0.16) / passo2); for (let k = k0 + 11; k >= k0; k--) { const z = k * passo2 - q.d; if (z > 1.05 || z < -0.16) continue; for (const lado of [-1, 1]) { const r = semente(k * 31 + lado * 7 + 900), a = r(), b = r(); l.push({ z, x: lado * (1.34 + a * 0.5 + (b > 0.6 ? 0.8 : 0)), n: `${id}.${b < 0.45 ? 'grande' : 'medio'}`, v: a > 0.5 ? 1 : 0, k: 0.85 + b * 0.35, u }); } } return l;
}
function portaM(v, p) {
  const n = p.ops.length, sai = lim((1.03 - p.z) * 9, 0, 1); for (let k = 0; k < n; k++) {
    const x0 = -1 + 2 * k / n + 0.02, x1 = x0 + 2 / n - 0.04, [a, y, s] = emZ(v, x0, p.z), [b] = emZ(v, x1, p.z), h = v.Rw * 0.66 * s, op = p.ops[k], bom = op.f(Q.P) > Q.P, meu = V9.flash && V9.flash.p === p && V9.flash.k === k, cor = p.txt ? '#7a4be0' : bom ? '#1f86e0' : '#dc3447', luz = p.txt ? '#cdb4ff' : bom ? '#a8dcff' : '#ffb0b6';
    g.globalAlpha = sai * (p.foi && !meu ? 0.25 : 1); const gr = g.createLinearGradient(0, y - h, 0, y); gr.addColorStop(0, cor + 'e6'); gr.addColorStop(1, cor + '73'); g.fillStyle = gr; g.fillRect(a, y - h, b - a, h); g.lineWidth = Math.max(1.5, 9 * s); g.strokeStyle = TINTA; g.strokeRect(a, y - h, b - a, h); g.lineWidth = Math.max(1, 5 * s); g.strokeStyle = luz; g.strokeRect(a, y - h, b - a, h); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(a + 4 * s, y - h + 4 * s, b - a - 8 * s, h * 0.12);
    const tam = Math.min(h * 0.52, (b - a) / Math.max(2.1, op.txt.length * 0.56)); numeroCena(op.txt, (a + b) / 2, y - h * 0.48, tam, '#ffffff'); g.globalAlpha = 1;
  }
}
function tiroM(v, b) {
  const [x, y0, s] = emZ(v, b.x, b.z), u = v.Rw / 179, y = y0 - 24 * s * u, w = b.w * v.Rw * s; if (b.a === 'espada' || b.a === 'machado') { const c = b.a === 'espada' ? LAMINAS[qualEspada()] : { sombra: '#93a0b6' }; g.lineCap = 'round'; for (const [cor, l2] of [[c.sombra, 13], ['#ffffff', 6]]) { g.globalAlpha = 0.9; g.strokeStyle = cor; g.lineWidth = l2 * s * u * (b.a === 'machado' ? 1.3 : 1); g.beginPath(); g.ellipse(x, y + w * 0.34, w, w * 0.5, 0, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); } g.globalAlpha = 1; return; }
  if (b.a === 'pistola') { e(x, y, 5.6 * s * u, 11 * s * u, 'rgba(255,192,34,.5)'); e(x, y, 3 * s * u, 7.4 * s * u, '#fff3a8'); return; } if (b.a === 'arco') { g.save(); g.translate(x, y); g.scale(s * u * 1.3, s * u * 1.3); linha(0, 10, 0, -8, '#e9fbff', 3); D('M-5 -7 L0 -17 L5 -7Z', '#4ba3de'); g.restore(); e(x, y, 12 * s * u, 16 * s * u, 'rgba(120,210,255,.28)'); return; }
  if (b.a === 'canhao') { e(x, y, 13 * s * u, 13 * s * u, TINTA); e(x, y, 10.4 * s * u, 10.4 * s * u, '#56607a'); e(x - 3 * s * u, y - 4 * s * u, 3.4 * s * u, 2.6 * s * u, '#c3ced9'); return; } g.save(); g.translate(x, y); g.rotate(relogio * 22); g.scale(s * u * 1.5, s * u * 1.5); g.lineJoin = 'round'; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; ARTE_ARMA.bumerangue.pinta(); } passe = 0; g.restore();
}
function desenhaMultidao(dt) {
  const q = Q, v9 = V9, v = vista(), u = v.Rw / 179, t = relogio; if (!q || !v9) return; const tr = tremor ? [(Math.random() - 0.5) * tremor, (Math.random() - 0.5) * tremor] : [0, 0]; g.setTransform(DPR, 0, 0, DPR, tr[0] * DPR, tr[1] * DPR); passe = 0; g.lineJoin = 'round'; if (tremor) { g.fillStyle = CEU_M[q.i][0]; g.fillRect(-30, -30, W + 60, H + 60); } fundoM(v);
  const l = ladosM(v).map(o => [o.z, 0, o]); for (const p of q.portas) l.push([p.z, 1, p]); for (const b of q.bichos) l.push([b.z, 2, b]); for (const b of q.tiros) if (b.z < 1) l.push([b.z, 3, b]); for (const b of v9.bums) l.push([b.z - 0.002, 4, b]); l.sort((a, b) => b[0] - a[0]);
  let heroi = false; const poeHeroi = () => { heroi = true; desenhaHeroiM(v, u, t); };
  for (const [z, tipo, o] of l) {
    if (z < 0 && !heroi) poeHeroi();
    if (tipo === 0) { const [x, y, s] = emZ(v, o.x, z), d2 = COISAS[o.n] || COISAS['torre.grande'], c = carimbo(o.n + '|' + o.v, d2[0], d2[1], d2[2], () => d2[3](o.v)); g.globalAlpha = lim((1.05 - z) * 9, 0, 1); poe(c, x, y, s * o.k * 1.75 * u); g.globalAlpha = 1; }
    else if (tipo === 1) portaM(v, o);
    else if (tipo === 2) {
      const [x, y, s] = emZ(v, o.x, z), k = s * u * (o.gig ? 2.15 : 0.98), pulo = q.tempo > 0 || q.gelo > 0 ? 0 : Math.abs(Math.sin(o.t * 8)) * 5 * k, c = fotoM(o.esp, q.tempo > 0 || q.gelo > 0 ? 0 : Math.floor(o.t * 7) % 4, o.gig), kk = o.gig ? k / 2 : k; g.globalAlpha = lim((1.02 - z) * 10, 0, 1); e(x, y, 17 * k, 5 * k, 'rgba(12,6,16,.3)'); poe(c, x, y - pulo, kk); if (o.dor > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.55; poe(c, x, y - pulo, kk); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = 1;
      if (q.gelo > 0 || o.frio > 0) e(x, y - 24 * k, 17 * k, 25 * k, 'rgba(150,225,255,.42)'); if (s > 0.27) escreve(numero(Math.ceil(o.n)), x, y - pulo - (ALTURA[o.esp] + 8) * k * 0.98, o.gig ? 26 : 19, o.n >= q.P ? perdes : '#ffffff', Math.max(0.5, Math.min(1.25, s * u * (o.gig ? 1.25 : 1.12))));
    } else if (tipo === 3) tiroM(v, o);
    else { const [x, y, s] = emZ(v, o.x, z), f = o.vida; if (o.raiz) { g.save(); g.translate(x, y); g.scale(s * u * 1.4, s * u * 1.4 * Math.sin(Math.min(1, f * 2.4) * Math.PI / 2)); for (const p2 of [1, 0]) { passe = p2; corLinha = TINTA; largLinha = 4; for (const [a, b, c] of [[-13, -0.35, 0.8], [12, 0.3, 0.86], [0, 0, 1.1]]) grupo(a, 4, b, c, c, () => F('M-7 0 C-8 -18 -3 -34 3 -50 C5 -34 9 -16 7 0Z', '#8a5a3c')); } passe = 0; g.restore(); } else if (o.raio) { g.globalAlpha = Math.min(1, f * 4); const r = semente(Math.round(o.x * 999)); for (const [w, c] of [[11, 'rgba(255,240,120,.5)'], [5, '#fff06a'], [2, '#fff']]) { const z2 = semente(Math.round(o.x * 999)); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x + z2() * 60 - 30, 0); for (let k = 1; k < 6; k++) g.lineTo(x + (z2() - 0.5) * 40, y * k / 6); g.lineTo(x, y); g.stroke(); } void r; g.globalAlpha = 1; } else { const R = v.Rw * 0.34 * s * (1.25 - f * 1.6); g.globalAlpha = Math.min(1, f * 4); for (const [k, c] of o.estrela ? [[0.8, '#ff7fd0'], [0.56, '#ffe27a'], [0.3, '#ffffff']] : [[1, '#ff7a1f'], [0.7, '#ffd24a'], [0.38, '#ffffff']]) e(x, y - 14 * s, R * k, R * k * 0.72, c); g.globalAlpha = 1; } }
  }
  if (!heroi) poeHeroi();
  for (const p of v9.grao) { g.globalAlpha = lim(p.vida * 3, 0, 1); e(p.x, p.y, p.r, p.r, p.cor); } g.globalAlpha = 1;
  g.setTransform(DPR, 0, 0, DPR, 0, 0); if (q.tempo > 0) { g.fillStyle = 'rgba(150,90,230,.2)'; g.fillRect(0, 0, W, H); } if (q.gelo > 0) { g.fillStyle = 'rgba(150,215,255,.16)'; g.fillRect(0, 0, W, H); }
  // barra do caminho e pergunta
  const bw = Math.min(W * 0.52, 300), bx = W / 2 - bw / 2, by = 26, f = lim(q.d / q.fimD, 0, 1); g.fillStyle = TINTA; g.beginPath(); g.roundRect(bx - 3, by - 6, bw + 6, 12, 6); g.fill(); g.fillStyle = '#ffc022'; g.beginPath(); g.roundRect(bx, by - 3, Math.max(6, bw * f), 6, 3); g.fill(); const av = q.aviso0 = q.aviso0 || q.aviso || q.fimD * 0.8; e(bx + bw * av / q.fimD, by, 8, 8, TINTA); e(bx + bw * av / q.fimD, by, 5.4, 5.4, '#ff4a5e'); e(bx + bw * f, by, 10, 10, TINTA); e(bx + bw * f, by, 7, 7, '#ffffff');
  if (q.semFim) numeroCena(`Ronda ${q.ronda}`, W / 2, by + 24, 20, '#ffe27a');
  const pg = q.portas.find(p => p.txt && !p.foi); if (pg && pg.z < 1) { const tam = Math.min(52, W * 0.12), y = Math.max(82, H * 0.13); g.font = `800 ${tam}px Grenze, Georgia, serif`; const w = g.measureText(pg.txt).width + 44; g.fillStyle = 'rgba(28,19,32,.9)'; g.beginPath(); g.roundRect(W / 2 - w / 2, y - tam * 0.66, w, tam * 1.3, 16); g.fill(); g.strokeStyle = '#b07cf0'; g.lineWidth = 3; g.stroke(); numeroCena(pg.txt, W / 2, y + 2, tam, '#ffe27a'); }
  for (const p of v9.txt) { const k = 1 - p.vida / p.max; g.globalAlpha = lim(p.vida * 3, 0, 1); numeroCena(p.txt, lim(p.x, 60, W - 60), p.y - 40 * Math.sqrt(k), p.tam * (k < 0.12 ? 0.6 + k * 4 : 1.06), p.cor); } g.globalAlpha = 1;
  if (dorT > 0) { if (!vinheta) fazVinhetas(); g.globalAlpha = Math.min(0.75, dorT * 1.3); g.fillStyle = vinhetaDor; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  if (q.parado > 0 && !q.fim) numeroCena(q.parado > 0.4 ? 'Prepara-te...' : 'Vai!', W / 2, H * 0.46, Math.min(56, W * 0.12), '#ffffff'); void dt;
}
function desenhaHeroiM(v, u, t) {
  const q = Q, v9 = V9, [x, y] = emZ(v, q.px, 0), k = 1.72 * u * (q.gigante > 0 ? 1.55 : 1), pos = { patamar: patamar(), arma: J.arma, espada: J.espada ? LAMINAS[qualEspada()] : LAMINAS[0], anda: q.fim || q.parado > 0 ? 0 : 1, coice: v9.coice };
  if (q.sopro > 0) for (let j = 11; j >= 0; j--) { const f = j / 11, [a, b, s] = emZ(v, q.px + Math.sin(t * 19 + j) * 0.05 * f, 0.05 + f * 0.56); for (const [r, c] of [[1, '#ff5a1f'], [0.64, '#ffac2b'], [0.32, '#fff0a3']]) { g.globalAlpha = 0.86 * (1 - f * 0.5); e(a, b - 26 * s * u, (16 + f * 62) * s * u * r * (0.86 + 0.14 * Math.sin(t * 31 + j * 2)), (16 + f * 34) * s * u * r, c); } g.globalAlpha = 1; }
  if (q.dragao > 0) for (let j = 12; j >= 0; j--) { const cf = CORES_FOGO[q.corD] || CORES_FOGO.fogo, f = j / 12, [a, b, s] = emZ(v, q.px + Math.sin(t * 17 + j) * 0.05 * f, 0.07 + f * 0.62); for (const [r, c] of [[1, cf[0]], [0.64, cf[1]], [0.32, cf[2]]]) { g.globalAlpha = 0.86 * (1 - f * 0.5); e(a, b - 44 * s * u, (22 + f * 66) * s * u * r * (0.86 + 0.14 * Math.sin(t * 29 + j * 2)), (22 + f * 38) * s * u * r, c); } g.globalAlpha = 1; }
  if (q.clones > 0) for (const d2 of [-0.3, 0.3]) { const [a, b] = emZ(v, q.px + d2, 0.02); g.globalAlpha = 0.8; ator(luisCostas, a, b, k * 0.86, 1, v9.passo + d2 * 5, { ...pos, prata: true, halo: '#a9b8ff' }); g.globalAlpha = 1; }
  e(x, y + 2, 17 * k, 5 * k, 'rgba(12,6,16,.34)'); if (q.estrela > 0) { const c = ['#ff5a8f', '#ffc022', '#8fe05a', '#5fd0ff', '#b07cf0'][Math.floor(t * 14) % 5]; g.globalAlpha = 0.4; e(x, y - 26 * k, 34 * k, 38 * k, c); g.globalAlpha = 1; }
  g.save(); g.translate(x, y); if (q.fim === 'derrota') { const f = lim((1.5 - v9.fimT) * 3, 0, 1); g.rotate(f * 1.4); g.globalAlpha = 1 - f * 0.4; } if (q.invul > 0 && q.estrela <= 0 && Math.sin(t * 40) > 0) g.globalAlpha = 0.5; if (q.dragao > 0) ator(dragaoCostas, 0, -10 * u - Math.sin(t * 5) * 4 * u, 1.06 * u, 1, v9.passo, { el: q.corD, halo: q.dragao < 1.6 && Math.sin(t * 22) > 0 ? '#ff5a4d' : CORES_D[q.corD][1] }); else ator(luisCostas, 0, 0, k, 1, v9.passo, { ...pos, halo: q.estrela > 0 ? '#ffe27a' : '#ffffff' }); g.restore(); g.globalAlpha = 1;
  numeroCena(numero(v9.visto), x, y - (q.dragao > 0 ? 74 : pos.patamar > 1 ? 68 : 60) * k - 12 * u, 37 * Math.min(1.25, u) * (1 + v9.pop * 0.5), v9.pop < -0.08 ? perdes : v9.pop > 0.1 ? '#a8e4ff' : '#ffffff');
}

/* ---------- Comandos e botões ---------- */
function dedoM(ev, tipo) {
  const v = V9; if (!v) return; if (tipo === 'cima' && ev.pointerId === v.id) v.id = null; if (pausado) return; const Rw = vista().Rw; if (ev.pointerType === 'mouse') { if (tipo !== 'cima') v.alvo = lim((ev.clientX - W / 2) / Rw, -0.86, 0.86); return; }
  if (tipo === 'baixo') { if (v.id !== null) return; v.id = ev.pointerId; v.x0 = ev.clientX; v.p0 = v.alvo; try { tela.setPointerCapture(ev.pointerId); } catch (x) { /* nem todos deixam */ } } else if (ev.pointerId !== v.id) return; else if (tipo === 'move') { v.alvo = lim(v.p0 + (ev.clientX - v.x0) / (Rw * 0.8), -0.86, 0.86); if (Math.abs(v.alvo) > 0.85) { v.x0 = ev.clientX; v.p0 = v.alvo; } } else v.id = null;
}
function painelM() { for (let k = 0; k < 3; k++) botaoPoder(k, Q ? Q.cds : {}); }
function cartaMultidao() {
  const q = Q, i = q.i, F = FENDAS[i], ganhou = q.fim === 'vitoria', est = n => `<div class="estrelasM">${[0, 1, 2].map(k => svg('-28 -28 56 56', `<path d="${ESTRELA5}" fill="${k < n ? '#ffc022' : '#5b2a4c'}" stroke="#1c1320" stroke-width="4" stroke-linejoin="round"/>`)).join('')}</div>`;
  if (q.semFim) {
    const pr = 10; if (ganhou) { V9.moedas += pr; J.moedas += pr; guarda(); abre({ titulo: `Ronda ${q.ronda} vencida!`, corpo: `${est(q.estrelas)}<p>Ganhaste ${pr} moedas. A próxima multidão é mais forte!</p>`, botoes: [['Próxima ronda', () => { fecha(); outraRonda(); V9.visto = 10; V9.alvo = 0; Som.musica('multidao'); }], ['Sair', () => { fecha(); saiMultidao(true); }, 'outro']] }); }
    else { guarda(); abre({ titulo: `Chegaste à ronda ${q.ronda}!`, corpo: `<p>Ganhaste ${V9.moedas} moedas.${J.ronda ? ` O teu recorde é ${J.ronda} ${J.ronda === 1 ? 'ronda vencida' : 'rondas vencidas'}.` : ''}</p>`, botoes: [['Outra vez', () => { fecha(); const d2 = V9.depois; vaiMultidao(0, true, d2); }], ['Sair', () => { fecha(); saiMultidao(false); }, 'outro']] }); } return;
  }
  guarda(); const nome = F.guarda.nome;
  if (ganhou) abre({ titulo: 'Multidão vencida!', corpo: `${est(q.estrelas)}<div class="conta"><div>O teu poder<b>${numero(q.P)}</b></div><div>O máximo era<b>${numero(Math.max(q.otimo, q.P))}</b></div></div><p>${q.estrelas > 2 ? 'Contas perfeitas!' : q.estrelas > 1 ? 'Muito bem!' : 'Conseguiste!'} Vais bater mais ${q.estrelas * 10}% no ${nome}.</p>`, botoes: [[`Enfrentar o ${nome}`, () => { fecha(); saiMultidao(true); }]] });
  else abre({ titulo: 'Eram muitos!', corpo: `<p>Antes de cada porta, faz a conta de cabeça e escolhe a que te dá o número maior. Guarda os poderes para a multidão.</p><p>Não perdeste níveis nenhuns.</p>`, botoes: [['Tentar outra vez', () => { fecha(); const d2 = V9.depois; vaiMultidao(i, false, d2); }], ['Mudar de arma ou de poderes', () => cartaMochila(() => cartaMultidao()), 'outro'], ['Sair', () => { fecha(); saiMultidao(false); }, 'outro']] });
}
