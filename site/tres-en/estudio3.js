/* =====================================================================
   ESTÚDIO: sempre que o jogo desenha uma personagem num cartão, numa
   conversa ou numa cena da história, é aqui que ela é fotografada em 3D.
   O pedido chega com as palavras do 2D (gente, luis, dragaoG...) e a
   fotografia fica no mesmo sítio e do mesmo tamanho.
   Usa um canto da tela do 3D: por isso o mundo é sempre desenhado depois.
   ===================================================================== */
import { T, G, TAU, lim } from './base.js';
import { ECRA } from './motor3.js';
import { gente3, heroi3, bicho3, dragao3, azrakh3, armaNaMao, ALTO3 } from './elenco.js';
import { criaBicho, animaBicho } from './bichos.js';
import { contorno, quemFala, aFalar } from './vivos.js';

const PT = 40, E9 = { cena: null, cam: null, b: new Map(), ligado: true };
function prepara() {
  const c = E9.cena = new T.Scene(); c.add(new T.HemisphereLight('#fff4ea', '#9a7a9c', 1.65)); const s = new T.DirectionalLight('#fff3dc', 2.4); s.position.set(-0.55, 1, 0.9); c.add(s); E9.cam = new T.PerspectiveCamera(20, 1, 0.1, 60); c.add(E9.cam); return c;
}
/* Fotografa b e cola-o no desenho atual, com os pés em (0,0). alto e larg são o espaço de que precisa, em pontos do 2D; baixo é o que desce abaixo dos pés */
export function revela(b, alto, larg, baixo = 7) {
  const cena = E9.cena || prepara(), r = G.render, tela3 = r.domElement, m = g.getTransform(), s = Math.max(0.3, Math.hypot(m.a, m.b)), hP = alto + baixo; let k = s; const mx = tela3.width - 8, my = tela3.height - 8; k = Math.min(k, mx / larg, my / hP, 720 / hP); const pw = Math.max(8, Math.ceil(larg * k)), ph = Math.max(8, Math.ceil(hP * k)), d = ECRA.dpr;
  const c = E9.cam, H3 = hP / PT, cy = (alto - baixo) / 2 / PT, D = H3 / 2 / Math.tan(10 * Math.PI / 180); c.aspect = pw / ph; c.position.set(0, cy + D * 0.13, D * 0.9915); c.lookAt(0, cy, 0); c.near = Math.max(0.1, D - 8); c.far = D + 12; c.updateProjectionMatrix(); cena.add(b);
  const luz = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setScissorTest(true); r.setViewport(3 / d, 3 / d, pw / d, ph / d); r.setScissor(0, 0, (pw + 6) / d, (ph + 6) / d); r.setClearColor('#000000', 0); r.render(cena, c); r.setScissorTest(false); r.shadowMap.autoUpdate = luz; cena.remove(b); g.drawImage(tela3, 3, tela3.height - ph - 3, pw, ph, -larg / 2, -alto, larg, hP);
  const v = E9.vaga; E9.vaga = null; if (v) { const ped = v.ped = {}, m9 = [-larg / 2, -alto, larg, hP]; createImageBitmap(tela3, 3, tela3.height - ph - 3, pw, ph).then(q => { if (v.ped !== ped) { q.close(); return; } if (v.bm) v.bm.close(); v.bm = q; v.m = m9; v.s = s; v.ok = 1; }).catch(() => { v.nao = 1; }); }
}
/* Nas cenas com muita gente, só se fotografam quatro de cada vez; os outros ficam com a fotografia de há um instante.
   Continuam a andar e a saltar à mesma velocidade: só os gestos é que mudam menos vezes */
