/* =====================================================================
   JORNADA: os momentos grandes, dentro do próprio mundo.
     - a espada do pai, no primeiro dia;
     - a chegada a cada mundo novo: primeiro vê-se de cima, depois o herói;
     - a apresentação de cada chefe, uma vez por visita;
     - a câmara à volta dele quando um guardião cai;
     - o regresso à aldeia depois de fechar uma fenda: o povo espera-o à
       porta e a terra ganha cor numa onda (uOnda em formas.js);
     - a armadura nova, nos níveis 7, 15 e 30.
   Tudo se pode saltar, nada muda as regras: as cenas são de cena3.js.
   ===================================================================== */
import { T, G, TAU, lim, lerp, suave, passa } from './base.js';
import { CAM, ECRA, plano, largaPlano } from './motor3.js';
import { U } from './chao.js';
import { LUZES, FORMAS } from './formas.js';
import { FX, grao3 } from './efeitos3.js';
import { CENA, cena, podeCena } from './cena3.js';
import { TUNEL } from './tunel3.js';
import { EST } from './estrada3.js';
import { brilho } from './cinema3.js';
import { PAT9, posa9, pessoa3, CAIDOS } from './vivos.js';
import { rasgao3 } from './coisas3.js';
import { GENTE as G3 } from './gente.js';
import { vidro } from './fila.js';
import { FIM9, estorva } from './vista.js';

const H = (x, y) => FX.H(x, y), CORES9 = ['#ffd23c', '#ff5a8f', '#5fd0ff', '#8fe05a', '#ffffff'], solo = () => estado === 'jogo' && !DOIS && !!M, vez9 = n => Math.random() < n;
/* o jogo só com um: nem a dois no mesmo aparelho, nem em dois aparelhos */
const sozinho = () => solo() && !(REDE && REDE.sala);
export const NOMES_P = ['', 'Armadura de Couro', 'Armadura de Ferro', 'Armadura de Ouro'];
const NOMES_V = ['', 'Uma fenda fechada!', 'Duas fendas fechadas!', 'Três fendas fechadas!', 'Quatro fendas fechadas!', 'Cinco fendas fechadas!', 'Seis fendas fechadas!', 'Sete fendas fechadas!'];

/* de que lado fica a câmara mais livre: fn(lado, f) é o caminho dela, em metros, e (x, z) o que ela olha. Também conta as árvores e as pedras da beira */
export const lado9 = (x, z, fn, foge = [], lados = [1, -1]) => { const beira = (M.fixos || []).filter(o => o.tipo === 'orla' && Math.hypot(o.x - x / U, o.y - z / U) < 460); let m = 1, b = 1e9; for (const s of lados) { let c = 0; for (const f of [0, 0.3, 0.6, 1]) { const p = fn(s, f), cx = p[0] / U, cy = p[2] / U, dx = x / U - cx, dy = z / U - cy, l2 = dx * dx + dy * dy || 1; c += estorva(cx, cy, x / U, z / U, foge); for (const o of beira) { const t = lim(((o.x - cx) * dx + (o.y - 16 - cy) * dy) / l2, 0, 0.9), d = Math.hypot(o.x - cx - dx * t, o.y - 16 - cy - dy * t); if (d < 58) c += 58 - d; } } if (c < b - 2) { b = c; m = s; } } return m; };

/* ---------- A espada do pai ---------- */
let espadaV = 0; { const t0 = treino; treino = () => { if (espadaV || !J.espada || J.feitos.treino || !podeCena() || J.tempo > 600) { t0(); return; } espadaV = 1; const L = M.luis, x = L.x * U, z = L.y * U, y = H(L.x, L.y), a = Math.atan2(L.dx || 0, L.dy || 1), de9 = (s, f) => [x + Math.sin(a + s * lerp(0.75, 0.15, f)) * lerp(3.4, 2.7, f), y + lerp(0.42, 0.7, f), z + Math.cos(a + s * lerp(0.75, 0.15, f)) * lerp(3.4, 2.7, f)], la = lado9(x, z, de9);
  cena([{ s: 3.4, corta: 1, de: f => de9(la, f), para: f => [x, y + lerp(1.0, 1.4, f), z], fov: 56, r: 1.3, tit: 'A Espada do Pai', sub: 'A chamada', som: 'evolui', heroi: () => ({ levanta: lim(CENA.t * 1.4, 0.01, 1), humor: 'feliz' }), pinta: (f, t) => { const k = passa(0.12, 0.3, f); if (k > 0) brilho(x + Math.sin(a) * 0.05, y + 2.35, z + Math.cos(a) * 0.1, 0.95 * k + Math.sin(t * 6) * 0.05, '#ffe9a0', 0.55 * k); }, passa: (f, dt) => { if (f > 0.15 && vez9(dt * 26)) grao3(x + (Math.random() - 0.5) * 1.1, y + 1.4 + Math.random() * 1.2, z + (Math.random() - 0.5) * 1.1, 0.7, 0.9, 0.045, '#ffe9a0', -0.2); } }], { corte: 1, fim: t0 }); }; }

/* ---------- Um mundo novo ---------- */
let UD = null; { const d0 = dica; dica = (txt, s, ...r) => { UD = [txt, s, ...r]; d0(txt, s, ...r); }; }
/* a câmara nunca fica dentro do chão */
export const acima = (p, h = 0.7) => { const y = H(p[0] / U, p[2] / U) + h; if (p[1] < y) p[1] = y; return p; };
export function cenaMundo(i) {
  const L = M.luis, alvo = M.guarda || M.toca || M.brechas[M.brechas.length - 1]; if (!alvo) return; const Bx = alvo.x * U, Bz = alvo.y * U, By = H(alvo.x, alvo.y), Sx = L.x * U, Sz = L.y * U, Sy = H(L.x, L.y), dx = Sx - Bx, dz = Sz - Bz, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d, an = Math.atan2(ux, uz), al = ECRA.alto, R = al ? 12.5 : 10, gr = lim((alvo.r || 30) * U * 1.7, 0.8, 3.4), dica9 = UD, n = CAP_DA_FENDA[i], m9 = M;
  const orb = (a, r, h) => acima([Bx + Math.sin(a) * r, By + h, Bz + Math.cos(a) * r], 1.4), chega9 = (s, f) => [Sx - ux * lerp(4.2, 3.2, f) + s * uz * lerp(1.4, 1.0, f), Sy + lerp(1.5, 1.0, f), Sz - uz * lerp(4.2, 3.2, f) - s * ux * lerp(1.4, 1.0, f)], la = lado9(Sx, Sz, chega9, [], [1, -1, 0.3, -0.3, 1.9, -1.9]), lb = lado9(Bx, Bz, (s, f) => orb(an + s * lerp(1.25, 0.28, f), R, 5), [alvo]);
  cena([
    { s: 0.15, corta: 1, de: () => orb(an + lb * 1.25, R * 1.15, 6.6), para: () => [Bx, By + gr, Bz], fov: 58, r: 0, longe: 70, espera: () => TUNEL.t < TUNEL.dura * 0.86 },
    { s: 3.3, corta: 1, linear: 1, de: f => orb(an + lb * lerp(1.25, 0.28, suave(f)), R * lerp(1.15, 0.92, f), lerp(6.6, 4.2, f)), para: () => [Bx, By + gr * 0.9, Bz], fov: 58, r: 0, longe: 70, tit: FENDAS[i].nome, sub: n ? `Capítulo ${n}` : '', som: 'ruge' },
    { s: 3.0, corta: 1, linear: 1, de: f => { const q = suave(f), e = q * q * (3 - 2 * q); return acima([lerp(Bx - ux * 3, Sx - ux * 4.2 + la * uz * 1.4, e), lerp(By + 9.5, Sy + 1.5, e), lerp(Bz - uz * 3, Sz - uz * 4.2 - la * ux * 1.4, e)], 0.9); }, para: () => [Sx, Sy + 1.12, Sz], fov: f => lerp(46, 50, f), r: f => (f > 0.62 ? 1.3 : 0), longe: 84 },
    { s: 1.5, de: f => chega9(la, f), para: () => [Sx, Sy + 1.12, Sz], fov: 50, r: 1.3, faz: () => { L.dx = -ux; L.dy = -uz; Som.toca('espada'); }, heroi: () => ({ prepara: 0.45 + 0.15 * Math.sin(relogio * 5), humor: 'raiva' }) },
  ], { corte: 1, fim: () => { if (M !== m9) return; CAM.yaw = an; if (dica9) dica(...dica9); } });
}
{ const e0 = entraFenda; entraFenda = i => { const nova = !J.feitos['mundo' + i]; e0(i); if (!nova || !sozinho() || M.passeio || CENA.on) return; J.feitos['mundo' + i] = 1; guarda(); if (!conversa && !M.parado) cenaMundo(i); }; }

