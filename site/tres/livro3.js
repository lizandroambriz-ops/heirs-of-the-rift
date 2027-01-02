/* =====================================================================
   LIVRO 3: quem faz os passos dos capítulos 31 a 40.
     - as cores que faltam no mundo (o filtro está em pos3.js)
     - os sítios do outro lado do espelho
     - o rio verde (32), as poças para se esconder (33), os vizinhos (38)
     - os dois chefes: a Sombra Sem Candeeiro (37), que só a luz encolhe,
       e a Rainha (39), que se abre pela ordem das cores e, no fim, com
       uma pergunta
   A lista do que acontece está em livro3lista.js, as cenas em cenas31.js,
   as lições em licoes31.js e a regra das cores em cascas3.js.
   ===================================================================== */
import { G, TAU, T, lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { FORMAS, LUZES } from './formas.js';
import { ECRA } from './motor3.js';
import { SITIOS3 } from './mundo3.js';
import { TEMAS as T3 } from './ceu.js';
import { GENTE as G3 } from './gente.js';
import { POS, CORES_U } from './pos3.js';
import { brilho } from './cinema3.js';
import { rotulo } from './sobre.js';
import { pessoa3 } from './vivos.js';
import { ARENA } from './ilhas3.js';
import { VOO } from './voo3.js';
import { CENA } from './cena3.js';
import { FAZ, EFEITO, AMIGO_S, cartao, marca, maisVezes, nivelS, SA_, saga, naSaga, passoAgora, acabaPasso } from './saga3.js';
import { CO, comeca9, acaba9, ficha9, corEsp, pocaPara, CONTRA, TINTA9, NOME_C, pintaSinais, svgC } from './cascas3.js';
import { FALAS31, LIVRO31, P40 } from './livro3dados.js';
import { MAT31, faixa } from './licoes31.js';
import { vento } from './luta3.js';

const el = id => document.getElementById(id), so = () => !DOIS && !(typeof REDE !== 'undefined' && REDE && REDE.sala), A9 = SA_, um9 = l => l[Math.floor(Math.random() * l.length)], mistura = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/* ---------- As cores que faltam ---------- */
/* em cada capítulo, o que a Rainha já levou: [azul, verde, amarelo, vermelho, laranja, roxo] */
export function levadas() {
  if (!J || !J.feitos || !J.livro || J.extra || !J.feitos.cap30 || J.feitos.cap40) return [0, 0, 0, 0, 0, 0]; const n = capAgora(), s = J.saga || {}; if (n < 31 || n > 40 || !J.feitos['tit' + n]) return n === 31 || !n ? [0, 0, 0, 0, 0, 0] : levaDe(n - 1, 9);
  return levaDe(n, s.c === n ? s.p + (s.f ? 0.5 : 0) : 0);
}
const levaDe = (n, p) => (n < 32 ? [1, 0, 0, 0, 0, 0] : n < 35 ? [1, 1, 0, 0, 0, 1] : n < 37 || (n === 37 && p < 3) ? [1, 1, 1, 0, 1, 1] : n < 38 || (n === 38 && p < 3) ? [0, 0, 0, 0, 1, 1] : n < 40 || (n === 40 && p < 3) ? [0, 0, 0, 1, 1, 1] : [0, 0, 0, 0, 0, 0]);
export const RB9 = { v: [0, 0, 0, 0, 0, 0], M: null, cena: null }; const RB = RB9;
function passaCores(dt) {
  const fora = !J || !M || M.lugar || M.academia || (estado !== 'jogo' && estado !== 'voo') || M.i >= 0 || M.mem, a = fora ? [0, 0, 0, 0, 0, 0] : levadas(), ja = RB.M !== M || fora; RB.M = M; if (RB.cena && CENA.on) RB.v = RB.cena.slice(); else for (let i = 0; i < 6; i++) RB.v[i] = ja ? a[i] : RB.v[i] + lim(a[i] - RB.v[i], -dt * 0.55, dt * 0.55); CORES_U.ra.value.set(RB.v[0], RB.v[1], RB.v[2]); CORES_U.rb.value.set(RB.v[3], RB.v[4], RB.v[5]); CORES_U.viva.value = J && J.feitos && J.feitos.cap40 ? 0.05 : 0;
  const sem = !POS.on && a.some(Boolean); if (document.body.classList.contains('semcor9') !== sem) document.body.classList.toggle('semcor9', sem);
}
Object.assign(EFEITO, { semAzul() { RB.M = M; }, semVermelho() { Som.toca('p_vento'); }, voltaAzul() {}, voltaTudo() {} });

/* ---------- Os sítios ---------- */
const TORRE_A = m => { m.cil(0, 2.6, 0, 1.0, 5.2, ['#4a4480', '#8d86c4'], { s: 10, k: 0.86 }).cone(0, 6.5, 0, 1.45, 2.8, '#d9d2f0', { s: 10 }); for (const [a, h] of [[0.2, 1.6], [-0.7, 3.1], [0.9, 4.0]]) m.cx(Math.sin(a) * 0.98, h, Math.cos(a) * 0.98, 0.34, 0.6, 0.14, '#ffe9a8', { luz: 0.7, r: [0, a, 0] }); }, CASA_A = m => { m.cx(0, 0.9, 0, 2.2, 1.8, 1.8, ['#5a5494', '#a79fd4']).cone(0, 2.5, 0, 1.9, 1.6, '#e6e0f6', { s: 4, r: [0, Math.PI / 4, 0] }).cx(0, 0.55, 0.92, 0.6, 1.1, 0.1, '#2a2450').cx(0.7, 1.1, 0.92, 0.42, 0.42, 0.1, '#ffe9a8', { luz: 0.7 }); };
const COLUNA = m => { m.cil(0, 2.4, 0, 0.42, 4.8, ['#8a7fb8', '#e9e2fa'], { s: 12 }).cil(0, 0.14, 0, 0.66, 0.28, '#c9a24a', { s: 12 }).cil(0, 4.9, 0, 0.66, 0.28, '#ffd76a', { s: 12 }); }, VELA = m => { m.cil(0, 0.2, 0, 0.07, 0.4, '#fff3d6', { s: 7 }).cone(0, -0.12, 0, 0.07, 0.24, '#ffb52e', { s: 7, r: [Math.PI, 0, 0], luz: 1 }); };
const PRATEL = m => { m.cx(0, 1.7, 0, 3.0, 0.12, 0.7, '#6a4632').cx(0, 0.8, 0, 3.0, 0.12, 0.7, '#6a4632').cx(0, 2.6, 0, 3.0, 0.12, 0.7, '#6a4632'); for (const x of [-1.5, 1.5]) m.cx(x, 1.5, 0, 0.14, 3.0, 0.74, '#4e3224'); }, FRASCO = c => m => m.cil(0, 0.24, 0, 0.2, 0.46, c, { s: 10, luz: 0.85 }).cil(0, 0.52, 0, 0.15, 0.09, '#a4763f', { s: 10 });
const RETRATO = v => m => { m.cx(0, 1.7, 0, 1.3, 1.7, 0.12, '#c9952e').cx(0, 1.7, 0.05, 1.0, 1.4, 0.1, '#f4e6cc').esf(0, 1.95, 0.12, [0.26, 0.3, 0.06], ['#e0a67c', '#c98a5e', '#8a5234', '#ecb992'][v % 4]).esf(0, 1.35, 0.12, [0.4, 0.34, 0.06], ['#5b7488', '#e8607e', '#4f8a5a', '#8166b8'][v % 4]); }, CACO = m => m.junta(FORMAS.gema(), [0, 0, 0], [0.5, 1.1, 0.07], ['#8fc8f0', '#ffffff'], { luz: 0.35 });
const volta9 = (n, R, fn, a0 = 0, foge = 0.9) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU; if (Math.sin(a) > foge) continue; fn(A9.x * U + Math.cos(a) * R, A9.y * U + Math.sin(a) * R * 0.95, a, i); } };
const SITIO = {
  prado: { nome: 'Prado sem azul', pele: 'raizes', t: { ceu: ['#f2f0ee', '#faf6f0', '#fff6ea'], hemi: ['#ffffff', '#8a8a80', 1.7], sol: ['#fff2dc', 2.1, [-0.5, 0.9, 0.4]], nevoa: ['#f4efe8', 24, 72], chao: ['#8fa35c', '#7d9150', '#a3b56c'], trilho: ['#c9a878', '#8a7050'], rocha: ['#8a8580', '#c4beb6'], mar: ['#e6e4e2', '#f4f2f0', '#ffffff'], borda: '#ffffff', estrelas: 0, nuvens: 0.4 } },
  avesso: { nome: 'Aldeia do Avesso', pele: 'abismo', t: { ceu: ['#1d1a3e', '#3a3470', '#7a6fb8'], hemi: ['#ded6ff', '#332c5c', 1.65], sol: ['#e8dcff', 1.9, [0.5, 0.85, 0.35]], nevoa: ['#453e7c', 20, 62], chao: ['#6a629c', '#5b548c', '#7b73ae'], trilho: ['#a79fd4', '#4a4480'], rocha: ['#3a3466', '#6e66a8'], mar: ['#1a1738', '#332d62', '#8a80c8'], borda: '#d8ccff', lajes: 0, estrelas: 1 }, pinta(t) { volta9(9, 8.6, (x, z, a, i) => FX.F.usa(i % 3 ? 'l3.casaA' : 'l3.torreA', i % 3 ? CASA_A : TORRE_A, x, FX.H(x / U, z / U) - 0.1, z, -a + Math.PI / 2 + i, 1, { tinta: 0.045 })); /* torres penduradas do céu */ volta9(7, 12, (x, z, a, i) => FX.F.usa('l3.torreA', TORRE_A, x, 13 + (i % 3) * 1.2 + Math.sin(t * 0.4 + i) * 0.1, z, a, 1.2, { rx: Math.PI, tinta: 0.05, sombra: false }), 0.3); } },
  baile: { nome: 'Salão do Baile', pele: 'abismo', t: { ceu: ['#2a1838', '#5a2f5c', '#c98a6a'], hemi: ['#ffe9d0', '#4a2a4c', 1.7], sol: ['#ffe0a8', 2.1, [0.3, 1, 0.4]], nevoa: ['#5a2f5c', 22, 64], chao: ['#c9bce0', '#a698c8', '#ded4f0'], trilho: ['#f0e6ff', '#8a7fb8'], rocha: ['#5a3a68', '#9a74a8'], mar: ['#241430', '#4a2a52', '#c98ab0'], borda: '#ffe0b0', lajes: 1, estrelas: 0 }, pinta(t) { volta9(12, 7.6, (x, z, a, i) => FX.F.usa('l3.coluna', COLUNA, x, FX.H(x / U, z / U), z, 0, 1, { tinta: 0.04 })); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 1.5 + (i * 0.77) % 6, x = A9.x * U + Math.cos(a) * r, z = A9.y * U - 2 + Math.sin(a) * r; FX.F.usa('l3.vela', VELA, x, 6.4 + (i % 4) * 0.3, z, 0, 1, { tinta: 0.02, sombra: false }); brilho(x, 6.0 + (i % 4) * 0.3, z, 0.6, '#ffc860', 0.5 + 0.1 * Math.sin(t * 8 + i)); } } },
  frascos: { nome: 'Sala dos Frascos', pele: 'abismo', t: { ceu: ['#171230', '#2f2858', '#5a4a8c'], hemi: ['#e0d6ff', '#2a2250', 1.55], sol: ['#ffe6c0', 1.8, [-0.3, 1, 0.4]], nevoa: ['#2f2858', 20, 58], chao: ['#584a78', '#4a3e68', '#67588a'], trilho: ['#8a7ab0', '#3a3058'], rocha: ['#2f2548', '#5a4a7c'], mar: ['#14102a', '#2a2350', '#6a5aa0'], borda: '#c8b8ff', lajes: 1, estrelas: 0 }, pinta(t) { volta9(8, 7.9, (x, z, a, i) => { const y = FX.H(x / U, z / U), ry = -a + Math.PI / 2 + Math.PI; FX.F.usa('l3.prat', PRATEL, x, y, z, ry, 1, { tinta: 0.035 }); for (let k = 0; k < 9; k++) { const u = -1.1 + (k % 3) * 1.1, h = 0.87 + (k / 3 | 0) * 0.9, c = ['#2f86ee', '#3aa648', '#ffc81e', '#ff8a1f', '#8a4fd8', '#ffd0e0'][(k * 5 + i) % 6]; FX.F.usa('l3.fr' + c, FRASCO(c), x + Math.cos(ry) * u, y + h, z - Math.sin(ry) * u, t * 0.3 + k, 1, { tinta: 0.02, sombra: false }); if (k % 2) brilho(x + Math.cos(ry) * u, y + h + 0.24, z - Math.sin(ry) * u, 0.42, c, 0.4); } }, 0.2); } },
  torreR: { nome: 'Torre da Rainha', pele: 'abismo', t: { ceu: ['#3a0e1e', '#7a2438', '#d8765a'], hemi: ['#ffdcd0', '#4a1a2c', 1.6], sol: ['#ffc8a0', 2.0, [0.4, 0.9, 0.5]], nevoa: ['#6a2034', 20, 60], chao: ['#8a4a5c', '#783e50', '#9c5a6c'], trilho: ['#c98a92', '#5a2838'], rocha: ['#4a1a2c', '#8a3f52'], mar: ['#2a0a16', '#5a1a2c', '#c86a6a'], borda: '#ffb8a8', lajes: 1, estrelas: 0 }, pinta(t) { volta9(10, 7.8, (x, z, a, i) => FX.F.usa('l3.ret' + i % 4, RETRATO(i), x, FX.H(x / U, z / U) + 0.3 + Math.sin(t * 0.8 + i) * 0.04, z, -a - Math.PI / 2, 1, { tinta: 0.035 }), 0.2); } },
  vidro: { nome: 'Pontes de Vidro', pele: 'abismo', t: { ceu: ['#141a44', '#4a5ab0', '#ffc8a0'], hemi: ['#ffffff', '#3a3f74', 1.7], sol: ['#fff0d0', 2.2, [-0.4, 0.9, 0.5]], nevoa: ['#5a68b4', 24, 72], chao: ['#a8c4e6', '#90b0da', '#c4daf2'], trilho: ['#e6f4ff', '#6a88c0'], rocha: ['#4a5a9c', '#9ab4e0'], mar: ['#1a2050', '#4454a0', '#c0d8ff'], borda: '#ffffff', lajes: 1, estrelas: 1 }, pinta(t) { for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 7.4 + (i * 0.9) % 7, x = A9.x * U + Math.cos(a) * r, z = A9.y * U + Math.sin(a) * r; if (Math.sin(a) > 0.75) continue; FX.F.usa('l3.caco', CACO, x, 0.9 + (i % 6) * 0.9 + Math.sin(t * 0.6 + i) * 0.25, z, a + t * 0.12, 0.8 + (i % 3) * 0.35, { rz: Math.sin(t * 0.4 + i) * 0.3, tinta: 0.03, sombra: false }); } } },
};
for (const k in SITIO) {
  const S = SITIO[k]; LUGAR[k] = { ...LUGAR.campo, nome: S.nome, passo(dt) { passoPessoas(dt); if (M.esc9) passoEsconde(dt); if (M.luz9) passoLuz(dt); if (M.rai9) passoRainha(dt); }, contexto() {}, texto: () => (M.peleja ? textoPeleja() : M.chefe ? '' : S.nome), setas(alvos) { if (M.esc9) { alvos.push([M.esc9.porta, '#ffd84a', 'Porta']); return; } if (M.luz9) { const q = vento() < 2 && espelhoErrado(); if (q) alvos.push([q, '#8fe05a', '']); return; } LUGAR.campo.setas(alvos); } }; TEMAS[k] = { ...TEMAS.campo }; T3[k] = { ...T3.campo, ...S.t };
  SITIOS3[k] = { ...SITIOS3.campo, quadro(t, dt, V, Fz, ve) { FX.mantas.anel(FX.H, A9.x, A9.y, A9.r * 0.84, 6, { ry: A9.r * 0.8, cor: '#e9dcff', cor2: '#ffffff', op: 0.5, y: 0.04 }); if (S.pinta) S.pinta(t); if (M.esc9) pintaEsconde(V, t); if (M.luz9) pintaLuz(V, t); void dt; void Fz; void ve; } };
}
export function vaiA(k) { if (M && M.lugar === k) return M; if (k === 'ninho') { SAGA3.criarCampo('ninho'); mostraLugar(); return M; } const m = criarLugar(k, { A: 440, B: 410, semente: 400 + Object.keys(SITIO).indexOf(k) * 9, entrada: { x: 0, y: 250 }, saida: { x: -150, y: 306 }, dz: 7, pele: SITIO[k].pele, enf: 'ruina', nEnf: k === 'prado' ? 40 : 14, limpo: A9, pessoas: [] }); mostraLugar(); return m; }
export function monta9(k) { if (M && M.lugar === k && !M.monstros.length && !M.esc9 && !M.luz9) { M.lagos = []; return; } if (M) M.lugar9 = 0; const m = M; if (m && m.lugar === k) { M.lugar = ''; } vaiA(k); }

