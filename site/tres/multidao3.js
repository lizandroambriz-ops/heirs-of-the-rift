/* =====================================================================
   MULTIDÃO em 3D: a estrada vem na nossa direção, com as portas das contas
   e o exército inteiro. As regras (2b) e as reações (7c) são as do 2D.
   x vai de -1 a 1 na largura da estrada; z é a distância: 0 é o herói,
   1 é o horizonte. Aqui 1 de largura são 3 metros e 1 de fundo são 40.
   ===================================================================== */
import { T, G, TAU, lim, lerp, semente } from './base.js';
import { ECRA, noEcra } from './motor3.js';
import { TEMAS as T3, pintaAr } from './ceu.js';
import { PECAS, geometriaDe } from './pecas.js';
import { FX, relampago3, desenhaGraos, viraCam } from './efeitos3.js';
import { FORMAS } from './formas.js';
import { bicho3, heroi3, armaNaMao, dragao3, ALTO3 } from './elenco.js';
import { animaBicho } from './bichos.js';
import { animaPessoa } from './bonecos.js';
import { album } from './tropel.js';
import { M3, BALAS3 } from './coisas3.js';
import { contorno } from './vivos.js';
import { limpaTela } from './sobre.js';
import { entra, comecaP, acabaP, camaraP, desenha, PALCO } from './palco3.js';

const RX = 3, LZ = 40, CAMM = { de: [0, 8, 10], para: [0, 0, 0], k0: 60, W: 0, H: 0 };
/* A câmara fica onde for preciso para a estrada caber como no 2D: horizonte a 20% do ecrã, herói lá em baixo */
function medeCam() {
  const w = ECRA.W, h = ECRA.H; if (CAMM.W === w && CAMM.H === h) return; CAMM.W = w; CAMM.H = h; const fov = w < h ? 60 : 44, tf = Math.tan(fov * Math.PI / 360), Rw = Math.min(w * 0.46, h * 0.36), yb = h < 480 ? 0.86 : 0.79, th = Math.atan(0.56 * tf), tb = Math.atan((2 * yb - 1) * tf), d = RX * h / 2 / (tf * Rw), r = d / Math.cos(tb), an = th + tb;
  CAMM.fov = fov; CAMM.de = [0, r * Math.sin(an), r * Math.cos(an)]; CAMM.para = [0, CAMM.de[1] - Math.sin(th) * 10, CAMM.de[2] - Math.cos(th) * 10]; CAMM.k0 = h / 2 / tf / d;
}
const X3 = x => x * RX, Z3 = z => -z * LZ, naEstrada = (x, z, alto = 0) => noEcra(X3(x), alto, Z3(z));
/* As palavras do 2D para o ecrã: assim os números e as faíscas caem no sítio certo */
const vista0 = vista; vista = () => { if (PALCO.id !== 'multidao') return vista0(); const a = naEstrada(0, 0), b = naEstrada(1, 0); return { cx: ECRA.W / 2, Rw: b.x - a.x, vy: ECRA.H * 0.2, yb: a.y }; };
const emZ0 = emZ; emZ = (v, x, z) => { if (PALCO.id !== 'multidao') return emZ0(v, x, z); const p = naEstrada(x, Math.max(-0.2, z)); return [p.x, p.y, p.k / CAMM.k0]; };

/* ---------- O chão a correr ---------- */
const VS = 'varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position, 1.0); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }', FS = `precision highp float; varying vec3 w; uniform vec3 a, b, c, r1, r2, bo, fg, ce; uniform float d, n0, n1; float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float rd(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }
  void main(){ float z = d - w.z, x = abs(w.x); vec2 p = vec2(w.x, z); float n = rd(p * 0.3) * 0.64 + rd(p * 0.9 + 9.0) * 0.36, q = step(0.5, fract(z / 10.4)); vec3 k = mix(a, b, smoothstep(0.57, 0.6, n)); k = mix(c, k, smoothstep(0.36, 0.39, n)); k *= 1.0 - 0.05 * q;
    float e = x + (rd(p * vec2(0.4, 0.8)) - 0.5) * 0.36; vec3 s = mix(r1, r2, q) * (0.965 + 0.07 * step(0.5, rd(p * 1.6))); s = mix(s, r2 * 0.94, step(0.8, rd(p * 2.4 + 3.0)) * 0.6); k = mix(k, bo, step(e, 3.34)); k = mix(k, s, step(e, 3.1)); float l = length(w - cameraPosition); k = mix(k, fg, smoothstep(n0, n1, l)); k = mix(k, ce, smoothstep(58.0, 82.0, l)); gl_FragColor = vec4(k, 1.0);
    #include <colorspace_fragment>
  }`;
