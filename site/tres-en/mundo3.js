/* =====================================================================
   MUNDO: a parte parada de cada lugar. Quando o jogo muda de sítio
   (enfeita), faz-se o chão, a água, a lava, as árvores e as paredes.
   Cada sítio especial (aldeia, Academia, Coliseu, ruínas...) junta aqui a
   sua ficha: SITIOS3[id] = { planos, tinta, poe, quadro }.
   ===================================================================== */
import { T, G, TAU, lim, lerp, semente } from './base.js';
import { Chao, U, Mantas } from './chao.js';
import { LUZES, larga } from './formas.js';
import { TEMAS as T3, pintaAr, poeCosta } from './ceu.js';
import { PECAS, MIUDOS, Lotes, geometriaDe } from './pecas.js';
import { FX } from './efeitos3.js';
import { CAM } from './motor3.js';
import { universo } from './ilhas3.js';
import { poeErva } from './erva3.js';

/* COISAS3[nome] = [molde, rotação, desvio para trás em metros]: prédios que o jogo trata como obstáculos */
export const SITIOS3 = {}, COISAS3 = {}, MUNDO = { chao: null, lotes: null, g: null, id: '', M: null, fichas: new Map(), agua: [] };
export const idDaqui = () => (M.academia ? 'academia' : M.lugar ? M.lugar : M.cela ? 'cela' : M.i < 0 ? 'vila' : FENDAS[M.i].id);
const mist = (a, b, f) => '#' + new T.Color(a).lerp(new T.Color(b), f).getHexString();
/* As cores de um sítio. A aldeia começa seca e fica verde à medida que as fendas se fecham */
export function coresDe3(id) { const S9 = SITIOS3[id]; if (S9 && S9.cores) return S9.cores(); const C = T3[id] || T3.vila; if (id !== 'vila' || !C.seco) return C; const f = Math.min(1, J.fechadas / 4); return { ...C, chao: C.chao.map((c, i) => mist(C.seco[i], c, f)), ceu: C.ceu.map((c, i) => mist(['#6f86a8', '#c4cbd0', '#efe0c8'][i], c, 0.35 + f * 0.65)), nevoa: [mist('#cfc4b4', C.nevoa[0], f), C.nevoa[1], C.nevoa[2]], trilho: C.trilho }; }

/* ---------- Água, gelo e lava: um disco que mexe ---------- */
const VS_L = 'varying vec2 v; varying vec3 w; void main(){ v = uv; vec4 q = modelMatrix * vec4(position, 1.0); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }', FS_L = `varying vec2 v; varying vec3 w; uniform vec3 a, b, c, d; uniform float t, k, uPos; float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float rd(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }
  void main(){ vec2 p = w.xz; float r = length(v - 0.5) * 2.0; vec3 q; if (k < 0.5) { float n = rd(p * 0.9 + vec2(t * 0.35, t * 0.15)) + rd(p * 2.0 - vec2(t * 0.45, 0.0)) * 0.6; q = mix(a, b, smoothstep(0.68, 0.74, n)); q = mix(q, c, smoothstep(1.06, 1.1, n)); } else if (k < 1.5) { float n = rd(p * 0.8) * 0.6 + rd(p * vec2(0.5, 3.0) + 4.0) * 0.4; q = mix(a, b, smoothstep(0.42, 0.48, n)); q = mix(q, c, smoothstep(0.64, 0.68, n)); } else { float n = rd(p * 1.1 + vec2(t * 0.2, -t * 0.15)) * 0.65 + rd(p * 2.6 - t * 0.3) * 0.35; q = mix(a, b, smoothstep(0.38, 0.46, n)); q = mix(q, c, smoothstep(0.58, 0.64, n)); }
    float e = r + (rd(p * 2.2 + t * 0.3) - 0.5) * 0.07; q = mix(q, d, smoothstep(0.86, 0.9, e)); if (r > 1.0) discard; gl_FragColor = vec4(q, 1.0 - (k > 1.5 ? uPos * 0.55 * smoothstep(0.9, 0.8, e) : 0.0));
    #include <colorspace_fragment>
  }`, LIQ = { agua: [0, '#2f93c4', '#56bfe0', '#d9f6ff', '#fff7de'], gelo: [1, '#9fd7ee', '#c4ebf8', '#ffffff', '#ffffff'], lava: [2, '#ff5a1f', '#ff9a2a', '#ffe07a', '#3a1c22'], piscina: [0, '#2fa4c4', '#5fcfe4', '#e6fbff', '#c4b694'] };