/* ---------- Passar de um passo para o outro sem ir a casa ---------- */
const livre9 = () => M && !M.parado && !conversa && !enigma && !pausado && estado === 'jogo' && el('fundo').hidden && !CENA.on && !(window.RITMO3 && RITMO3.RAD.q && RITMO3.RAD.espera);
const quando9 = (fn, ms = 500) => { const m9 = M; const vai = () => { if (M !== m9) return; if (!livre9()) { setTimeout(vai, 300); return; } fn(); }; setTimeout(vai, ms); };
export function segueLa() { quando9(() => { const P = passoAgora(), s = saga(); if (!P || !naSaga()) return; if (!P.faz.la) { vaiVila(); return; } const vai = () => { s.a = 1; guarda(); FAZ[P.faz.t](P.faz, P); }; if (P.antes && !s.a) fala(P.antes, vai); else vai(); }); }
/* um passo acabou: se é o último do outro lado, volta-se a casa (e é lá que o capítulo acaba) */
function adiante(F) { marca(); acaba9(); if (F.casa || (!F.la && M && M.lugar)) { vaiVila(); return; } M.parado = null; acabaPasso(); }
/* a cena com que um capítulo abre, na aldeia */
export function chega(P, depois) { quando9(() => JORNADA3.cenaLivro(P.cena, P.cena === '31A' ? [FALAS31['31.1']] : [], depois, () => (P.cena === '31A' ? fala([FALAS31['31.1']], depois) : depois())), 900); }

