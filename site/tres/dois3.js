/* =====================================================================
   A DOIS em 3D: a arena vista de cima, com os dois heróis ao mesmo
   tempo, e a corrida de cabeças até ao castelo. As regras, os comandos e
   os cartões são os do 2D (2e, 8f, 8g e 8h).
   ===================================================================== */
import { T, G, TAU, lim, lerp, semente } from './base.js';
import { ECRA, desenha, noEcra } from './motor3.js';
import { U, Chao } from './chao.js';
import { LUZES } from './formas.js';
import { TEMAS as T3, pintaAr } from './ceu.js';
import { PECAS, MIUDOS, Lotes } from './pecas.js';
import { PREDIOS3 } from './aldeia3.js';
import { FX, desenhaGraos, desenhaAneis, desenhaEnfs } from './efeitos3.js';
import { monstro3, heroiNoMundo, clone3, contorno } from './vivos.js';
import { heroi3 } from './elenco.js';
import { animaPessoa } from './bonecos.js';
import * as C3 from './coisas3.js';
import { MUNDO, passaMundo } from './mundo3.js';
import { LETRA, limpaTela, desenhaRotulos, desenhaLetreiros, rotulo, desenhoEm } from './sobre.js';
import { V, novoMundo, escondeMundo, comeca3, acaba3, avisos3, poNoAr } from './vista.js';
import { PALCO, entra, sai, comecaP, acabaP, camaraP } from './palco3.js';

/* A câmara: a arena inteira cabe no quadrado do meio (V2). Quanto mais deitada, mais se vê cada um de frente */
function camaraDois(pitch, meio = MEIO_2) {
  const fov = ECRA.alto ? 40 : 36, tf = Math.tan(fov * Math.PI / 360), D = meio * 2 * U * ECRA.H / 2 / tf / V2.lado * 1.04; camaraP([0, Math.sin(pitch) * D, Math.cos(pitch) * D], [0, 0.35, 0], fov, V2.cx - ECRA.W / 2, V2.cy - ECRA.H / 2); LUZES.uFuro.value.set(0, 0, 0, 0); LETRA.fixa = 1.06;
}
const inclina = () => (V2.deitado ? 0.9 : 0.98);
const QUEM = [{}, {}], CAIDO = new WeakMap();
/* Quem caiu fica deitado à espera; o anel verde mostra quanto falta para se levantar */
function caido2(P, t, dt) {
  const L = P.L, h = { p: P.q.p, c: P.q.c }, v = V.de(L, `h.${h.p}.${h.c}.cai`, () => heroi3(h, vez(P.k, () => patamar()))); if (!v) return; const c = CAIDO.get(L) || { t: 0 }; c.t += dt; CAIDO.set(L, c); V.poe(v, L.x, L.y, Math.atan2(L.dx, L.dy), 1, 0); animaPessoa(v.b, dt, { morto: Math.min(1, c.t * 2), anda: 0 }); v.b.mat.userData.uDor.value = 0; FX.F.sombra(L.x * U, FX.H(L.x, L.y), L.y * U, 0.5, 0.28);
  if (DOIS.modo !== 'juntos') return; const X = L.x * U, Z = L.y * U, y = FX.H(L.x, L.y) + 0.08, n = 40; for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i / n * TAU, a1 = -Math.PI / 2 + (i + 1) / n * TAU, cheio = i / n < P.ajuda, r = 1.05; FX.F.sopa.risca(X + Math.cos(a0) * r, y, Z + Math.sin(a0) * r, X + Math.cos(a1) * r, y, Z + Math.sin(a1) * r, cheio ? 0.17 : 0.11, cheio ? '#8fe05a' : '#ffffff', cheio ? 1 : 0.4); }
  rotulo('Ajuda!', L.x, L.y, 1.0 + Math.sin(t * 6) * 0.06, 22, CORES_2[P.k], 1); if (frente2()) desenhoEm(L.x, L.y, 1.0, g => { g.rotate(Math.PI); escreve('Ajuda!', 0, 34, 22, CORES_2[P.k], 1); });
}
function barraChefe(m, t) { if (m.nasce > 0.3) return; const alto = (ALTURA[m.esp] * escala(m) + m.alt) * U + 0.35; desenhoEm(m.x, m.y, alto, g => { const w = 112; g.fillStyle = TINTA; g.beginPath(); g.roundRect(-w / 2 - 3, -7, w + 6, 14, 6); g.fill(); g.fillStyle = m.esc ? '#7fe0d8' : '#ff5a5f'; g.beginPath(); g.roundRect(-w / 2, -4, Math.max(3, w * lim(m.vida / m.vidaMax, 0, 1)), 8, 4); g.fill(); escreve(m.nome || '', 0, -20, 18, '#ffffff', 1); if (frente2()) { g.rotate(Math.PI); escreve(m.nome || '', 0, -20, 18, '#ffffff', 1); } }); void t; }