const TURNO = { t: -1, n: 0, antes: 0, vez: 0, l: [] };
function daVez(chave) {
  if (g !== pincel || typeof createImageBitmap !== 'function') return false; if (TURNO.t !== relogio) { TURNO.t = relogio; TURNO.antes = TURNO.n; TURNO.n = 0; TURNO.vez++; } const i = TURNO.n++, k = Math.ceil(TURNO.antes / 4); if (k < 2) return false; const v = TURNO.l[i] || (TURNO.l[i] = { bm: null, chave: '', ok: 0, ped: null }); if (v.nao) return false; const m = g.getTransform(), s = Math.max(0.3, Math.hypot(m.a, m.b));
  if (v.ok && v.chave === chave && Math.abs(v.s / s - 1) < 0.2 && (i + TURNO.vez) % k) { g.drawImage(v.bm, ...v.m); return true; } if (v.chave !== chave) { v.chave = chave; v.ok = 0; } E9.vaga = v; return false;
}
/* O boneco de cada pedido faz-se uma vez e fica guardado */
function boneco9(chave, faz) { let b = E9.b.get(chave); if (!b) { b = faz(); b.fase = 0; b.e9 = b.scale.clone(); b.pose = {}; b.rotation.order = 'YXZ'; if (b.tinta) b.tinta0 = b.tinta.material; E9.b.set(chave, b); if (E9.b.size > 46) E9.b.delete(E9.b.keys().next().value); } b.visible = true; return b; }
const lamDe = o => { const i = o.espada ? LAMINAS.indexOf(o.espada) : 0; return i < 0 ? 0 : i; };
/* Do que o 2D diz (humor, passo, golpe...) para o que o 3D mexe */
export function poseDe(t, o, gente9) {
  const fala = o.fala || (conversa && aFalar() && E9.falante) || o.come, f = o.fase === 'prep' ? 'prep' : o.fase ? 'ativo' : '', q = { anda: o.anda || 0, passo: gente9 && o.anda ? t : t, humor: { raiva: 'raiva', medo: 'medo', feliz: 'feliz', triste: 'triste', cansado: 'triste' }[o.humor] || 'calmo', fala, acena: o.acena, tonto: o.humor === 'tonto', junto: o.bracos, voa: o.voa || o.nasAsas, sopra: f === 'ativo' && o.nome === 'sopro' };
  if (gente9) { if (o.golpe !== undefined) q.golpe = { n: 0, f: lim((o.golpe + 1.5) / 3.8, 0.02, 1) }; else if (f === 'prep') q.prepara = lim(o.f || 0.6, 0, 1); else if (f) q.golpe = { n: 0, f: lim(o.f || 0.5, 0, 1) }; if (o.senta) q.senta = 1; if (o.danca) q.danca = 1; } else { if (f === 'prep') q.prepara = lim(o.f || 0.6, 0, 1); if (f === 'ativo') q.ataca = lim(o.f || 0.5, 0, 1); }
  return q;
}
function pose(b, t, o, gente9) {
  const q = poseDe(t, o, gente9); b.piscaT = o.pisca || o.humor === 'dorme' || t % 3.9 < 0.1 ? 0.95 : 9; const g0 = G.relogio; G.relogio = relogio; if (b.arma_maoD && b.ossos.cotoD && !q.golpe && !q.prepara && !q.anda) q.retrato = 1; animaBicho(b, 1, q); G.relogio = g0; if (b.mat) b.mat.userData.uDor.value = 0;
}
const altoB = new Map(); function mede(b, chave) { let v = altoB.get(chave); if (v === undefined) { b.updateMatrixWorld(true); const q = new T.Box3().setFromObject(b); v = Math.max(0.4, q.max.y); altoB.set(chave, v); } return v; }
/* quantos pontos sobe quem voa */
const VOAM = { morcego: 22, olho: 10, alforreca: 16, aguia: 22, brasa: 6, centelha: 10, cristal: 6, espectro: 8 };
/* ficha = { chave, faz, h: altura em pontos no 2D, larg: largura a dividir pela altura, a3: altura do boneco em metros, gente } */
export function mostra9(q, t, o) {
  if (daVez(q.chave + (o.vira < 0 ? '<' : ''))) return;
  const b = boneco9(q.chave, q.faz); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); b.scale.copy(b.e9); const a3 = q.a3 || mede(b, q.chave), e = q.h / PT / a3; if (q.arma !== undefined && b.arma9 !== q.arma) { b.arma9 = q.arma; armaNaMao(b, null); if (b.arma_maoE) { b.arma_maoE.removeFromParent(); b.arma_maoE = null; } if (q.arma) armaNaMao(b, ...q.arma.split('.').map((v, i) => (i ? +v : v))); }
  b.scale.copy(b.e9).multiplyScalar(e); b.rotation.y = (q.giro === undefined ? 0.16 : q.giro) + (o.ox || 0) * 0.5 * (o.vira || 1); pose(b, t, o, q.gente !== false); b.position.y = ((q.sobe || 0) + (VOAM[o.esp || q.esp] || 0)) / PT; contorno(b, o.halo && o.halo !== '#ffffff' && o.halo !== '#fff' ? o.halo : null, 0.05); revela(b, q.h * (q.folga || 1.3) + (q.sobe || 0), q.h * (q.larg || 1.7), q.h * 0.1 + 4);
}
/* ---------- De cada desenho do 2D para o boneco 3D ---------- */
const P9 = 60, pessoa9 = (q, op = {}) => ({ chave: `g.${q}.${op.armado ? 1 : 0}${op.caos ? 1 : 0}`, faz: () => gente3(q, op), h: { gigante: 58, menina: 47, golias2: 52 }[q] || P9, larg: op.armado ? 2.6 : 1.8, folga: op.armado ? 1.75 : 1.32 }), bicho9 = (esp, o, op = {}) => { const m = { esp, quem: o.quem, cor: o.cor, luz: o.luz, caos: o.caos, fase: o.faseB || 0 }, gen = ['faca', 'arco', 'bomba', 'escudo', 'machadao', 'flecha', 'polvora', 'barao', 'cavaleiro', 'espelho', 'armadura', 'trovoada', 'barbatana', 'baraoS', 'espiao', 'malakar', 'cavaleiroN', 'aluno', 'lutador'].includes(esp); return { esp, chave: `b.${esp}.${o.quem || ''}.${o.cor || ''}.${m.fase}.${o.caos ? 1 : 0}`, faz: () => bicho3(m), h: (ALTURA[esp] || 60) * (op.k || 1), a3: ALTO3[esp], larg: op.larg || (gen ? 2.3 : 2.1), folga: gen ? 1.55 : 1.35, gente: undefined, giro: op.giro === undefined ? 0.25 : op.giro }; };
const dragao9 = (o, op = {}) => { const tom = [['#e2503a', '#ffd9a8'], ['#3f9fe6', '#dff6ff'], ['#f0b61c', '#fff6c9']][lim(o.tom || 0, 0, 2)], c = o.cor || tom[0], l = o.luz || tom[1]; return { chave: `d.${c}.${l}.${o.livre ? 0 : 1}.${o.humor === 'raiva' ? 1 : 0}`, faz: () => dragao3(c, l, { coleira: !o.livre, mau: o.humor === 'raiva' }), h: op.h || 104, larg: op.larg || 2.5, folga: 1.22, gente: false, giro: op.giro === undefined ? 0.1 : op.giro, sobe: o.voa ? 6 : 0 }; };
const heroi9 = o => { const h = o.h || heroiAgora(), pat = o.patamar || 0, a = o.arma === 'nada' || (!o.arma && !o.espada) ? '' : `${o.arma === 'lanca' ? 'raio' : o.arma || 'espada'}.${lamDe(o)}`, capa = !o.h && !o.prata && typeof J.capa === 'string' ? J.capa : '', meio = o.meio || ''; return { chave: `h.${h.p}.${h.c}.${pat}.${o.rei ? 1 : 0}${o.prata ? 1 : 0}.${capa}.${meio}`, faz: () => heroi3(h, pat, { rei: o.rei, prata: o.prata, capa, meio }), h: P9, arma: a, larg: a ? 2.7 : 1.9, folga: a ? 1.7 : o.rei ? 1.45 : 1.32 }; };
export const DESENHOS = {
  luis: heroi9, pessoa: o => pessoa9(o.quem || 'guarda', o), pessoaNova: o => pessoa9(o.quem, o), gente: o => (o.quem === 'baraoB' ? { ...pessoa9('baraoB', o), h: 72 } : pessoa9(o.quem || 'guarda', o)), darian: o => pessoa9('darian', o), mira: o => pessoa9('mira', o), alunoC: o => pessoa9(o.quem || 'c0', o), quemC: o => pessoa9(o.quem || 'c0', o), campeao: o => pessoa9(o.quem || 'r0', o),
  bandido: o => bicho9(o.esp && o.esp !== 'lutador' ? o.esp : 'faca', o), barao: o => (o.bom ? { ...pessoa9('baraoB', o), h: 90 } : bicho9('barao', o)), dragaoG: o => dragao9(o), dragaoP: o => dragao9({ ...o, livre: 1, cor: o.cor || '#e2503a', luz: o.luz || '#ffd9a8' }), dragao: o => dragao9({ ...o, livre: 1 }, { h: 47, larg: 2.3 }), azrakh: o => ({ chave: 'azrakh', faz: azrakh3, h: 66, larg: o.grande ? 2.7 : 2.3, folga: 1.3, gente: false, giro: 0.05, sobe: o.voa ? 5 : 0 }),
  elemental: o => ({ chave: 'el.' + o.q, faz: () => criaBicho({ raio: 'elemRaio', terra: 'elemTerra', infinito: 'elemInfinito' }[o.q] || 'elemRaio'), h: 44, larg: 2, folga: 1.75, gente: false, sobe: 17 }), bonecoPau: o => bicho9('bonecoP', o),
};
for (const k of ['gosma', 'cogumelo', 'javali', 'tronco', 'cristal', 'morcego', 'yeti', 'mamute', 'brasa', 'raposa', 'diabrete', 'golem', 'olho', 'espectro', 'cavaleiro', 'devorador', 'machadao', 'flecha', 'polvora', 'caranguejo', 'alforreca', 'tubarao', 'barbatana', 'kraken', 'centelha', 'aguia', 'armadura', 'trovoada', 'tita', 'besta', 'baraoS', 'guardiaoP', 'espiao', 'vigia', 'malakar', 'cavaleiroN']) DESENHOS[k] = o => bicho9(k, o, { larg: { besta: 2.2, tita: 2.4, kraken: 2.6, aguia: 3, mamute: 2.6, golem: 2.6, javali: 2.8, raposa: 2.8, tubarao: 2.6, tronco: 2.8 }[k] });
/* Os suspeitos: a capa tem a cor da pista, e o que levam na mão desenha-se por cima, como no 2D. Antes eram todos roxos e de lanterna, e o enigma não se podia resolver */
const ESPIAO0 = DESENHOS.espiao; DESENHOS.espiao = o => (o.cor ? { ...ESPIAO0(o), chave: `esp.${o.cor}.${o.vista ? 1 : 0}`, arma: '', giro: 0.12, faz: () => criaBicho('espiao', { roupa: o.cor, roupa2: o.cor2 || o.cor, capa: o.cor, capa2: o.cor2 || o.cor, arma: null, ...(o.vista ? { estilo: 'capuz', cara: 1, pele: '#e2b483', cabelo: '#5a3322' } : {}) }) } : ESPIAO0(o)); DESENHOS.espiao.por = (t, o) => { if (o.cor && o.leva) grupo(15, -13, 0, 1.12, 1.12, LEVA_D[o.leva]); };
DESENHOS.malakar = o => (o.bom ? { chave: o.novo ? 'mN' : 'mB', faz: () => bicho3({ esp: 'malakar', bom: 1, novo: o.novo }), h: 78, larg: 1.9, folga: 1.36 } : bicho9('malakar', o)); DESENHOS.sombraM = o => bicho9('sombraM', o, { larg: 2.1 }); DESENHOS.sombraG = o => bicho9('sombraG', o, { larg: 1.75, giro: 0.12 });
DESENHOS.bicho100 = o => ({ ...bicho9('besta', { ...o, faseB: 4 }), h: 178, larg: 1.7, folga: 1.16 });
DESENHOS.espelho = o => heroi9({ ...o, prata: true, espada: LAMINAS[4] || LAMINAS[0] });