/* ---------- Os passos ---------- */
FAZ.cena = F => { const vai = () => JORNADA3.cenaLivro(F.n, F.usa, () => adiante(F), () => { if (F.usa.length) fala(F.usa, () => adiante(F)); else adiante(F); }); if (F.onde) { monta9(F.onde); CAIX.semLuta(); } quando9(vai, F.onde ? 700 : 300); };
FAZ.aula = F => { const abre9 = () => abreEnigma('livro31', 1, ok => { if (!ok) { M.parado = null; if (M.lugar) vaiVila(); dica('Não faz mal! Abre o mapa quando quiseres tentar outra vez.', 6); return; } J.enigmas++; ganha(MAT31[F.c], 30); adiante(F); }, { titulo: LIVRO31[F.c].etapa, cap: F.c, h: MAT31[F.c], semPontos: true }); if (F.onde && (!M.lugar || M.lugar !== F.onde)) { monta9(F.onde); CAIX.semLuta(); quando9(abre9, 600); } else abre9(); };
const CAIX = { semLuta() { M.monstros = []; M.peleja = null; M.anel = null; } };
/* uma luta com cascas */
FAZ.cores = F => {
  const fichas = F.ondas.map(l => l.map(q => ficha9(q, F.n))), vai = () => {
    M.lugar = ''; vaiA(F.onde); const al = F.nossos || {}; comeca9({ arena: A9, pocas: F.pocas, fichas: fichas.flat(), aliados: al, cap: F.cap, eu: F.eu || '' }); comecaPeleja({ lugar: A9, nossos: Object.keys(al).filter(q => AMIGO_S[q]).map(q => AMIGO_S[q]()), deles: fichas[0], ondas: fichas.slice(1), max: F.max || 3, tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 30); J.moedas += 30; M.parado = null; if (F.feito) F.feito(); else adiante(F); }, perde: () => { maisVezes(); cartaQuaseL('Foi por pouco! Eles já estão cansados.', () => {}, vai); } });
    if (F.dica) setTimeout(() => { if (M && M.peleja) dica(FALAS31[F.dica][1], 5); }, 1200); if (F.radio && window.RITMO3) setTimeout(() => { if (M && M.peleja) RITMO3.diz9(F.radio); }, 900);
  }; if (F.semCarta) { vai(); return; } cartao(F, LIVRO31[F.cap].nome, 'Lutar', vai, () => { const l = [...new Set(F.ondas.flat().map(q => q.split(/[:>*]/)[0]))].slice(0, 3); l.forEach((q, k) => grupo((k - (l.length - 1) / 2) * 44, k === 1 ? 6 : 0, 0, 0.9, 0.9, () => BICHOS[q](1, { humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }))); }, 3);
};

