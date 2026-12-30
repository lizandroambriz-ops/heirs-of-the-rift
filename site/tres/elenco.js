/* =====================================================================
   ELENCO: de quem é o corpo. Recebe os nomes do jogo (quem, esp) e devolve
   um boneco 3D. Cada feitio faz-se uma vez; os outros iguais são cópias.
   ===================================================================== */
import { T, G, TAU, TINTA, lim, lerp } from './base.js';
import { materialCor, materialTinta, FORMAS, larga } from './formas.js';
import { pessoa, empunha, arma, OSSO as B } from './bonecos.js';
import { GENTE as G3, criaGente, criaHeroi, HEROIS as H3, ROUPAS as R3 } from './gente.js';
import { criaBicho, CORES_DRAGAO, criaManso } from './bichos.js';
import './armas3.js';
import './bichos2.js';

/* ---------- Copiar um boneco sem o voltar a fazer ---------- */
export function copia(b0) {
  const b = new T.Group(), s0 = b0.malha.skeleton, raiz = s0.bones[0].clone(true), nomes = {}; raiz.traverse(o => { if (o.isBone) nomes[o.name] = o; }); const ossos = s0.bones.map(o => nomes[o.name]), esq = new T.Skeleton(ossos, s0.boneInverses), g = b0.malha.geometry; g.userData.fica = true;
  const mat = materialCor(b0.opMat || {}), m = new T.SkinnedMesh(g, mat); m.add(raiz); m.bind(esq, b0.malha.bindMatrix); m.castShadow = true; m.frustumCulled = false; b.add(m); if (b0.tinta) { const c = new T.SkinnedMesh(g, b0.tinta.material); c.bind(esq, b0.malha.bindMatrix); c.frustumCulled = false; b.add(c); b.tinta = c; }
  for (const k of ['tipo', 'voo', 'dragao', 'quem', 'nome', 'tipoArma', 'opMat', 'alto3']) b[k] = b0[k]; b.scale.copy(b0.scale); b.ossos = nomes; b.malha = m; b.mat = mat; b.fase = Math.random() * 9; b.piscaT = 1 + Math.random() * 3; b.pose = {}; for (const k of ['arma_maoD', 'arma_maoE']) if (b0[k]) { const mao = nomes[k.slice(5)]; b[k] = mao.children.find(o => !o.isBone); } return b;
}
const RECEITAS = new Map(), LIVRES = new Map();
/* Pede um boneco pela chave. fn só é chamada na primeira vez */
export function pede(chave, fn) { const l = LIVRES.get(chave); if (l && l.length) { const b = l.pop(); b.visible = true; return b; } let r = RECEITAS.get(chave); if (!r) { r = fn(); r.chave = chave; RECEITAS.set(chave, r); r.malha.geometry.userData.fica = true; } const b = copia(r); b.chave = chave; return b; }
export function devolve(b) { if (!b) return; b.removeFromParent(); if (!b.chave) return; b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); b.mat.userData.uDor.value = 0; let l = LIVRES.get(b.chave); if (!l) LIVRES.set(b.chave, l = []); if (l.length < 8) l.push(b); else { b.malha.skeleton.dispose(); b.mat.dispose(); } }

