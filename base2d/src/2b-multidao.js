/* =====================================================================
   2b. A MULTIDÃO  (regras; o desenho está em 7c)
   Antes de cada chefe vem um exército inteiro pela estrada abaixo.
   As contas vêm ter com o Luís: ele passa pela porta que lhe dá mais
   poder e dispara sozinho contra tudo o que aparecer à frente.
   z = distância (0 é o Luís, 1 é o horizonte); x vai de -1 a 1.
   ===================================================================== */
let Q = null;
const ARMAS_M = {
  espada: { cad: 0.34, larg: 0.17, mult: 1, fura: 3, vel: 1.25, longe: 0.64 },
  pistola: { cad: 0.14, larg: 0.065, mult: 0.6, fura: 1, vel: 1.9, longe: 1 },
  machado: { cad: 0.76, larg: 0.42, mult: 2.4, fura: 99, vel: 0.95, longe: 0.48 },
  bumerangue: { cad: 0.92, larg: 0.15, mult: 1.2, fura: 99, vel: 1.15, longe: 0.64, volta: true },
  arco: { cad: 0.42, larg: 0.08, mult: 1.15, fura: 99, vel: 1.9, longe: 1, frio: 0.8 },
  canhao: { cad: 0.92, larg: 0.1, mult: 2.5, fura: 1, vel: 1.25, longe: 1, raio: 0.34 },
  chicote: { cad: 0.42, larg: 0.3, mult: 1.25, fura: 5, vel: 1.4, longe: 0.56 }, tridente: { cad: 0.38, larg: 0.15, mult: 1.35, fura: 3, vel: 1.4, longe: 0.68 },
  varinha: { cad: 0.3, larg: 0.17, mult: 0.95, fura: 1, vel: 1.6, longe: 1 }, martelo: { cad: 0.8, larg: 0.36, mult: 2.5, fura: 99, vel: 1, longe: 0.52 },
};
const redondo = n => (n < 20 ? Math.max(1, Math.round(n)) : n < 100 ? Math.round(n / 5) * 5 : n < 500 ? Math.round(n / 10) * 10 : Math.round(n / 50) * 50);
const OPS = {
  mais: k => ({ txt: '+' + k, f: p => p + k }), menos: k => ({ txt: '−' + k, f: p => p - k }), vezes: k => ({ txt: '×' + k, f: p => p * k }),
  divide: k => ({ txt: '÷' + k, f: p => Math.floor(p / k) }), duas: (k, a) => ({ txt: `×${k} +${a}`, f: p => p * k + a }),
};
/* Duas portas lado a lado. Uma é sempre melhor, mas é preciso fazer a conta para saber qual. */
function portas(P, g, ma) {
  const r = redondo, O = OPS, moeda = (a, b) => (Math.random() < 0.5 ? entre(...a) : entre(...b));
  const tipos = ma ? ['tira', 'divide'] : ['soma', 'sinal'].concat(P < 260 ? ['dobro', 'dobro'] : ['soma']).concat(g > 0 && P < 90 ? ['triplo'] : []).concat(g > 1 && P < 70 ? ['quadruplo', 'duas'] : []).concat(g > 1 && P > 260 ? ['sinal'] : []);
  let l; const T1 = escolhe(tipos);
  if (T1 === 'soma') { const a = r(P * entre(0.3, 0.6)); l = [O.mais(a), O.mais(Math.max(a + 2, r(a + P * entre(0.25, 0.5))))]; }
  else if (T1 === 'sinal') l = [O.mais(r(P * entre(0.35, 0.75))), O.menos(r(P * entre(0.2, 0.45)))];
  else if (T1 === 'dobro') l = [O.vezes(2), O.mais(r(P * moeda([0.45, 0.8], [1.25, 1.7])))];
  else if (T1 === 'triplo') l = [O.vezes(3), O.mais(r(P * moeda([1.2, 1.6], [2.4, 2.9])))];
  else if (T1 === 'quadruplo') l = [O.vezes(4), O.mais(r(P * moeda([2, 2.5], [3.5, 4.1])))];
  else if (T1 === 'duas') l = [O.vezes(3), O.duas(2, r(P * moeda([0.4, 0.7], [1.35, 1.8])))];
  else if (T1 === 'tira') { const a = r(P * entre(0.15, 0.3)); l = [O.menos(a), O.menos(Math.max(a + 2, r(a + P * entre(0.15, 0.3))))]; }
  else l = [O.divide(2), O.menos(r(P * moeda([0.22, 0.38], [0.6, 0.72])))];
  return l[0].f(P) === l[1].f(P) ? portas(P, g, ma) : baralha(l);
}
/* Escreve o caminho todo antes de começar, a contar que se escolhe sempre a melhor porta */
function roteiro(q) {
  const F = FENDAS[q.i], g = Math.min(3, q.i), [a, b, c] = F.especies, nP = 4 + Math.min(2, Math.ceil(q.i / 2)), dz = [0.76, 0.88, 0.96, 1.03, 1.08, 1.12, 1.16, 1.2][q.i] * q.peso, l = []; let d = 1.05, P = q.P;
  const bicho = (esp, z, x, n, op) => ({ d: z, tipo: 'bicho', esp, x: lim(x, -0.86, 0.86), n: Math.max(1, Math.round(n)), r: 0.085, ...op });
  const gigante = (z, x, ref, k) => bicho(k || c, z, x, ref * entre(3, 4.2), { gig: true, r: 0.24, ganho: Math.max(1, Math.round(P * 0.12)) });
  for (let k = 0; k < nP; k++) {
    const pergunta = (q.i > 0 && k === 1) || (q.i > 1 && k === nP - 1), ma = !pergunta && q.i > 0 && k === nP - 2; let ops, txt = '';
    if (pergunta) { const ct = conta(lim(q.i, 1, 5)); txt = ct.txt.includes('=') ? ct.txt : ct.txt + ' = ?'; const ops3 = [ct.certa, ...ct.opcoes.filter(v => v !== ct.certa).slice(0, 2)]; ops = baralha(ops3.map(v => ({ txt: String(v), certa: v === ct.certa, f: v === ct.certa ? p => p * 2 : p => Math.floor(p * 0.6) }))); }
    else ops = portas(P, g, ma);
    l.push({ d, tipo: 'portas', ops, txt }); P = Math.max(...ops.map(o => o.f(P))); d += 0.42;
    const ref = P * dz, n = 6 + Math.min(4, q.i) + k, lado = Math.random() < 0.5 ? -0.42 : 0.42;
    for (let j = 0; j < n; j++) l.push(bicho(j % 4 === 3 ? b : a, d + Math.floor(j / 3) * 0.055 + entre(0, 0.02), lado * (k % 2 ? 1 : -1) + (j % 3 - 1) * 0.24 + entre(-0.05, 0.05), ref * entre(0.35, 0.95)));
    if (k > 0) { l.push(gigante(d + 0.12, -lado * (k % 2 ? 1 : -1), ref)); P += Math.max(1, Math.round(P * 0.12)); } d += 0.62;
  }
  q.aviso = d - 0.1; const ref = P * dz, filas = 7 + Math.min(4, q.i);                  // a multidão inteira
  for (let f = 0; f < filas; f++) { const n = 4 + (f % 2); for (let j = 0; j < n; j++) l.push(bicho([a, a, b][(f + j) % 3], d + f * 0.075 + entre(0, 0.02), -0.78 + (j + 0.5) / n * 1.56 + entre(-0.06, 0.06), ref * entre(0.3, 0.8))); }
  for (let k = 0; k < 2 + (q.i > 1 ? 1 : 0); k++) l.push(gigante(d + 0.16 + k * 0.17, [-0.45, 0.45, 0][k], ref, k === 2 ? b : c));
  q.fila = l.sort((x, y) => x.d - y.d); q.otimo = P; q.fimD = d + filas * 0.075 + 0.3;
}
function criarMultidao(i, semFim) {
  const tent = semFim ? 0 : Math.min(6, (J.multi['t' + i] || 0));
  Q = { i, semFim: !!semFim, ronda: 1, P: 10, px: 0, d: 0, t: 0, vel: 0.155 + Math.min(3, i) * 0.006, peso: 1 - tent * 0.07, bichos: [], portas: [], tiros: [], cds: {}, cad: 0.4, invul: 0, estrela: 0, gigante: 0, dragao: 0, corD: 'fogo', tempo: 0, gelo: 0, sopro: 0, soproT: 0, clones: 0, mortos: 0, fim: null, fimT: 0, parado: 1.2, tent };
  roteiro(Q); Q.tropa = !semFim && J.tropa && !J.tropaFome ? Math.min(4, Math.ceil(J.tropa / 2.5)) : 0; Q.P += Q.tropa; return Q;      // os soldados dão um empurrão no princípio
}
/* Sem fim: cada ronda começa outra vez com 10, mas com mais bichos e mais fortes */
function outraRonda() { const q = Q; q.ronda++; J.ronda = Math.max(J.ronda, q.ronda - 1); q.i = Math.min(ULTIMA, Math.floor(q.ronda / 2)); Object.assign(q, { P: 10, d: 0, peso: 1 + (q.ronda - 1) * 0.07, vel: Math.min(0.21, 0.155 + q.ronda * 0.004), bichos: [], portas: [], tiros: [], fim: null, fimT: 0, parado: 1.4 }); roteiro(q); }

