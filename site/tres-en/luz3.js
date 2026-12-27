/* =====================================================================
   A LUZ DA ESPADA: força e cabeça, sempre juntas.
   A espada gasta luz a lutar. Quando a luz acaba, o tempo pára, os monstros
   ficam gelados no sítio, e só se volta à luta depois de acender a espada
   com respostas certas. Quem acende a espada volta mais forte: durante uns
   segundos, cada golpe atira uma onda de luz.
   - A primeira carga é pequena (40 s), para o primeiro desafio aparecer logo na
     primeira fenda e ensinar como isto funciona. Depois a espada fica cheia.
   - A partir daí, cada resposta certa em qualquer sítio do jogo também dá luz (+2 s).
   - A luz só se gasta a lutar. Contra os chefes gasta-se metade, porque eles
     já fazem perguntas, e o tempo nunca pára a meio de um chefe ou de um
     ataque à aldeia. Torneios, histórias, passeios e jogos a dois não gastam.
   - Os crescidos escolhem quanto tempo dura a luz, na pausa.
   As perguntas são as do jogo de sempre (lógica, matemática, inglês e
   cultura geral), com a dificuldade de quem está a jogar.
   ===================================================================== */
import { G, T, TAU, lim, lerp, suave } from './base.js';
import { CAM, ECRA } from './motor3.js';
import { U } from './chao.js';
import { FX, grao3 } from './efeitos3.js';
import { CENA, cena } from './cena3.js';
import { brilho } from './cinema3.js';
import { heroiV } from './vivos.js';
import { lado9, acima } from './jornada3.js';
import { estorva } from './vista.js';
import { SALTO } from './salto3.js';
import { abreClareira, fechaClareira } from './mundo3.js';
import { mede, alvo, degrau, pedeIdade, textoIdade } from './medida3.js';

const H = (x, y) => FX.H(x, y), el = id => document.getElementById(id), GUARDA = 'herdeiros-3d-luz', TEMPOS = [2, 3, 5, 0];
export const LUZ = { min: 2, poder: 0, f: null, espera: 0, avisou: 0, golpe: null, cor: '#ffd24a' };
{ const q = leCaixa(GUARDA); if (q && TEMPOS.includes(q.min)) LUZ.min = q.min; }
const cheia = () => LUZ.min * 60, primeira9 = () => Math.min(cheia(), 40), falta = () => (J && J.luz3 ? lim(J.luz3.t, 0, cheia()) : primeira9());
export const fraLuz = () => (LUZ.min > 0 ? falta() / cheia() : 1);
const estrada = () => !!(window.ESTRADA3 && ESTRADA3.EST.on);

/* ---------- Quando é que a luz conta ---------- */
const sitioDeLuta = () => !!(M && !DOIS && !(REDE && REDE.sala) && !M.academia && !M.lugar && !M.mem && !M.cela && !M.peleja && !M.multi && !M.pista && M.i !== CORACAO);
export const haLuz = () => !!(LUZ.min > 0 && J && J.feitos && J.feitos.treino && J.espada && estado === 'jogo' && sitioDeLuta() && !(M.ataque9 && M.ataque9.chegada));
/* quanto se gasta por segundo: 1 numa luta, metade contra um chefe (que já faz perguntas), 0 a passear */
const gasto = () => (M.ataque9 && M.ataque9.ganha9 !== undefined ? 0 /* esta luta já foi ganha a pensar */ : (M.desafio && M.desafio.tipo !== 'onda') || M.paraT > 0 || M.parado ? 0 : M.chefe ? 0.5 : emLuta() ? 1 : 0), emLuta = () => M.monstros.some(m => m.alerta && !m.morto && !m.amigo && !m.aliado && !m.dorme && !m.treino && Math.hypot(m.x - M.luis.x, m.y - M.luis.y) < 430);
const podeParar = () => !M.raide && !M.desafio && !M.anel && !M.chefe && !M.fim && !M.parado && !conversa && !enigma && el('fundo').hidden && !CENA.on && !estrada() && !fecho && M.luis.vida > 0 && !(M.luis.dragao > 0) && !(M.luis.gigante > 0) && !(SALTO.y > 0);
function maisLuz(s) { if (!haLuz() || LUZ.f || !J.luz3 || !J.luz3.n) return; const a = falta(); J.luz3.t = Math.min(cheia(), a + s); if (J.luz3.t > 30) LUZ.avisou = 0; if (J.luz3.t - a > 1) sobeLuz(`+${s} s`); }
{ const a0 = acertou; acertou = (h, x, y) => { a0(h, x, y); maisLuz(2); }; }

/* ---------- O que ele já sabe: só para os crescidos verem ---------- */
{ const f0 = afina; afina = (h, certo) => { f0(h, certo); if (DOIS || !J) return; const s = J.sabe3 || (J.sabe3 = {}), q = s[h] || (s[h] = [0, 0]); q[certo ? 0 : 1]++; }; }

