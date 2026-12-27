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
import { G, TAU, lim, lerp, suave, passa } from './base.js';
import { CAM, ECRA, plano, largaPlano } from './motor3.js';
import { U } from './chao.js';
import { LUZES } from './formas.js';
import { FX, grao3 } from './efeitos3.js';
import { CENA, cena, podeCena } from './cena3.js';
import { TUNEL } from './tunel3.js';
import { EST } from './estrada3.js';
import { brilho } from './cinema3.js';
import { PAT9, posa9 } from './vivos.js';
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
/* a cada passo do jogo (principal.js): a armadura nova espera por um momento calmo */
let calma9 = 0; export function vigiaJornada(dt) {
  if (!J || !J.feitos || estado !== 'jogo' || !M) return; if (ONDA.w > 0 && !CENA.on) ONDA.w = 0; const p = patamar(); if (J.feitos.pat9 === undefined || J.feitos.pat9 > p) J.feitos.pat9 = p; if (!sozinho()) { PAT9.v = undefined; return; } if (p <= J.feitos.pat9) { PAT9.v = undefined; calma9 = 0; return; }
  PAT9.v = J.feitos.pat9; const L = M.luis; if (!podeCena() || EST.on || M.raide || M.desafio || M.chefe || M.peleja || M.anel || fecho || L.dragao > 0 || L.gigante > 0 || TUNEL.t < TUNEL.dura || M.monstros.some(m => m.alerta && !m.morto && Math.hypot(m.x - L.x, m.y - L.y) < 420)) { calma9 = 0; return; } if ((calma9 += dt) > 0.9) { calma9 = 0; cenaArmadura(p); }
}
window.TEXTOS3 = (window.TEXTOS3 || []).concat([['A chamada.', ''], ['A Espada do Pai.', ''], ['A Espada do Pai', ''], ['A terra acordou', ''], ['A tua força cresceu', '']], NOMES_P.slice(1).map(t => [t, '']), NOMES_V.slice(1).map(t => [t, '']), [['Mais uma fenda fechada!', '']], FENDAS.map(f => [f.nome, ''])); FIM9.f = camaraFecho; window.JORNADA3 = { cenaMundo, cenaVolta, cenaArmadura, ONDA };