let chaoM = null; const cor = v => ({ value: new T.Color(v) }), mist = (a, b, f) => '#' + new T.Color(a).lerp(new T.Color(b), f).getHexString();
function fazChaoM(C, frio) { const u = { a: cor(C.chao[0]), b: cor(C.chao[1]), c: cor(C.chao[2]), r1: cor(mist(C.trilho[0], frio ? '#8a7fb0' : '#fff0d0', 0.12)), r2: cor(mist(C.trilho[0], C.trilho[1], 0.3)), bo: cor(mist(C.trilho[1], '#1c1320', 0.3)), fg: cor(C.nevoa[0]), ce: cor(C.ceu[2]), d: { value: 0 }, n0: { value: 34 }, n1: { value: 62 } }, m = new T.Mesh(new T.PlaneGeometry(130, 90), new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0, -28); m.userData.meu = true; m.renderOrder = -3; m.frustumCulled = false; return m; }
function constroi(i) {
  return P => { const id = FENDAS[i].id, C = T3[id] || T3.vila; pintaAr(C, { nevoa: [C.nevoa[0], 34, 62], nuvens: id === 'torre' ? 0.6 : undefined }); chaoM = fazChaoM(C, i === 1 || i === 4); P.g.add(chaoM); return { i, id }; };
}