/* ---------- As perguntas ---------- */
const TIPO_DE = { matematica: 'contas', ingles: 'palavras', cultura: 'mundo', logica: 'padrao' };
function perguntaDe(h, erros, usadas) {
  let q = null; const er = Math.min(3, erros); if (M.i >= 1 && Math.random() < 0.6) { try { q = cristalF(M.i, h, er, usadas); } catch (x) { q = null; } } if (q && (!q.txt || !q.opcoes || q.opcoes.length < 2 || String(q.txt).length > 46)) q = null;
  if (!q) q = h === 'matematica' ? conta(Math.max(0, grauConta() - er)) : h === 'ingles' ? (J.fechadas < 1 ? perguntaNatEn : perguntaPalavra)(usadas, grauH('ingles') + jeito('ingles') - er) : h === 'cultura' ? perguntaMundo(usadas, grauH('cultura') + jeito('cultura') - er) : perguntaPadrao(Math.max(0, grauH('logica') + jeito('logica') - er));
  /* depois de um engano há menos cristais por onde escolher */
  const tira = Math.min(er, q.opcoes.length - 2); if (tira > 0) { const maus = baralha(q.opcoes.filter(o => o !== q.certa)).slice(tira); q = { ...q, opcoes: baralha([q.certa, ...maus]) }; } return q;
}
/* começa-se pela matéria em que ele está mais atrás; as outras vêm à sorte */
function escolheMaterias() { /* quem ainda não lê, e joga sem a voz, só tem números e figuras */ if (J.idade3 && J.idade3 < 7 && !Voz.auto) return ['matematica', 'logica', 'matematica']; const l = ['logica', 'matematica', 'ingles', 'cultura'], a = l.slice().sort((x, y) => (J.xp[x] || 0) - (J.xp[y] || 0) || Math.random() - 0.5); return [a[0], ...baralha(a.slice(1)).slice(0, 2)]; }

