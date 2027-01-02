/* =====================================================================
   VISTA: um quadro do mundo. Faz o que o «desenhaMundo» do 2D fazia, mas
   em 3D: põe cada coisa no sítio que as contas dizem, move a câmara e
   escreve por cima os números e os nomes.
   ===================================================================== */
import { T, G, TAU, lim, lerp, suave, difAng, chega } from './base.js';
import { U, Mantas } from './chao.js';
import { ECRA, CAM, segueCam, plano, largaPlano, furo, furo2, desenha, noEcra } from './motor3.js';
import { Fila } from './fila.js';
import { FX, passaGraos, desenhaGraos, desenhaAneis, desenhaEnfs, desenhaOrbes, fogo3, feixe3 } from './efeitos3.js';
import { Vivos, monstro3, heroiNoMundo, clone3, quemFala, aFalar, pessoa3 } from './vivos.js';
import { DEST, zoom9 } from './destaque3.js';
import { SALTO, pintaMolas } from './salto3.js';
import { pintaAcao } from './acao3.js';
import * as C3 from './coisas3.js';
import { MUNDO, SITIOS3, constroi3, passaMundo, idDaqui } from './mundo3.js';
import { LETRA, poeAltura, limpaTela, desenhaRotulos, desenhaLetreiros, desenhaBaloes3, desenhaSinais, rotulo, limpaRotulos } from './sobre.js';

import { PALCO, sai } from './palco3.js';
import { passaUniverso } from './ilhas3.js';
import { desviaOlho } from './olho3.js';
import { passaErva } from './erva3.js';
import { acabaMantos } from './manto.js';
import { socoCam, acertaCam } from './peso3.js';
import { TUNEL, passaTunel } from './tunel3.js';
import { CENA, camaraCena, furoCena, pintaCena, longeCena } from './cena3.js';

export let V = null;
export function fazVista() { FX.q = 1; FX.F = new Fila(G.cena); FX.mantas = new Mantas(G.cena); FX.soltos = new T.Group(); G.cena.add(FX.soltos); V = window.VIVOS3 = new Vivos(G.cena); poeAltura((x, y) => FX.H(x, y)); window.V3 = V; window.FX3 = FX; window.MUNDO3 = MUNDO; window.G3 = G; window.CAM3 = CAM; window.ECRA3 = ECRA; }
/* mudou de lugar: ficam livres os bonecos de antes e constrói-se o sítio novo */
export function novoMundo() { V.larga(); FX.F.larga(); FX.anelM && FX.anelM.removeFromParent(); FX.grao = []; for (const o of FX.soltos.children.slice()) { o.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) q.material.dispose(); }); FX.soltos.remove(o); } SALTO.y = SALTO.vy = 0; CAM.cena = CAM.volta = null; CAM.livre = 0; constroi3(); V.teto = 40; CAM.yaw = 0; const L = M.luis; L.dx = 0; L.dy = -1; }
/* esconde o mundo inteiro (para as cenas, o duelo, a multidão...) */
export function escondeMundo(v) { if (v) { FX.q++; acabaMantos(); } for (const o of [MUNDO.g, FX.F && FX.F.g, FX.mantas && FX.mantas.g, FX.soltos, V && V.g]) if (o) o.visible = !v; }

export function comeca3(dt) { FX.q++; FX.F.comeca(); FX.mantas.comeca(); V.comeca(dt); passaGraos(dt); }
export function acaba3(dt) { V.acaba(dt); acabaMantos(); V.teto = 2; FX.F.acaba(); FX.mantas.acaba(); C3.acabaCromos(); for (const o of FX.soltos.children) if (o.q3 !== FX.q) o.visible = false; if (FX.anelM && FX.anelUso !== FX.q) FX.anelM.visible = false; }