desenhaDois = dt => {
  if (CORR) { corrida3(dt); return; } if (!M || !DOIS) return; const t = relogio, D = DOIS; if (PALCO.id) sai(); if (MUNDO.M !== M || !MUNDO.g) novoMundo(); G.relogio = t; escondeMundo(false); comeca3(dt); V.teto = 40; camaraDois(inclina()); passaMundo(60); const H = FX.H, F = FX.F;
  if (M.anel) C3.anelLuz3(M.anel, t, !!M.chefe); { const ms = M.monstros, mc = M.marcas; for (const k of [0, 1]) { M.monstros = ms.filter(m => (m.alvoP || 0) === k); M.marcas = k ? [] : mc; vez(k, () => avisos3(t)); } M.monstros = ms; M.marcas = mc; }
  for (const it of M.itens) C3.item3(it, t); for (const o of M.objs) { C3.objeto3(o, t); if (o.tipo === 'cristal' && frente2()) { const v = String(o.valor); desenhoEm(o.x, o.y, 1.5, g => { g.rotate(Math.PI); escreve(v, 0, 32, v.length > 6 ? 19 : v.length > 3 ? 23 : 28, '#ffffff', 1.1); }); } }
  for (const m of M.monstros) vez(m.alvoP || 0, () => { const c = M.chefe === m; monstro3(V, m, t, forca()); if (c) barraChefe(m, t); });
  for (const P of D.ps) {
    const L = P.L; FX.mantas.anel(H, L.x, L.y, 21, 6, { cor: CORES_2[P.k], cor2: '#ffffff', op: P.caido ? 0.4 : 0.95 }); if (P.caido) { caido2(P, t, dt); continue; } CAIDO.delete(L); const antes2 = rasto; rasto = P.rasto; vez(P.k, () => heroiNoMundo(V, t, dt, { nome: P.q.nome, cor: CORES_2[P.k], vida: L.vida / (100 + (P.q.vida || 0) * 25), vira: frente2() })); P.rasto = rasto; rasto = antes2; if (L.efeito && (L.efeito.forca > 0 || L.efeito.pressa > 0)) F.veu(L.x * U, H(L.x, L.y) + 0.12, L.y * U, 0.75 + 0.1 * Math.sin(t * 9), L.efeito.forca > 0 ? '#ff7a1f' : '#5fd0ff', 0.32, 0.2);
    for (const c of P.clones) vez(P.k, () => clone3(V, c, t, dt)); for (const v of P.ventos) C3.vento3(v, t); for (const q of P.meteoros) if (q.t > 0) C3.meteoro3(q, t);
  }
  for (const b of M.tiros) C3.bala3(b, t); for (const o of M.ondas) C3.onda3(o); desenhaEnfs(t); desenhaAneis(); desenhaGraos(); poNoAr(t, dt); acaba3(dt); V.teto = 40;
  limpaTela(); desenhaRotulos(); desenhaLetreiros(); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (M.paraT > 0) { g.fillStyle = 'rgba(140,80,230,.16)'; g.fillRect(0, 0, W, H9()); } { const v = M.luis; M.luis = { vida: 1e9 }; desenhaVinheta(); M.luis = v; } porCima2(); desenha({ x: 0, y: 0, z: 0 }, 9);
};
const H9 = () => ECRA.H;
/* Os avisos do meio e os comandos de cada um */
function porCima2() { if (anun2) desenhaAnuncio2(); for (const m of man2) if (m.id !== null) { g.globalAlpha = 0.34; e(m.x, m.y, 48, 48, '#ffffff'); g.globalAlpha = 0.92; e(m.x + m.dx * 32, m.y + m.dy * 32, 22, 22, TINTA); e(m.x + m.dx * 32, m.y + m.dy * 32, 18, 18, '#ffffff'); g.globalAlpha = 1; } }