/* ---------- 1. O tempo pára ---------- */
const PRENDE = ['cristais', 'memoria', 'cristais', 'pedras'], RAIO = 146;
/* o melhor sítio ali ao pé: chão livre à volta e nenhuma casa por cima das pedras; e de que lado se vê melhor */
function centro9(foge) {
  const L = M.luis, duro = M.obst.filter(o => !/^(arvore|grande|medio|orla)$/.test(o.tipo)), livreD = (x, y, r) => Math.hypot(x, y) <= bordaEm(M, Math.atan2(y, x)) - r && duro.every(o => Math.hypot(o.x - x, o.y - y) > o.r + r), nota = (x, y) => { if (!livreD(x, y, 20) || (M.muro && separados({ x, y }, L)) || Math.hypot(x, y) > bordaEm(M, Math.atan2(y, x)) - 60) return 1e9; let c = Math.hypot(x - L.x, y - L.y) / 130; if (foge && Math.hypot(foge.x - x, foge.y - y) < 230) c += 30; /* a muralha nunca pode ficar no meio do anel: quem está de um lado não chega às pedras do outro */ if (temMuro()) { const d = Math.abs(muroEm(x, y).d); if (d < 175) c += (175 - d) / 6; } for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; if (!livreD(x + Math.cos(a) * 106, y + Math.sin(a) * 98, 13)) c += 1.8; for (const r of [38, 74]) if (!livreD(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.92, 12)) c += 1.3; } for (const p of M.predios || []) { const d = Math.hypot(p.x - x, p.y - y); if (d < 215) c += (215 - d) / 26; } if (M.fonte) { const d = Math.hypot(M.fonte.x - x, M.fonte.y - y); if (d < 175) c += (175 - d) / 28; } for (const q of [...M.brechas, ...M.pedras]) if (Math.hypot(q.x - x, q.y - y) < 130) c += 1.5; for (const o of M.obst || []) if (o.r > 16) { const d = Math.hypot(o.x - x, o.y - y); if (d < o.r + 118) c += duro.includes(o) ? 1 : 0.25; } return c; };
  let m = { x: L.x, y: L.y }, b = Math.min(nota(L.x, L.y), 60); for (let r = 45; r <= 420; r += 38) for (let k = 0; k < 14; k++) { const a = k / 14 * TAU + r, x = L.x + Math.cos(a) * r, y = L.y + Math.sin(a) * r, c = nota(x, y); if (c < b - 0.4) { b = c; m = { x, y }; } } return m;
}
/* de que lado se filma o herói sem nada à frente: casas, fontes, árvores e monstros contam */
function rumoCena(L, longe, foge) { let m = CAM.yaw, b = 1e9; const coisas = [...(M.predios || []).map(p => [p.x, p.y, 78]), ...(M.fonte ? [[M.fonte.x, M.fonte.y, 34]] : []), ...M.brechas.concat(M.pedras).map(q => [q.x, q.y, 26]), ...(M.gente || []).map(q => [q.x, q.y, 16])]; for (let i = 0; i < 16; i++) { const k = i * TAU / 16, a = CAM.yaw + k, dv = Math.min(k, TAU - k), sx = Math.sin(a), cz = Math.cos(a); let v = dv * 6 + estorva(L.x + sx * longe, L.y + cz * longe, L.x, L.y, foge); for (const [x, y, r] of coisas) { const dx = x - L.x, dy = y - L.y, f = lim(dx * sx + dy * cz, 12, longe + 14), d = Math.hypot(dx - sx * f, dy - cz * f); if (d < r + 24) v += (r + 24 - d) * 1.5; } if (v < b) { b = v; m = a; } } return m; }
function rumo9(c) { let m = CAM.yaw, b = 1e9; for (const k of [0, 0.5, -0.5, 1, -1, 1.6, -1.6, 2.4, -2.4, Math.PI]) { const a = CAM.yaw + k, sx = Math.sin(a), cz = Math.cos(a); let v = Math.abs(k) * 7; for (const l of [-70, 0, 70]) v += estorva(c.x + sx * 260 + cz * l, c.y + cz * 260 - sx * l, c.x + cz * l, c.y - sx * l, []); for (const p of M.predios || []) { const dx = p.x - c.x, dy = p.y - c.y, f = dx * sx + dy * cz, d = Math.abs(dx * cz - dy * sx); if (f > -40 && f < 330 && d < 150) v += (150 - d) * 0.5; } if (v < b) { b = v; m = a; } } return m; }
/* passou muito tempo sem se resolver nada (75 s): talvez haja qualquer coisa no caminho. Muda-se de sítio, e a pergunta fica mais fácil */
function mudaSitio(F) { const velho = F.c; fechaClareira(0); M.desafio = null; M.anel = null; M.objs = []; el('luzR').hidden = true; M.luis.x = velho.x; M.luis.y = velho.y; F.c = centro9(velho); F.mudou = (F.mudou || 0) + 1; if (F.mudou > 1 && F.tipo !== 'cristais') { F.tipo = 'cristais'; F.certas = 0; } comecaPuzzle(F); if (M.desafio) M.desafio.errou = Math.min(3, F.mudou); }
export function paraTempo(tipo) {
  const c = centro9(), n = J.luz3 ? J.luz3.n || 0 : 0; LUZ.arma0 = LUZ.arma0 || J.arma; if (J.espada) J.arma = 'espada'; /* quem acende a luz é a espada do pai: a outra arma volta depois */ LUZ.f = { M, fase: 'para', t: 0, n9: n, c, r: RAIO, tipo: tipo || PRENDE[n % PRENDE.length], certas: 0, quer: 3, mats: escolheMaterias(), usadas: [], de: { x: M.luis.x, y: M.luis.y } }; largaTudo(); calaDica(); if (window.RITMO3) RITMO3.cala9();
  M.parado = 'luz'; M.paraT = 9; M.tiros = M.tiros.filter(b => b.bem); M.marcas = []; M.ondas = []; M.meteoros = []; const L = M.luis; L.golpe = null; L.esq = null; L.vx = L.vy = 0; Som.toca('p_tempo'); Som.musica('enigma'); treme(8); G.camara && clareia(0.8, '#9ad8ff'); veu9(1); banda9('Your sword went out!', 'Time stopped', 'Answer to light it again!', 'Answer to light it again!'); for (let i = 0; i < 30; i++) { const a = Math.random() * TAU; FX.grao.push({ x: L.x * U, y: H(L.x, L.y) + 1, z: L.y * U, vx: Math.cos(a) * 3.4, vy: 0.4 + Math.random() * 1.4, vz: Math.sin(a) * 3.4, t: 0, d: 0.9, r: 0.07, c: i % 2 ? '#9ad8ff' : '#ffffff', p: 1 }); }
}
/* ---------- 2. O desafio ---------- */
function comecaPuzzle(F) {
  const c = F.c, L = M.luis; F.fase = 'puzzle'; F.t = 0; L.x = c.x; L.y = c.y; CAM.yaw = rumo9(c); abreClareira(c.x, c.y, F.r, CAM.yaw); for (const m of M.monstros) { const d = Math.hypot(m.x - c.x, m.y - c.y) || 1; if (d < F.r + m.r + 22) { const a0 = d > 4 ? Math.atan2(m.y - c.y, m.x - c.x) : Math.random() * TAU, R9 = F.r + m.r + 26; /* fora do anel, sem sair da terra e sem passar para o outro lado da muralha */ for (let k = 0; k < 17; k++) { const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.39, x = c.x + Math.cos(a) * R9, y = c.y + Math.sin(a) * R9; if (k === 16 || (Math.hypot(x, y) < bordaEm(M, Math.atan2(y, x)) - m.r - 8 && !(temMuro() && separados({ x, y }, c)))) { m.x = x; m.y = y; break; } } prende(M, m, m.r + 8); } m.acao = null; }
  const b = { x: c.x, y: c.y, raio: F.r, tipo: 'contas', k: -1, fechada: false, luz9: 1 }, D = M.desafio = { tipo: 'contas', b, t: 0, ronda: 0, rondas: 3, tiroT: 1e9, espera: 0.8, luz9: 1, yaw9: CAM.yaw, usadas: F.usadas, errou: 0 }; M.objs = []; M.anel = { x: c.x, y: c.y, r: F.r, oculto: 1 }; CAM.corte = 1; clareia(0.7, '#bfe4ff'); M.contexto = null; M.parado = null; Som.toca('pilar'); anel(c.x, c.y, F.r, '#ffd24a', 0.7, 14);
  if (F.tipo === 'memoria') { F.certas = 0; D.tipo = 'memoria'; F.quer = D.rondas = 2; D.n = mede() ? (alvo('logica') < 5.8 ? 2 : alvo('logica') < 8.4 ? 3 : 4) : lim(2 + grauH('logica'), 3, 5); D.seq = Array.from({ length: D.n + 3 }, () => inteiro(0, 3)); D.fase = 'mostra'; D.pos = -1; D.passoT = 1.2; for (let k = 0; k < 4; k++) M.objs.push({ tipo: 'pilar', k, ...emVolta(b, k, 4, 100, -Math.PI / 4), r: 15, brilho: 0, bate: o => bateMemoria(D, o) }); ensina9('Watch the order of the pillars closely...'); }
  else if (F.tipo === 'pedras') { F.quer = 2; D.tipo = 'ordem'; D.rondas = 1; novaOrdem(D); ensina9('Step from the smallest to the biggest!'); } else { F.quer = 3; novaPerg(D); if (!J.luz3 || !(J.luz3.n > 1)) ensina9('Hit the crystal with the right answer!'); } pinta9();
}
let meu9 = 0; const ensina9 = t => { meu9 = 1; try { dica(t, 5); } finally { meu9 = 0; } };
/* enquanto o tempo está parado, mais ninguém fala: as outras dicas e a história esperam */
{ const d0 = dica, q0 = quandoDer, u0 = umaVez; dica = (t, s) => { if (LUZ.f && !meu9) return; d0(t, s); }; umaVez = (k, t, s) => (LUZ.f ? false : u0(k, t, s)); quandoDer = (fn, v) => { if (!LUZ.f) { q0(fn, v); return; } const vai = () => { if (LUZ.f) { setTimeout(vai, 400); return; } q0(fn, v); }; setTimeout(vai, 400); }; }
/* o que se diz depois de um engano: uma conta lê-se toda («6 × 3 = 18»); numa pergunta com palavras, primeiro a pergunta e depois a resposta certa (juntas não tinham gravação) */
export const leCerta = (q, onde) => { const t = contaTxt(q); return /[=,] \?$/.test(t) ? [{ t: comResposta(q), el: onde }] : [{ t: t.replace(/ (in English|in Portuguese)$/, '. $1'), el: onde }, { t: String(q.certa), el: onde, en: inglesasV(q.opcoes.map(String)), p: 240 }]; };
export const comResposta = q => { const t = contaTxt(q), c = String(q.certa); return /[=,] \?$/.test(t) ? t.replace(/\?$/, c) : t.replace(/\?$/, '') + ': ' + c; };
function novaPerg(d) {
  const F = LUZ.f; if (!F || M.desafio !== d) return; const h = F.mats[F.certas % F.mats.length]; d.tipo = TIPO_DE[h]; d.hab9 = h; d.q = perguntaDe(h, d.errou, F.usadas); d.espera = 0.35; const n = d.q.opcoes.length; F.gira = Math.atan2(-Math.cos(CAM.yaw), -Math.sin(CAM.yaw));
  M.objs = d.q.opcoes.map((v, k) => ({ tipo: 'cristal', valor: v, ...emVolta(d.b, k, n, 104, F.gira - Math.PI / 4), r: 17, t: 0, sobe9: 0, bate: o => {
    if (d.espera > 0 || d.q === null || o.morto9) return; const certa = o.valor === d.q.certa; if (certa) { M.objs = []; F.certas++; d.ronda = F.certas; acertou(h, o.x, o.y); diz('certo', { x: o.x, y: o.y, n: F.certas }); voaLuz(o); d.errou = Math.max(0, d.errou - 1); d.q = null; pinta9(); if (F.certas >= F.quer) acende(F); else setTimeoutJogo(0.85, () => novaPerg(d)); }
    else { d.errou = Math.min(3, d.errou + 1); afina(h, false); diz('errado', { x: o.x, y: o.y }); o.morto9 = 1; M.objs = M.objs.filter(q => q.valor === d.q.certa); for (const q of M.objs) q.ouro9 = 1; d.espera = 9; const r9 = el('luzR'), m9 = M; r9.textContent = comResposta(d.q); r9.hidden = false; let lida = !Voz.auto; if (Voz.auto) lerV(leCerta(d.q, r9), { peso: 2 }).then(() => { lida = true; }); const segue9 = v => { if (M !== m9 || M.desafio !== d) { r9.hidden = true; return; } if (!lida && v < 12) { setTimeoutJogo(0.3, () => segue9(v + 1)); return; } r9.hidden = true; M.objs = []; d.q = null; setTimeoutJogo(0.35, () => novaPerg(d)); }; setTimeoutJogo(2.1, () => segue9(0)); }
  } }));
}
/* as pedras de pisar e os pilares usam o motor das fendas; aqui só se muda de onde vêm os números e o que acontece no fim */
{ const o0 = novaOrdem, s0 = novaSoma, a0 = acabaDesafio, f0 = fereLuis;
  novaOrdem = d => { if (!d.luz9) { o0(d); return; } const g = mede() ? degrau('matematica') : lim(grauH('matematica') + jeito('matematica') - (d.errou || 0), 0, 4), n = g > 1 ? 5 : 4, max = [12, 30, 60, 100, 200][g], vs = new Set(); while (vs.size < n) vs.add(inteiro(1, max)); const l = [...vs]; d.certas = l.slice().sort((a, b) => a - b); d.pos = 0; d.pisa = null; M.objs = l.map((v, k) => ({ tipo: 'placa', valor: v, txt: String(v), ...emVolta(d.b, k, n, 104), r: 24 })); };
  novaSoma = d => { if (!d.luz9) { s0(d); return; } const g = mede() ? degrau('matematica') : lim(grauH('matematica') + jeito('matematica'), 0, 4), n = 5, max = [6, 10, 15, 25, 40][g], vs = new Set(); while (vs.size < n) vs.add(inteiro(1, max)); const l = [...vs], k = g > 2 ? 3 : 2; d.alvo = baralha(l).slice(0, k).reduce((a, b) => a + b, 0); d.soma = 0; d.pisa = null; M.objs = l.map((v, j) => ({ tipo: 'placa', valor: v, txt: String(v), ...emVolta(d.b, j, n, 106), r: 24 })); /* a pedra onde ele já está em pé não conta sozinha */ d.pisa = M.objs.find(o => Math.hypot(o.x - M.luis.x, (o.y - M.luis.y) * 1.2) < o.r) || null; };
  acabaDesafio = () => { const d = M.desafio, F = LUZ.f; if (!d || !d.luz9) { a0(); return; } if (!F) { M.desafio = null; M.anel = null; M.objs = []; return; }
    acertou(d.tipo === 'memoria' ? 'logica' : 'matematica', d.b.x, d.b.y); F.certas = d.tipo === 'memoria' ? 2 : F.certas + 1; pinta9(); for (const o of M.objs) voaLuz(o); if (F.certas >= F.quer) { acende(F); return; } d.ronda = 0; M.objs = []; d.espera = 1.1; setTimeoutJogo(0.8, () => { if (M.desafio === d) { /* aos 5 anos ainda não se juntam duas pedras de cabeça: repete-se a ordem */ if (mede() && degrau('matematica') < 1) { novaOrdem(d); d.espera = 0.3; return; } novaSoma(d); d.tipo = 'soma'; d.rondas = 1; d.espera = 0.3; ensina9('Step on the stones that make the right total!'); } }); };
  fereLuis = (dano, m, emp) => (LUZ.f ? false : f0(dano, m, emp)); }