/* ---------- 32. O rio verde: nove argolas até ao ninho ---------- */
let RIO = null;
FAZ.rio = F => { const s = saga(); s.r = 2; guarda(); cartao(F, LIVRO31[32].nome, 'Voar!', () => { if (window.VOAR3) VOAR3(); }, () => dragaoLuis(1, { el: J.corD, rei: J.rei, humor: 'calmo', ox: 0.4, oy: 0, vira: 1 }), 4.2, 300); };
const noRio = () => !!(J && J.saga && J.saga.r === 2 && naSaga());
export function corrida() {
  if (!noRio() || !VOO.chao) return null; if (RIO) return RIO; const E = ARENA.ninho, a0 = Math.atan2(E.I.x, E.I.z), D = Math.hypot(E.I.x, E.I.z), l = []; for (let j = 0; j < 9; j++) { const f = j / 8, d = lerp(64, D - 26, f), a = a0 + Math.sin(j * 1.15) * 0.17, x = Math.sin(a) * d, z = Math.cos(a) * d; l.push({ x, z, y: lim(Math.max(VOO.chao(x, z, 90) + 7, lerp(20, E.y + 4, f) + Math.sin(j * 1.7) * 3), 7, 62) }); }
  /* o rio não atravessa ilhas: onde uma está no caminho, passa por cima */ for (let v = 0; v < 2; v++) for (let j = 0; j < 8; j++) for (let i = 0; i <= 6; i++) { const A = l[j], B = l[j + 1], f = i / 6, x = lerp(A.x, B.x, f), z = lerp(A.z, B.z, f), y = lerp(A.y, B.y, f); for (const I of VOO.ilhas) { if (I.id === 'ninho' || Math.hypot(I.x - x, I.z - z) > I.R + 8) continue; const cima = I.y9 + (I.id === 'ruinas' ? 24 : 7), baixo = I.voa ? I.y9 - (I.topo || 12) - (I.prof || 12) - 5 : -99; if (y > baixo && y < cima) { const q = f < 0.5 || j > 6 ? A : B; q.y = Math.max(q.y, cima + 2); if (i > 1 && i < 5) { A.y = Math.max(A.y, cima); if (j < 7) B.y = Math.max(B.y, cima); } } } }
  let c = 0; l.forEach((q, j) => { const A = l[Math.max(0, j - 1)], B = l[Math.min(8, j + 1)]; q.yaw = Math.atan2(B.x - A.x, B.z - A.z); if (j) c += Math.hypot(q.x - A.x, q.y - A.y, q.z - A.z); }); return (RIO = { k: 'rio', l, c: c * 1.5, fog: 1, feito() { RIO = null; if (!noRio()) return; marca(); ATERRA9(); } });
}
const ATERRA9 = () => setTimeout(() => { if (estado === 'voo' && VOO.fase !== 'gruta') ATERRA3(null, () => { if (estado === 'jogo') novidades(); }); }, 1800);
export const seta = () => { const c = corrida(); if (!c) return null; const o = c.l[0]; return [o.x, o.y, o.z, '#8fe05a', 'rio']; };
export function pintaVoo(c, t) { if (!noRio()) return; const R = corrida(); if (!R) return; const l = R.l, de = VOO.prova ? Math.max(0, VOO.prova.j - 1) : 0; for (let j = de; j < 8; j++) for (let i = 0; i < 14; i++) { const f = (i / 14 + t * 0.35) % 1, a = l[j], b = l[j + 1], x = lerp(a.x, b.x, f), y = lerp(a.y, b.y, f) - 2.4 + Math.sin(f * 9 + t * 3 + j) * 0.7, z = lerp(a.z, b.z, f); if (Math.hypot(x - c.x, z - c.z) > 190) continue; FX.F.gota(x, y, z, 1.7 + 0.5 * Math.sin(i * 2 + j), i % 3 ? '#14e836' : '#22ff46', 1); } }

/* ---------- 33. Esconder-se de poça em poça ---------- */
FAZ.esconde = F => { monta9('avesso'); M.esc9 = { t: 0, n: 0, F, gs: [{ x: -120, y: 66, d: 1, y0: 66, v: 52 }, { x: 120, y: -74, d: -1, y0: -74, v: 62 }], porta: { x: 0, y: -176 } }; comeca9({ arena: A9, cap: 33, pocas: /*SD*/ [['n', -0.56, 0.86, 36, 1], ['n', 0.5, 0.16, 36, 1], ['n', -0.5, 0.1, 36, 2], ['n', 0.36, -0.52, 36, 2]] }); Object.assign(M.luis, { x: 0, y: 232, vx: 0, vy: 0 }); dica(F.txt, 6); };
const naPoca = L => (M.pocas9 || []).some(q => Math.hypot(q.x - L.x, (q.y - L.y) * 1.1) < q.r);
function passoEsconde(dt) {
  const E = M.esc9, L = M.luis; if (M.parado || E.fim) return; E.t += dt; if (E.pausa > 0) { E.pausa -= dt; return; } const sono = E.n > 2; for (const q of E.gs) { q.x += q.d * q.v * dt * (sono ? 0.5 : 1); if (Math.abs(q.x) > 165) q.d = -Math.sign(q.x); if (sono) continue; const dx = L.x - q.x, dy = L.y - q.y, d = Math.hypot(dx, dy); if (d < 118 && dx * q.d > 0 && Math.abs(Math.atan2(dy, dx * q.d)) < 0.5 && !naPoca(L) && L.invul <= 0) { E.n++; E.pausa = 1.1; Som.toca('alerta'); letreiro('Viram-te!', L.x, L.y - 90, '#ffd84a', 30, 1.3); Object.assign(L, { x: 0, y: 232, vx: 0, vy: 0, invul: 1.4 }); if (E.n > 2) dica('Os guardas ficaram com sono. Agora é fácil!', 5); return; } }
  if (Math.hypot(L.x - E.porta.x, L.y - E.porta.y) < 46) { E.fim = 1; Som.toca('portaBoa'); clareia(0.5, '#ffe27a'); const F = E.F; M.esc9 = null; adiante(F); }
}
function pintaEsconde(V, t) {
  const E = M.esc9, H = FX.H, F = FX.F; for (const q of E.gs) { const X = q.x * U, Z = q.y * U, Y = H(q.x, q.y), sono = E.n > 2; /* anda para trás: a cara vai para o lado contrário dos pés, mas é para onde olha que vê */ pessoa3(V, q, 'guarda', { x: q.x, y: q.y, alto: Y, anda: sono ? 0 : 0.6, rumo: q.d > 0 ? Math.PI / 2 : -Math.PI / 2, humor: sono ? 'calmo' : 'raiva', kr: 14 }); if (sono) { rotulo('Zzz', q.x, q.y, 1.9 + Math.sin(t * 2) * 0.1, 20, '#ffffff'); continue; } for (let i = 1; i < 6; i++) F.veu(X + q.d * i * 0.52, Y + 0.05, Z, 0.16 + i * 0.13, '#ffe27a', 0.3 - i * 0.03, 0.05); }
  const p = E.porta; F.usa('l3.porta', m => { m.cx(0, 1.0, 0, 1.5, 2.0, 0.3, '#5a5494').cx(0, 0.9, 0.12, 1.0, 1.7, 0.14, '#ffe9a8', { luz: 0.8 }).cil(0, 2.1, 0, 0.75, 0.3, '#d9d2f0', { r: [Math.PI / 2, 0, 0], s: 14 }); }, p.x * U, H(p.x, p.y), p.y * U - 0.4, 0, 1, { tinta: 0.035 }); brilho(p.x * U, H(p.x, p.y) + 1, p.y * U, 1.5, '#ffe27a', 0.5);
}