/* ---------- O vermelho no chão mostra sempre onde vem o golpe ---------- */
export function avisos3(t) {
  const MT = FX.mantas, H = FX.H; for (const m of M.monstros) {
    const a = m.acao; if (!a || a.fase === 'rec' || m.nasce > 0) continue; const G2 = a.G, prep = a.fase === 'prep', f = prep ? lim(a.t / a.dur, 0, 1) : 1, an = Math.atan2(a.dy, a.dx), op = { f, op: prep ? 1 : 1.25 }; switch (G2.modo) {
      case 'corte': MT.fatia(H, m.x, m.y, G2.raio, an, G2.arco, op); break; case 'nuvem': case 'gira': MT.circulo(H, m.x, m.y, G2.raio, op); break;
      case 'investe': if (prep) MT.tira(H, m.x, m.y, Math.min(230, G2.vel * G2.dur + 20) + 14, m.r * 0.85, an, op); break; case 'pulo': if (prep) { const L = M.luis, al = m.alvoP || L, n = Math.min(dist(m, al), G2.vai); MT.circulo(H, m.x + a.dx * n, m.y + a.dy * n, m.r + 6, op); } break;
      case 'salta': MT.circulo(H, a.x, a.y, m.r + 28, op); break; case 'feixe': if (prep) MT.tira(H, m.x, m.y, G2.longo, G2.larg, an, op); feixe3(m.x, m.y, (m.r * U) + 0.35 + (m.voa ? 0.5 : 0), a.dx, a.dy, G2.longo, G2.larg, t, prep, f); break;
      case 'tiro': if (G2.mira && prep) MT.tira(H, m.x + a.dx * 20, m.y + a.dy * 20, 350, 2.5 + f * 2.5, an, { f, op: 1.1 }); break;
      case 'sopro': MT.fatia(H, m.x, m.y, G2.raio, an, G2.arco, op); if (!prep) { const c = m.esp === 'besta' ? [CORES_BESTA[elemDe(m)][0], CORES_BESTA[elemDe(m)][1], '#ffffff'] : [['#ff5a1f', '#ffac2b', '#fff0a3'], ['#3f9fe6', '#a8e2fb', '#ffffff'], ['#f0a01c', '#ffe27a', '#ffffff']][Math.min(2, m.fase)]; fogo3(m.x + a.dx * m.r * 0.6, m.y + a.dy * m.r * 0.6, m.r * U * 1.9, an, G2.arco * 0.94, G2.raio, t, c, 60); } break;
      case 'onda': if (prep) MT.circulo(H, m.x, m.y, m.r + 14 + Math.sin(t * 20) * 4, op); break;
    }
  }
  for (const q of M.marcas) C3.marca3(q, t);
}

