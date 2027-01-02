/* =====================================================================
   VIVOS: quem anda pelo mundo. Cada pessoa ou bicho do jogo tem aqui um
   boneco 3D enquanto está perto; quando se afasta, o boneco fica guardado
   para outro igual.
   ===================================================================== */
import { brilhaEspada, elAgora, nivelE } from './espada3.js';
import { T, G, TAU, TINTA, lim, lerp, suave, difAng, chega } from './base.js';
import { U } from './chao.js';
import { FORMAS, materialTinta } from './formas.js';
import { FX, fogo3, corte3, grao3, viraCam } from './efeitos3.js';
import { vidro } from './fila.js';
import { bicho3, gente3, heroi3, dragao3, armaNaMao, devolve, pede, ALTO3, coresManto } from './elenco.js';
import { criaBicho, animaBicho } from './bichos.js';
import { animaPessoa } from './bonecos.js';
import { rotulo, desenhoEm } from './sobre.js';
import { ECRA } from './motor3.js';
import { CENA } from './cena3.js';
import { passaManto } from './manto.js';
import { saltoDe } from './salto3.js';
import { marca9, silhueta, ordena9 } from './destaque3.js';

const H = (x, y) => FX.H(x, y), rumo2 = (dx, dy) => Math.atan2(dx, dy);
/* o que se salta sem querer: as pedras baixas das ruínas da muralha (muralha3.js diz a altura) */
export const PULA = { f: () => 0 };
/* quem perde e é gente não rebenta: ajoelha-se. Os chefes ficam de joelhos até se falar com eles; os outros levantam-se e vão para casa.
   CAIDOS.limpa = 1: uma cena vai mostrar essa pessoa, e quem estava de joelhos sai */
export const CAIDOS = { limpa: 0 };
const eGente = b => b.tipo === 'pessoa' || !b.tipo;
export class Vivos {
  constructor(pai) { this.g = new T.Group(); pai.add(this.g); this.m = new Map(); this.q = 0; this.fora = []; this.feitos = 0; this.dt = 0; this.teto = 2; }
  comeca(dt) { this.q++; this.feitos = 0; this.dt = dt; }
  /* o boneco de alguém. Se ainda não houve tempo de o fazer, devolve null e fica para o próximo quadro */
  de(o, chave, faz) {
    let v = this.m.get(o); if (v && v.chave !== chave) { this.solta(v); this.m.delete(o); v = null; }
    if (!v) { if (this.feitos >= this.teto && !(typeof M !== 'undefined' && M && o === M.luis)) return null; this.feitos++; const b = faz(); if (!b) return null; if (!b.e0) b.e0 = b.scale.clone(); if (b.tinta && !b.tinta0) b.tinta0 = b.tinta.material; v = { b, chave, rumo: undefined, passo: Math.random() * 6, vel: 0, x: undefined, y: undefined, o }; b.visible = true; b.rotation.order = 'YXZ'; b.pose = {}; this.g.add(b); this.m.set(o, v); }
    v.q = this.q; v.b.visible = true; return v;
  }
  solta(v) { const b = v.b; if (b.tinta && b.tinta0) b.tinta.material = b.tinta0; b.scale.copy(b.e0); if (b.arma_maoD && v.armaD) armaNaMao(b, null); devolve(b); }
  /* (x, y) em pontos; rumo = ângulo; e = tamanho; alto = metros acima do chão. k = pressa com que se vira */
  poe(v, x, y, rumo, e = 1, alto = 0, k = 11) {
    const b = v.b, dt = this.dt, pu = PULA.f(x, y); v.pula = pu > alto ? pu : 0; if (pu > alto) alto = pu; if (v.x === undefined || Math.hypot(x - v.x, y - v.y) > 90) { v.x = x; v.y = y; v.rumo = rumo; } const d = Math.hypot(x - v.x, y - v.y) * U; if (dt > 0) { v.vel = lerp(v.vel, d / dt, Math.min(1, dt * 14)); v.passo += d * 3.3 / Math.sqrt(e || 1); } v.x = x; v.y = y; v.rumo = v.rumo === undefined ? rumo : v.rumo + difAng(v.rumo, rumo) * chega(dt, k);
    b.position.set(x * U, H(x, y) + alto, y * U); b.rotation.set(0, v.rumo, 0); b.scale.copy(b.e0).multiplyScalar(e); const q = G.camara.position, dc = Math.hypot(q.x - b.position.x, q.y - b.position.y, q.z - b.position.z) / Math.max(1, e); if (b.tinta) b.tinta.visible = dc < 21; b.malha.castShadow = dc < 19; return v;
  }
  /* quem deixou de ser chamado sai. Os vencidos caem primeiro */
  acaba(dt) {
    for (const [o, v] of this.m) if (v.q !== this.q) { this.m.delete(o); if (o.morto && v.morre !== false && o.esp && this.fora.length < 6) { const L = M && M.luis, a = L ? Math.atan2(o.y - L.y, o.x - L.x) : 0, gr = chefao(o); v.t = 0; v.dura = gr ? 1.5 : 0.8; v.gr = gr; v.y0 = H(o.x, o.y); v.vx = Math.cos(a) * (gr ? 0.7 : 4.2); v.vz = Math.sin(a) * (gr ? 0.7 : 4.2); v.vy = gr ? 1.6 : 4.6; v.cs = coresDe(o); v.gente = eGente(v.b) && o.esp !== 'espelho'; if (v.gente) { v.dura = gr ? 7 : 2.5; v.vx *= 0.35; v.vz *= 0.35; v.vy = 0; v.foge = Math.atan2(Math.cos(a), Math.sin(a)); v.eu = v.chave.split('.').slice(0, 2).join('.'); } this.fora.push(v); } else this.solta(v); }
    if (CAIDOS.limpa) { CAIDOS.limpa = 0; this.fora = this.fora.filter(v => { if (v.gente) this.solta(v); return !v.gente; }); }
    /* os pequenos voam para trás com a pancada; os grandes tremem, tombam e só depois rebentam em pedaços */
    for (const v of this.fora) {
      if (v.gente) { this.ajoelha(v, dt); continue; } v.t += dt; const b = v.b, f = v.t / v.dura; animaBicho(b, dt, { morto: v.gr ? lim((v.t - 0.35) * 1.5, 0, 1) : Math.min(1, v.t * 3), passo: 0, anda: 0 }); v.vy -= dt * 14; b.position.x += v.vx * dt; b.position.z += v.vz * dt; const ch = H(b.position.x / U, b.position.z / U); b.position.y += v.vy * dt; if (b.position.y < ch) { b.position.y = ch; if (v.vy < -2.2 && !v.gr) { v.vy *= -0.32; v.vx *= 0.5; v.vz *= 0.5; } else { v.vy = 0; v.vx *= Math.max(0, 1 - dt * 7); v.vz *= Math.max(0, 1 - dt * 7); } }
      if (v.gr && v.t < 0.7) b.position.x += Math.sin(v.t * 70) * 0.05 * (1 - v.t); if (f > 0.7) { if (!v.po) { v.po = 1; for (let i = 0; i < (v.gr ? 34 : 9); i++) grao3(b.position.x + (Math.random() - 0.5) * (v.gr ? 2 : 0.7), b.position.y + 0.2 + Math.random() * (v.gr ? 1.6 : 0.6), b.position.z + (Math.random() - 0.5) * (v.gr ? 2 : 0.7), 1.5 + Math.random() * (v.gr ? 4.5 : 2), 0.5 + Math.random() * 0.5, (v.gr ? 0.17 : 0.09) * (0.6 + Math.random()), i % 3 ? v.cs[i % v.cs.length] : '#ffffff', 7); } b.scale.multiplyScalar(Math.max(0.01, 1 - dt * 11)); }
      b.mat.userData.uDor.value = v.gr ? Math.max(0, 0.45 + Math.sin(v.t * 30) * 0.3 - v.t * 0.3) : Math.max(0, 0.8 - v.t * 3); if (f >= 1) { v.foi = 1; this.solta(v); }
    } this.fora = this.fora.filter(v => !v.foi);
  }
  /* uma pancada, os joelhos no chão, e no fim vai-se embora a correr. Enquanto se fala ou se vê uma cena, quem está de joelhos espera */
  ajoelha(v, dt) {
    const b = v.b, foge = v.dura - 1.3, espera = v.gr && v.t > 1 && v.t < foge && (conversa || (M && M.parado)); if (!espera) v.t += dt; const corre = v.t > foge, K = Math.max(0, 1 - dt * 6);
    if (v.gr && v.t > 0.6) for (const q of this.m.values()) if (q !== v && q.q === this.q && q.chave.startsWith(v.eu + '.')) { v.foi = 1; this.solta(v); return; }      // já está outra vez de pé, noutro sítio
    if (corre) { v.vx = Math.sin(v.foge) * 5.4; v.vz = Math.cos(v.foge) * 5.4; v.rumo = v.rumo + difAng(v.rumo, v.foge) * chega(dt, 12); v.passo += dt * 17; } else { v.vx *= K; v.vz *= K; }
    b.position.x += v.vx * dt; b.position.z += v.vz * dt; b.position.y = H(b.position.x / U, b.position.z / U); if (v.gr && v.t < 0.4) b.position.x += Math.sin(v.t * 70) * 0.04; b.rotation.set(0, v.rumo, 0);
    animaPessoa(b, dt, corre ? { anda: 1.15, passo: v.passo, humor: 'medo' } : v.t < 0.28 ? { dor: 1, humor: 'medo', anda: 0, passo: 0 } : { ajoelha: 1, humor: v.gr ? 'triste' : 'medo', anda: 0, passo: 0 });
    b.mat.userData.uDor.value = Math.max(0, 0.7 - v.t * 2.4); const r = v.dura - v.t; if (r < 0.3) b.scale.multiplyScalar(Math.max(0.01, 1 - dt * 12)); else FX.F.sombra(b.position.x, b.position.y, b.position.z, 0.36 * (b.scale.x / (b.e0.x || 1)));
    if (r <= 0) { v.foi = 1; this.solta(v); }
  }
  larga() { for (const v of this.m.values()) this.solta(v); for (const v of this.fora) this.solta(v); this.m.clear(); this.fora = []; }
}
export const contorno = (b, cor, esp = 0.055) => { if (b.tinta) b.tinta.material = cor ? materialTinta(esp, cor) : b.tinta0; };
const pisca = (b, v, cor) => { b.mat.userData.uDor.value = v; if (cor) b.mat.userData.uDorCor.value.set(cor); };