/* ---------- Trocar os desenhos ---------- */
export const TROCAS = new Map();
/* nome = nome da função do 2D; poe(w) põe a nova no lugar dela */
export function troca(nome, orig, poe) { const faz = DESENHOS[nome]; if (!orig || !faz) return; const w = (t, o) => { o = o || {}; if (!E9.ligado || !G.render) { orig(t, o); return; } if (passe) { if (faz.por) faz.por(t, o); return; } const q = faz(o); if (!q) { orig(t, o); return; } mostra9(q, t, o); if (faz.por) faz.por(t, o); }; w.orig = orig; w.faz9 = faz; w.nome9 = nome; TROCAS.set(orig, w); poe(w); }
export function ligaEstudio() {
  for (const [k, v] of Object.entries(BICHOS)) if (TROCAS.has(v)) BICHOS[k] = TROCAS.get(v); BICHOS.dragaoG = (t, o) => dragaoG(t, o); for (const v of Object.values(VOZES)) if (TROCAS.has(v.fn)) v.fn = TROCAS.get(v.fn); medidas.clear();
  /* nas conversas, só mexe a boca quem está a falar */
  const rosto0 = pintaRosto; pintaRosto = () => { E9.falante = true; rosto0(); E9.falante = false; };
}
export const semEstudio = fn => { const a = E9.ligado; E9.ligado = false; try { return fn(); } finally { E9.ligado = a; } };
void TAU; void quemFala;