/* ---------- O chefe ---------- */
const VISTOS = new WeakMap(); { const c0 = REACOES.chefe; REACOES.chefe = ev => {
  const m = ev && ev.m, vi = M && (VISTOS.get(M) || VISTOS.set(M, new Set()).get(M)), k = m && (m.nome || m.esp); if (!m || !sozinho() || conversa || enigma || CENA.on || M.raide || M.parado || !document.getElementById('fundo').hidden || vi.has(k)) { c0(ev); return; } vi.add(k); Som.toca('ruge'); Som.musica('luta'); largaTudo(); calaDica();
  const L = M.luis, ax = () => m.x * U, az = () => m.y * U, y0 = () => H(m.x, m.y), dx = L.x - m.x, dy = L.y - m.y, n = Math.hypot(dx, dy) || 1, ux = dx / n, uz = dy / n, alt = lim(m.r * U * 2.5, 1.5, 4.6), at = ECRA.alto ? 1.25 : 1, m9 = M; L.dx = -ux; L.dy = -uz; m.ox = ux; m.oy = uz;
  const n9 = n * U, longe9 = q0 => (q0 > n9 - 1.2 && q0 < n9 + 2.1 ? n9 + 2.1 - q0 : 0), l9 = ECRA.alto ? 1 : 1.7, e1 = longe9((alt * 1.45 + 1.5) * at), e2 = longe9((alt * 1.5 + 1.15) * at); /* se a câmara ficasse em cima da cabeça dele, recua */
  const p1 = (s, f) => { const q = lerp(alt * 1.7 + 2.0, alt * 1.45 + 1.5, f) * at + e1, l = s * lerp(1.6, 0.9, f) * l9; return acima([ax() + ux * q + uz * l, y0() + lerp(0.5, 0.75, f) + alt * 0.12, az() + uz * q - ux * l], 0.35); }, p2 = (s, f) => { const q = (alt * 1.5 + 1.5 - f * 0.35) * at + e2, l = s * 0.8 * l9; return acima([ax() + ux * q - uz * l, y0() + alt * 0.42, az() + uz * q + ux * l], 0.35); }, p3 = (s, f) => { const q = lerp(3.4, 2.7, f), l = s * 0.85; return acima([L.x * U - ux * q - uz * l, H(L.x, L.y) + 0.72, L.y * U - uz * q + ux * l], 0.35); }, l1 = lado9(ax(), az(), p1, [m]), l2 = lado9(ax(), az(), p2, [m]), l3 = lado9(L.x * U, L.y * U, p3, [m]);
  cena([
    { s: 1.35, corta: 1, de: f => p1(l1, f), para: () => [ax(), y0() + alt * 0.62, az()], fov: 54, r: 0, bicho: q => (q === m ? { prepara: suave(CENA.f), humor: 'raiva' } : null) },
    { s: 1.75, corta: 1, de: f => p2(l2, f), para: () => [ax(), y0() + alt * ((ECRA.alto ? 0.66 : 0.84) + (m.esp === 'dragaoG' ? 0.16 : 0)), az()], fov: f => lerp(60, 52, suave(f)), r: 0, tit: Maius(nomeDe(m)), sub: `Nível ${m.nivel}`, mudo: 1, som: 'ruge', bicho: q => (q === m ? { prepara: CENA.f < 0.6 ? 1 : lerp(1, 0, passa(0.6, 0.85, CENA.f)), fala: CENA.f < 0.7, humor: 'raiva' } : null), passa: () => { if (CENA.f < 0.55) treme(3.5); } },
    { s: 1.05, corta: 1, de: f => p3(l3, f), para: () => [L.x * U, H(L.x, L.y) + 1.12, L.y * U], fov: 50, r: 0.8, heroi: () => ({ prepara: 0.6, humor: 'raiva' }), som: 'espada' },
  ], { corte: 1, fim: () => { if (M !== m9) return; CAM.yaw = Math.atan2(ux, uz); L.invul = Math.max(L.invul || 0, 1.2); if (m.cd !== undefined) m.cd = Math.max(m.cd, 0.9); } });
}; }

/* ---------- O guardião caiu: a câmara dá a volta ao vencedor ---------- */
const FEC = { f: null, a: 0, s: 1 }; export function camaraFecho(dt) {
  if (!fecho || estado !== 'jogo' || !M || conversa || !sozinho()) { if (FEC.f) { FEC.f = null; if (CAM.cena) largaPlano(0.8); } return false; } const L = M.luis, x = L.x * U, z = L.y * U, y = H(L.x, L.y), t = fecho.t; if (FEC.f !== fecho) { FEC.f = fecho; FEC.a = CAM.yaw; FEC.s = lado9(x, z, (s, f) => [x + Math.sin(FEC.a + s * f * 1.9) * 5.4, 0, z + Math.cos(FEC.a + s * f * 1.9) * 5.4]); posa9(3.2); } const k = G.calmo ? 1 : suave(lim(t / 2.4, 0, 1)), a = FEC.a + FEC.s * k * 1.9, R = lerp(ECRA.alto ? 7.6 : 6.4, ECRA.alto ? 4.1 : 3.4, k);
  plano(acima([x + Math.sin(a) * R, y + lerp(2.6, 0.75, k), z + Math.cos(a) * R], 0.5), [x, y + lerp(1.0, 1.35, k), z], 0, dt, 56); CAM.corte = 0; CAM.x = x; CAM.y = y + 1; CAM.z = z; return true;
}