/* ---------- Quem está a falar? ---------- */
export const quemFala = () => (conversa ? conversa.linhas[conversa.k][0] : null), aFalar = () => !!conversa && conversa.n < conversa.linhas[conversa.k][1].length;

/* ---------- Uma pessoa qualquer ----------
   o = a quem pertence o boneco; q = quem é; op = { x, y, rumo ou para (olha para esse ponto), e, humor, fala, acena, senta, danca, armado, caos, alto, ...} */
/* o ofício de cada um: [gesto, ferramenta]. Trabalham quando não estão a andar nem a falar, e param quando o herói se aproxima */
const OFICIOS = { ferreira: ['martelo', 'malho'], avo: ['varre', 'vassoura'], padeiro: ['mexe', 'colher'], mestra: ['le', 'livro'], nzinga: ['le', 'livro'], kiala: ['enxada'], guarda: ['sentinela'], marinheira: ['varre', 'vassoura'], pai: ['martelo', 'malho'], mae: ['mexe', 'colher'], semeador: ['enxada', 'enxada'], colhedora: ['colhe'], pedreiro: ['martelo'], tratador: ['enxada', 'enxada'], vendedor: ['mexe'], enfermeira: ['mexe', 'colher'] };
const BIGORNA = m => m.cil(0, 0.17, 0, 0.17, 0.34, '#8a5a3c', { s: 9, k: 0.92 }).cx(0, 0.42, 0, 0.44, 0.16, 0.22, ['#4a5262', '#8a94a6']).cone(0.32, 0.45, 0, 0.09, 0.26, '#8a94a6', { r: [0, 0, -Math.PI / 2], s: 7 }).cx(-0.05, 0.515, 0, 0.26, 0.035, 0.09, '#ff8a2e', { luz: 1, fino: 1 });
function trabalha3(V, v, o, q, op) {
  const f = op.oficio && OFICIOS[op.oficio], sim = f && !conversa && !M.raide && !CENA.on && !(v.vel > 0.3); const prop = sim ? f[1] : undefined; if (f && f[1] && v.prop !== prop) { v.prop = prop; armaNaMao(v.b, prop || null); } if (!sim) return undefined;
  if (f[0] === 'martelo') { const r = v.rumo || 0, x = o.x * U + Math.sin(r) * 0.62, z = o.y * U + Math.cos(r) * 0.62, y = H(o.x, o.y); FX.F.usa('bigornaV', BIGORNA, x, y, z, r, 1, { tinta: 0.024 }); const h = ((G.relogio + v.b.fase) * 1.05) % 1; if (v.bate9 > 0.85 && h < 0.3) for (let i = 0; i < 7; i++) FX.grao.push({ x, y: y + 0.56, z, vx: (Math.random() - 0.5) * 3, vy: 1.2 + Math.random() * 2, vz: (Math.random() - 0.5) * 3, t: 0, d: 0.35 + Math.random() * 0.25, r: 0.032, c: i % 2 ? '#ffd24a' : '#ff8a2e', p: 8 }); v.bate9 = h; }
  return f[0];
}
export function pessoa3(V, o, q, op = {}) {
  const v = V.de(o, `g.${q}.${op.armado ? 1 : 0}${op.caos ? 1 : 0}`, () => gente3(q, op)); if (!v) return null; const x = op.x === undefined ? o.x : op.x, y = op.y === undefined ? o.y : op.y; let r = op.rumo; if (r === undefined && op.para) r = rumo2(op.para.x - x, op.para.y - y); if (r === undefined) r = v.rumo === undefined ? 0 : v.rumo; if (op.anda === undefined ? v.vel > 0.35 && v.x !== undefined && !op.fixo : op.anda > 0.1) { const dx = x - v.x, dy = y - v.y; if (Math.hypot(dx, dy) > 0.05) r = rumo2(dx, dy); }
  if (CENA.gente) { const m = CENA.gente(o, q); if (m) op = { ...op, ...m }; } V.poe(v, x, y, r, op.e || 1, op.alto || 0, op.kr || 8); if (CENA.on) { const c9 = G.camara.position, p9 = v.b.position; if (Math.hypot(c9.x - p9.x, c9.z - p9.z) < 1.25) v.b.visible = false; } const eu = op.voz && quemFala() === op.voz, a = op.anda === undefined ? lim(v.vel / 2, 0, 1) : op.anda; animaPessoa(v.b, V.dt, { anda: a < 0.08 ? 0 : a, passo: v.passo, fala: op.fala || (eu && aFalar()), humor: op.humor, acena: op.acena, senta: op.senta, danca: op.danca, dorme: op.dorme, golpe: op.golpe, prepara: op.prepara, poder: op.poder, junto: op.junto, tonto: op.tonto, palmas: op.palmas, festa: op.festa, levanta: op.levanta, ajoelha: op.ajoelha, aponta: op.aponta, ouve: !!conversa && !eu && !!op.voz, trabalha: op.trabalha || trabalha3(V, v, o, q, op), mira: op.mira, olhaY: op.olhaY, morto: op.morto, dor: op.dor, ar: op.ar, vy: op.vy }); if (op.sombra !== 0) FX.F.sombra(x * U, H(x, y), y * U, 0.36 * (op.e || 1)); return v;
}