/* ---------- 3. A espada acende ---------- */
const voa9 = []; function voaLuz(o) { voa9.push({ x: o.x * U, y: H(o.x, o.y) + 1.1, z: o.y * U, t: 0 }); }
function acende(F) {
  const m9 = M, L = M.luis; F.fase = 'acende'; F.t = 0; if (M.desafio) M.desafio.fase = 'fim'; if (!J.luz3) J.luz3 = {}; J.luz3.t = cheia(); J.luz3.n = (J.luz3.n || 0) + 1; LUZ.avisou = 0; guardaSe(); M.objs = []; M.contexto = null; calaDica(); el('luzR').hidden = true;
  const fim = () => { banda9(null); veu9(0); LUZ.f = null; fechaClareira(); if (M !== m9) return; M.desafio = null; M.anel = null; M.objs = []; M.paraT = 0; LUZ.poder = 14; L.vida = Math.min(vidaMax(), L.vida + vidaMax() * 0.25); Som.musica(musicaDaqui()); Som.toca('grande'); treme(12); clareia(0.9, '#fff3c0'); M.ondas.push({ x: L.x, y: L.y, r: 10, vel: 460, max: 330, bem: true, frio: 0, foram: new Set() }); for (let r = 1; r < 4; r++) anel(L.x, L.y, 110 * r, '#ffd24a', 0.45 + r * 0.12, 14); faiscas(L.x, L.y - 20, 40, ['#ffd24a', '#ffffff', '#fff3c0'], 420, 7); };
  setTimeoutJogo(0.7, () => { if (M !== m9 || LUZ.f !== F) return; M.desafio = null; M.anel = null; cenaAcende(fim); });
}
function cenaAcende(fim) {
  const L = M.luis, x = L.x * U, z = L.y * U, y = H(L.x, L.y), al = ECRA.alto ? 1.15 : 1, perto9 = M.monstros.filter(m => !m.morto && Math.hypot(m.x - L.x, m.y - L.y) < 330), a = rumoCena(L, 3.2 * al / U, perto9); L.dx = Math.sin(a); L.dy = Math.cos(a); banda9(null); veu9(0);
  const f1 = (s, f) => { const q = a + s * lerp(0.75, 0.15, suave(f)), r = lerp(2.5, 2.9, f) * al; return acima([x + Math.sin(q) * r, y + lerp(0.6, 0.85, f), z + Math.cos(q) * r], 0.35); }, f2 = (s, f) => { const q = a + s * lerp(-0.3, -0.62, suave(f)), r = lerp(2.7, 3.15, f) * al; return acima([x + Math.sin(q) * r, y + lerp(1.0, 1.5, f), z + Math.cos(q) * r], 0.35); }, l1 = lado9(x, z, (s, f) => (f < 0.5 ? f1(s, f * 2) : f2(s, f * 2 - 1)), perto9);
  const feixe = (f, forte, t) => { for (let i = 0; i < 7; i++) brilho(x, y + 2.1 + i * 1.5, z, (0.75 + Math.sin(t * 11 + i) * 0.08) * forte, i % 2 ? '#ffe9a0' : '#ffc83a', 0.3 * forte, 1.7 * forte); brilho(x, y + 1.9, z, 2.1 * forte, '#ffdc7a', 0.55 * forte); };
  cena([
    { s: 1.5, corta: 1, de: f => f1(l1, f), para: f => [x, y + lerp(1.1, 1.5, f), z], fov: 60, r: 1.1, som: 'p_sopro', heroi: () => ({ levanta: 1, humor: 'forte' }), passa: (f, dt) => { for (let i = 0; i < 2; i++) if (Math.random() < dt * 40) { const q = Math.random() * TAU, r = 1.6 + Math.random(); grao3(x + Math.cos(q) * r, y + 0.3 + Math.random() * 1.6, z + Math.sin(q) * r, 1.6, 0.55, 0.07, i ? '#ffffff' : '#ffd24a', -1); } }, pinta: (f, t) => feixe(f, f * 0.8, t) },
    { s: 2.0, corta: 1, faz: () => { Som.toca('evolui'); treme(10); clareia(0.75, '#fff3c0'); for (let i = 0; i < 44; i++) { const q = i / 44 * TAU; FX.grao.push({ x, y: y + 1.8, z, vx: Math.cos(q) * (2.4 + Math.random() * 2.6), vy: 0.6 + Math.random() * 2.4, vz: Math.sin(q) * (2.4 + Math.random() * 2.6), t: 0, d: 0.9, r: 0.06 + Math.random() * 0.04, c: i % 3 ? '#ffd24a' : '#ffffff', p: 4 }); } }, de: f => f2(l1, f), para: () => [x, y + 1.3, z], fov: 64, r: 1.1, tit: 'Your sword is lit!', sub: `+${LUZ.min} minutes of fighting!`, heroi: () => ({ levanta: 1, humor: 'feliz' }), pinta: (f, t) => { feixe(f, 1 - f * 0.35, t); if (f < 0.5) { const r = f / 0.5 * 5.2; FX.F.sopa.arco(x, y + 0.08, z, Math.max(0, r - 0.5), r, 0, 0, TAU, 0, '#ffe9a0', 0.1, 0.95 * (1 - f / 0.5), 40); } } },
  ], { corte: 1, fim });
}