/* ---------- O regresso: o povo à espera e a terra a ganhar cor ---------- */
const ONDA = LUZES.uOnda.value; let adia = null; export function cenaVolta(n, depois) {
  const L = M.luis, m9 = M, Pt = PORTAS.S, L0 = { x: Pt.x, y: Pt.y + 22 }, ux = 0, uy = -1, a0 = Math.PI, gente9 = M.gente.filter(p => !p.fora).slice(0, 10), antes = gente9.map(p => [p, p.x, p.y, p.anda, p.vira]), P0 = [Pt.x * U, (Pt.y + 22) * U], y0 = H(L0.x, L0.y - 60); L.x = L0.x; L.y = L0.y; L.dx = ux; L.dy = uy; CAM.yaw = 0;
  /* duas filas de gente, com o caminho livre no meio */
  gente9.forEach((p, k) => { const s = k % 2 ? 1 : -1, f = 26 + Math.floor(k / 2) * 27, l = 44 + (k % 3) * 8; p.x = L0.x + ux * f - uy * s * l; p.y = L0.y + uy * f + ux * s * l; p.anda = 0; }); ONDA.set(P0[0], P0[1], 0.2, 1);
  const pos = f => [L0.x + ux * f, L0.y + uy * f], ergue = 140, conf = (dt, alt) => { for (let i = 0; i < 2; i++) if (vez9(dt * 34)) { const q = pos(40 + Math.random() * 90); grao3(q[0] * U + (Math.random() - 0.5) * 5, H(q[0], q[1]) + alt + Math.random() * 1.4, q[1] * U + (Math.random() - 0.5) * 5, -0.4, 1.9, 0.05, CORES9[Math.floor(Math.random() * 5)], 0.9); } }, D = ECRA.alto ? 1.3 : 1, ult = (s, f) => { const a = a0 + s * lerp(-0.7, 0.35, suave(f)), r = lerp(5.4, 4.2, f) * (ECRA.alto ? 1.1 : 1), q = pos(ergue); return acima([q[0] * U + Math.sin(a) * r, H(q[0], q[1]) + lerp(0.75, 1.1, f), q[1] * U + Math.cos(a) * r], 0.5); }, lu = (q => lado9(q[0] * U, q[1] * U, ult, gente9))(pos(ergue));
  cena([
    { s: 0.1, corta: 1, de: () => [P0[0] + ux * 7.2, y0 + 1.1, P0[1] + uy * 7.2], para: () => [P0[0], y0 + 1.0, P0[1]], fov: 54, r: 0, espera: () => TUNEL.t < TUNEL.dura * 0.86 },
    { s: 3.1, corta: 1, linear: 1, de: f => { const q = 7.2 + f * 1.2; return acima([P0[0] + ux * q - uy * 0.9, y0 + lerp(0.8, 1.25, f), P0[1] + uy * q + ux * 0.9], 0.5); }, para: () => [L.x * U, H(L.x, L.y) + 1.05, L.y * U], fov: 54, r: 0, som: 'festa', passa: (f, dt) => { const q = pos(ergue * suave(lim(f * 1.08, 0, 1))); L.x = q[0]; L.y = q[1]; conf(dt, 3); }, pinta: (f, t) => brilho(P0[0] - ux * 1.2, y0 + 1.5, P0[1] - uy * 1.2, 4.4 * (1 - f * 0.6) + Math.sin(t * 5) * 0.1, '#ffd0e4', 0.8 * (1 - f)) },
    { s: 4.2, corta: 1, linear: 1, de: f => { const a = a0 + lerp(2.75, 2.2, f), r = lerp(19, 27, f) * D; return [P0[0] * 0.55 + Math.sin(a) * r, lerp(14, 20, f) * D, P0[1] * 0.55 + Math.cos(a) * r]; }, para: f => [P0[0] * lerp(0.62, 0.22, f), 0, P0[1] * lerp(0.62, 0.22, f)], fov: 56, r: 0, longe: 84, tit: NOMES_V[n] || 'Mais uma fenda fechada!', sub: 'A terra acordou', som: 'grande', passa: f => { ONDA.z = 0.2 + suave(f * 0.98) * 46; } },
    { s: 2.6, corta: 1, faz: () => { ONDA.w = 0; }, sempre: () => { ONDA.w = 0; }, de: f => ult(lu, f), para: () => [L.x * U, H(L.x, L.y) + 1.2, L.y * U], fov: 52, r: 1.1, heroi: () => ({ levanta: 1, humor: 'feliz' }), passa: (f, dt) => conf(dt, 2.6) },
  ], { corte: 1, gente: o => { const k = gente9.indexOf(o); return k < 0 ? null : k % 3 === 0 ? { festa: 1, humor: 'feliz' } : k % 3 === 1 ? { palmas: 1, humor: 'feliz' } : { acena: 1, humor: 'feliz' }; }, fim: () => { ONDA.w = 0; if (M === m9) { for (const [p, x, y, an, v] of antes) Object.assign(p, { x, y, anda: an, vira: v }); const q = pos(ergue); L.x = q[0]; L.y = q[1]; } if (depois) depois(); } });
}
{ const e0 = escolhePoderes; escolhePoderes = d => { if (adia) { adia.f = () => e0(d); return; } e0(d); }; const v0 = vaiVila; vaiVila = (...r) => {
  const n = J && J.fechadas, veio = !!M && M.i >= 0 && !M.passeio; if (J && J.feitos && J.feitos.festa9 === undefined) J.feitos.festa9 = veio && n ? n - 1 : n || 0; const sim = J && J.feitos && J.heroi && veio && sozinho() && n > J.feitos.festa9 && n < 8; if (!sim) { v0(...r); return; } adia = { f: null }; ONDA.w = 0; try { v0(...r); } finally { const a = adia; adia = null; const segue9 = () => { if (a.f) a.f(); };
    if (estado === 'jogo' && M && M.i < 0 && !M.academia && !M.lugar && !conversa && !M.parado && !EST.on && a.f) { J.feitos.festa9 = n; guarda(); cenaVolta(n, segue9); } else segue9(); } }; }