/* ---------- 37. A Sombra Sem Candeeiro ----------
   Seis por seis casas. A luz sai do frasco e anda a direito; cada espelho vira-a. Há uma só maneira de a mandar à sombra.
   [de onde sai, espelhos como têm de ficar [x, y, /], sombra, pilares] */
const TABUA = /*SD*/ { A: [[0, 2], [[3, 2, '/']], [3, 0], []], B: [[0, 4], [[4, 4, '/'], [4, 1, '\\']], [1, 1], []], C: [[0, 5], [[2, 5, '/'], [2, 2, '/'], [5, 2, '\\']], [5, 4], [[4, 5]]], D: [[0, 0], [[3, 0, '\\'], [3, 3, '/'], [1, 3, '/']], [1, 5], [], [[5, 3, '/']]] };
const vira9 = b => { const q = ([x, y, s]) => [x, 5 - y, ...(s ? [s === '/' ? '\\' : '/'] : [])]; return [q(b[0]), b[1].map(q), q(b[2]), b[3].map(q), (b[4] || []).map(q)]; };
export const tabuas9 = fx => [[TABUA.A, vira9(TABUA.A), TABUA.A], [TABUA.A, TABUA.B, vira9(TABUA.B)], [TABUA.A, TABUA.B, TABUA.C], [TABUA.A, TABUA.B, TABUA.D]][fx];
const LC = 60, cela = (x, y) => ({ x: A9.x + (x - 2.5) * LC, y: A9.y + (y - 2.5) * LC * 0.95 });
/* por onde anda a luz: devolve as casas e se chega à sombra */
export function raio9(b, esp) { let [x, y] = b[0], dx = 1, dy = 0; const c = [[x, y]]; for (let i = 0; i < 40; i++) { x += dx; y += dy; if (x < 0 || y < 0 || x > 5 || y > 5) { c.push([x, y]); return { c, ok: false }; } c.push([x, y]); if (x === b[2][0] && y === b[2][1]) return { c, ok: true }; if (b[3].some(p => p[0] === x && p[1] === y)) return { c, ok: false }; const m = esp.find(q => q.x9 === x && q.y9 === y); if (m) [dx, dy] = m.s === '/' ? [-dy, -dx] : [dy, dx]; } return { c, ok: false }; }
FAZ.luz = F => {
  const vai = () => { M.lugar = ''; vaiA('frascos'); M.luz9 = { k: 0, fase: 'perg', t: 0, F, esp: [], b: null, T: F.sorte ? baralha(Object.values(TABUA)).slice(0, 3).map(b => (Math.random() < 0.5 ? vira9(b) : b)) : tabuas9(faixa('logica')), presa: 0, acesa: 0 }; const m = comecaChefeS({ esp: 'aluno', quem: 'sombra9', nome: 'Sombra Sem Candeeiro', nivel: nivelS(0), vida: 62, murro: 0.8, golpes: /*SD*/ ['onda', 'corteG'], perto: 70, r: 26, escudos: 0, cortes: [], tentou: J.feitos.tentouS || 0, vence: () => { J.feitos.tentouS = 0; ganha('forca', 40); J.moedas += 50; M.luz9 = null; M.parado = null; if (F.feito) F.feito(); else adiante(F); }, perde: () => { maisVezes(); cartaQuaseL('A sombra fugiu para outro canto. Mas já está cansada!', () => {}, vai); } }, A9); m.sombra9 = 1; m.escala9 = 1.9; M.luz9.m = m; novaTabua(); setTimeout(() => perguntasLuz(), 900); };
  if (F.feito) { vai(); return; } cartao(F, 'Sombra Sem Candeeiro', 'Lutar', vai, () => gente(1, { quem: 'guarda', armado: 1, humor: 'raiva', ox: 0.2, oy: 0, vira: 1 }), 4.2);
};
function novaTabua() { const Z = M.luz9, b = Z.b = Z.T[Z.k]; Z.esp = [...b[1].map(q => [...q, 0]), ...(b[4] || []).map(q => [...q, 1])].map(([x, y, s, falso]) => ({ x9: x, y9: y, ...cela(x, y), bom: s, s: s === '/' ? '\\' : '/', a: 0, falso })); const p = cela(...b[2]); Object.assign(Z.m, { x: p.x, y: p.y, acao: null }); Z.acesa = 0; Z.presa = 0; }
/* cada resposta certa é comida para o Azrakh, e ele brilha mais */
function perguntasLuz() { const Z = M && M.luz9; if (!Z || enigma) return; if (!livre9()) { setTimeout(perguntasLuz, 400); return; } const m9 = M; abreEnigma('livro31', 1, () => { if (M !== m9 || !M.luz9) return; M.parado = null; Z.acesa = 1; Z.fase = 'luz'; Z.t = 0; Som.toca('evolui'); clareia(0.4, '#ffe27a'); diz37('D37.2'); M.luis.invul = 1.2; }, { titulo: 'Come as minhas respostas!', cap: 37, h: 'cultura', so: Z.k ? 2 : 3, semPontos: true }); }
const diz37 = k => { const Z = M.luz9; if (!Z || (Z['d' + k] && k !== 'D37.3')) return; Z['d' + k] = 1; dica(FALAS31[k][1], 4.5); };
function passoLuz(dt) {
  const Z = M.luz9, m = Z.m, L = M.luis; if (!m || m.morto || M.parado) return; Z.t += dt; const p = cela(...Z.b[2]); m.x += (p.x - m.x) * Math.min(1, dt * 8); m.y += (p.y - m.y) * Math.min(1, dt * 8); m.ex = m.ey = 0; for (const q of Z.esp) q.a = Math.max(0, q.a - dt * 4);
  /* uma espadada num espelho dá-lhe um quarto de volta */ const g9 = L.golpe; if (g9 && g9.t > 0.02) for (const q of Z.esp) { const d = Math.hypot(q.x - L.x, q.y - L.y); if (q.g === g9 || d > 66 || (d > 30 && ((q.x - L.x) * L.dx + (q.y - L.y) * L.dy) / d < 0.2)) continue; q.g = g9; q.s = q.s === '/' ? '\\' : '/'; q.a = 1; Som.toca('encaixa'); faiscas(q.x, q.y - 14, 10, ['#bfeaff', '#ffffff'], 160, 5); break; }
  const R = Z.R = raio9(Z.b, Z.esp), ok = Z.acesa && R.ok; if (ok && !(Z.solta > 0)) { if (!(Z.presa > 0)) { Z.presa = 6.5; m.acao = null; Som.toca('grande'); treme(8); letreiro('Presa!', m.x, m.y - 110, '#ffe27a', 34, 1.3); diz37(Z.k > 1 ? 'D37.5' : 'D37.3'); } } if (Z.solta > 0) Z.solta -= dt; if (Z.presa > 0 && ok) { Z.presa -= dt; m.tonto = Math.max(m.tonto, 0.3); m.acao = null; if (Z.presa <= 0) Z.solta = 1.6; } else if (!ok) Z.presa = 0;
  if (Z.acesa && !R.ok && Z.t > 14) diz37('D37.4'); m.escala9 += ((1.9 - Z.k * 0.42 - (Z.presa > 0 ? 0.25 : 0)) - m.escala9) * Math.min(1, dt * 5); if (vento() < 2 && !(Z.presa > 0) && Z.esp.some(q => Math.hypot(q.x - L.x, q.y - L.y) < 60)) { m.cd = Math.max(m.cd, 0.6); if (m.acao && m.acao.fase === 'prep') m.acao = null; }
  const chao = m.vidaMax * (1 - (Z.k + 1) / 3); if (Z.k < 2 && m.vida <= chao + 0.01) { m.vida = chao; Z.k++; Z.fase = 'perg'; Som.toca('p_sopro'); for (let i = 0; i < 3; i++) faiscas(m.x, m.y - 20, 14, ['#1c1428', '#5a3f8a'], 240, 7); novaTabua(); M.tiros = []; M.ondas = []; setTimeout(perguntasLuz, 1100); }
}
{ const f0 = fereBicho; fereBicho = (m, mult, op) => { const Z = M && M.luz9; if (m && m.sombra9 && Z) { if (!(Z.presa > 0)) { if ((m.tlimT || 0) < M.tempo) { m.tlimT = M.tempo + 0.3; faiscas(m.x, m.y - 20, 6, ['#3a2a5a', '#1c1428'], 130, 6); Som.toca('asa'); } diz37('D37.1'); return; } const t9 = m.vidaMax * (1 - (Z.k + 1) / 3); mult = Math.min(mult, 3.2); f0(m, mult, op); if (Z.k < 2 && !m.morto && m.vida < t9) m.vida = t9; return; } f0(m, mult, op); }; }
const ESPELHO = m => { m.cil(0, 0.1, 0, 0.36, 0.2, '#6a5a90', { s: 12 }).cx(0, 0.72, 0, 1.06, 1.06, 0.1, '#c9a24a').cx(0, 0.72, 0, 0.9, 0.9, 0.14, ['#8fc8f0', '#ffffff'], { luz: 0.5 }); }, ESPELHOF = m => { m.cil(0, 0.1, 0, 0.36, 0.2, '#5a5468', { s: 12 }).cx(0, 0.72, 0, 1.06, 1.06, 0.1, '#8a8496').cx(0, 0.72, 0, 0.9, 0.9, 0.14, ['#8a9ab0', '#d0dae6']); }, JARRO = m => m.cil(0, 0.5, 0, 0.42, 0.9, '#ffdf8a', { s: 14, luz: 0.9 }).cil(0, 1.02, 0, 0.34, 0.16, '#c98a4a', { s: 14 }).cil(0, 0.06, 0, 0.5, 0.12, '#6a4632', { s: 14 }), PILAR = m => m.cil(0, 0.8, 0, 0.42, 1.6, ['#4a3e68', '#8a7ab0'], { s: 9 });
function pintaLuz(V, t) {
  const Z = M.luz9, F = FX.F, H = FX.H; if (!Z.b) return; const P = ([x, y]) => { const c = cela(x, y); return [c.x * U, H(c.x, c.y) + 0.72, c.y * U]; }; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const c = cela(i, j); F.veu(c.x * U, H(c.x, c.y) + 0.03, c.y * U, 0.14, '#cabfff', 0.3, 0.05); }
  const de = P(Z.b[0]); F.usa('l3.jarro', JARRO, de[0] - 0.5, de[1] - 0.72, de[2], 0, 1, { tinta: 0.03 }); brilho(de[0] - 0.5, de[1] - 0.2, de[2], Z.acesa ? 1.7 + Math.sin(t * 8) * 0.1 : 0.9, '#ffc860', Z.acesa ? 0.8 : 0.4); for (const p of Z.b[3]) { const q = P(p); F.usa('l3.pilar', PILAR, q[0], q[1] - 0.72, q[2], 0, 1, { tinta: 0.035 }); }
  for (const q of Z.esp) { const X = q.x * U, Zz = q.y * U, Y = H(q.x, q.y); F.usa(q.falso ? 'l3.espF' : 'l3.esp', q.falso ? ESPELHOF : ESPELHO, X, Y, Zz, (q.s === '/' ? Math.PI / 4 : -Math.PI / 4) + q.a * Math.PI / 2, 1, { tinta: 0.03 }); if (!q.falso || Z.acesa) brilho(X, Y + 0.75, Zz, 0.8, '#bfeaff', 0.3 + 0.1 * Math.sin(t * 3 + q.x)); }
  /* a luz, e em Brisa também por onde iria a seguir */ if (Z.acesa && Z.R) { const c = Z.R.c.map(P), S = F.sopa; for (let i = 1; i < c.length; i++) { const a = i === 1 ? [c[0][0] - 0.5, c[0][1], c[0][2]] : c[i - 1]; S.risca(...a, ...c[i], 0.3, '#ffb52e', 0.55); S.risca(...a, ...c[i], 0.13, '#fffbe0', 1); brilho(...c[i], 0.5, '#ffe27a', 0.6); } if (vento() < 2 && !Z.R.ok) { const v = Z.esp.find(q => !q.falso && q.s !== q.bom && Z.R.c.some(z => z[0] === q.x9 && z[1] === q.y9)) || null; if (v) rotulo('Vira-me!', v.x, v.y, 1.6, 18, '#ffe27a'); } }
  void V;
}
/* para os robôs: que espelho falta virar */
export const espelhoErrado = () => { const Z = M && M.luz9; return Z && Z.acesa ? Z.esp.find(q => !q.falso && q.s !== q.bom) || null : null; };