/* um torneio que acaba no mesmo instante em que se sai de lá não pode partir o jogo */
{ const p0 = REACOES_V.pelejaFim; if (p0) REACOES_V.pelejaFim = ev => { if (M && M.peleja) p0(ev); }; }

/* ---------- A cada passo ---------- */
/* nenhuma peça fica atrás de uma árvore ou de uma casa: escorrega para o meio até haver sítio para lá chegar */
function arruma9(F) { const c = F.c, passa = (x, y) => livre(M, x, y, 15) && !(temMuro() && separados({ x, y }, c)), chega = (x, y) => { for (let k = 0.15; k < 1; k += 0.17) if (!passa(c.x + (x - c.x) * k, c.y + (y - c.y) * k)) return false; return passa(x, y); }; for (const o of M.objs) { if (o.arr9) continue; o.arr9 = 1; if (chega(o.x, o.y)) continue; const a0 = Math.atan2(o.y - c.y, o.x - c.x), r0 = Math.hypot(o.x - c.x, o.y - c.y); let m = null, b = 1e9; for (let r = r0; r > 44; r -= 8) for (const g of [0, 0.14, -0.14, 0.28, -0.28]) { const x = c.x + Math.cos(a0 + g) * r, y = c.y + Math.sin(a0 + g) * r, v = r0 - r + Math.abs(g) * 60 + (chega(x, y) ? 0 : 400); if (v < b && !M.objs.some(q => q !== o && Math.hypot(q.x - x, q.y - y) < 46)) { b = v; m = { x, y }; } } if (m) { o.x = m.x; o.y = m.y; } } }
export function passaLuz(dt) {
  for (const q of voa9) q.t += dt / 0.7; while (voa9.length && voa9[0].t >= 1) { voa9.shift(); Som.toca('tlim'); }
  if (!J || !M || estado !== 'jogo') { if (LUZ.f) larga9(); return; } const F = LUZ.f; if (F && F.M !== M) { larga9(); return; } if (pausado) return;
  if (F) { F.t += dt; M.paraT = 9; if (F.fase === 'para') { if (F.t > (F.n9 ? 1.5 : 2.2) && !(Voz.auto && Voz.aLer === 2 && F.t < 6)) { /* primeiro ouve-se o que é para fazer */ comecaPuzzle(F); arruma9(F); } } else if (F.fase === 'puzzle') { const D = M.desafio; if (!D || !D.luz9) { if (!CENA.on) larga9(); } else { if (M.objs.some(o => !o.arr9)) arruma9(F); if (D.tipo === 'memoria' && D.ronda > F.certas) { F.certas = D.ronda; pinta9(); } const s = [F.certas, D.tipo, D.pos, D.ronda, D.soma, D.q ? D.q.txt : ''].join(); if (s !== F.sinal) { F.sinal = s; F.quieto = 0; } else if ((F.quieto = (F.quieto || 0) + dt) > 75) { F.quieto = 0; mudaSitio(F); } } } return; }
  if (LUZ.poder > 0) { LUZ.poder -= dt; if (LUZ.poder <= 0) armaDeVolta(); const L = M.luis; if (L.golpe && L.golpe !== LUZ.golpe) { LUZ.golpe = L.golpe; const n = Math.hypot(L.dx, L.dy) || 1; if (!M.parado) M.tiros.push({ x: L.x + L.dx / n * 24, y: L.y + L.dy / n * 24 - 8, vx: L.dx / n * 470, vy: L.dy / n * 470, r: 26, bala: 'luzE', bem: true, arma: true, mult: 0.8, vida: 0.62, t: 0, vai: 0.62, volta: false, fura: true, frio: 0, raio: 0, el: null, segue: false, foram: new Set() }); } }
  if (!haLuz()) return; if (!J.luz3) J.luz3 = { t: primeira9(), n: 0 }; if (J.luz3.t > cheia()) J.luz3.t = cheia(); if (J.luz3.t > 0 && gasto()) { J.luz3.t = Math.max(0, J.luz3.t - dt * gasto()); if (J.luz3.t < 25 && !LUZ.avisou) { LUZ.avisou = 1; letreiro('Your sword\'s light is running out!', M.luis.x, M.luis.y - 118, '#ffe27a', 24, 2.2); Som.toca('alerta'); } }
  if (J.luz3.t <= 0 && podeParar() && (M.i >= 0 || emLuta())) { if ((LUZ.espera += dt) > 0.2) { LUZ.espera = 0; paraTempo(); } } else LUZ.espera = 0;
}
const armaDeVolta = () => { if (LUZ.arma0 && J && J.arma === 'espada' && (J.armas || []).concat('espada').includes(LUZ.arma0)) J.arma = LUZ.arma0; LUZ.arma0 = null; };
/* o jogo guardado fica sempre com a arma que ele escolheu */
{ const g0 = guarda; guarda = () => { const a = J && J.arma, troca = LUZ.arma0 && J && a === 'espada'; if (troca) J.arma = LUZ.arma0; try { g0(); } finally { if (troca) J.arma = a; } }; }
function larga9() { const F = LUZ.f; if (F && F.fase !== 'acende') LUZ.largou = [F.tipo, F.fase, F.M === M ? 'same place' : 'changed place', estado, M && M.parado, M && M.desafio && M.desafio.tipo, F.t | 0]; if (!(LUZ.poder > 0)) armaDeVolta(); LUZ.f = null; if (F) fechaClareira(); banda9(null); veu9(0); if (el('luzR')) el('luzR').hidden = true; if (M && F && F.M === M) { if (M.parado === 'luz') M.parado = null; if (M.desafio && M.desafio.luz9) { M.desafio = null; M.anel = null; M.objs = []; } M.paraT = 0; } }