/* ---------- Câmara ---------- */
/* Onde está quem fala? Devolve um ponto do mapa, ou null se não estiver aqui */
export function ondeEsta(q) {
  if (q === 'luis') return M.luis; const L = M.luis; let l = []; for (const [k, c] of [[M.gente, 'quem'], [M.pessoas, 'q'], [M.alunos, 'quem'], [M.tropa, 'quem'], [M.guardas, 'quem']]) if (k) for (const o of k) if ((o[c] || o.q || o.quem) === q && !o.fora) l.push(o); if (q === 'ines' && M.jaula && !M.jaula.aberta) l.push(M.jaula); if ((q === 'mae' || q === 'pai') && M.gaiola) l.push(M.gaiola); if (q === 'princesa' && M.princesa) l.push(M.princesa); if (/^dragao/.test(q) && M.amigo) l.push(M.amigo); for (const m of M.monstros) if (m.esp === q || m.quem === q) l.push(m); if (!l.length) return null; l.sort((a, b) => dist(a, L) - dist(b, L)); return dist(l[0], L) < 620 ? l[0] : null;
}
const FAL = { chave: '', de: null, para: null };
/* Quanto é que o que está entre a câmara e as pessoas estorva? (tudo em pontos do mapa) */
export function estorva(cx, cy, px, py, foge) { let c = 0; const dx = px - cx, dy = py - cy, l2 = dx * dx + dy * dy || 1, ve = (x, y, r, k = 1) => { const t = lim(((x - cx) * dx + (y - cy) * dy) / l2, 0, 0.93), d = Math.hypot(x - cx - dx * t, y - cy - dy * t); if (d < r + 16) c += k * (r + 16 - d) * (1.3 - t); }; for (const o of M.obst) if (o.tipo !== 'pote' && o.tipo !== 'lava') ve(o.x, o.y, o.tipo === 'arvore' || o.tipo === 'grande' ? 48 : o.r, o.tipo === 'nada' ? 1.6 : 1); for (const q of M.predios || []) ve(q.x, q.y - 14, 58, 2.2); if (M.muro && J.obras.muralha) for (const q of M.muro.l) if (Math.abs(q.x - cx) < 500 && Math.abs(q.y - cy) < 400) ve(q.x, q.y, 14, 1.4); if (M.amigo) ve(M.amigo.x, M.amigo.y, 66, 2); for (const m of M.monstros) if (!foge.includes(m)) ve(m.x, m.y, m.r, 0.8); for (const l of [M.gente, M.povo, M.pessoas, M.alunos, M.tropa]) if (l) for (const p of l) if (!foge.includes(p) && !p.fora) ve(p.x, p.y, 10, 0.7); if (M.brechas) for (const b of M.brechas) if (!b.fechada) ve(b.x, b.y, 22); const q = Math.hypot(cx, cy) - bordaEm(M, Math.atan2(cy, cx)); if (q > 0) c += q * 0.12; return c; }
/* Um plano de lado, com as duas pessoas dentro do ecrã, do lado onde houver menos coisas à frente */
function enquadra(L, o) {
  const ax = L.x * U, az = L.y * U, bx = o.x * U, bz = o.y * U, dx = bx - ax, dz = bz - az, d = Math.max(0.6, Math.hypot(dx, dz)), ux = dx / d, uz = dz / d, gr = o.r ? Math.max(1, o.r * U * 1.5) : o === M.amigo ? 3 : 1, hf = Math.atan(Math.tan(CAM.fov0 * Math.PI / 360) * ECRA.W / ECRA.H), junto = d < 7, w = (junto ? d + 1.5 + gr : gr * 2 + 1.4) / 2, D = Math.max(3.4 + gr, w / Math.tan(hf) * 1.02), mx = junto ? (ax + bx) / 2 : bx, mz = junto ? (az + bz) / 2 : bz, y0 = FX.H(o.x, o.y), k = ECRA.alto ? 0.16 : 0.3; let m = null, melhor = 1e9; const e = G.camara.matrixWorld.elements;
  for (const s of [1, -1]) for (const tw of [-0.36, -0.85, 0.2, 0.75, -1.25]) { let vx = -uz * s + ux * tw, vz = ux * s + uz * tw; const n = Math.hypot(vx, vz); vx /= n; vz /= n; const cx = mx + vx * D * Math.cos(k), cz = mz + vz * D * Math.cos(k), c = estorva(cx / U, cz / U, mx / U, mz / U, [o, L]) + (vz < 0 ? 9 : 0) + Math.abs(tw + 0.36) * 9 + (vx * e[8] + vz * e[10] < 0 ? 5 : 0); if (c < melhor) { melhor = c; m = [cx, cz]; } } FAL.de = [m[0], Math.max(y0 + 1.0 + D * Math.sin(k) + gr * 0.2, FX.H(m[0] / U, m[1] / U) + 0.7), m[1]]; FAL.para = [mx, y0 + (ECRA.alto ? 0.35 : 0.55) + gr * 0.3, mz]; FAL.y0 = y0; FAL.r = Math.min(3.4, w + 0.35);
}
function camaraFala(dt) {
  const L = M.luis, q = quemFala(); let o = q && q !== 'luis' ? ondeEsta(q) : null; if (!o) { const l = conversa.linhas.map(z => z[0]).filter(z => z && z !== 'luis'); for (const z of l) { o = ondeEsta(z); if (o) break; } } if (!o) return false; const ch = `${Math.round(o.x / 30)},${Math.round(o.y / 30)},${Math.round(L.x / 30)},${Math.round(L.y / 30)}`;
  if (FAL.chave !== ch || !CAM.cena) { FAL.chave = ch; enquadra(L, o); }
  plano(FAL.de, FAL.para, CAM.corte ? 0 : 0.75, dt); CAM.corte = 0; return true;
}
function camara3(dt) {
  if (CENA.on && camaraCena(dt || 0)) return; if (FIM9.f && FIM9.f(dt || 0)) return; const L = M.luis, D = M.desafio, S = SITIOS3[MUNDO.id] || {}, at = ECRA.alto; if (conversa && !conversa.fundo && dt >= 0 && camaraFala(dt || 0.016)) return; if (CAM.cena) { largaPlano(0.6); }
  /* a passear, a câmara fica baixa e vê-se o céu e o horizonte; quando há luta sobe e afasta-se, para caberem todos os inimigos. Se uma casa estiver à frente, sobe também */
  const drg = L.dragao > 0, H0 = FX.H(L.x, L.y), o = { x: L.x * U + L.vx * U * 0.2, z: L.y * U + L.vy * U * 0.2, y: H0 + 1.25 + (drg ? 2.0 : 0) + SALTO.y * 0.35 + Math.max(0, SALTO.y - 1.7) * 0.5, dist: (at ? 7.9 : 7.1) + Math.max(0, SALTO.y - 1.5) * 0.5, pitch: 0.33, sobe: at ? 0.9 : 0.58, vx: L.vx * U, vz: L.vy * U }; if (drg) { o.dist += 3.2; o.pitch += 0.06; } if (L.gigante > 0) o.dist += 1.8; const A = M.anel, chefe = M.chefe && !M.chefe.dorme ? M.chefe : null;
  if (M.olha) { o.x = M.olha.x * U; o.z = M.olha.y * U; o.y = FX.H(M.olha.x, M.olha.y) + 1.2; o.dist = 11; o.pitch = 0.62; o.k = 3.5; }
  else if (D) { if (A) { o.x = lerp(L.x, A.x, 0.62) * U; o.z = lerp(L.y, A.y, 0.62) * U; o.dist = at ? 14 : 10.8; o.pitch = 0.98; o.y -= 0.6; if (D.tipo === 'luz' || D.tipo === 'soma') { o.x = A.x * U; o.z = A.y * U; o.dist = at ? 15.5 : 11.6; o.pitch = 1.08; o.yaw = 0; o.kYaw = 3; } if (D.luz9) { o.yaw = D.yaw9; o.kYaw = 3; if (at) o.sobe = 1.9; else if (ECRA.H < 480) { /* telemóvel deitado: a pergunta fica à esquerda, o anel chega-se à direita */ const k = lim(0.95 + (844 - ECRA.W) / 150, 0.6, 1.5); o.dist *= lim(380 / ECRA.H, 1, 1.22); o.x -= Math.cos(D.yaw9) * k; o.z += Math.sin(D.yaw9) * k; } } } else { o.dist += 2.5; o.pitch = 0.72; } }
  else if (chefe || (A && !M.raide)) { const c = chefe || A, dx = L.x - c.x, dy = L.y - c.y, d = Math.hypot(dx, dy), gr = chefe ? chefe.r * U : 1; o.dist = (at ? 11.2 : 9.2) + gr * 1.3; o.pitch = 0.68; o.x = lerp(L.x, c.x, 0.3) * U; o.z = lerp(L.y, c.y, 0.3) * U; if (d > 34) { o.yaw = Math.atan2(dx, dy); o.kYaw = lim(d / 130, 0.35, 1.5); } }
  else if (M.raide) {      // ao pé do portão atacado, a câmara fica do lado de dentro e olha para fora
    o.dist = at ? 12.4 : 10.4; o.pitch = 0.74; let p = null, md = 430; for (const l of M.raide.lados || []) { const q = PORTAS[l], d = Math.hypot(q.x - L.x, q.y - L.y); if (d < md) { md = d; p = q; } } if (p) { o.yaw = Math.atan2(-p.nx, -p.ny); o.kYaw = 1.3; }
  }
  if (L.esq) o.fov = CAM.fov0 + 7; if (S.camara) S.camara(o, L); const perto = M.parado || D || chefe ? 0 : M.monstros.reduce((n, m) => n + (m.alerta && !m.morto && dist(m, L) < 270 ? 1 : 0), 0); if (perto) { /* mais inimigos, mais longe; mas o herói nunca fica pequenino */ const q = lim((perto - 1) / 8, 0, 1); o.dist = Math.max(o.dist, at ? lerp(8.2, 10.8, q) : lerp(7.6, 9.8, q)); o.pitch = Math.max(o.pitch, at ? lerp(0.56, 0.9, q) : lerp(0.5, 0.78, q)); o.sobe = lerp(o.sobe * 0.6, 0, q); if (at) o.fov = Math.max(o.fov || 0, lerp(61, 66, q)); } if (!D && !M.olha) { /* a distância que se escolheu nas definições */ const luta9 = perto || chefe || M.raide, k = luta9 ? 1 + (CAM.longe - 1) * 0.7 : CAM.longe; o.dist *= k; o.sobe = (o.sobe || 0) * k; if (!luta9) o.pitch += (k - 1) * 0.06; } if (DEST.perto > 0) { const k = zoom9(); o.dist *= k; o.pitch *= lerp(0.62, 1, (k - 0.5) * 2); } if (!o.fixa && !(D && D.luz9)) { const solta = o.yaw === undefined && CAM.livre <= 0, a = desviaOlho(o, o.yaw === undefined ? CAM.yaw : o.yaw, CAM.corte ? 0 : dt, perto ? 7 : 5, solta); if (a && solta) CAM.yaw += CAM.corte ? a : lim(a * 2, -1, 1) * dt * 1.15; } if (M.parado && !conversa && M.parado !== 'morto' && M.parado !== 'duelo') { o.vx = o.vz = 0; } segueCam(o, dt);
}