/* ---------- 38. Eu contra mim: quem vai a cada porta? ---------- */
const VIZ = /*SD*/ { guarda: 'z', menina: 'y', avo: 'g' };
FAZ.vizinhos = F => {
  const s = saga(); s.m = s.m || 0; const ronda = () => { if (s.m > 1) { adiante(F); return; } const casca = s.m ? 'r' : 'l', certo = s.m ? 'menina' : 'guarda'; M.parado = 'carta'; abre({ titulo: 'Quem vai lá?', corpo: `<p>${s.m ? 'Cascas roxas à porta. Quem tem amarelo?' : 'Cascas laranja à porta. Quem tem azul?'}</p><div class="vizP">${svgC(casca, 54)}</div><div class="fogL">${Object.keys(VIZ).map(q => `<button type="button" data-q="${q}" aria-label="${VOZES[q].nome}"><canvas width="200" height="180"></canvas>${svgC(VIZ[q], 34)}<b>${VOZES[q].nome}</b></button>`).join('')}</div>`, botoes: [['Ainda não', () => { segue(); if (M.lugar) vaiVila(); }, 'outro']] }); pintaSinais(el('cartao'));
    for (const b of el('cartao').querySelectorAll('.fogL button')) { const q = b.dataset.q; pintaEm(b.querySelector('canvas:not(.sinal9)'), () => gente(1, { quem: q, ox: 0.2, oy: 0, vira: 1, humor: 'feliz' }), 3.2, 100, 172); b.onclick = () => { if (q !== certo) { Som.toca('nao'); b.disabled = true; b.classList.add('nao9'); return; } Som.toca('certo'); segue(); luta9(q, casca); }; } };
  const luta9 = (q, casca) => { const e9 = ['gosma:' + casca, 'gosma:' + casca, 'cavaleiro:' + casca]; FAZ.cores({ t: 'cores', cap: 38, onde: 'prado', semCarta: 1, eu: VIZ[q], pocas: [], n: -6, max: 2, ondas: s.m ? [e9, [...e9, 'gosma:' + casca]] : [['faca*', 'faca*', ...e9.slice(0, 2)], e9], feito() { acaba9(); s.m++; guarda(); if (s.m > 1) { adiante(F); return; } M.parado = null; fala([FALAS31['38.4']], ronda); } }); };
  ronda();
};