/* ---------- O que se vê no mundo ---------- */
const P9 = new T.Vector3(), corA = new T.Color('#767c8c'), corB = new T.Color('#ffd24a'), corQ = new T.Color();
/* a cor do rasto da espada: dourado com luz, cinzento quando ela está a acabar */
export const corLuz = normal => { if (!haLuz() && !(LUZ.poder > 0)) return normal; if (LUZ.poder > 0) return '#ffd24a'; const f = fraLuz(); return '#' + corQ.copy(corA).lerp(corB, f < 0.15 ? f / 0.15 * 0.4 : 0.4 + 0.6 * f).getHexString(); };
FX.pintaLuz = pintaLuz; export function pintaLuz(t) {
  if (!M || estado !== 'jogo') return; const v = heroiV(), F = LUZ.f, L = M.luis, forte = LUZ.poder > 0 ? 1 : 0, f = F ? (F.certas / F.quer) * 0.8 : fraLuz(); for (const q of voa9) { const k = suave(lim(q.t, 0, 1)), x = lerp(q.x, L.x * U, k), z = lerp(q.z, L.y * U, k), y = lerp(q.y, H(L.x, L.y) + 1.2, k) + Math.sin(k * Math.PI) * 1.3; FX.F.gota(x, y, z, 0.15, '#fff3c0'); brilho(x, y, z, 0.9, '#ffd24a', 0.8); if (Math.random() < 0.8) grao3(x, y, z, 0.2, 0.4, 0.07, '#ffd24a', 0); }
  if (F && F.fase !== 'acende') { const c = F.c, x = c.x * U, z = c.y * U, y = H(c.x, c.y), k = F.fase === 'para' ? lim((F.t - 0.7) / 0.7, 0, 1) : 1; if (k > 0) { FX.mantas.anel(FX.H, c.x, c.y, F.r * k, 11, { cor: '#ffd24a', cor2: '#fff4be', op: 0.85 }); FX.mantas.anel(FX.H, c.x, c.y, (F.r - 15) * k, 3, { cor: '#9ad8ff', cor2: '#ffffff', op: 0.6 + 0.3 * Math.sin(t * 3) }); } if (k > 0) for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * 0.25, r = F.r * U * k, q = (t * 0.5 + i * 0.37) % 1; FX.F.gota(x + Math.cos(a) * r, y + 0.1 + q * 1.4, z + Math.sin(a) * r, 0.06 * (1 - q), i % 2 ? '#9ad8ff' : '#ffffff'); }
    /* os monstros parados no tempo ficam com um véu de gelo azul */
    for (const m of M.monstros) if (!m.morto && Math.hypot(m.x - L.x, m.y - L.y) < 460) { const h = ALTURA[m.esp] * escala(m) * U; brilho(m.x * U, H(m.x, m.y) + h * 0.5 + m.alt * U, m.y * U, Math.max(0.9, h * 0.8), '#8fd0ff', 0.55); } }
  const w = v && v.b && v.b.arma_maoD; if (!w || (!haLuz() && !forte) || L.dragao > 0 || !J.espada) return; if (f < 0.04 && !forte) return; w.updateWorldMatrix(true, false); const pulsa = 1 + Math.sin(t * (forte ? 13 : 3.2)) * (forte ? 0.14 : 0.06); for (const [q, r, a] of forte ? [[0.45, 0.5, 0.8], [0.85, 0.6, 0.95], [1.2, 0.5, 0.9]] : [[0.5, 0.3, 0.42], [0.95, 0.36, 0.5]]) { P9.set(0, q, 0).applyMatrix4(w.matrixWorld); brilho(P9.x, P9.y, P9.z, r * pulsa * (forte ? 1 : 0.6 + 0.5 * f), forte ? '#fff0b0' : LUZ.cor, a * (forte ? 1 : f)); if (forte && Math.random() < 0.35) grao3(P9.x, P9.y, P9.z, 0.4, 0.35, 0.06, '#ffd24a', -0.4); }
}
/* a onda de luz que sai de cada golpe, com a espada acabada de acender (coisas3.js, bala3) */
FX.ondaE = ondaE; FX.corLuz = corLuz; export function ondaE(b, x, y, z) { const an = Math.atan2(b.vy, b.vx), v = lim(b.vida * 6, 0, 1), c = Math.cos(an), s = Math.sin(an), S = FX.F.sopa; S.arco(x - c * 0.95, y + 0.1, z - s * 0.95, 0.7, 1.3, an, -1.0, 1.0, 0.12, '#ffd24a', 0.1 * v, 0.95 * v, 20); S.arco(x - c * 0.95, y + 0.11, z - s * 0.95, 1.02, 1.28, an, -0.9, 0.9, 0.12, '#ffffff', 0.15 * v, v, 20); brilho(x, y + 0.1, z, 1.3, '#ffd24a', 0.55 * v); if (Math.random() < 0.8) grao3(x + (Math.random() - 0.5) * 0.9, y, z + (Math.random() - 0.5) * 0.9, 0.4, 0.3, 0.07, '#ffe9a0'); }

