/* =====================================================================
   AS VINTE CENAS DO LIVRO 3, duas por capítulo. Seguem o guião: quatro ou
   cinco planos curtos, poucas palavras, e sem som percebe-se o que aconteceu.
   Usam as ferramentas de jornada3.js: filme9 (os planos), ator (quem não está
   no mundo), heroi9 (o herói). Com toca, a criança faz o gesto; se não tocar,
   a história segue sozinha.
   ===================================================================== */
import { G, T, TAU, lim, lerp, suave, passa } from './base.js';
import { U } from './chao.js';
import { FX } from './efeitos3.js';
import { FORMAS, LUZES } from './formas.js';
import { brilho } from './cinema3.js';
import { vidro } from './fila.js';
import { cromo3 } from './coisas3.js';
import { rotulo } from './sobre.js';
import { azrakh3 } from './elenco.js';
import { animaBicho } from './bichos.js';
import { CENA } from './cena3.js';
import { LIVRO9, ator, heroi9, mix9, q9, filme9, limpo9, poeCaras, acima } from './jornada3.js';
import { LAR } from './fogueira3.js';
import { universo } from './ilhas3.js';
import { RB9 } from './livro3.js';

const h9 = (x, z) => FX.H(x / U, z / U), F = () => FX.F, usa = (...a) => FX.F.usa(...a), P = (a, b) => passa(a, b, q9()), LZ = { luz: 1, fino: 1 }, O = LUZES.uOnda.value;
const MOLD = m => { m.junta(FORMAS.toro(0.13, 7, 26), [0, 1.5, 0], [0.98, 1.42, 1.0], ['#120c1c', '#3a2c52']); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; m.cone(Math.cos(a) * 1.16, 1.5 + Math.sin(a) * 1.62, 0, 0.09, 0.42, i % 2 ? '#1c1626' : '#4a3f66', { r: [0, 0, a - Math.PI / 2], s: 5 }); } m.cx(0, 0.06, 0, 1.5, 0.14, 0.6, '#1c1626'); }, FUNDO = m => m.cil(0, 1.5, 0, 1.0, 0.05, '#07040c', { r: [Math.PI / 2, 0, 0], s: 30, rz: 1.45, fino: 1 }), VIDRO = m => m.cil(0, 1.5, 0, 1.0, 0.02, '#ffffff', { r: [Math.PI / 2, 0, 0], s: 30, rz: 1.45, luz: 1, fino: 1 });
/* o espelho preto em (x, z). cor e op = o vidro; luz = quanto brilha por dentro */
const espelho = (x, y, z, cor, op, luz = 0, corL = '#8a3aff', ry = 0) => { usa('l3.mold', MOLD, x, y, z, ry, 1, { tinta: 0.035 }); usa('l3.fundo', FUNDO, x, y, z - 0.75, ry, [1.02, 1, 1], { tinta: 0, sombra: false }); if (luz) brilho(x, y + 1.5, z - 0.6, 1.2 * luz, corL, 0.65 * luz, 1.5 * luz); usa('l3.vidro', VIDRO, x, y, z + 0.05, ry, 1, { mat: vidro(cor, op), tinta: 0, ordem: 4 }); };
const fita = (pts, r, c, c2, t) => { const S = F().sopa; for (let i = 1; i < pts.length; i++) { S.risca(...pts[i - 1], ...pts[i], r, c, 1); S.risca(...pts[i - 1], ...pts[i], r * 0.4, c2, 0.9); } void t; };
const FLOR = m => { m.rolo([0, 0, 0], [0.02, 0.34, 0], 0.018, '#3f8a3e').esf(0, 0.38, 0, [0.05, 0.04, 0.05], '#ffd23c'); }, PET = c => m => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; m.esf(Math.cos(a) * 0.09, 0.38 + 0.01, Math.sin(a) * 0.09, [0.07, 0.035, 0.07], c); } }, FR = c => m => m.cil(0, 0.26, 0, 0.24, 0.5, c, { s: 12, luz: 0.9 }).cil(0, 0.56, 0, 0.18, 0.1, '#a4763f', { s: 12 }), TAMPA = m => m.cil(0, 0, 0, 0.19, 0.1, '#a4763f', { s: 12 });
const MASC = (c, i) => m => m.esf(0, 0, 0, [0.24, 0.3, 0.1], c).esf(-0.09, 0.05, 0.08, [0.05, 0.03, 0.04], '#1c1320', { fino: 1 }).esf(0.09, 0.05, 0.08, [0.05, 0.03, 0.04], '#1c1320', { fino: 1 }).cx(0, -0.12, 0.085, 0.12, 0.02, 0.02, i % 2 ? '#b0324a' : '#1c1320', { fino: 1 }), CM = ['#f4f0fa', '#ffd9c0', '#c98a5e', '#8a5234', '#e0a67c', '#d9e6ff'];
const VASS = m => m.rolo([0, 0, 0], [0, 1.3, 0], 0.03, '#a4763f').cone(0, -0.12, 0, 0.18, 0.42, '#e8c05a', { s: 8 }), MESA = m => { m.cil(0, 0.62, 0, 0.95, 0.1, '#a4663a', { s: 18 }).cil(0, 0.3, 0, 0.16, 0.6, '#7a4a35', { s: 10 }); };
const AZ9 = {}; const azr = (V, x, y, z, ry, e, op = {}) => { const v = V.de(AZ9, 'azrakh', () => azrakh3()); if (!v) return; const b = v.b; b.position.set(x, y, z); b.rotation.set(0, ry, 0); b.scale.copy(b.e0).multiplyScalar(e); animaBicho(b, V.dt, { voa: 1, sopra: 0, passo: 0, anda: 0, ...op }); };
const poca = (x, z, r, c, k = 1) => { const y = h9(x, z); F().veu(x, y + 0.04, z, r * k, c, 0.9, 0.05); FX.mantas.anel(FX.H, x / U, z / U, r / U * 0.8 * k, 5, { ry: r / U * 0.7 * k, cor: '#ffffff', cor2: c, op: 0.7, y: 0.05 }); }, gotas = (x, y, z, n, r, t, c, s = 1) => { for (let i = 0; i < n; i++) { const a = i * 2.4, f = (t * 0.7 * s + i * 0.137) % 1; F().gota(x + Math.cos(a) * r * f, y + f * 1.3 - f * f * 1.2, z + Math.sin(a) * r * f, 0.09 * (1 - f * 0.6), i % 2 ? c : '#ffffff'); } };
const TOCA = (txt, mais) => ({ toca: txt, espera: () => !CENA.tocou, ...mais }), cl = a => suave(lim(a, 0, 1));
/* as cores do mundo durante uma cena: null = as da história */
const cores = v => { RB9.cena = v; }, fecha = fim => () => { cores(null); O.w = 0; if (fim) fim(); };
const aldeia = () => { const x = LAR.x * U, z = LAR.y * U; return [x, h9(x, z), z]; };