/* a câmara do fim de uma luta de chefe (jornada3.js) */
export const FIM9 = { f: null };
/* ---------- Pó, neve e faúlhas no ar ---------- */
const AR_N = 44; let ar3 = null; export function poNoAr(t, dt) { const n = (temaAtual() || {}).ar, sobe = n !== 'neve' && n !== 'cinza' && n !== 'chuva', c = { neve: '#ffffff', cinza: '#d8cbbd', esporo: '#e6ffb0', faulha: '#ffa63d', estrela: '#ffd3e4', bolha: '#ffffff', chuva: '#c9d8ff' }[n] || '#ffffff'; if (!ar3) ar3 = Array.from({ length: AR_N }, () => [Math.random(), Math.random(), Math.random(), 0.5 + Math.random(), Math.random() * 9]); const X = CAM.x, Z = CAM.z, R = 9; for (const p of ar3) { p[1] += (sobe ? 1 : -1) * p[3] * dt * (n === 'neve' ? 0.13 : n === 'chuva' ? 1.6 : 0.06); p[1] = (p[1] + 1) % 1; p[0] = (p[0] + Math.sin(t * 0.9 + p[4]) * dt * 0.02 + 1) % 1; const x = ((p[0] * 2 * R - X) % (2 * R) + 2 * R) % (2 * R) - R + X, z = ((p[2] * 2 * R - Z) % (2 * R) + 2 * R) % (2 * R) - R + Z, y = CAM.y - 1 + p[1] * 5.5, r = (n === 'neve' ? 0.045 : 0.03) * p[3] * (n === 'neve' ? 1 : 0.6 + 0.4 * Math.sin(t * 2 + p[4])); FX.F.gota(x, y, z, r, c, n === 'chuva' ? r * 7 : r); } }