/* ---------- O que se vê no ecrã ---------- */
const veuE = document.createElement('div'); veuE.id = 'tempo9'; veuE.setAttribute('aria-hidden', 'true'); el('mundo3').after(veuE); const veu9 = on => veuE.classList.toggle('ve', !!on);
const bandaE = document.createElement('div'); bandaE.id = 'luz9'; bandaE.hidden = true; bandaE.innerHTML = '<small></small><b></b><i></i><p></p>'; el('hud').append(bandaE); const rE = document.createElement('div'); rE.id = 'luzR'; rE.hidden = true; rE.setAttribute('role', 'status'); el('hud').append(rE);
/* por baixo da pergunta, em qualquer ecrã */
function ondePips() { const p = el('pergunta'), r = p.getBoundingClientRect(), h = p.hidden ? 0 : r.height; if (p.hidden) { p.style.visibility = 'hidden'; p.hidden = false; } const q = p.getBoundingClientRect(), k = bandaE.offsetParent ? bandaE.offsetParent.getBoundingClientRect() : { left: 0, top: 0 }; if (!h) { p.hidden = true; p.style.visibility = ''; } bandaE.style.top = Math.round((h ? q.bottom + 9 : q.top) - k.top) + 'px'; bandaE.style.left = Math.round(Math.max(q.left + q.width / 2, bandaE.offsetWidth / 2 + 12) - k.left) + 'px'; }
function banda9(b, s, oque) { document.body.classList.remove('comluz9'); bandaE.style.top = bandaE.style.left = ''; if (!b) { bandaE.hidden = true; return; } bandaE.hidden = false; bandaE.className = 'grande9'; bandaE.querySelector('b').textContent = b; bandaE.querySelector('small').textContent = s || ''; bandaE.querySelector('i').innerHTML = ''; bandaE.querySelector('p').textContent = oque || ''; if (Voz.auto) lerV([{ t: b, el: bandaE.querySelector('b') }, ...(oque ? [{ t: oque, el: bandaE.querySelector('p') }] : [])], { peso: 2 }); }
/* os sinais de quantas já estão certas */
function pinta9() { const F = LUZ.f; if (!F) return; bandaE.hidden = false; bandaE.className = 'pips9'; document.body.classList.add('comluz9'); bandaE.querySelector('b').textContent = 'Light your sword'; bandaE.querySelector('small').textContent = bandaE.querySelector('p').textContent = ''; bandaE.querySelector('i').innerHTML = Array.from({ length: F.quer }, (_, k) => `<u class="${k < F.certas ? 'on' : ''}"></u>`).join(''); }
const bt = el('bAtaca'), seg = document.createElement('em'); seg.id = 'luzS'; seg.hidden = true; bt.append(seg); let vist = '', tq = 0; function sobeLuz(t) { const q = document.createElement('div'); q.className = 'maisluz'; q.textContent = t; bt.parentNode.append(q); setTimeout(() => q.remove(), 1500); }
{ const p0 = painel; painel = () => { p0(); if (LUZ.f && LUZ.f.fase === 'puzzle' && !bandaE.hidden && (tq = (tq + 1) % 6) === 0) ondePips(); const on = haLuz() || !!LUZ.f || LUZ.poder > 0, f = LUZ.f ? LUZ.f.certas / LUZ.f.quer : fraLuz(), s = falta(), txt = on ? `${Math.round(f * 100)}|${!LUZ.f && s < 25 ? Math.ceil(s) : ''}|${LUZ.poder > 0 ? 1 : 0}` : ''; if (txt === vist) return; vist = txt; bt.classList.toggle('comluz', on); bt.classList.toggle('poucaluz', on && !LUZ.f && s < 25); bt.classList.toggle('muitaluz', LUZ.poder > 0); bt.style.setProperty('--luz', f.toFixed(3)); seg.hidden = !(on && !LUZ.f && s < 25); seg.textContent = seg.hidden ? '' : Math.ceil(s); }; }