/* ---------- Os monstros da multidão: quatro fotografias de cada um ---------- */
const fotosM = (esp, caos) => album(`mm.${esp}.${caos || ''}`, () => bicho3({ esp }), (b, f) => { for (let k = 0; k < 3; k++) animaBicho(b, 0.2, { anda: 1, passo: f, humor: 'raiva', prepara: 0, ataca: 0 }); });
const CLARO = [2.1, 2.1, 2.1], FRIO = [0.72, 1.15, 1.75];
function bichoM(P, o) {
  const q = Q, para = q.tempo > 0 || q.gelo > 0, l = fotosM(o.esp), k = para ? 0 : Math.floor(o.t * 7) % 4, alto = ALTURA[o.esp] * 0.0185 * (o.gig ? 2.15 : 1), e = alto / (ALTO3[o.esp] || 1.55) * lim((1.03 - o.z) * 12, 0.02, 1), pulo = para ? 0 : Math.abs(Math.sin(o.t * 8)) * 0.1 * (o.gig ? 2 : 1), x = X3(o.x), z = Z3(o.z), gelo = q.gelo > 0 || o.frio > 0; o.r3 = o.r3 === undefined ? 0 : lerp(o.r3, lim((q.px - o.x) * 0.5, -0.5, 0.5), 0.1);
  P.T.poe(`mm.${o.esp}.${k}`, l[k], x, pulo, z, o.r3, e, o.dor > 0 ? CLARO : gelo ? FRIO : null); P.F.sombra(x, 0, z, (o.gig ? 0.85 : 0.36), 0.3); if (gelo && o.z < 0.6) P.F.veu(x, alto * 0.5, z, alto * 0.5, '#a8e6ff', 0.3, alto * 0.62); return alto + pulo;
}
/* ---------- Árvores, rochas e colunas dos dois lados ---------- */
function lados(P) {
  const q = Q, id = PALCO.d.id, passo = 0.085, k0 = Math.floor((q.d - 0.2) / passo); for (let k = k0; k < k0 + 15; k++) { const z = k * passo - q.d; if (z > 1.08 || z < -0.17) continue; for (const lado of [-1, 1]) { const r = semente(k * 31 + lado * 7 + 900), a = r(), b = r(), c = r(), longe = b > 0.55, x = lado * (longe ? 7.5 + a * 9 : 4.5 + a * 1.5), nome = `${id}.${longe || b < 0.2 ? 'grande' : 'medio'}`, v = a > 0.5 ? 1 : 0, faz = PECAS[nome]; if (!faz) continue; const e = (longe ? 1.15 : 0.9) + c * 0.4; P.T.poe(nome + v, () => geometriaDe(nome + '|' + v, m => faz(m, v)), x, 0, Z3(z), c * 6, e, null, { tinta: 0.05 }); P.F.sombra(x, 0, Z3(z), 0.8 * e, 0.22); } }
}
/* ---------- As portas ---------- */
const POSTE = c => m => m.cil(0, 1.05, 0, 0.09, 2.1, c, { s: 8 }).esf(0, 2.16, 0, 0.15, c, { luz: 0.4 }).cil(0, 0.08, 0, 0.17, 0.16, '#5a5468', { s: 8 });
function porta(P, p) {
  const n = p.ops.length, sai2 = lim((1.03 - p.z) * 9, 0, 1), z = Z3(p.z), F = P.F, S = F.sopa; for (let k = 0; k < n; k++) {
    const x0 = X3(-1 + 2 * k / n + 0.025), x1 = X3(-1 + 2 * (k + 1) / n - 0.025), op = p.ops[k], bom = op.f(Q.P) > Q.P, meu = V9.flash && V9.flash.p === p && V9.flash.k === k, c = p.txt ? '#7a4be0' : bom ? '#1f86e0' : '#dc3447', luz = p.txt ? '#cdb4ff' : bom ? '#a8dcff' : '#ffb0b6', al = sai2 * (p.foi && !meu ? 0.25 : 1), h = 2.0, nome = p.txt ? 'r' : bom ? 'a' : 'v';
    for (const x of [x0, x1]) F.usa('porta.' + nome, POSTE(luz), x, (sai2 - 1) * 2.2, z, 0, 1); F.usa('portaT.' + nome, m => m.cx(0, 0, 0, 1, 0.16, 0.16, luz, { luz: 0.4 }), (x0 + x1) / 2, h + 0.02 + (sai2 - 1) * 2.2, z, 0, [x1 - x0, 1, 1]); S.quad([x0, 0.02, z], [x1, 0.02, z], [x1, h, z], [x0, h, z], c, 0.42 * al, 0.88 * al); S.quad([x0, h - 0.26, z + 0.01], [x1, h - 0.26, z + 0.01], [x1, h - 0.08, z + 0.01], [x0, h - 0.08, z + 0.01], '#ffffff', 0.3 * al); if (meu) F.veu((x0 + x1) / 2, h / 2, z, (x1 - x0) * 0.62, V9.flash.cor, V9.flash.t * 0.9, h * 0.62, 0.4);
    const a = noEcra(x0, 0, z), b = noEcra(x1, h, z), m = noEcra((x0 + x1) / 2, h * 0.52, z), hp = a.y - b.y, tam = Math.min(hp * 0.52, (b.x - a.x) / Math.max(2.1, op.txt.length * 0.56)); if (!m.atras && al > 0.2) NUM.push([op.txt, m.x, m.y, tam, '#ffffff', al, m.d]);
  }
}
const NUM = [];
/* ---------- Os tiros, cada arma com o seu ---------- */
function tiro(P, b) {
  const F = P.F, S = F.sopa, x = X3(b.x), z = Z3(b.z), y = 0.75, w = b.w * RX, frente = -Math.PI / 2, N9 = ARMAS[b.a] && ARMAS[b.a].cor ? ARMAS[b.a] : null; if (N9 && N9.bala && BALAS3[N9.bala]) { BALAS3[N9.bala](F, S, x, y, z, Math.PI, relogio); F.veu(x, y, z, 0.4, N9.cor, 0.3); return; } if (N9) { S.arco(x, y, z + w * 0.7, w * 0.98 - 0.32, w * 0.98 + 0.12, frente, -1.05, 1.05, 0.05, N9.cor, 0.4, 0.4, 14); S.arco(x, y + 0.02, z + w * 0.7, w - 0.1, w + 0.06, frente, -1, 1, 0.05, '#ffffff', 0.95, 0.95, 14); return; } switch (b.a) {
    case 'espada': case 'machado': case 'lanca': case 'chicote': case 'martelo': case 'ancora': { const c = b.a === 'espada' ? LAMINAS[J.espada ? qualEspada() : 0].sombra : { machado: '#93a0b6', chicote: '#6bab34', martelo: '#f0c81c', lanca: '#ff9ad8', ancora: '#8fa0b0' }[b.a], g2 = b.a === 'machado' || b.a === 'martelo' ? 0.34 : 0.24; S.arco(x, y, z + w * 0.7, w * 0.98 - g2, w * 0.98 + 0.12, frente, -1.05, 1.05, 0.05, c, 0.35, 0.35, 14); S.arco(x, y + 0.02, z + w * 0.7, w - g2 * 0.4, w + 0.06, frente, -1, 1, 0.05, '#ffffff', 0.95, 0.95, 14); S.arco(x, y - 0.02, z + w * 0.7 + 0.35, w * 0.8 - g2, w * 0.8, frente, -0.9, 0.9, 0.05, c, 0.22, 0.22, 12); return; }
    case 'pistola': F.gota(x, y, z, 0.11, '#fff3a8', 0.11, 0.3); F.veu(x, y, z, 0.22, '#ffc022', 0.45, 0.22, 0.5); return;
    case 'arco': F.usa('t.gelada', M3.geladaT, x, y, z, Math.PI, 1.5, { tinta: 0.02 }); F.veu(x, y, z, 0.4, '#78d2ff', 0.28); return;
    case 'canhao': F.usa('t.bola', M3.bola, x, y, z, 0, 1.25, { rx: -relogio * 9 }); return;
    case 'varinha': F.gota(x, y, z, 0.18, '#fff0a3'); F.gota(x, y, z + 0.25, 0.14, '#ff9d2e'); F.gota(x, y, z + 0.45, 0.09, '#ff5a1f'); F.veu(x, y, z, 0.4, '#ff7a1f', 0.35); return;
    case 'tridente': F.usa('t.tri', m => { for (const p of [-1, 0, 1]) m.cone(p * 0.2, 0, p ? 0 : 0.12, 0.09, 0.5, ['#4fb8f5', '#e6fbff'], { r: [Math.PI / 2, 0, 0], s: 5, luz: 0.5 }); }, x, y, z, Math.PI, 1.2, { tinta: 0.02 }); F.veu(x, y, z + 0.3, 0.42, '#4fb8f5', 0.3); return;
    default: F.usa('t.bume', M3.bume, x, y, z, relogio * 24, 1.35);
  }
}
/* ---------- Explosões, raízes e raios ---------- */
const RAIZ = m => { for (const [x, z, a, s] of [[0, 0, 0, 1], [0.34, 0.1, -0.35, 0.75], [-0.33, -0.05, 0.35, 0.78], [0.05, 0.3, 0.1, 0.55]]) m.cone(x, 0.6 * s, z, 0.17 * s, 1.35 * s, ['#5a3628', '#b0794c'], { r: [z, 0, a], s: 6 }); };
function bum(P, o) {
  const F = P.F, x = X3(o.x), z = Z3(o.z), f = o.vida; if (o.raiz) { F.usa('fx.raiz', RAIZ, x, -0.1, z, o.x * 9, [1.1, Math.max(0.05, Math.sin(Math.min(1, f * 2.4) * Math.PI / 2) * 1.2), 1.1]); return; } if (o.raio) { relampago3(x + 0.6, 11, z, x, 0.05, z, Math.round(o.x * 999), 0.2, Math.min(1, f * 4)); F.veu(x, 0.3, z, 1.1, '#fff06a', Math.min(0.5, f * 2)); return; }
  const R = 1.05 * (1.25 - f * 1.6) * (o.estrela ? 0.85 : 1), a = Math.min(1, f * 4), c = o.estrela ? ['#ff7fd0', '#ffe27a'] : ['#ff7a1f', '#ffd24a']; if (R <= 0) return; F.veu(x, 0.5, z, R, c[0], 0.55 * a, R * 0.8); F.veu(x, 0.55, z, R * 0.7, c[1], 0.75 * a, R * 0.6); F.gota(x, 0.55, z, R * 0.34 * a, '#ffffff'); if (o.estrela) F.usa('meteoro', M3.meteoro, x, 0.7 + (1 - a) * 2, z, relogio * 7, 1.2 * a + 0.01);
}
/* ---------- Fogo que varre a estrada ---------- */
const jato = (P, y, n, longo, larg, t, c) => { const F = P.F, x0 = X3(Q.px); for (let j = 0; j < n; j++) { const f = ((t * 1.7 + j / n) % 1), s = Math.sin(j * 7.3 + t * 9) * larg * f, r = 0.16 + Math.sin(Math.min(1, f * 1.1) * Math.PI) * 0.62; F.gota(x0 + s, lerp(y, 0.6, f), -0.6 - f * longo * LZ, r, f < 0.3 ? c[2] : f < 0.66 ? c[1] : c[0]); } F.veu(x0, 0.6, -longo * LZ * 0.5, larg * 1.1, c[0], 0.14, 0.7, longo * LZ * 0.5); };

