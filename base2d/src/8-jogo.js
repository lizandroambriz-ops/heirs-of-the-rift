/* =====================================================================
   8. O JOGO: ecrã, controlos, efeitos e mensagens
   ===================================================================== */
const $ = id => document.getElementById(id);
const tela = $('tela'), pincel = tela.getContext('2d', { alpha: false });
let W = 0, H = 0, DPR = 1, ESC = 1;
let estado = 'capa';                          // capa | heroi | historia | jogo | duelo | multidao | epilogo
let relogio = 0, cenaT = 0, cenaN = 0, pausado = false;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const dedo = matchMedia('(pointer: coarse)').matches;

let nitidez = 2, lentos = 0;                  // se o telemóvel não acompanhar, desenha com menos pontos
function medir() {
  W = tela.clientWidth || innerWidth; H = tela.clientHeight || innerHeight; DPR = Math.min(nitidez, window.devicePixelRatio || 1);
  tela.width = Math.round(W * DPR); tela.height = Math.round(H * DPR); ESC = lim(Math.sqrt(W * H / 285000), 0.82, 2.1);
  if (estado === 'dois') medir2(); carimbos = new Map(); numeros = new Map(); azulejo = null; vinheta = null;
}
addEventListener('resize', medir);

/* ---------- Guardar ---------- */
const CHAVE = 'luis-e-as-fendas-2', CHAVE_1 = 'luis-e-as-fendas-1', CHAVE_REC = 'luis-e-as-fendas-recorde-2', CHAVE_SOM = 'luis-e-as-fendas-som';
const leCaixa = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (x) { return null; } };
const poeCaixa = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (x) { /* sem memória, joga-se na mesma */ } };
const guarda = () => { if (!DOIS) poeCaixa(CHAVE, J); };      // a dois, J é só emprestado: não se guarda
const valido = s => s && s.v >= 2 && s.v <= 5 && (s.v > 4 ? !!s.xp : typeof s.nivel === 'number') && s.feitos && s.feitos.chegada;
const carrega = s => { const n = novoLuis(); s = JSON.parse(JSON.stringify(s)); if (s.v === 2) doAntigo(s); if (s.v < 5) doNumeros(s); return poeVila(Object.assign(n, s, { v: 5, xp: Object.assign(n.xp, s.xp), obras: Object.assign(n.obras, s.obras), bens: Object.assign(n.bens, s.bens), bichos: Object.assign(n.bichos, s.bichos) }), s); };
const abreJogo = s => { const velho = s.v < 5, semMat = !velho && s.xp.matematica === undefined; J = carrega(s); J.livro = s.livro || 0; if (velho) poeEmDia(); if (semMat) parteLogica(); poeLivro(); };
/* Quem já jogava continua de onde estava: as armas e os poderes que já tinha ganho passam para a mochila */
function doAntigo(s) {
  const tem = (s.poderes || []).filter(p => PODERES[p]); s.poderes = tem; s.grau = {}; for (const p of tem) s.grau[p] = 1; s.equip = [0, 1, 2].map(k => tem[k] || null); s.arma = 'espada'; s.armas = ['espada'];
  for (const i of [0, 1, 2]) if ((s.tenentes || {})[i]) s.armas.push(ARMA_DO_TENENTE[i]); if (s.arena > 2) s.armas.push('bumerangue'); let b = 0; for (const i in s.brechas || {}) b += s.brechas[i].filter(Boolean).length; s.escolhas = Math.min(4, Math.floor(b / 3));
  if (s.fim || s.fechadas >= 4) { s.fim = false; s.fechadas = 4; s.ines = 3; s.feitos.salva = 1; } s.feitos.antigo = 1; delete s.poder; delete s.etapa;
}
const tempoTxt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- Efeitos ---------- */
const cam = { x: 0, y: 0 };
let grao = [], orbes = [], aneis = [], letreiros = [], enfs = [], rasto = [], tremor = 0, clarao = 0, corClarao = '#ffffff', dorT = 0;
let vistoX = 0, vistaV = 100, combo = 0, comboT = 0, fecho = null, duelo = null, apresenta = null, conversa = null;
const treme = v => { if (!calmo) tremor = Math.max(tremor, v); };
const clareia = (v, cor) => { clarao = calmo ? Math.min(v, 0.35) : v; corClarao = cor || '#ffffff'; };
function faiscas(x, y, n, cores, vel, tam) { for (let i = 0; i < n && grao.length < 280; i++) { const a = Math.random() * TAU, v = vel * (0.35 + Math.random() * 0.8); grao.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - vel * 0.25, vida: 0.35 + Math.random() * 0.45, r: (tam || 4) * (0.5 + Math.random() * 0.8), cor: cores[i % cores.length] }); } }
const anel = (x, y, r1, cor, vida, w) => aneis.push({ x, y, r1, cor, vida: vida || 0.5, max: vida || 0.5, w: w || 6 });
const letreiro = (txt, x, y, cor, tam, vida) => { txt = adapta(txt); if (letreiros.length > 26) letreiros.shift(); letreiros.push({ txt, x, y, cor: cor || '#ffffff', tam: tam || 20, vida: vida || 1.1, max: vida || 1.1 }); };
const CORES_BICHO = { gosma: ['#c3ea4d', '#93c22f'], cogumelo: ['#8a55b8', '#d9f27a'], javali: ['#9a5240', '#fff6e2'], tronco: ['#7d5443', '#4fa35a'], cristal: ['#a8e2fb', '#4ba3de'], morcego: ['#5a529c', '#8d86cc'], yeti: ['#ffffff', '#b9cfdf'], mamute: ['#a4604e', '#8fdcf7'], brasa: ['#ff6a1f', '#ffac2b'], raposa: ['#ff9a2e', '#ffe0a0'], diabrete: ['#e23a55', '#4a1430'], golem: ['#8c7884', '#ff7a1f'], olho: ['#fff3f0', '#12b5a6'], espectro: ['#d3f3ea', '#7dffe0'], cavaleiro: ['#a9bacb', '#ff4f93'], devorador: ['#ff2e7e', '#3a0f2e'], espelho: ['#ffffff', '#cfd8e2'], flecha: ['#5fb4e6', '#dff3fb'], polvora: ['#ff8a2a', '#c9682e'], barao: ['#2a2038', '#ffc22e'], dragaoG: ['#e2503a', '#ffd9a8'], caranguejo: ['#ff7d50', '#ffd2a8'], alforreca: ['#d98af5', '#f8e2ff'], tubarao: ['#58a0cd', '#eef6fb'], barbatana: ['#2a7396', '#ffc22e'], kraken: ['#a653cf', '#f3b6ff'], centelha: ['#ffdc3f', '#fffbe0'], aguia: ['#5b80cf', '#ffe27a'], armadura: ['#5a6fae', '#fff06a'], trovoada: ['#6a4fc0', '#ffe04a'], tita: ['#7f8fc4', '#fff06a'], besta: ['#4a2468', '#ff2e8e'], baraoS: ['#3d1466', '#c07cff'], guardiaoP: ['#c4b694', '#97896a'], vigia: ['#3a2a5c', '#ffd84a'], malakar: ['#3a2a5c', '#ff2e7e'], aluno: ['#ffffff', '#ffd84a'] };
const coresDe = m => CORES_BICHO[m.esp] || ['#d0304a', '#3b3550'];
const ALTURA = { gosma: 36, cogumelo: 61, javali: 46, tronco: 70, cristal: 46, morcego: 58, yeti: 61, mamute: 73, brasa: 48, raposa: 47, diabrete: 60, golem: 70, olho: 50, espectro: 57, cavaleiro: 68, devorador: 80, espelho: 63, faca: 58, arco: 58, bomba: 58, escudo: 58, machadao: 84, flecha: 70, polvora: 70, barao: 90, lutador: 62, dragaoG: 112, caranguejo: 44, alforreca: 57, tubarao: 61, barbatana: 96, kraken: 82, centelha: 48, aguia: 66, armadura: 80, trovoada: 71, tita: 96, besta: 114, baraoS: 90, dragaoP: 112, aluno: 64, bonecoP: 70, guardiaoP: 104, vigia: 92, espiao: 58, malakar: 90, cavaleiroN: 90, sombraM: 40, sombraG: 142 };
const escala = m => (m.pel ? (m.esp === 'guardiaoP' ? 1.14 : m.r > 21 ? 1.2 : 1.02) : m.esp === 'dragaoG' ? m.r / 30 : m.esp === 'besta' ? m.r / 34 : m.esp === 'tita' ? m.r / 27 : m.esp === 'kraken' ? m.r / 23 : m.esp === 'dragaoP' ? m.r / 34 : m.chefe || m.esp === 'devorador' ? m.r / 20 : m.gente || m.lutador || m.prova ? ({ machadao: 1.12, flecha: 1.12, polvora: 1.15, barao: 1.12, barbatana: 1.12, trovoada: 1.14, baraoS: 1.16 }[m.esp] || (m.quem === 'gigante' ? 1.3 : 1.02)) * (m.elite ? 1.2 : 1) : m.esp === 'espelho' ? 1.02 : m.r / 20);
const patamar = n => { const v = n === undefined ? meuNivel() : n; return v >= 30 ? 3 : v >= 15 ? 2 : v >= 7 ? 1 : 0; };      // a armadura cresce com o nível
const ganhas = '#a6f56b', perdes = '#ff6b5e', empatas = '#ffd84a';
const Maius = s => s[0].toUpperCase() + s.slice(1);
const nomeDe = m => m.nome || NOMES[m.esp] || 'um inimigo';

/* ---------- Mensagens ---------- */
let dicaT = 0;
const cola = s => s.replace(/(\p{L})-(?=\p{L})/gu, '$1\u2060-\u2060');      // «quer-te» fica sempre na mesma linha
const colaEm = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.data.includes('-')) w.currentNode.data = cola(w.currentNode.data); };
function dica(txt, dura) { $('dica').textContent = cola(adapta(txt)); $('dica').classList.add('ve'); dicaT = dura || 4.5; vozDica($('dica').textContent); }
const calaDica = () => { dicaT = 0; $('dica').classList.remove('ve'); };
function umaVez(k, txt, dura) { if (!J.dicas[k]) { J.dicas[k] = 1; dica(txt, dura); return true; } return false; }
/* O toque que abriu um cartão não pode carregar também no botão que apareceu debaixo do dedo */
let tocouCartao = false;
$('fundo').addEventListener('pointerdown', () => { tocouCartao = true; }, true);
$('fundo').addEventListener('click', ev => { if (!tocouCartao && ev.detail) { ev.stopPropagation(); ev.preventDefault(); } }, true);
function abre(o) {
  tocouCartao = false;
  $('cartao').innerHTML = `<h2 id="cTitulo">${adapta(o.titulo)}</h2>${adapta(o.corpo || '')}<div class="botoes"></div>`; colaEm($('cartao'));
  for (const b of $('cartao').querySelectorAll('.conta b')) if (b.textContent.length > 7) b.classList.add(b.textContent.length > 13 ? 'enorme' : 'longo'); for (const b of $('cartao').querySelectorAll('.contaG')) if (b.textContent.length > 11) b.classList.add('enorme');
  const cx = $('cartao').querySelector('.botoes');
  for (const [txt, fn, cls, off] of o.botoes || []) { const b = document.createElement('button'); b.className = 'bt ' + (cls || ''); b.textContent = adapta(txt); b.disabled = !!off; b.onclick = () => { Som.toca('toque'); fn(); }; cx.append(b); }
  $('cartao').classList.toggle('fixo', !!o.fixo); $('fundo').hidden = false; $('cartao').scrollTop = 0; $('cartao').mexeu = false; $('cartao').prepend(altifalante(() => vozCartao(true))); maisLogo(vozCartao, 160); largaTudo(); const b = cx.querySelector('button'); if (b && !dedo && !o.semFoco) b.focus({ preventScroll: true });
}
const fecha = () => { if (!$('fundo').hidden) { if (Voz.aLer === 3) Voz.para(); cartaoV.t = performance.now(); } $('fundo').hidden = true; };
const segue = () => { fecha(); pausado = false; if (M) M.parado = null; };
function pintaEm(c, fn, esc, x, y) {
  const antes = g, a = [passe, corLinha, largLinha]; g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
  g.translate(x, y); g.scale(esc, esc); g.lineJoin = 'round'; passe = 1; corLinha = TINTA; largLinha = 4; fn(); passe = 0; fn(); g = antes; [passe, corLinha, largLinha] = a;
}
const mostra = (...ids) => { for (const i of ['capa', 'heroi', 'historia', 'hud', 'duelo', 'dialogo', 'dois']) $(i).hidden = !ids.includes(i); };

/* ---------- Conversas ---------- */
function fala(linhas, depois, fundo) {
  conversa = { linhas: linhas.map(([q, l]) => [q, cola(adapta(l))]), k: -1, depois, fundo, n: 0 }; if (M) M.parado = 'fala'; largaTudo(); calaDica(); $('dialogo').hidden = false; $('hud').classList.add('quieto'); $('dialogo').classList.toggle('cena', !!fundo); if (fundo) $('hud').hidden = true; proximaFala();
}
function proximaFala() {
  const c = conversa; if (!c) return;
  if (c.k >= 0 && c.n < c.linhas[c.k][1].length) { c.n = 999; mostraFala(c); return; }
  c.k++; c.n = 0; if (c.k >= c.linhas.length) { conversa = null; if (Voz.aLer === 4) Voz.para(); $('dialogo').hidden = true; $('hud').classList.remove('quieto'); if (c.fundo && estado === 'jogo') $('hud').hidden = false; if (M && M.parado === 'fala') M.parado = null; if (c.depois) c.depois(); return; }
  const [quem] = c.linhas[c.k], v = VOZES[quem]; $('dNome').textContent = v ? v.nome : ''; $('dNome').hidden = !v; $('dRosto').hidden = !v; $('dLer').textContent = (v ? v.nome + ': ' : '') + c.linhas[c.k][1]; mostraFala(c); $('dialogo').classList.toggle('meu', quem === 'luis'); if (Voz.auto) vozFala(c); else if (quem === 'mira' && Voz.ha && Som.ligado) vozFala(c, false, true); else if (Voz.aLer === 4) Voz.para();
}
const mostraFala = c => { const l = c.linhas[c.k][1], n = Math.floor(c.n); $('dDito').textContent = l.slice(0, n); $('dResto').textContent = l.slice(n); };
const medidas = new Map(), POSE = { ox: 0.5, oy: 0.1, vira: 1, humor: 'calmo', anda: 0 };
function medida(v) {
  const k = v.nome + (v.fn === luis ? patamar() + (J.rei ? 'r' : '') : ''); if (medidas.has(k)) return medidas.get(k);
  const T1 = 340, c = document.createElement('canvas'), antes = g; c.width = c.height = T1; g = c.getContext('2d', { willReadFrequently: true }); ator(v.fn, 170, 220, 1, 1, 0, { ...POSE, ...v.o() });
  const px = g.getImageData(0, 0, T1, T1).data; g = antes; let x0 = T1, x1 = 0, y0 = T1, y1 = 0; for (let y = 0; y < T1; y++) for (let x = 0; x < T1; x++) if (px[(y * T1 + x) * 4 + 3] > 30) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const r = { x: (x0 + x1) / 2 - 170, y: y1 - 220, esc: Math.min(v.esc, 128 / (x1 - x0 + 2), 166 / (y1 - y0 + 2)) }; medidas.set(k, r); return r;
}
function pintaRosto() {
  const c = conversa, v = c && VOZES[c.linhas[c.k][0]]; if (!v) return; const r = medida(v), fala2 = c.n < c.linhas[c.k][1].length ? Math.abs(Math.sin(relogio * 14)) * -3 : 0;
  const antes = g, cv = $('dRosto'); g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.save(); g.scale(2, 2); ator(v.fn, 66 - r.x * r.esc, 173 - r.y * r.esc + fala2, r.esc, 1, relogio, { ...POSE, ...v.o() }); g.restore(); g = antes;
}