/* ---------- Na pausa: para os crescidos ---------- */
const NOME = m => (m ? `${m} minutes` : 'No limit'), MATS = [['matematica', 'Maths'], ['logica', 'Logic'], ['ingles', 'Portuguese'], ['cultura', 'World knowledge']];
function cartaLuz(volta) {
  const s = J && J.sabe3 || {}, l = MATS.map(([h, n]) => { const q = s[h] || [0, 0]; return `<div>${n}<b>${q[0] + q[1] ? `${q[0]} of ${q[0] + q[1]}` : '–'}</b></div>`; }).join('');
  abre({ titulo: 'Fighting time', corpo: `<p>Your sword uses up light when you fight. When the light runs out, you solve challenges to get back to the fight.</p><div class="conta conta4">${l}</div><p>Right answers so far.</p>`, botoes: [...TEMPOS.map(m => [NOME(m) + (m === LUZ.min ? ' ✓' : ''), () => { const menos = m && (!LUZ.min || m <= LUZ.min); fecha(); if (menos) poe9(m, volta); else crescido9(m, volta); }, (m === LUZ.min ? '' : 'outro ') + 'meio longoB']), [textoIdade(), () => { fecha(); pedeIdade(() => cartaLuz(volta), { mudar: 1 }); }, 'outro meio longoB'], ['Back', () => { fecha(); volta(); }, 'outro meio longoB']] });
}
/* escolher o mesmo tempo, ou menos, não enche a espada: isso só se faz a resolver */
function poe9(m, volta) { const antes = LUZ.min, t = falta(); LUZ.min = m; poeCaixa(GUARDA, { min: m }); if (J) J.luz3 = { t: antes && m && m <= antes ? Math.min(t, m * 60) : m * 60, n: J.luz3 ? J.luz3.n || 0 : 0 }; vist = ''; Som.toca('certo'); cartaLuz(volta); }
/* mais tempo de luta é coisa para os crescidos decidirem */
function crescido9(m, volta) {
  const a = inteiro(13, 19), b = inteiro(6, 9), c = a * b; abre({ titulo: 'Grown-ups only', corpo: `<p>To give more fighting time, a grown-up does this sum:</p><p class="premio">${a} × ${b}</p><input id="luzC" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Result">`, botoes: [['Confirm', () => { const v = +el('luzC').value; if (v === c) { fecha(); poe9(m, volta); } else { Som.toca('nao'); el('luzC').value = ''; el('luzC').focus(); } }], ['Back', () => { fecha(); cartaLuz(volta); }, 'outro']] });
}
const botao = volta => [`Fighting time: ${LUZ.min ? LUZ.min + ' min' : 'no limit'}`, () => { Som.toca('toque'); fecha(); cartaLuz(volta); }, 'outro'];
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(...['Champions.', 'Big button: attack. Green: jump. Boot: dodge. Round ones: your powers.', 'Your sword went out!', 'Time stopped', 'Answer to light it again!', 'Light your sword', 'Your sword is lit!', '+2 minutes of fighting!', '+3 minutes of fighting!', '+5 minutes of fighting!', 'Your sword\'s light is running out!', 'Fighting time', 'Your sword uses up light when you fight. When the light runs out, you solve challenges to get back to the fight.', 'Right answers so far.', 'Grown-ups only', 'To give more fighting time, a grown-up does this sum:', 'Confirm', '2 minutes', '3 minutes', '5 minutes', 'No limit', 'Fighting time: 2 min', 'Fighting time: 3 min', 'Fighting time: 5 min', 'Fighting time: no limit'].map(t => [t, '']));
window.LUZ3 = { LUZ, gasto, haLuz, fraLuz, paraTempo, passaLuz, botao, cartaLuz, maisLuz, falta };