/* ---------- A armadura nova ---------- */
export function cenaArmadura(p) {
  const L = M.luis, x = L.x * U, z = L.y * U, y = H(L.x, L.y), a = CAM.yaw, al = ECRA.alto ? 1.15 : 1, m9 = M; L.dx = Math.sin(a); L.dy = Math.cos(a); const muda9 = () => { PAT9.v = undefined; J.feitos.pat9 = p; guarda(); }, junta9 = (dt, n) => { for (let i = 0; i < 3; i++) if (vez9(dt * n)) { const q = Math.random() * TAU, r = 2.2 + Math.random(); grao3(x + Math.cos(q) * r, y + 0.2 + Math.random() * 2.2, z + Math.sin(q) * r, 0.5, 0.55, 0.06, ['#ffe27a', '#ffffff', '#ffc24a'][i], -1); } }, a1 = (s, f) => { const q = a + s * lerp(0.9, 0.3, suave(f)), r = lerp(5.4, 4.3, f) * al; return acima([x + Math.sin(q) * r, y + lerp(1.7, 0.9, f), z + Math.cos(q) * r], 0.4); }, a2 = (s, f) => { const q = a + s * lerp(-0.55, 0.5, suave(f)), r = lerp(3.1, 4.1, suave(f)) * al; return acima([x + Math.sin(q) * r, y + lerp(0.38, 0.85, f), z + Math.cos(q) * r], 0.3); }, l1 = lado9(x, z, a1), l2 = lado9(x, z, a2);
  cena([
    { s: 1.9, corta: 1, de: f => a1(l1, f), para: () => [x, y + 0.95, z], fov: 54, r: 1.2, som: 'p_sopro', heroi: () => ({ ajoelha: 1, humor: 'calmo' }), passa: (f, dt) => junta9(dt, 20 + f * 60), pinta: (f, t) => { brilho(x, y + 0.9, z, 0.8 + f * 2.6 + Math.sin(t * 9) * 0.1, '#ffd76a', 0.35 + f * 0.6); for (let i = 0; i < 3; i++) { const q = t * 5 + i * TAU / 3, r = lerp(1.5, 0.75, f); FX.F.sopa.arco(x, y + 0.25 + i * 0.6 + f * 0.3, z, r - 0.05, r + 0.05, q, 0, 2.2, 0, '#ffe9a0', 0.1 + f * 0.8, 0, 16); } } },
    { s: 3.2, corta: 1, faz: () => { muda9(); clareia(1.25, '#fff6d8'); treme(9); Som.toca('evolui'); Som.toca('grande'); for (let i = 0; i < 46; i++) { const q = Math.random() * TAU; FX.grao.push({ x, y: y + 0.9, z, vx: Math.cos(q) * (2 + Math.random() * 3.4), vy: 1 + Math.random() * 3.2, vz: Math.sin(q) * (2 + Math.random() * 3.4), t: 0, d: 0.7 + Math.random() * 0.5, r: 0.06 + Math.random() * 0.05, c: CORES9[i % 5 ? 0 : 4], p: 5 }); } }, sempre: () => muda9(), de: f => a2(l2, f), para: f => [x, y + lerp(1.25, 1.1, f), z], fov: 54, r: 1.2, tit: NOMES_P[p], sub: 'A tua força cresceu', heroi: () => ({ levanta: 1, humor: 'feliz' }), pinta: (f, t) => { brilho(x, y + 1.0, z - 0.2, 3.0 * (1 - f * 0.45) + Math.sin(t * 5) * 0.08, '#ffe08a', 0.6 * (1 - f * 0.6)); if (f < 0.35) { const r = f / 0.35 * 4.2; FX.F.sopa.arco(x, y + 0.08, z, Math.max(0, r - 0.35), r, 0, 0, TAU, 0, '#fff3c0', 0.9 * (1 - f / 0.35), 0.9 * (1 - f / 0.35), 36); } } },
  ], { fim: () => { if (M === m9) muda9(); } });
}
/* ---------- As cenas do livro: o que antes só se dizia (capítulos 10, 23, 26 e 30) ----------
   Cada plano tem d = segundos a sério; q é o tempo da história, que pára à espera da voz. As frases são as do livro: aqui não há nenhuma nova.
   ator() traz para a cena quem não está no mundo: p = [x, altura, z] em metros. */