/* ---------- As pessoas. As fichas vêm do 2D (GENTE e PESSOAS); aqui só se traduz o penteado e a arma ---------- */
const ESTILO = { longo: 'comprido' }, ARMA = { sabre: 'espada', rolo: 'rolo', moca: 'moca', livro: 'livro', cajado: 'cajado', lanca: 'lanca', arco: 'arco' };
const NOVAS = {
  soldado: { estilo: 'elmo', elmo: '#b8c2d0', pluma: '#e2434a' }, arqueiro: { estilo: 'elmo', elmo: '#b8c2d0', pluma: '#8fe05a' }, gigante: { largo: 1.5, alto: 1.5, nua: 1 }, menina: { alto: 0.8 }, ferreira: { nua: 1, estilo: 'coque', faixa: '#e39a12', punho: '#5a3426' }, guarda: { estilo: 'elmo', barba: '#d9d3cc', arma: 'lanca' }, kiala: { arma: 'cajado' }, nzinga: { oculos: '#1c1320' }, 9: { oculos: '#1c1320' }, 2: { alto: 0.8 }, 3: { alto: 0.8 }, 8: { alto: 0.8 }, padeiro: { largo: 1.12 }, semeador: { extra: m => m.o(B.tronco).esf(-0.26, 0.42, 0.06, [0.17, 0.2, 0.15], '#d9b87a').rolo([-0.2, 0.6, 0.12], [0.16, 0.72, 0.1], 0.03, '#8a5a3c') }, colhedora: { extra: m => { m.o(B.maoE).cil(0.33, 0.33, 0.1, 0.19, 0.2, '#c98a4a', { k: 1.2, s: 10 }); for (const [x, z, c] of [[0.27, 0.06, '#ffd23c'], [0.38, 0.12, '#ee3f35'], [0.33, 0.18, '#ffd23c']]) m.esf(x, 0.45, z, 0.075, c); } }, pedreiro: { arma: 'marreta' }, mascarado: { arma: 'sabre' }, princesa: {}, mestra: {},
};
const ficha2 = q => (typeof PESSOAS !== 'undefined' && PESSOAS[q]) || (typeof GENTE !== 'undefined' && GENTE[q]) || null;
/* As pessoas que já tinham corpo próprio no 3D ficam com ele; só entram do 2D as que faltam */
export function fichaDe(q) {
  const f = ficha2(q), v = G3[q]; let c; if (v && !['soldado'].includes(q)) c = { ...v }; else if (f) c = { ...f, estilo: ESTILO[f.estilo] || f.estilo || 'curto', brilho: f.cabelo, oculos: f.oculos ? '#1c1320' : null, cinto: f.cinto || f.laco, arma: ARMA[f.arma] || f.arma }; else c = { ...G3.pai, nome: q }; Object.assign(c, NOVAS[q]); if (c.arma && ARMA[c.arma]) c.arma = ARMA[c.arma]; return c;
}
const COR_CAMP3 = [{ estilo: 'trancas', saia: 1, contas: ['#ffd23c', '#8fd05a', '#ffffff'], arma: 'ramo' }, { estilo: 'pelo', arma: 'gelada', ombro: '#ffffff' }, { estilo: 'curto', barba: '#2a1712', avental: '#8a5230', nua: 1, largo: 1.2, arma: 'marreta' }, { estilo: 'comprido', capa: '#7a4fc0', capa2: '#573391', ombro: '#e4e9f1', arma: 'luz' }, { estilo: 'conchas', saia: 1, arma: 'tridente' }, { estilo: 'nuvens', ombro: '#ffe04a', arma: 'raio', capa: '#8794c4', capa2: '#5a6796' }];
const CAOS = { pele: '#cdb0df', pele2: '#9d7cba', cabelo: '#7c2f4c', brilho: '#c25a86', roupa: '#43306b', roupa2: '#2b1d4a', ombro: '#8a63cf', cinto: '#8a63cf', punho: '#8a63cf', iris: '#ff2e7e', sardas: null };
/* op: armado (mostra a arma), caos */
export function gente3(q, op = {}) {
  const arm = !!op.armado, ch = `g.${q}.${arm ? 1 : 0}.${op.caos ? 1 : 0}`;
  if (q === 'malakarN' || q === 'malakarB') return pede(`b.${q}.`, () => criaBicho(q));
  if (q === 'copia') { /* a cópia do herói, no capítulo 26 */ const h = heroiAgora(), b = heroi3(h, 1, { prata: 1 }); if (!b.arma_maoD) empunha(b, 'espada', 2); return b; }
  if (/^c\d$/.test(q)) { const k = colega(q); return pede(`h.${k.p}.${k.c}.0.${arm ? 'espada' : ''}`, () => { const b = criaHeroi(k.p, k.c, 0); if (arm) empunha(b, 'espada', 0); return b; }); }
  if (/^r\d$/.test(q)) return pede(ch, () => { const k = +q[1] % 6, C = COR_CAMP[k], c = { pele: C.pele, pele2: C.pele2, cabelo: C.cab, cabelo2: C.cab2, brilho: C.bri, roupa: C.rou, roupa2: C.rou2, cinto: C.det, bota: C.bota, alto: 1.08, ...COR_CAMP3[k] }, b = pessoa(c, { tinta: 0.026 }); if (arm || k !== 3) empunha(b, c.arma, 0); return b; });
  return pede(ch, () => { const g2 = q === 'golias2' ? 'gigante' : q === 'baraoB' ? 'barao' : q, c = fichaDe(g2); if (op.caos) Object.assign(c, CAOS); if (q === 'golias2') { c.alto = 1.2; c.largo = 1.4; } if (q === 'baraoB') { c.alto = 1.18; c.lenco = '#2f7fe0'; } const b = pessoa(c, { tinta: (c.alto || 1) > 1.3 ? 0.022 : 0.026 }), leva = arm || ['guarda', 'soldado', 'arqueiro', 'kiala', 'darian', 'mira', 'pedreiro'].includes(g2); if (c.arma && leva) empunha(b, c.arma, c.lam || 0, c.arma === 'arco' ? 'maoE' : 'maoD'); if (c.armaE) empunha(b, c.armaE, 0, 'maoE'); if (q === 'baraoB' && !arm) empunha(b, null); b.quem = q; return b; });
}
/* O herói: h = { p, c }, pat = armadura (0 a 3) */
export function heroi3(h, pat, op = {}) { const ch = `h.${h.p}.${h.c}.${pat}.${op.rei ? 'r' : ''}${op.meio || ''}${op.prata ? 'p' : ''}${op.capa || ''}${op.pano ? 'm' : ''}`; return pede(ch, () => criaHeroi(h.p, h.c, pat, { ...(op.rei ? { coroa: 1 } : {}), ...(op.prata ? PRATA : {}), ...(op.capa ? CAPAS[op.capa] : {}), ...(op.pano ? { semCapa: 1 } : {}), ...(op.meio ? { extra: meioDragao(op.meio) } : {}) })); }
/* as cores da capa deste herói, para o pano (manto.js) */
export const coresManto = (h, op = {}) => { const r = { ...R3[h.c] || R3[0], ...(op.capa ? CAPAS[op.capa] : {}) }; return [r.capa, r.capa2]; };
const PRATA = { pele: '#e9eef2', pele2: '#c3ccd6', cabelo: '#9aa7b6', brilho: '#dfe6ee', roupa: '#cfd8e2', roupa2: '#a9b6c4', calca: '#8896a6', bota: '#6d7a8a', capa: '#ffffff', capa2: '#d5dde6' }, CAPAS = { guerreiro: { capa: '#e2503a', capa2: '#ffc22e' }, reinos: { capa: '#ffc22e', capa2: '#8a5cd0' } };
/* Meio dragão: cornos, cauda e duas asas pequenas nas costas */
const meioDragao = el => (m, O) => { const [c, l] = CORES_D[el] || CORES_D.fogo; m.o(O.cabeca); for (const p of [-1, 1]) m.cone(p * 0.2, 1.5, -0.05, 0.075, 0.34, l, { r: [-0.35, 0, -p * 0.35] }); m.o(O.capa); for (const p of [-1, 1]) m.leque([[p * 0.1, 0.72, -0.2], [p * 0.62, 1.12, -0.42], [p * 1.02, 0.86, -0.5], [p * 0.74, 0.76, -0.45], [p * 0.66, 0.5, -0.42], [p * 0.4, 0.58, -0.34]], c).rolo([p * 0.1, 0.72, -0.2], [p * 0.62, 1.12, -0.42], 0.035, l); m.o(O.raiz).rolo([0, 0.42, -0.18], [0, 0.22, -0.46], 0.08, c).rolo([0, 0.22, -0.46], [0.05, 0.3, -0.74], 0.055, c).cone(0.06, 0.4, -0.84, 0.09, 0.2, l, { r: [-0.6, 0, 0], s: 4 }); };
export const armaNaMao = (b, k, lam) => empunha(b, k === 'arco' ? 'arco' : k, lam, k === 'arco' ? 'maoE' : 'maoD');