/* ---------- O herói, visto de costas ---------- */
const HM = { o: {}, c: [{}, {}], morre: 0 };
function heroiM(P, t, dt) {
  const q = Q, v9 = V9, F = P.F, V = P.V, x = X3(q.px), h = heroiAgora(), pat = patamar(), z = q.gigante > 0 ? 1.55 : 1, corre = q.fim || q.parado > 0 ? 0 : 1, dl = HM.x === undefined ? 0 : (x - HM.x) / Math.max(0.016, dt || 0.016); HM.x = x; HM.inc = lerp(HM.inc || 0, lim(dl * 0.05, -0.4, 0.4), 0.18); const vira = Math.PI - HM.inc;
  if (q.sopro > 0) jato(P, 1.05 * z, 26, 0.56, 0.75, t, ['#ff5a1f', '#ffac2b', '#fff0a3']); if (q.dragao > 0) jato(P, 1.9, 38, 0.68, 0.95, t, CORES_FOGO[q.corD] || CORES_FOGO.fogo);
  if (q.dragao > 0) { const c = CORES_D[q.corD] || CORES_D.fogo, v = V.de(HM.o, 'dr.' + q.corD, () => dragao3(c[0], c[1])); if (v) { v.b.position.set(x, 0.35 + Math.sin(t * 5) * 0.12, 0.3); v.b.rotation.set(0, vira, 0); v.b.scale.copy(v.b.e0).multiplyScalar(0.62); animaBicho(v.b, dt, { voa: 1, anda: 0, passo: 0, forca: 1, sopra: 1, inclina: -HM.inc, prepara: 0, ataca: 0 }); contorno(v.b, q.dragao < 1.6 && Math.sin(t * 22) > 0 ? '#ff5a4d' : c[1], 0.05); v.b.mat.userData.uDor.value = 0; } F.sombra(x, 0, 0.2, 0.9, 0.3); return 2.2; }
  const k = J.arma === 'lanca' ? 'raio' : J.arma, lam = J.espada ? qualEspada() : 0, v = V.de(HM.o, `h.${h.p}.${h.c}.${pat}.${J.rei ? 1 : 0}`, () => heroi3(h, pat, { rei: J.rei })); if (!v) return 1.8; const b = v.b; if (v.arma !== k + lam) { v.arma = k + lam; v.armaD = 1; if (b.arma_maoE) { b.arma_maoE.removeFromParent(); b.arma_maoE = null; } armaNaMao(b, null); armaNaMao(b, k, lam); }
  const der = q.fim === 'derrota', f = der ? lim((1.5 - v9.fimT) * 2.4, 0, 1) : 0; HM.passo = (HM.passo || 0) + dt * 13 * corre; b.position.set(x, 0, 0); b.rotation.set(0, vira, 0); b.scale.copy(b.e0).multiplyScalar(z * 1.02); const E = { anda: corre * 1.1, passo: HM.passo, humor: q.fim === 'vitoria' ? 'feliz' : 'raiva', danca: q.fim === 'vitoria', morto: der ? f : 0 }; if (!q.fim && v9.coice > 0.15) { const g2 = 1 - v9.coice; E.golpe = (['pistola', 'arco', 'canhao', 'varinha'].includes(J.arma) || armaAtual().tipo === 'tiro') ? { n: 4, f: g2 } : { n: v9.vez3 = v9.vez3 || 0, f: g2 }; } else if (v9.coice <= 0.15 && v9.coice0 > 0.15) v9.vez3 = 1 - (v9.vez3 || 0); v9.coice0 = v9.coice; animaPessoa(b, dt, E);
  const est = q.estrela > 0, ce = ['#ff5a8f', '#ffc022', '#8fe05a', '#5fd0ff', '#b07cf0'][Math.floor(t * 14) % 5], u = b.mat.userData; u.uDor.value = est ? 0.4 : q.invul > 0 && Math.sin(t * 40) > 0 ? 0.55 : 0; u.uDorCor.value.set(est ? ce : '#ff5a5f'); contorno(b, est ? '#ffe27a' : z > 1 ? '#8fe05a' : null, 0.05); F.sombra(x, 0, 0, 0.42 * z, 0.34); if (est) F.veu(x, 0.9 * z, 0, 1.0 * z, ce, 0.26);
  if (q.clones > 0) [-0.3, 0.3].forEach((d2, i) => { const c = V.de(HM.c[i], 'clone.' + k, () => { const b2 = heroi3(h, pat, { prata: 1 }); armaNaMao(b2, k, lam); return b2; }); if (!c) return; c.b.position.set(X3(q.px + d2), 0, 0.3); c.b.rotation.set(0, Math.PI, 0); c.b.scale.copy(c.b.e0).multiplyScalar(0.95); animaPessoa(c.b, dt, { ...E, danca: 0 }); contorno(c.b, '#8ea6ff', 0.045); c.b.mat.userData.uDor.value = 0.3; c.b.mat.userData.uDorCor.value.set('#a9b8ff'); F.sombra(X3(q.px + d2), 0, 0.3, 0.36, 0.25); }); return 1.78 * z;
}
/* ---------- O guardião espera ao fundo, cada vez maior ---------- */
const GD = {};
function guardiaoM(P, t, dt) { const q = Q; if (q.semFim) return; const f = lim(q.d / q.fimD, 0, 1), G9 = FENDAS[q.i].guarda, v = P.V.de(GD, 'gd.' + G9.esp, () => bicho3({ esp: G9.esp, fase: 0 })); if (!v) return; const e = (6.5 + f * 8) / (ALTO3[G9.esp] || 2.4); v.b.position.set(0, -0.4, -47); v.b.rotation.set(0, 0, 0); v.b.scale.copy(v.b.e0).multiplyScalar(e); animaBicho(v.b, dt, { anda: 0, passo: 0, humor: 'raiva', prepara: 0.5 + 0.5 * Math.sin(t * 0.8), ataca: 0, voa: G9.esp === 'dragaoG' ? 0 : undefined }); v.b.mat.userData.uDor.value = 0.62; v.b.mat.userData.uDorCor.value.set('#1b0a1c'); }