/* ---------- Mundo pronto para desenhar ---------- */
function enfeita() {
  const pts = []; M.contorno = new Path2D(); M.fora = new Path2D(); M.fora.rect(-4000, -4000, 8000, 8000);
  for (let i = 0; i < 160; i++) { const a = i / 160 * TAU, r = bordaEm(M, a) + 6; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  pts.forEach(([x, y], i) => { for (const p of [M.contorno, M.fora]) i ? p.lineTo(x, y) : p.moveTo(x, y); }); M.contorno.closePath(); M.fora.closePath();
  if (M.portais) M.trilhos = fazTrilhos();
  M.orla = []; const rnd = semente(M.fase + 40), larg = M.i < 0 ? 60 : M.lugar ? LUGAR[M.lugar].larg : 90;
  for (let a = 0; a < TAU;) { const r = bordaEm(M, a) + 34; if (M.i >= 0 || Math.abs(Math.cos(a) * r) > 70 || Math.sin(a) < 0) M.orla.push({ x: Math.cos(a) * r, y: Math.sin(a) * r + 16, tipo: 'orla', v: rnd(), e: 0.86 + rnd() * 0.3 }); a += larg * (0.85 + rnd() * 0.25) / r; }
  M.estrelas = []; if (M.i === 3 || M.i === CORACAO) for (let i = 0; i < 260; i++) { const an = rnd() * TAU, d2 = bordaEm(M, an) + 40 + rnd() * 420; M.estrelas.push([Math.cos(an) * d2, Math.sin(an) * d2, 1 + rnd() * 1.8, i % 4 ? (M.i === 3 ? '#ffd3e4' : '#ffffff') : M.i === 3 ? ROSA : '#ff9cc2']); }
  M.nuvens = []; if (M.i === TORRE || M.i === TEMPESTADE) for (let i = 0; i < (M.i === TORRE ? 46 : 74); i++) { const an = i / 46 * TAU + rnd() * 0.1, d2 = bordaEm(M, an) + 60 + rnd() * 330; M.nuvens.push([Math.cos(an) * d2, Math.sin(an) * d2, 34 + rnd() * 52, rnd()]); }
  M.fixos = M.obst.filter(o => o.tipo !== 'nada' && o.tipo !== 'lava').concat(M.orla, (M.predios || []).map(p => ({ x: p.x, y: p.y + 12, tipo: 'predio', p })), M.i < 0 ? { x: LUGARES.torre.x, y: LUGARES.torre.y + 12, tipo: 'torreE', r: 46 } : []);
  cam.x = M.luis.x; cam.y = M.luis.y; grao = []; orbes = []; aneis = []; letreiros = []; enfs = []; rasto = []; baloes = []; fecho = apresenta = null; vistoX = totalXP(); vistaV = M.luis.vida;
}
function carimboDe(o) {
  const f = M.i < 0 ? 'vila' : M.pele || FENDAS[M.i].id; let nome, v = o.v > 0.5 ? 1 : 0; if (o.nome) { const q = COISAS[o.nome]; return carimbo(o.nome + '|0', q[0], q[1], q[2], () => q[3](0)); } if (o.tipo === 'arvoreA') { const q = COISAS['vila.arvore']; return carimbo('vila.arvore|A', q[0], q[1], q[2], () => q[3](-1)); }
  if (o.tipo === 'predio') { const p = o.p; v = 0; nome = p.ardido ? 'ruina.' + Math.abs(p.x | 0) % 3 : p.k === 'casa' || p.k === 'forja' || p.k === 'botica' ? (p.k === 'casa' ? 'casaL.' : p.k + '.') + J.obras[p.k] : p.k === 'povo' ? 'povo.1' : p.k.startsWith('lar') ? 'lar.' + p.v : LOJAS[p.k] ? p.k + '.' + J.obras[p.k] : `casa${p.v}.${J.fechadas > +p.k.slice(-1) * 0.8 ? 1 : 0}`; }
  else if (o.tipo === 'pote') { nome = 'pote'; v = M.i % 2 ? 0 : 1; }
  else if (o.tipo === 'torreE') { nome = 'torreE.' + Math.min(6, Math.floor(J.andar / 6)); v = 0; }
  else if (f === 'vila') { nome = o.tipo === 'poco' ? (J.vila.poco ? 'poco.' + J.vila.poco : 'vila.poco') : 'vila.arvore'; v = o.tipo === 'poco' ? 0 : Math.min(1, J.fechadas / 4) > o.v ? 0 : 0.99; }
  else nome = `${f}.${o.tipo}`;
  const q = COISAS[nome]; return carimbo(nome + '|' + v, q[0], q[1], q[2], () => q[3](v));
}
const TAM = { grande: 0.98, medio: 1, poco: 1, arvore: 1, predio: 1, pote: 1, torreE: 0.86 };

function desenhaMundo(dt) {
  const t = relogio, S = ESC * DPR, L = M.luis, tema = temaAtual(), Fz = forca();
  const ox = tela.width / 2 - cam.x * S + (tremor ? (Math.random() - 0.5) * tremor * S : 0), oy = tela.height / 2 - cam.y * S + (tremor ? (Math.random() - 0.5) * tremor * S : 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const a = fazChao(tema, M.academia ? 'academia' : M.lugar ? M.lugar : M.i < 0 ? 'vila' + J.fechadas : FENDAS[M.i].id), lado = AZ * S;
  for (let j = Math.floor(-oy / lado); j * lado + oy < tela.height; j++) for (let i = Math.floor(-ox / lado); i * lado + ox < tela.width; i++) { const x = Math.round(ox + i * lado), y = Math.round(oy + j * lado); g.drawImage(a.c, x, y, Math.round(ox + (i + 1) * lado) - x, Math.round(oy + (j + 1) * lado) - y); }
  g.setTransform(S, 0, 0, S, ox, oy); passe = 0; g.lineJoin = 'round';
  const mw = W / ESC / 2, mh = H / ESC / 2, ve = (x, y, m) => Math.abs(x - cam.x) < mw + m && y - cam.y < mh + m * 1.6 && cam.y - y < mh + m * 0.6;

  if (M.portais) {                             // caminhos de terra batida e a arena
    g.lineCap = 'round'; g.strokeStyle = mistura(tema.chao, '#7a5a3a', 0.4); g.lineWidth = 43; g.stroke(M.trilhos); e(0, 42, 112, 80, mistura(tema.chao, '#7a5a3a', 0.4)); g.strokeStyle = mistura(tema.chao, '#d8b27c', 0.62); g.lineWidth = 34; g.stroke(M.trilhos); e(0, 41, 107, 75, mistura(tema.chao, '#d8b27c', 0.62));
    chaoAldeia(t, tema); if (J.feitos.arena) desenhaArena(LUGARES.arena, t);
  }
  if (M.academia) chaoAcademia(t); if (M.lugar && LUGAR[M.lugar].chao) LUGAR[M.lugar].chao(t);
  for (const o of M.lagos) if (ve(o.x, o.y, o.r)) { if (o.agua) { desenhaLago(o, t); continue; } e(o.x, o.y + 3, o.r + 5, o.r * 0.94 + 4, '#ffffff'); e(o.x, o.y, o.r, o.r * 0.9, '#9fd7ee'); e(o.x - o.r * 0.1, o.y - o.r * 0.08, o.r * 0.84, o.r * 0.72, '#b7e4f5'); g.strokeStyle = '#e9fbff'; g.lineWidth = 4; g.beginPath(); for (const [x, y, w] of [[-0.4, -0.3, 0.34], [0.1, 0.05, 0.4], [-0.2, 0.4, 0.26]]) { g.moveTo(o.x + x * o.r, o.y + y * o.r); g.lineTo(o.x + (x + w) * o.r, o.y + (y - w * 0.4) * o.r); } g.stroke(); }
  for (const o of M.obst) if (o.tipo === 'lava' && ve(o.x, o.y, o.r)) { const p = Math.sin(t * 1.6 + o.v * 9), b = (t * 0.8 + o.v * 5) % 1; e(o.x, o.y, o.r + 9, o.r + 5, '#2f1c24'); e(o.x, o.y, o.r + 1, o.r - 3, '#ff5a1f'); e(o.x + 3, o.y + 2, o.r * 0.78 + p * 2, o.r * 0.66 + p, '#ff8f24'); e(o.x - o.r * 0.16, o.y - o.r * 0.1, o.r * 0.4 + p * 3, o.r * 0.28 + p * 2, '#ffd24a'); e(o.x + o.r * 0.4, o.y + o.r * 0.2, 5 * Math.sin(b * Math.PI), 4 * Math.sin(b * Math.PI), '#fff0a3'); }
  const en = ENFEITES[M.enfT || (M.i < 0 ? 'ruina' : FENDAS[M.i].id)];
  for (const o of M.enfeites) if (ve(o.x, o.y, 20)) { const pr = M.academia || M.i < 0 && o.v < Math.min(1, J.fechadas / 4), l = pr ? ENFEITES.prado : en, k = Math.floor(o.v * 97) % l.length; poe(carimbo(`enf.${pr ? 'p' : M.enfT || M.i}.${k}`, 36, 28, 10, () => { if (!passe) l[k](); }), o.x, o.y, o.e); }
  g.fillStyle = tema.fora; g.fill(M.fora, 'evenodd'); g.strokeStyle = tema.borda; g.lineWidth = 16; g.stroke(M.contorno);
  for (const [x, y, q, cor] of M.estrelas) if (ve(x, y, 10)) e(x, y, q, q, cor);
  for (const [x, y, w, f] of M.nuvens) if (ve(x, y, 100)) { const q = x + Math.sin(t * 0.25 + f * 9) * 16; const esc2 = M.i === TEMPESTADE; e(q, y + 6, w, w * 0.36, esc2 ? 'rgba(8,10,34,.3)' : 'rgba(24,44,96,.22)'); e(q, y, w, w * 0.34, esc2 ? '#4a558f' : '#e4ecfb'); e(q - w * 0.24, y - w * 0.13, w * 0.5, w * 0.27, esc2 ? '#6d79b5' : '#ffffff'); }

  const nums = [], D = M.desafio;
  for (const [i, b] of M.brechas.entries()) if (ve(b.x, b.y, 90)) {
    if (b.fechada) flor(b.x, b.y + 8, b.t, 1.1);
    else { g.strokeStyle = 'rgba(255,46,126,.35)'; g.lineWidth = 2.5; if (!D) { g.beginPath(); g.ellipse(b.x, b.y, 58, 46, 0, 0, TAU); g.stroke(); } rasgo(b.x, b.y, 17, 44, t + i, 60 + i, true); if (!D) nums.push([DESAFIOS[b.tipo].nome, b.x, b.y - 42, 19, '#ffffff', 1]); }
  }
  for (const q of M.armadilhas) if (ve(q.x, q.y, 110)) desenhaArmadilhaChao(q, t);
  if (M.anel) desenhaAnel(M.anel, t, !!M.chefe);
  if (D && D.raio) desenhaRaioLuz(D.raio, t, D.acesa);
  for (const o of M.objs) if (o.tipo === 'placa') desenhaObjeto(o, t, nums);
  avisosNoChao(t);

  for (const o of M.fixos) if (o.tipo !== 'orla' && o.tipo !== 'predio' && o.tipo !== 'torreE' && o.tipo !== 'coisa' && ve(o.x, o.y, 60)) e(o.x + 9, o.y + 5, o.r * 1.25, o.r * 0.5, 'rgba(12,6,16,.2)');
  for (const m of M.monstros) if (ve(m.x, m.y, 90) && !(m.some > 0)) { const k = m.nasce > 0 ? 1 - Math.min(1, m.nasce / 0.8) : 1, q = 1 - Math.min(0.5, m.alt / 160); e(m.x, m.y + 2, m.r * 1.02 * k * q, m.r * 0.38 * k * q, 'rgba(12,6,16,.26)'); }
  if (L.dragao > 0) e(L.x, L.y + 3, 34 - L.alt * 0.14, 11 - L.alt * 0.05, 'rgba(12,6,16,.3)'); else if (J.feitos.sombra && M.parado !== 'morto') sombraAz(L.x, L.y + 2, 1, t, L.vira); else e(L.x, L.y + 2, 15, 5.6, 'rgba(12,6,16,.3)');
  if (L.forte > 0) { const k = 0.5 + 0.5 * Math.sin(t * 9); e(L.x, L.y + 1, 24 + k * 5, 11 + k * 2, `rgba(255,46,126,${0.35 + k * 0.2})`); }

  const fila = [];
  for (const o of M.fixos) if (ve(o.x, o.y, o.tipo === 'coisa' ? 270 : o.tipo === 'predio' || o.tipo === 'torreE' ? 200 : 110)) fila.push([o.y + (o.tipo === 'orla' ? -8 : 0), 0, o]);
  for (const it of M.itens) if (ve(it.x, it.y, 40)) fila.push([it.y, 1, it]);
  for (const p of M.portais || []) if (ve(p.x, p.y, 130)) fila.push([p.y, 2, p]);
  filaAldeia(fila, ve); filaLonge(fila); filaCap(fila, ve); if (M.lugar) filaLugar(fila, ve);
  for (const m of M.monstros) if (ve(m.x, m.y, 170)) fila.push([m.y, 4, m]);
  for (const o of M.objs) if (o.tipo !== 'placa' && ve(o.x, o.y, 60)) fila.push([o.y, 6, o]);
  if (M.jaula) fila.push([M.jaula.y, 7, M.jaula]); if (M.fonte && !M.fonte.poco) fila.push([M.fonte.y, 8, M.fonte]); if (M.princesa) fila.push([M.princesa.y, 9, M.princesa]); if (M.i < 0 && J.feitos.arena) fila.push([LUGARES.arena.y - 100, 11, 0], [LUGARES.arena.y + 108, 12, 0]);
  if (M.alma) fila.push([M.alma.y, 13, M.alma]);
  for (const p of M.pedras) if (ve(p.x, p.y, 90)) fila.push([p.y, 14, p]); if (M.gaiola) fila.push([M.gaiola.y, 15, M.gaiola]); for (const c of M.clones) fila.push([c.y, 16, c]); for (const v of M.ventos) fila.push([v.y, 17, v]); if (M.amigo) fila.push([M.amigo.y, 18, M.amigo]);
  fila.push([L.y, 5, L]); fila.sort((x, y) => x[0] - y[0]);
  for (const [, tipo, o] of fila) {
    if (tipo === 0) {
      const c = carimboDe(o), esc = o.e || TAM[o.tipo] || 1, y9 = o.y + (o.dy || 0), tapa = o.y > L.y && o.y - L.y < c.h * 0.7 * esc && Math.abs(o.x - L.x) < c.w * 0.42 * esc;
      if (tapa) g.globalAlpha = 0.45; poe(c, o.x, y9, esc * (o.tipo === 'medio' ? o.r / 21 : o.tipo === 'grande' ? o.r / 30 : 1)); g.globalAlpha = 1;
      if (o.tipo === 'predio') { const p = o.p; if (p.fogo > 0.05 && !p.ardido) for (const [x, s] of [[-24, 0.8], [6, 1], [30, 0.7]]) { g.save(); g.translate(p.x + x, p.y - 40); g.scale(s * (0.4 + p.fogo), s * (0.4 + p.fogo)); chama(0, 0, 18, 62, t + x, '#ff5a1f'); chama(0, 0, 12, 42, t + x + 1, '#ffb52e'); chama(0, 0, 6, 22, t + x + 2, '#fff0a3'); g.restore(); } if (p.ardido) { fumo(p.x, p.y - 34, t, p.x * 0.01); if (!M.raide) placaMartelo(p.x, p.y - 66, t); } else if (OBRAS[p.k] && (p.k !== 'botica' || J.ines) && !M.raide) placaObra(p, p.k); else if (p.k === 'povo' && !M.raide && dist(p, L) < 260) nums.push(['Casa do Povo', p.x, p.y + 27, 16, '#ffffff', 1]); }
      if (o.tipo === 'torreE' && !M.raide && dist(o, L) < 320) { nums.push(['Torre dos Enigmas', o.x, o.y + 22, 16, '#ffffff', 1]); const ab = andaresAbertos(); nums.push([J.andar < ab ? `Andar ${J.andar + 1} de ${ANDARES.length}` : `${J.andar} de ${ANDARES.length}`, o.x, o.y + 40, 14, J.andar < ab ? '#ffe27a' : '#c9bfc4', 1]); }
    } else if (tipo === 1) desenhaItem(o, t);
    else if (tipo === 2) desenhaPortal(o, t, nums);
    else if (tipo > 79) desenhaLugar(tipo, o, t, nums); else if (tipo > 59) desenhaAcademia(tipo, o, t, nums); else if (tipo > 39) desenhaVila(tipo, o, t, nums); else if (tipo > 29) desenhaAldeia(tipo, o, t, nums);
    else if (tipo === 4) { desenhaBicho(o, t, Fz, nums); if (o.tocha && !(o.nasce > 0)) desenhaTocha(o, t); }
    else if (tipo === 5) desenhaLuis(t, nums);
    else if (tipo === 6) desenhaObjeto(o, t, nums);
    else if (tipo === 7) { desenhaJaula(o, t); if (!o.aberta) nums.push([M.monstros.some(m => m.jaula) ? 'Socorro!' : 'Abre a jaula', o.x, o.y - 92, 18, '#ffffff', 1]); }
    else if (tipo === 8) { desenhaFonte(o, t); if (dist(o, L) < 190) nums.push(['Fonte da vida', o.x, o.y - 40, 15, '#c8fff5', 1]); }
    else if (tipo === 9) { if (M.fim) { ator(gente, o.x, o.y, 1.05, L.x < o.x ? -1 : 1, t, { quem: 'princesa', ox: 0.6, oy: 0.2, vira: 1 }); } else { g.save(); desenhaJaula({ x: o.x, y: o.y, aberta: false }, t); g.restore(); } nums.push(['Princesa Inês', o.x, o.y - (M.fim ? 74 : 94), 17, '#ffd3e4', 1]); }
    else if (tipo === 11) postesArena(LUGARES.arena, t, false); else if (tipo === 12) { postesArena(LUGARES.arena, t, true); if (!M.anel) nums.push(['Arena', LUGARES.arena.x, LUGARES.arena.y - 6, 22, '#ffffff', 1]); }
    else if (tipo === 14) { desenhaPedra(o, t); if (!o.feita && dist(o, L) < 210) nums.push([ENIGMAS[o.tipo].nome, o.x, o.y - 86, 17, '#ead6ff', 1]); }
    else if (tipo === 15) { e(o.x + 5, o.y + 6, 62, 17, 'rgba(12,6,16,.3)'); ator(gaiola, o.x, o.y, 1.22, 1, t, { aberta: o.aberta, humor: M.fim ? 'calmo' : 'medo' }); if (!o.aberta) nums.push(['Mãe e pai', o.x, o.y - 124, 18, '#ffe9a8', 1]); }
    else if (tipo === 16) { e(o.x, o.y + 2, 14, 5, 'rgba(12,6,16,.25)'); g.globalAlpha = 0.6 + 0.3 * Math.min(1, o.t); const f = o.gesto > 0 ? 1 - o.gesto / 0.24 : 0; ator(luis, o.x, o.y, 0.96, o.vira, o.passo + t, { patamar: patamar(), prata: true, espada: J.espada ? LAMINAS[qualEspada()] : LAMINAS[0], golpe: o.gesto > 0 ? lerp(-1.4, 2.2, f) : undefined, anda: o.anda, humor: 'raiva', ox: 0.5, oy: 0, vira: 1, halo: '#8ea6ff' }); g.globalAlpha = 1; }
    else if (tipo === 17) desenhaVento(o, t); else if (tipo === 19) desenhaCela(o, t); else if (tipo === 20) desenhaElemental(o, t);
    else if (tipo === 18) { e(o.x + 5, o.y + 5, 56, 15, 'rgba(12,6,16,.28)'); ator(dragaoG, o.x, o.y, 1.5, L.x < o.x ? -1 : 1, t, { livre: 1, tom: 2, humor: 'calmo', anda: 0, ox: 0.6, oy: 0.3, vira: 1 }); nums.push([J.dragao || '???', o.x, o.y - 180, 20, '#ffe27a', 1]); }
    else { const k = Math.sin(o.t * 3) * 4 - 16; e(o.x, o.y, 15, 5, 'rgba(12,6,16,.25)'); e(o.x, o.y + k, 27, 27, 'rgba(150,240,255,.3)'); e(o.x, o.y + k, 14, 14, TINTA); e(o.x, o.y + k, 11.5, 11.5, '#8feaff'); e(o.x - 3, o.y + k - 3, 4, 4, '#ffffff'); nums.push(['+' + numeroM(o.valor), o.x, o.y - 48, 18, '#8feaff', 1]); }
  }
  if (M.guarda && M.guarda.dorme && trancas() > 0 && ve(M.guarda.x, M.guarda.y, 150)) { const G = M.guarda, y = G.y - 60; g.strokeStyle = ROSA; g.lineWidth = 5; g.globalAlpha = 0.85; g.beginPath(); g.ellipse(G.x, y, 96, 104, 0, 0, TAU); g.stroke(); g.globalAlpha = 0.14; g.fillStyle = '#ff9cc2'; g.fill(); g.globalAlpha = 1; nums.push([faltam(trancas(), 'selo'), G.x, G.y - 176, 19, '#ffffff', 1]); }
  for (const q of M.meteoros) if (q.t > 0 && ve(q.x, q.y, 300)) desenhaMeteoro(q, t);
  for (const b of M.tiros) if (ve(b.x, b.y, 20)) desenhaBala(b, t);
  for (const o of M.ondas) { const f = 1 - o.r / o.max; for (const [w, c, al] of o.bem ? [[24, '#8fdcf7', 0.4], [9, '#ffffff', 0.9]] : [[26, '#ff5a4d', 0.3], [10, '#ffd0a8', 0.95]]) { g.globalAlpha = al * Math.min(1, f * 3); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.stroke(); } g.globalAlpha = 1; }

  if (L.golpe && !(M.parado === 'morto')) desenhaCorte(L); if (M.socorro) desenhaSocorro(M.socorro, t);
  for (const q of enfs) desenhaEnf(q);
  for (const q of aneis) { const f = 1 - q.vida / q.max; g.globalAlpha = 1 - f; g.strokeStyle = q.cor; g.lineWidth = q.w * (1 - f) + 1; g.beginPath(); g.ellipse(q.x, q.y, q.r1 * Math.sqrt(f), q.r1 * Math.sqrt(f) * 0.84, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
  for (const p of grao) { g.globalAlpha = lim(p.vida * 3, 0, 1); e(p.x, p.y, p.r, p.r, p.cor); } g.globalAlpha = 1;
  for (const q of orbes) { if (q.t < 0) continue; const f = q.t / q.dura, k = f * f, x = lerp(q.x, L.x, k) + Math.sin(f * Math.PI) * q.cx, y = lerp(q.y, L.y - 26, k) + Math.sin(f * Math.PI) * q.cy; e(x, y, 6.4, 6.4, TINTA); e(x, y, 4.6, 4.6, q.cor); }
  if (M.lugar && LUGAR[M.lugar].porCima) { LUGAR[M.lugar].porCima(t); g.setTransform(S, 0, 0, S, ox, oy); }
  for (const [txt, x, y, tam, cor, k, coroa, el] of nums) { const lg = escreve(txt, x, y, tam, cor, k); if (el) marcaElem(el, x - lg / 2 - tam * 0.18, y + tam * 0.56, tam / 26); if (coroa) grupo(x, y - tam * 0.62, 0, 0.9, 0.9, () => { passe = 1; largLinha = 4; COROA(); passe = 0; COROA(); }); }
  desenhaMarcas4(t); desenhaBaloes();
  for (const q of letreiros) { const f = 1 - q.vida / q.max; g.globalAlpha = lim(q.vida * 3, 0, 1); escreve(q.txt, q.x, q.y - 36 * Math.sqrt(f), q.tam, q.cor, f < 0.12 ? 0.6 + f * 4 : 1.08); } g.globalAlpha = 1;

  noAr(tema, dt); g.setTransform(DPR, 0, 0, DPR, 0, 0); if (M.paraT > 0) { g.fillStyle = `rgba(140,80,230,${0.16 + 0.05 * Math.sin(t * 9)})`; g.fillRect(0, 0, W, H); }
  if (!M.parado && !D) setas(Fz); if (M.raide && M.raide.quatro && !M.parado) rosaPequena();
  desenhaVinheta(); if (apresenta) desenhaApresenta(); desenhaManche();
}
const faltam = (n, que) => (n === 1 ? `Falta 1 ${que}` : `Faltam ${n} ${que}s`);
const contaTxt = q => (q.cru || q.bolhas || q.txt.includes('=') ? q.txt : q.txt + ' = ?');
const falta = p => !M.raide && M.i < 0 && ((p.quem === 'ines' && J.fechadas === 2 && !J.feitos.noite) || (p.quem === 'ferreira' && J.feitos.treino && !J.armas.includes('pistola')));
function placaObra(p, k) { const n = J.obras[k], max = maxObra(k), x = p.x, y = p.y + 27; if (dist({ x, y }, M.luis) > 230) return; escreve(adapta(OBRAS[k].nome), x, y, 16, '#ffffff'); for (let i = 0; i < max; i++) { e(x + (i - (max - 1) / 2) * 15, y + 16, 6, 6, TINTA); e(x + (i - (max - 1) / 2) * 15, y + 16, 4.2, 4.2, i < n ? '#ffc22e' : '#8d8799'); } }

/* O vermelho no chão mostra sempre onde vem o golpe */
function avisosNoChao(t) {
  for (const m of M.monstros) {
    const a = m.acao; if (!a || a.fase === 'rec' || m.nasce > 0) continue; const G = a.G, prep = a.fase === 'prep', f = prep ? lim(a.t / a.dur, 0, 1) : 1, cor = `rgba(255,45,55,${prep ? 0.14 + f * 0.26 : 0.42})`, borda = `rgba(255,70,70,${0.5 + f * 0.5})`; g.lineWidth = 3; g.strokeStyle = borda; g.fillStyle = cor;
    if (G.modo === 'corte') { const an = Math.atan2(a.dy, a.dx); g.beginPath(); g.moveTo(m.x, m.y); g.arc(m.x, m.y, G.raio, an - G.arco / 2, an + G.arco / 2); g.closePath(); g.fill(); g.stroke(); if (prep) { g.beginPath(); g.moveTo(m.x, m.y); g.arc(m.x, m.y, G.raio * f, an - G.arco / 2, an + G.arco / 2); g.closePath(); g.fill(); } }
    else if (G.modo === 'nuvem' || G.modo === 'gira') { g.beginPath(); g.arc(m.x, m.y, G.raio, 0, TAU); g.fill(); g.stroke(); if (prep) { g.beginPath(); g.arc(m.x, m.y, G.raio * f, 0, TAU); g.fill(); } }
    else if (G.modo === 'investe' && prep) { const c = Math.min(230, G.vel * G.dur + 20), w = m.r * 0.85; g.save(); g.translate(m.x, m.y); g.rotate(Math.atan2(a.dy, a.dx)); g.beginPath(); g.moveTo(0, -w); g.lineTo(c, -w); g.lineTo(c + 24, 0); g.lineTo(c, w); g.lineTo(0, w); g.fill(); g.beginPath(); g.moveTo(0, -w); g.lineTo(c * f, -w); g.lineTo(c * f + 14, 0); g.lineTo(c * f, w); g.lineTo(0, w); g.fill(); g.restore(); }
    else if (G.modo === 'pulo' && prep) { const n = Math.min(dist(m, M.luis), G.vai), x = m.x + a.dx * n, y = m.y + a.dy * n; g.beginPath(); g.ellipse(x, y, m.r + 6, (m.r + 6) * 0.8, 0, 0, TAU); g.fill(); g.stroke(); }
    else if (G.modo === 'salta') { const R = m.r + 28; g.beginPath(); g.ellipse(a.x, a.y, R, R * 0.86, 0, 0, TAU); g.fill(); g.stroke(); g.beginPath(); g.ellipse(a.x, a.y, R * f, R * 0.86 * f, 0, 0, TAU); g.fill(); }
    else if (G.modo === 'feixe') { g.save(); g.translate(m.x, m.y - 12); g.rotate(Math.atan2(a.dy, a.dx)); if (prep) { g.fillRect(0, -G.larg, G.longo, G.larg * 2); g.fillStyle = `rgba(255,120,120,${0.4 + f * 0.5})`; g.fillRect(0, -1.6 - f * 3, G.longo, 3.2 + f * 6); } else for (const [w, c] of [[G.larg * 1.3, 'rgba(255,46,126,.5)'], [G.larg * 0.8, '#ff6b9c'], [G.larg * 0.36, '#ffffff']]) { g.fillStyle = c; g.fillRect(0, -w, G.longo, w * 2); } g.restore(); }
    else if (G.modo === 'tiro' && G.mira && prep) { g.save(); g.translate(m.x, m.y - 12); g.rotate(Math.atan2(a.dy, a.dx)); g.setLineDash([9, 7]); g.lineWidth = 2 + f * 2; g.beginPath(); g.moveTo(14, 0); g.lineTo(360, 0); g.stroke(); g.restore(); }
    else if (G.modo === 'sopro') {
      const an = Math.atan2(a.dy, a.dx); g.beginPath(); g.moveTo(m.x, m.y); g.arc(m.x, m.y, G.raio, an - G.arco / 2, an + G.arco / 2); g.closePath(); g.fill(); g.stroke(); if (prep) { g.beginPath(); g.moveTo(m.x, m.y); g.arc(m.x, m.y, G.raio * f, an - G.arco / 2, an + G.arco / 2); g.closePath(); g.fill(); }
      else desenhaFogo(m.x, m.y, 74, an, G.arco * 0.94, G.raio, t, m.esp === 'besta' ? [CORES_BESTA[elemDe(m)][0], CORES_BESTA[elemDe(m)][1], '#ffffff'] : [['#ff5a1f', '#ffac2b', '#fff0a3'], ['#3f9fe6', '#a8e2fb', '#ffffff'], ['#f0a01c', '#ffe27a', '#ffffff']][Math.min(2, m.fase)]);
    }
    else if (G.modo === 'onda' && prep) { g.beginPath(); g.arc(m.x, m.y, m.r + 12 + Math.sin(t * 20) * 4, 0, TAU); g.fill(); g.stroke(); }
  }
  for (const q of M.marcas) if (!q.foi) { const f = lim(q.t / q.atraso, 0, 1); if (q.t < 0) continue; g.lineWidth = 3; g.strokeStyle = 'rgba(255,70,70,.9)'; g.fillStyle = 'rgba(255,45,55,.2)'; g.beginPath(); g.ellipse(q.x, q.y, q.raio, q.raio * 0.86, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,45,55,.34)'; g.beginPath(); g.ellipse(q.x, q.y, q.raio * f, q.raio * 0.86 * f, 0, 0, TAU); g.fill(); }
}
function desenhaItem(it, t) {
  if (it.tipo === 'bau') { e(it.x + 3, it.y + 3, 26, 8, 'rgba(12,6,16,.25)'); if (!it.aberto) for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1, a = i * 2.1 + 0.6; grupo(it.x + Math.cos(a) * 24, it.y - 16 + Math.sin(a) * 15 - k * 10, 0, Math.sin(k * Math.PI), Math.sin(k * Math.PI), () => D('M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8Z', '#fff6c9')); } }
  else e(it.x, it.y + 2, 7, 3, 'rgba(12,6,16,.25)');
  if (it.tipo === 'comida') { const p = it.voa ? Math.abs(Math.sin(it.t * 6)) * Math.max(2, 14 - it.t * 14) : 0; fotoC(BENS[it.valor].foto, it.x, it.y - 12 - p - Math.sin(it.t * 3) * 2, 0.56); return; }
  if (it.tipo === 'achado') { const p = 4 + Math.sin(it.t * 3) * 3; g.globalAlpha = 0.4 + 0.2 * Math.sin(t * 5); e(it.x, it.y - 10 - p, 24, 24, '#bff0ff'); g.globalAlpha = 1; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; grupo(it.x, it.y - p, 0, 1.15, 1.15, DESENHO_ACHADO[it.que]); } for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1, a = i * 2.1 + 0.6; grupo(it.x + Math.cos(a) * 20, it.y - 14 + Math.sin(a) * 12 - k * 10, 0, Math.sin(k * Math.PI), Math.sin(k * Math.PI), () => D('M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8Z', '#ffffff')); } return; }
  const pul = it.voa ? Math.abs(Math.sin(it.t * 6)) * Math.max(2, 14 - it.t * 14) : 0; g.save(); g.translate(it.x, it.y - pul - (it.tipo === 'pocao' ? 3 + Math.sin(it.t * 3) * 2 : 0)); if (it.tipo === 'coracao') { const z = 1.1 + Math.sin(it.t * 7) * 0.08; g.scale(z, z); }
  for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = it.tipo === 'moeda' ? 3 : 4; it.tipo === 'pocao' ? DESENHO_POCAO() : it.tipo === 'moeda' ? DESENHO_MOEDA(it.t) : it.tipo === 'coracao' ? DESENHO_CORACAO() : DESENHO_BAU[it.aberto ? 1 : 0](); } g.restore();
}
function desenhaBala(b, t) {
  const an = Math.atan2(b.vy, b.vx); if (!b.bem) e(b.x, b.y + 17, b.r * 0.8, b.r * 0.36, 'rgba(12,6,16,.2)');
  if (b.bala === 'flecha') { g.save(); g.translate(b.x, b.y); g.rotate(an); linha(-15, 0, 9, 0, TINTA, 5); linha(-15, 0, 9, 0, '#c98a5a', 2.4); D('M8 -5 L18 0 L8 5Z', TINTA); D('M9 -3 L15.6 0 L9 3Z', '#e9eef6'); D('M-17 -5 L-9 0 L-17 5 L-14 0Z', '#d0304a'); g.restore(); return; }
  if (b.bala === 'sol') { e(b.x, b.y, 18, 18, 'rgba(255,170,40,.35)'); e(b.x, b.y, 11, 11, '#ff7a1f'); e(b.x, b.y, 7.6, 7.6, '#ffd24a'); e(b.x, b.y, 3.6, 3.6, '#fff'); if (Math.random() < 0.6) grao.push({ x: b.x, y: b.y, vx: 0, vy: -20, vida: 0.3, r: 4, cor: '#ffac2b' }); return; }
  if (b.bala === 'chamaV') { g.save(); g.translate(b.x, b.y); g.rotate(an); e(-7, 0, 17, 9, 'rgba(255,120,40,.4)'); D('M-16 0 C-8 -8 2 -10 9 -6 C15 -3 15 3 9 6 C2 10 -8 8 -16 0Z', TINTA); D('M-12 0 C-6 -6 2 -7 7 -4 C11 -2 11 2 7 4 C2 7 -6 6 -12 0Z', '#ff7a1f'); e(4, 0, 5, 3.4, '#ffe27a'); g.restore(); if (Math.random() < 0.6) grao.push({ x: b.x, y: b.y, vx: 0, vy: -16, vida: 0.3, r: 4, cor: '#ffac2b' }); return; }
  if (b.bala === 'luzA') { e(b.x, b.y, 15, 15, 'rgba(255,180,230,.4)'); e(b.x, b.y, 8.6, 8.6, '#ff9ad8'); e(b.x, b.y, 5, 5, '#ffffff'); return; }
  if (b.bala === 'faisca') { g.save(); g.translate(b.x, b.y); g.rotate(an); e(0, 0, 15, 6, 'rgba(255,192,34,.4)'); e(0, 0, 10, 4.4, TINTA); e(1, 0, 8, 3, '#ffd84a'); e(4, 0, 4, 1.8, '#ffffff'); g.restore(); return; }
  if (b.bala === 'gelada') { g.save(); g.translate(b.x, b.y); g.rotate(an); e(-6, 0, 24, 7, 'rgba(120,210,255,.34)'); linha(-20, 0, 12, 0, TINTA, 6); linha(-20, 0, 12, 0, '#e9fbff', 3); D('M9 -7 L23 0 L9 7Z', TINTA); D('M11 -4.4 L20 0 L11 4.4Z', '#6fc7f2'); g.restore(); if (Math.random() < 0.5) grao.push({ x: b.x, y: b.y, vx: 0, vy: 20, vida: 0.3, r: 3, cor: '#d8f5ff' }); return; }
  if (b.bala === 'bola') { e(b.x, b.y, b.r + 3, b.r + 3, TINTA); e(b.x, b.y, b.r, b.r, '#56607a'); e(b.x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.34, b.r * 0.26, '#c3ced9'); if (Math.random() < 0.7) grao.push({ x: b.x, y: b.y, vx: 0, vy: -20, vida: 0.32, r: 5, cor: '#cfc6d6' }); return; }
  if (b.bala === 'bume') { g.save(); g.translate(b.x, b.y); g.rotate(b.t * 24); g.lineJoin = 'round'; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; ARTE_ARMA.bumerangue.pinta(); } passe = 0; g.restore(); return; }
  const c = { gelo: ['#4ba3de', '#d8f5ff'], neve: ['#b9cfdf', '#ffffff'], padrao: ['#ff2e7e', '#ffd3e4'] }[b.bala] || ['#ff2e7e', '#ffd3e4']; e(b.x, b.y, b.r + 7, b.r + 7, c[0] + '44'); e(b.x, b.y, b.r + 2.4, b.r + 2.4, TINTA); e(b.x, b.y, b.r, b.r, c[0]); e(b.x - b.r * 0.2, b.y - b.r * 0.25, b.r * 0.56, b.r * 0.56, c[1]); void t;
}
function desenhaVento(v, t) {
  const f = Math.min(1, v.t * 4) * Math.min(1, (v.dura - v.t) * 3); g.save(); g.translate(v.x, v.y); g.globalAlpha = 0.9 * f; e(0, 4, 40, 13, 'rgba(12,6,16,.25)'); for (let k = 0; k < 9; k++) { const y = -k * 13, w = 10 + k * 7.4, x = Math.sin(t * 9 + k * 0.7) * (3 + k); e(x, y, w, w * 0.32, k % 2 ? 'rgba(143,232,216,.75)' : 'rgba(95,214,192,.8)'); e(x + Math.cos(t * 14 + k) * w * 0.5, y, w * 0.34, w * 0.13, 'rgba(255,255,255,.75)'); }
  for (let k = 0; k < 7; k++) { const a = t * 8 + k * 0.9, r = 26 + k * 7; e(Math.cos(a) * r, -k * 15 + Math.sin(a) * r * 0.3, 3.4, 3.4, k % 2 ? '#8a6a4a' : '#ffffff'); } g.restore(); g.globalAlpha = 1;
}
function desenhaMeteoro(q, t) {
  const f = lim(q.t / q.cai, 0, 1), y = q.y - 340 * (1 - f), x = q.x + 120 * (1 - f); g.fillStyle = 'rgba(255,127,208,.26)'; g.strokeStyle = 'rgba(255,200,240,.8)'; g.lineWidth = 2; g.beginPath(); g.ellipse(q.x, q.y, q.raio * f, q.raio * 0.8 * f, 0, 0, TAU); g.fill(); g.stroke();
  g.lineCap = 'round'; for (const [w, c, l] of [[17, 'rgba(255,127,208,.45)', 96], [8, 'rgba(255,240,250,.85)', 62]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * 0.33, y - l * 0.94); g.stroke(); } grupo(x, y, t * 7, 0.72, 0.72, () => { g.strokeStyle = TINTA; g.lineWidth = 6; g.lineJoin = 'round'; g.stroke(P2(ESTRELA5)); D(ESTRELA5, '#ffe27a'); });
}
function desenhaPortal(p, t, nums) {
  const F2 = FENDAS[p.i], aberta = p.i === J.fechadas && J.feitos.treino && !M.raide; if (p.i === TORRE) { desenhaTorreD(p, t, nums, aberta); return; } if (p.i < J.fechadas) { flor(p.x, p.y + 6, 5, 1.7); return; }
  e(p.x, p.y + 6, 40, 13, aberta ? 'rgba(255,120,170,.5)' : 'rgba(20,10,20,.3)'); if (!aberta) g.globalAlpha = 0.42; rasgo(p.x, p.y - 52, aberta ? 25 : 18, aberta ? 66 : 54, t + p.i, 70 + p.i); g.globalAlpha = 1;
  if (!aberta) { g.save(); g.translate(p.x, p.y - 50); g.lineJoin = 'round'; for (const q of [1, 0]) { passe = q; corLinha = TINTA; largLinha = 4; T('M-28 -20 L28 18 M28 -20 L-28 18', '#9aa3b3', 4.6); T('M-6 0 C-6 -13 6 -13 6 0', '#cdd5e0', 3.4); F('M-11 -1 H11 V14 C5 17 -5 17 -11 14Z', '#ffc022'); D('M3 -1 H11 V14 C8 15.4 6 16 3 16.2Z', '#d18f14'); } passe = 0; e(0, 6, 2.2, 2.2, TINTA); g.restore(); }
  else nums.push(['Nível ' + F2.guarda.nivel, p.x, p.y - 132, 21, forca() >= F2.guarda.nivel ? ganhas : perdes, 1 + 0.04 * Math.sin(t * 4)]);
  nums.push([F2.nome, p.x, p.y + 24, 16, aberta ? '#ffffff' : '#c9bfc4', 1]);
}
/* A porta da Torre dos Dragões, com três fechaduras */
COISAS.torreD = [190, 250, 16, () => {
  F('M-74 6 L-66 -168 H66 L74 6 C36 14 -36 14 -74 6Z', '#7f78a6'); D('M20 -168 H66 L74 6 C54 10 36 12 20 12.4Z', '#5f5987'); d('M-60 -140 h26 M-20 -152 h30 M-62 -96 h18 M-64 -48 h16 M34 -120 h22 M40 -60 h20 M-58 -14 h14', '#6c6593', 3);
  F('M-80 -166 H80 V-190 H-80Z', '#a49dc9'); D('M20 -166 H80 V-190 H20Z', '#7f78a6'); for (const x of [-80, -46, -12, 22, 56]) F(`M${x} -190 v-16 h24 v16Z`, '#a49dc9'); for (const p of [-1, 1]) F(`M${p * 80} -196 C${p * 96} -204 ${p * 98} -222 ${p * 90} -234 C${p * 86} -222 ${p * 78} -216 ${p * 68} -212Z`, '#ffd9a8');
  F('M-38 8 V-74 C-38 -120 38 -120 38 -74 V8 C14 13 -14 13 -38 8Z', '#3a2456'); F('M-30 8 V-72 C-30 -108 30 -108 30 -72 V8 C12 12 -12 12 -30 8Z', '#7a4a35'); d('M-15 9 V-94 M0 10 V-98 M15 9 V-94', '#5a3426', 3); D('M-30 -14 H30 V-8 H-30Z M-30 -80 H30 V-74 H-30Z', '#a9b2c4');
  for (const p of [-1, 1]) { F(`M${p * 52 - 7} -112 h14 v22 l-7 7 l-7 -7Z`, '#e2503a'); D(`M${p * 52 - 3} -106 h6 v10 h-6Z`, '#ffc022'); }
}];
function desenhaTorreD(p, t, nums, aberta) {
  const q = COISAS.torreD; e(p.x + 6, p.y + 6, 84, 18, 'rgba(12,6,16,.3)'); poe(carimbo('torreD', q[0], q[1], q[2], q[3]), p.x, p.y, 0.9); for (let k = 0; k < 3; k++) { const ok = k < J.porta, x = p.x, y = p.y - 62 + k * 20; e(x, y, 9, 9, TINTA); e(x, y, 6.6, 6.6, ok ? '#ffc022' : '#6d6878'); if (ok) e(x, y, 13 + Math.sin(t * 4 + k) * 2, 13, 'rgba(255,192,34,.25)'); else e(x, y, 2.2, 2.6, TINTA); }
  if (J.fechadas > TORRE) return; nums.push(['Nível ' + FENDAS[TORRE].guarda.nivel, p.x, p.y - 206, 21, forca() >= FENDAS[TORRE].guarda.nivel ? ganhas : perdes, 1 + 0.04 * Math.sin(t * 4)]); nums.push(['Torre dos Dragões', p.x, p.y + 26, 16, aberta ? '#ffffff' : '#c9bfc4', 1]);
}
function desenhaBicho(m, t, Fz, nums) {
  if (m.some > 0) return; if (m.fora > 0) { desenhaCaido(m, t, nums); return; } let esc = escala(m); const y = m.y - m.alt, a = m.acao, perto = dist(m, M.luis); if (m.nasce > 0) esc *= lim(1 - m.nasce / 0.8, 0.05, 1);
  const prep = a && a.fase === 'prep', f = a ? lim(a.t / a.dur, 0, 1) : 0, treme2 = prep && f > 0.5 ? Math.sin(t * 60) * 1.3 : 0; let sx = 1, sy = 1;
  if (!m.gente && !m.lutador && !m.prova && !m.pel && a) { if (prep) { sx = 1 + 0.13 * f; sy = 1 - 0.15 * f; } else if (a.fase === 'ativo') { sx = 0.93; sy = 1.1; } } if (m.pop > 0) { sx *= 1 + m.pop * 0.6; sy *= 1 + m.pop * 0.6; }
  if (m.esp === 'espectro' && !a && !(m.tonto > 0) && !(m.dor > 0)) g.globalAlpha = perto < 120 ? 0.75 : 0.32;
  g.save(); g.translate(m.x + treme2, y); g.scale(sx, sy);
  ator(BICHOS[m.esp], 0, 0, esc * (m.esp === 'espelho' ? 1.1 : 1), m.vira, m.t, { esp: m.esp, cor: m.cor, luz: m.luz, faseB: m.fase, quem: m.quem, armado: m.lutador || m.prova || m.pel, caos: m.caos, nome: a && a.nome, fase: a ? a.fase : undefined, f, humor: m.dor > 0 && !m.chefe ? 'medo' : m.humor, tom: Math.min(2, m.fase), ox: m.ox * m.vira, oy: m.oy, vira: 1, anda: m.anda, prep: prep && !m.gente, pisca: (m.t + m.id) % 3.6 < 0.12, halo: m.elite ? '#ffc22e' : m.dor > 0 ? '#ffffff' : m.aliado ? '#9be7ff' : null });
  g.restore(); g.globalAlpha = 1;
  if (m.gelado > 0) { const h = ALTURA[m.esp] * esc; g.globalAlpha = 0.55; g.fillStyle = '#a8e6ff'; g.beginPath(); g.moveTo(m.x - m.r * 1.1, m.y + 5); g.lineTo(m.x - m.r * 1.25, y - h * 0.5); g.lineTo(m.x - m.r * 0.5, y - h * 1.06); g.lineTo(m.x + m.r * 0.6, y - h); g.lineTo(m.x + m.r * 1.25, y - h * 0.45); g.lineTo(m.x + m.r, m.y + 5); g.closePath(); g.fill(); g.globalAlpha = 0.9; g.strokeStyle = '#ffffff'; g.lineWidth = 2.4; g.stroke(); g.globalAlpha = 1; }
  if (m.esc) { const h = ALTURA[m.esp] * esc; g.strokeStyle = '#7fe0d8'; g.lineWidth = 5; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(m.x, y - h * 0.45, m.r * 1.5 + 12, h * 0.68, 0, 0, TAU); g.stroke(); g.globalAlpha = 0.2; g.fillStyle = '#a8f5ea'; g.fill(); g.globalAlpha = 1; }
  if (m.fraco > 0) for (let i = 0; i < 3; i++) { const q = t * 5 + i * 2.1; e(m.x + Math.cos(q) * m.r * 0.8, y - ALTURA[m.esp] * esc - 4 + Math.sin(q) * 5, 4, 4, '#ffe27a'); }
  const alto = y - ALTURA[m.esp] * esc - 9, cor = m.esp === 'espelho' ? empatas : m.nivel > Fz ? perdes : m.nivel < Fz ? ganhas : empatas;
  if (m.pel) { barraPel(m, alto, nums); if (prep && f < 0.9 && !m.aliado) nums.push(['!', m.x + 26, alto - 16, 29, '#ffde4a', 1 + 0.2 * Math.sin(t * 24)]); return; }
  if (m.nasce <= 0.3 && m !== M.chefe) nums.push([numeroM(m.nivel), m.x, alto, m.chefe ? 28 : 18 + Math.min(5, m.r * 0.12), cor, m.pop > 0 ? 1 + m.pop : 1, m.ladrao > 0, elemDe(m)]);
  if (prep && !m.dorme && f < 0.9) nums.push(['!', m.x + (m === M.chefe ? 0 : 22), alto - (m === M.chefe ? 6 : 4), 31, '#ffde4a', 1 + 0.2 * Math.sin(t * 24)]);
  if (m !== M.chefe && m.vida < m.vidaMax && !(m.nasce > 0) && !m.dorme) { const w = m.elite ? 52 : 34, y2 = alto + 14; g.fillStyle = TINTA; g.fillRect(m.x - w / 2 - 2, y2 - 2, w + 4, 8); g.fillStyle = '#5a2440'; g.fillRect(m.x - w / 2, y2, w, 4); g.fillStyle = '#ff5a5f'; g.fillRect(m.x - w / 2, y2, w * lim(m.vida / m.vidaMax, 0, 1), 4); }
}
const qualEspada = () => Math.max(0, FENDAS.findIndex(f => J.espada && f.espada.nome === J.espada.nome));
const miraL = L => Math.atan2(L.dy, Math.abs(L.dx) || 0.01) * 0.9;                       // o sprite está sempre virado para a frente
/* O Luís transformado: voa, bate as asas e tem uma barra que mostra quanto tempo falta */
function desenhaLuisDragao(t, nums) {
  const L = M.luis, G = L.golpe, f = G ? lim(G.t / G.dur, 0, 1) : 0, z = 0.88 + 0.03 * Math.max(0, grauDe('dragao') - 1) + (J.sangue === 'inteiro' ? 0.13 : 0), y = L.y - L.alt, acaba = L.dragao < 2.4 && Math.sin(t * 22) > 0.2, mg = L.merg;
  if (mg) { const k = lim(mg.t / mg.dur, 0, 1); g.fillStyle = 'rgba(255,170,60,.28)'; g.strokeStyle = 'rgba(255,230,170,.9)'; g.lineWidth = 3; g.beginPath(); g.ellipse(mg.x, mg.y, 118 * k, 96 * k, 0, 0, TAU); g.fill(); g.stroke(); }
  if (L.esq) rasto.push({ x: L.x, y, v: L.vira, vida: 0.2, dr: 1 }); for (const r of rasto) if (r.dr) { g.globalAlpha = r.vida * 1.6; ator(dragaoLuis, r.x, r.y, z, r.v, t * 3, { el: L.corD, ox: 0.5, oy: 0, vira: 1 }); } g.globalAlpha = 1;
  if (L.soproD > 0) desenhaFogo(L.x, L.y, 40 + L.alt, Math.atan2(L.dy, L.dx), 1.04, 262, t, CORES_FOGO[L.corD] || CORES_FOGO.fogo);
  if (L.invul > 0.3 && !L.esq && !mg && Math.sin(t * 24) > 0.2) g.globalAlpha = 0.6; let vira2 = L.vira; if (G && G.n === 2) vira2 *= Math.cos(f * TAU) > 0 ? 1 : -1;
  g.save(); g.translate(L.x, y); if (mg) g.rotate(L.vira * 0.5 * Math.sin(lim(mg.t / mg.dur, 0, 1) * Math.PI)); else if (G) g.rotate(L.vira * Math.sin(f * Math.PI) * 0.32); else g.rotate(lim(L.vx / 900, -0.24, 0.24));
  ator(dragaoLuis, 0, 0, z, vira2, t * 3, { el: L.corD, rei: J.rei, humor: G || L.soproD > 0 || M.chefe ? 'raiva' : 'calmo', fase: L.soproD > 0 ? 'ativo' : undefined, nome: 'sopro', f: 1, ox: 0.5, oy: 0.1, vira: 1, halo: acaba ? '#ff5a4d' : CORES_D[L.corD][1] }); g.restore(); g.globalAlpha = 1;
  const w = 46, k = lim(L.dragao / (L.dragaoMax || 18), 0, 1); g.fillStyle = TINTA; g.beginPath(); g.roundRect(L.x - w / 2 - 3, L.y + 11, w + 6, 11, 5); g.fill(); g.fillStyle = acaba ? '#ff5a4d' : CORES_D[L.corD][0]; g.beginPath(); g.roundRect(L.x - w / 2, L.y + 14, Math.max(3, w * k), 5, 2.5); g.fill();
  nums.push([String(meuNivel()), L.x, y - 112 * z, 24, '#ffffff', 1]);
}
const CORES_FOGO = { fogo: ['#ff5a1f', '#ffac2b', '#fff0a3'], agua: ['#2f8fe0', '#8fdcf7', '#ffffff'], raio: ['#f0a01c', '#ffe27a', '#ffffff'], terra: ['#4c8a2a', '#9ad04a', '#f2ffc0'], luz: ['#ff7fd0', '#ffd9f1', '#ffffff'] };
function desenhaLuis(t, nums) {
  const L = M.luis; if (M.parado === 'morto') return; if (M.mascara) { desenhaMascara(t, nums); return; } if (L.dragao > 0) { desenhaLuisDragao(t, nums); return; } const G = L.golpe, f = G ? lim(G.t / G.dur, 0, 1) : 0, s = f * f * (3 - 2 * f), Ar = armaAtual(), z = 1.02 * (L.gigante > 0 ? 1.5 + 0.03 * Math.sin(t * 8) : 1), solta2 = J.arma === 'bumerangue' && M.tiros.some(b => b.volta), pos = { patamar: patamar(), rei: J.rei, meio: J.sangue === 'meio' ? L.corD === 'fogo' || !L.corD ? J.corD : L.corD : null, arma: solta2 ? 'nada' : J.arma, espada: J.espada && !solta2 ? LAMINAS[qualEspada()] : null, anda: L.anda, ox: 0.55, oy: lim(L.dy * 0.6, -0.7, 0.7), vira: 1, mira: Ar.tipo !== 'corte' && (L.mira > 0 || L.sopro > 0) ? miraL(L) : 0.12, coice: Ar.tipo === 'tiro' && L.mira > 0.14 ? 1 : 0 };
  if (L.esq) { rasto.push({ x: L.x, y: L.y, v: L.vira, vida: 0.24 }); } for (const r of rasto) if (!r.dr) { g.globalAlpha = r.vida * 1.5; ator(luis, r.x, r.y, z, r.v, L.passo, { ...pos, prata: true, anda: 1 }); } g.globalAlpha = 1;
  if (L.estrela > 0) { const c = ['#ff5a8f', '#ffc022', '#8fe05a', '#5fd0ff', '#b07cf0'][Math.floor(t * 14) % 5]; g.globalAlpha = L.estrela < 0.8 && Math.sin(t * 26) > 0 ? 0.12 : 0.36; e(L.x, L.y - 26 * z, 36 * z, 40 * z, c); g.globalAlpha = 1; if (Math.random() < 0.5) grao.push({ x: L.x + entre(-20, 20), y: L.y - entre(0, 50), vx: 0, vy: -40, vida: 0.4, r: 4, cor: c }); }
  if (L.invul > 0.3 && !L.esq && !(L.estrela > 0) && Math.sin(t * 24) > 0.1) g.globalAlpha = 0.45;
  let vira2 = L.vira, ang; if (G) { ang = G.n === 0 ? lerp(-1.5, 2.3, s) : G.n === 1 ? lerp(2.3, -1.3, s) : 1.5; const pes = Ar.golpes && !Ar.longo; if (G.n === 2) vira2 *= (pes && f < 0.4 ? 1 : Math.cos(f * TAU * (pes ? 1.6 : 1))) > 0 ? 1 : -1; if (pes && f < 0.4) ang = lerp(0.6, -1.1, f / 0.4); }
  if (L.sopro > 0) sopraFogo(L, t, z); auraPocoes(t);
  g.save(); g.translate(L.x, L.y); if (L.esq) g.rotate(L.esq.dx * 0.32); ator(luis, 0, 0, z, vira2, L.passo + t * 0.8, { ...pos, golpe: ang, humor: M.chefe || G || L.sopro > 0 ? 'raiva' : 'calmo', pisca: t % 4.1 < 0.12, halo: L.estrela > 0 ? '#ffe27a' : L.gigante > 0 ? '#b6ff9a' : L.forte > 0 ? '#ff9cc2' : '#ffffff' }); g.restore(); g.globalAlpha = 1;
  if (L.lento > 0) for (let i = 0; i < 4; i++) { const a = t * 5 + i * 1.57; e(L.x + Math.cos(a) * 17, L.y - 54 + Math.sin(a) * 5, 3.4, 3.4, '#ffffff'); }
  if (Ar.carga && L.recarga > 0) { const w = 30, k = 1 - L.recarga / Ar.recarga; g.fillStyle = TINTA; g.fillRect(L.x - w / 2 - 2, L.y + 9, w + 4, 8); g.fillStyle = '#ffc022'; g.fillRect(L.x - w / 2, L.y + 11, w * k, 4); } else if (Ar.carga && L.balas > 0 && L.balas < Ar.carga) for (let i = 0; i < L.balas; i++) e(L.x + (i - (L.balas - 1) / 2) * 5, L.y + 12, 1.9, 1.9, '#ffd84a');
  nums.push([String(meuNivel()), L.x, L.y - 69 * z, 24, '#ffffff', 1]);
}
/* Três riscos no ar, por onde passaram as garras */
function desenhaGarra(L) {
  const G = L.golpe, f = lim((G.t / G.dur - 0.12) / 0.7, 0, 1); if (f <= 0 || f >= 1) return; const an = Math.atan2(L.dy, L.dx), y = L.y - 20, [c, luz] = CORES_D[L.corD], ab = G.n === 2 ? 2.7 : 1.05, s = G.n === 1 ? -1 : 1; g.lineCap = 'round';
  for (const [i, r] of [[0, 0.62], [1, 0.82], [2, 1.02]]) { const R = G.alc * r, a0 = an - ab * s, a1 = an + ab * s, ini = lerp(a0, a1, lim(f * 1.5 - 0.5, 0, 1)), fim = lerp(a0, a1, lim(f * 1.6, 0, 1)); for (const [cor, w] of [[c, 11], [luz, 4.4]]) { g.globalAlpha = (1 - f) * 1.2; g.strokeStyle = cor; g.lineWidth = w * (1 - i * 0.14); g.beginPath(); g.arc(L.x, y, R, ini, fim, s < 0); g.stroke(); } } g.globalAlpha = 1;
}
/* O fogo que sai da boca do Luís */
function sopraFogo(L, t, z) { desenhaFogo(L.x, L.y, 30 * z, Math.atan2(L.dy, L.dx), 0.96, 206, t, ['#ff5a1f', '#ffac2b', '#fff0a3']); }
function desenhaCorte(L) {
  if (L.golpe.garra) { desenhaGarra(L); return; } const G = L.golpe, A9 = armaAtual(), pes = !!A9.golpes && !A9.longo, ini = pes ? 0.4 : 0.12, f = lim((G.t / G.dur - ini) / (pes ? 0.44 : 0.68), 0, 1); if (f <= 0 || f >= 1) return; const c = A9.golpes ? { sombra: { chicote: '#6bab34', tridente: '#4fb8f5', martelo: '#f0c81c' }[J.arma] || '#93a0b6' } : J.espada ? LAMINAS[qualEspada()] : LAMINAS[0], an = Math.atan2(L.dy, L.dx), r1 = G.alc + 14, r0 = r1 * (pes ? 0.42 : 0.55), y = L.y - 14; let a0, a1;
  if (G.n === 2) { a0 = an - 2.4 + f * 7; a1 = a0 - Math.min(5.2, f * 9); } else { const s = G.n ? -1 : 1; a0 = an + s * (-1.35 + f * 2.7); a1 = an + s * -1.35 - 0.05 * s + s * Math.max(0, f - 0.5) * 2.6; }
  g.globalAlpha = Math.min(1, (1 - f) * 2.6) * 0.92; for (const [ra, rb, cor] of [[r1, r0, c.sombra], [r1 - 2, r1 - (pes ? 17 : 11), '#ffffff']]) { g.fillStyle = cor; g.beginPath(); g.arc(L.x, y, ra, a1, a0, a0 < a1); g.arc(L.x, y, rb, a0, a1, a0 >= a1); g.closePath(); g.fill(); } g.globalAlpha = 1;
}
function desenhaEnf(q) {
  const f = 1 - q.vida / q.max; g.save(); g.translate(q.x, q.y); passe = 0;
  if (q.tipo === 'raiz') { const h = Math.sin(Math.min(1, f * 1.8) * Math.PI) * 1; for (const p of [1, 0]) { passe = p; corLinha = TINTA; largLinha = 4; for (const [x, a, s] of [[-13, -0.35, 0.8], [12, 0.3, 0.86], [0, 0, 1.1]]) grupo(x, 4, a, s, Math.max(0.05, h) * s, () => F('M-7 0 C-8 -18 -3 -34 3 -50 C5 -34 9 -16 7 0Z', p ? '' : '#8a5a3c')); } passe = 0; }
  else if (q.tipo === 'raio') { g.globalAlpha = 1 - f; const r = semente(q.s); for (const [w, c] of [[13, 'rgba(255,240,120,.5)'], [6, '#fff06a'], [2.6, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; const z = semente(q.s); g.beginPath(); g.moveTo(z() * 60 - 30, -420); for (let y = -350; y < 0; y += 58) g.lineTo((z() - 0.5) * 46, y); g.lineTo(0, 0); g.stroke(); } void r; }
  else if (q.tipo === 'bum') { const R = q.r * (0.5 + 0.6 * Math.sqrt(f)); g.globalAlpha = 1 - f; for (const [k, c] of [[1, q.c[0]], [0.72, q.c[1]], [0.4, '#ffffff']]) e(0, -6, R * k, R * 0.86 * k, c); }
  else if (q.tipo === 'fogo') { g.rotate(q.ang); g.globalAlpha = 1 - f; e(q.r * 0.5, 0, q.r * 1.1, q.r * 0.6, '#ff8a1f'); e(q.r * 0.4, 0, q.r * 0.7, q.r * 0.36, '#fff0a3'); }
  else if (q.tipo === 'foto' || q.tipo === 'salto') desenhaEnfV(q, f);
  else if (q.tipo === 'tentaculo') { const h = Math.sin(Math.min(1, f * 1.7) * Math.PI); for (const p of [1, 0]) { passe = p; corLinha = TINTA; largLinha = 4; grupo(0, 6, 0, 1, Math.max(0.06, h), () => { T('M-2 0 C-10 -20 8 -34 0 -56 C-3 -66 8 -70 12 -62', '#a653cf', 12); if (!passe) for (const [x, y] of [[-5, -14], [0, -28], [2, -42], [0, -55]]) e(x, y, 2.6, 2.2, '#f3b6ff'); }); } passe = 0; e(0, 5, 22, 9, 'rgba(40,120,170,.5)'); }
  else if (q.tipo === 'racha') { g.globalAlpha = 1 - f * f; rasgo(0, -q.r * 0.7, q.r * 0.36, q.r * 1.15 * Math.sin(Math.min(1, f * 2.2) * Math.PI / 2), relogio, 80 + (q.s % 7)); g.globalAlpha = 1; }
  else if (q.tipo === 'nuvem') { g.globalAlpha = (1 - f) * 0.7; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; e(Math.cos(a) * q.r * (0.3 + f * 0.6), Math.sin(a) * q.r * 0.8 * (0.3 + f * 0.6), 17, 15, i % 2 ? '#c493e6' : '#d9f27a'); } }
  g.restore();
}
/* Setas na borda do ecrã: para onde ir e de onde vem o perigo */
function setas(Fz) {
  const L = M.luis, alvos = [];
  if (M.academia) setasCap(alvos); else if (M.lugar) { if (LUGAR[M.lugar].setas) LUGAR[M.lugar].setas(alvos); } else if (M.i < 0) {
    if (M.raide) { const m = M.monstros.filter(q => q.ladraoVila && !(q.nasce > 0)).sort((a, b) => dist(a, L) - dist(b, L))[0]; if (m && !(M.raide.quatro && relogio - (M.raide.viuL || 0) < 5)) alvos.push([m, perdes, '']); }
    else { const tr = M.monstros.find(m => m.treino); if (tr) alvos.push([tr, ganhas, '1']); else if (J.fechadas === 2 && !J.feitos.noite) alvos.push([M.gente.find(p => p.quem === 'ines') || L, '#ffd84a', 'Inês']); else if (J.feitos.treino) { setasCap(alvos); setasLivro(alvos); if (J.andar < 1 && !primeiroDia()) alvos.push([{ x: LUGARES.torre.x, y: LUGARES.torre.y + 10 }, '#cdb4ff', 'Enigmas']); const p = podeIrCela() ? M.portais[3] : podeCerco() ? null : M.portais.find(q => q.i === J.fechadas); if (p && !portaCap(p.i)) alvos.push([{ x: p.x, y: p.y - 40 }, '#ff9cc2', J.fechadas === TORRE ? 'Torre' : podeIrCela() ? 'Cela' : '']); if (podeCerco()) { const q = M.gente.find(x => x.quem === 'guarda'); if (q) alvos.push([q, '#ffd84a', 'Batalha']); } setasAldeia(alvos); } }
  } else if (M.fim) { if (M.princesa) alvos.push([M.princesa, '#ffd3e4', '']); if (M.gaiola && !M.gaiola.aberta) alvos.push([M.gaiola, '#ffe27a', 'Mãe e pai']); }
  else if (!M.chefe) {
    if (M.alma) alvos.push([M.alma, '#8feaff', '+' + numeroM(M.alma.valor)]);
    if (!J.tenentes[M.i] && fechadasAqui() >= 2) alvos.push([M.meio, '#ffd84a', FENDAS[M.i].tenente.nome]); else { const b = M.brechas.filter(q => !q.fechada).sort((a, c) => dist(a, L) - dist(c, L))[0]; if (b) alvos.push([b, '#ff9cc2', DESAFIOS[b.tipo].nome]); else if (M.guarda) alvos.push([M.guarda, '#ffd84a', M.i === TORRE ? '' : M.guarda.nome]); }
    if (M.jaula && !M.jaula.aberta && dist(M.jaula, L) < 700) alvos.push([M.jaula, '#ffffff', 'socorro!']); const bau = M.itens.find(i => i.tipo === 'bau' && !i.aberto); if (bau && dist(bau, L) < 620) alvos.push([bau, '#ffffff', 'baú']);
    const pd = M.pedras.filter(q => !q.feita && dist(q, L) < 560).sort((a, c) => dist(a, L) - dist(c, L))[0]; if (pd) alvos.push([pd, '#cdb4ff', 'enigma']);
    setasAldeia(alvos); for (const m of M.monstros) if (m.alerta && dist(m, L) < 420) alvos.push([m, m.nivel > Fz ? perdes : '#ffb08a', '']);
  }
  const postas = [];
  for (const [o, cor, txt] of alvos) {
    const sx = W / 2 + (o.x - cam.x) * ESC, sy = H / 2 + (o.y - cam.y) * ESC, x0 = 34, x1 = W - 34, y0 = H < 480 ? 62 : dicaT > 0 ? 200 : 134, y1 = H - 40; if (sx > x0 - 10 && sx < x1 + 10 && sy > y0 - 50 && sy < y1 + 20) continue;
    const cx = W / 2, cy = (y0 + y1) / 2, dx = sx - cx, dy = sy - cy, k = Math.min((x1 - x0) / 2 / Math.abs(dx || 1), (y1 - y0) / 2 / Math.abs(dy || 1)), x = cx + dx * k, y = cy + dy * k, an = Math.atan2(dy, dx), p = Math.sin(relogio * 6) * 2.5; if (postas.some(q => Math.hypot(q[0] - x, q[1] - y) < 46)) continue; postas.push([x, y]);
    g.save(); g.translate(x + Math.cos(an) * p, y + Math.sin(an) * p); g.rotate(an); g.fillStyle = cor; g.strokeStyle = TINTA; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(15, 0); g.lineTo(-8, -13); g.lineTo(-3, 0); g.lineTo(-8, 13); g.closePath(); g.stroke(); g.fill(); g.restore();
    if (txt) { g.font = '800 17px Grenze, Georgia, serif'; const w = g.measureText(txt).width / 2 + 6; numeroCena(txt, lim(x - Math.cos(an) * (18 + w), w + 4, W - w - 4), y - Math.sin(an) * 26, 17, cor); }
  }
}
let ar = [];
function noAr(tema, dt) {
  g.setTransform(DPR, 0, 0, DPR, 0, 0); if (ar.length !== 26) ar = Array.from({ length: 26 }, () => ({ x: Math.random(), y: Math.random(), v: 0.5 + Math.random(), f: Math.random() * 9 })); const n = tema.ar, sobe = n !== 'neve' && n !== 'cinza' && n !== 'chuva';
  for (const p of ar) { p.y += (sobe ? -1 : 1) * p.v * dt * (n === 'neve' ? 0.075 : n === 'chuva' ? 0.5 : 0.035); p.x += Math.sin(relogio * 0.9 + p.f) * dt * 0.014; p.y = (p.y + 1) % 1; p.x = (p.x + 1) % 1; const x = ((p.x - cam.x / 900) % 1 + 1) % 1 * W, y = ((p.y - cam.y / 900) % 1 + 1) % 1 * H, r = (n === 'neve' ? 2.4 : 1.7) * p.v + 0.6; g.globalAlpha = n === 'neve' ? 0.95 : 0.4 + 0.4 * Math.sin(relogio * 2 + p.f); e(x, y, r, r, { neve: '#ffffff', cinza: '#d8cbbd', esporo: '#e6ffb0', faulha: '#ffa63d', estrela: '#ffd3e4', bolha: '#ffffff', chuva: '#c9d8ff' }[n]); } g.globalAlpha = 1;
}
let vinheta = null, vinhetaDor = null;
function fazVinhetas() { const faz = (c, a, b) => { const v = g.createRadialGradient(W / 2, H * 0.48, Math.min(W, H) * a, W / 2, H * 0.5, Math.max(W, H) * b); v.addColorStop(0, c + '0)'); v.addColorStop(1, c + '1)'); return v; }; vinheta = faz('rgba(20,6,18,', 0.42, 0.95); vinhetaDor = faz('rgba(230,20,50,', 0.3, 0.72); }
function desenhaVinheta() {
  if (!vinheta) fazVinhetas();
  g.globalAlpha = 0.72; g.fillStyle = vinheta; g.fillRect(0, 0, W, H); const L = M.luis, baixo = L.vida > 0 && L.vida < vidaMax() * 0.3 ? 0.3 + 0.16 * Math.sin(relogio * 6) : 0, q = Math.max(dorT * 1.3, baixo); if (q > 0) { g.globalAlpha = Math.min(0.75, q); g.fillStyle = vinhetaDor; g.fillRect(0, 0, W, H); } g.globalAlpha = 1;
  if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
}
/* Antes de cada chefe, os dois números frente a frente */
function desenhaApresenta() {
  const c = apresenta, f = c.t / c.dura, a = lim(f * 8, 0, 1) * lim((1 - f) * 9, 0, 1), h = Math.min(H * 0.4, 290), y = H * 0.44, m = c.m; g.globalAlpha = 0.94 * a; g.fillStyle = '#1d0817'; g.fillRect(0, y - h / 2 * a, W, h * a); g.globalAlpha = 1; g.fillStyle = '#ff4a5e'; g.fillRect(0, y - h / 2 * a - 5, W, 5); g.fillRect(0, y + h / 2 * a, W, 5); if (a < 0.4) return;
  const meio = Math.min(W * 0.25, 190), es = h / 150, k = 1 - Math.pow(1 - lim(f * 4, 0, 1), 3), chao = y + h * 0.27, xa = lerp(-90, W / 2 - meio, k), xb = lerp(W + 110, W / 2 + meio, k); e(xa, chao + 2, 26 * es, 8 * es, 'rgba(255,74,94,.22)'); e(xb, chao + 2, 34 * es, 9 * es, 'rgba(255,74,94,.22)');
  ator(luis, xa, chao, es * 1.15, 1, relogio * 3, { patamar: patamar(), arma: J.arma, espada: J.espada ? LAMINAS[qualEspada()] : null, humor: 'raiva', ox: 1, oy: 0, vira: 1, halo: '#fff' });
  ator(BICHOS[m.esp], xb, chao, es * (m.esp === 'dragaoG' ? 0.74 : m.gente && !['flecha', 'lutador', 'polvora'].includes(m.esp) ? 1.05 : m.quem === 'gigante' ? 1.1 : 1.2), -1, relogio * 3, { esp: m.esp, quem: m.quem, caos: m.caos, armado: 1, humor: 'raiva', ox: 1, oy: 0, vira: 1 });
  g.globalAlpha = 1; const nm = Maius(nomeDe(m)), t1 = Math.min(42, W * 0.86 / nm.length * 1.9, h * 0.17); numeroCena(nm, W / 2, y - h * 0.38, t1, '#ffffff'); const na = numero(forca()), nb = numero(m.nivel), t2 = Math.min(38, h * 0.15, (meio * 2 - 14) / Math.max(na.length, nb.length) * 1.8);
  numeroCena(na, xa, y + h * 0.4, t2, '#ffffff'); numeroCena(nb, xb, y + h * 0.4, t2, m.nivel > forca() ? perdes : m.nivel < forca() ? ganhas : empatas); numeroCena('vs', W / 2, y + h * 0.06, Math.min(34, h * 0.13), '#ffd84a'); if (elemDe(m)) marcaElem(elemDe(m), xb + 40 * es * 0.9, chao - 6 * es, es * 0.72); if (m.cansadoDe) numeroCena('Ainda está cansado da última luta!', W / 2, y + h / 2 + 24, 18, '#ffd84a');
}

/* ---------- Duelo à Velho Oeste ---------- */
function comecaDuelo(m, N, final, op) {                                 // op = { titulo, depois(venceu) }, para os duelos do torneio
  estado = 'duelo'; largaTudo(); mostra('duelo'); const r = final ? [0.5, 0.7] : [[0.7, 0.92], [0.6, 0.82], [0.54, 0.72], [0.48, 0.66]][lim(M.i, 0, 3)], k = lim(1.16 - progresso() * 0.05, 0.86, 1.16);
  duelo = { m, N, final, op, fase: 'le', t: 0, espera: 0, dele: entre(r[0], r[1]) * k, falsa: 0 }; $('dTitulo').textContent = op ? op.titulo : `Nível ${N} contra nível ${N}`; $('dGrito').textContent = '';
  $('dTexto').textContent = `Empate! Ganha quem atacar primeiro. Quando aparecer AGORA, ${dedo ? 'toca no ecrã' : 'carrega em espaço ou clica'}.`; Som.musica(null); Som.toca('sino'); vozDuelo(['dTexto']);
}
function tocaDuelo() {
  const q = duelo; if (!q) return; if (q.fase === 'le') { if (q.t > 0.7) esperaDuelo(); return; }
  if (q.fase === 'espera') { if (q.t < 0.25) return; q.falsa++; if (q.falsa > 1) { q.minha = null; q.venceu = false; terminaDuelo('Cedo demais!'); } else { q.fase = 'le'; q.t = 0; $('dTexto').textContent = 'Cedo demais! Só tens mais uma hipótese. Espera pelo AGORA.'; Som.toca('nao'); vozDuelo(['dTexto']); } return; }
  if (q.fase === 'agora') { q.minha = q.t; q.venceu = q.minha < q.dele; terminaDuelo(q.venceu ? 'Foste mais rápido!' : 'Ele foi mais rápido!'); return; } if (q.fase === 'fim' && q.t > 1) saiDuelo();
}
function esperaDuelo() { if (Voz.aLer) Voz.para(); duelo.fase = 'espera'; duelo.t = 0; duelo.espera = entre(1.2, 3.1); $('dTexto').textContent = 'Espera...'; }
function terminaDuelo(txt) { const q = duelo; q.fase = 'fim'; q.t = 0; $('dGrito').textContent = ''; const s = v => v.toFixed(2).replace('.', ',') + ' s'; $('dTitulo').textContent = txt; $('dTexto').textContent = q.minha === null ? 'Atacaste antes do AGORA e ele acertou-te.' : `Tu: ${s(q.minha)}. Ele: ${s(q.venceu ? q.dele : Math.min(q.dele, q.minha - 0.01))}.`; Som.toca('golpe'); clareia(0.9); setTimeout(() => Som.toca(q.venceu ? 'grande' : 'perde'), 260); vozDuelo(['dTitulo']); }
function saiDuelo() {
  const q = duelo, m = q.m; duelo = null; estado = 'jogo'; mostra('hud'); M.parado = null; Som.musica(M.chefe ? 'luta' : musicaDaqui()); if (q.op) { q.op.depois(!!q.venceu); return; }
  if (q.final) { if (q.venceu) { m.duelou = true; vence(m); } else { m.vida = m.vidaMax * 0.2; m.tonto = 0.6; m.acao = null; M.luis.invul = 1.5; M.luis.vida = Math.max(1, M.luis.vida - 30); dica('O Barão recuperou forças. Ataca outra vez!', 4); } return; }
  if (q.venceu) { J.feitos['espelho' + M.i] = 1; m.nivel = forca() + 3; vence(m); dica('Venceste o Cavaleiro-Espelho!', 4); solta('pocao', m.x, m.y); } else { M.luis.invul = 2.5; const L = M.luis; L.ex = (L.x - m.x || 1) * 12; L.ey = (L.y - m.y || 1) * 12; fereLuisDireto(35, m); }
}
function fereLuisDireto(v, m) { const L = M.luis; L.vida -= v; diz('dor', { v }); if (L.vida <= 0) cai({ esp: m.esp, nivel: m.nivel, x: m.x, y: m.y }); }
function desenhaDuelo(dt) {
  const q = duelo; q.t += dt; if (q.fase === 'le' && q.t > (q.lendo ? 11 : 3)) esperaDuelo();
  if (q.fase === 'espera' && q.t > q.espera) { q.fase = 'agora'; q.t = 0; $('dGrito').textContent = 'AGORA!'; $('dTexto').textContent = 'Toca!'; Som.toca('sino'); clareia(0.5, '#ffffff'); }
  if (q.fase === 'agora' && q.t > q.dele + 0.35) { q.minha = q.t; q.venceu = false; terminaDuelo('Ele foi mais rápido!'); } if (q.fase === 'fim' && q.t > 3.4) { saiDuelo(); return; }
  g.setTransform(DPR, 0, 0, DPR, 0, 0); passe = 0; const hz = H * 0.62, u = lim(Math.min(W / 390, H / 700), 0.75, 1.9), cs = g.createLinearGradient(0, 0, 0, hz); cs.addColorStop(0, '#f2703d'); cs.addColorStop(1, '#ffd889'); g.fillStyle = cs; g.fillRect(0, 0, W, H);
  e(W / 2, hz - 60 * u, 118 * u, 118 * u, '#ffe9ab'); e(W / 2, hz - 60 * u, 92 * u, 92 * u, '#fff8da'); g.fillStyle = '#cf6338'; for (const [x, w, h] of [[-0.02, 0.22, 90], [0.24, 0.1, 50], [0.74, 0.12, 64], [0.86, 0.2, 110]]) { g.beginPath(); g.moveTo(W * x - 14 * u, hz + 4); g.lineTo(W * x, hz - h * u); g.lineTo(W * (x + w), hz - h * u); g.lineTo(W * (x + w) + 18 * u, hz + 4); g.fill(); }
  g.fillStyle = '#a9492f'; g.fillRect(0, hz, W, H - hz); g.fillStyle = '#c05a37'; g.fillRect(0, hz, W, 16 * u); const r = semente(3); for (let i = 0; i < 26; i++) e(r() * W, hz + 30 * u + r() * (H - hz), (4 + r() * 14) * u, 2.4 * u, '#8f3b29');
  const bola = ((relogio * 46) % (W + 160)) - 80; g.save(); g.translate(bola, hz + 44 * u - Math.abs(Math.sin(relogio * 3)) * 16 * u); g.rotate(relogio * 3); g.strokeStyle = '#7a4a2a'; g.lineWidth = 2.4 * u; g.beginPath(); for (let i = 0; i < 5; i++) g.ellipse(0, 0, 15 * u, (4 + i * 2.4) * u, i * 0.7, 0, TAU); g.stroke(); g.restore();
  const k = 2.4 * u, y = Math.min(hz + 92 * u, H - 112), atac = q.fase === 'fim' ? Math.min(1, q.t * 7) : 0, tomba = q.fase === 'fim' ? lim((q.t - 0.25) * 2.4, 0, 1) : 0, xa = lerp(W * 0.24, q.venceu ? W * 0.68 : W * 0.24, atac), xb = lerp(W * 0.76, q.fase === 'fim' && !q.venceu ? W * 0.32 : W * 0.76, atac);
  const boneco = (fn, x, esc, vira, o, cai2) => { e(x, y + 2, 20 * esc, 6 * esc, 'rgba(60,16,16,.4)'); g.save(); g.translate(x, y); if (cai2) { g.rotate(-vira * cai2 * 1.45); g.globalAlpha = 1 - cai2 * 0.35; } ator(fn, q.fase === 'espera' ? Math.sin(relogio * 34) * 0.8 : 0, 0, esc, vira, relogio, o); g.restore(); };
  boneco(luis, xa, k, 1, { patamar: patamar(), espada: J.espada ? LAMINAS[qualEspada()] : LAMINAS[0], humor: tomba && !q.venceu ? 'tonto' : 'raiva', ox: 1, oy: 0, vira: 1, halo: '#fff', golpe: atac && q.venceu ? 1.9 : 0.62 }, !q.venceu && q.fase === 'fim' ? tomba : 0);
  boneco(BICHOS[q.m.esp], xb, q.m.esp === 'barao' ? k * 0.86 : k, -1, { esp: q.m.esp, quem: q.m.quem, armado: 1, humor: tomba && q.venceu ? 'tonto' : 'raiva', ox: 1, oy: 0, vira: 1, fase: atac && !q.venceu ? 'ativo' : undefined, f: atac }, q.venceu && q.fase === 'fim' ? tomba : 0);
  if (q.fase === 'fim' && q.t < 0.4) { g.strokeStyle = '#fff'; g.lineWidth = 9 * u * (1 - q.t * 2.5); g.beginPath(); const cx = q.venceu ? xb : xa; g.moveTo(cx - 80 * u, y - 130 * u); g.lineTo(cx + 80 * u, y - 8 * u); g.stroke(); } if (clarao > 0) { g.globalAlpha = Math.min(1, clarao); g.fillStyle = corClarao; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
}

/* ---------- O que acontece quando... ---------- */
const longe = o => dist(o, M.luis) > 440; let efT = 0;
const enf = (tipo, x, y, vida, o) => enfs.push(Object.assign({ tipo, x, y, vida, max: vida, s: Math.random() * 1e6 | 0 }, o));
const REACOES = {
  ataca({ n, pesado }) { if (pesado) setTimeout(() => { if (!M || !M.luis.golpe) return; Som.toca('pesado'); treme(6); }, 230); else Som.toca('corte', n); },
  atira({ a, x, y, ang }) { Som.toca({ pistola: 'pistola', canhao: 'canhao', arco: 'arco', bumerangue: 'bume', varinha: 'labareda' }[a]); if (a === 'varinha') faiscas(x, y, 4, ['#ff7a1f', '#ffe27a'], 110, 4); if (a === 'pistola' || a === 'canhao') { faiscas(x, y, a === 'canhao' ? 12 : 4, ['#ffd84a', '#ffffff', '#ff8a1f'], a === 'canhao' ? 190 : 120, a === 'canhao' ? 6 : 3.4); enf('fogo', x, y, 0.12, { r: a === 'canhao' ? 24 : 12, ang }); } if (a === 'canhao') treme(7); },
  explode({ x, y, r }) { enf('bum', x, y, 0.36, { r: r * 1.05, c: ['#ff7a1f', '#ffd24a'] }); faiscas(x, y - 8, 16, ['#ff7a1f', '#ffd24a', '#5a4a5c'], 260, 6); treme(9); Som.toca('bum'); },
  garra({ n }) { Som.toca('garra', n); if (n === 2) treme(4); },
  eficaz({ m, ef, leve }) { if (leve && Math.random() < 0.72) return; if (relogio - efT < 0.34 || relogio - (m.efT || 0) < 0.8) return; efT = m.efT = relogio; const y = m.y - ALTURA[m.esp] * escala(m) - 26; if (ef > 1) { letreiro('Forte!', m.x + entre(-8, 8), y, '#8fe05a', 25, 0.85); faiscas(m.x, m.y - m.r, 8, ['#8fe05a', '#ffffff'], 210, 4); Som.toca('forte'); umaVez('elForte', 'Escolheste o poder certo! Contra este inimigo, bate quase a dobrar.', 4.5); } else { letreiro('Fraco...', m.x + entre(-8, 8), y, '#c9bfd4', 21, 0.8); Som.toca('fraco'); umaVez('elFraco', 'Esse poder faz-lhe pouco. Olha para o símbolo ao lado do nível dele e muda de elemento!', 5.5); } },
  poderD({ p, el }) { const L = M.luis, [c, luz] = CORES_D[el]; letreiro(PODERES_D[p].nome + '!', L.x, L.y - 122, luz, 28, 1); if (p === 'rugido') { for (const r of [130, 200, 260]) anel(L.x, L.y - 20, r, c, 0.55, 13); treme(15); Som.toca('rugeD'); clareia(0.25, luz); } else if (p === 'sopro') { Som.toca('p_sopro'); treme(5); } else Som.toca('voo'); },
  mergulhou({ x, y, el }) { const [c, luz] = CORES_D[el]; anel(x, y, 150, luz, 0.5, 16); anel(x, y, 90, c, 0.4, 10); enf('bum', x, y, 0.4, { r: 118, c: [c, luz] }); faiscas(x, y - 6, 34, [c, luz, '#d8cbbd'], 330, 7); treme(16); Som.toca('aterra'); Som.toca('bum'); },
  acabou({ p }) { Som.toca('fimPoder'); if (p === 'dragao' && M) { faiscas(M.luis.x, M.luis.y - 20, 26, ['#ffffff', '#ffc22e', CORES_D[M.luis.corD][0]], 220, 6); anel(M.luis.x, M.luis.y - 12, 100, '#ffffff', 0.5, 10); } if (p === 'clone' && M) faiscas(M.luis.x, M.luis.y - 10, 10, ['#a9b8ff', '#ffffff'], 130); }, pisada() { const L = M.luis; anel(L.x, L.y, 66, '#dcffc9', 0.32, 9); treme(6); Som.toca('pisada'); faiscas(L.x, L.y, 6, ['#d8cbbd', '#ffffff'], 130); }, labareda() { if (Math.random() < 0.5) Som.toca('labareda'); }, estrelaCai({ x, y, raio }) { enf('bum', x, y, 0.34, { r: raio, c: ['#ff7fd0', '#ffe27a'] }); faiscas(x, y - 6, 9, ['#ffe27a', '#ff7fd0', '#ffffff'], 210, 5); if (!longe({ x, y })) { treme(5); Som.toca('estrelaCai'); } }, cheio() { dica('A tua vida já está cheia!', 2); Som.toca('nao'); },
  golpe({ m, num, forte, leve }) { if (leve) { if (Math.random() < 0.45) { letreiro('−' + numeroM(num), m.x + entre(-12, 12), m.y - ALTURA[m.esp] * escala(m) * 0.7, '#fff3d0', 16, 0.5); faiscas(m.x, m.y - m.r * 0.7, 2, coresDe(m).concat('#ffffff'), 120, 3); } return; } const L = M.luis, x = (m.x * 0.6 + L.x * 0.4), y = m.y - m.r * 0.7; letreiro('−' + numeroM(num), m.x + entre(-9, 9), m.y - ALTURA[m.esp] * escala(m) * 0.72, forte ? '#ffe27a' : '#ffffff', forte ? 27 : 19, 0.7); faiscas(x, y, forte ? 12 : 6, coresDe(m).concat('#ffffff'), forte ? 230 : 150, forte ? 5 : 3.4); treme(forte ? 6 : 2.4); Som.toca('bate', forte); if (forte) anel(x, y, 46, '#ffffff', 0.25, 6); },
  tlim({ m }) { faiscas(m.x, m.y - m.r, 5, ['#ffffff', '#ffe27a'], 170, 3); Som.toca('tlim'); if (m.bloqueia) umaVez('bloqueia', 'O escudo dele trava os teus golpes. Espera que ele ataque, esquiva e bate a seguir!', 5.5); else if (m.esc) umaVez('escudoTlim', 'O escudo não parte assim. Bate no cristal com a resposta certa!', 5); },
  esquiva() { faiscas(M.luis.x, M.luis.y, 7, ['#ffffff', '#d8cbbd'], 90, 4); Som.toca('esquiva'); },
  defende({ x, y }) { faiscas(x, y, 6, ['#ffffff', '#ffd3e4'], 170, 3); Som.toca('tlim'); umaVez('defende', 'Boa! A espada também desfaz os tiros.', 3); },
  dor({ v }) { const L = M.luis; letreiro('−' + v, L.x, L.y - 88, perdes, 25, 0.9); dorT = 0.55; treme(9); Som.toca('dor'); faiscas(L.x, L.y - 20, 8, ['#ff5a5f', '#ffffff'], 170, 4); combo = 0; if (L.vida > 0 && L.vida < vidaMax() * 0.4 && J.pocoes) umaVez('bebe', 'Tens pouca vida! Bebe uma poção no botão do frasco.', 4); },
  cura({ v }) { letreiro('+' + v, M.luis.x, M.luis.y - 88, '#8fe05a', 23, 0.9); faiscas(M.luis.x, M.luis.y - 14, 10, ['#8fe05a', '#ffffff'], 110); Som.toca('cura'); },
  fonte() { faiscas(M.luis.x, M.luis.y - 14, 5, ['#7fe0d8', '#ffffff'], 90, 3.4); Som.toca('fala', 660); umaVez('fonte', 'A fonte cura-te. Fica aqui um bocadinho.', 3.5); },
  alerta({ m }) { if (longe(m)) return; letreiro('!', m.x, m.y - ALTURA[m.esp] * escala(m) - 20, '#ffde4a', 34, 0.7); Som.toca('alerta'); },
  prepara({ m, nome }) { if (longe(m)) return; if (GOLPES[nome].dano > 16 || chefao(m)) Som.toca('prepara'); umaVez('golpe', dedo ? 'O vermelho mostra onde ele vai bater. Carrega em ESQUIVAR!' : 'O vermelho mostra onde ele vai bater. Esquiva com Shift ou K!', 5); },
  dispara({ m, nome }) { if (longe(m)) return; const mo = GOLPES[nome].modo; Som.toca({ corte: 'corte', gira: 'corte', tiro: 'disparo', marca: 'disparo', feixe: 'trovao', investe: 'esquiva', pulo: 'esquiva', salta: 'esquiva', some: 'portal', sopro: 'p_sopro' }[mo] || 'toque', 1); if (mo === 'corte' && m.acao) { const a = m.acao, r = GOLPES[nome].raio; faiscas(m.x + a.dx * r * 0.7, m.y + a.dy * r * 0.7, 6, ['#ffffff', '#ffd0a8'], 140, 3.4); } if (mo === 'some') faiscas(m.x, m.y - 20, 16, coresDe(m), 150, 5); },
  aparece({ m }) { faiscas(m.x, m.y - 20, 16, coresDe(m).concat('#ffffff'), 170, 5); Som.toca('espada'); },
  nuvem({ m, raio }) { enf('nuvem', m.x, m.y - 8, 0.6, { r: raio }); Som.toca('neve'); },
  invoca({ m }) { anel(m.x, m.y - 10, 110, ROSA, 0.6, 9); Som.toca('ruge'); },
  aterra({ m }) { if (longe(m)) return; treme(m.r > 40 ? 13 : 7); anel(m.x, m.y, m.r * 2, '#ffffff', 0.4, 9); faiscas(m.x, m.y, 12, ['#ffffff', '#d8cbbd'], 170); Som.toca('aterra'); },
  rebenta(q) { const c = { bomba: ['#ff7a1f', '#ffd24a'], fogo: ['#ff5a1f', '#ffac2b'], raiz: ['#8a5a3c', '#d9f27a'], cai: ['#5a529c', '#d8f5ff'], tentaculo: ['#7b35a6', '#f3b6ff'], raio: ['#f0c81c', '#ffffff'], racha: ['#ff2e8e', '#ffffff'] }[q.tipo] || ['#ff2e7e', '#ffd3e4']; if (q.tipo === 'raiz') enf('raiz', q.x, q.y + 6, 0.5); else if (q.tipo === 'tentaculo') enf('tentaculo', q.x, q.y + 6, 0.6); else if (q.tipo === 'raio') { enf('raio', q.x, q.y, 0.36); enf('bum', q.x, q.y, 0.3, { r: q.raio, c }); } else if (q.tipo === 'racha') enf('racha', q.x, q.y, 0.55, { r: q.raio }); else enf('bum', q.x, q.y, 0.36, { r: q.raio, c }); faiscas(q.x, q.y - 6, 9, c, 190); if (!longe(q)) { treme(q.tipo === 'bomba' ? 8 : 4); Som.toca(q.tipo === 'raiz' || q.tipo === 'tentaculo' ? 'aterra' : q.tipo === 'raio' ? 'trovao' : 'bum'); } },
  raiz({ x, y }) { enf('raiz', x, y + 6, 0.7); }, relampago({ x, y }) { enf('raio', x, y, 0.4); enf('bum', x, y, 0.3, { r: 40, c: ['#fff06a', '#ffffff'] }); treme(8); Som.toca('trovao'); }, gela() { Som.toca('gelo'); }, chamusca({ x, y }) { enf('bum', x, y, 0.3, { r: 26, c: ['#ff7a1f', '#ffd24a'] }); Som.toca('bate', 1); },
  poder({ p }) {
    const L = M.luis, q = PODERES[p]; letreiro(q.nome + '!', L.x, L.y - 104, q.luz, 28, 1.2); clareia(p === 'cura' || p === 'clone' ? 0.25 : 0.45, q.cor); anel(L.x, L.y - 6, 170, q.cor, 0.6, 14); faiscas(L.x, L.y - 20, 26, [q.cor, q.luz], 260, 6); treme(9); Som.toca(q.dragao ? 'poder' : 'p_' + p); if (p === 'dragao') letreiros.pop();
    if (p === 'dragao') { const [c, luz] = CORES_D[L.corD]; for (const r of [120, 190, 260]) anel(L.x, L.y - 20, r, c, 0.7, 16); faiscas(L.x, L.y - 30, 44, [c, luz, '#ffffff'], 360, 8); treme(18); clareia(0.8, luz); Som.toca('rugeD'); if (J.feitos.azrakh) setTimeout(() => falaAz(escolhe(FALAS_AZ.dragao), 2.6), 1500); umaVez('dragao1', dedo ? 'És um DRAGÃO! Os três botões são agora poderes de dragão. Experimenta!' : 'És um DRAGÃO! As teclas 1, 2 e 3 são agora poderes de dragão.', 6); }
    if (p === 'terra') for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, r = k % 2 ? 74 : 122; enf('raiz', L.x + Math.cos(a) * r, L.y + Math.sin(a) * r * 0.86, 0.7); } if (p === 'gigante') anel(L.x, L.y - 20, 240, '#dcffc9', 0.7, 18); if (p === 'clone') for (const d2 of [-34, 34]) enf('nuvem', L.x + d2, L.y - 16, 0.4, { r: 34 }); if (p === 'escudo') umaVez('invencivel', 'Estás INVENCÍVEL! Corre contra eles!', 3);
  },
  comeu({ quem, presa }) { if (longe(quem)) return; faiscas(presa.x, presa.y - 10, 10, coresDe(presa), 140); letreiro('+1', quem.x, quem.y - quem.r * 2 - 20, '#ffffff', 17, 0.9); Som.toca('embate'); umaVez('comeu', 'Os monstros também lutam entre si. O vencedor sobe um nível!', 5); },
  vitoria({ m, ganho, subiu, arma }) {
    const L = M.luis, gr = m.chefe || m.tenente || m.lutador || m.prova, n = gr ? 24 : 7; combo = comboT > 0 ? combo + 1 : 0; comboT = 4; faiscas(m.x, m.y - 14, gr ? 60 : 16, coresDe(m).concat('#ffffff'), gr ? 330 : 190, gr ? 8 : 5); anel(m.x, m.y - 8, m.r * 3, '#ffffff', 0.4); if (gr) { treme(20); clareia(0.9); calaDica(); }
    if (ganho) { for (let i = 0; i < n; i++) { const a = i / n * TAU; orbes.push({ x: m.x, y: m.y - 14, cx: Math.cos(a) * 60, cy: Math.sin(a) * 52, t: -i * 0.022, dura: 0.5, cor: i % 2 ? '#ffd84a' : ganhas }); } letreiro('+' + ganho, m.x, m.y - m.r * 2 - 12, HAB.forca.luz, gr ? 36 : 22, 1.2); }
    if (subiu && J.espada) letreiro(`${J.espada.nome}: nível ${J.espada.nivel}!`, L.x, L.y - 104, '#cfe6ff', 18, 1.5); Som.toca(gr ? 'grande' : 'come', combo);
    if (m.ladrao) dica(`Vingança! Recuperaste os teus ${m.ladrao} pontos.`); if (m.treino) quandoLivre(900, fimDoTreino, -1);
    if (m.tenente) { Som.musica(FENDAS[M.i].id); const i = M.i, avisa = () => dica(trancas() ? `${faltam(trancas(), 'brecha')} para cair o escudo do ${FENDAS[i].guarda.nome}.` : `O escudo do ${FENDAS[i].guarda.nome} caiu!`, 5); quandoLivre(1300, () => fala(GUIAO.tenenteFim[i], () => (arma ? cartaArma(arma, avisa) : avisa())), i); }
    if (m.prova) { Som.musica(musicaDaqui()); M.parado = 'fala'; setTimeout(() => { if (M && (M.academia || M.lugar)) m.aoVencer(m); }, 1500); }
    if (m.lutador) { Som.musica('vila'); const avisa = () => dica(`Venceste ${m.nome}! Ganhaste ${m.premio} moedas.`, 5); if (arma) quandoLivre(1200, () => cartaArma(arma, avisa), -1); else setTimeout(avisa, 500); }
    if (m.chefe) { fecho = { t: 0, prox: 0.4 }; Som.musica(null); } guarda();
  },
  foge({ m }) { faiscas(m.x, m.y - 12, 10, coresDe(m), 150); },
  derrota({ m, perdido, ladrao, amigo }) { const L = M.luis; faiscas(L.x, L.y - 20, 30, ['#ffffff', '#ffc22e', '#2d6fd2'], 230, 5); anel(L.x, L.y - 10, 90, perdes, 0.5, 9); treme(12); clareia(0.5, '#ff4a4a'); Som.toca('perde'); combo = 0; if (ladrao) letreiro('+1', m.x, m.y - m.r * 2 - 22, perdes, 24, 1.4); guarda(); setTimeout(() => (amigo ? (m.aoPerder ? m.aoPerder(m) : cartaPerdeuArena(m)) : cartaDerrota(m, perdido, ladrao)), 1050); },
  renasceu() { anel(M.luis.x, M.luis.y - 10, 120, '#ffffff', 0.7, 10); Som.toca('evolui'); cam.x = M.luis.x; cam.y = M.luis.y; vistoX = totalXP(); Som.musica(M.i < 0 && M.raide ? 'luta' : musicaDaqui()); if (M.alma) dica('Os pontos que perdeste ficaram na luz azul. Vai buscá-los!', 5); },
  alma({ v, x, y }) { letreiro('+' + v, x, y - 40, '#8feaff', 30, 1.4); anel(x, y - 10, 90, '#8feaff', 0.6, 10); faiscas(x, y - 12, 26, ['#8feaff', '#ffffff'], 210); Som.toca('evolui'); dica('Recuperaste os teus pontos!', 3); guarda(); },
  moeda({ v }) { Som.toca('moeda'); letreiro('+' + v, M.luis.x + entre(-14, 14), M.luis.y - 80, '#ffd23c', 16, 0.5); umaVez('moeda', 'Moedas! Na vila servem para construir e ficar mais forte.', 4); },
  pocao({ x, y }) { anel(x, y - 8, 44, ROSA, 0.4); faiscas(x, y - 8, 10, [ROSA, '#ffffff'], 130); Som.toca('pocao'); },
  pote({ x, y }) { faiscas(x, y - 12, 14, ['#c9773f', '#f0c48a', '#9c5529'], 190, 5); Som.toca('parte'); },
  bebeu() { const L = M.luis; anel(L.x, L.y - 10, 80, ROSA, 0.6, 9); faiscas(L.x, L.y - 20, 16, [ROSA, '#ffc4da'], 170); letreiro('+' + curaPocao() + ' de vida', L.x, L.y - 92, '#ff9cc2', 22, 1.1); Som.toca('bebe'); },
  desafio({ tipo, b }) { anel(b.x, b.y, 190, ROSA, 0.6, 14); Som.toca('portal'); Som.musica(tipo === 'onda' ? 'luta' : FENDAS[M.i].id); dica(DESAFIOS[tipo].dica, 5); },
  nota({ k }) { Som.toca('pilar', k); }, repete() { letreiro('Agora tu!', M.luis.x, M.luis.y - 100, '#ffde4a', 27, 1.2); },
  certo({ x, y }) { letreiro('Certo!', x, y - 50, '#8fe05a', 30, 1.1); faiscas(x, y - 16, 22, ['#8fe05a', '#ffffff', '#ffe27a'], 220, 5); anel(x, y - 8, 80, '#8fe05a', 0.5, 9); Som.toca('certo'); },
  errado({ x, y }) { letreiro('Errado!', x, y - 50, perdes, 28, 1.1); faiscas(x, y - 16, 14, [perdes, '#5a2440'], 190); treme(6); Som.toca('nao'); },
  faisca({ x, y }) { faiscas(x, y - 12, 18, ['#ffd23c', '#ffffff'], 210); anel(x, y - 10, 60, '#ffd23c', 0.4); Som.toca('pilar', 6 - M.objs.length); }, roda({ o }) { Som.toca('toque'); faiscas(o.x, o.y - 10, 4, ['#ffffff'], 90, 3); }, brechaAtira() { Som.toca('disparo'); },
  falhou() { dica('O tempo acabou! Volta à brecha e tenta outra vez.', 4.5); Som.toca('nao'); },
  brecha({ b, faltam: n, poder }) {
    anel(b.x, b.y, 300, '#ff9cc2', 0.8, 14); anel(b.x, b.y, 170, '#ffffff', 0.6, 8); faiscas(b.x, b.y, 36, [ROSA, '#ffffff', '#ffc4da'], 280, 6); treme(9); clareia(0.35, '#ff9cc2'); Som.toca('brecha'); Som.musica(FENDAS[M.i].id); letreiro('Brecha fechada!', b.x, b.y - 46, '#ffffff', 27, 1.6); guarda(); const F = FENDAS[M.i], i = M.i;
    const aviso = () => { if (!J.tenentes[i] && fechadasAqui() >= 2) dica(`${Maius(nomeDe(F.tenente))} apareceu no meio da fenda!`, 5); else if (!n && J.tenentes[i]) dica(`O escudo caiu! ${F.guarda.nome} está à tua espera, a norte.`, 5); else dica(n ? faltam(n, 'brecha') + '.' : 'Todas as brechas fechadas!', 3.5); };
    quandoLivre(1000, () => (poder ? fala(GUIAO.poder[poder], () => cartaPoder(poder, () => escolhePoderes(aviso))) : escolhePoderes(aviso)), i);
  },
  escudo({ m }) { anel(m.x, m.y - 40, 150, '#7fe0d8', 0.7, 12); Som.toca('gelo'); dica('Escudo! Bate no cristal com a resposta certa para o partir.', 5); }, escudoCai({ m, o }) { faiscas(m.x, m.y - 40, 40, ['#7fe0d8', '#ffffff'], 300, 7); faiscas(o.x, o.y - 16, 16, ['#7fe0d8', '#ffffff'], 200); treme(14); clareia(0.4, '#a8f5ea'); Som.toca('certo'); Som.toca('parte'); letreiro('Ataca agora!', m.x, m.y - ALTURA[m.esp] * escala(m) - 30, '#ffe27a', 32, 1.8); },
  enfurece({ m }) { treme(12); anel(m.x, m.y - 30, 170, '#ff4a5e', 0.7, 12); Som.toca('ruge'); letreiro('Está furioso!', m.x, m.y - ALTURA[m.esp] * escala(m) - 26, perdes, 28, 1.5); },
  chefe({ m }) { apresenta = { m, t: 0, dura: 1.9 }; Som.toca('ruge'); Som.musica('luta'); largaTudo(); calaDica(); },
  tenente() { fala(GUIAO.tenente[M.i], chamaTenente); }, guarda() { const i = M.i, luta = () => fala(GUIAO.guarda[i], chamaGuarda); treme(12); Som.toca('ruge'); if (J.multi[i]) luta(); else fala(GUIAO.multidao[i], () => vaiMultidao(i, false, venceu => { if (venceu) luta(); else recua(); })); }, jaula() { fala(GUIAO.jaula, () => { for (const m of M.monstros) if (m.jaula) alarma(m); }); },
  portal({ i }) { if (portalLivro(i) || portalCap(i) || portalLonge(i)) return; if (i === TORRE) { if (faltaPara(i).length) portaFechada(i); else cartaPorta(); return; } if (i === 1 && J.raides < 1) fala(GUIAO.raide1, () => { Object.assign(M.luis, { x: 0, y: -372, vx: 0, vy: 0 }); cam.x = 0; cam.y = -372; clareia(0.6, '#1c1320'); comecaRaide(1, 'N'); }); else if (i === 2 && !J.feitos.noite) { afastaDoPortal(i); M.parado = null; dica('A Inês quer falar contigo antes de ires.', 4); } else if (i === 2 && !J.feitos.rapto) { afastaDoPortal(i); M.parado = null; comecaRaide(2); } else if (faltaPara(i).length) portaFechada(i); else cartaFenda(i); },
  empate({ m, N, final }) { if (final) fala(GUIAO.empateFinal, () => { M.parado = 'duelo'; comecaDuelo(m, N, true); }); else { letreiro('Empate!', M.luis.x, M.luis.y - 90, empatas, 30, 0.8); Som.toca('sino'); setTimeout(() => comecaDuelo(m, N), 620); } },
  armadilha() { umaVez('armadilha', 'Armadilha! Repara: ela avisa sempre antes de magoar.', 4); }, geiser() { Som.toca('fogo'); }, estala(a) { faiscas(a.x, a.y - 6, 10, ['#a8e2fb', '#ffffff'], 170); Som.toca('parte'); }, nevada() { umaVez('neve', 'Bola de neve! Ficas mais lento durante um bocadinho.', 3.5); Som.toca('neve'); },
};
/* Espera que não haja nada aberto antes de mostrar uma conversa ou um cartão */
function quandoLivre(ms, fn, i) { setTimeout(() => { if (!M || M.i !== i || (estado !== 'jogo' && estado !== 'duelo')) return; if (M.parado || pausado || estado !== 'jogo' || conversa || !$('fundo').hidden) { quandoLivre(500, fn, i); return; } fn(); }, ms); }
/* Quem desiste da multidão fica à porta da toca, para poder tentar outra vez */
function recua() { M.parado = null; const L = M.luis, r = M.toca, p = { x: L.x, y: L.y }, d = dist(p, r) || 1; L.x = r.x + (p.x - r.x) / d * 200; L.y = r.y + (p.y - r.y) / d * 200; empurra(L, 14); prende(M, L, 18); L.vx = L.vy = 0; dica('Volta quando estiveres pronto.', 4); }
const trata = () => { while (eventos.length) { const v = eventos.shift(), f = REACOES[v.t] || REACOES_V[v.t] || REACOES_N[v.t]; if (f) f(v); } };
function afastaDoPortal(i) { const p = M.portais[i]; Object.assign(M.luis, { x: p.x, y: p.y + (p.y > 0 ? -72 : 62), vx: 0, vy: 0 }); }

/* ---------- O botão de ação ---------- */
function interage() {
  if (M.parado) return false; contexto(); const c = M.contexto; if (!c) return false; Som.toca('toque'); M.parado = 'carta';
  if (c.t === 'brecha') cartaDesafio(c.b);
  else if (c.t === 'jaula') cadeado('A jaula está trancada', 2, () => { M.jaula.aberta = true; J.ines = 1; Som.toca('bau'); fala(GUIAO.livre, () => { J.pocoes = maxPocoes(); faiscas(M.jaula.x, M.jaula.y - 20, 30, ['#ffd23c', '#ffffff', '#46ad84'], 210); dica('A Inês foi para a vila. Ganhaste poções!', 5); guarda(); }); });
  else if (c.t === 'bau') cadeado('Baú trancado', 1, () => { const it = c.it, e2 = FENDAS[M.i].espada; it.aberto = true; J.baus[M.i] = 1; J.espada = { ...e2, nivel: Math.max(e2.nivel, J.espada ? J.espada.nivel + 1 : 0), pts: 0 }; soltaMoedas(it.x, it.y, 16); anel(it.x, it.y - 10, 90, '#ffffff', 0.6, 9); faiscas(it.x, it.y - 14, 26, ['#ffffff', '#ffd84a', '#bff0ff'], 210); Som.toca('bau'); setTimeout(() => Som.toca('espada'), 380); letreiro(e2.nome + '!', it.x, it.y - 56, '#ffffff', 26, 1.8); dica(`${e2.nome}, nível ${J.espada.nivel}! Quanto mais lutas com ela, mais forte fica.`, 5); guarda(); });
  else if (c.t === 'gente') conversaCom(c.p.quem);
  else if (c.t === 'sala') { if (c.h === 'ingles' && !passouE('ingles') && !J.feitos.azrakh) comecaExame('ingles'); else cartaSala(c.h); } else if (c.t === 'aluno') falaAlunoA(c.p); else if (c.t === 'boneco') lutaBoneco(); else if (c.t === 'arcoA') cartaArco(); else if (c.t === 'placaV') cartaPlaca(); else if (c.t === 'lugar') fazLugar(c);
  else if (c.t === 'obra') cartaObra(c.k); else if (c.t === 'pedido') cartaPedido(c.p); else if (c.t === 'arranja') cartaArranja(c.k); else if (c.t === 'povo') cartaPovo(); else if (c.t === 'forte') cartaForte(c.l); else if (c.t === 'semear') { M.parado = null; pegaSaco(); passoSemear(); } else if (c.t === 'explora') cartaExplora(c.i); else if (c.t === 'saida') vaiVila(); else if (c.t === 'cela') cartaCela(); else if (c.t === 'arena') cartaArena(); else if (c.t === 'princesa') salvaInes(); else if (c.t === 'pedra') cartaPedra(c.p); else if (c.t === 'torre') cartaTorre(); else if (c.t === 'gaiola') libertaPais();
  return true;
}
function salvaInes() { calaDica(); fala(GUIAO.salva, () => { J.ines = 3; J.feitos.salva = 1; guarda(); vaiVila(); }, 'salva'); }
function libertaPais() { calaDica(); M.gaiola.aberta = true; Som.toca('bau'); fala(GUIAO.pais, () => { J.feitos.pais = 1; J.categoria = Math.max(3, J.categoria || 0); guarda(); vaiEpilogo(); }, 'pais'); }
function conversaCom(q) {
  if (pedeVisita(q)) { comecaVisita(q); return; } if (capV().fala && capV().fala(q)) return;
  if (q === 'ines' && J.fechadas === 2 && !J.feitos.noite) { J.feitos.noite = 1; fala(GUIAO.noite, () => { $('hud').hidden = false; comecaRaide(2); }, 'poco'); return; }
  if (q === 'ferreira' && !J.armas.includes('pistola')) { fala(GUIAO.pistolaVolta, () => enigmaDaFerreira(() => {})); return; }
  if (q === 'guarda' && podeCerco()) { fala(GUIAO.cercoPergunta, cartaCerco); return; }
  if (falaMissao(q)) return;
  const f = Math.min(8, J.fechadas), l = [[q, FALAS[q][f] || FALAS[q][5] || 'Olá, {N}!']];
  fala(l, () => { if (q === 'mestra') { cartaTorre(); return; } if (q === 'dragaoL' && J.sangue) { cartaSangue(() => dica('O sangue de dragão mudou!', 3), true); return; } if ((q === 'ines' || q === 'princesa') && J.pocoes < maxPocoes()) { J.pocoes = maxPocoes(); Som.toca('pocao'); dica('Poções cheias!', 3); guarda(); } });
}
/* Quem resolve o enigma da ferreira fica com a pistola */
function enigmaDaFerreira(depois) { abreEnigma('quebra', 0, ganhou => { if (!ganhou) { fala(GUIAO.pistolaNao, depois); return; } J.enigmas++; if (!J.armas.includes('pistola')) J.armas.push('pistola'); guarda(); fala(GUIAO.pistola, () => cartaArma('pistola', depois)); }, { titulo: 'O quadro da Ferreira' }); }

/* ---------- Cartões ---------- */
function cadeado(titulo, n, depois) {
  let feitas = 0; M.parado = 'carta';
  const nova = () => {
    const q = conta(grauConta()); abre({ titulo, semFoco: true, corpo: `<p>${n > 1 ? `Faz ${n} contas certas para abrir. Já tens ${feitas}.` : 'Faz a conta certa para o abrir.'}</p><div class="contaG">${contaTxt(q)}</div><div class="opcoes">${q.opcoes.map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>`, botoes: [['Agora não', segue, 'outro']] });
    const bs = [...$('cartao').querySelectorAll('.opcoes button')]; bs.forEach(b => { b.onclick = () => { bs.forEach(x => { x.onclick = null; if (+x.dataset.v === q.certa) x.classList.add('sim'); }); if (+b.dataset.v === q.certa) { feitas++; acertou('matematica'); Som.toca('certo'); setTimeout(() => { if ($('fundo').hidden) return; if (feitas >= n) { segue(); depois(); } else nova(); }, 650); } else { afina('matematica', false); b.classList.add('nao'); Som.toca('nao'); setTimeout(() => { if (!$('fundo').hidden) nova(); }, 1500); } }; });
  }; nova();
}
function cartaDesafio(b) { const d2 = DESAFIOS[b.tipo], F = FENDAS[M.i], pod = F.poderEm === b.k && !J.poderes.includes(F.poder), h = HAB_DESAFIO[b.tipo]; abre({ titulo: d2.nome, corpo: `<p>${d2.texto}</p>${fichaHab(h, nivelDesafio(b.tipo))}${pod ? `<p class="premio">Prémio: ${PODERES[F.poder].nome}</p>` : '<p class="premio">Prémio: uma carta à tua escolha</p>'}`, botoes: [['Começar', () => { segue(); comecaDesafio(b); }], ['Ainda não', segue, 'outro']] }); }
const pintaIcone = (cv, fn, k) => pintaEm(cv, fn, k || cv.width / 66, cv.width / 2, cv.height / 2);
const estrelinhas = (n, max) => `<span class="graus" aria-label="Nível ${n} de ${max || GRAU_MAX}">${Array.from({ length: max || GRAU_MAX }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
/* O poder que um dragão oferece */
function cartaPoder(p, depois) {
  const q = PODERES[p], k = J.equip.indexOf(p); if (M) M.parado = 'carta'; Som.toca('evolui');
  abre({ titulo: q.nome, corpo: `<canvas class="retrato" id="cPoder" width="440" height="340"></canvas><p>${q.dica}</p><p>${k >= 0 ? (dedo ? 'Já está num dos teus três botões.' : `Usa-o com a tecla ${k + 1}.`) : 'Está na mochila. Podes levar três poderes de cada vez.'}</p>`, botoes: [['Boa!', () => { segue(); if (k < 0) cartaMochila(depois); else depois(); }]] }); pintaEm($('cPoder'), () => iconePoderE(p), 5, 220, 176);
}
/* Cada desafio vencido dá uma escolha entre três cartas: fazer crescer um poder, ou um prémio */
const CARTAS_X = {
  'x:moedas': { nome: 'Saco de moedas', cor: '#ffc022', txt: () => `+${25 + J.fechadas * 5} moedas para a vila.`, faz() { const n = 25 + J.fechadas * 5; J.moedas += n; Som.toca('moeda'); return `+${n} moedas!`; }, pinta: () => { for (const [x, y, k] of [[-9, 8, 0.9], [9, 9, 0.9], [0, -4, 1.1]]) grupo(x, y, 0, k * 1.7, k * 1.7, () => DESENHO_MOEDA(0)); } },
  'x:pontos': { nome: 'Livro sábio', cor: '#8a5cd0', txt: () => `+30 pontos de ${HAB[maisFraca()].nome}.`, faz() { const h = maisFraca(); ganha(h, 30); return `+30 pontos de ${HAB[h].nome}!`; }, pinta: () => grupo(0, 6, 0, 1.15, 1.15, FOTOS.livro[1]) },
  'x:pocao': { nome: 'Poções cheias', cor: '#ff5a8f', txt: () => 'Enche as poções e recupera a vida toda.', faz() { J.pocoes = maxPocoes(); if (M) M.luis.vida = vidaMax(); Som.toca('pocao'); return 'Poções cheias!'; }, pinta: () => grupo(0, 12, 0, 1.7, 1.7, DESENHO_POCAO) },
};
const maisFraca = () => ['logica', 'matematica', 'ingles', 'cultura'].sort((a, b) => xpDe(a) - xpDe(b))[0];
function escolhePoderes(depois) {
  if (J.escolhas < 1) { depois(); return; } const ops = opcoesPoder();
  if (M) M.parado = 'carta'; Som.toca('bau'); abre({ titulo: 'Escolhe uma carta!', semFoco: true, corpo: `<div class="cartasP">${ops.map(p => { const X = CARTAS_X[p], g2 = X ? 0 : grauDe(p); return `<button data-p="${p}" style="--c:${X ? X.cor : PODERES[p].cor}"><canvas width="150" height="150"></canvas><span><b>${X ? X.nome : PODERES[p].nome}</b>${X ? X.txt() : `<em>Fica mais forte: nível ${g2 + 1}</em>${estrelinhas(g2 + 1)}`}</span></button>`; }).join('')}</div>` });
  for (const b of $('cartao').querySelectorAll('.cartasP button')) { const p = b.dataset.p, X = CARTAS_X[p]; pintaIcone(b.querySelector('canvas'), X ? X.pinta : () => iconePoderE(p)); b.onclick = () => { if (J.escolhas < 1) return; J.escolhas--; let txt; if (X) txt = X.faz(); else { recebePoder(p); txt = `${PODERES[p].nome} subiu para o nível ${grauDe(p)}!`; Som.toca('evolui'); } guarda(); segue(); dica(txt, 4); escolhePoderes(depois); }; }
}
/* A mochila: numa página as armas e os poderes, na outra a bolsa (amigo, poções especiais e lanche) */
function cartaMochila(depois, aviso, pagina) {
  if (M) M.parado = 'carta'; const AJUDA = ['Toca numa arma para a usar. Toca num poder para o pôr ou tirar.', 'Escolhe quem vai contigo e que poção usas no botão redondo.']; let pag = pagina || 0, txt = aviso || AJUDA[pag], mau = false; const sai = () => { segue(); guarda(); if (depois) depois(); };
  abre({ titulo: 'Mochila', semFoco: true, fixo: true, corpo: '<div class="abas"><button data-t="0">Armas e poderes</button><button data-t="1">Bolsa</button></div><div id="moc"></div>', botoes: [['Pronto', sai]] });
  for (const b of $('cartao').querySelectorAll('.abas button')) b.onclick = () => { pag = +b.dataset.t; mau = false; txt = AJUDA[pag]; Som.toca('toque'); faz(); $('cartao').scrollTop = 0; };
  const faz = () => {
    const c = $('moc'), lev = levadas(), nA = mala().armas; for (const b of $('cartao').querySelectorAll('.abas button')) b.classList.toggle('on', +b.dataset.t === pag); c.classList.toggle('bolsa', !!pag); const linhaTxt = `<p class="mTxt ${mau ? 'mau' : ''}" role="status">${txt}</p>`;
    if (pag) { const q = bolsa(faz); c.innerHTML = q.corpo + linhaTxt; colaEm(c); q.liga(c, (x, m2) => { txt = x; mau = !!m2; }); return; }
    c.innerHTML = `<p class="mTit">${nA > 1 ? `Levas ${nA === 2 ? 'duas' : 'três'} armas` : 'Uma arma'}</p><div class="mArmas">${Object.keys(ARMAS).map(a => { const ok = J.armas.includes(a); return `<button data-a="${a}" class="${ok ? '' : 'falta'} ${J.arma === a ? 'on' : lev.includes(a) ? 'on2' : ''}" aria-label="${ok ? ARMAS[a].nome : 'Arma por ganhar'}"><canvas width="132" height="132"></canvas></button>`; }).join('')}</div>
      <p class="mTit">Três poderes</p><div class="mSlots">${J.equip.map((p, k) => `<button data-s="${k}" class="${p ? 'on' : ''}" style="--c:${p ? PODERES[p].cor : 'transparent'}" aria-label="${p ? 'Tirar ' + PODERES[p].nome : 'Lugar vazio'}"><canvas width="150" height="150"></canvas>${p ? estrelinhas(grauDe(p)) : ''}</button>`).join('')}</div>
      ${linhaDragao()}<div class="mPods">${Object.keys(PODERES).filter(p => p !== 'dragao').map(p => { const g2 = grauDe(p); return `<button data-p="${p}" class="${g2 ? '' : 'falta'} ${J.equip.includes(p) ? 'on' : ''}" style="--c:${PODERES[p].cor}" aria-label="${g2 ? PODERES[p].nome : 'Poder por ganhar'}"><canvas width="120" height="120"></canvas>${g2 ? estrelinhas(g2) : ''}</button>`; }).join('')}</div>${linhaTxt}`; colaEm(c);
    for (const b of c.querySelectorAll('[data-a]')) { const a = b.dataset.a, ok = J.armas.includes(a), lam = a === 'espada' ? LAMINAS[Math.max(0, qualEspada())] : null; pintaIcone(b.querySelector('canvas'), () => iconeArmaE(a, lam)); b.onclick = () => { mau = !ok; if (ok) { usaArma(a); Som.toca(a === 'espada' ? 'espada' : 'encaixa'); txt = `<b>${a === 'espada' && J.espada ? `${J.espada.nome}, nível ${J.espada.nivel}` : ARMAS[a].nome}.</b> ${ARMAS[a].texto}${textoElem(elemArma())}`; } else { Som.toca('nao'); txt = `<b>${ARMAS[a].nome}.</b> ${ONDE_ABRE[a] && !abreJa(a) ? textoAbre(a) + ' Depois, compra na Casa das Armas.' : ARMAS[a].como}`; } faz(); }; }
    for (const b of c.querySelectorAll('[data-s]')) { const k = +b.dataset.s, p = J.equip[k]; if (p) pintaIcone(b.querySelector('canvas'), () => iconePoderE(p)); b.onclick = () => { if (!p) { txt = 'Toca num dos teus poderes para o pôr aqui.'; mau = false; Som.toca('toque'); faz(); return; } J.equip[k] = null; mau = false; txt = `Tiraste ${PODERES[p].nome}. Escolhe outro!`; Som.toca('toque'); faz(); }; }
    for (const b of c.querySelectorAll('[data-p]')) { const p = b.dataset.p, g2 = grauDe(p), q = PODERES[p]; pintaIcone(b.querySelector('canvas'), () => iconePoderE(p)); b.onclick = () => {
      mau = false; if (!g2) { mau = true; Som.toca('nao'); txt = q.dragao ? `<b>Ainda não tens este poder.</b> É um presente ${{ terra: 'do dragão da Terra', agua: 'do dragão da Água', sol: 'do dragão do Sol', raio: 'do dragão do Raio', dragao: 'do dragão da Terra, quando fechares a primeira fenda', nove: 'dos nove dragões da cela', infinito: 'dos elementais do mar' }[p]}.` : `<b>${q.nome}.</b> ${textoAbre(p)}`; faz(); return; }
      const k = J.equip.indexOf(p), v = J.equip.indexOf(null); if (k >= 0) { J.equip[k] = null; Som.toca('toque'); txt = `Tiraste ${q.nome}.`; } else if (v >= 0) { J.equip[v] = p; Som.toca('evolui'); txt = `<b>${q.nome}, nível ${g2}.</b> ${q.dica}${g2 < GRAU_MAX ? ` Para crescer: ${pedeSubir(p)}.` : ''}${textoElem(p === 'dragao' ? J.corD : q.elem)}`; } else { mau = true; Som.toca('nao'); txt = `Já levas três poderes! Toca num deles para o tirares, e depois em ${q.nome}.`; } faz(); }; }
    for (const b of c.querySelectorAll('[data-c]')) { const el = b.dataset.c; b.onclick = () => { J.corD = el; mau = false; Som.toca('evolui'); txt = `<b>Dragão de ${ELEM[el].nome}.</b>${textoElem(el)}`; faz(); }; }
  }; faz();
}
/* O poder de virar dragão tem uma linha só para ele, com as cores que já se podem escolher */
function linhaDragao() {
  const g2 = grauDe('dragao'), cs = coresD(); return `<div class="mDrag"><button data-p="dragao" class="${g2 ? '' : 'falta'} ${J.equip.includes('dragao') ? 'on' : ''}" style="--c:${PODERES.dragao.cor}" aria-label="${g2 ? 'Virar Dragão' : 'Poder por ganhar'}"><canvas width="150" height="150"></canvas>${g2 ? estrelinhas(g2) : ''}</button><div>${g2 ? `<b>Virar Dragão</b><span>${cs.map(el => `<button data-c="${el}" class="${J.corD === el ? 'on' : ''}" aria-label="Dragão de ${ELEM[el].nome}">${svgElem(el, 30)}</button>`).join('')}</span>` : '<b>Virar Dragão</b><em>Fecha a primeira fenda!</em>'}</div></div>`;
}
function cartaArma(a, depois) {
  const A = ARMAS[a]; if (M) M.parado = 'carta'; Som.toca('bau'); setTimeout(() => Som.toca('espada'), 300); const sai = usa => () => { if (usa) usaArma(a); guarda(); segue(); dica(usa ? (A.tipo === 'corte' ? `${A.nome}: agora é a tua arma!` : `${A.nome}! Aponta sozinha ao inimigo mais perto.`) : 'Está na mochila.', 4); if (depois) depois(); };
  abre({ titulo: 'Arma nova!', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p><b>${A.nome}</b></p><p>${A.texto}</p>${A.elem ? `<p>${textoElem(A.elem)}</p>` : ''}`, botoes: [['Usar já', sai(true)], ['Guardar na mochila', sai(false), 'outro']] }); pintaEm($('cRetrato'), () => iconeArmaE(a), 4.6, 220, 170);
}