Object.assign(LIVRO9, {
  /* 31A. O azul escorre para o oeste, e fica o branco */
  '31A'(f, fim) {
    const [X, , Z] = aldeia(), x = X + 0.2, z = Z + 2.6, y = h9(x, z), B = {}; heroi9(X - 3.4, Z + 3.2, 1, -0.1); cores([0, 0, 0, 0, 0, 0]);
    const pinta = (g, t, dt, V) => { const q = q9(), ve = q > 0.75; ator(V, B, 'menina', { p: [x, y, z], rumo: 0.1, humor: q < 1.2 ? 'feliz' : 'medo', acena: q > 4.3 ? 0.4 : 0 }); const fx = x + 0.3, fy = y + 0.6, fz = z + 0.34; usa('l3.flor', FLOR, fx, fy, fz, 0, 0.62, { tinta: 0.012, sombra: false }); usa(ve ? 'l3.petV' : 'l3.petR', PET(ve ? '#e8323f' : '#8a4fd8'), fx, fy, fz, 0, 0.62, { tinta: 0.012, sombra: false }); if (q > 0.45 && q < 1.5) { const k = (q - 0.45) * 1.5; F().gota(fx, fy + 0.3 + k * k * 0.7, fz, 0.06, '#2f86ee', 0.11); brilho(fx, fy + 0.3 + k * k * 0.7, fz + 0.05, 0.26, '#8fd0ff', 0.9); }
      if (q > 1.2 && q < 4.2) for (let i = 0; i < 15; i++) { const k = ((q - 1.2) * 0.5 + i * 0.113) % 1, a = i * 1.7, l = []; for (let j = 0; j < 9; j++) { const u = k - j * 0.03; l.push([lerp(9, -26, u) + Math.sin(a) * 6, 1.6 + Math.sin(u * 5 + a) * 1.2 + u * 7, lerp(Math.cos(a) * 9, -3, u)]); } fita(l, 0.3 + (i % 3) * 0.12, '#2f86ee', '#bfe2ff'); } };
    filme9([
      { d: 1.5, fov: 34, som: 'tlim', de: k => [x + 0.75, y + lerp(0.85, 1.0, k), z + 2.3], para: () => [x + 0.12, y + 0.82, z], pinta },
      { d: 2.8, fov: 58, som: 'p_vento', longe: 120, de: k => [X + lerp(7, 3, k), lerp(10, 12.5, k), Z + lerp(11, 9, k)], para: k => [X - lerp(1, 5, k), 1, Z - 4], passa: k => cores([cl((k - 0.45) * 2), 0, 0, 0, 0, 0]), pinta },
      { d: 1.7, fov: 36, leg: f[0][1], q: f[0][0], de: k => [x + 0.5, y + 0.55, z + lerp(2.9, 2.6, k)], para: () => [x - 0.05, y + 0.86, z], passa: k => { cores([1, 0, 0, 0, 0, 0]); heroi9(lerp(x - 2.4, x - 0.9, cl(k * 1.6)), z - 0.5, 1, 0.4); }, heroi: () => ({ anda: CENA.f < 0.6 ? 1.1 : 0, humor: 'medo' }), pinta },
    ], fecha(fim));
  },
  /* 31B. Duas mãos torcem o céu como um pano molhado */
  '31B'(f, fim) {
    limpo9(); heroi9(-0.5, 2.3, 0.2, -1); const y = h9(0, -1.6), JB = c => m => FR(c)(m);
    const pinta = (g, t) => { const q = q9(), d = P(0.5, 1.5); espelho(0, y, -1.6, '#1c3a78', 0.22 + 0.5 * (1 - d), d, '#3a8aff'); if (q > 1.2) { const tw = Math.sin(t * 5) * 0.12, S = F().sopa; for (const s of [-1, 1]) { F().gota(s * 0.34, y + 1.66 + s * tw * 0.3, -1.9, 0.11, '#f0e8fa', 0.13); for (let i = 0; i < 4; i++) F().gota(s * (0.42 + i * 0.1), y + 1.66 + s * tw * 0.3 + i * 0.03, -1.95, 0.08, '#d9cdf0'); } for (let i = 0; i < 9; i++) { const u = -0.3 + i * 0.075; F().gota(u, y + 1.66 + Math.sin(i * 1.4 + t * 5) * 0.05, -1.9, 0.11 - Math.abs(u) * 0.08, i % 3 ? '#2f86ee' : '#ffffff', 0.13); } void S; for (let i = 0; i < 4; i++) { const k = (t * 1.1 + i / 4) % 1; F().gota(-0.1 + i * 0.07, y + 1.52 - k * 0.7, -1.9, 0.05, '#5fb0ff', 0.07); } usa('l3.frz', JB('#2f86ee'), 0, y + 0.42, -1.95, 0, 1, { tinta: 0.02, sombra: false }); usa('l3.frn', JB('#8a8a9a'), 0.52, y + 0.42, -1.95, 0, 0.9, { tinta: 0.02, sombra: false }); F().gota(0.52, y + 0.68, -1.7, 0.07, '#3aa648', 0.1); if (q > 3.0) usa('l3.tampa', TAMPA, 0, y + 1.0 - 0.02 * P(3, 3.2), -1.95, 0, 1, { tinta: 0.02, sombra: false }); } };
    filme9([
      { d: 1.4, fov: 46, som: 'p_tempo', de: k => acima([lerp(1.1, 0.7, k), y + 1.5, lerp(4.6, 3.7, k)], 0.3), para: () => [0, y + 1.35, -1.6], heroi: () => ({ humor: 'medo' }), pinta },
      { d: 1.8, fov: 30, som: 'agua', de: k => [0.1, y + 1.5, lerp(2.3, 1.9, k)], para: () => [0.05, y + 1.38, -1.8], faz: () => heroi9(-1.9, 2.3, 0.6, -1), pinta },
      { d: 1.4, fov: 26, som: 'encaixa', leg: f[0][1], q: f[0][0], de: () => [0.25, y + 1.2, 1.4], para: () => [0.24, y + 1.0, -1.9], pinta },
      { d: 1.2, fov: 44, som: 'sino', de: k => acima([-0.9, y + 1.2, lerp(4.4, 4.9, k)], 0.3), para: () => [-0.5, y + 1.05, 0.6], passa: k => heroi9(-0.5, lerp(1.2, 2.2, k), 0.1, 1), heroi: () => ({ humor: 'medo', anda: 0.4 }), pinta },
    ], fecha(fim));
  },
  /* 32A. Agarra a ponta do rio, e o espelho engole os dois */
  '32A'(f, fim) {
    limpo9(); const y = h9(0, -2), L = M.luis, rio = (q, t, fecho) => { const l = []; for (let j = 0; j < 16; j++) { const u = j / 15; l.push([lerp(0, 3.6, u) + Math.sin(u * 7 + t * 4) * 0.35 * u, y + 1.5 + Math.sin(u * 6 + t * 3) * 0.3 + u * 1.4, lerp(-2, 5.2, u)]); } fita(l.slice(0, Math.max(2, Math.round(16 * (1 - fecho)))), 0.42, '#2f9a44', '#b0f0a0'); return l; };
    const pinta = (g, t, dt, V) => { const q = q9(), fe = P(3.9, 4.9); espelho(0, y, -2, q > 4.9 ? '#1c1626' : '#2f9a44', q > 4.9 ? 0.92 : 0.35, q > 4.9 ? 0.3 : 1, '#3ade6a'); const l = rio(q, t, fe), i = Math.round(lerp(13, 2, P(2.2, 4.4))), p = l[i]; if (q < 4.7) { heroi9(p[0] - 0.25, p[2] + 0.35, -0.3, -1); L.alt = Math.max(0, p[1] - h9(p[0], p[2]) - 0.9) / U; azr(V, p[0] + 1.15, p[1] - 0.2 + Math.sin(t * 5) * 0.1, p[2] + 0.7, Math.PI + 0.35, 0.42); } else { L.alt = 0; heroi9(0, 9, 0, 1); } if (q > 4.5 && q < 5.4) gotas(0, y + 1.3, -1.7, 26, 2.2, t, '#8ff0a0', 1.3); if (q > 5) { const k = (q - 5) * 0.5; usa('l3.folha', m => m.esf(0, 0, 0, [0.16, 0.02, 0.09], '#3aa648'), 0.3 + Math.sin(t * 2.4) * 0.35, y + 2.3 - k * 1.9, -1.0, t, 1, { rz: Math.sin(t * 3) * 0.5, tinta: 0.01 }); } };
    filme9([
      { d: 1.3, fov: 54, som: 'p_vento', de: k => [lerp(-2.6, -2.0, k), y + 3.0, 6.4], para: () => [2.2, y + 2.1, 2.6], heroi: () => ({ ar: 1, vy: 1 }), pinta },
      { d: 2.0, fov: 44, som: 'asa', leg: f[0][1], q: f[0][0], ...TOCA('Hold on!'), de: () => { const p = [M.luis.x * U, 0, M.luis.y * U]; return [p[0] - 2.2, y + 3.0, p[2] + 2.9]; }, para: () => [M.luis.x * U, y + 2.3, M.luis.y * U], heroi: () => ({ ar: 1, vy: 1, aponta: 1, humor: 'feliz' }), pinta },
      { d: 1.7, fov: 60, som: 'rugeD', de: k => [lerp(2.2, 1.0, k), y + lerp(3.4, 2.4, k), lerp(6.6, 4.0, k)], para: () => [0, y + 1.5, -2], heroi: () => ({ ar: 1, vy: 2, humor: 'medo' }), pinta },
      { d: 1.5, fov: 40, som: 'p_agua', de: k => [0.4, y + 1.5, lerp(3.2, 3.6, k)], para: () => [0.1, y + 1.35, -2], pinta },
    ], fecha(() => { L.alt = 0; if (fim) fim(); }));
  },
  /* 32B. É a aldeia dele, ao contrário */
  '32B'(f, fim) {
    limpo9(); heroi9(0, 0.6, 0, 1); const y = h9(0, 0.6), nome = [...String(J.vila.nome || '???')].reverse().join('');
    const pinta = (g, t) => { const x = 1.5, z = -0.2, yy = h9(x, z); usa('l3.placa', m => m.cil(0, 0.5, 0, 0.06, 1.0, '#4a4480', { s: 6 }).cx(0, 1.15, 0, 1.3, 0.5, 0.1, ['#8d86c4', '#d9d2f0']), x, yy, z, -0.25, 1, { tinta: 0.025 }); cromo3('l3.nome' + nome, 130, 34, 17, () => escreve(nome, 0, 0, Math.min(26, 200 / nome.length), '#2a2450'), x - 0.03, yy + 1.15, z + 0.08, 0.36); for (let i = 0; i < 10; i++) { const k = (t * 0.22 + i * 0.1) % 1, a = i * 0.9 + 2.6; F().veu(Math.cos(a) * 6.4, 4.4 - k * 3.4, -3 + Math.sin(a) * 4.6, 0.3 + k * 0.5, '#d9d2f0', 0.4 * (1 - k), 0.4); } };
    filme9([
      { d: 1.8, fov: 62, som: 'p_tempo', de: k => [lerp(5, 2, k), lerp(2, 5, k), 7], para: k => [0, lerp(13, 9, k), -6], pinta },
      { d: 2.0, fov: 58, som: 'grande', de: k => [lerp(2, 0.6, k), lerp(8.5, 3.2, suave(k)), lerp(9, 6.4, k)], para: k => [0, lerp(3.5, 1.4, k), -3], heroi: () => ({ ajoelha: 1 }), pinta },
      { d: 1.0, fov: 46, de: () => [-0.9, y + 1.7, 4.3], para: () => [0.2, y + 1.3, -2], faz: () => heroi9(0, 0.6, 0.1, -1), heroi: () => ({ ajoelha: CENA.f < 0.5 ? 1 : 0, humor: 'medo' }), pinta },
      { d: 1.2, fov: 40, som: 'sino', leg: f[0][1], q: f[0][0], de: k => [0.9, y + 1.25, lerp(4.2, 3.9, k)], para: () => [0.75, y + 1.0, 0], faz: () => heroi9(0, 0.6, 0.35, 1), heroi: () => ({ humor: 'medo' }), pinta },
    ], fecha(fim));
  },
  /* 33A. A sombra levanta-se e vai-se embora, com um dragãozinho lá dentro */
  '33A'(f, fim) {
    limpo9(); heroi9(-0.4, 1.0, 1, 0.1); const y = h9(0, 1), S = {}, P1 = {}, P2 = {}, sx = () => { const q = q9(); return q < 1.2 ? 0.55 : q < 2.6 ? lerp(0.55, 1.5, P(1.2, 2.4)) : q < 4.6 ? lerp(1.5, 4.2, P(2.6, 4.6)) : 5.4; };
    const pinta = (g, t, dt, V) => { const q = q9(), x = sx(), z = 0.9, up = P(0.2, 1.1); if (q < 4.7) { ator(V, S, 'sombra9', { p: [x, h9(x, z), z], rumo: 1.55, anda: q > 1.2 ? 0.9 : 0, e: [1, Math.max(0.06, up), 1][1] < 1 ? Math.max(0.1, up) : 1, humor: 'calmo' }); if (q > 1.4) for (const s of [-1, 1]) { const pis = (t * 1.3) % 2 < 0.12 ? 0 : 1; brilho(x + 0.16 + s * 0.07, h9(x, z) + 0.78, z + 0.24, 0.14, '#ff8a1f', pis, 0.09 * pis + 0.01); } }
      /* as sombras passeiam as pessoas */ if (q > 1.2) [[P1, -2.2, -1.6, 'padeiro'], [P2, 1.0, -2.4, 'ferreira']].forEach(([o, x0, z0, quem], i) => { const k = x0 + (q - 1.2) * 0.45, o2 = o.s || (o.s = {}); ator(V, o2, 'sombra9', { p: [k + 0.9, h9(k, z0), z0], rumo: 1.57, anda: 0.6 }); ator(V, o, quem, { p: [k, h9(k, z0) + 0.35 + Math.sin(t * 2 + i) * 0.08, z0], rumo: 1.57, ar: 1, vy: 0, humor: 'calmo' }); fita([[k + 0.15, h9(k, z0) + 1.0, z0], [k + 0.75, h9(k, z0) + 0.7, z0]], 0.03, '#1c1428', '#3a2a5a'); });
      usa('l3.portaT', m => m.cx(0, 1.3, 0, 1.7, 2.6, 0.3, '#5a5494').cx(0, 0.95, 0.14, 1.0, 1.9, 0.12, '#1c1428'), 5.4, h9(5.4, 0.6), 0.5, -0.5, 1, { tinta: 0.035 }); };
    filme9([
      { d: 1.2, fov: 40, som: 'p_sopro', de: k => [0.3, y + lerp(0.55, 0.9, k), 4.0], para: k => [0.2, y + lerp(0.3, 0.8, k), 0.9], pinta },
      { d: 1.4, fov: 56, de: k => [lerp(-0.6, 0.4, k), y + 1.7, 6.0], para: () => [0.3, y + 0.9, -0.5], heroi: () => ({ humor: 'medo' }), pinta },
      { d: 2.0, fov: 52, som: 'passoE', leg: f[0][1], q: f[0][0], ...TOCA('Run!'), de: () => [sx() - 1.2, y + 1.1, 4.8], para: () => [sx() - 0.5, y + 0.8, 0.9], passa: () => heroi9(sx() - 1.15, 1.05, 1, 0), heroi: () => ({ anda: 1.3, aponta: 1, humor: 'medo' }), pinta },
      { d: 1.2, fov: 50, som: 'portaMa', de: k => [3.4, y + lerp(3.4, 3.9, k), 5.6], para: () => [3.9, y + 0.6, 0.9], faz: () => heroi9(3.7, 1.05, 1, 0), heroi: () => ({ humor: 'medo' }), pinta: (g, t, dt, V) => { pinta(g, t, dt, V); brilho(3.7, y + 0.2, 1.1, 1.5, '#ffffff', 0.35); } },
    ], fecha(fim));
  },
  /* 33B. Quem abre a porta é ele próprio */
  '33B'(f, fim) {
    limpo9(); heroi9(0, 0.8, 0, 1); const y = h9(0, 0.4), C = {}, G1 = {}, G2 = {};
    const pinta = (g, t, dt, V) => { const q = q9(), ab = P(1.7, 3.0); usa('l3.portaQ', m => m.cx(0, 1.5, -0.1, 3.4, 3.0, 0.3, ['#4a4480', '#6a629c']).cx(0, 1.02, 0.07, 1.14, 2.04, 0.1, '#ffe9a8', { luz: 0.9 }), 0, y, -0.55, 0, 1, { tinta: 0.035 }); usa('l3.folhaP', m => m.cx(0.53, 1.0, 0, 1.06, 2.0, 0.08, '#7a5238').esf(0.92, 1.0, 0.07, 0.06, '#ffc22e'), -0.53, y, -0.42, -ab * 1.7, 1, { tinta: 0.025 }); brilho(0, y + 1, -0.3, 1.6 * ab, '#ffe27a', 0.55 * ab); if (q > 2.3) ator(V, C, 'copia', { p: [0, y, -0.2], rumo: 0, humor: 'calmo', acena: q > 4 ? 0.5 : 0, aponta: q > 4 ? 1 : 0 }); if (q < 1.7) [[G1, -3.6], [G2, -4.6]].forEach(([o, x], i) => { const k = x + q * 0.6, z = 2.6 + i * 0.5; ator(V, o, 'guardaE', { p: [k, h9(k, z), z], rumo: 1.4, anda: 0.6, humor: 'raiva' }); brilho(k + 0.4, h9(k, z) + 1, z + 0.3, 1.1, '#ffc860', 0.7); }); };
    filme9([
      { d: 1.4, fov: 54, som: 'alerta', de: k => [lerp(1.2, 0.6, k), y + 1.1, 5.2], para: () => [-0.9, y + 1.0, 1], heroi: () => ({ humor: 'medo' }), pinta },
      { d: 1.2, fov: 28, som: 'chave', de: () => [1.3, y + 1.1, 2.6], para: () => [0.35, y + 1.0, -0.4], faz: () => heroi9(-1.3, 1.1, 0.8, -0.6), pinta },
      { d: 1.5, fov: 38, som: 'sino', de: () => [0, y + 1.35, 4.4], para: () => [0, y + 1.0, 0], faz: () => heroi9(0, 1.5, 0, -1), heroi: () => ({ humor: 'medo' }), pinta },
      { d: 1.3, fov: 34, de: k => [0.85, y + 1.25, lerp(3.1, 2.9, k)], para: () => [0.05, y + 1.02, 0], faz: () => heroi9(-1.0, 1.2, 0.8, -0.8), pinta },
    ], fecha(fim));
  },
  /* 34A. A Cópia, pela primeira vez, não obedece */
  '34A'(f, fim) {
    limpo9(); heroi9(-1.2, 0.5, 1, 0.1); const y = h9(0, 0), C = {}, G1 = {}, CH = m => m.cil(0, 0, 0, 0.3, 0.06, '#8a7fc0', { s: 12 }).cil(0, 0.14, 0, 0.18, 0.26, '#5a4f94', { s: 12 });
    const pinta = (g, t, dt, V) => { const q = q9(), n = q > 2.9, e = P(2.9, 3.5); ator(V, C, 'copia', { p: [0.1, y, 0], rumo: q < 2.2 ? 1.2 : q < 2.9 ? -1.2 : q < 4.3 ? 1.1 : 0.2, aponta: q > 0.4 && q < 2.9 ? 1 : 0, acena: 0, humor: q > 4.4 ? 'feliz' : 'calmo' }); ator(V, G1, 'guardaE', { p: [1.5 + e * 0.7, y, 0.1], rumo: -1.4, aponta: n ? 0 : 1, humor: n ? 'medo' : 'raiva' }); usa('l3.vass', VASS, lerp(0.85, 1.5, e), y + 0.35 + Math.sin(e * Math.PI) * 0.5, 0.35, 0.4, 1, { rz: 0.2 - e * 1.5, tinta: 0.02 }); if (n) { const k = (q - 2.9) * 2.2; FX.mantas.anel(FX.H, 0.1 / U, 0, 20 + k * 90, 12, { cor: '#e6f0ff', cor2: '#ffffff', op: lim(1.3 - k * 0.5, 0, 1) }); usa('l3.chap', CH, 2.2 + k * 0.3, y + 1.6 + Math.sin(Math.min(1, k * 0.5) * Math.PI) * 1.3, 0.1, t * 6, 1, { tinta: 0.02 }); } if (q > 4.4) for (const s of [-1, 1]) brilho(0.14 + s * 0.1, y + 1.08, 0.42, 0.13, '#ffe27a', P(4.4, 4.8)); };
    filme9([
      { d: 1.4, fov: 46, de: k => { const a = lerp(-0.4, 0.15, k); return [0.5 + Math.sin(a) * 4.9, y + 1.3, Math.cos(a) * 4.9]; }, para: () => [0.5, y + 0.95, 0], pinta },
      { d: 1.6, fov: 36, som: 'p_tempo', ...TOCA('Say no!'), de: () => [-0.5, y + 1.25, 3.7], para: () => [-0.5, y + 1.0, 0.2], heroi: () => ({ acena: 0.6, humor: 'calmo' }), pinta },
      { d: 1.5, fov: 54, som: 'evolui', leg: f[0][1], q: f[0][0], de: k => [0.5, y + lerp(1.0, 1.5, k), lerp(4.2, 5.6, k)], para: () => [0.7, y + 1.0, 0], faz: () => treme(6), heroi: () => ({ festa: 1, humor: 'feliz' }), pinta },
      { d: 1.5, fov: 30, som: 'tlim', leg: f[1][1], q: f[1][0], de: k => [0.3, y + 1.2, lerp(3.0, 2.8, k)], para: () => [0.1, y + 1.05, 0], faz: () => heroi9(-2, 0.5, 1, 0), pinta },
    ], fecha(fim));
  },
  /* 34B. As cores estão lá em cima */
  '34B'(f, fim) {
    limpo9(); const C = {}, tel = [0, 2.0, 1.2], L = M.luis, TELH = m => m.cx(0, -0.25, 0, 3.6, 0.5, 2.0, ['#5a5494', '#a79fd4']).cx(0, 0.02, 0, 3.8, 0.1, 2.2, '#e6e0f6'), TORT = m => { let p = [0, 0, 0]; for (let i = 1; i < 6; i++) { const q = [Math.sin(i * 1.1) * 0.5, i * 1.5, 0]; m.rolo(p, q, 1.0 - i * 0.07, ['#3a3466', '#6e66a8'], { s: 10 }); p = q; } m.cone(p[0], p[1] + 1.2, 0, 1.25, 2.4, '#8a4fd8', { s: 10 }).cx(p[0], p[1] - 0.4, 0.62, 0.9, 0.9, 0.2, '#ffe9a8', { luz: 0.9 }); };
    const pinta = (g, t, dt, V) => { usa('l3.telh', TELH, tel[0], tel[1], tel[2], 0, 1, { tinta: 0.03 }); heroi9(-0.5, 1.5, 0.05, CENA.k ? -1 : -1); L.alt = (tel[1] + 0.07 - h9(-0.5, 1.5)) / U; ator(V, C, 'copia', { p: [0.55, tel[1] + 0.07, 1.5], rumo: CENA.k > 1 ? -0.2 : Math.PI, ajoelha: 0, humor: 'calmo', aponta: CENA.k > 1 ? 1 : 0 }); if (CENA.k > 1) usa('l3.vass', VASS, 0.95, tel[1] + 0.5, 1.8, 0, 1, { rz: -1.2, tinta: 0.02 }); usa('l3.tort', TORT, 1.2, 0.3, -9.5, 0, 1, { tinta: 0.05 }); const wx = 1.2 + Math.sin(5.5) * 0.5; [['#2f86ee', -0.26], ['#3aa648', 0], ['#8a8a9a', 0.26]].forEach(([c, d], i) => { F().gota(wx + d, 7.4, -8.5, 0.11, c, 0.16); if (i < 2) brilho(wx + d, 7.4, -8.4, 0.6, c, 0.9); }); };
    filme9([
      { d: 1.2, fov: 52, de: k => [0.1, tel[1] + 1.3, lerp(5.6, 5.2, k)], para: () => [0.2, tel[1] + 1.1, -3], pinta },
      { d: 2.2, fov: k => lerp(40, 20, cl(k * 1.3)), som: 'sino', leg: f[0][1], q: f[0][0], de: () => [0.3, tel[1] + 1.6, 4.6], para: () => [1.0, 7.0, -9], pinta },
      { d: 1.6, fov: 34, de: k => [0.6, tel[1] + 0.9, lerp(4.8, 4.5, k)], para: () => [0.5, tel[1] + 0.95, 1.5], pinta },
    ], fecha(() => { L.alt = 0; if (fim) fim(); }));
  },
  /* 35A. Os amigos caem de uma poça, uns em cima dos outros */
  '35A'(f, fim) {
    limpo9(); heroi9(-3.2, 2.0, 1, -0.3); const y = h9(0.4, 0.4), A = [{}, {}, {}], C = {}, arco = (q, t0, x, h) => { const k = P(t0, t0 + 0.55); return [0.4 + x * k, y + Math.sin(k * Math.PI) * h + (k <= 0 ? -3 : 0), 0.4]; };
    const pinta = (g, t, dt, V) => { const q = q9(); poca(0.4, 0.4, 0.95, '#a8e6f5'); if (q < 1.1 || q < 2.6) gotas(0.4, y + 0.1, 0.4, 14, 0.9, t, '#a8e6f5', q > 1 ? 1.6 : 0.8); const a = arco(q, 1.0, -0.75, 1.6), b = arco(q, 1.5, 0.95, 1.3), c = arco(q, 2.0, 1.0, 1.9); ator(V, A[0], 'princesa', { p: a, rumo: 0, ar: q < 1.55 ? 1 : 0, acena: q > 1.6 && q < 2.8 ? 1 : 0, aponta: q > 4.8 ? 1 : 0, humor: 'feliz' }); ator(V, A[1], 'baraoB', { p: b, rumo: -0.3, ajoelha: q > 2.05 && q < 3.3 ? 1 : 0, humor: q < 3.3 ? 'medo' : 'feliz', festa: q > 3.4 ? 1 : 0 }); ator(V, A[2], 'conde', { p: q > 3.3 ? [1.9, y, 0.2] : [c[0], c[1] + (q > 2.5 ? 0.55 : 0), 0.35], rumo: -0.2, ajoelha: q > 2.5 && q < 3.3 ? 1 : 0, humor: 'calmo' }); ator(V, C, 'copia', { p: [-2.1, y, -1.2], rumo: 0.9, humor: 'calmo' }); };
    filme9([
      { d: 1.0, fov: 50, som: 'bolha', de: k => [0.2, y + 1.6, lerp(5.6, 5.2, k)], para: () => [0.3, y + 0.4, 0.4], pinta },
      { d: 2.0, fov: 50, som: 'portaBoa', leg: f[0][1], q: f[0][0], de: () => [0.1, y + 0.8, 5.2], para: () => [0.4, y + 1.0, 0.4], pinta },
      { d: 1.9, fov: 48, som: 'festa', de: k => { const a = lerp(-0.3, 0.35, suave(k)); return [0.2 + Math.sin(a) * 5.0, y + 1.3, 0.4 + Math.cos(a) * 5.0]; }, para: () => [0.2, y + 0.9, 0.3], passa: k => heroi9(lerp(-3.0, -1.0, cl(k * 2.2)), lerp(1.8, 0.9, cl(k * 2.2)), 1, -0.3), heroi: () => (CENA.f < 0.45 ? { anda: 1.2, humor: 'feliz' } : { festa: 1, humor: 'feliz' }), pinta },
      { d: 1.0, fov: 34, de: () => [-1.1, y + 1.2, 4.0], para: () => [-1.1, y + 1.0, 0], faz: () => heroi9(-1.5, 0.7, 0.6, 0.6), heroi: () => ({ humor: 'feliz' }), pinta },
    ], fecha(fim));
  },
  /* 35B. Há uma festa no castelo, e é por aí que se entra */
  '35B'(f, fim) {
    limpo9(); heroi9(-0.9, 1.2, 0.6, -0.6); const y = h9(0, -2), R = {}, A = [{}, {}, {}, {}];
    const pinta = (g, t, dt, V) => { const q = q9(), sala = q < 3.1; if (sala) { usa('l3.parede', m => m.cx(0, 2.6, 0, 9, 5.2, 0.3, ['#4a2a52', '#7a4a80']), 0, y, -3.6, 0, 1, { tinta: 0.04 }); for (let i = 0; i < 24; i++) usa('l3.masc' + i % 6, MASC(CM[i % 6], i), -3.2 + (i % 8) * 0.92, y + 1.1 + (i / 8 | 0) * 1.15, -3.3, 0, 1, { tinta: 0.02, sombra: false }); ator(V, R, 'rainha9', { p: [0, y, -2.3], rumo: q < 1.6 ? Math.PI : 0.2, palmas: q > 1.7 && q < 2.2 ? 1 : 0, aponta: q < 1.3 ? 1 : 0, humor: 'triste' }); const on = P(1.9, 2.5); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.8 + (i % 6) * 0.55, x = Math.cos(a) * r, z = -1.6 + Math.sin(a) * r * 0.7; usa('l3.velaT', m => m.cil(0, 0.16, 0, 0.06, 0.34, '#fff3d6', { s: 7 }), x, y + 4.3, z, 0, 1, { tinta: 0.015, sombra: false }); if (on > i / 24) { F().gota(x, y + 4.22, z, 0.07, '#ffb52e', 0.13); brilho(x, y + 4.2, z, 0.6, '#ffc860', 0.8); } } }
      else { usa('l3.mesa', MESA, 0, y, 0.4, 0, 1, { tinta: 0.03 }); ['princesa', 'conde', 'copia', 'baraoB'].forEach((k, i) => { const a = -0.5 + i * 1.15, x = Math.sin(a) * 1.45 + 0.1, z = 0.2 - Math.cos(a) * 1.05; ator(V, A[i], k, { p: [x, h9(x, z), z], rumo: Math.atan2(-x, 0.4 - z), humor: 'feliz' }); }); const c = P(3.2, 3.9); usa('l3.carta', m => m.cx(0, 0, 0, 0.62, 0.02, 0.42, '#fff6dc').esf(-0.12, 0.02, 0, [0.12, 0.02, 0.08], '#8a4fd8', { fino: 1 }).esf(0.14, 0.02, 0.02, [0.06, 0.02, 0.1], '#e8323f', { fino: 1 }), lerp(-2.6, -0.2, c), y + 0.72 + Math.sin(c * Math.PI) * 0.2, lerp(2.4, 0.5, c), c * 5, 1, { tinta: 0.02 }); brilho(0, y + 1.6, 0.4, 2.0, '#ffc860', 0.4); } };
    filme9([
      { d: 1.6, fov: 50, som: 'p_tempo', de: k => [lerp(1.4, 0.7, k), y + 1.7, lerp(4.0, 2.9, k)], para: () => [0, y + 1.7, -2.8], faz: () => heroi9(0, 9, 0, 1), pinta },
      { d: 1.4, fov: 58, som: 'labareda', de: k => [-1.6, y + 1.2, lerp(3.9, 4.5, k)], para: k => [0, y + lerp(1.8, 2.9, k), -2], pinta },
      { d: 1.7, fov: 46, som: 'carta', leg: f[0][1], q: f[0][0], de: k => [lerp(0.5, -0.3, k), y + 1.9, 5.0], para: () => [-0.1, y + 0.85, 0.2], faz: () => heroi9(-1.35, 0.9, 1, -0.4), heroi: () => ({ humor: 'feliz' }), pinta },
      { d: 1.1, fov: 30, de: () => [1.5, y + 0.9, 3.9], para: () => [1.45, y + 0.5, 0.2], pinta },
    ], fecha(fim));
  },
  /* 36A. Ninguém tem cara, e toda a gente adora a música horrível */
  '36A'(f, fim) {
    limpo9(); heroi9(-0.2, 3.0, 0.1, -1); const y = h9(0, -0.5), D = Array.from({ length: 10 }, () => ({})), B = {}, VIOL = m => m.esf(0, 0, 0, [0.16, 0.07, 0.22], '#a4562a').esf(0, 0, 0.24, [0.11, 0.06, 0.13], '#a4562a').cx(0, 0.02, 0.5, 0.04, 0.03, 0.4, '#3a2018');
    const pinta = (g, t, dt, V) => { const q = q9(), para9 = q > 3.8; D.forEach((o, i) => { const a = i / 10 * TAU + (para9 ? 3.8 : Math.min(q, 3.8)) * 0.45, r = 2.7 + (i % 2) * 0.9, x = Math.cos(a) * r, z = -1.2 + Math.sin(a) * r * 0.75; if (z > 1.6) return; ator(V, o, 'convidado', { p: [x, h9(x, z), z], rumo: para9 ? Math.atan2(1.9 - x, 0.2 - z) : a + Math.PI / 2, anda: para9 ? 0 : 0.5, palmas: para9 ? 1 : 0, humor: 'calmo' }); }); ator(V, B, 'baraoB', { p: [1.7, y, 0.9], rumo: -0.25, humor: 'feliz', aponta: 1, acena: q > 2 && q < 3.8 ? 0.7 : 0 }); usa('l3.viol', VIOL, 1.5, y + 1.12, 1.28, -0.5, 1, { tinta: 0.02 }); const ar = Math.sin(t * 9) * (CENA.k === 1 ? 0.28 : 0.05); fita([[1.1 + ar, y + 1.34, 1.36], [1.95 + ar, y + 1.1, 1.36]], 0.03, '#5a3426', '#ffffff'); if (CENA.k === 1) for (let i = 0; i < 6; i++) { const k = (t * 0.8 + i / 6) % 1, a = -0.9 + i * 0.36; fita([[1.5 + Math.sin(a) * (0.5 + k), y + 1.3 + Math.cos(a) * (0.5 + k), 1.2], [1.5 + Math.sin(a) * (0.75 + k), y + 1.36 + Math.cos(a) * (0.75 + k), 1.2]], 0.05 * (1 - k), '#ff5a8f', '#ffffff'); } if (para9) for (let i = 0; i < 8; i++) { const k = (q - 3.8) * 0.8, a = i * 0.8; F().gota(Math.cos(a) * (1 + k) * 1.6, y + 1.3 + k * 2.6 - k * k * 2, -0.6 + Math.sin(a), 0.1, '#ffffff'); } };
    filme9([
      { d: 2.0, fov: 56, som: 'grande', de: k => { const a = lerp(-0.5, 0.3, k); return [Math.sin(a) * 7, y + 3.4, -0.5 + Math.cos(a) * 7]; }, para: () => [0, y + 0.9, -1], heroi: () => ({ humor: 'medo' }), pinta },
      { d: 1.8, fov: 36, som: 'parte', ...TOCA('Play the violin!'), de: k => [lerp(0.9, 1.1, k), y + 1.4, 4.1], para: () => [1.6, y + 1.1, 0.9], pinta },
      { d: 1.4, fov: 52, som: 'festa', leg: f[0][1], q: f[0][0], de: k => [0.4, y + 1.4, lerp(4.4, 4.9, k)], para: () => [0, y + 1.1, -1.4], faz: () => heroi9(-3, 2.4, 1, -1), pinta },
      { d: 0.9, fov: 50, de: () => [-0.9, y + 0.9, 5.2], para: () => [0.1, y + 1.3, -1], faz: () => heroi9(-0.4, 2.3, 0.1, -1), heroi: () => ({ humor: 'medo' }), pinta },
    ], fecha(fim));
  },
  /* 36B. No meio das cores, alguém pequenino dorme bem */
  '36B'(f, fim) {
    limpo9(); heroi9(-1.4, 1.8, 0.7, -0.8); const y = h9(0, -1), C = {}, PR = m => { m.cx(0, 1.0, 0, 5.2, 0.12, 0.7, '#6a4632').cx(0, 2.1, 0, 5.2, 0.12, 0.7, '#6a4632').cx(0, 3.2, 0, 5.2, 0.12, 0.7, '#6a4632'); for (const x of [-2.6, 2.6]) m.cx(x, 1.7, 0, 0.16, 3.4, 0.74, '#4e3224'); }, CC = ['#2f86ee', '#3aa648', '#ffc81e', '#ff8a1f', '#8a4fd8', '#ff9ad0', '#5fd0ff'];
    const pinta = (g, t, dt, V) => { const q = q9(), c = P(1.0, 1.9); usa('l3.est', PR, 0, y, -2.4, 0, 1, { tinta: 0.035 }); for (let i = 0; i < 21; i++) { if (i === 10) continue; const x = -2.2 + (i % 7) * 0.73, h = y + 1.06 + (i / 7 | 0) * 1.1, k = CC[(i * 3) % 7]; usa('l3.fc' + k, FR(k), x, h, -2.4, t * 0.4 + i, 1, { tinta: 0.02, sombra: false }); if (c > 0.3) brilho(x, h + 0.28, -2.2, 0.5, k, 0.45 * c); } const jx = 0, jy = y + 2.16, re = Math.sin(t * 2.2); usa('l3.jam', m => m.cil(0, 0.3, 0, 0.3, 0.56, '#ffd9a0', { s: 14 }).cil(0, 0.64, 0, 0.27, 0.12, '#e8323f', { s: 14 }), jx, jy, -2.35, 0, 1, { mat: vidro('#ffe0b0', 0.35), tinta: 0.0, ordem: 4 }); azr(V, jx, jy + 0.14 + re * 0.012, -2.32, 0.5, 0.11, { voa: 0 }); brilho(jx, jy + 0.3, -2.1, 0.55 + re * 0.06, '#ff9a3c', 0.6); if (CENA.k === 3) { const k = (t * 0.5) % 1; F().veu(jx + 0.1, jy + 0.42, -2.0, 0.14 * (1 - k) + 0.05, '#ffffff', 0.5 * (1 - k), 0.14); for (let i = 0; i < 3; i++) { const z = (t * 0.35 + i / 3) % 1; rotulo('z', (jx + 0.25 + z * 0.3) / U, -2.3 / U, jy - h9(jx, -2.3) + 0.6 + z * 0.5, 16 + i * 2, '#ffffff'); } }
      if (c < 1) usa('l3.pano', m => m.cx(0, 1.8, 0, 5.8, 3.7, 0.16, ['#6a6480', '#9a94ac']), 0, y - c * c * 3.4, -1.9 + c * 0.5, 0, [1, Math.max(0.1, 1 - c), 1], { tinta: 0.03 }); ator(V, C, 'copia', { p: [2.7, y, -1.3], rumo: q < 1 ? -2.6 : -2.2, aponta: q < 1.9 ? 1 : 0, humor: 'calmo' }); };
    filme9([
      { d: 1.0, fov: 54, de: () => [0.6, y + 1.7, 5.0], para: () => [0.3, y + 1.5, -1.8], pinta },
      { d: 1.8, fov: 54, som: 'p_sopro', de: k => [0.6, y + 1.7, lerp(5.0, 4.5, k)], para: () => [0.1, y + 1.7, -2.2], heroi: () => ({ humor: 'feliz' }), pinta },
      { d: 1.6, fov: 34, som: 'tlim', de: k => [lerp(-1.8, 0, k), y + 2.5, 1.2], para: k => [lerp(-1.8, 0, k), y + 2.4, -2.4], faz: () => heroi9(-3.4, 2.6, 1, -1), pinta },
      { d: 1.8, fov: 20, de: k => [0.1, y + 2.55, lerp(0.9, 0.6, k)], para: () => [0.05, y + 2.45, -2.35], pinta },
    ], fecha(fim));
  },
  /* 37A. O Azrakh cresce, cresce, e o frasco é pequeno de mais */
  '37A'(f, fim) {
    limpo9(); heroi9(0, 1.2, 0, 1); const y = h9(0, 1.2);
    const pinta = (g, t, dt, V) => { const q = q9(), par = q > 3.4, jy = y + lerp(1.0, 1.62, P(1.4, 2.4)), tr = q > 1.6 && !par ? Math.sin(t * 50) * 0.02 : 0; if (!par) { usa('l3.jam', m => m.cil(0, 0.3, 0, 0.3, 0.56, '#ffd9a0', { s: 14 }).cil(0, 0.64, 0, 0.27, 0.12, '#e8323f', { s: 14 }), tr, jy, 1.62, 0, 1, { mat: vidro('#ffe0b0', 0.35), tinta: 0, ordem: 4 }); azr(V, tr, jy + 0.13, 1.62, 0.2, lerp(0.11, 0.15, P(1.4, 3.3))); brilho(0, jy + 0.3, 1.7, lerp(0.7, 2.4, P(1.4, 3.4)), '#ffb04a', 0.7); if (q > 2.4) for (let i = 0; i < 5; i++) { const a = i * 1.3; fita([[Math.cos(a) * 0.1, jy + 0.3, 1.94], [Math.cos(a) * 0.28, jy + 0.3 + Math.sin(a) * 0.24, 1.92]], 0.02, '#ffffff', '#ffe27a'); } }
      else { const k = cl((q - 3.4) / 1.1); azr(V, 0, y + lerp(1.7, 2.6, k) + Math.sin(t * 3) * 0.08, lerp(1.4, -1.6, k), 0, lerp(0.15, 1.25, k), { sopra: 0 }); const e = (q - 3.4) * 1.2; for (let i = 0; i < 24; i++) { const a = i * 2.4; F().gota(Math.cos(a) * e * 2.2, y + 1.7 + e * 2 - e * e * 1.4 + (i % 4) * 0.2, 1.2 + Math.sin(a) * e * 1.6, 0.12, i % 3 ? '#e8323f' : '#ffd9a0'); } brilho(0, y + 2.2, -1, 3.6 * (1 - k * 0.5), '#ffc860', 0.5); if (k > 0.6) FX.mantas.anel(FX.H, 0, 1.2 / U, 20, 6, { cor: '#1c1428', cor2: '#3a2a5a', op: 0.7 }); } };
    filme9([
      { d: 1.4, fov: 40, de: k => { const a = lerp(-0.5, 0, k); return [Math.sin(a) * 3.4, y + 1.35, 1.4 + Math.cos(a) * 3.4]; }, para: () => [0, y + 1.1, 1.4], heroi: () => ({ aponta: 1, humor: 'calmo' }), pinta },
      { d: 2.0, fov: 28, som: 'parte', ...TOCA('Lift the jar!'), de: () => [0.1, y + 1.75, 4.2], para: () => [0, y + 1.7, 1.5], heroi: () => ({ levanta: 1, humor: 'feliz' }), pinta },
      { d: 2.1, fov: 64, som: 'evolui', leg: f[0][1], q: f[0][0], de: k => [lerp(0.4, 1.0, k), y + 0.9, lerp(4.4, 6.6, k)], para: k => [0, y + lerp(1.8, 2.7, k), -0.8], faz: () => { treme(12); clareia(0.9, '#ffe27a'); }, heroi: () => ({ festa: 1, humor: 'feliz' }), pinta },
      { d: 1.4, fov: 58, som: 'grande', de: () => [-1.4, y + 1.3, 6.9], para: () => [0, y + 2.0, -0.6], heroi: () => ({ humor: 'feliz' }), pinta },
    ], fecha(fim));
  },
  /* 37B. Um reflexo que não é o dele: até amanhã! */
  '37B'(f, fim) {
    const wx = 0, wz = -10 * U, y = h9(0, -0.2), C = {}, R = [{}, {}, {}]; heroi9(wx + 0.1, wz + 1.9, 0, -1); cores([1, 1, 1, 0, 1, 1]);
    const pinta = (g, t, dt, V) => { const q = q9(); if (q < 1.9) for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1, k = (q * 0.6 + (i % 20) / 20) % 1, a = s * (0.5 + (i % 5) * 0.28); F().gota(wx + Math.sin(a) * k * 7, h9(wx + Math.sin(a) * k * 7, wz + Math.cos(a) * k * 6) + 0.16 + Math.sin(k * Math.PI) * 0.3, wz + Math.cos(a) * k * 6, 0.22 * (1.1 - k), s > 0 ? '#ffc81e' : '#2f86ee'); }
      if (CENA.k === 1 || CENA.k === 2) { /* a água do poço, vista de cima */ usa('l3.agua', m => m.cil(0, 0, 0, 1.5, 0.05, '#2f6ab0', { s: 30, luz: 0.5 }), 60, 0, 60, 0, 1, { tinta: 0, sombra: false }); usa('l3.boca', m => m.junta(FORMAS.toro(0.24, 8, 30), [0, 0, 0], 1.62, ['#8d8799', '#c3bdcc'], { r: [Math.PI / 2, 0, 0] }), 60, 0.1, 60, 0, 1, { tinta: 0.04 }); const ri = CENA.k === 2 ? 1 : P(2.6, 3.0); ator(V, C, 'copia', { p: [60, 0.06, 60.55], rumo: 0, acena: CENA.k === 2 ? 1 : 0, humor: CENA.k === 2 ? 'feliz' : 'calmo' }); F().veu(60, 0.9, 61.2, 1.5, '#5fb0ff', 0.3 * (1 - ri) + 0.12, 1.2); for (let i = 0; i < 2; i++) FX.F.sopa.arco(60, 0.1, 60, 0.6 + ((t * 0.5 + i / 2) % 1) * 0.8, 0.64 + ((t * 0.5 + i / 2) % 1) * 0.8, 0, 0, TAU, 0, '#ffffff', 0.5, 0.2, 30); } if (CENA.k === 3) azr(V, wx - 1.2, h9(-1.2, 1) + 1.2 + Math.sin(t * 3) * 0.08, wz + 1.5, 0.5, 0.42); void R; };
    filme9([
      { d: 1.9, fov: 58, som: 'obra', longe: 70, de: k => [lerp(5, 3, k), lerp(7.5, 9, k), lerp(10, 9, k)], para: () => [0, 0, 0.6], passa: k => { const v = 1 - cl(k * 1.2); cores([v, v, v, 0, 1, 1]); }, heroi: () => ({ festa: 1, humor: 'feliz' }), pinta },
      { d: 1.5, fov: 40, som: 'bolha', de: () => [60, 1.7, 64.0], para: () => [60, 0.7, 60.4], faz: () => cores([0, 0, 0, 0, 1, 1]), pinta },
      { d: 1.8, fov: 32, som: 'tlim', leg: f[0][1], q: f[0][0], ...TOCA('Wave!'), de: k => [60, 1.5, lerp(63.5, 63.2, k)], para: () => [60, 0.85, 60.5], pinta },
      { d: 1.4, fov: 42, de: k => [wx + 0.9, y + 1.4, wz + lerp(5.4, 5.1, k)], para: () => [wx - 0.3, y + 1.1, wz + 1.9], faz: () => heroi9(wx + 0.1, wz + 1.9, 0.1, 1), heroi: () => ({ acena: 1, humor: 'feliz' }), pinta },
    ], fecha(fim));
  },
  /* 38A. As mesmas pessoas saem da água, ao contrário */
  '38A'(f, fim) {
    const [X, , Z] = aldeia(), z = Z + 2.3, Q = ['guarda', 'menina', 'avo'], A = Q.map(() => ({})), B = Q.map(() => ({})), xs = [-1.8, 0, 1.8].map(v => v + X); heroi9(X + 4.5, Z + 4.5, -1, -0.4);
    const pinta = (g, t, dt, V) => { const q = q9(); Q.forEach((k, i) => { const x = xs[i], y = h9(x, z), s = P(1.5 + i * 0.25, 2.5 + i * 0.25), y2 = h9(x, z + 0.9); poca(x, z + 0.9, 0.62, '#8fd0ff'); if (q > 1.4 && q < 3.4) gotas(x, y2, z + 0.9, 9, 0.8, t + i, '#bfe2ff', 1.4); ator(V, A[i], k, { p: [x - (q > 3.4 ? 0.35 : 0), y, z - 0.35], rumo: q > 3.4 ? 1.1 : 0, humor: q < 3.4 ? 'medo' : i > 1 ? 'raiva' : 'calmo', acena: q > 3.4 && q < 4.6 ? 0.5 : 0, levanta: q > 4.6 && i > 1 ? 1 : 0 }); if (s > 0) { const o = ator(V, B[i], k, { p: [x + (q > 3.4 ? 0.45 : 0), y2 - 1.2 * (1 - s) + (i === 0 && q > 1.5 ? 1.15 * s : 0), z + (q > 3.4 ? 0.1 : 0.9)], rumo: q > 3.4 ? -1.1 : Math.PI, humor: 'feliz', acena: q > 3.4 && q < 4.6 ? 0.5 : 0 }); if (o && i === 0) o.b.rotation.x = Math.PI; else if (o) o.b.rotation.x = 0; F().veu(x + (q > 3.4 ? 0.45 : 0), y2 + 0.7, z + 1.1, 0.75, '#8fd0ff', 0.16, 0.9); } else if (q < 1.5) brilho(x, y2 + 0.05, z + 0.9, 0.35, i === 1 && q > 0.9 ? '#ffffff' : '#5fb0ff', 0.6, 0.2); }); };
    filme9([
      { d: 1.4, fov: 46, som: 'bolha', de: k => [lerp(xs[0] - 0.4, xs[2] - 0.6, k), h9(X, z) + 0.75, z + 4.2], para: k => [lerp(xs[0], xs[2], k), h9(X, z) + 0.4, z + 0.5], pinta },
      { d: 2.1, fov: 52, som: 'p_agua', leg: f[0][1], q: f[0][0], de: () => [X + 0.3, h9(X, z) + 1.3, z + 5.6], para: () => [X, h9(X, z) + 0.95, z + 0.2], pinta },
      { d: 1.2, fov: 44, de: k => [lerp(X - 1.0, X + 0.4, k), h9(X, z) + 1.2, z + 4.6], para: k => [lerp(X - 1.0, X + 0.4, k), h9(X, z) + 0.9, z], pinta },
      { d: 1.0, fov: 34, som: 'tlim', de: () => [xs[2] + 0.1, h9(X, z) + 1.15, z + 3.6], para: () => [xs[2], h9(X, z) + 0.95, z], pinta },
    ], fecha(fim));
  },
  /* 38B. Alguém, lá em cima, segura a outra ponta */
  '38B'(f, fim) {
    const wz = -10 * U, y = h9(0, 0.6), B = {}, R = {}; heroi9(-1.3, wz + 1.8, 0.7, -0.6); const top = k => [0.35 + Math.sin(CENA.tt * 1.6) * 0.04, y + 1.0 + k * 1.1, wz + 0.5];
    const pinta = (g, t, dt, V) => { const q = q9(), k = P(0.2, 1.2), pu = q > 3.6 && (q * 2.2) % 1 < 0.35 ? 0.1 : 0; if (CENA.k !== 1) { const p = top(k), l = []; for (let i = 0; i < 9; i++) { const u = i / 8; l.push([lerp(0.15, p[0], u) + Math.sin(u * 6 + t * 2) * 0.03, lerp(y + 0.55, p[1] - pu, u), lerp(wz + 0.25, p[2], u)]); } fita(l, 0.035, '#ffc81e', '#fff6c0'); brilho(p[0], p[1] - pu, p[2] + 0.04, 0.35, '#ffe27a', 0.9); ator(V, B, 'menina', { p: [0.95, h9(0.95, wz + 1.1), wz + 1.1], rumo: -0.9, aponta: q > 3.0 ? 1 : 0, humor: 'feliz' }); }
      else { /* do outro lado da água */ for (let i = 0; i < 5; i++) usa('l3.casV', m => m.cx(0, 0.8, 0, 2, 1.6, 1.8, ['#5a5494', '#a79fd4']).cone(0, 2.2, 0, 1.7, 1.4, '#e6e0f6', { s: 4, r: [0, Math.PI / 4, 0] }), 56 + i * 2.5, 6.6, 54 - (i % 2) * 2, i, 1, { rx: Math.PI, tinta: 0.04, sombra: false }); usa('l3.tor2', m => { m.cil(0, 2.5, 0, 1.0, 5, ['#3a3466', '#6e66a8'], { s: 10 }).cone(0, 6, 0, 1.3, 2.2, '#8a4fd8', { s: 10 }).cx(0, 3.9, 0.9, 0.9, 1.0, 0.3, '#ffe9a8', { luz: 0.9 }); }, 63, -1.5, 55, 0, 1, { tinta: 0.045 }); const l = []; for (let i = 0; i < 14; i++) { const u = i / 13; if (u > P(1.3, 2.6) + 0.1) break; l.push([lerp(57, 63, u), lerp(6.5, 2.5, u) + Math.sin(u * 5 + t * 2) * 0.25, lerp(58, 56.3, u)]); } if (l.length > 1) fita(l, 0.06, '#ffc81e', '#fff6c0'); } void R; };
    filme9([
      { d: 1.3, fov: 40, som: 'tlim', de: k => [-0.3, y + 1.6, wz + lerp(4.8, 4.0, k)], para: () => [0.3, y + 1.0, wz + 0.4], heroi: () => ({ humor: 'calmo' }), pinta },
      { d: 2.0, fov: 54, som: 'p_tempo', de: k => [lerp(57.5, 61, k), lerp(5.4, 3.4, k), 64], para: k => [lerp(57.5, 62.8, k), lerp(5.6, 2.6, k), 55.5], pinta },
      { d: 1.7, fov: 32, som: 'sino', leg: f[0][1], q: f[0][0], de: () => [0.2, y + 1.5, wz + 4.0], para: () => [0.6, y + 1.05, wz + 0.9], heroi: () => ({ humor: 'medo' }), pinta },
    ], fecha(fim));
  },
  /* 39A. Podia bater, e pousa a espada no chão */
  '39A'(f, fim) {
    limpo9(); heroi9(-1.3, 0.4, 1, 0); const y = h9(0, 0), R = {}, CAR = ['heroi', 'guarda', 'menina', 'pai', 'heroi'];
    const pinta = (g, t, dt, V) => { const q = q9(), b = P(1.7, 3.7), m = CENA.k < 3 ? 0 : Math.min(4, Math.floor((q - 5.5) * 3.4)); ator(V, R, 'rainha9', { p: [1.35, y, 0.1], rumo: -1.25, humor: 'calmo', prepara: q < 1.5 ? 0.5 : 0 }); const c = ['#c98a5e', '#e0a67c', '#c98a5e', '#a8683f', '#c98a5e'][m]; usa('l3.cara' + c, MASC(c, m), 1.35 - Math.sin(1.25) * 0.36, y + 1.45, 0.1 + Math.cos(1.25) * 0.36, -1.25, 1.05, { tinta: 0.02, sombra: false }); brilho(0.05, y + 1.0, 0, 1.7 * (1 - b * 0.8), '#ff3a4a', 0.5 * (1 - b * 0.75)); if (b > 0.25) { usa('l3.esp9', k => k.cx(0, 0, -0.35, 0.1, 0.03, 0.8, ['#dfe8f5', '#ffffff'], { luz: 0.3 }).cx(0, 0, 0.08, 0.34, 0.05, 0.07, '#ffc22e').cil(0, 0, 0.2, 0.03, 0.2, '#5a3426', { r: [Math.PI / 2, 0, 0], s: 6 }), -0.72, y + lerp(0.6, 0.05, b), 0.55, 1.1, 1, { tinta: 0.02 }); } };
    filme9([
      { d: 1.6, fov: 50, som: 'prepara', de: k => [lerp(-0.3, 0.1, k), y + 1.3, 5.6], para: () => [0, y + 0.95, 0], heroi: () => ({ prepara: 0.7, humor: 'raiva' }), pinta },
      { d: 2.4, fov: 32, som: 'perde', ...TOCA('Put down the sword'), de: () => [-0.3, y + 1.0, 3.6], para: k => [-0.9, y + lerp(0.9, 0.5, k), 0.4], heroi: () => ({ ajoelha: CENA.f > 0.35 ? 1 : 0, humor: 'calmo' }), pinta },
      { d: 1.6, fov: 34, leg: f[0][1], q: f[0][0], de: () => [1.9, y + 1.75, -2.4], para: () => [-1.2, y + 0.95, 0.4], heroi: () => ({ humor: 'calmo' }), pinta },
      { d: 1.7, fov: 32, som: 'p_tempo', de: k => [-0.3, y + 1.35, lerp(3.3, 3.0, k)], para: () => [1.2, y + 1.25, 0.1], pinta },
    ], fecha(fim));
  },
  /* 39B. Debaixo da coroa está uma menina */
  '39B'(f, fim) {
    limpo9(); heroi9(-1.3, 0.5, 1, -0.1); const y = h9(0.8, 0), R = {}, N = {}, MS = Array.from({ length: 18 }, (_, i) => [i * 2.4, 0.6 + (i % 5) * 0.35, 1 + (i % 4) * 0.5]);
    const pinta = (g, t, dt, V) => { const q = q9(), ab = P(0.8, 2.4); if (q < 1.3) ator(V, R, 'rainha9', { p: [0.9, y, 0], rumo: -0.6, e: Math.max(0.1, 1 - P(0.8, 1.3) * 0.9), humor: 'calmo' }); if (q > 0.3) MS.forEach(([a, h, v], i) => { if (i && q < 0.8) return; const k = i ? ab : P(0.2, 0.8), x = 0.9 + Math.cos(a) * k * v * 2.2, yy = i ? y + h + 0.5 + k * (1.6 + v) : y + 1.5 - k * 1.4; if (k >= 1 && i) return; usa('l3.mv' + i % 6, MASC(CM[i % 6], i), x, yy, Math.sin(a) * k * v, t * 3 + i, 0.9, { rz: Math.sin(t * 6 + i) * 0.5, tinta: 0.02, sombra: false }); });
      if (q > 1.1) { usa('l3.saia', m => { m.cil(0, 0.08, 0, 1.15, 0.16, ['#3a1f5c', '#5a3a86'], { s: 16, k: 0.8 }); for (let i = 0; i < 7; i++) { const a = i * 0.9; m.esf(Math.cos(a) * 0.75, 0.16, Math.sin(a) * 0.75, [0.34, 0.14, 0.28], ['#3a1f5c', '#6a489c']); } }, 0.9, y, -0.05, 0, 1, { tinta: 0.03 }); ator(V, N, 'semNome', { p: [0.9, y + 0.05, -0.05], rumo: q < 4.6 ? -0.15 : -0.5, ajoelha: 1, humor: 'triste' }); const ca = [0.9 + (q < 4.6 ? 0.0 : -0.1), y + 0.72, 0.24]; for (let i = 0; i < 5; i++) F().veu(ca[0] + Math.cos(t + i * 1.3) * 0.05, ca[1] + Math.sin(t * 1.2 + i) * 0.04, ca[2], 0.17, '#fff8f0', 0.35, 0.17); brilho(ca[0], ca[1], ca[2] + 0.05, 0.6, '#fff0d8', 0.45); const s = P(5.4, 6.3); if (s > 0) FX.F.sopa.arco(ca[0], ca[1] + 0.02, ca[2] + 0.14, 0.075, 0.1, 0, Math.PI * 1.5 - 1.1 * s, Math.PI * 1.5 + 1.1 * s, Math.PI / 2, '#c05a9a', 1, 1, 12); } };
    filme9([
      { d: 0.8, fov: 42, de: () => [0.2, y + 1.4, 4.6], para: () => [0.6, y + 1.1, 0], heroi: () => ({ humor: 'calmo' }), pinta },
      { d: 1.8, fov: 54, som: 'p_sopro', de: k => [0.1, y + 1.4, lerp(4.8, 5.8, k)], para: k => [0.5, y + lerp(1.3, 1.6, k), 0], heroi: () => ({ humor: 'medo' }), pinta },
      { d: 2.0, fov: 34, leg: f[0][1], q: f[0][0], de: k => [0.5, y + 0.95, lerp(3.4, 3.0, k)], para: () => [0.85, y + 0.6, 0], pinta },
      { d: 2.4, fov: 40, som: 'tlim', leg: f[1][1], q: f[1][0], de: k => { const a = lerp(-0.25, 0.25, suave(k)); return [0.35 + Math.sin(a) * 3.9, y + 1.0, 0.1 + Math.cos(a) * 3.9]; }, para: () => [0.35, y + 0.6, 0.1], faz: () => heroi9(-0.25, 0.3, 0.9, 0.3), heroi: () => ({ ajoelha: 1, humor: 'feliz' }), pinta },
    ], fecha(fim));
  },
  /* 40A. Dá o reflexo dele, para o amigo poder vir */
  '40A'(f, fim) {
    limpo9(); heroi9(-1.5, 0.6, 1, 0); const y = h9(0, 0), C = {}, R = {}, VID = m => m.cx(0, 1.4, 0, 0.06, 2.8, 2.2, '#ffffff', LZ), ARO = m => { for (const [a, b, c, d] of [[0, 2.85, 0.2, 2.5], [0, 0.06, 0.2, 2.5]]) m.cx(a, b, 0, c, 0.16, d, '#3a2c52'); for (const z of [-1.2, 1.2]) m.cx(0, 1.45, z, 0.2, 2.9, 0.16, '#3a2c52'); };
    const pinta = (g, t, dt, V) => { const q = q9(), ou = P(2.2, 3.6), fe = P(5.9, 7.2), sai = P(4.0, 4.8); usa('l3.aro', ARO, 0, y, -0.2, 0, 1, { tinta: 0.035 }); usa('l3.vid', VID, 0, y, -0.2, 0, 1, { mat: vidro(ou > 0.5 && fe < 0.5 ? '#ffd76a' : '#9ab4e0', 0.34 + 0.25 * ou), tinta: 0, ordem: 4 }); if (ou > 0) brilho(0, y + 1.4, -0.2, 2.0 * ou * (1 - fe), '#ffe27a', 0.6); ator(V, C, 'copia', { p: [lerp(1.7, -0.9, sai), y + Math.sin(sai * Math.PI) * 0.25, 0.35], rumo: -1.5, anda: q > 4 && q < 4.8 ? 1 : 0, humor: q > 4 ? 'feliz' : 'calmo', festa: q > 5 ? 1 : 0 }); if (q > 0.8) { const k = P(6.0, 7.5); ator(V, R, 'copia', { p: [lerp(0.75, 3.2, k), y, lerp(-0.5, -1.4, k)], rumo: k > 0 ? 1.7 : -1.5, aponta: q > 1.8 && q < 4 ? 1 : 0, anda: k > 0 && k < 1 ? 0.6 : 0, acena: q > 7 ? 1 : 0, humor: 'feliz' }); } };
    filme9([
      { d: 1.6, fov: 50, som: 'p_tempo', de: k => [0, y + 1.4, lerp(6.2, 5.8, k)], para: () => [0, y + 1.1, 0], heroi: () => ({ humor: 'calmo' }), pinta },
      { d: 2.4, fov: 32, leg: f[0][1], q: f[0][0], ...TOCA('Hand on the glass'), de: () => [0.1, y + 1.4, 3.9], para: () => [0, y + 1.05, 0], passa: k => heroi9(lerp(-1.5, -0.7, cl(k * 2)), 0.1, 1, 0), heroi: () => ({ aponta: 1, humor: 'calmo' }), pinta },
      { d: 1.8, fov: 46, som: 'portaBoa', de: k => [-0.6, y + 1.3, lerp(5.0, 4.6, k)], para: () => [-0.9, y + 0.95, 0.2], faz: () => heroi9(-1.75, 0.3, 1, 0), heroi: () => ({ abraca: CENA.f > 0.45 ? 1 : 0, humor: 'feliz' }), pinta },
      { d: 1.9, fov: 44, som: 'encaixa', de: k => [lerp(-0.6, 0.2, k), y + 1.3, 4.8], para: () => [1.4, y + 1.0, -0.6], heroi: () => ({ acena: 1, humor: 'feliz' }), pinta },
    ], fecha(fim));
  },
  /* 40B. O corte no céu, e alguém que bate palmas */
  '40B'(f, fim) {
    const [X, y, Z] = aldeia(), A = [{}, {}, {}, {}, {}, {}], H9 = {}, MESAF = m => { m.cx(0, 0.5, 0, 3.0, 0.09, 0.8, '#c98a5a'); for (const x of [-1.3, 1.3]) m.cx(x, 0.25, 0, 0.12, 0.5, 0.6, '#8a5a3c'); for (let i = 0; i < 6; i++) m.cil(-1.2 + i * 0.48, 0.57, (i % 2 ? 0.16 : -0.16), 0.15, 0.04, '#ffffff', { s: 12 }).esf(-1.2 + i * 0.48, 0.62, (i % 2 ? 0.16 : -0.16), [0.09, 0.06, 0.09], ['#e8a552', '#5fae5c', '#e8323f'][i % 3]); }; heroi9(X - 0.9, Z + 1.5, 0.5, 0.6); universo(true); CENA.fog9 = 1; const ci = [X + 1.2, 11, Z - 16];
    const pinta = (g, t, dt, V) => { const q = q9(), k = CENA.k; if (k < 2 || k > 3) { usa('l3.mesaF', MESAF, X + 0.2, y, Z + 2.2, 0, 1, { tinta: 0.03 }); [['menina', -0.5, 3.0, Math.PI], ['semNome', 0.2, 3.0, Math.PI], ['copia', 0.95, 3.0, Math.PI], ['conde', 1.9, 1.35, 0.2], ['baraoB', 1.1, 1.3, 0], ['avo', -1.9, 1.6, 0.6]].forEach(([p, dx, dz, r], i) => ator(V, A[i], p, { p: [X + dx, h9(X + dx, Z + dz), Z + dz], rumo: k === 1 && i === 1 ? -2.6 : r, humor: 'feliz', acena: i === 0 && k === 0 ? 0.5 : 0, aponta: i === 1 && k === 1 ? 1 : 0 })); }
      /* o fio, até à cicatriz */ if (k < 3) { const l = [], a = [X - 0.55, y + 0.95, Z + 1.95]; for (let i = 0; i < 20; i++) { const u = i / 19; l.push([lerp(a[0], ci[0], u) + Math.sin(u * 8 + t * 1.5) * 0.16 * (1 - P(2.4, 3.9)), lerp(a[1], ci[1] - 1.9, u * u * 0.4 + u * 0.6), lerp(a[2], ci[2], u)]); } if (k > 0) fita(l, k === 2 ? 0.07 : 0.045, '#ffc81e', '#fff6c0'); fita([[ci[0] - 0.5, ci[1] - 2, ci[2]], [ci[0] - 0.18, ci[1], ci[2]], [ci[0] + 0.5, ci[1] + 2, ci[2]]], 0.16, '#ff8fc4', '#ffffff'); brilho(...ci, 2.4, '#ff8fc4', 0.35, 3); }
      if (k === 3) { ator(V, H9, 'sombra9', { p: [X - 9, h9(X - 9, Z + 3), Z + 3], rumo: 1.1, palmas: (t * 0.55) % 1 < 0.5 ? 1 : 0, humor: 'calmo' }); usa('l3.capuz', m => m.cone(0, 1.5, -0.02, 0.44, 0.75, '#241a34', { s: 10 }).cil(0, 0.75, 0, 0.5, 1.1, ['#1c1428', '#2c2040'], { s: 10, k: 0.7 }), X - 9, h9(X - 9, Z + 3), Z + 3, 1.1, 1, { tinta: 0.03 }); }
      if (k === 4) for (let i = 0; i < 12; i++) { const a = i / 12 * 2.6 - 1.3, on = P(7.4 + i * 0.12, 7.9 + i * 0.12), x = X + Math.sin(a) * 34, z = Z - Math.cos(a) * 30; F().gota(x, 9 + (i % 3) * 1.6, z, 0.25 + on * 0.4, '#ffe9a8'); brilho(x, 9 + (i % 3) * 1.6, z, 1.2 + on * 3.2, '#ffe27a', 0.5 + on * 0.5); } };
    filme9([
      { d: 1.7, fov: 50, som: 'festa', de: k => [X + lerp(-2.4, -1.2, k), y + 2.1, Z + 7.0], para: () => [X + 0.2, y + 0.8, Z + 1.6], heroi: () => ({ humor: 'feliz' }), pinta },
      { d: 2.4, fov: k => lerp(40, 56, k), som: 'tlim', ...TOCA('Pull the thread'), de: () => [X + 0.5, y + 1.7, Z + 5.4], para: k => [lerp(X - 0.4, ci[0], k), lerp(y + 1.1, 8.5, cl(k * 1.1 - 0.1)), lerp(Z + 1.5, ci[2], k)], heroi: () => ({ levanta: CENA.f > 0.4 ? 1 : 0, aponta: 1, humor: 'calmo' }), pinta },
      { d: 1.9, fov: 30, som: 'sino', leg: f[0][1], q: f[0][0], longe: 80, de: k => [ci[0] + 0.4, ci[1] - 0.3, ci[2] + lerp(11, 9, k)], para: () => ci, pinta },
      { d: 1.9, fov: 36, de: k => [X - 5.2, h9(X - 9, Z + 3) + 1.3, Z + lerp(6.2, 6.0, k)], para: () => [X - 9, h9(X - 9, Z + 3) + 1.0, Z + 3], faz: () => { [0, 1, 2].forEach(i => setTimeout(() => { if (CENA.on) Som.toca('pancada'); }, 250 + i * 760)); }, pinta },
      { d: 2.4, fov: 62, som: 'grande', longe: 160, de: k => [X, y + lerp(3.0, 4.2, k), Z + lerp(9, 10, k)], para: k => [X, lerp(4, 8, k), Z - 14], pinta },
    ], fecha(() => { CENA.fog9 = 0; if (fim) fim(); }));
  },
}); void G; void T; void mix9; void poeCaras; void acima;