function fereM(e2, dano, leve, el, arma) {
  if (e2.morto) return; const ef = eficacia(el, ELEM_DE[e2.esp], arma); if (ef !== 1) diz('mEficaz', { e2, ef }); e2.n -= dano * ef; e2.dor = 0.12;
  if (e2.n < 0.5) { e2.morto = true; Q.mortos++; if (e2.gig && !Q.fim) { Q.P += e2.ganho; } diz('mMorre', { e2, ganho: e2.gig ? e2.ganho : 0 }); } else if (!leve) diz('mBate', { e2 });
}
function dorM(n) { const q = Q; if (q.estrela > 0 || q.fim) return; if (q.dragao > 0) n *= 0.4; q.P -= Math.ceil(n); q.invul = 0.3; diz('mDor', { n: Math.ceil(n) }); if (q.P <= 0) { q.P = 0; q.fim = 'derrota'; if (!q.semFim) J.multi['t' + q.i] = (J.multi['t' + q.i] || 0) + 1; diz('mFim', { venceu: false }); } }
function poderM(k) {
  const q = Q, p = J.equip[k]; if (!q || q.fim || q.parado > 0 || !p || q.cds[p] > 0) return false; const f = poderio(p), gr = grauDe(p), vis = q.bichos.filter(b => b.z < 1).sort((a, b) => a.z - b.z);
  q.cds[p] = esperaDe(p) * 0.9; diz('mPoder', { p });
  if (p === 'terra') vis.filter(b => b.z < 0.5).forEach(b => fereM(b, q.P * 2.4 * f, false, 'terra'));
  if (p === 'agua') { q.gelo = 2.4 * f; vis.forEach(b => fereM(b, q.P * 0.5 * f, false, 'agua')); }
  if (p === 'sol') for (let j = 0; j < 4 + gr && vis.length; j++) fereM(vis[j % vis.length], q.P * 1.7 * f, false, 'fogo');
  if (p === 'raio') baralha(vis).slice(0, 6 + gr).forEach(b => fereM(b, q.P * 2 * f, false, 'raio'));
  if (p === 'escudo') q.estrela = 2.75 + gr * 0.25;
  if (p === 'vento') vis.forEach(b => { if (b.z < 0.7) { b.z += 0.3 + gr * 0.03; b.x = lim(b.x + entre(-0.3, 0.3), -0.86, 0.86); fereM(b, q.P * 0.7 * f, true); } });
  if (p === 'clone') q.clones = 6 + gr * 0.8; if (p === 'gigante') q.gigante = 4.5 + gr * 0.8; if (p === 'tempo') q.tempo = 2.5 + gr * 0.3;
  if (p === 'cura') { const v = Math.max(5, Math.round(q.P * (0.24 + gr * 0.05))); q.P += v; diz('mCura', { v }); }
  if (p === 'meteoro') for (let j = 0; j < 6 + gr * 2 && vis.length; j++) { const o = escolhe(vis); vis.filter(b => Math.abs(b.x - o.x) < 0.25 && Math.abs(b.z - o.z) < 0.08).forEach(b => fereM(b, q.P * 0.9 * f, false, 'luz')); diz('mEstrela', { x: o.x, z: o.z }); }
  if (p === 'sopro') { q.sopro = 1.9 + gr * 0.2; q.soproT = 0; }
  if (p === 'soma') Object.assign(q, { somaB: q.P, somaK: 1, somaT: 0, somaF: f });      // soma 1, 2, 3 e 4 partes do poder que tinha
  if (p === 'nove') { vis.forEach(b => fereM(b, q.P * 1.5 * f, false, null)); for (let j = 0; j < 5 && vis.length; j++) { const o = escolhe(vis); diz('mBum', { x: o.x, z: o.z }); } }
  if (p === 'infinito') for (const x in q.cds) if (x !== p && x !== 'dragao') q.cds[x] = 0;
  if (p === 'dragao') { q.dragao = 7 + gr * 1.2; q.soproT = 0; q.cds[p] += q.dragao; q.corD = coresD().includes(J.corD) ? J.corD : 'fogo'; vis.filter(b => b.z < 0.3).forEach(b => fereM(b, q.P * 1.2 * f, false, q.corD)); }
  return true;
}
function passoMultidao(dt, alvoX) {
  const q = Q; if (!q) return; q.t += dt; if (q.fim) { q.fimT += dt; return; } if (q.parado > 0) { q.parado -= dt; q.px += (lim(alvoX, -0.86, 0.86) - q.px) * Math.min(1, dt * 12); return; }
  for (const p in q.cds) if (q.cds[p] > 0) q.cds[p] -= dt; for (const k of ['invul', 'estrela', 'gigante', 'dragao', 'tempo', 'gelo', 'sopro', 'clones']) if (q[k] > 0) q[k] -= dt;
  if (q.somaK) { q.somaT -= dt; if (q.somaT <= 0) { const v = Math.max(q.somaK, Math.round(q.somaB * 0.028 * q.somaK * q.somaF)); q.P += v; q.somaT = 0.5; q.somaK = q.somaK < 4 ? q.somaK + 1 : 0; diz('mCura', { v }); } }
  const A = ARMAS_M[J.arma] || ARMAS_M.espada, passo2 = q.vel * dt; q.d += passo2; q.px += lim(lim(alvoX, -0.86, 0.86) - q.px, -2.9 * dt, 2.9 * dt);
  while (q.fila.length && q.fila[0].d - q.d < 1.02) { const o = q.fila.shift(); o.z = o.d - q.d; o.t = Math.random() * 6; (o.tipo === 'portas' ? q.portas : q.bichos).push(o); }
  if (q.aviso && q.aviso - q.d < 1) { q.aviso = 0; diz('mAviso', {}); }
  for (const p of q.portas) { p.z -= passo2; if (!p.foi && p.z <= 0) { p.foi = true; const n = p.ops.length, k = lim(Math.floor((q.px + 1) / 2 * n), 0, n - 1), op = p.ops[k], antes2 = q.P; q.P = Math.max(1, op.f(q.P)); if (op.certa) acertou('matematica'); else if (p.txt) afina('matematica', false); diz('mPorta', { op, antes: antes2, depois: q.P, melhor: q.P >= Math.max(...p.ops.map(o => o.f(antes2))), pergunta: p.txt, p, k }); } }
  q.portas = q.portas.filter(p => p.z > -0.14);
  // o Luís dispara sempre em frente
  q.cad -= dt; if (q.dragao > 0) q.cad = Math.max(q.cad, 0.1); if (q.cad <= 0) { q.cad = A.cad; const gi = q.gigante > 0 ? 1.7 : 1; for (const x of q.clones > 0 ? [0, -0.3, 0.3] : [0]) q.tiros.push({ x: q.px + x, z: 0.03, w: A.larg * gi, mult: A.mult * gi, fura: A.fura, foram: new Set(), a: J.arma, volta: A.volta, el: elemArma() }); diz('mTiro', {}); }
  if (q.sopro > 0) { q.soproT -= dt; if (q.soproT <= 0) { q.soproT = 0.15; for (const b of q.bichos) if (b.z < 0.62 && Math.abs(b.x - q.px) < 0.24 + b.r) fereM(b, q.P * 0.75 * poderio('sopro'), true, 'fogo'); } }
  if (q.dragao > 0) { q.soproT -= dt; if (q.soproT <= 0) { q.soproT = 0.15; diz('mSopro', {}); for (const b of q.bichos) if (b.z < 0.72 && Math.abs(b.x - q.px) < 0.2 + b.r + b.z * 0.12) fereM(b, q.P * 0.62 * forcaD(), true, q.corD); } }
  for (const b of q.tiros) {
    b.z += (b.vem ? -1 : 1) * A.vel * dt; if (b.volta && !b.vem && b.z > A.longe) { b.vem = true; b.foram = new Set(); } if (b.vem) b.x += (q.px - b.x) * dt * 4;
    for (const o of q.bichos) if (!o.morto && !b.foram.has(o) && Math.abs(o.z - b.z) < 0.03 + A.vel * dt && Math.abs(o.x - b.x) < o.r + b.w) {
      b.foram.add(o); if (A.raio) { diz('mBum', { x: b.x, z: b.z }); for (const v of q.bichos) if (Math.abs(v.x - b.x) < A.raio + v.r && Math.abs(v.z - b.z) < 0.11) fereM(v, q.P * b.mult, false, b.el, true); b.z = 9; break; } if (A.frio) o.frio = A.frio; fereM(o, q.P * b.mult, false, b.el, true); if (b.foram.size >= b.fura) { b.z = 9; break; }
    }
  }
  q.tiros = q.tiros.filter(b => (b.vem ? b.z > 0 : b.z < (b.volta ? 2 : A.longe)));
  const para = q.tempo > 0 || q.gelo > 0;
  for (const o of q.bichos) {
    if (o.morto) continue; o.t += dt; if (o.dor > 0) o.dor -= dt; if (o.frio > 0) o.frio -= dt; if (para) continue;
    o.z -= passo2 + (o.gig ? 0.012 : 0.045) * dt * (o.frio > 0 ? 0 : 1); if (o.z < 0.5) o.x += lim(q.px - o.x, -1, 1) * dt * (o.gig ? 0.3 : 0.62);
    if (o.z <= 0.012 && Math.abs(o.x - q.px) < o.r + 0.1) { if (q.estrela > 0) fereM(o, 1e9); else { o.morto = true; dorM(o.n); if (q.fim) return; } }
  }
  q.bichos = q.bichos.filter(o => !o.morto && o.z > -0.08);
  if (!q.fila.length && !q.bichos.length && !q.portas.some(p => !p.foi)) { q.fim = 'vitoria'; q.estrelas = q.P >= q.otimo ? 3 : q.P >= q.otimo * 0.6 ? 2 : 1; if (!q.semFim) { J.multi[q.i] = 1; J.bonus[q.i] = q.estrelas; } diz('mFim', { venceu: true, estrelas: q.estrelas }); ganha('forca', q.semFim ? 10 : 20 + q.estrelas * 4); if (!q.semFim) ganha('matematica', 6 + q.estrelas * 4); }
}