/* ---------- A corrida de cabeças ---------- */
const X0 = -196, X1 = 168, BAND = m => { for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) m.cx((j - 0.5) * 0.19, 0.02, (i - 2.5) * 0.23, 0.19, 0.03, 0.23, (i + j) % 2 ? '#ffffff' : '#1c1320', { fino: 1 }); }, ARCO = c => m => { for (const p of [-1, 1]) m.cil(0, 1.1, p * 0.86, 0.09, 2.2, c, { s: 8 }).esf(0, 2.25, p * 0.86, 0.15, '#ffd23c'); m.cx(0, 2.0, 0, 0.1, 0.46, 1.75, c).cx(0.02, 2.0, 0, 0.12, 0.3, 1.5, '#fff6df', { fino: 1 }); };
function pistas(i) {
  return P => {
    const id = FENDAS[i].id, C = T3[id], A = (MEIO_2 + 60) * 1.6; pintaAr(C); const chao = new Chao({ borda: () => A, folga: 0, onda: 0, tema: C, id, tex: 1024, baixo: false, lados: 60, aneis: 6, tinta: Q9 => { for (const y of PISTA_2) Q9.traco('t', q => { q.moveTo(X0 - 6, y); q.lineTo(X1 + 24, y); }, 50, 14); } }); chao.faz(); P.g.add(chao.g); const L = new Lotes(P.g), r = semente(FENDAS[i].semente), livre = (x, y, f) => PISTA_2.every(q => Math.abs(y - q) > 40 + f) && !(x > 90 && y > -60 && y < 90);
    for (let k = 0; k < 70; k++) { const x = (r() * 2 - 1) * 400, y = (r() * 2 - 1) * 400, g2 = Math.hypot(x, y) > 250, f = g2 ? 30 : 10; if (!livre(x, y, f)) continue; if (g2 && r() > 0.45) { const n = `${id}.${r() > 0.5 ? 'grande' : 'medio'}`, v = r() > 0.5 ? 1 : 0; if (PECAS[n]) L.poe(n + '|' + v, m => PECAS[n](m, v), x * U, 0, y * U, r() * 6, 0.9 + r() * 0.3); } else { const l = MIUDOS[id] || MIUDOS.prado, n = Math.floor(r() * l.length); L.poe(`mi.${id}.${n}`, l[n], x * U, 0, y * U, r() * 6, 1, { tinta: 0, sombra: false }); } }
    L.poe('castelo', m => PREDIOS3.casaL(m, 5), 196 * U, 0, 14 * U, -Math.PI / 2 + 0.5, 0.8); for (const y of PISTA_2) { L.poe('meta', BAND, (X1 + 2) * U, 0.03, y * U, 0, 1, { tinta: 0, sombra: false }); L.poe('arcoM' + y, ARCO(y > 0 ? CORES_2[0] : CORES_2[1]), (X1 + 2) * U, 0, y * U, 0, 1); } return { i, L };
  };
}
const PEDRA_C = c => m => m.cil(0, 0.03, 0, 0.23, 0.07, c, { s: 14 });
export function corrida3(dt) {
  const C9 = CORR, t = relogio; if (PALCO.id === 'corrida' && PALCO.d.i !== C9.i) PALCO.id = 'corrida.velha'; const P = entra('corrida', pistas(C9.i)); G.relogio = t; G.render.shadowMap.autoUpdate = true; comecaP(dt); camaraDois(V2.deitado ? 0.8 : 0.92); const c = G.camara, e2 = c.matrixWorld.elements, n9 = Math.hypot(e2[8], e2[10]) || 1; P.d.L.corta(c.position.x, c.position.z, -e2[8] / n9, -e2[10] / n9, 60); const F = P.F;
  for (const q of C9.ps) {
    const y = PISTA_2[q.k], cor = CORES_2[q.k]; for (let k = 1; k < META_2; k++) { const x = lerp(X0, X1, k / META_2) * U, on = q.pos >= k; F.usa(on ? 'pc.' + q.k : k % 3 ? 'pc.n' : 'pc.t', PEDRA_C(on ? cor : k % 3 ? '#b98f55' : '#fff3c4'), x, 0, y * U, 0, 1, { tinta: 0.018 }); }
    const [px, py] = ondeC(q), tonto = q.preso > 0, venceu = C9.fase === 'fim' && C9.venceu === q.k, v = P.V.de(QUEM[q.k], `h.${q.q.p}.${q.q.c}`, () => heroi3({ p: q.q.p, c: q.q.c }, 0)); if (!v) continue; P.V.poe(v, px, py, venceu ? 0.3 : q.anda ? Math.PI / 2 : 0.7, 1.08, venceu ? Math.abs(Math.sin(t * 7)) * 0.4 : 0, 10); animaPessoa(v.b, dt, { anda: q.anda ? 1.1 : 0, passo: q.passo * 1.1, tonto, humor: tonto ? 'triste' : venceu ? 'feliz' : 'calmo', danca: venceu }); contorno(v.b, null); v.b.mat.userData.uDor.value = 0; F.sombra(px * U, 0, py * U, 0.42, 0.3); FX.mantas.anel(FX.H, px, py, 21, 6, { cor, cor2: '#ffffff', op: 0.95 });
    if (tonto) for (let i = 0; i < 4; i++) { const a = t * 5 + i * 1.57; F.gota(px * U + Math.cos(a) * 0.42, 1.75 + Math.sin(a) * 0.05, py * U + Math.sin(a) * 0.42, 0.085, '#ffd84a'); } rotulo(q.q.nome, px, py, 2.15, 21, cor, 1); if (frente2()) desenhoEm(px, py, 2.15, g => { g.rotate(Math.PI); escreve(q.q.nome, 0, 34, 21, cor, 1); });
  }
  for (const p of grao) FX.grao.push({ x: p.x * U, y: 0.1, z: p.y * U, vx: -0.6, vy: 0.9, vz: 0, t: 0, d: 0.35, r: 0.1, c: p.cor, p: 3 }); grao = []; desenhaAneis(); desenhaGraos(); acabaP(dt); limpaTela(); desenhaRotulos(); desenhaLetreiros(); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } porCima2(); desenha({ x: 0, y: 0, z: 0 }, 11);
}
desenhaCorrida = corrida3; void T; void noEcra;