export function liquido(tipo, x, y, rx, ry, op = {}) { const q = LIQ[tipo], c = v => ({ value: new T.Color(v) }), m = new T.Mesh(new T.CircleGeometry(1, 48), new T.ShaderMaterial({ uniforms: { k: { value: q[0] }, a: c(q[1]), b: c(q[2]), c: c(q[3]), d: c(q[4]), t: LUZES.uTempo, uPos: LUZES.uPos }, vertexShader: VS_L, fragmentShader: FS_L, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.rotation.x = -Math.PI / 2; m.position.set(x * U, (op.h === undefined ? FX.H(x, y) : op.h) + 0.03, y * U); m.scale.set(rx * U, (ry || rx) * U, 1); m.userData.meu = true; m.renderOrder = -1; MUNDO.g.add(m); return m; }

/* ---------- Construir ---------- */
export function larga3() { universo(false); if (!MUNDO.g) return; MUNDO.chao && MUNDO.chao.larga(); MUNDO.lotes && MUNDO.lotes.larga(); MUNDO.mi && MUNDO.mi.larga(); for (const o of MUNDO.g.children.slice()) larga(o); MUNDO.g.removeFromParent(); MUNDO.g = null; MUNDO.fichas.clear(); MUNDO.vivos = []; }
const VIRADAS = new Set(['coliseu', 'ruina', 'abismo', 'final']);
export function constroi3() {
  larga3(); const id = MUNDO.id = idDaqui(), S = SITIOS3[id] || {}, C = MUNDO.C = coresDe3(id), f = M.i < 0 ? 'vila' : M.pele || FENDAS[M.i].id; MUNDO.M = M; MUNDO.g = new T.Group(); G.cena.add(MUNDO.g); MUNDO.vivos = []; G.po9 = C.trilho ? new T.Color(C.trilho[0]).lerp(new T.Color('#ffffff'), 0.25).getStyle() : '#e8dcc0'; pintaAr(C, MUNDO.arOp = {}); if (C.agua) poeCosta((M.A + 84) * U, (M.B + 84) * U); universo(id === 'vila');
  const planos = []; if (M.i >= 0 || M.lagos.length) { for (const l of M.lagos) planos.push({ x: l.x, y: l.y, r: l.r + 6, f: 60, h: -0.06 }); for (const o of M.obst) if (o.tipo === 'lava') planos.push({ x: o.x, y: o.y, r: o.r + 6, f: 60, h: -0.06 }); for (const b of M.brechas) planos.push({ x: b.x, y: b.y, r: 120, f: 120 }); for (const q of [M.toca, M.meio]) if (q && q.r > 20) planos.push({ x: q.x, y: q.y, r: q.r + 10, f: 120 }); } if (S.planos) S.planos(planos);
  const D = S.chao || {}, chao = MUNDO.chao = new Chao({ borda: a => bordaEm(M, a), folga: D.folga === undefined ? 78 : D.folga, onda: D.onda === undefined ? (id === 'final' || id === 'torre' ? 0.12 : 0.5) : D.onda, planos, tema: C, id: id === 'vila' ? 'vila' : id, fase: (M.fase || 1) % 37, alt: D.alt || 5, baixo: D.baixo, tex: D.tex || (M.A > 700 ? 1024 : 768), escR: D.escR, forcaR: D.forcaR, risco: D.risco && D.risco(), tinta: P => { if (S.tinta) S.tinta(P); else trilhos3(P); for (const l of M.lagos) P.disco(id === 'academia' ? 't' : 'e', l.x, l.y, l.r + 16, 12, (l.r + 16) * 0.98); for (const o of M.obst) if (o.tipo === 'grande' || o.tipo === 'arvore' || o.tipo === 'arvoreA') P.sombra(o.x, o.y, o.r * 2.1, 0.5); else if (o.tipo === 'lava') P.disco('e', o.x, o.y, o.r + 13, 10); } });
  FX.H = (x, y) => chao.h(x, y); chao.faz(); MUNDO.g.add(chao.g); poeErva(chao, id, MUNDO.g); const Lo = MUNDO.lotes = new Lotes(MUNDO.g), Mi = MUNDO.mi = new Lotes(MUNDO.g); MUNDO.agua = [];
  for (const l of M.lagos) liquido(l.agua ? (id === 'academia' ? 'piscina' : 'agua') : 'gelo', l.x, l.y, l.r, l.r * 0.96, { h: -0.06 }); for (const o of M.obst) if (o.tipo === 'lava') liquido('lava', o.x, o.y, o.r + 3, o.r + 1, { h: -0.06 });
  for (const o of M.fixos) { if (M.dois && o.tipo === 'orla' && o.y > 90) continue; const q = fixo3(o, f); if (!q) continue; const [chave, faz, ry, e, op] = q, baixa = C.dentro && o.tipo === 'orla' && o.y > M.B * 0.42; /* dentro de casa, as paredes do lado de quem vê são baixinhas */ MUNDO.fichas.set(o, Lo.poe(chave, faz, o.x * U, FX.H(o.x, o.y + (o.tipo === 'orla' ? -16 : 0)) - 0.06, (o.y + (o.tipo === 'orla' ? -16 : 0)) * U, ry, baixa ? [e, e * 0.26, e] : e, op)); }
  const en = ENFEITES[M.enfT || (M.i < 0 ? 'ruina' : FENDAS[M.i].id)] ? M.enfT || (M.i < 0 ? 'ruina' : FENDAS[M.i].id) : 'ruina'; for (const o of M.enfeites) { const pr = M.academia || (M.i < 0 && o.v < Math.min(1, J.fechadas / 4)), ch = pr ? 'prado' : en === 'coliseu' ? 'ruina' : en, l = MIUDOS[ch] || MIUDOS.ruina, k = Math.floor(o.v * 97) % l.length; Mi.poe(`mi.${ch}.${k}`, l[k], o.x * U, FX.H(o.x, o.y) - 0.02, o.y * U, o.v * 40, o.e, { tinta: 0, sombra: false, longe: 17 }); }
  if (S.poe) S.poe(MUNDO); Lo.x = Mi.x = 1e9; CAM.corte = 1;
}
/* De que peça é cada coisa parada do jogo */
function fixo3(o, f) {
  if (o.tipo === 'predio' || o.tipo === 'torreE') return null; const v = o.v > 0.5 ? 1 : 0, giro = (o.v || 0.3) * 17;
  if (o.nome) { const c = COISAS3[o.nome]; if (c) return ['coisa.' + o.nome, c[2] ? m => m.em([0, 0, c[2]], [0, 0, 0], 1, c[0]) : c[0], c[1], 1, {}]; const faz = PECAS[o.nome]; return faz ? (faz.length > 1 ? [o.nome + '|' + v, m => faz(m, v), 0, 1, {}] : [o.nome, faz, 0, 1, {}]) : null; } if (o.tipo === 'arvoreA') return ['vila.arvore|0', m => PECAS['vila.arvore'](m, 0), giro, 1]; if (o.tipo === 'pote') { const k = M.i % 2 ? 1 : 0; return ['pote.' + k, PECAS['pote.' + k], giro, 1.05, { tinta: 0.028 }]; }
  if (f === 'vila') { if (o.tipo === 'poco') return null; const verde = Math.min(1, J.fechadas / 4) > o.v, q = verde ? (o.v < 0.13 ? 'vila.imbondeiro' : o.v < 0.36 ? 'vila.arvore2' : 'vila.arvore') : 'vila.arvore', w = verde ? 0 : 1; return [q + '|' + w, m => PECAS[q](m, w), giro, o.tipo === 'orla' ? (o.e || 1) * 1.1 : 1]; }
  const nome = `${f}.${o.tipo}`, faz = PECAS[nome]; if (!faz) return null; const ry = VIRADAS.has(f) && o.tipo === 'orla' ? Math.atan2(-o.x, -o.y) : giro, e = o.tipo === 'orla' ? o.e || 1 : o.tipo === 'medio' ? o.r / 21 : o.tipo === 'grande' ? o.r / 30 : 1; return [nome + '|' + v, m => faz(m, v), ry, e];
}
/* Caminhos pintados no chão de uma fenda: da entrada até às brechas, ao meio e à toca */
function trilhos3(P) {
  if (M.i < 0 || !M.brechas.length) { if (M.toca && M.entrada && M.i >= 0) P.traco('t', q => { q.moveTo(M.entrada.x, M.entrada.y); q.lineTo(M.toca.x, M.toca.y); }, 70, 14); return; } const E = M.entrada, r = semente(M.fase), cam2 = (a, b) => { const mx = (a.x + b.x) / 2 + (r() - 0.5) * 190, my = (a.y + b.y) / 2 + (r() - 0.5) * 130; P.traco('t', q => { q.moveTo(a.x, a.y); q.quadraticCurveTo(mx, my, b.x, b.y); }, 44, 13); };
  const [a, b, c, d] = M.brechas; cam2(E, b || E); if (b && a) cam2(b, a); if (a) cam2(a, M.meio); if (d) { cam2(M.meio, d); cam2(d, M.toca); } if (c) { cam2(M.meio, c); cam2(c, M.toca); } P.disco('t', E.x, E.y, 84, 14); P.disco('t', M.toca.x, M.toca.y, M.toca.r * 0.82, 16); P.disco('t', M.meio.x, M.meio.y, 92, 14); for (const q of M.brechas) P.disco('t', q.x, q.y, 74, 13);
}
/* ---------- A clareira ---------- */
/* Num desafio da espada, as árvores e as pedras altas que tapam o anel (vistas da câmara, do lado yaw) desaparecem, e deixam de estorvar os pés.
   No fim voltam a crescer do chão. A muralha, as casas e os potes ficam onde estão */
const CLAR = { l: [], o: [], M: null, t0: -1 };
export function abreClareira(x, y, r, yaw) {
  fechaClareira(0); acabaClareira(); if (!MUNDO.lotes || MUNDO.M !== M) return; const X = x * U, Z = y * U, R = r * U, sx = Math.sin(yaw), cz = Math.cos(yaw), foi = new Set(); CLAR.M = M;
  for (const [k, l] of MUNDO.lotes.t) {
    if (/^(mur|pote)/.test(k)) continue; if (!l.g.boundingBox) l.g.computeBoundingBox(); const b = l.g.boundingBox;
    for (const p of l.l) { if (p.some) continue; const e = typeof p.e === 'number' ? [p.e, p.e, p.e] : p.e, h = b.max.y * e[1], w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) * 0.5 * Math.max(e[0], e[2]), dx = p.x - X, dz = p.z - Z, f = dx * sx + dz * cz, a = Math.abs(dx * cz - dz * sx); if (h < 0.35 || !(Math.hypot(dx, dz) < R + w * 0.8 || (h > 1.2 && a < R + w && f > 0 && f - h * 0.7 - w < R))) continue; CLAR.l.push([p, p.e]); foi.add(p); p.some = true; }
  }
  for (const [o, p] of MUNDO.fichas) if (foi.has(p) && o.tipo !== 'pote' && M.obst.includes(o)) CLAR.o.push(o); if (CLAR.o.length) { const s = new Set(CLAR.o); M.obst = M.obst.filter(o => !s.has(o)); } MUNDO.lotes.x = 1e9;
}
export function fechaClareira(cresce = 1) { if (!CLAR.M) return; if (CLAR.M === M) M.obst.push(...CLAR.o.filter(o => !M.obst.includes(o))); for (const [p] of CLAR.l) p.some = false; CLAR.o = []; CLAR.t0 = cresce && CLAR.M === M ? G.relogio : -1; CLAR.M = null; if (CLAR.t0 < 0) acabaClareira(); if (MUNDO.lotes) MUNDO.lotes.x = 1e9; }
function acabaClareira() { for (const [p, e] of CLAR.l) { p.e = e; p.m = null; } CLAR.l = []; CLAR.t0 = -1; if (MUNDO.lotes) MUNDO.lotes.x = 1e9; }
function cresceClareira() { const f = (G.relogio - CLAR.t0) / 0.5; if (!(f >= 0 && f < 1)) { acabaClareira(); return; } const q = f - 1, k = Math.max(0.02, 1 + 2.4 * q * q * q + 1.4 * q * q); for (const [p, e] of CLAR.l) { p.e = typeof e === 'number' ? e * k : e.map(v => v * k); p.m = null; } MUNDO.lotes.x = 1e9; }
/* A cada quadro: o que se partiu desaparece, e só se desenha o que se pode ver */
let contaF = 0;
export function passaMundo(longe) {
  if (CLAR.t0 >= 0) cresceClareira();
  if (M.fixos.length !== contaF || M.fixos !== MUNDO.fx) { MUNDO.fx = M.fixos; contaF = M.fixos.length; const s = new Set(M.fixos); let mudou = 0; for (const [o, p] of MUNDO.fichas) { const some = !s.has(o) && !(o.tipo === 'pote' ? M.obst.includes(o) : false); if (some !== p.some) { p.some = some; mudou = 1; } } if (mudou) MUNDO.lotes.x = 1e9; }
  const c = G.camara, e = c.matrixWorld.elements, n = Math.hypot(e[8], e[10]) || 1, dx = -e[8] / n, dz = -e[10] / n; MUNDO.lotes.corta(c.position.x, c.position.z, dx, dz, longe || 48, CAM); MUNDO.mi.corta(c.position.x, c.position.z, dx, dz, 17, CAM);
}
export { Mantas };