/* ---------- Um quadro ---------- */
export function desenhaMundo3(dt) {
  acertaCam(G.camara);   if (PALCO.id) sai(); if (G.camara.view && G.camara.view.enabled) G.camara.clearViewOffset(); LETRA.fixa = 0; const t = relogio, L = M.luis, Fz = forca(), D = M.desafio, F = FX.F, S = SITIOS3[MUNDO.id] || {}; if (MUNDO.M !== M || !MUNDO.g) novoMundo(); G.relogio = t; escondeMundo(false); comeca3(dt);
  camara3(dt); passaMundo(longeCena(S.longe)); { const q = G.camara.position, dx = CAM.x - q.x, dz = CAM.z - q.z, n = Math.hypot(dx, dz) || 1; passaErva(CAM.x + dx / n * 3.2, CAM.z + dz / n * 3.2, L.x * U, L.y * U, SALTO.y < 0.3 && !(L.dragao > 0)); }
  const X = L.x * U, Z = L.y * U, Y = FX.H(L.x, L.y), LV = [], camp = CAM.x, camz = CAM.z, ve = (o, m = 0) => { const p = noEcra(o.x * U, FX.H(o.x, o.y) + 0.8, o.y * U); return p.d > -2 && p.d < (CENA.on ? 62 : 34) + m && p.x > -170 - m * 9 && p.x < ECRA.W + 170 + m * 9; }; void camp; void camz; void LV;
  if (FX.passaDia) FX.passaDia(dt); if (S.quadro) S.quadro(t, dt, V, Fz, ve); passaUniverso(t); if (FX.pintaDia) FX.pintaDia(t, ve); if (FX.pintaVida) FX.pintaVida(t, dt || 0, ve);
  for (const [i, b] of M.brechas.entries()) if (ve(b, 12)) C3.brecha3(b, i, t, D);
  for (const q of M.armadilhas) if (ve(q)) C3.armadilha3(q, t); if (M.anel && !M.anel.oculto) C3.anelLuz3(M.anel, t, !!M.chefe); if (D && D.raio) C3.raioLuz3(D.raio, t, D.acesa); avisos3(t);
  for (const it of M.itens) if (ve(it)) C3.item3(it, t); for (const o of M.objs) C3.objeto3(o, t); if (M.fonte && !M.fonte.poco && ve(M.fonte, 4)) C3.fonte3(M.fonte, t); for (const p of M.pedras) if (ve(p, 6)) C3.runa3(p, t); if (M.jaula && ve(M.jaula, 6)) C3.jaula3(V, M.jaula, t); if (M.alma) C3.alma3(M.alma, t);
  if (M.princesa) princesa3(t); if (M.gaiola) gaiola3(t); if (M.amigo) amigo3(t); if (M.saida && !M.academia) saida3(t, ve);
  // quem está mais perto é feito primeiro
  const l = M.monstros.filter(m => ve(m, m.r > 40 ? 8 : 0)); if (l.length > 3) l.sort((a, b) => dist(a, L) - dist(b, L)); l.forEach((m, i) => { if (i < 22) monstro3(V, m, t, Fz); }); selo3(t); heroiNoMundo(V, t, dt); for (const c of M.clones) clone3(V, c, t, dt); for (const v of M.ventos) C3.vento3(v, t); if (M.elemental) C3.elemental3(V, M.elemental, t, dt); if (M.socorro) socorro3(M.socorro, t); pintaCena(t, dt, V);
  for (const q of M.meteoros) if (q.t > 0) C3.meteoro3(q, t); for (const b of M.tiros) if (ve(b)) C3.bala3(b, t); for (const o of M.ondas) C3.onda3(o);
  pintaMolas(t); pintaAcao(t); if (FX.pintaLuz) FX.pintaLuz(t); if (FX.pintaMagias) FX.pintaMagias(dt); desenhaEnfs(t); desenhaAneis(); desenhaGraos(); desenhaOrbes(L); poNoAr(t, dt); acaba3(dt); if (M.raide && !CENA.on) furoPortao(L); if (CENA.on && !CENA.semCam) furoCena(); else if (CAM.cena && FAL.para) furo(FAL.para[0], FAL.y0 + 0.95, FAL.para[2], FAL.r); else if (D && D.luz9 && M.anel) furoAnel(M.anel); else furo(X, Y + (L.dragao > 0 ? 1.7 : 0.95) + SALTO.y, Z, conversa ? 0 : L.dragao > 0 ? 1.9 : 1.15 * (L.gigante > 0 ? 1.5 : 1)); G.camara.updateMatrixWorld(); socoCam(G.camara); if (tremor > 0) { G.camara.position.x += (Math.random() - 0.5) * tremor * 0.012; G.camara.position.y += (Math.random() - 0.5) * tremor * 0.012; }
  passaTunel(dt, MUNDO.id); G.camara.updateMatrixWorld(); porCima3(t, Fz, D, S); desenha({ x: CAM.x, y: Y, z: CAM.z }, CAM.d > 12 ? 19 : 15);      // o mundo vem no fim: antes, o estúdio pode ter usado um canto da tela
}
/* num desafio da espada vê-se o anel inteiro: o que estiver entre ele e a câmara fica transparente */
function furoAnel(A) { const q = G.camara.position, y = FX.H(A.x, A.y) + 0.6, x = A.x * U, z = A.y * U, r = A.r * U, dx = q.x - x, dy = q.y - y, dz = q.z - z, n = Math.hypot(dx, dy, dz) || 1, f = Math.min(r + 0.7, n * 0.5) / n; furo(x + dx * f, y + dy * f, z + dz * f, r * 1.5); }
/* num ataque, com o portão fechado, vê-se através dele quem está do outro lado */
function furoPortao(L) { let P = null, md = 520; for (const l of M.raide.lados || []) { const q = PORTAS[l], d = Math.hypot(q.x - L.x, q.y - L.y); if (d < md && !portaPartida(l)) { md = d; P = q; } } if (!P || muroEm(L.x, L.y).d > 0) return; let x = 0, y = 0, n = 0; for (const m of M.monstros) if (!m.morto && Math.hypot(m.x - P.x, m.y - P.y) < 190 && muroEm(m.x, m.y).d > 0) { x += m.x; y += m.y; n++; } if (!n) return; x /= n; y /= n; G.camara.updateMatrixWorld(); furo2(x * U, FX.H(x, y) + 0.8, y * U, 2.7); G.furo2 = 1; }
/* O que se escreve por cima: números, nomes, balões, setas e a borda vermelha */
function porCima3(t, Fz, D, S) {
  limpaTela(); if (TUNEL.tapa) { rotulosFora(); marcas4 = []; desenhaVinheta(); if (apresenta) desenhaApresenta(); desenhaManche(); return; } if (S.antes) S.antes(t); const fal = (conversa && !conversa.fundo) || CENA.on; if (fal) rotulosFora(); desenhaRotulos(); if (S.porCima) { S.porCima(t); g.setTransform(DPR, 0, 0, DPR, 0, 0); } if (!fal) desenhaSinais(t); else marcas4 = []; desenhaBaloes3(); desenhaLetreiros(); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (M.paraT > 0) { g.fillStyle = `rgba(140,80,230,${0.16 + 0.05 * Math.sin(t * 9)})`; g.fillRect(0, 0, W, H); }
  if (!M.parado && !D) setas(Fz); if (M.raide && M.raide.quatro && !M.parado) rosa3(); desenhaVinheta(); if (apresenta) desenhaApresenta(); desenhaManche();
}
const rotulosFora = () => limpaRotulos();
/* a rosa dos ventos dos quatro portões roda com a câmara: o N aponta sempre para o norte */
function rosa3() { g.save(); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.translate(48, H < 480 ? H * 0.5 : 268); g.scale(0.62, 0.62); g.fillStyle = 'rgba(28,19,32,.55)'; g.beginPath(); g.arc(0, 0, 78, 0, TAU); g.fill(); g.rotate(CAM.yaw); contorna(rosaVentos); g.restore(); }