/* ---------- Inimigos ---------- */
const chaveB = m => `${m.esp}.${m.quem || ''}.${m.cor || ''}.${m.caos ? 1 : 0}.${m.esp === 'besta' || m.esp === 'dragaoG' ? m.fase || 0 : 0}`, GELO = m => m.junta(FORMAS.gema(1), [0, 0.5, 0], [0.62, 0.62, 0.62], '#ffffff', { luz: 0.5 });
export const alto3 = m => ALTURA[m.esp] * escala(m) * U;
export function monstro3(V, m, t, Fz) {
  if (m.some > 0) return; const F = FX.F; if (m.fora > 0) { caido3(V, m, t); return; }
  const v = V.de(m, chaveB(m), () => bicho3(m)), h2 = alto3(m), x = m.x, y = m.y, a = m.acao; if (!v) return; let e = h2 / (ALTO3[m.esp] || 1.55); const nasce = m.nasce > 0 ? lim(1 - m.nasce / 0.8, 0.05, 1) : 1; e *= nasce; if (m.pop > 0) e *= 1 + m.pop * 0.5; const b = v.b, prep = a && a.fase === 'prep', f = a ? lim(a.t / a.dur, 0, 1) : 0, modo = a && a.G.modo, L = M.luis;
  let r; if (a) r = rumo2(a.dx, a.dy); else if (m.dorme) r = v.r0 === undefined ? (v.r0 = rumo2(L.x - x, L.y - y)) : v.r0; else if (m.alerta || m.esp === 'espelho') { const al = m.alvoP || m.mira || L; r = rumo2((al.x || L.x) - x, (al.y || L.y) - y); if (m.ox || m.oy) r = rumo2(m.ox || 0.01, m.oy || 0); } else if (Math.hypot(m.vx, m.vy) > 6) r = rumo2(m.vx, m.vy); else r = v.rumo === undefined ? Math.random() * TAU : v.rumo;
  const alt = m.alt * U * 1.35, gir = modo === 'gira' && a.fase === 'ativo'; V.poe(v, x, y, r, e, alt, a ? 16 : 9); let prepara = 0, ataca = 0; if (a) { if (prep) prepara = suave(f * 1.15); else if (a.fase === 'ativo') ataca = 0.03 + f * 0.55; else { const q = a.t / 0.3; ataca = q < 1 ? 0.58 + q * 0.42 : 0; } }
  const anda = lim(v.vel / 1.8, 0, 1.2), E = { anda: anda < 0.08 ? 0 : anda, passo: v.passo, prepara, ataca, ar: m.alt > 5, vy: f < 0.5 ? 1 : -1, voa: m.alt > 8, dorme: m.dorme, tonto: m.tonto > 0, dor: m.dor > 0 && !chefao(m), fala: a && prep && (modo === 'sopro' || modo === 'invoca') || (conversa && aFalar() && m.dorme && quemFala() === m.esp), sopra: modo === 'sopro' && a.fase === 'ativo', gira: gir, humor: m.tonto > 0 ? 'calmo' : m.gelado > 0 ? 'medo' : m.alerta ? 'raiva' : m.humor }; if (CENA.on && CENA.p && CENA.p.bicho) { const c9 = CENA.p.bicho(m, t); if (c9) Object.assign(E, c9, { anda: 0 }); }
  if (b.tipo === 'pessoa' || b.ossos.bracoD) {
    if (E.dorme && m.gente) { E.dorme = false; E.humor = 'raiva'; } delete E.ataca; if (a) { delete E.prepara; if (prep) { if (modo === 'tiro' || modo === 'feixe') E.mira = true; else E.prepara = prepara; } else if (a.fase === 'ativo' || a.t < 0.26) { const g = a.fase === 'ativo' ? f * 0.45 : 0.45 + a.t / 0.26 * 0.55; if (gir) E.golpe = { n: 2, f: a.t * 1.7 % 1 }; else if (modo === 'corte') E.golpe = { n: (a.vez || 0) % 2, f: g }; else if (modo === 'tiro' || modo === 'feixe') { E.golpe = { n: 4, f: g }; } else if (modo === 'investe') { E.anda = 1.2; if (f > 0.5 || a.fase !== 'ativo') E.golpe = { n: 0, f: g }; } else if (modo === 'marca' || modo === 'invoca') E.poder = true; else if (modo === 'onda' || (modo === 'salta' && a.fase !== 'ativo')) E.golpe = { n: 3, f: g }; } }
    if (m.dorme && conversa && quemFala() === m.esp) E.fala = aFalar();
  }
  animaBicho(b, V.dt, E); if (m.esp === 'espelho' || m.gente) b.ossos.capa && void 0;
  if (m.gelado > 0) pisca(b, 0.5, '#a8e6ff'); else if (m.dor > 0) pisca(b, lim(m.dor / 0.14, 0, 1) * 0.75, '#ffffff'); else if (prep && f > 0.55) pisca(b, 0.28 * Math.abs(Math.sin(t * 26)), '#ff4a4a'); else if (m.frio > 0) pisca(b, 0.22, '#8fd8ff'); else pisca(b, 0);
  contorno(b, m.mem ? '#ff5fa2' : m.elite ? '#ffc22e' : m.aliado ? '#5fd0ff' : null, m.mem ? 0.045 : 0.06); if (m.esp === 'espectro' && !a && !(m.tonto > 0) && dist(m, L) > 120) b.visible = Math.sin(t * 7 + m.id) > -0.55 || m.dor > 0;
  const X = x * U, Z = y * U, Y = H(x, y); F.sombra(X, Y, Z, m.r * U * 1.05 * nasce * (1 - Math.min(0.5, m.alt / 160)), 0.28); if (m.elite) { for (let i = 0; i < 3; i++) { const q = t * 1.6 + i * 2.1; F.gota(X + Math.cos(q) * m.r * U * 1.3, Y + 0.3 + ((t * 0.8 + i / 3) % 1) * h2, Z + Math.sin(q) * m.r * U * 1.3, 0.05, '#ffe27a'); } }
  if (m.gelado > 0) F.usa('gelo.bloco', GELO, X, Y + alt, Z, m.id, [m.r * U * 2.3, h2 * 1.12, m.r * U * 2.3], { mat: vidro('#a8e6ff', 0.5), tinta: 0, ordem: 4 }); if (m.esc) { F.veu(X, Y + h2 * 0.5, Z, m.r * U * 1.5 + 0.35, '#7fe0d8', 0.3, h2 * 0.66); FX.mantas.anel(FX.H, x, y, m.r * 1.5 + 14, 9, { cor: '#7fe0d8', cor2: '#ffffff', op: 0.9 }); }
  if (m.fraco > 0) for (let i = 0; i < 4; i++) { const q = t * 5 + i * 1.57; F.gota(X + Math.cos(q) * m.r * U * 0.85, Y + alt + h2 + 0.12, Z + Math.sin(q) * m.r * U * 0.85, 0.075, '#ffe27a'); } if (m.tonto > 0.4 && !(m.fraco > 0)) for (let i = 0; i < 3; i++) { const q = t * 6 + i * 2.1; F.gota(X + Math.cos(q) * 0.3, Y + alt + h2 + 0.1, Z + Math.sin(q) * 0.3, 0.055, '#ffffff'); }
  if (m.tocha && !(m.nasce > 0)) tocha3(X + Math.cos(v.rumo) * -0.42, Y + 0.75, Z + Math.sin(v.rumo) * 0.42, t + x);
  // o número por cima da cabeça
  const alto = alt + h2 + 0.24, cor = m.esp === 'espelho' ? empatas : m.nivel > Fz ? perdes : m.nivel < Fz ? ganhas : empatas; if (m.pel) { barraPel3(m, alto); if (prep && f < 0.9 && !m.aliado) rotulo('!', x, y, alto + 0.62, 29, '#ffde4a', 1 + 0.2 * Math.sin(t * 24)); return; }
  if (m.nasce <= 0.3 && m !== M.chefe) rotulo(numeroM(m.nivel), x, y, alto, m.chefe ? 28 : 18 + Math.min(5, m.r * 0.12), cor, m.pop > 0 ? 1 + m.pop : 1, m.ladrao > 0, elemDe(m)); if (prep && !m.dorme && f < 0.9) rotulo('!', x, y, alto + (m === M.chefe ? 0.25 : 0.55), 31, '#ffde4a', 1 + 0.2 * Math.sin(t * 24));
  if (m !== M.chefe && m.vida < m.vidaMax && !(m.nasce > 0) && !m.dorme) vida3(x, y, alto - 0.24, m.elite ? 52 : 34, m.vida / m.vidaMax, '#ff5a5f');
}
export const vida3 = (x, y, alto, w, k, cor, fundo = '#5a2440') => desenhoEm(x, y, alto, g => { g.fillStyle = TINTA; g.fillRect(-w / 2 - 2, -2, w + 4, 8); g.fillStyle = fundo; g.fillRect(-w / 2, 0, w, 4); g.fillStyle = cor; g.fillRect(-w / 2, 0, w * lim(k, 0, 1), 4); });
/* nas lutas de equipas vê-se o nome e a vida de todos */
function barraPel3(m, alto) { const nums = []; const g0 = g; void g0; desenhoEm(m.x, m.y, alto, () => { barraPel({ ...m, x: 0, y: 0 }, 0, nums); for (const [txt, x, y, tam, cor, k] of nums) escreve(txt, x, y, tam, cor, k); }); }
/* quem caiu numa luta de equipas espera sentado no chão */
function caido3(V, m, t) { const v = V.de(m, chaveB(m), () => bicho3(m)); if (!v) return; const e = alto3(m) / (ALTO3[m.esp] || 1.55); V.poe(v, m.x, m.y, v.rumo || 0, e, 0); animaBicho(v.b, V.dt, { tonto: 1, senta: 1, anda: 0 }); pisca(v.b, 0); FX.F.sombra(m.x * U, H(m.x, m.y), m.y * U, 0.4); const nums = []; desenhoEm(m.x, m.y, 0, () => { const q = { ...m, x: 0, y: 0 }; if (typeof caidoSo === 'function') caidoSo(q, t, nums); for (const [txt, x, y, tam, cor, k] of nums) escreve(txt, x, y, tam, cor, k); }); }
const TOCHA = m => m.rolo([0, -0.4, 0], [0, 0.1, 0], 0.035, '#7a4a35').cil(0, 0.12, 0, 0.07, 0.1, '#4f3f58', { k: 1.3 });
/* uma chama viva: três bolas que sobem e encolhem */
export function chama3(x, y, z, k, t, c = ['#ff5a1f', '#ffb52e', '#fff0a3']) { const F = FX.F; for (let i = 0; i < 7; i++) { const f = (t * 1.7 + i / 7) % 1, a = i * 2.4 + t, r = k * (0.5 - f * 0.42); F.gota(x + Math.cos(a) * k * 0.16 * (1 - f), y + f * k * 1.7, z + Math.sin(a) * k * 0.16 * (1 - f), Math.max(0.01, r), f < 0.35 ? c[1] : c[0], r * 1.25); } F.gota(x, y + k * 0.18, z, k * 0.32, c[2], k * 0.42); }
export function tocha3(x, y, z, t) { FX.F.usa('tocha', TOCHA, x, y, z, 0, 1); chama3(x, y + 0.2, z, 0.24, t); FX.F.veu(x, y + 0.35, z, 0.5, '#ffaa3c', 0.22); }