/* ---------- 39. A Rainha ---------- */
FAZ.rainha = F => {
  const vai = () => { M.lugar = ''; vaiA('torreR'); comeca9({ arena: A9, cap: 39, pocas: /*SD*/ [['z', -0.62, 0.4, 46], ['y', 0.62, 0.4, 46]] }); const m = comecaChefeS({ esp: 'aluno', quem: 'rainha9', nome: 'Rainha do Espelho', nivel: nivelS(1), vida: 70, murro: 0.8, golpes: /*SD*/ ['leque', 'onda', 'corteG'], perto: 96, r: 24, escudos: 0, cortes: [], tentou: J.feitos.tentouS || 0, vence: () => fimRainha(F), perde: () => { maisVezes(); cartaQuaseL('A Rainha foi buscar outra máscara. Mas já está cansada!', () => {}, vai); } }, A9); m.nunca = 0.3; M.rai9 = { m, F, parte: 1, aberta: 0, n: 0, t: 0 }; fila39(); if (window.RITMO3) setTimeout(() => { if (M.rai9) RITMO3.diz9(F.radio); }, 1000); };
  cartao(F, 'Rainha do Espelho', 'Lutar', vai, null);
};
/* as cores da coroa: primeiro o vermelho, depois uma fila para decorar */
function fila39() {
  const Q = M.rai9, m = Q.m, n = Q.parte < 2 ? 1 : Math.min(vento() > 2 ? 5 : 4, 3 + Q.n); const l = []; for (let i = 0; i < n; i++) { const c = Q.parte < 2 ? 'v' : um9(/*SD*/ ['v', 'l', 'r'].filter(x => x !== l[i - 1])); l.push(c); } Q.fila = l.slice(); m.casca9 = l.slice(); m.vc9 = 0; Q.ve = 2.2 + n * 0.5; Q.aberta = 0; if (Q.parte > 1) { Q.n++; Som.toca('sino'); if (!Q.d2) { Q.d2 = 1; dica(FALAS31['D39.2'][1], 5); } }
  m.aoErrar9 = c => { if (Q.parte < 2 || !c) return; m.casca9 = Q.fila.slice(); Q.ve = 2.6 + n * 0.5; if (!Q.d3) { Q.d3 = 1; dica(FALAS31['D39.3'][1], 5); } }; m.aoAbrir9 = () => { if (!m.casca9.length) { Q.aberta = 7; m.tonto = 1.4; letreiro('Agora!', m.x, m.y - 110, '#ffe27a', 36, 1.2); } };
}
/* a fila da coroa, também no ecrã: vê-se inteira, e depois só o que já se abriu */
let fl9 = ''; function mostraFila() {
  const Q = M && M.rai9, m = Q && Q.m, on = !!(Q && Q.parte === 2 && m && m.casca9 && m.casca9.length && !(Q.aberta > 0) && !M.parado && !pausado), ve = on && (Q.ve > 0 || vento() < 2), k = on ? [Q.fila.join(''), m.casca9.length, ve ? 1 : 0].join('|') : ''; if (k === fl9) return; fl9 = k; let d = el('fila39'); if (!on) { if (d) d.hidden = true; return; } if (!d) { d = document.createElement('div'); d.id = 'fila39'; document.body.append(d); }
  const ja = Q.fila.length - m.casca9.length; d.innerHTML = Q.fila.map((c, i) => `<i class="${i < ja ? 'ja' : i === ja ? 'vez' : ''}">${i < ja || ve ? svgC(c, 38) : '<b>?</b>'}</i>`).join(''); pintaSinais(d); d.hidden = false;
}
function passoRainha(dt) {
  const Q = M.rai9, m = Q.m; if (!m || m.morto || M.parado) return; Q.t += dt; if (Q.ve > 0) Q.ve -= dt; m.semSinal9 = Q.parte > 2 || (Q.parte > 1 && Q.ve <= 0 && vento() > 1); m.oculta9 = m.semSinal9; m.fila9 = Q.parte === 2;
  if (Q.parte < 3 && Q.aberta > 0) { Q.aberta -= dt; const meta = Q.parte < 2 ? 0.7 : 0.33; if (m.vida <= m.vidaMax * meta + 0.01) { m.vida = m.vidaMax * meta; Q.parte++; Q.aberta = 0; Som.toca('grande'); treme(10); if (Q.parte > 2) { parte3(); return; } fila39(); } else if (Q.aberta <= 0) fila39(); }
  if (Q.parte > 2) { Q.t3 += dt; m.vida = Math.max(m.vida, m.vidaMax * 0.3); m.acao = null; m.cd = 9; m.tonto = 0; if (Q.t3 > 10 && !Q.d4) { Q.d4 = 1; dica(FALAS31['D39.4'][1], 6); } }
}
/* com as caras todas, nenhum golpe serve: baixa-se a espada */
function parte3() {
  const Q = M.rai9, m = Q.m; Q.t3 = 0; m.casca9 = ['*']; m.oculta9 = 1; m.semSinal9 = 1; m.aoErrar9 = m.aoAbrir9 = null; M.tiros = []; M.ondas = []; M.marcas = []; if (window.RITMO3) RITMO3.diz9([FALAS31['39.5']]);
  let b = el('baixa9'); if (!b) { b = document.createElement('button'); b.id = 'baixa9'; b.type = 'button'; b.className = 'bt'; document.body.append(b); } b.textContent = 'Baixar a espada'; b.hidden = false; b.onclick = () => { if (!M || M.rai9 !== Q || M.parado) return; b.hidden = true; Som.toca('certo'); const F = Q.F; acabaChefe(); fimRainha(F); };
}
function fimRainha(F) { const b = el('baixa9'); if (b) b.hidden = true; J.feitos.tentouS = 0; ganha('forca', 50); J.moedas += 60; M.rai9 = null; M.parado = null; adiante(F); }