/* ---------- Bichos, bandidos e chefes. O nome é o do 2D (m.esp) ---------- */
const TRAD = { arco: 'arqueiro', bomba: 'bombista', bonecoP: 'bonecoPau' }, DRAG = { terra: 'terra', agua: 'agua', raio: 'raio', fogo: 'sem' };
const DRAGAO_COR = (cor, luz) => { const k = 'x' + cor + luz; if (!CORES_DRAGAO[k]) { const c = new T.Color(cor), e = c.clone().lerp(new T.Color('#1c1320'), 0.32), a = c.clone().lerp(new T.Color('#1c1320'), 0.45), a2 = c.clone().lerp(new T.Color(luz), 0.35); CORES_DRAGAO[k] = { c: cor, c2: '#' + e.getHexString(), b: luz, a: '#' + a.getHexString(), a2: '#' + a2.getHexString(), ch: '#fff6dc' }; } return k; };
export const dragao3 = (cor, luz, op = {}) => { const k = DRAGAO_COR(cor, luz); return pede(`d.${k}.${op.coleira ? 1 : 0}${op.mau ? 1 : 0}`, () => criaBicho('dragao', { cor: k, coleira: op.coleira, mau: op.mau })); };
export const azrakh3 = () => pede('azrakh', () => criaBicho('dragao', { cor: 'azrakh' }));
export function bicho3(m) {
  const e = m.esp; if (m.manso) return pede(`b.${e}.manso`, () => criaManso(e)); if (e === 'aluno' || e === 'lutador') return gente3(m.quem || 'c0', { armado: 1, caos: m.caos }); if (e === 'dragaoP') return dragao3(m.cor || '#e2503a', m.luz || '#ffd9a8', { mau: 1 }); if (e === 'dragaoG') { const c = [['#e2503a', '#ffd9a8'], ['#3f9fe6', '#dff6ff'], ['#f0b61c', '#fff6c9']][lim(m.fase || 0, 0, 2)]; return dragao3(c[0], c[1], { coleira: 1, mau: 1 }); }
  if (e === 'espelho') { const h = heroiAgora(), b = heroi3(h, 1, { prata: 1 }); if (!b.arma_maoD) empunha(b, 'espada', 2); return b; }
  if (e === 'malakar' && m.bom) return pede('b.malakar' + (m.novo ? 'N.' : 'B.'), () => criaBicho(m.novo ? 'malakarN' : 'malakarB'));
  if (e === 'besta') { const c = CORES_BESTA[FASES_BESTA[Math.min(4, m.fase || 0)]]; return pede('b.besta.' + c[0], () => criaBicho('besta', { cor: c[0], luz: c[1] })); }
  if (e === 'guardiaoP') { const k = (+String(m.quem || 'g0').slice(1) || 0) % 5; return pede('b.guardiaoP.' + k, () => criaBicho('guardiaoP', { k })); }
  return pede(`b.${e}.${m.cor || ''}`, () => criaBicho(TRAD[e] || e, m.cor ? { cor: m.cor, luz: m.luz } : undefined));
}
/* A que altura fica a cabeça de cada um, em metros, para um corpo de tamanho 1 */
export const ALTO3 = { gosma: 0.72, cogumelo: 1.3, javali: 1.05, cristal: 1.3, morcego: 1.75, yeti: 1.95, brasa: 1.3, raposa: 1.15, diabrete: 1.55, olho: 1.85, espectro: 1.3, cavaleiro: 1.75, tronco: 3.1, mamute: 3.35, golem: 3.35, dragaoG: 2.95, dragaoP: 2.95, faca: 1.55, arco: 1.55, bomba: 1.55, escudo: 1.55, machadao: 2.45, flecha: 1.95, polvora: 2.05, barao: 2.5, aluno: 1.55, lutador: 1.6, espelho: 1.6, bonecoP: 2.4, caranguejo: 0.95, alforreca: 1.75, tubarao: 1.7, barbatana: 2.3, kraken: 3.2, centelha: 1.35, aguia: 1.8, armadura: 2.0, trovoada: 1.95, tita: 3.4, besta: 3.9, baraoS: 2.5, guardiaoP: 2.7, vigia: 2.3, espiao: 1.6, malakar: 2.4, cavaleiroN: 2.4, devorador: 2.6 };
/* De que raio (em pontos) foi feito cada corpo: serve para o aumentar como no 2D */
export const RAIO3 = { gosma: 18, cogumelo: 20, javali: 21, cristal: 17, morcego: 16, yeti: 25, brasa: 17, raposa: 17, diabrete: 18, olho: 18, espectro: 18, cavaleiro: 22, tronco: 58, mamute: 60, golem: 56, dragaoG: 60, dragaoP: 30, bonecoP: 21, caranguejo: 21, alforreca: 18, tubarao: 21, kraken: 56, centelha: 17, aguia: 19, tita: 58, besta: 62, guardiaoP: 26, devorador: 42 };