/* ---------- Um quadro ---------- */
desenhaMultidao = dt => {
  const q = Q, v9 = V9; if (!q || !v9) return; const t = relogio; medeCam(); if (PALCO.id === 'multidao' && PALCO.d.i !== q.i) PALCO.id = 'multidao.velha'; const P = entra('multidao', constroi(q.i)); G.relogio = t; G.render.shadowMap.autoUpdate = false; comecaP(dt); camaraP(CAMM.de, CAMM.para, CAMM.fov); chaoM.material.uniforms.d.value = q.d * LZ; NUM.length = 0;
  lados(P); guardiaoM(P, t, dt); for (const p of q.portas) if (p.z > -0.13) porta(P, p); const tx = []; for (const o of q.bichos) { const a = bichoM(P, o); if (o.z < 0.86 && o.z > -0.03) tx.push([o, a]); } for (const b of q.tiros) if (b.z < 1) tiro(P, b); for (const o of v9.bums) bum(P, o); const altoH = heroiM(P, t, dt); if (!q.fim && !(q.parado > 0) && Math.random() < 0.3) FX.grao.push({ x: X3(q.px) + (Math.random() - 0.5) * 0.4, y: 0.08, z: 0.3, vx: 0, vy: 0.9, vz: 2.4, t: 0, d: 0.4, r: 0.09, c: '#fff3d8', p: 2 }); desenhaGraos(); acabaP(dt);
  // por cima
  limpaTela(); tx.sort((a, b) => b[0].z - a[0].z); for (const [txt, x, y, tam, c, al] of NUM.sort((a, b) => b[6] - a[6])) { g.globalAlpha = al; numeroCena(txt, x, y, tam, c); } g.globalAlpha = 1; for (const [o, a] of tx) { const p = noEcra(X3(o.x), a + 0.22, Z3(o.z)); if (!p.atras) escreve(numero(Math.ceil(o.n)), p.x, p.y, o.gig ? 26 : 19, o.n >= q.P ? perdes : '#ffffff', lim(p.k / CAMM.k0 * (o.gig ? 1.35 : 1.2) * Math.min(1.25, CAMM.k0 / 59.7), 0.5, 1.35)); }
  { const p = noEcra(X3(q.px), altoH + 0.32, 0), u = CAMM.k0 / 59.7; numeroCena(numero(v9.visto), p.x, p.y, 37 * Math.min(1.25, u) * (1 + v9.pop * 0.5), v9.pop < -0.08 ? perdes : v9.pop > 0.1 ? '#a8e4ff' : '#ffffff'); }
  sobreM(q, v9); desenha({ x: 0, y: 0, z: -6 }, 12);
};
/* A barra do caminho, a pergunta e os avisos: iguais aos do 2D */
function sobreM(q, v9) {
  for (const p of v9.grao) { g.globalAlpha = lim(p.vida * 3, 0, 1); e(p.x, p.y, p.r, p.r, p.cor); } g.globalAlpha = 1; if (q.tempo > 0) { g.fillStyle = 'rgba(150,90,230,.2)'; g.fillRect(0, 0, W, H); } if (q.gelo > 0) { g.fillStyle = 'rgba(150,215,255,.16)'; g.fillRect(0, 0, W, H); }
  const bw = Math.min(W * 0.52, 300), bx = W / 2 - bw / 2, by = 26, f = lim(q.d / q.fimD, 0, 1), av = q.aviso0 = q.aviso0 || q.aviso || q.fimD * 0.8; g.fillStyle = TINTA; g.beginPath(); g.roundRect(bx - 3, by - 6, bw + 6, 12, 6); g.fill(); g.fillStyle = '#ffc022'; g.beginPath(); g.roundRect(bx, by - 3, Math.max(6, bw * f), 6, 3); g.fill(); e(bx + bw * av / q.fimD, by, 8, 8, TINTA); e(bx + bw * av / q.fimD, by, 5.4, 5.4, '#ff4a5e'); e(bx + bw * f, by, 10, 10, TINTA); e(bx + bw * f, by, 7, 7, '#ffffff'); if (q.semFim) numeroCena(`Ronda ${q.ronda}`, W / 2, by + 24, 20, '#ffe27a');
  const pg = q.portas.find(p => p.txt && !p.foi); if (pg && pg.z < 1) { const tam = Math.min(52, W * 0.12), y = Math.max(82, H * 0.13); g.font = `800 ${tam}px Grenze, Georgia, serif`; const w = g.measureText(pg.txt).width + 44; g.fillStyle = 'rgba(28,19,32,.9)'; g.beginPath(); g.roundRect(W / 2 - w / 2, y - tam * 0.66, w, tam * 1.3, 16); g.fill(); g.strokeStyle = '#b07cf0'; g.lineWidth = 3; g.stroke(); numeroCena(pg.txt, W / 2, y + 2, tam, '#ffe27a'); }
  for (const p of v9.txt) { const k = 1 - p.vida / p.max; g.globalAlpha = lim(p.vida * 3, 0, 1); numeroCena(p.txt, lim(p.x, 60, W - 60), p.y - 40 * Math.sqrt(k), p.tam * (k < 0.12 ? 0.6 + k * 4 : 1.06), p.cor); } g.globalAlpha = 1; if (dorT > 0) { if (!vinheta) fazVinhetas(); g.globalAlpha = Math.min(0.75, dorT * 1.3); g.fillStyle = vinhetaDor; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  if (q.parado > 0 && !q.fim) numeroCena(q.parado > 0.4 ? 'Prepara-te...' : 'Vai!', W / 2, H * 0.46, Math.min(56, W * 0.12), '#ffffff');
}
void FORMAS; void viraCam; export { medeCam };