/* ---------- Quem aparece ---------- */
const ESCURO = { pele: '#1c1428', pele2: '#120c1c', cabelo: '#0c0814', brilho: '#2a1f3c', sobr: '#0c0814', roupa: '#1c1428', roupa2: '#120c1c', luva: '#1c1428', cinto: '#3a2a5a' };
Object.assign(G3, { sombra9: { nome: '', estilo: 'curto', ...ESCURO, alto: 1.0 }, guardaE: { ...G3.guarda, nome: 'Guarda do Avesso', roupa: '#8a7fc0', roupa2: '#5a4f94', barba: '#3a3466', cabelo: '#3a3466' }, convidado: { nome: 'Convidado', estilo: 'curto', pele: '#f4f0fa', pele2: '#dcd4ec', cabelo: '#f4f0fa', brilho: '#ffffff', sobr: '#f4f0fa', roupa: '#7a3f8c', roupa2: '#552a66', cinto: '#ffd23c' }, semNome: { nome: '', f: 1, estilo: 'comprido', pele: '#e6e0f2', pele2: '#c8bfe0', cabelo: '#cfc6ea', cabelo2: '#a99dd0', brilho: '#ffffff', sobr: '#cfc6ea', roupa: '#8a6fc0', roupa2: '#6a4f9c', saia: 1, coroa: 1, alto: 0.78 } });
if (!G3.rainha9) G3.rainha9 = { nome: '', estilo: 'capuz', sombra: '#0c0614', roupa: '#3a1f5c', roupa2: '#1a0e2c', pele: '#0c0614', luva: '#0c0614', saia: 1, coroa: 1, cinto: '#c9a0ff', alto: 1.3 };
const mascara = (c, c2) => () => { E(0, -32, 20, 24, c); F('M-14 -40 C-8 -46 -2 -42 -3 -36 C-8 -33 -13 -35 -14 -40Z', c2); F('M14 -40 C8 -46 2 -42 3 -36 C8 -33 13 -35 14 -40Z', c2); linha(-7, -18, 7, -18, c2, 3); F('M-18 -54 L-14 -66 L-6 -57 L0 -70 L6 -57 L14 -66 L18 -54Z', '#ffc81e'); };
VOZES.copia = { nome: 'Cópia', fn: luis, esc: 2.5, tom: 300, o: () => ({ patamar: patamar(), rei: J.rei, humor: 'calmo' }) }; VOZES.rainha = { nome: 'Rainha do Espelho', fn: mascara('#3a1f5c', '#f6c8ff'), esc: 2.0, tom: 300, o: () => ({}) }; VOZES.guardaE = { nome: 'Guarda do Avesso', fn: gente, esc: 2.4, tom: 190, o: () => ({ quem: 'guarda' }) }; VOZES.convidado = { nome: 'Convidado', fn: mascara('#f4f0fa', '#7a3f8c'), esc: 2.0, tom: 260, o: () => ({}) }; VOZES.reflexo = { nome: 'Reflexo', fn: gente, esc: 2.4, tom: 200, o: () => ({ quem: 'guarda' }) };

/* com que voz fala cada um */ Object.assign(QUEM_V, /*SD*/ { copia: 'l', rainha: 'f', guardaE: 'g', reflexo: 'g', convidado: 'h' }); /* as palavras da outra língua, na lição dos contrários: a voz tem de saber qual é qual */ for (const w of NOME_C.z[0] === 'a' ? /*SD*/ ['push', 'pull', 'press', 'often', 'room', 'bright', 'unhappy', 'forget', 'lose', 'leave'] : /*SD*/ ['empurrar', 'puxar', 'claro', 'infeliz', 'esquecer', 'perder', 'deixar', 'carregar', 'muitas']) EN_V.add(w);

/* ---------- O fim do livro ---------- */
/* a pergunta sem resposta errada: o que queres que os outros lembrem de ti? Só fica neste aparelho, e ninguém a vê */
export const fim = () => `<p>${FALAS31['C40.1'][1]}</p><p>${FALAS31['C40.2'][1]}</p><p>${FALAS31['C40.3'][1]}</p>`;
/* ---------- A cada passo ---------- */
export function passaLivro3(dt) { passaCores(dt); if (fl9 || (M && M.rai9)) mostraFila(); const b = el('baixa9'); if (b && !b.hidden && !(M && M.rai9)) b.hidden = true; if (M && !M.lugar && CO.on) acaba9(); }
const TX = ['Agora!', 'Presa!', 'Vira-me!', 'Viram-te!', 'Os guardas ficaram com sono. Agora é fácil!', 'Come as minhas respostas!', 'Quem vai lá?', 'Cascas laranja à porta. Quem tem azul?', 'Cascas roxas à porta. Quem tem amarelo?', 'Baixar a espada', 'A sombra fugiu para outro canto. Mas já está cansada!', 'A Rainha foi buscar outra máscara. Mas já está cansada!', 'Sombra Sem Candeeiro', 'Rainha do Espelho', 'Fim do Livro 3!'];
export const textos9 = () => [...TX.map(t => [t, '', 0, 1]), ...Object.values(SITIO).map(s => [s.nome, '', 0, 1]), ...Object.keys(FALAS31).map(k => [FALAS31[k][1], FALAS31[k][0], 0, 1]), [P40, '', 0, 1]];
/* a mesma sombra, com os espelhos baralhados, para a Fogueira das Histórias */
export const luzF = feito => FAZ.luz({ t: 'luz', feito, sorte: 1 });
window.LIVRO3 = { luzF, levadas, levaDe, chega, segueLa, corrida, seta, pintaVoo, fim, textos9, vaiA, tabuas9, raio9, espelhoErrado, SITIO, RB, corEsp, pocaPara, CONTRA }; void T; void suave; void mistura; void LUZES; void ECRA; void G; void NOME_C; void TINTA9;