/* ---------- O herói ---------- */
const ARMA3 = { lanca: 'raio' }, HS = new WeakMap(), novoH9 = () => ({ v: null, reb: 1, morreu: 0, salto: 0, vy: 0, festa: 0, ergue: 0, pe: 0, noAr: 0 }); let H9 = novoH9();
/* cada corpo de herói tem o seu estado: na aventura há um, no jogo a dois há dois */
const MANTOS9 = new Map(), vagaM = k => { let v = MANTOS9.get(k); if (!v) MANTOS9.set(k, v = {}); return v; };
const usaHeroi = L => { let h = HS.get(L); if (!h) HS.set(L, h = novoH9()); H9 = h; };
export const heroiV = () => H9.v;
export const semCor = () => { const l = LAMINAS, k = qualEspada(); return J.espada ? l[k] : l[0]; };
export const altoHeroi = L => (L.dragao > 0 ? 3.7 : 1.72 * (L.gigante > 0 ? 1.55 : 1));
/* op = { nome, cor, vida }: no jogo a dois, em vez do nível vê-se o nome e a vida de cada um */
const nomeH = (op, L, alto) => { rotulo(op.nome, L.x, L.y, alto + 0.34, 21, op.cor, 1); vida3(L.x, L.y, alto, 42, op.vida, op.vida < 0.3 ? '#ff5a4d' : '#5fdc6a', '#2c2436'); if (op.vira) desenhoEm(L.x, L.y, alto + 0.34, g => { g.rotate(Math.PI); escreve(op.nome, 0, 34, 21, op.cor, 1); }); };
/* o patamar que se vê: durante a cena da armadura nova (jornada3.js) ainda se vê a antiga */
export const PAT9 = { v: undefined }; export const posa9 = s => { H9.festa = 0; H9.ergue = s; };
/* a festa depois de um chefe cair e a arma ao alto quando se sobe de nível: só se ele estiver parado, nunca tira o comando a quem joga */
{ const v0 = REACOES.vitoria, n0 = REACOES.nivel; REACOES.vitoria = ev => { v0(ev); if (ev && ev.m && ev.m.chefe) H9.ergue = 3.0; else if (ev && ev.m && ev.m.tenente) H9.festa = 2.2; }; if (n0) REACOES.nivel = ev => { n0(ev); H9.ergue = 1.7; }; }
/* o pó que os pés levantam: a cada passo da corrida, a travar, a aterrar e nos golpes no chão */
const corPo = () => (G.po9 || '#e8dcc0'), po9 = (x, y, z, n, r, v, cor) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU; FX.grao.push({ x: x + Math.cos(a) * r, y: y + 0.06, z: z + Math.sin(a) * r, vx: Math.cos(a) * v, vy: 0.5 + Math.random() * 0.7, vz: Math.sin(a) * v, t: 0, d: 0.32 + Math.random() * 0.28, r: 0.06 + Math.random() * 0.06, c: cor || corPo(), p: 1.6 }); } };
function pegadas(v, E, X, Y, Z, dt) {
  const S = v.b.pose.S; if (!S) return; const r = v.rumo || 0, sx = Math.sin(r), cz = Math.cos(r); if (E.anda > 0.72) { const n = Math.floor(v.passo / Math.PI + 0.4); if (n !== H9.pe) { H9.pe = n; const lado = n % 2 ? 0.1 : -0.1; po9(X + cz * lado - sx * 0.12, Y, Z - sx * lado - cz * 0.12, 2, 0.05, 0.35); } }
  if (S.trava) { S.trava = 0; po9(X + sx * 0.3, Y, Z + cz * 0.3, 6, 0.12, 0.9); } if (H9.noAr && !E.ar) { po9(X, Y, Z, 11, 0.18, 1.9); treme(1.6); } H9.noAr = E.ar ? 1 : 0; const g9 = E.golpe; if (g9 && g9.n === 3 && g9.f > 0.52) { if (!H9.bateu) { H9.bateu = 1; po9(X + sx * 0.75, Y, Z + cz * 0.75, 12, 0.2, 2.6); } } else H9.bateu = 0; void dt;
}
/* a cambalhota no ar: roda à volta da barriga, não dos pés */
function cambalhota(b, r, k, z) { const a = suave(k) * TAU, c = 0.86 * z, s = Math.sin(a) * c; b.rotation.x = a; b.position.y += c * (1 - Math.cos(a)); b.position.x -= Math.sin(r) * s; b.position.z -= Math.cos(r) * s; }
export function heroiNoMundo(V, t, dt, op) {
  usaHeroi(M.luis); const L = M.luis, S9 = saltoDe(L), F = FX.F, X = L.x * U, Z = L.y * U, Y = H(L.x, L.y); if (L.dragao > 0 && M.parado !== 'morto') { heroiDragao(V, t, dt, op); return; } const h = heroiAgora(), z = L.gigante > 0 ? 1.5 + 0.03 * Math.sin(t * 8) : 1, meio = J.sangue === 'meio' ? (L.corD === 'fogo' || !L.corD ? J.corD : L.corD) : '', pat = PAT9.v === undefined ? patamar() : PAT9.v, capa = J.capa || '', mas = M.mascara;
  const v = H9.v = mas ? V.de(L, 'mascara', () => pede('b.malakarN.', () => criaBicho('malakarN'))) : V.de(L, `h.${h.p}.${h.c}.${pat}.${J.rei ? 1 : 0}.${meio || ''}.${capa}.m`, () => heroi3(h, pat, { rei: J.rei, meio, capa: typeof capa === 'string' ? capa : '', pano: 1 })); if (!v) return; const b = v.b, G2 = L.golpe, sil0 = b.sil; if (!op && !sil0) silhueta(b); if (b.sil) b.sil.visible = !op && !CENA.on && M.parado !== 'morto'; const Ar = armaAtual(), solta2 = Ar.tipo === 'volta' && M.tiros.some(q => q.volta), k = solta2 || M.semArma || mas ? null : ARMA3[J.arma] || J.arma, lam = J.espada ? qualEspada() : 0, ka = k && !(J.arma === 'espada' && !J.espada && !J.feitos.treino && !J.feitos.chegada) ? k + '.' + lam : '';
  if (v.arma !== ka) { v.arma = ka; v.armaD = 1; if (b.arma_maoE) { b.arma_maoE.removeFromParent(); b.arma_maoE = null; } armaNaMao(b, null); if (ka) { const w = armaNaMao(b, k, lam); if (w) w.scale.setScalar(k === 'espada' ? 1.16 : 1.08); } if (b.sil) ordena9(b); } else if (!sil0 && b.sil) ordena9(b);
  const morto = M.parado === 'morto'; H9.morreu = morto ? H9.morreu + dt : 0; if (L.esq && H9.reb >= 1) H9.reb = 0; if (H9.reb < 1) H9.reb = Math.min(1, H9.reb + dt / 0.34); const anda = lim(v.vel / 3.1, 0, 1.15);
  V.poe(v, L.x, L.y, rumo2(L.dx, L.dy), z, S9.y + (L.alt || 0) * U, G2 ? 30 : 15); const noAr = S9.y > 0.05 || v.pula > 0.12, E = { anda: noAr ? 0 : anda < 0.08 ? 0 : anda, passo: v.passo, humor: morto ? undefined : M.chefe || G2 || L.sopro > 0 || M.monstros.some(m => m.alerta && !m.morto && !m.dorme && Math.abs(m.x - L.x) + Math.abs(m.y - L.y) < 300) ? 'raiva' : M.fim ? 'feliz' : 'calmo', fala: quemFala() === 'luis' && aFalar(), ar: noAr, vy: S9.y > 0.05 ? S9.vy : 1.5, dor: L.invul > 0.62 && dorT > 0.2, poder: L.sopro > 0 || H9.poder > 0 };
  if (H9.poder > 0) H9.poder -= dt; if (H9.reb < 1) { E.rebola = H9.reb; v.b.rotation.y = v.rumo = rumo2((L.esq || H9.dir || L).dx, (L.esq || H9.dir || L).dy); if (L.esq) H9.dir = L.esq; } if (morto) E.morto = Math.min(1, H9.morreu * 1.6); else if (G2) { const f = lim(G2.t / G2.dur, 0, 1), pes = !!Ar.golpes && !Ar.longo; E.golpe = { n: G2.n, f }; if (pes && f < 0.4) { delete E.golpe; E.prepara = f / 0.4; } else if (pes) E.golpe.f = (f - 0.4) / 0.6; } else if (Ar.tipo !== 'corte' && L.mira > 0) E.golpe = { n: 4, f: lim(1 - L.mira / 0.24, 0, 1) }; if (H9.festa > 0) { H9.festa -= dt; if (E.anda < 0.1 && !G2 && !noAr && !morto && !conversa && H9.festa < 1.7) E.festa = 1; } if (H9.ergue > 0) { H9.ergue -= dt; if (E.anda < 0.1 && !G2 && !noAr && !morto && !conversa && !E.festa) E.levanta = lim(1.7 - H9.ergue, 0.01, 1); } if (CENA.heroi) Object.assign(E, CENA.heroi(t, dt) || {}); if (S9.pica) { E.prepara = 1; delete E.golpe; } else if (S9.bateu) { S9.bateu -= dt / 0.3; if (S9.bateu > 0 && !G2) E.golpe = { n: 3, f: 1 - S9.bateu * 0.5 }; else S9.bateu = 0; } animaPessoa(b, dt, E); if (S9.volta < 1 && S9.y > 0.05) cambalhota(b, v.rumo || 0, S9.volta, z); if (ka && k === 'espada' && lam > 9 && !morto) brilhaEspada(b.arma_maoD, t, elAgora(), nivelE(elAgora())); if (S9.pica) for (let i = 0; i < 2; i++) grao3(X + (Math.random() - 0.5) * 0.5, Y + S9.y + 0.6 + Math.random(), Z + (Math.random() - 0.5) * 0.5, 0.5, 0.3, 0.1, i ? '#ffe27a' : '#ffffff', -2); if (!op) pegadas(v, E, X, Y, Z, dt); if (!mas) { const [k1, k2] = coresManto(h, { capa: typeof capa === 'string' ? capa : '' }); passaManto(vagaM(op ? op.nome || 'x' : 'eu'), b, dt, { cor: k1, cor2: k2, nivel: pat, rei: J.rei, chao: Y, w: 1 }); }
  const inv = L.invul > 0.3 && !L.esq && H9.reb >= 1 && !morto && !CENA.on; if (L.estrela > 0) pisca(b, 0.4, ['#ff5a8f', '#ffc022', '#8fe05a', '#5fd0ff', '#b07cf0'][Math.floor(t * 14) % 5]); else if (dorT > 0.42) pisca(b, 0.6, '#ff5a5f'); else if (inv) pisca(b, Math.sin(t * 24) > 0.1 ? 0.45 : 0, '#ffffff'); else if (L.efeito && L.efeito.pedra > 0) pisca(b, 0.18, '#c9c4d2'); else pisca(b, 0);
  contorno(b, mas ? '#c08cff' : L.estrela > 0 ? '#ffe27a' : L.gigante > 0 ? '#8fe05a' : L.forte > 0 ? '#ff7fb0' : null, 0.05); if (J.feitos.sombra && !morto) sombraAz3(X, Y, Z, v.rumo, z, t); else F.sombra(X, Y, Z, 0.42 * z * (1 - Math.min(0.5, S9.y * 0.3)), 0.32);
  if (L.forte > 0) FX.mantas.anel(FX.H, L.x, L.y, 24 + Math.sin(t * 9) * 3, 12, { cor: '#ff2e7e', cor2: '#ffb3d2', op: 0.8 }); if (L.estrela > 0) { const c = ['#ff5a8f', '#ffc022', '#8fe05a', '#5fd0ff', '#b07cf0'][Math.floor(t * 14) % 5]; if (!(L.estrela < 0.8 && Math.sin(t * 26) > 0)) F.veu(X, Y + 0.85 * z, Z, 0.95 * z, c, 0.24); if (Math.random() < 0.5) grao3(X + (Math.random() - 0.5), Y + Math.random() * 1.6, Z + (Math.random() - 0.5), 1.4, 0.45, 0.1, c); }
  for (const r of rasto) if (!r.dr) { const a = lim(r.vida * 2.2, 0, 0.5), y = H(r.x, r.y); F.veu(r.x * U, y + 0.55, r.y * U, 0.3 * z, '#bfe0ff', a, 0.48 * z); F.veu(r.x * U, y + 1.15 * z, r.y * U, 0.27 * z, '#ffffff', a); }
  if (L.sopro > 0) fogo3(L.x, L.y, 1.05 * z, Math.atan2(L.dy, L.dx), 0.96, 206, t, ['#ff5a1f', '#ffac2b', '#fff0a3']); const ef = Object.keys(L.efeito || {}); ef.forEach((p, i) => { const c = POCOES[p].cor, acaba = L.efeito[p] < 3 && Math.sin(t * 18) > 0; if (acaba) return; for (let q = 0; q < 4; q++) { const a = t * 3.4 + q * TAU / 4 + i * 0.7, r = 0.62 + i * 0.13; F.gota(X + Math.cos(a) * r, Y + 0.6 + i * 0.25 + Math.sin(t * 4 + q) * 0.12, Z + Math.sin(a) * r, 0.085, c); } FX.mantas.anel(FX.H, L.x, L.y, 24 + i * 6, 5, { cor: c, op: 0.75 }); });
  if (L.lento > 0) for (let i = 0; i < 5; i++) { const a = t * 5 + i * 1.26; F.gota(X + Math.cos(a) * 0.42, Y + 1.35 + Math.sin(a * 2) * 0.08, Z + Math.sin(a) * 0.42, 0.075, '#ffffff'); } if (L.pedraE) for (let i = 0; i < 4; i++) { const a = t * 1.8 + i * TAU / 4; F.usa('pedrinha', m => m.junta(FORMAS.pedra(), [0, 0, 0], 0.16, ['#6f7a54', '#9aa37a']), X + Math.cos(a) * 0.75, Y + 0.7 + Math.sin(t * 2 + i) * 0.1, Z + Math.sin(a) * 0.75, a, 1); }
  if (!morto) corte3(L, 0.78 * z, z, Ar.golpes ? { chicote: '#6bab34', tridente: '#4fb8f5', martelo: '#f0c81c' }[J.arma] || Ar.cor || '#93a0b6' : FX.corLuz ? FX.corLuz(semCor().sombra) : semCor().sombra); if (Ar.carga && L.recarga > 0) vida3(L.x, L.y, -0.12, 30, 1 - L.recarga / Ar.recarga, '#ffc022', '#5a4a30'); else if (Ar.carga && L.balas > 0 && L.balas < Ar.carga) desenhoEm(L.x, L.y, -0.1, () => { for (let i = 0; i < L.balas; i++) e((i - (L.balas - 1) / 2) * 6, 0, 2.2, 2.2, '#ffd84a'); });
  if (op) nomeH(op, L, 1.95 * z); else if (!morto && !(M.parado && conversa) && !CENA.on) marca9(L, z, t, dt, Math.max(S9.y, v.pula || 0) + 1.78 * z, mas ? '76' : String(meuNivel()));
  if (mas) for (let i = 0; i < 5; i++) { const a = t * 2.6 + i * TAU / 5; F.gota(X + Math.cos(a) * 0.78, Y + 0.85 + Math.sin(a * 1.4) * 0.22, Z + Math.sin(a) * 0.78, 0.1, i % 2 ? '#ff2e7e' : '#8f6bd6'); }
}
export const heroiFazPoder = () => { H9.poder = 0.5; };
/* ---------- O herói em dragão ---------- */
function heroiDragao(V, t, dt, op) {
  const L = M.luis, F = FX.F, c9 = typeof DOIS !== 'undefined' && DOIS ? null : window.CORES3 && CORES3.corEscolhida(), c = c9 || CORES_D[L.corD] || CORES_D.fogo, v = V.de(L, `dr.${c9 ? c9[0] : L.corD}`, () => dragao3(c[0], c[1])); if (!v) return; H9.v = v; const b = v.b, X = L.x * U, Z = L.y * U, Y = H(L.x, L.y), G2 = L.golpe, f = G2 ? lim(G2.t / G2.dur, 0, 1) : 0, z = (0.92 + 0.03 * Math.max(0, grauDe('dragao') - 1) + (J.sangue === 'inteiro' ? 0.13 : 0)) * 0.86, mg = L.merg, acaba = L.dragao < 2.4 && Math.sin(t * 22) > 0.2;
  if (mg) { const k = lim(mg.t / mg.dur, 0, 1); FX.mantas.circulo(FX.H, mg.x, mg.y, 118, { cor: '#ffaa3c', cor2: '#ffe6aa', f: k }); } let r = rumo2(L.dx, L.dy); if (G2 && G2.n === 2) r += f * TAU; const pica9 = G2 && !mg ? Math.sin(Math.min(1, f * 1.15) * Math.PI) : 0, alto = (1.15 + Math.sin(t * 2.3) * 0.14) * (1 - pica9 * 0.72) + L.alt * U * 1.5; /* voa a sério, e pica para cada golpe */ V.poe(v, L.x, L.y, r, z, alto, G2 && G2.n === 2 ? 60 : 9); const gir = difAng(H9.r0 === undefined ? r : H9.r0, r); H9.r0 = r; v.inc = lerp(v.inc || 0, lim(gir * 5, -0.5, 0.5), Math.min(1, dt * 8));
  animaBicho(b, dt, { voa: 1, anda: 0, passo: v.passo, forca: v.vel > 4 || L.esq, sopra: L.soproD > 0, inclina: v.inc, pica: mg ? Math.cos(lim(mg.t / mg.dur, 0, 1) * Math.PI) * -0.55 : 0, prepara: 0, ataca: G2 ? f : 0, fala: quemFala() === 'luis' && aFalar() }); if (G2 && !mg) b.rotation.x = Math.sin(f * Math.PI) * 0.45; if (dorT > 0.42) pisca(b, 0.5, '#ff5a5f'); else if (L.invul > 0.3 && !L.esq && !mg && Math.sin(t * 24) > 0.2) pisca(b, 0.35, '#ffffff'); else pisca(b, 0); contorno(b, acaba ? '#ff5a4d' : c[1], 0.05); F.sombra(X, Y, Z, 1.0 - alto * 0.12, 0.3, '#1c1030', 0.8);
  for (const q of rasto) if (q.dr) F.veu(q.x * U, H(q.x, q.y) + 1.1, q.y * U, 0.6, c[1], q.vida * 1.4, 0.4); if (L.esq) rasto.push({ x: L.x, y: L.y, v: L.vira, vida: 0.2, dr: 1 }); if (L.soproD > 0) fogo3(L.x + L.dx * 26, L.y + L.dy * 26, alto + 1.35, Math.atan2(L.dy, L.dx), 1.04, 240, t, CORES_FOGO[L.corD] || CORES_FOGO.fogo, 46); corte3(L, 0.95 + alto * 0.6, 1, c);
  desenhoEm(L.x, L.y, -0.25, g => { const w = 52, k = lim(L.dragao / (L.dragaoMax || 18), 0, 1); g.fillStyle = TINTA; g.beginPath(); g.roundRect(-w / 2 - 3, -6, w + 6, 12, 6); g.fill(); g.fillStyle = acaba ? '#ff5a4d' : c[0]; g.beginPath(); g.roundRect(-w / 2, -3, Math.max(3, w * k), 6, 3); g.fill(); }); if (op) nomeH(op, L, alto + 2.75 * z + 0.2); else rotulo(String(meuNivel()), L.x, L.y, alto + 2.75 * z + 0.62, 24, '#ffffff', 1);
}
/* ---------- Os clones de luz ---------- */
export function clone3(V, o, t, dt) { const h = heroiAgora(), v = V.de(o, 'clone', () => { const b = heroi3(h, patamar(), { prata: 1 }); armaNaMao(b, 'espada', J.espada ? qualEspada() : 0); return b; }); if (!v) return; const gx = o.alvo ? o.alvo.x - o.x : o.vira || 1, gy = o.alvo ? o.alvo.y - o.y : 0; V.poe(v, o.x, o.y, v.vel > 0.6 && !(o.gesto > 0) ? rumo2(o.x - (v.x0 === undefined ? o.x - 1 : v.x0), o.y - (v.y0 === undefined ? o.y : v.y0)) : rumo2(gx, gy), 0.95, 0); v.x0 = o.x; v.y0 = o.y; animaPessoa(v.b, dt, { anda: lim(v.vel / 3, 0, 1), passo: v.passo, humor: 'raiva', golpe: o.gesto > 0 ? { n: Math.floor(o.t * 3) % 2, f: 1 - o.gesto / 0.24 } : undefined }); pisca(v.b, 0.3, '#a9b8ff'); contorno(v.b, '#8ea6ff', 0.045); FX.F.sombra(o.x * U, H(o.x, o.y), o.y * U, 0.35, 0.25); }
/* ---------- A sombra do Azrakh ---------- */
const SOMBRA = m => { const c = '#240d42', o = { luz: 1, fino: 1 }; m.leque([[-0.2, 0, 0], [-0.34, 0, -0.45], [-0.3, 0, -0.85], [-0.42, 0, -1.1], [-0.4, 0, -1.42], [-0.5, 0, -1.82], [-0.24, 0, -1.6], [0, 0, -1.66], [0.24, 0, -1.6], [0.5, 0, -1.82], [0.4, 0, -1.42], [0.42, 0, -1.1], [0.3, 0, -0.85], [0.34, 0, -0.45], [0.2, 0, 0]], c, o); }, ASA = m => m.leque([[0.22, 0, -0.62], [0.75, 0, -1.32], [1.4, 0, -1.28], [1.2, 0, -0.95], [1.25, 0, -0.66], [0.9, 0, -0.74], [0.72, 0, -0.44], [0.5, 0, -0.56]], '#240d42', { luz: 1, fino: 1 }), OLHO = m => { for (const s of [-1, 1]) m.leque([[s * 0.16 - 0.07, 0, -1.26], [s * 0.16, 0, -1.34], [s * 0.16 + 0.07, 0, -1.26], [s * 0.16, 0, -1.2]], '#ff9d1f', { luz: 1, fino: 1 }); };
let vS = null; const matS = () => vS || (vS = [new T.MeshBasicMaterial({ color: '#240d42', transparent: true, opacity: 0.5, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }), new T.MeshBasicMaterial({ color: '#ff9d1f', depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 })]);
export function sombraAz3(X, Y, Z, rumo, k, t) { const F = FX.F, m = matS(), b = 0.72 + Math.sin(t * 3.2) * 0.2, r = rumo * 0.35; F.usa('saz', SOMBRA, X, Y + 0.06, Z, r, k, { mat: m[0], tinta: 0, ordem: 1 }); for (const s of [1, -1]) F.usa('sazA' + s, q => (s > 0 ? ASA(q) : q.em([0, 0, 0], [0, 0, 0], [-1, 1, 1], ASA)), X, Y + 0.06, Z, r, [b * k, k, k], { mat: m[0], tinta: 0, ordem: 1 }); if (Math.sin(t * 0.9) < 0.985) F.usa('sazO', OLHO, X, Y + 0.065, Z, r, k, { mat: m[1], tinta: 0, ordem: 2 }); }