/* ---------- Pessoas e dragões das fendas ---------- */
function princesa3(t) { const o = M.princesa, L = M.luis; pessoa3(V, o, 'princesa', { para: L, voz: 'princesa', humor: M.fim ? 'feliz' : 'medo', alto: M.fim ? 0 : 0.2, acena: M.fim && !conversa && dist(o, L) > 90 }); if (!M.fim) FX.F.usa('jaula', C3.M3.jaula, o.x * U, FX.H(o.x, o.y), o.y * U, 0, 1.08); rotulo('Princess Inês', o.x, o.y, M.fim ? 1.95 : 2.7, 17, '#ffd3e4'); }
const PAIS = [{}, {}]; function gaiola3(t) { const o = M.gaiola, F = FX.F, x = o.x * U, z = o.y * U, y = FX.H(o.x, o.y), L = M.luis; if (!o.aberta) F.usa('gaiola', C3.M3.gaiola, x, y, z, 0, 1.45); else F.usa('gaiolaB', m => m.cil(0, 0.12, 0, 1.15, 0.24, '#5a5468', { s: 14 }), x, y, z, 0, 1.45); ['mae', 'pai'].forEach((q, i) => pessoa3(V, PAIS[i], q, { x: o.x + (i ? 17 : -17), y: o.y + (o.aberta ? 34 : 4), para: L, voz: q, humor: M.fim ? 'feliz' : 'medo', alto: o.aberta ? 0 : 0.35, acena: o.aberta && !conversa && i === Math.floor(t / 3) % 2 })); if (!o.aberta) rotulo('Mum and Dad', o.x, o.y, 4.9, 18, '#ffe9a8'); }
function amigo3(t) { const o = M.amigo, L = M.luis; C3.dragaoVivo(V, o, '#f0b61c', '#fff6c9', { rumo: Math.atan2(L.x - o.x, L.y - o.y), e: 1.5, fala: /^dragao/.test(quemFala() || '') && aFalar() }); FX.F.sombra(o.x * U, FX.H(o.x, o.y), o.y * U, 1.5, 0.28); rotulo(J.dragao || '???', o.x, o.y, 4.9, 20, '#ffe27a'); }
/* a fenda já fechada tem uma porta para voltar à aldeia */
function saida3(t, ve) { const o = M.saida; if (!ve(o, 6)) return; C3.rasgao3(o, o.x, o.y, 1.6, 0.5, t); FX.F.veu(o.x * U, FX.H(o.x, o.y) + 0.2, o.y * U, 1.1, '#ffd23c', 0.2, 0.25); rotulo('Back to the village', o.x, o.y, 3.5, 17, '#ffffff'); }
/* o selo cor-de-rosa que protege o chefe adormecido */
function selo3(t) { const G2 = M.guarda; if (!G2 || !G2.dorme || trancas() < 1) return; if (dist(G2, M.luis) > 950) return; const x = G2.x * U, z = G2.y * U, y = FX.H(G2.x, G2.y); FX.F.veu(x, y + 1.6, z, 2.7, '#ff9cc2', 0.2, 2.9); for (let i = 0; i < 3; i++) FX.F.usa('selo', C3.M3.selo, x, y + 1.6, z, t * 0.5 + i * 1.05, [2.75, 2.95, 2.75], { tinta: 0, sombra: false, rx: i * 0.5 }); rotulo(faltam(trancas(), 'selo'), G2.x, G2.y, 4.9, 19, '#ffffff'); }
/* Os dragões amigos passam a voar e queimam os inimigos */
function socorro3(s, t) { const alvo = s.m && !s.m.morto ? s.m : M.luis; s.o3 = s.o3 || s.ks.map(() => ({})); s.ks.forEach((k, j) => { const f = (s.t - j * 0.5) / 1.24; if (f < 0 || f > 1) return; const lado = j % 2 ? -1 : 1, x = alvo.x + lado * lerp(-430, 430, f), y = alvo.y - 60 + j * 14, N = NOVE[k], h = 3.4 - Math.sin(f * Math.PI) * 1.3; C3.dragaoVivo(V, s.o3[j], N.cor, N.luz, { x, y, rumo: lado > 0 ? Math.PI / 2 : -Math.PI / 2, e: 1.05, alto: h, voa: 1, forca: 1, sopra: f > 0.3 && f < 0.7 }); FX.F.sombra(x * U, FX.H(x, alvo.y), alvo.y * U, 1.1, 0.2); if (f > 0.3 && f < 0.7) fogo3(x, y, h + 1.0, Math.PI / 2 - lado * (0.5 - f) * 1.8, 0.7, 120, t, CORES_FOGO[N.el === 'gelo' ? 'agua' : N.el === 'sombra' ? 'luz' : N.el] || CORES_FOGO.fogo, 26); }); }
/* Os clarões e o tremor chegam do 2D; a câmara corta quando o herói salta de sítio */
export const corta = () => { CAM.corte = 1; };