/* ---------- Pedras, Torre dos Enigmas e a porta dos dragões ---------- */
function ganhaEnigma(moedas) { J.enigmas++; J.moedas += moedas; J.escolhas++; guarda(); }
function cartaPedra(p) {
  const q = ENIGMAS[p.tipo]; abre({ titulo: 'Pedra dos Enigmas', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p><b>${q.nome}</b></p>${fichaHab(habJogo(p.tipo), grauPedra(p.tipo) + 1)}<p class="premio">Prémio: uma carta à tua escolha</p>`, botoes: [['Resolver', () => abreEnigma(p.tipo, grauPedra(p.tipo), ganhou => { if (!ganhou) return; p.feita = true; J.pedras[M.i][p.k] = 1; ganhaEnigma(12); anel(p.x, p.y - 20, 150, '#cdb4ff', 0.7, 12); faiscas(p.x, p.y - 30, 30, ['#b07cf0', '#ffffff', '#ffe27a'], 240, 6); escolhePoderes(() => {}); })], ['Agora não', segue, 'outro']] }); pintaEm($('cRetrato'), () => { const a = passe; desenhaPedraIcone(a); }, 3.6, 220, 290);
}
const desenhaPedraIcone = q => { F('M-25 5 L-21 -8 H21 L25 5 C14 11 -14 11 -25 5Z', '#7d7689'); F('M-18 -8 L-15 -58 C-13 -70 13 -70 15 -58 L18 -8Z', '#a9a3b3'); D('M5 -66.6 C10 -66 14 -63 15 -58 L18 -8 H7Z', '#7d7689'); if (!q) { g.font = '800 34px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#6b3fb0'; g.lineWidth = 6; g.strokeText('?', 0, -37); g.fillStyle = '#ffffff'; g.fillText('?', 0, -37); } };
let desistiu = -1;
function cartaTorre() {
  if (M) M.parado = 'carta'; const ab = andaresAbertos(), n = ANDARES.length, tudo = J.andar >= n, pode = J.andar < ab, [tipo, gr] = (J.troca && J.troca[0] === J.andar && J.troca[1]) || ANDARES[Math.min(J.andar, n - 1)];
  const troca = () => { const l = ANDARES.filter(a => a[0] !== tipo && a[1] <= Math.max(1, gr)); J.troca = [J.andar, escolhe(l)]; desistiu = -1; guarda(); cartaTorre(); };
  const repete = () => { const [t2, g2] = escolhe(ANDARES.slice(0, Math.max(1, J.andar))); abreEnigma(t2, g2, ganhou => { if (ganhou) { J.enigmas++; J.moedas += 4; guarda(); dica('Boa! Ganhaste 4 moedas.', 3); } cartaTorre(); }); };
  abre({ titulo: 'Torre dos Enigmas', corpo: `<div class="andares" aria-label="${J.andar} de ${n} andares">${Array.from({ length: n }, (_, i) => `<i class="${i < J.andar ? 'on' : i < ab ? 'ab' : ''}"></i>`).join('')}</div>${pode ? `<p>Andar ${J.andar + 1}: <b>${ENIGMAS[tipo].nome}</b></p>${fichaHab(habJogo(tipo), gr + 1)}<p class="premio">Prémio: uma carta à tua escolha</p>` : tudo ? '<p>Subiste a torre toda! A Mestra Aurora está muito orgulhosa.</p>' : `<p>Já subiste ${J.andar} andares! Fecha mais uma fenda para abrir os próximos.</p>`}`,
    botoes: [...(pode ? [['Subir', () => abreEnigma(tipo, gr, ganhou => { if (!ganhou) { desistiu = J.andar; cartaTorre(); return; } J.andar++; ganhaEnigma(12); escolhePoderes(() => cartaTorre()); }, { titulo: `${ENIGMAS[tipo].nome}` })], ...(desistiu === J.andar ? [['Trocar de enigma', troca, 'outro']] : [])] : []), ...(J.feitos.regresso1 || J.fechadas ? [['Escola', () => cartaEscola(cartaTorre), pode ? 'outro' : '']] : J.andar && !pode ? [['Repetir um enigma', repete]] : []), ['Sair da torre', segue, 'outro']] });
}
/* A Torre dos Dragões: três fechaduras, uma multidão e, lá em cima, o dragão */
function cartaPorta() {
  M.parado = 'carta'; const n = J.porta, F = FENDAS[TORRE], sai = () => { segue(); afastaDoPortal(TORRE); }, sobe = () => { if (J.multi[TORRE]) entraFenda(TORRE); else fala(GUIAO.multidao[TORRE], () => vaiMultidao(TORRE, false, venceu => { if (venceu) entraFenda(TORRE); else { M.parado = null; afastaDoPortal(TORRE); dica('Volta quando estiveres pronto.', 4); } })); };
  abre({ titulo: F.nome, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><div class="fechos">${[0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div><p>${n < 3 ? `Os teus pais estão lá em cima! ${n ? (n > 1 ? 'Falta uma fechadura.' : 'Faltam duas fechaduras.') : 'A porta tem três fechaduras, e cada uma é um enigma.'}` : `A porta está aberta. O dragão tem nível ${F.guarda.nivel}.`}</p>`,
    botoes: [n < 3 ? [`Abrir a ${['primeira', 'segunda', 'última'][n]} fechadura`, () => abreEnigma(PORTA[n][0], PORTA[n][1], ganhou => { if (ganhou) { J.porta = n + 1; ganhaEnigma(12); escolhePoderes(cartaPorta); } else cartaPorta(); }, { titulo: `Fechadura ${n + 1}: ${ENIGMAS[PORTA[n][0]].nome}` })] : ['Subir à torre', () => { fecha(); sobe(); }], ['Mochila', () => cartaMochila(cartaPorta), 'outro'], ['Ainda não', sai, 'outro']] }); pintaEm($('cRetrato'), () => dragaoG(1, { humor: 'raiva', ox: 0, oy: 0.3, vira: 1, tom: 0 }), 2.7, 220, 318);
}
function cartaNome(depois) {
  if (M) M.parado = 'carta'; abre({ titulo: 'Dá-lhe um nome', semFoco: true, corpo: '<p>Como se vai chamar o dragão?</p><input id="cNome" type="text" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Escreve aqui" aria-label="Nome do dragão"><div class="nomes"></div>', botoes: [['É este!', () => { const v = $('cNome').value.replace(/[<>&"'`]/g, '').trim() || 'Faísca'; J.dragao = v[0].toUpperCase() + v.slice(1); guarda(); medidas.clear(); Som.toca('evolui'); segue(); depois(); }]] });
  const cx = $('cartao').querySelector('.nomes'); for (const n of ['Faísca', 'Rubi', 'Trovão', 'Lua']) { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.onclick = () => { $('cNome').value = n; Som.toca('toque'); }; cx.append(b); } $('cNome').addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') $('cartao').querySelector('.bt').click(); });
}
function cartaArena(volta) {
  const k = Math.min(J.arena, LUTADORES.length - 1), q = LUTADORES[k], todos = J.arena >= LUTADORES.length;
  abre({ titulo: 'Arena', corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p><b>${q.nome}</b></p><div class="conta"><div>Nível<b>${Math.max(1, forca() + q.mais)}</b></div><div>Prémio<b>${todos ? 40 : q.premio}</b>moedas</div></div><p>${todos ? 'Já venceste toda a gente! Queres repetir?' : 'É uma luta a brincar: ganhas pontos de Força e não perdes nada.'}</p>`, botoes: [['Lutar', () => { segue(); const m = comecaLuta(k); if (todos) m.premio = 40; }], ...(J.multi[0] ? [[`Multidão sem fim${J.ronda ? ` (recorde: ${J.ronda})` : ''}`, () => vaiMultidao(0, true, () => { M.parado = null; guarda(); }), 'outro']] : []), [volta ? 'Voltar' : 'Agora não', volta ? () => volta() : segue, 'outro']] });
  pintaEm($('cRetrato'), () => gente(1, { quem: q.quem, humor: 'raiva', ox: 0.4, oy: 0, vira: 1, armado: 1 }), q.quem === 'gigante' ? 4.7 : 4.9, 206, 322);
}
function cartaPerdeuArena(m) { abre({ titulo: 'Quase!', corpo: `<p>${m.nome} venceu desta vez. Não perdeste pontos nenhuns.</p>`, botoes: [['Tentar outra vez', () => { segue(); recomecaArena(); comecaLuta(m.k); }], ['Sair da arena', () => { segue(); recomecaArena(); }, 'outro']] }); }
function recomecaArena() { M.monstros = M.monstros.filter(o => !o.lutador); M.anel = null; M.chefe = null; M.tiros = []; M.marcas = []; M.ondas = []; Object.assign(M.luis, novoCorpo(), { x: LUGARES.arena.x - 20, y: LUGARES.arena.y + 150, invul: 1 }); Som.musica('vila'); }
function cartaFenda(i) {
  M.parado = 'carta';
  const f = FENDAS[i], [a, b] = f.nasce; abre({ titulo: f.nome, corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><div class="conta"><div>Monstros<b>Nível ${a} a ${b + 2}</b></div><div>${f.guarda.nome}<b>Nível ${f.guarda.nivel}</b></div></div><p>${['Fecha as quatro brechas, vence o Machadão e depois o guardião.', 'O gelo escorrega e caem estalactites do teto. Olha para as sombras!', 'Lava, bombas e géiseres. Nunca fiques parado muito tempo.', 'É aqui que o Barão Corvo tem a princesa. Vai preparado!'][i] || TEXTO_FENDA[i]}</p><p class="elF">Inimigos de ${svgElem(ELEM_FENDA[i], 30)} <b>${ELEM[ELEM_FENDA[i]].nome}</b></p>`, botoes: [['Entrar', () => perguntaElem(i, () => { fecha(); entraFenda(i); })], ['Escolher arma e poderes', () => cartaMochila(() => cartaFenda(i)), 'outro'], ['Ainda não', () => { segue(); afastaDoPortal(i); }, 'outro']] });
  pintaEm($('cRetrato'), () => BICHOS[f.guarda.esp](1, { humor: 'raiva', ox: 0, oy: 0.3, vira: 1 }), i === 3 ? 3.5 : i === TEMPESTADE ? 3.1 : i === MAR ? 3.6 : 4.05, i === 3 ? 205 : 220, 322);
}
/* Antes de entrar pela primeira vez: que elemento vence os inimigos daqui? */
const fraseElem = (a, b) => (REGRAS_ELEM.find(r => r[0] === a && r[1] === b) || [0, 0, ''])[2];
function perguntaElem(i, depois) {
  const el = ELEM_FENDA[i], k = 'elem' + i; if (J.feitos[k]) { depois(); return; } const certa = contraQue(el)[0], ops = baralha([certa, ...algumas(['fogo', 'agua', 'raio', 'terra', 'luz'].filter(q => q !== certa && !VENCE[q].includes(el)), 2)]);
  abre({ titulo: 'Pensa bem!', semFoco: true, corpo: `<p>Aqui os inimigos são de <b>${ELEM[el].nome}</b> ${svgElem(el, 30)}</p><p>Que elemento os vence?</p><div class="elOps">${ops.map(q => `<button data-e="${q}">${svgElem(q, 62)}<b>${ELEM[q].nome}</b></button>`).join('')}</div><p class="elR" role="status"></p>` });
  const bs = [...$('cartao').querySelectorAll('.elOps button')]; bs.forEach(b => { b.onclick = () => { const ok = b.dataset.e === certa; bs.forEach(x => { x.onclick = null; if (x.dataset.e === certa) x.classList.add('sim'); }); J.feitos[k] = 1; if (ok) { J.moedas += 10; Som.toca('certo'); } else { b.classList.add('nao'); Som.toca('nao'); } guarda(); $('cartao').querySelector('.elR').innerHTML = `${ok ? '<b class="bom">Certo! +10 moedas.</b> ' : '<b class="mal">Quase!</b> '}${fraseElem(certa, el)} Escolhe os poderes com o símbolo ${svgElem(certa, 24)}.`; const f = (txt, fn, cls) => { const q = document.createElement('button'); q.className = 'bt ' + (cls || ''); q.textContent = txt; q.onclick = () => { Som.toca('toque'); fn(); }; $('cartao').querySelector('.botoes').append(q); }; f('Entrar na fenda', depois); f('Mudar a mochila', () => cartaMochila(() => cartaFenda(i)), 'outro'); }; });
}
function cartaDerrota(m, perdido, ladrao) {
  const premios = sorte(), nome = m && m.esp ? nomeDe(m) : null, txt = ladrao ? `${Maius(nome)} ficou com ${perdido} dos teus pontos de Força. Vence-o para os recuperares!` : perdido ? `Perdeste metade da barra da Força: ${perdido} pontos. Eles ficaram à tua espera no sítio da luta.` : 'Levanta-te e tenta outra vez.';
  abre({ titulo: 'Caíste!', corpo: `<p>${txt}</p><p>Escolhe um baú da sorte:</p><div class="baus">${[0, 1, 2].map(i => `<button data-i="${i}" aria-label="Baú ${i + 1}"><canvas width="160" height="140"></canvas><span></span></button>`).join('')}</div>` });
  const bs = [...$('cartao').querySelectorAll('.baus button')]; bs.forEach(b => pintaEm(b.querySelector('canvas'), DESENHO_BAU[0], 2.7, 80, 116));
  bs.forEach((b, i) => { b.onclick = () => { const p = premios[i]; bs.forEach((q, k) => { q.disabled = true; q.onclick = null; const z = premios[k]; pintaEm(q.querySelector('canvas'), DESENHO_BAU[1], 2.4, 80, 122); q.querySelector('span').textContent = z.tipo === 'pontos' ? `+${z.valor} de Força` : z.tipo === 'pocao' ? 'Poção' : z.valor + ' moedas'; }); b.classList.add('meu'); Som.toca('bau'); const bt = document.createElement('button'); bt.className = 'bt'; bt.textContent = 'Voltar à luta'; bt.onclick = () => { Som.toca('toque'); fecha(); renascer(p); guarda(); if (ladrao) umaVez('coroa', 'O inimigo com a coroa tem os teus pontos. Vence-o!', 5); }; $('cartao').querySelector('.botoes').append(bt); }; });
}
function cartaFechada() { const f = FENDAS[M.i], i = M.i, facil = !M.azar; abre({ titulo: `${f.nome} fechada!`, corpo: `<div class="conta"><div>Entraste no nível<b>${M.entrou}</b></div><div>Sais no nível<b>${meuNivel()}</b></div><div>Tempo<b>${tempoTxt(M.tempo)}</b></div></div><p>${['Na vila já nascem flores.', 'As primeiras casas estão de pé.', 'A seguir vem o castelo do Barão.', '', '', 'Tens a Chave do Mar! Falta a Chave do Trovão.', 'Tens as duas chaves do Coração das Fendas!'][i]}${facil ? ' E não caíste nem uma vez!' : ''}</p>`, botoes: [['Voltar à vila', () => { fecha(); vaiVila(); }]] }); }
function cartaPausa() {
  const multi = estado === 'multidao'; if (pausado || (estado !== 'jogo' && !multi) || conversa || enigma || !$('fundo').hidden || apresenta || (!multi && M && M.parado)) return; pausado = true; Som.toca('toque'); const sai = fn => () => { fecha(); pausado = false; if (fn) fn(); };
  const bts = [['Continuar', sai()]]; if (!multi) bts.push(['Os meus níveis', sai(() => cartaNiveis()), 'outro'], ['Mochila', sai(() => { pausado = true; cartaMochila(() => { pausado = false; if (M) M.parado = null; }); }), 'outro']); bts.push([Som.ligado ? 'Desligar o som' : 'Ligar o som', () => { mudaSom(); fecha(); pausado = false; cartaPausa(); }, 'outro']); if (Voz.ha) bts.push([Voz.quer ? 'Leitura em voz alta: sim' : 'Leitura em voz alta: não', () => { fecha(); cartaVoz(() => { pausado = false; cartaPausa(); }); }, 'outro']);
  if (multi) bts.push(['Desistir da multidão', sai(() => saiMultidao(false)), 'outro']); else { if (M.i >= 0) bts.push(['Voltar à vila', sai(vaiVila), 'outro']); bts.push(['Sair para o início', sai(vaiCapa), 'outro']); }
  abre({ titulo: 'Pausa', corpo: `<div class="conta"><div>Vitórias<b>${J.vitorias}</b></div><div>Enigmas<b>${J.enigmas}</b></div><div>Contas certas<b>${J.contas}</b></div></div>`, botoes: bts });
}
const guardaSe = () => { if (J.feitos.chegada) guarda(); };
function cartaAjuda() { abre({ titulo: 'Como se joga', fixo: true, corpo: `<ul><li>${dedo ? 'Arrasta o dedo no lado esquerdo para andar.' : 'Anda com WASD ou com as setas.'}</li><li>${dedo ? 'O botão grande ataca com a tua arma. Podes ficar a carregar.' : 'Ataca com espaço, J ou o rato.'}</li><li>Vermelho no chão? Vem aí um golpe. ${dedo ? 'Carrega na bota para esquivar.' : 'Esquiva com Shift ou K.'}</li><li>Levas uma arma e três poderes. Muda-os na mochila.</li><li class="liEl">Usa o poder certo! ${['agua', 'fogo', 'terra', 'raio', 'agua'].map(q => svgElem(q, 25)).join('<i>›</i>')} A água apaga o fogo, o fogo queima a terra, a terra engole o raio e o raio passa pela água.</li><li>Treinas seis coisas: Força, Lógica, Matemática, Inglês, Cultura geral e Aldeia. Cada 100 pontos são um nível. Toca no teu nível para veres as barras.</li><li>As fendas, os poderes e as armas pedem níveis. Quanto mais aprendes, mais forte ficas!</li>${J.feitos.azrakh ? '<li>O Azrakh vive na tua sombra e come as tuas respostas certas. Com ele, ficas dragão mais tempo.</li><li>A Academia está sempre aberta: treina nas salas e corre na pista do Golias.</li>' : ''}<li>Come e bebe! As barras laranja e azul mostram a fome e a sede. Toca nelas.</li><li>Na aldeia, semeia, colhe e vende. Quem ajudas passa a trabalhar contigo.</li><li>Toca na cara com o número de pessoas: é a Casa do Povo. Cuida da comida, da água, da saúde e da alegria de todos, e contrata trabalhadores.</li><li>A muralha dá a volta à aldeia. Há quatro portões: norte, sul, leste e oeste. Se um lado estiver fraco, os bandidos entram e destroem casas.</li><li>O que for destruído tem de ser reconstruído: com moedas ou, de graça, a montar as peças.</li><li>Antes de cada chefe vem uma multidão. Passa pelas portas que te dão mais poder!</li><li>Quem tem o nível maior bate mais forte. Quem perde fica com metade da barra da Força.</li><li>Jogar a dois: com o telemóvel em pé, fica um em cada ponta. Deitado, ficam lado a lado. Também podem jogar cada um no seu aparelho.</li>${dedo ? '' : '<li>Poderes: 1, 2 e 3. Poção: Q. Poção especial: E. Comer: F. Beber: G. Trocar de arma: R. Mochila: M. Mapa: V. Pausa: P.</li>'}</ul>`, botoes: [['Percebi', fecha]] }); }
function mudaSom() { Som.liga(!Som.ligado); poeCaixa(CHAVE_SOM, Som.ligado); $('bSom1').textContent = 'Som: ' + (Som.ligado ? 'ligado' : 'desligado'); }

/* ---------- Ir de um sítio para o outro ---------- */
/* Na capa aparece quem está a jogar e o nome da aldeia dele */
function poeCapa(s) { const n = s && s.v > 4 && limpaNome(s.nome), a = n && s.vila && limpaVila(s.vila.nome || ''); $('capaQ').hidden = !n; $('capaQ').textContent = n ? (a ? `${n}, de ${a}` : n) : ''; if (s && s.v > 4 && s.heroi && HEROIS[s.heroi.p]) { J.heroi = { p: s.heroi.p, c: s.heroi.c, f: s.heroi.f }; J.nome = n; } }
function vaiCapa() { Voz.para(); estado = 'capa'; mostra('capa'); Som.musica('capa'); const s = leCaixa(CHAVE), tem = valido(s); poeCapa(tem ? s : null); $('bComeca').textContent = tem ? 'Continuar' : 'Começar'; $('bDeNovo').hidden = !tem; }
function vaiHistoria() { estado = 'historia'; cenaN = -1; mostra('historia'); segueHistoria(); }
const cenasAgora = () => (estado === 'epilogo' ? (J.fechadas > CORACAO ? EPILOGOS[J.final] || EPILOGO2 : EPILOGO) : HISTORIA);
function segueHistoria() { cenaN++; cenaT = 0; const l = cenasAgora(); if (cenaN >= l.length) { estado === 'epilogo' ? (J.fechadas > CORACAO ? cartaFinal2() : cartaFinal()) : vaiVila(); return; } const tx = l[cenaN].texto; $('hTexto').textContent = cola(adapta(typeof tx === 'function' ? tx() : tx)); $('bSalta').hidden = estado === 'epilogo'; if (Voz.auto) vozHistoria(); else if (Voz.aLer) Voz.para(); if (l[cenaN].musica) Som.musica(l[cenaN].musica); if (l[cenaN].som) Som.toca(l[cenaN].som); }
function vaiEpilogo() { estado = 'epilogo'; cenaN = -1; mostra('historia'); guarda(); segueHistoria(); }
function cartaFinal() {
  const r = leCaixa(CHAVE_REC), novo = !J.fim && (!r || J.tempo < r.tempo); if (novo) poeCaixa(CHAVE_REC, { tempo: J.tempo }); J.fim = true; guarda();
  abre({ titulo: 'Fim da primeira parte', corpo: `${J.livro ? '<p class="premio">Nova categoria: Campe{ão|ã}</p>' : ''}<div class="conta"><div>Tempo<b>${tempoTxt(J.tempo)}</b></div><div>Nível<b>${meuNivel()}</b></div><div>Enigmas<b>${J.enigmas}</b></div></div><p>${novo ? 'Novo recorde! Quem consegue mais depressa?' : r ? `O recorde é ${tempoTxt(r.tempo)}.` : 'Quem consegue mais depressa?'}</p>`, botoes: [['Voltar à vila', () => { fecha(); vaiVila(); }], ['Jogar outra vez', () => { fecha(); comecaNovo(); }, 'outro']] });
}
function comecaNovo() { const bonus = leCaixa(CHAVE_1); J = novoLuis(); J.feitos.porCapitulos = J.feitos.livro20 = 1; if (bonus && bonus.vitorias) J.moedas = 30; vaiHeroi(vaiHistoria); }
function vaiVila() {
  if (!J.heroi) { vaiHeroi(vaiVila, true); return; }
  if (J.fechadas > TORRE && J.feitos.pais && !J.fim) { vaiEpilogo(); return; } if (J.fechadas > CORACAO && !J.feitos.fim2 && J.final) { vaiEpilogo2(); return; } const daAca = !!(M && (M.academia || M.lugar)), de = M && M.i >= 0 && !daAca && (M.fim || M.passeio) ? M.i : -1, veio = !!M && M.i >= 0; criarVila(); if (daAca) Object.assign(M.luis, { x: ARCO_A.x - 26, y: ARCO_A.y + 66 }); if (de >= 0 && M.portais[de]) { const p = M.portais[de]; Object.assign(M.luis, { x: p.x * 0.86, y: p.y + (p.y > 0 ? -84 : 84) }); }
  enfeita(); estado = 'jogo'; mostra('hud'); Som.musica('vila'); clareia(1, '#ffffff'); J.pocoes = J.ines || J.fechadas ? maxPocoes() : Math.max(1, J.pocoes); guardaSe(); calaDica();
  if (!J.feitos.chegada) { tituloCap(1); fala(GUIAO.chegada, () => { J.espada = { ...ESPADA_DO_PAI }; J.feitos.chegada = 1; Som.toca('espada'); letreiro('Espada do Pai!', M.luis.x, M.luis.y - 110, '#ffffff', 27, 1.9); faiscas(M.luis.x, M.luis.y - 20, 24, ['#ffffff', '#ffd84a'], 200); guarda(); treino(); }); }
  else if (!J.feitos.treino) treino();
  else if (J.feitos.antigo && !J.feitos.noticia) fala(GUIAO.noticia, () => { J.feitos.noticia = 1; guarda(); escolhePoderes(novidades); });
  else escolhePoderes(novidades);
  if (veio) { const tr = trouxeram(); if (tr) setTimeout(() => quandoDer(() => dica(tr, 6)), dicaT > 0 ? 4600 : 200); }
}
/* O que há de novo na vila, conforme a altura da história */
function novidades() {
  if (!M || M.i >= 0) return; if (cartaRelatorio()) return;
  if (J.feitos.treino && !J.feitos.vila4 && (J.fechadas <= TORRE || J.feitos.pais)) { fala(GUIAO.novaVila, () => { const n = 60 + 30 * J.fechadas; J.feitos.vila4 = 1; J.moedas += n; guardaBem('milho', 6); guardaBem('pao', 3); if (J.fechadas > 0) J.pocSel = null; guarda(); Som.toca('moeda'); letreiro(`+${n} moedas`, M.luis.x, M.luis.y - 110, '#ffd23c', 28, 1.8); dica('Toca no mapa para veres as missões e a força da vila.', 6); quandoDer(novidades, 2); }); return; }
  if (J.feitos.numeros && !J.feitos.viuNumeros) { fala(GUIAO.novosNiveis, () => { J.feitos.viuNumeros = 1; guarda(); cartaNiveis(() => { segue(); quandoDer(novidades, 1); }); }); return; }
  if (novidadesCap()) return; if (!(J.fechadas === 4 && !J.feitos.salva) && !(J.fechadas > TORRE && !J.feitos.pais) && avisaLivro()) return;
  if (J.fechadas >= 1 && !J.feitos.escama) { fala(GUIAO.escama, () => { J.feitos.escama = 1; recebePoder('dragao'); if (!J.equip.includes('dragao')) J.equip[2] = 'dragao'; guarda(); cartaPoder('dragao', novidades); }); return; }
  if (J.fechadas === 1 && !J.feitos.regresso1) fala(GUIAO.regresso1, () => { J.feitos.regresso1 = 1; J.feitos.arena = 1; dica('Vai ter com quem tiver um sinal amarelo. No mapa vês todas as missões!', 6); guarda(); });
  else if (novidadesLivro()) return;
  else if (J.fechadas === 2 && !J.feitos.noite) dica('Gasta as moedas. Quando estiveres pronto, fala com a Inês.', 6);
  else if (J.fechadas === 2 && !J.feitos.rapto) fala([GUIAO.noite[GUIAO.noite.length - 1]], () => comecaRaide(2));
  else if (J.fechadas === 3 && !J.feitos.regresso3) fala(GUIAO.regresso3, () => { J.feitos.regresso3 = 1; guarda(); });
  else if (J.fechadas === 4 && !J.feitos.salva) salvaInes();
  else if (J.fechadas === 4 && !J.feitos.regresso4) fala(GUIAO.regresso4, () => { J.feitos.regresso4 = 1; guarda(); if (faltaCap(TORRE)) quandoDer(novidades, 1); else dica('A Torre dos Dragões está a norte, do lado de fora da muralha.', 6); });
  else if (J.fechadas > TORRE && !J.feitos.pais) { M.gaiola = { x: 9999, y: 9999 }; if (J.dragao) libertaPais(); else cartaNome(libertaPais); }
  else if (J.fim && novidadesLonge()) return;
  else if (J.fim) dica(podeSerRei() ? 'A vila está outra vez de pé, e a tua família também!' : 'A história continua! Vê no mapa o que falta para seres rei.', 6);
  else if (J.andar < andaresAbertos() && J.feitos.regresso1) dica('Há andares novos na Torre dos Enigmas!', 5);
}
function treino() { const m = criarBicho('gosma', 1, 118, 62, { treino: true, visao: 120, vidaMax: 7, cd: 2.4, casa: { x: 118, y: 62 } }); m.vida = 7; dica(dedo ? 'Arrasta o dedo no lado esquerdo para andar. Vai ter com a Gosma!' : 'Anda com WASD ou as setas. Vai ter com a Gosma!', 9); }
function entraFenda(i) {
  Som.toca('portal'); criarFenda(i); encheMala(); chamaAmigo(); M.entrou = meuNivel(); enfeita(); estado = 'jogo'; mostra('hud'); if (J.escolhas > 0) quandoLivre(1200, () => escolhePoderes(() => {}), i); clareia(1.2, ROSA); Som.musica(FENDAS[i].id); J.pocoes = Math.max(J.pocoes, 1); guarda();
  dica(M.passeio ? 'Explora à vontade! O portal azul leva-te de volta à vila.' : i === TORRE ? 'O dragão está a dormir. Quando te aproximares, ele acorda!' : i === CORACAO ? 'Aqui está ela. Quando te aproximares, a Besta acorda!' : fechadasAqui() ? 'As brechas que fechaste continuam fechadas.' : i === 0 ? 'Segue as setas cor-de-rosa até às quatro brechas.' : 'Quatro brechas, um tenente e um guardião. Boa sorte!', 6);
}

/* ---------- Painel ---------- */
const ultimo = {};
const muda = (k, v, fn) => { if (ultimo[k] !== v) { ultimo[k] = v; fn(v); } };
const poeTxt = (id, v) => muda(id, v, x => { $(id).textContent = x; }), poeOculto = (id, v) => muda('o' + id, v, x => { $(id).hidden = x; });
const iconeMapa = () => { F('M-20 -14 L-7 -19 L7 -14 L20 -19 V14 L7 19 L-7 14 L-20 19Z', '#f3e2c4'); D('M-7 -19 L7 -14 V19 L-7 14Z', '#dcc69c'); d('M-14 6 C-10 -2 -4 8 1 0 C4 -5 8 -4 10 -7', '#c4175a', 2.6); d('M10 -12 L16 -6 M16 -12 L10 -6', '#c4175a', 2.8); };
const iconeBota = () => { F('M-13 -20 H1 L3 -2 C9 0 17 3 18 11 V15 H-14 C-15 4 -11 -8 -13 -20Z', '#a4663a'); D('M-3 -20 H1 L3 -2 C9 0 17 3 18 11 V15 H4 C6 4 -1 -8 -3 -20Z', '#7d4a2c'); D('M-14 11 H18 V16 H-14Z', '#2c1e2a'); D('M-14 -20 H2 V-14 H-13.4Z', '#e8c08a'); d('M-27 -8 h9 M-30 1 h12 M-27 10 h9', '#ffffff', 3); };
function painel() {
  const L = M.luis, vm = vidaMax(), D = M.desafio, C2 = M.chefe; painelNivel(); poeTxt('hMoedas', J.moedas); vistaV += (L.vida - vistaV) * 0.18; const pv = Math.round(lim(L.vida / vm, 0, 1) * 100), pv2 = Math.round(lim(vistaV / vm, 0, 1) * 100);
  muda('pv', pv, v => { $('hVida').style.setProperty('--v', v + '%'); $('hVida').classList.toggle('pouca', v < 30); }); muda('pv2', pv2, v => $('hVida').style.setProperty('--f', v + '%')); poeTxt('hVidaN', Math.max(0, Math.ceil(L.vida)) + '/' + vm);
  let ob = ''; if (M.raide) ob = `Bandidos: ${M.monstros.filter(m => m.ladraoVila).length}`; else if (D) ob = D.tipo === 'corrida' ? `Estrelas ${D.total - M.objs.length}/${D.total} · ${Math.ceil(D.tempo)} s` : D.tipo === 'memoria' ? (D.fase === 'mostra' ? 'Olha bem...' : `Agora tu! ${D.ronda + 1}/${D.rondas}`) : D.tipo === 'luz' ? 'Raio de luz' : D.tipo === 'onda' ? `Grupo ${Math.min(D.rondas, D.ronda + 1)}/${D.rondas}` : `${DESAFIOS[D.tipo].curto} ${D.ronda}/${D.rondas}`; else if (M.cela) ob = M.cela.fase === 'luta' ? `Dragões ${M.monstros.filter(m => m.preso).length}` : ''; else if (M.academia) ob = textoAca(); else if (M.lugar) ob = LUGAR[M.lugar].texto(); else if (M.passeio) ob = 'A explorar'; else if (M.i >= 0 && M.i !== TORRE && M.i !== CORACAO && !C2 && !M.fim) ob = `Brechas ${fechadasAqui()}/4`; poeTxt('hObj', ob); poeOculto('hObj', !ob);
  const per = D && D.q && D.q.txt ? contaTxt(D.q) : D && D.tipo === 'soma' ? `${D.soma} de ${D.alvo}` : C2 && C2.esc ? contaTxt(C2.esc.q) : M.lugar && LUGAR[M.lugar].pergunta ? LUGAR[M.lugar].pergunta() : ''; poeTxt('pergunta', per); poeOculto('pergunta', !per); muda('perV', per, vozPergunta); muda('perM', !!(D && D.soma > D.alvo), v => $('pergunta').classList.toggle('mau', v)); muda('perL', per.length > 26 ? 'p3' : per.length > 17 ? 'p2' : '', v => { $('pergunta').classList.toggle('p2', v === 'p2'); $('pergunta').classList.toggle('p3', v === 'p3'); });
  muda('apr', !!apresenta, v => $('hud').classList.toggle('apresenta', v)); poeOculto('chefe', !C2 || !!apresenta); if (C2) { poeTxt('cfNome', `${Maius(nomeDe(C2))}, nível ${C2.nivel}`); muda('cfL', nomeDe(C2).length > 21, v => $('cfNome').classList.toggle('longo', v)); muda('cfEl', elemDe(C2) || '', v => { $('cfEl').innerHTML = v ? svgElem(v, 24) : ''; }); muda('pc', Math.round(lim(C2.vida / C2.vidaMax, 0, 1) * 200) / 2, v => $('cfBarra').style.setProperty('--v', v + '%')); muda('esc', !!C2.esc, v => $('cfBarra').classList.toggle('esc', v)); }
  const cx = M.contexto && !M.parado ? M.contexto.txt : ''; muda('ctx', cx, v => { $('bAtaca').classList.toggle('acao', !!v); $('bAtaca').querySelector('span').textContent = v; });
  const lam = J.espada ? qualEspada() : 0; const drg = L.dragao > 0 ? L.corD : ''; muda('esp', J.arma + lam + drg, () => pintaEm($('bAtaca').querySelector('canvas'), () => (drg ? iconeGarra(drg) : iconeArmaE(J.arma, LAMINAS[lam])), 2.1, 74, 74)); if (!ultimo.bota) { ultimo.bota = 1; pintaEm($('bEsquiva').querySelector('canvas'), iconeBota, 2, 64, 62); pintaEm($('bPocao').querySelector('canvas'), DESENHO_POCAO, 2.7, 58, 92); pintaEm($('bMochila').querySelector('canvas'), iconeMochila, 1.62, 46, 48); pintaEm($('bMapa').querySelector('canvas'), iconeMapa, 1.62, 46, 46); }
  const Ar = armaAtual(), rec = Ar.carga && L.recarga > 0 ? L.recarga / Ar.recarga : Ar.cad > 0.5 && L.armaCd > 0 ? L.armaCd / Ar.cad : 0; muda('rec', Math.ceil(rec * 20) * 5, v => $('bAtaca').style.setProperty('--r', v + '%'));
  muda('eCd', L.esqCd > 0 ? Math.ceil(L.esqCd / 0.62 * 10) * 10 : 0, v => $('bEsquiva').style.setProperty('--r', v + '%')); for (let q = 0; q < 3; q++) botaoPoder(q, L.cds); poeOculto('bMochila', !!(C2 || D || M.raide || !J.feitos.treino)); muda('npod', J.poderes.length > J.equip.filter(Boolean).length && J.equip.includes(null), v => $('bMochila').classList.toggle('aviso', v));
  poeTxt('hPocoes', J.pocoes); muda('sp', J.pocoes < 1, v => $('bPocao').classList.toggle('vazio', v)); painelAldeia();
}

/* Enquanto ele é dragão, os botões mostram Sopro, Rugido e Mergulho */
function botaoDragao(k) {
  const L = M.luis, p = ORDEM_D[k], b = $('bP' + k), el = L.corD; poeOculto('bP' + k, false);
  muda('pod' + k, 'D' + p + el, () => { pintaEm(b.querySelector('canvas'), () => iconePoderD(p, el), 1.62, 58, 58); b.style.setProperty('--c', CORES_D[el][0]); b.setAttribute('aria-label', PODERES_D[p].nome); });
  const cd = L.cdsD[p], f = cd > 0 ? cd / PODERES_D[p].cd : 0; muda('pCd' + k, f > 0 ? Math.min(100, Math.ceil(f * 50) * 2) : 0, v => { b.style.setProperty('--r', v + '%'); b.classList.toggle('pronto', !v); }); muda('pr' + k, f > 0 ? Math.ceil(cd) : 0, v => { b.querySelector('span').textContent = v || ''; });
}
/* Um dos três botões redondos dos poderes */
function botaoPoder(k, cds) {
  if (estado === 'jogo' && M && M.luis.dragao > 0) { botaoDragao(k); return; }
  const p = J.equip[k], b = $('bP' + k); poeOculto('bP' + k, !p); if (!p) { delete ultimo['pod' + k]; return; }
  muda('pod' + k, p + (p === 'dragao' ? J.corD : ''), () => { const v = p; pintaEm(b.querySelector('canvas'), () => iconePoderE(v), 1.62, 58, 58); b.style.setProperty('--c', PODERES[v].cor); b.setAttribute('aria-label', PODERES[v].nome); });
  const f = cds[p] > 0 ? cds[p] / esperaDe(p) : 0; muda('pCd' + k, f > 0 ? Math.min(100, Math.ceil(f * 50) * 2) : 0, v => { b.style.setProperty('--r', v + '%'); if (b.classList.contains('pronto') !== !v) { b.classList.toggle('pronto', !v); } }); muda('pr' + k, f > 0 ? Math.ceil(cds[p]) : 0, v => { b.querySelector('span').textContent = v || ''; });
}

/* ---------- Controlos ---------- */
const teclas = {}, manche = { id: null, x: 0, y: 0, dx: 0, dy: 0 }; let segura = false;
function largaTudo() { manche.id = null; manche.dx = manche.dy = 0; segura = false; for (const k in teclas) teclas[k] = false; }
tela.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); if (conversa) { proximaFala(); return; } if (estado === 'multidao') { dedoM(ev, 'baixo'); return; } if (estado !== 'jogo') return; if (ev.pointerType === 'mouse') { ataque(true); const L = M && M.luis; if (L) { const x = (ev.clientX - W / 2) / ESC + cam.x - L.x, y = (ev.clientY - H / 2) / ESC + cam.y - L.y, n = Math.hypot(x, y) || 1; if (!L.golpe || L.golpe.t < 0.03) { L.dx = x / n; L.dy = y / n; if (Math.abs(L.dx) > 0.1) L.vira = L.dx < 0 ? -1 : 1; } } return; } if (manche.id !== null) return; manche.id = ev.pointerId; manche.x = ev.clientX; manche.y = ev.clientY; manche.dx = manche.dy = 0; try { tela.setPointerCapture(ev.pointerId); } catch (x) { /* nem todos deixam */ } });
tela.addEventListener('pointermove', ev => { if (estado === 'multidao') { dedoM(ev, 'move'); return; } if (ev.pointerId !== manche.id) return; const R = 46; let dx = ev.clientX - manche.x, dy = ev.clientY - manche.y; const n = Math.hypot(dx, dy); if (n > R) { manche.x += dx * (1 - R / n) * 0.6; manche.y += dy * (1 - R / n) * 0.6; dx *= R / n; dy *= R / n; } manche.dx = dx / R; manche.dy = dy / R; });
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) tela.addEventListener(n, ev => { if (V9) dedoM(ev, 'cima'); if (ev.pointerType === 'mouse') segura = false; if (ev.pointerId === manche.id) { manche.id = null; manche.dx = manche.dy = 0; } });
function desenhaManche() { if (manche.id === null) return; g.globalAlpha = 0.34; e(manche.x, manche.y, 56, 56, '#ffffff'); g.globalAlpha = 0.5; g.strokeStyle = TINTA; g.lineWidth = 3; g.beginPath(); g.arc(manche.x, manche.y, 56, 0, TAU); g.stroke(); g.globalAlpha = 0.92; e(manche.x + manche.dx * 38, manche.y + manche.dy * 38, 25, 25, TINTA); e(manche.x + manche.dx * 38, manche.y + manche.dy * 38, 21, 21, '#ffffff'); g.globalAlpha = 1; }
function comando() {
  let x = 0, y = 0; if (teclas.ArrowLeft || teclas.a) x--; if (teclas.ArrowRight || teclas.d) x++; if (teclas.ArrowUp || teclas.w) y--; if (teclas.ArrowDown || teclas.s) y++; const ataca = segura || !!(teclas.j || teclas[' ']);
  if (x || y) return { x, y, ataca }; const n = Math.hypot(manche.dx, manche.dy); if (n < 0.16) return { x: 0, y: 0, ataca }; const k = Math.min(1, n * 1.35) / n; return { x: manche.dx * k, y: manche.dy * k, ataca };
}
function ataque(baixo) { if (!baixo) { segura = false; return; } if (conversa) { proximaFala(); return; } if (!M || estado !== 'jogo' || pausado || M.parado) return; if (M.contexto) { interage(); return; } segura = true; atacar(); }
const poderK = k => { if (pausado || conversa) return; if (estado === 'multidao') { poderM(k); return; } if (estado === 'jogo' && M && !M.parado && !usaPoder(k) && (M.luis.dragao > 0 || (J.equip[k] && M.luis.cds[J.equip[k]] > 0))) Som.toca('nao'); };
const abreMochila = () => { if (estado !== 'jogo' || pausado || conversa || enigma || !M || M.parado || !$('fundo').hidden || M.chefe || M.desafio || M.raide || !J.feitos.treino) return; Som.toca('toque'); largaTudo(); cartaMochila(() => { M.parado = null; }); };
const abreMapa = () => { if (!podeUsar() || M.i >= 0 || M.raide || M.chefe || enigma || !$('fundo').hidden || !J.feitos.treino) return; Som.toca('toque'); largaTudo(); cartaMapa(); };
addEventListener('keydown', ev => {
  Som.arranca(); const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key; if (estado === 'duelo') { if (!ev.repeat && (k === ' ' || k === 'Enter')) { ev.preventDefault(); tocaDuelo(); } return; }
  if (enigma) { if (/^Arrow/.test(k)) { ev.preventDefault(); if (enigma.peca && enigma.peca.teclas && !enigma.feita) enigma.peca.teclas(k); } else if (k === 'Escape') $('eSair').click(); return; }
  if (!$('fundo').hidden) { const tt = $('cTitulo').textContent; if (k === 'Escape' && pausado && tt === 'Pausa') { fecha(); pausado = false; } else if (tt === 'Mochila' && (k === 'Escape' || k === 'm')) $('cartao').querySelector('.botoes .bt').click(); return; } if (conversa) { if ((k === ' ' || k === 'Enter' || k === 'j') && !ev.repeat) { ev.preventDefault(); proximaFala(); } return; }
  if (estado === 'dois') { if (/^Arrow| |Tab/.test(k)) ev.preventDefault(); tecla2(k, ev); return; }
  if (estado === 'multidao') { if (/^Arrow| /.test(k)) ev.preventDefault(); if (ev.repeat) return; teclas[k] = true; if ('123'.includes(k)) poderK(+k - 1); if (k === 'Escape' || k === 'p') cartaPausa(); return; }
  if (estado === 'jogo') { if (/^Arrow| |Tab/.test(k)) ev.preventDefault(); if (ev.repeat) return; if (k === ' ' || k === 'j') { ataque(true); segura = false; if (M && !M.contexto && !M.parado) teclas[k] = true; return; } teclas[k] = true; if (k === 'Shift' || k === 'k') esquivar(comando()); if ('123'.includes(k)) poderK(+k - 1); if ('uio'.includes(k)) poderK('uio'.indexOf(k)); if (k === 'q') bebePocao(); if (podeUsar()) { if (k === 'e') bebeEspecial(); if (k === 'f') come(); if (k === 'g') bebe(); if (k === 'r') trocaArma(); if (k === 'v') { abreMapa(); return; } } if (k === 'm') { abreMochila(); return; } if (k === 'Escape' || k === 'p') cartaPausa(); if (k === 'Enter' && M && M.contexto) interage(); }
  else if ((estado === 'historia' || estado === 'epilogo') && (k === ' ' || k === 'Enter' || k === 'ArrowRight') && ev.target.tagName !== 'BUTTON') segueHistoria();
});
addEventListener('keyup', ev => { teclas[ev.key.length === 1 ? ev.key.toLowerCase() : ev.key] = false; }); addEventListener('blur', largaTudo);
for (const n of ['pointerup', 'touchend', 'click']) document.addEventListener(n, () => Som.arranca(), { passive: true });
document.addEventListener('visibilitychange', () => { Som.dorme(document.hidden); if (document.hidden) { if (M && estado === 'jogo') guardaSe(); if (estado === 'dois') pausa2(); else cartaPausa(); } }); document.addEventListener('contextmenu', ev => ev.preventDefault());
const botao = (id, fn, solta2) => { const b = $(id); b.addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); fn(); }); if (solta2) for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, solta2); b.addEventListener('click', ev => { if (ev.detail === 0) { fn(); if (solta2) solta2(); } }); };
botao('bAtaca', () => ataque(true), () => ataque(false)); botao('bEsquiva', () => M && estado === 'jogo' && !pausado && esquivar(comando())); botao('bPocao', () => estado === 'jogo' && !pausado && bebePocao()); for (const k of [0, 1, 2]) botao('bP' + k, () => poderK(k)); $('bMochila').onclick = abreMochila; botao('bPocE', () => podeUsar() && bebeEspecial()); botao('bTroca', trocaArma); botao('bFome', () => podeUsar() && come()); botao('bSede', () => podeUsar() && bebe()); $('bMapa').onclick = abreMapa; $('bPovo').onclick = () => { if (!podeUsar() || M.i >= 0 || M.raide || M.chefe || enigma || !$('fundo').hidden || !J.vila.aberta) return; Som.toca('toque'); largaTudo(); if (J.vila.avisou) cartaForte(J.vila.ladoAt); else if (J.vila.danos.povo) cartaArranja('povo'); else cartaPovo(); };
$('eSair').onclick = () => { if (!enigma || enigma.op.rival) return; Som.toca('toque'); fimE(false); }; $('eDica').onclick = pedeDica; $('eRecomeca').onclick = () => { if (!enigma || enigma.feita) return; Som.toca('toque'); novaRondaE(false); };
$('duelo').addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); tocaDuelo(); }); $('dialogo').addEventListener('pointerdown', ev => { ev.preventDefault(); Som.arranca(); proximaFala(); });
$('bDois').onclick = () => { Som.toca('toque'); abreDois(); }; $('bNiveis').onclick = abreNiveis; $('heVai').onclick = acabaHeroi; $('heNome').addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') ev.target.blur(); }); $('bPausa').onclick = cartaPausa; $('bAjuda').onclick = cartaAjuda; $('bSom1').onclick = () => { mudaSom(); Som.toca('toque'); };
$('bSegue').onclick = () => { Som.toca('toque'); segueHistoria(); }; $('bSalta').onclick = () => { Som.toca('toque'); Voz.para(); vaiVila(); };
$('bComeca').onclick = () => { Som.toca('toque'); perguntaVoz(() => { const s = leCaixa(CHAVE); if (valido(s)) { abreJogo(s); vaiVila(); } else comecaNovo(); }); };
$('bDeNovo').onclick = () => { Som.toca('toque'); abre({ titulo: 'Começar do princípio?', corpo: '<p>Voltas ao nível 1, escolhes outra personagem e a história começa outra vez.</p>', botoes: [['Não, continuar', fecha], ['Sim, começar', () => { fecha(); comecaNovo(); }, 'outro']] }); };