const CARA9 = { pele: '#c98a5e', pele2: '#a96f48', cabelo: '#1c1626', brilho: '#3a2f52', sobr: '#0c0814', semCapa: 1, coroa: 0, arma: null, extra: null };
export const poeCaras = () => { if (G3.condeF) return; G3.condeF = { ...G3.conde, ...CARA9, estilo: 'madeixa', madeixa: '#2fb8a8', alto: 1.2 }; G3.baraoF = { ...G3.barao, ...CARA9, estilo: 'crespo', bigode: '#1c1626', lenco: '#2f7fe0', avental: '#f3e2c4', alto: 1.24 }; G3.rainha9 = { nome: '', estilo: 'capuz', sombra: '#0c0614', roupa: '#3a1f5c', roupa2: '#1a0e2c', pele: '#0c0614', luva: '#0c0614', saia: 1, coroa: 1, cinto: '#c9a0ff', alto: 1.3 }; };
export const ator = (V, o, quem, s) => pessoa3(V, o, quem, { anda: 0, kr: 14, ...s, x: s.p[0] / U, y: s.p[2] / U, alto: s.p[1] });
const PENA9 = m => m.esf(0, 0, 0, [0.09, 0.02, 0.3], ['#1c1626', '#4a3f66']).cil(0, 0.01, 0.26, 0.014, 0.34, '#8a82a0', { r: [Math.PI / 2, 0, 0], s: 5 }), OURO9 = m => m.esf(0, 0, 0, [0.09, 0.02, 0.3], ['#e8b040', '#fff0b0'], { luz: 0.5 });
const pena9 = (x, y, z, t, i, e = 1, ouro) => FX.F.usa(ouro ? 'k.penaO' : 'k.pena', ouro ? OURO9 : PENA9, x, y, z, i * 2.4 + t * 1.3, e, { rx: Math.sin(t * 2.1 + i) * 0.8, rz: Math.cos(t * 1.7 + i * 2) * 0.6, tinta: 0.012, sombra: false });
export const heroi9 = (x, z, dx, dz) => { const L = M.luis; L.x = x / U; L.y = z / U; L.vx = L.vy = 0; const n = Math.hypot(dx, dz) || 1; L.dx = dx / n; L.dy = dz / n; }; export const mix9 = (a, b, f) => a.map((v, i) => lerp(v, b[i], f)), h9 = (x, z) => H(x / U, z / U);
let ONDE9 = null, Q0 = 0, QD = 1; export const q9 = () => Q0 + CENA.f * QD;
/* a frase fica até a voz acabar, ou o tempo de a ler (a cena nunca espera mais de 5 segundos: cena3.js) */
export const lida9 = txt => { const n = txt.split(/\s+/).length; return () => (Voz.auto ? Voz.aLer === 3 || CENA.t < 0.9 : CENA.t < 0.9 + n * 0.3); };
export function filme9(l, fim) {
  let q = 0; const L = M.luis, m9 = M, antes = ONDE9 || [L.x, L.y, L.dx, L.dy, 0]; poeCaras(); cena(l.map(p => { const q0 = q, d = p.d, faz = p.faz; q += d; return { corta: 1, r: 0, ...p, s: d / 0.66, ...(p.leg && !p.espera ? { espera: lida9(p.leg) } : {}), faz: () => { Q0 = q0; QD = d; if (faz) faz(); } }; }), { corte: 1, fim: () => { L.alt = 0; LUZES.uOnda.value.w = 0; if (M === m9) [L.x, L.y, L.dx, L.dy, L.alt] = antes; if (fim) fim(); } });
}
/* limpa o campo de luta: só fica quem a cena chama */
export const limpo9 = () => { CAIDOS.limpa = 1; M.monstros = []; M.amigos = []; M.anel = null; M.peleja = null; M.tiros = []; M.marcas = []; M.ondas = []; M.pessoas = []; };
export const LIVRO9 = {
  /* 23. O Conde leva a Inês, e ela pisca o olho. f = as frases: [quem, texto] */
  leva(f, fim) {
    limpo9(); heroi9(-0.55, 1.3, 0.35, 1); const I = {}, K = {}, y0 = h9(0.8, 0.9), A = [0.8, y0, 0.9], L = M.luis;
    const conde = t => (t < 1.3 ? [-3 + t, 9, -7] : t < 2.5 ? mix9([-2.6, 8.5, -7], [0.85, y0 + 0.7, 0.35], Math.pow((t - 1.3) / 1.2, 1.6)) : t < 2.85 ? [0.85, y0 + 0.7, 0.35] : mix9([0.85, y0 + 0.7, 0.35], [3.4, 7.2, -6.5], Math.pow((t - 2.85) / 2.6, 1.5))), ines = t => (t < 2.7 ? A : (k => [k[0] + 0.1, k[1] - 0.62, k[2] + 0.42])(conde(t)));
    const pinta = (g, t, dt, V) => { const q = q9(), k = conde(q), i = ines(q); if (q < 1.3) FX.F.sombra(-2.5 + q * 3.4, y0, 2.2 - q * 1.4, 1.1, 0.35); ator(V, K, 'conde', { p: k, rumo: q < 2.85 ? 0.5 : 2.2, ar: 1, vy: -3, humor: 'raiva', armado: 0 });
      const v = ator(V, I, 'princesa', { p: i, rumo: q < 2.7 ? -0.25 : 0.1, humor: q < 1.2 ? 'feliz' : q < 2.7 ? 'medo' : 'feliz', acena: q > 3.1 && q < 4.2 ? 1 : 0, ar: q > 2.8 ? 1 : 0, vy: 1 }), pisca = CENA.k === 3 && CENA.t > 0.45 && CENA.t < 1.15; if (v && pisca) { const w = v.b.ossos.olhos.localToWorld(new T.Vector3(-0.135, 0, 0.318)); FX.F.usa('k.palpebra', m => m.esf(0, 0, 0, [0.1, 0.115, 0.055], '#ecb992', { fino: 1 }).cx(0, -0.03, 0.05, 0.15, 0.022, 0.02, '#1c1320', { fino: 1 }), w.x, w.y, w.z, v.b.rotation.y, 0.93, { tinta: 0, sombra: false }); brilho(w.x - 0.16, w.y + 0.14, w.z + 0.1, 0.16, '#ffffff', 0.95); }
      for (let j = 0; j < 26; j++) { const e = (CENA.tt * 0.32 + j * 0.137) % 1, a = j * 2.4; pena9(Math.cos(a) * (0.6 + j % 5 * 0.7) + 0.5, y0 + lerp(5.5, 0.05, e), Math.sin(a) * (0.6 + j % 4 * 0.6) - 0.2, CENA.tt, j); }
      if (q > 5.1) { const e = passa(5.1, 5.75, q), yb = y0 + 0.16 + Math.max(0, 3.4 * (1 - e * e)) + (q > 5.75 ? Math.abs(Math.sin((q - 5.75) * 9)) * 0.22 * Math.max(0, 1 - (q - 5.75) * 2) : 0); FX.F.usa('k.pocao', m => m.esf(0, 0, 0, 0.15, ['#2f9a52', '#9dffb0'], { luz: 0.7 }).cil(0, 0.17, 0, 0.055, 0.16, '#d6ffe0', { s: 8, luz: 0.4 }).cil(0, 0.27, 0, 0.07, 0.06, '#8a5a3c', { s: 8 }), 0.35, yb, 1.95, 0.3, 1, { rz: 0.35 * (1 - e), tinta: 0.02 }); brilho(0.35, yb, 2.0, 0.62 + Math.sin(t * 7) * 0.06, '#6dff9a', 0.6); } };
    filme9([
      { d: 1.3, fov: 46, de: f => acima([lerp(-0.7, -0.4, f), y0 + 1.0, lerp(5.9, 5.6, f)], 0.3), para: f => [0.1, y0 + lerp(1.0, 1.3, f), 1.0], heroi: () => ({ humor: 'feliz', festa: q9() < 0.8 ? 1 : 0 }), pinta },
      { d: 1.2, fov: 58, som: 'p_vento', de: () => acima([0.1, y0 + 0.5, 4.7], 0.3), para: f => mix9([-1.6, 5.2, -4], [0.6, y0 + 1.5, 0.4], suave(f)), heroi: () => ({ humor: 'medo' }), pinta },
      { d: 1.75, fov: 56, som: 'rugeD', leg: f[0][1], q: f[0][0], de: f => acima([lerp(-3.1, -2.2, f), y0 + lerp(1.0, 0.7, f), lerp(4.6, 4.1, f)], 0.3), para: f => { const k = conde(q9()); return [k[0] * 0.55 + 0.1, y0 + lerp(1.0, 1.9, f), 0.3]; }, heroi: () => (L.alt > 0 ? { ar: 1, vy: 2.6 } : q9() < 3.5 ? { anda: 1.1 } : { aponta: 1, humor: 'medo' }), passa: f => { const g = passa(0.2, 0.62, f), q = q9(); heroi9(lerp(-0.55, 1.05, g), lerp(1.3, 0.75, g), 1, -0.35); L.alt = q > 3.5 ? Math.max(0, Math.sin(passa(3.5, 4.25, q) * Math.PI)) * 1.05 / U : 0; if (L.alt < 0.01) L.alt = 0; }, pinta },
      { d: 1.15, fov: 30, de: () => { const i = ines(q9()); return [i[0] + 0.25, i[1] + 1.15, i[2] + 2.5]; }, para: () => { const i = ines(q9()); return [i[0], i[1] + 1.12, i[2]]; }, leg: f[1][1], q: f[1][0], som: 'tlim', faz: () => { L.alt = 0; }, pinta },
      { d: 1.9, fov: 44, de: f => acima([lerp(0.7, 0.55, f), y0 + 0.6, lerp(5.4, 5.0, f)], 0.2), para: () => [0.0, y0 + 0.62, 1.6], faz: () => heroi9(-0.5, 1.5, 1, 0.5), heroi: () => (q9() > 5.9 ? { ajoelha: 1, humor: 'feliz' } : { humor: 'medo' }), pinta },
    ], fim);
  },
  /* 26. A cópia parte-se em penas: é a criança que lhe toca */
  copia(f, fim) {
    limpo9(); heroi9(-0.6, 0.5, 0.45, 1); const K = {}, y0 = h9(0, 0.5), N = Array.from({ length: 84 }, (_, i) => { const a = i * 2.399, e = (i % 7) / 7 * 1.5 - 0.25; return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e), 1.2 + (i % 5) * 0.55, 0.25 + (i % 9) * 0.15]; });
    const pinta = (g, t, dt, V) => { const q = q9(); if (q < 2.55) { const tr = q > 1.7 ? Math.sin(t * 70) * 0.03 * Math.min(1, (q - 1.7) * 2) : 0; ator(V, K, 'copia', { p: [0.6 + tr, y0, 0.5], rumo: -0.42, acena: q > 0.55 && q < 1.3 ? 1 : 0, levanta: 0, tonto: q > 1.5 ? 1 : 0, humor: q > 1.5 ? 'medo' : 'calmo' }); if (q > 1.75) { const S = FX.F.sopa, n = passa(1.75, 2.45, q), P = [[0.5, 1.5], [0.68, 1.28], [0.5, 1.06], [0.74, 0.8], [0.52, 0.55], [0.66, 0.3]]; for (let i = 1; i < 1 + 5 * n; i++) { S.risca(P[i - 1][0], y0 + P[i - 1][1], 0.98, P[i][0], y0 + P[i][1], 1.0, 0.06, '#1c1320', 1); S.risca(P[i - 1][0], y0 + P[i - 1][1], 1.0, P[i][0], y0 + P[i][1], 1.02, 0.026, '#ff5ad0', 1); } brilho(0.6, y0 + 0.9, 0.9, 1.2 * n, '#c05aff', 0.5 * n); } }
      else for (const [i, [x, y, z, v, h]] of N.entries()) { const e = q - 2.55, d = v * (1 - Math.exp(-e * 2.6)) * 0.75, perto = CENA.k === 3, yy = perto ? 0 : y0 + h + 0.35 + y * d + 0.5 * Math.sin(Math.min(1, e) * Math.PI) - Math.max(0, e - 0.5) * 0.7; if (perto && (0.5 + z * d > 0.75 || i % 2)) continue; pena9(0.6 + x * d, Math.max(y0 + 0.05 + i % 4 * 0.02, yy), 0.5 + z * d, yy > y0 + 0.08 ? q * 1.6 : 2, i, 1.2); } if (q > 2.5 && q < 2.9) { const e = (q - 2.5) / 0.4; FX.F.veu(0.6, y0 + 0.9, 0.5, 0.4 + e * 1.9, '#d9a6ff', 0.6 * (1 - e)); }
      if (q > 3.7) { const e = passa(3.7, 4.3, q); FX.F.usa('k.caco', m => m.junta(FORMAS.gema(), [0, 0, 0], [0.34, 0.5, 0.05], ['#0c0816', '#2c1c48'], { luz: 0.3 }), 0.6, y0 + 0.3, 0.62, 0.15, 0.8, { rx: -0.55, rz: 0.4, tinta: 0.025 }); for (const s of [-1, 1]) brilho(0.6 + s * 0.08, y0 + 0.33, 0.72, 0.13 * e, '#ff4ad0', 1, 0.07 * e); brilho(0.6, y0 + 0.35, 0.68, 0.7 * e, '#8a3aff', 0.45); } };
    filme9([
      { d: 1.55, fov: 46, de: f => acima([0, y0 + 1.1, lerp(5.9, 5.3, f)], 0.3), para: () => [0, y0 + 0.92, 0.5], heroi: () => ({ acena: q9() > 0.15 && q9() < 1.0 ? 1 : 0, humor: 'calmo' }), pinta },
      { d: 0.94, fov: 38, som: 'parte', toca: 'Toca aqui!', espera: () => !CENA.tocou, de: f => acima([lerp(0.1, 0.25, f), y0 + 1.1, 4.4], 0.3), para: () => [0.35, y0 + 0.92, 0.5], pinta, heroi: () => ({ aponta: 1, humor: 'raiva' }) },
      { d: 2.6, fov: 54, som: 'p_sopro', leg: f[0][1], q: f[0][0], de: f => acima([lerp(-0.5, -0.9, f), y0 + 0.75, lerp(5.2, 5.8, f)], 0.3), para: f => [0.1, y0 + lerp(1.0, 1.3, f), 0.5], faz: () => { treme(7); Som.toca('bume'); }, heroi: () => ({ dor: q9() < 2.85 ? 1 : 0, humor: q9() < 3.4 ? 'medo' : 'calmo' }), pinta },
      { d: 1.5, fov: 30, som: 'gelo', de: f => acima([0.35, y0 + 0.9, lerp(3.7, 3.3, f)], 0.2), para: () => [0.55, y0 + 0.32, 0.6], pinta },
    ], fim);
  },
  /* 30. Os dois irmãos: cai a máscara, e o abraço */
  irmaos(f, fim) {
    limpo9(); heroi9(-0.95, 0.9, 0.9, -1); const K = {}, B = {}, y0 = h9(0, 0), c0 = [0.35, y0, -0.5];
    const bar = t => (t < 1.5 ? [2.2, y0, 4.9] : t < 2.9 ? mix9([2.0, y0, 4.4], [1.3, y0, 1.5], (t - 1.5) / 1.4) : t < 4.15 ? [1.3, y0, 1.5] : t > 6.1 ? [0.96, y0, -0.3] : mix9([1.3, y0, 1.5], [0.66, y0, -0.28], suave(passa(4.15, 4.75, t)))), con = t => (t < 4.2 ? c0 : t > 6.1 ? [0.0, y0, -0.32] : mix9(c0, [0.28, y0, -0.32], suave(passa(4.2, 4.75, t))));
    const MASC = m => m.esf(0, 0, 0, [0.36, 0.34, 0.3], ['#122c36', '#1f4a56']).cone(0, -0.05, 0.42, 0.17, 0.5, '#f3e6cf', { r: [Math.PI / 2 + 0.22, 0, 0], s: 8 });
    const pinta = (g, t, dt, V) => { const q = q9(), b = bar(q), k = con(q), ab = q > 4.7, nu = q > 2.9, T9 = CENA.tt; ator(V, K, nu ? 'condeF' : 'conde', { p: k, rumo: ab && q < 6.1 ? 1.4 : q < 2.9 ? -0.35 : 0.35, ajoelha: q < 3.5 ? 1 : 0, humor: q < 3.3 ? 'calmo' : q < 4.3 ? 'medo' : 'feliz', abraca: ab && q < 6.1 ? 1 : 0, anda: q > 4.2 && q < 4.7 ? 0.9 : 0, fala: q < 1.5 }); ator(V, B, q > 1.5 && q < 2.9 ? 'baraoB' : 'baraoF', { p: b, rumo: ab ? (q < 6.1 ? -1.4 : -0.2) : Math.atan2(k[0] - b[0], k[2] - b[2]), anda: (q > 1.5 && q < 2.85) ? 0.55 : q > 4.15 && q < 4.7 ? 1 : 0, abraca: ab && q < 6.1 ? 1 : 0, aponta: q > 6.1 ? 1 : 0, humor: q > 4.2 ? 'feliz' : 'calmo' });
      if (q < 4.8) FX.F.usa('k.esp', m => m.cx(0, 0, -0.35, 0.1, 0.03, 0.75, ['#2fb8a8', '#d6fff8'], { luz: 0.3 }).cx(0, 0, 0.06, 0.3, 0.05, 0.07, '#cfd8e2').cil(0, 0, 0.18, 0.03, 0.2, '#1c1320', { r: [Math.PI / 2, 0, 0], s: 6 }), -0.2, y0 + 0.06, 0.15, 0.9, 1, { tinta: 0.02 }); if (nu) FX.F.usa('k.masc', MASC, 0.95, y0 + 0.28, 0.15, 0.5, 0.9, { rx: 0.5, rz: 0.7, tinta: 0.03 });
      for (let i = 0; i < 22; i++) { const e = ab ? (T9 * 0.22 + i * 0.11) % 1 : (T9 * 0.1 + i * 0.137) % 1, a = i * 2.4, r = 1.0 + i % 6 * 0.45, Z = -0.5 + Math.sin(a) * r; if (Z < 1.2) pena9(0.45 + Math.cos(a) * r, y0 + (ab ? lerp(0.1, 4.2, e) : lerp(4, 0.05, e)), Z, T9, i, 1, ab); } if (ab) brilho(0.45, y0 + 1.0, -1.0, 2.2 * passa(4.7, 5.4, q), '#ffd98a', 0.5); if (q > 6.15) FX.F.usa('k.batata', m => m.esf(0, 0, 0, [0.15, 0.11, 0.12], ['#a8743a', '#e3b878']), 0.72, y0 + 0.98, 0.42, 0.4, 1, { tinta: 0.02 }); };
    filme9([
      { d: 1.5, fov: 46, leg: f[0][1], q: f[0][0], de: f => acima([lerp(0.95, 0.8, f), y0 + 1.05, lerp(4.3, 3.9, f)], 0.3), para: () => [-0.05, y0 + 0.78, -0.3], som: 'perde', heroi: () => (q9() < 0.8 ? { prepara: 0.5, humor: 'raiva' } : { humor: 'calmo' }), pinta },
      { d: 1.4, fov: 48, leg: f[1][1], q: f[1][0], de: f => acima([lerp(1.45, 1.3, f), y0 + 1.3, -3.3], 0.3), para: () => [1.1, y0 + 0.95, 1.6], heroi: () => ({ humor: 'calmo' }), faz: () => heroi9(-0.95, 0.9, 0.9, 1), pinta },
      { d: 1.25, fov: 30, de: f => acima([lerp(0.75, 0.65, f), y0 + 1.0, 2.9], 0.3), para: f => [0.38, y0 + lerp(0.85, 1.2, f), -0.5], leg: f[2][1], q: f[2][0], faz: () => heroi9(-1.1, -1.5, 1, 0.9), pinta },
      { d: 1.95, fov: 42, som: 'evolui', de: f => { const a = lerp(-0.4, 0.4, suave(f)); return acima([0.47 + Math.sin(a) * 4.3, y0 + lerp(0.85, 1.3, f), -0.3 + Math.cos(a) * 4.3], 0.3); }, para: () => [0.47, y0 + 1.0, -0.3], heroi: () => ({ palmas: 1, humor: 'feliz' }), pinta },
      { d: 1.2, fov: 36, som: 'tlim', leg: f[3][1], q: f[3][0], de: () => acima([0.5, y0 + 1.1, 4.7], 0.3), para: () => [0.47, y0 + 1.02, -0.3], heroi: () => ({ humor: 'feliz' }), pinta },
    ], fim);
  },
  /* 30. No ninho vazio, o espelho preto acende-se */
  rainha(f, fim) {
    limpo9(); heroi9(0, 6.5, 0, 1); const R = {}, y0 = h9(0, -1.6), O = LUZES.uOnda.value;
    const pinta = (g, t, dt, V) => { const q = q9(), l = passa(1.3, 1.9, q), zq = -2.0, eq = lerp(0.3, 0.92, suave(passa(1.5, 2.9, q))), F = FX.F; F.usa('k.moldura', m => { m.junta(FORMAS.toro(0.13, 7, 26), [0, 1.5, 0], [0.98, 1.42, 1.0], ['#120c1c', '#3a2c52']); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; m.cone(Math.cos(a) * 1.16, 1.5 + Math.sin(a) * 1.62, 0, 0.09, 0.42, i % 2 ? '#1c1626' : '#4a3f66', { r: [0, 0, a - Math.PI / 2], s: 5 }); } m.cx(0, 0.06, 0, 1.5, 0.14, 0.6, '#1c1626'); }, 0, y0, -1.6, 0, 1, { tinta: 0.035 }); F.usa('k.fundo', m => m.cil(0, 1.5, 0, 1.0, 0.05, '#07040c', { r: [Math.PI / 2, 0, 0], s: 30, rz: 1.45, fino: 1 }), 0, y0, -2.35, 0, [1.02, 1.0, 1], { tinta: 0, sombra: false });
      if (l > 0) { brilho(0, y0 + 1.5, -2.25, 1.15 * l, '#8a3aff', 0.6 * l, 1.5 * l); ator(V, R, 'rainha9', { p: [0, y0 + 0.12 + (0.92 - eq) * 0.9, zq], rumo: 0, anda: q < 2.9 ? 0.5 : 0, e: eq, sombra: 0 }); const s = passa(3.0, 3.7, q); if (s > 0) { const y = y0 + 1.33, z = zq + 0.5; F.sopa.arco(0, y + 0.1, z, 0.15, 0.2, 0, Math.PI * 1.5 - 1.15 * s, Math.PI * 1.5 + 1.15 * s, Math.PI / 2, '#f6c8ff', 1, 1, 14); brilho(0, y - 0.03, z, 0.42 * s, '#ff8af0', 0.5); } } F.usa('k.vidro', m => m.cil(0, 1.5, 0, 1.0, 0.02, '#ffffff', { r: [Math.PI / 2, 0, 0], s: 30, rz: 1.45, luz: 1, fino: 1 }), 0, y0, -1.55, 0, 1, { mat: vidro(l > 0.5 ? '#6a3aa8' : '#0c0816', l > 0.5 ? 0.22 : 0.93), tinta: 0, ordem: 4 });
      for (let i = 0; i < 12; i++) pena9(Math.cos(i * 2.4) * (1.3 + i % 4 * 0.5), y0 + 0.05, -0.9 + Math.sin(i * 2.4) * (1.1 + i % 3 * 0.6), 2, i); };
    filme9([
      { d: 0.1, fov: 50, de: () => acima([1.3, y0 + 0.9, 5.2], 0.3), para: () => [0, y0 + 1.35, -1.6], espera: () => TUNEL.t < TUNEL.dura * 0.86, pinta, faz: () => Som.musica(null) },
      { d: 1.3, fov: 50, de: f => acima([lerp(1.3, 0.7, f), y0 + lerp(0.9, 1.1, f), lerp(5.2, 3.9, f)], 0.3), para: () => [0, y0 + 1.35, -1.6], pinta },
      { d: 1.6, fov: 44, som: 'p_tempo', leg: f[0][1], q: f[0][0], espera: () => false, de: f => acima([lerp(0.5, 0.0, f), y0 + 1.3, lerp(3.6, 2.4, suave(f))], 0.3), para: () => [0, y0 + 1.42, -1.6], pinta },
      { d: 1.2, fov: 24, de: () => [0, y0 + 1.42, 1.7], para: () => [0, y0 + 1.42, -2.1], som: 'sino', espera: lida9('1 2 3'), pinta },
      { d: 1.9, fov: 54, som: 'grande', longe: 70, de: f => [lerp(3.0, 4.2, f), y0 + lerp(3.6, 5.2, f), lerp(5.6, 7.4, f)], para: () => [0, y0 + 0.9, -1.4], passa: f => O.set(0, -1.6, lerp(13, 1.5, suave(passa(0.05, 0.8, f))), 1), sempre: () => { O.w = 0; }, pinta },
    ], fim);
  },
  /* 10. O Barão cai na própria fenda, e alguém vê */
  queda(f, fim) {
    const g = M.guarda; if (!g) { if (fim) fim(); return; } CAIDOS.limpa = 1; M.monstros = M.monstros.filter(m => m !== g); g.dorme = false; const gx = g.x * U, gz = g.y * U, y0 = H(g.x, g.y), R = { x: g.x, y: g.y - 1.7 / U }, B = {}, K = {}; heroi9(gx - 0.95, gz + 1.9, 0.3, -1);
    const pinta = (e, t, dt, V) => { const q = q9(), ab = suave(passa(0.35, 1.1, q)) * (1 - passa(3.05, 3.2, q)); if (ab > 0.01) { rasgao3(R, R.x, R.y, 1.75, 0.62, t, ab); brilho(gx, y0 + 1.6, gz - 1.6, 2.6 * ab, '#ff3f8c', 0.6); } const k = Math.pow(passa(1.9, 3.05, q), 2); if (q < 3.05) ator(V, B, 'barao', { p: [gx, y0 + k * 1.1, gz + lerp(0.1, -1.55, Math.max(k, passa(1.2, 1.9, q) * 0.25))], rumo: 0.05, tonto: q < 1.2 ? 1 : 0, aponta: q > 1.3 ? 1 : 0, humor: 'medo', e: Math.max(0.03, 1 - k * 0.96), armado: 0 });
      if (q > 3.0) { const c = passa(3.05, 4.1, q), a = c * 9; FX.F.usa('k.coroa', m => { m.cil(0, 0, 0, 0.2, 0.1, '#ffd23c', { k: 1.12, s: 12 }); for (let i = 0; i < 6; i++) { const z = i / 6 * Math.PI * 2; m.cone(Math.sin(z) * 0.2, 0.1, Math.cos(z) * 0.2, 0.06, 0.15, '#ffd23c', { s: 5 }); } }, gx + lerp(-0.5, 0.35, suave(c)), y0 + 0.2 + Math.abs(Math.sin(c * 8)) * 0.16 * (1 - c), gz + 0.6, a, 1.1, { rx: 1.45 * (1 - c * 0.35), tinta: 0.02 }); }
      if (q > 3.9) { const j = passa(5.2, 5.9, q), px = gx + 1.6 + j * 3, pz = gz - 6.4 - j * 2; ator(V, K, 'conde', { p: [px, y0 + 3.5 + j * 2.5, pz], rumo: -0.25 + j * 1.8, humor: 'triste', ar: j > 0 ? 1 : 0, vy: -3 }); brilho(px, y0 + 4.4, pz - 0.8, 2.6, '#2fb8a8', 0.35); for (let i = 0; i < 9; i++) { const h = (CENA.tt * 0.25 + i * 0.13) % 1; pena9(px - 1.4 + i * 0.34, y0 + 4.6 - h * 3.4, pz + 1.4 + (i % 3) * 0.7, CENA.tt, i, 1.2); } } };
    filme9([
      { d: 1.2, fov: 50, som: 'brecha', leg: f[0][1], q: f[0][0], de: f => acima([gx + lerp(0.9, 0.7, f), y0 + 1.0, gz + lerp(5.2, 4.8, f)], 0.3), para: () => [gx - 0.1, y0 + 1.15, gz - 0.4], heroi: () => ({ humor: 'raiva' }), pinta },
      { d: 1.9, fov: 50, som: 'p_vento', de: f => acima([gx + lerp(4.9, 4.5, f), y0 + 1.1, gz + lerp(1.6, 1.1, f)], 0.3), para: () => [gx, y0 + 1.05, gz + 0.1], heroi: () => (q9() < 1.75 ? { anda: 1.1 } : { aponta: 1, humor: 'medo' }), passa: f => heroi9(gx - 0.05, gz + lerp(1.9, 0.95, passa(0, 0.3, f)), 0.05, -1), faz: () => treme(4), pinta },
      { d: 1.0, fov: 40, som: 'encaixa', leg: f[1][1], q: f[1][0], de: () => acima([gx + 0.3, y0 + 0.5, gz + 3.6], 0.15), para: () => [gx, y0 + 0.4, gz + 0.5], faz: () => { clareia(0.7, '#ff9cc2'); heroi9(gx - 0.75, gz - 0.9, 0.5, 1); }, pinta },
      { d: 1.9, fov: 40, som: 'asa', longe: 60, de: f => acima([gx - 0.6, y0 + 0.9, gz + lerp(1.4, 0.8, f)], 0.3), para: f => [gx + 1.5, y0 + lerp(3.2, 4.1, f), gz - 6.4], heroi: () => ({ humor: 'calmo' }), faz: () => heroi9(gx - 1.2, gz - 1.4, 0.4, -1), pinta },
    ], fim);
  },
};
/* uma cena que falhe nunca pode prender a história: nesse caso diz-se o que se dizia antes */
export const cenaLivro = (nome, frases, fim, semCena) => { if (!LIVRO9[nome] || !sozinho() || CENA.on || conversa) { semCena(); return; } if (window.RITMO3) RITMO3.cala9(); /* nenhum balão antigo por cima da cena */ const n = CENA.n, L = M.luis; ONDE9 = [L.x, L.y, L.dx, L.dy, 0]; /* onde estava antes da cena: volta para lá no fim */ try { LIVRO9[nome](frases, fim); } catch (x) { console.error('cena ' + nome, x); } if (CENA.n === n) semCena(); };
{ const f0 = fala; fala = (l, depois, fundo) => { if (l && l === GUIAO.baraoFim && M && M.i === 3 && estado === 'jogo') { cenaLivro('queda', l, depois, () => f0(l, depois, fundo)); return; } f0(l, depois, fundo); }; }
/* a cada passo do jogo (principal.js): a armadura nova espera por um momento calmo */
let calma9 = 0; export function vigiaJornada(dt) {
  if (!J || !J.feitos || estado !== 'jogo' || !M) return; if (ONDA.w > 0 && !CENA.on) ONDA.w = 0; const p = patamar(); if (J.feitos.pat9 === undefined || J.feitos.pat9 > p) J.feitos.pat9 = p; if (!sozinho()) { PAT9.v = undefined; return; } if (p <= J.feitos.pat9) { PAT9.v = undefined; calma9 = 0; return; }
  PAT9.v = J.feitos.pat9; const L = M.luis; if (!podeCena() || EST.on || M.raide || M.desafio || M.chefe || M.peleja || M.anel || fecho || L.dragao > 0 || L.gigante > 0 || TUNEL.t < TUNEL.dura || M.monstros.some(m => m.alerta && !m.morto && Math.hypot(m.x - L.x, m.y - L.y) < 420)) { calma9 = 0; return; } if ((calma9 += dt) > 0.9) { calma9 = 0; cenaArmadura(p); }
}
window.TEXTOS3 = (window.TEXTOS3 || []).concat([['A chamada.', ''], ['A Espada do Pai.', ''], ['A Espada do Pai', ''], ['A terra acordou', ''], ['A tua força cresceu', '']], NOMES_P.slice(1).map(t => [t, '']), NOMES_V.slice(1).map(t => [t, '']), [['Mais uma fenda fechada!', '']], FENDAS.map(f => [f.nome, ''])); FIM9.f = camaraFecho; window.JORNADA3 = { cenaLivro, LIVRO9, cenaMundo, cenaVolta, cenaArmadura, ONDA };