/* ---------- O coração do jogo: 60 vezes por segundo ---------- */
let antes = 0, sobra = 0;
function avanca(dt) {
  relogio += dt; cenaT += dt; if (tremor > 0) tremor = Math.max(0, tremor - dt * 36); if (clarao > 0) clarao = Math.max(0, clarao - dt * 2.4); if (dorT > 0) dorT = Math.max(0, dorT - dt * 1.5);
  if (dicaT > 0) { dicaT -= dt; if (dicaT <= 0) $('dica').classList.remove('ve'); }
  if (conversa) { const c = conversa, l = c.linhas[c.k][1], q = Math.floor(c.n); if (c.n < l.length) { c.n += dt * 46; const n = Math.floor(c.n); if (n !== q) { mostraFala(c); if (n % 3 === 0 && !Voz.aLer && VOZES[c.linhas[c.k][0]]) Som.toca('fala', VOZES[c.linhas[c.k][0]].tom * (0.92 + Math.random() * 0.16)); } } pintaRosto(); }
  if (estado === 'multidao') { avancaMultidao(dt); return; } if (estado === 'dois') { avancaDois(dt); return; }
  if (estado !== 'jogo' || pausado || !M) return; if (comboT > 0) comboT -= dt;
  if (apresenta) { apresenta.t += dt; if (apresenta.t >= apresenta.dura) apresenta = null; }
  else if (!conversa) { sobra = Math.min(0.1, sobra + dt); const cmd = comando(); while (sobra >= 1 / 60) { passo(1 / 60, cmd); sobra -= 1 / 60; } trata(); if (!M) return; }
  passoEfeitos(dt);
  { const x9 = totalXP(); if (vistoX !== x9 && (!orbes.length || vistoX > x9 || orbes.some(q => q.t > q.dura * 0.7))) { vistoX += (x9 - vistoX) * Math.min(1, dt * 6); if (Math.abs(x9 - vistoX) < 0.6) vistoX = x9; } }
  if (M.olha && (M.olha.t -= dt) <= 0) M.olha = null; const L = M.luis, foco = M.olha ? M.olha : M.anel && !M.raide ? { x: lerp(L.x, M.anel.x, 0.42), y: lerp(L.y, M.anel.y, 0.42) } : L, k = 1 - Math.exp(-dt * 6); cam.x += (foco.x + L.vx * 0.16 - cam.x) * k; cam.y += (foco.y - 16 - (H > 480 && ultimo.opergunta === false ? 62 / ESC : 0) - (H > 560 && H > W && M.chefe && M.chefe.r > 48 ? 46 / ESC : 0) + L.vy * 0.16 - cam.y) * k;
  if (!M.parado) { tutorial(); vigiaVila(); if (!M) return; vigiaNovos(dt); }
  if (fecho) { fecho.t += dt; fecho.prox -= dt; if (fecho.prox <= 0 && M.monstros.length) { fecho.prox = 0.1; const m = M.monstros.pop(); faiscas(m.x, m.y - 12, 14, coresDe(m).concat('#ffffff'), 180); anel(m.x, m.y - 8, 50, '#ffffff', 0.4); } if (fecho.t > 2.6) { fecho = null; if (M.i === 3) fala(GUIAO.baraoFim, () => { M.fim = true; Som.musica('vila'); dica('A princesa está livre! Vai ter com ela.', 7); }); else if (M.i === CORACAO) { M.fim = true; Som.toca('coleira'); fala(J.livro > 19 ? GUIAO.bestaCai : GUIAO.bestaFim, () => { guarda(); if (J.livro > 19) cartaFinais(); else vaiEpilogo2(); }, J.livro > 19 ? 'bestaCai' : undefined); } else if (M.i === TORRE) { M.amigo = { x: 96, y: -196 }; Som.toca('coleira'); Som.musica('vila'); fala(GUIAO.dragaoFim, () => cartaNome(() => fala(GUIAO.dragaoNome(), () => { M.fim = true; dica('Vai ter com a tua mãe e o teu pai!', 7); }, 'coleira')), 'coleira'); } else { M.parado = 'fim'; cartaFechada(); } } }
  painel();
}
function passoEfeitos(dt) {
  for (const p of grao) { p.vida -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.94; p.vy = p.vy * 0.94 + 200 * dt; } grao = grao.filter(p => p.vida > 0); for (const q of orbes) q.t += dt; orbes = orbes.filter(q => q.t < q.dura);
  for (const l of [aneis, letreiros, enfs, rasto]) for (const q of l) q.vida -= dt; aneis = aneis.filter(q => q.vida > 0); letreiros = letreiros.filter(q => q.vida > 0); enfs = enfs.filter(q => q.vida > 0); rasto = rasto.filter(q => q.vida > 0); for (const b of baloes) b.vida -= dt; baloes = baloes.filter(b => b.vida > 0);
}
function tutorial() {
  const L = M.luis; if (M.i < 0) { const m = M.monstros.find(q => q.treino); if (m && dist(m, L) < 130) umaVez('treino', dedo ? 'Carrega no botão da espada para atacar!' : 'Ataca com espaço ou com o rato!', 5); if (J.feitos.treino && !M.raide) { if (J.sede < 60 && dist(M.fonte, L) < 150) umaVez('poco', 'Chega-te ao poço para beber água.', 4); if (M.gente.some(p => sinalM(p.quem) === 'novo' && dist(p, L) < 150)) umaVez('missao', `Um sinal amarelo é uma missão! Chega perto e carrega em ${dedo ? 'FALAR' : 'espaço'}.`, 5); } return; }
  if (J.fome < 32) umaVez('fomeB', 'Estás a ficar com fome! Toca na barra laranja para comer.', 5); else if (J.sede < 32) umaVez('sedeB', 'Estás a ficar com sede! Toca na barra azul para beber.', 5);
  const b = M.brechas.find(q => !q.fechada && dist(q, L) < 150); if (b) umaVez('brecha', `Uma brecha! Vai até ao meio e carrega em ${dedo ? 'FECHAR' : 'espaço'}.`, 5); if (M.monstros.some(m => m.elite && dist(m, L) < 230)) umaVez('elite', 'Um inimigo dourado! É mais forte, mas guarda um tesouro.', 5); if (M.monstros.some(m => m.esp === 'espelho' && dist(m, L) < 200)) umaVez('espelho', 'Este cavaleiro tem sempre o teu nível. Se lhe tocares, há duelo!', 5); if (M.obst.some(o => o.tipo === 'pote' && dist(o, L) < 80)) umaVez('pote', 'Parte os potes: às vezes têm moedas ou vida.', 4); if (M.pedras.some(p => !p.feita && dist(p, L) < 170)) umaVez('pedra', 'Uma Pedra dos Enigmas! Resolve-a e ganhas pontos e uma carta.', 5);
}
function pinta1(dt) {
  if (enigma) return; g = pincel; passe = 0; g.globalAlpha = 1; if (estado === 'heroi') { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2b1642'; g.fillRect(0, 0, tela.width, tela.height); pintaPalco(relogio, dt); return; } if (conversa && conversa.fundo) { FUNDOS[conversa.fundo](relogio); return; }
  if (estado === 'capa') capa(relogio); else if (estado === 'historia' || estado === 'epilogo') { const l = cenasAgora(); l[lim(cenaN, 0, l.length - 1)].faz(relogio, cenaT); } else if (estado === 'duelo') desenhaDuelo(dt); else if (estado === 'dois') desenhaDois(pausado ? 0 : dt); else if (estado === 'multidao') desenhaMultidao(pausado ? 0 : dt); else if (M) desenhaMundo(pausado ? 0 : dt);
}
function quadro(agora) {
  requestAnimationFrame(quadro);                                   // primeiro: se algo correr mal num quadro, o jogo não pára
  const bruto = (agora - antes) / 1000, dt = Math.min(0.05, Math.max(0, bruto)); antes = agora; if ((estado === 'jogo' || estado === 'multidao' || estado === 'dois') && bruto < 0.25) { lentos = bruto > 0.03 ? lentos + 1 : Math.max(0, lentos - 2); if (lentos > 100 && nitidez > 1) { nitidez -= 0.5; lentos = 0; medir(); } }
  avanca(dt); pinta1(dt);
}

/* ---------- Arranque ---------- */
if (leCaixa(CHAVE_SOM) === false) mudaSom();
montaVoz();
medir(); vaiCapa();
if (document.fonts && document.fonts.load) Promise.all(['800 20px Grenze', '700 20px Grenze'].map(q => document.fonts.load(q))).then(() => { numeros = new Map(); }).catch(() => {});
// Quando sai uma versão nova da página, o jogo continua de onde estava
const quente = window.claude && window.claude.hot;
if (quente && quente.snapshot) quente.snapshot(() => ({ J, som: Som.ligado }));
const retoma = dados => { if (dados && valido(dados.J) && estado === 'capa') { abreJogo(dados.J); guarda(); vaiCapa(); } };
if (quente && quente.ready) quente.ready(retoma); else if (quente) retoma(quente.data);
requestAnimationFrame(a => { antes = a; quadro(a); });
