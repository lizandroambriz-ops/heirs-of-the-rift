/* =====================================================================
   SOM: a orquestra, o som de cada lugar e os efeitos. O jogo continua a
   chamar o «Som» de sempre; aqui troca-se quem toca. Se um ficheiro não
   chegar (sem internet, aparelho antigo), toca o som antigo, feito na hora.
     som/som.json      a tabela: quanto dura cada anel e onde está cada efeito
     som/m_*.mp3       músicas (m_*_l = tambores e metais, só quando há luta)
     som/a_*.mp3       o som do lugar: pássaros, mar, vento, lava...
     som/efeitos.mp3   todos os efeitos numa só fita
   As músicas dão a volta sem se notar: o ponto de volta está dentro do som.
   ===================================================================== */
import { lim } from './base.js';
import { VOO } from './voo3.js';

const el = id => document.getElementById(id), velho = {}; for (const k of ['arranca', 'toca', 'musica', 'liga', 'dorme', 'baixa']) velho[k] = Som[k];
const GUARDA = 'herdeiros-3d-musica', P = { mus: 1, efe: 1 }; { const q = leCaixa(GUARDA); if (q && typeof q === 'object') { P.mus = lim(+q.mus || 0, 0, 1); P.efe = lim(+q.efe || 0, 0, 1); } }
let A = null, TB = null, fita = null, desvio = 0, semFita = false, mestre, gMus, gCala, pausaF, gAmb, gEfe, gLonge, gPerto, gVoz, le9 = false, quero = 'capa', mandada = null, atual = null, amb = null, vozesN = 0;
const ANEIS = new Map(), PEDIDOS = new Map(), INI = 0.15, EU = { mus: '', luta: 0, amb: '' }; window.SOM3 = { P, EU, ctx: () => A, saida: () => mestre, fita: () => !!fita };
/* ---------- Ir buscar e descodificar ---------- */
const busca = f => fetch('som/' + f).then(r => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); });
const decifra = (ab, canais, sr) => new Promise((ok, no) => { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; let c; try { c = new O(canais, 1, sr); } catch (x) { c = new O(canais, 1, 44100); } const p = c.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); });
const tabela = fetch('som/som.json').then(r => (r.ok ? r.json() : Promise.reject(new Error('som.json')))).then(t => (TB = t)); tabela.catch(() => { semFita = true; });
tabela.then(() => busca('efeitos.mp3')).then(ab => decifra(ab, 1, 44100)).then(b => { const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * 0.5); let i = 0; while (i < n && Math.abs(d[i]) < 0.3) i++; if (i >= n) throw new Error('sinal'); desvio = i / b.sampleRate - 0.151; fita = b; if (A) velho.dorme(true); }).catch(() => { semFita = true; });
/* um anel (música, tambores ou lugar): guardam-se só os últimos, para não encher a memória do telemóvel */
function anel9(f, canais) { let q = ANEIS.get(f); if (q) { q.uso = performance.now(); return Promise.resolve(q.b); } let p = PEDIDOS.get(f); if (!p) { p = busca(f + '.mp3').then(ab => decifra(ab, canais, 32000)).then(b => { ANEIS.set(f, { b, uso: performance.now() }); PEDIDOS.delete(f); if (ANEIS.size > 7) { const l = [...ANEIS].filter(([k]) => !usa9(k)).sort((a, c) => a[1].uso - c[1].uso); for (const [k] of l.slice(0, ANEIS.size - 7)) ANEIS.delete(k); } return b; }, x => { PEDIDOS.delete(f); throw x; }); PEDIDOS.set(f, p); } return p; }
const usa9 = k => (atual && (k === 'm_' + atual.n || k === 'm_' + atual.n + '_l')) || (amb && k === 'a_' + amb.n);
/* ---------- A mesa de som ---------- */
function monta() {
  const g = v => { const q = A.createGain(); q.gain.value = v; return q; }; mestre = g(Som.ligado ? 0.9 : 0); const c = A.createDynamicsCompressor(); c.threshold.value = -12; c.knee.value = 10; c.ratio.value = 5; c.attack.value = 0.004; c.release.value = 0.18; mestre.connect(c); c.connect(A.destination);
  gLonge = g(1); gLonge.connect(mestre); gPerto = g(1); gPerto.connect(mestre); gVoz = g(1.15); gVoz.connect(c);      // a voz que lê não passa pelo botão do som
  gCala = g(1); gCala.connect(gLonge); pausaF = A.createBiquadFilter(); pausaF.type = 'lowpass'; pausaF.frequency.value = 20000; pausaF.Q.value = 0.4; pausaF.connect(gCala); gMus = g(0.66 * P.mus); gMus.connect(pausaF); gAmb = g(0.62 * P.efe); gAmb.connect(pausaF); gEfe = g(0.62 * P.efe); gEfe.connect(gPerto); if (le9) afasta9();
}
/* enquanto se lê em voz alta, a música, o lugar e os efeitos ficam lá atrás */
const afasta9 = () => { if (!A) return; const t = A.currentTime, s = le9 ? 0.06 : 0.35; const r9 = window.RADIO3; /* com o jogo a correr (ritmo3.js), a luta continua a ouvir-se */ gLonge.gain.setTargetAtTime(le9 ? (r9 ? 0.55 : 0.32) : 1, t, s); gPerto.gain.setTargetAtTime(le9 ? (r9 ? 0.8 : 0.42) : 1, t, s); };
Som.fio = () => (A ? { ac: A, voz: gVoz } : null); Som.baixa = v => { velho.baixa(v); if (le9 === !!v) return; le9 = !!v; afasta9(); };
Som.arranca = () => { if (!A) { try { A = new (window.AudioContext || window.webkitAudioContext)(); monta(); } catch (x) { A = null; } } if (A && A.state !== 'running' && !document.hidden) A.resume().catch(() => {}); if (!A || !fita) velho.arranca(); else if (!mandada) velho.dorme(true); };
Som.liga = v => { velho.liga(v); if (A) mestre.gain.setTargetAtTime(v ? 0.9 : 0, A.currentTime, 0.05); };
Som.dorme = v => { if (A) (v ? A.suspend() : A.resume()).catch(() => {}); if (!fita || mandada) velho.dorme(v); };
/* ---------- Efeitos ---------- */
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], sobeP = k => 2 ** (PENTA[Math.min(PENTA.length - 1, Math.max(0, k | 0))] / 12);
const TROCA = { corte: k => (k === 2 ? 'corteF' : ''), bate: k => (k ? 'bateF' : ''), garra: k => (k === 2 ? 'garraF' : ''), tiroM: k => (k === 'canhao' || k === 'machado' ? 'tiroMc' : '') };
const ALTURA = { moeda: sobeP, come: sobeP, morreM: k => 2 ** (((k | 0) % 8) / 12), pilar: k => [392, 494, 587, 784, 880, 988][(k | 0) % 6] / 392, fala: k => lim((k || 330) / 220, 0.45, 2.7) * (0.95 + Math.random() * 0.1) };
const FIXOS = new Set(['certo', 'pilar', 'sino', 'chave', 'evolui', 'poder', 'fimPoder', 'acaba', 'portaBoa', 'portaMa', 'p_escudo', 'p_cura', 'cura', 'p_soma', 'coroa', 'perde', 'grande', 'vende', 'bau', 'moeda', 'come', 'forte', 'nao']), CALA = { coroa: [0.18, 2.4], grande: [0.4, 1.0], evolui: [0.42, 1.4], perde: [0.35, 1.3], bau: [0.6, 1.0] }, ULT = {};
function toca(n, k, op = {}) {
  if (!A || A.state !== 'running' || !Som.ligado || !P.efe) return null; const nome = (TROCA[n] && TROCA[n](k)) || n, l = TB && TB.efe[nome]; if (!l || !fita) return null; const t = A.currentTime, u = ULT[nome]; if (u && t - u.t < (nome === 'labareda' ? 0.1 : 0.035)) return null; if (vozesN > 26 && !FIXOS.has(nome)) return null; let i = Math.floor(Math.random() * l.length); if (u && l.length > 1 && i === u.i) i = (i + 1) % l.length; ULT[nome] = { t, i };
  const s = A.createBufferSource(), [ini, dura] = l[i]; s.buffer = fita; s.playbackRate.value = (ALTURA[n] ? ALTURA[n](k) : FIXOS.has(nome) ? 1 : 0.955 + Math.random() * 0.09) * (op.alt || 1); let para = gEfe; if (op.g !== undefined && op.g !== 1) { const v = A.createGain(); v.gain.value = op.g; v.connect(gEfe); para = v; } s.connect(para); s.start(t, ini + desvio, dura); vozesN++; s.onended = () => { vozesN--; s.disconnect(); if (para !== gEfe) para.disconnect(); };
  const c = CALA[nome]; if (c && gCala) { gCala.gain.cancelScheduledValues(t); gCala.gain.setTargetAtTime(c[0], t, 0.04); gCala.gain.setTargetAtTime(1, t + c[1], 0.5); } return s;
}
Som.toca = (n, k) => { if (fita) toca(n, k); else if (P.efe) velho.toca(n, k); };
/* ---------- Músicas: uma sai devagar enquanto a outra entra. A camada da luta anda sempre certa com a música ---------- */
const MUSA = { vooLuta: 'voo' };
function solta(q, s) { if (!q) return; const t = A.currentTime; for (const v of [q.g, q.gl]) if (v) { v.gain.cancelScheduledValues(t); v.gain.setTargetAtTime(0, t, s); } for (const x of [q.s, q.sl]) if (x) try { x.stop(t + s * 6); } catch (y) { /* já parou */ } setTimeout(() => { for (const x of [q.s, q.sl, q.g, q.gl]) if (x) x.disconnect(); }, s * 6500 + 200); }
const fonte = (b, d, para, quando, v0) => { const s = A.createBufferSource(), g = A.createGain(); s.buffer = b; s.loop = true; s.loopStart = INI; s.loopEnd = INI + d; g.gain.value = v0; s.connect(g); g.connect(para); s.start(quando, 0.1); return [s, g]; };
Som.musica = n => { quero = n || null; muda(); };
let pedido = 0; function muda() {
  if (!A || A.state !== 'running' || !TB) { if (semFita && !fita) { velho.musica(quero); mandada = quero; } return; } const n = quero ? MUSA[quero] || quero : null; if ((atual ? atual.n : null) === n) return; if (!n) { solta(atual, 0.35); atual = null; EU.mus = ''; return; } const T9 = TB.mus[n] || TB.mus.vila, nm = TB.mus[n] ? n : 'vila'; if (atual && atual.n === nm) return; const eu = ++pedido;
  Promise.all([anel9('m_' + nm, 2), T9[1] ? anel9('m_' + nm + '_l', 1).catch(() => null) : null]).then(([b, l]) => { if (eu !== pedido || !A || (quero ? MUSA[quero] || quero : null) !== n) return; if (mandada) { velho.musica(null); velho.dorme(true); mandada = null; } const t = A.currentTime + 0.06; solta(atual, 0.32); const q = { n: nm, d: T9[0], t }; [q.s, q.g] = fonte(b, T9[0], gMus, t, 0); q.g.gain.setTargetAtTime(1, t, nm === 'luta' || nm === 'vooChefe' ? 0.06 : 0.3); if (l) { [q.sl, q.gl] = fonte(l, T9[0], gMus, t, 0); } atual = q; EU.mus = nm; EU.luta = 0; }).catch(() => { if (eu === pedido) { velho.arranca(); velho.musica(quero); mandada = quero; } });
}
/* ---------- O som do lugar ---------- */
const LUG = { coliseu: 'povo', ruinas: 'ruinas', abismos: 'ruinas', velha: 'ruinas', portas: 'ruinas', semfim: 'coracao' };
/* o som de fundo dentro das grutas do voo (grutas3.js) */ const AMB_G = { torre: 'ruinas', musgo: 'raizes', poco: 'ruinas' };
const lugar9 = () => { if (typeof estado === 'undefined') return ''; if (estado === 'voo') { const g9 = VOO.fase === 'gruta' && window.GRUTA3 && GRUTA3.GR.tema, a9 = g9 && (AMB_G[g9.id] || g9.id); return a9 && TB && TB.amb[a9] ? a9 : 'voo'; } if (estado === 'capa' || estado === 'heroi') return 'noite'; if (!M || (estado !== 'jogo' && estado !== 'dois')) return ''; if (M.lugar) return LUG[M.lugar] || 'ruinas'; if (M.cela) return 'ruinas'; if (M.academia || M.i < 0) return window.DIA3 && DIA3.DIA.n > 0.55 ? 'noite' : 'vila'; const i = FENDAS[M.i].id; return TB && TB.amb[i] ? i : i === 'torre' ? 'voo' : 'ruinas'; };
let pedA = 0; function mudaLugar() { const n = lugar9(); if ((amb ? amb.n : '') === n || (EU.pede === n && PEDIDOS.size)) return; EU.pede = n; if (!n) { solta(amb, 0.4); amb = null; EU.amb = ''; return; } const eu = ++pedA; anel9('a_' + n, 2).then(b => { if (eu !== pedA || !A || lugar9() !== n) return; const q = { n }; [q.s, q.g] = fonte(b, TB.amb[n], gAmb, A.currentTime + 0.05, 0); q.g.gain.setTargetAtTime(1, A.currentTime, 0.8); solta(amb, 0.5); amb = q; EU.amb = n; }).catch(() => {}); }
/* há luta? (inimigos acordados perto do herói, um ataque à aldeia, ou inimigos no céu) */
const haLuta = () => { if (estado === 'voo') return VOO.l.some(e => !e.foi) ? 1 : 0; if (estado !== 'jogo' || !M || M.parado || conversa) return 0; if (M.raide) return 1; const L = M.luis; let n = 0; for (const m of M.monstros) if (m.alerta && !m.morto && !m.preso && Math.hypot(m.x - L.x, m.y - L.y) < 430) n++; return n > 2 ? 1 : n ? 0.8 : 0; };
let lutaT = 0; setInterval(() => {
  if (!A || A.state !== 'running') return; if (!TB) return; if ((atual ? atual.n : null) !== (quero ? MUSA[quero] || quero : null) && !PEDIDOS.size) muda(); mudaLugar(); const t = A.currentTime, h = haLuta(); if (h) lutaT = 9; else if (lutaT > 0) lutaT--; const v = h || (lutaT > 0 ? EU.luta : 0); if (atual && atual.gl && v !== EU.luta) { atual.gl.gain.setTargetAtTime(v * 0.9, t, v > EU.luta ? 0.25 : 1.1); EU.luta = v; }
  const pz = pausado && !el('fundo').hidden, fal = !!conversa && !le9; if (EU.pz !== pz) { EU.pz = pz; pausaF.frequency.setTargetAtTime(pz ? 620 : 20000, t, 0.12); } const alvo = 0.66 * P.mus * (pz ? 0.6 : fal ? 0.66 : 1); if (Math.abs((EU.gm || 0) - alvo) > 0.01) { EU.gm = alvo; gMus.gain.setTargetAtTime(alvo, t, 0.3); }
  if (amb && amb.n === 'voo') { const v9 = estado === 'voo' && VOO.p ? VOO.p.v : 6, q = lim((v9 - 5) / 16, 0, 1); amb.g.gain.setTargetAtTime(0.45 + q * 1.3, t, 0.25); amb.s.playbackRate.setTargetAtTime(0.85 + q * 0.5, t, 0.3); }
}, 200);
/* ---------- Os passos, conforme o chão: relva, terra, neve, areia, pedra, madeira, cristal e água (vieram da versão 15 do 2D) ---------- */
let rB = null; const rui9 = (q, dura, v, f, tipo = 'lowpass') => { if (!rB) { const n = Math.floor(A.sampleRate * 0.5); rB = A.createBuffer(1, n, A.sampleRate); const d = rB.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; } const s = A.createBufferSource(), k = A.createBiquadFilter(), g = A.createGain(); s.buffer = rB; k.type = tipo; k.frequency.value = f; k.Q.value = 0.8; g.gain.setValueAtTime(v, q); g.gain.exponentialRampToValueAtTime(0.001, q + dura); s.connect(k); k.connect(g); g.connect(gEfe); s.start(q, Math.random() * 0.3, dura + 0.03); };
const not9 = (f, q, dura, tipo, v, f2) => { const o = A.createOscillator(), g = A.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, q); if (f2) o.frequency.exponentialRampToValueAtTime(f2, q + dura); g.gain.setValueAtTime(v, q); g.gain.exponentialRampToValueAtTime(0.001, q + dura); o.connect(g); g.connect(gEfe); o.start(q); o.stop(q + dura + 0.03); };
const PES = { relva(q, v) { rui9(q, 0.075, 0.3 * v, 2000 + Math.random() * 900, 'bandpass'); }, terra(q, v) { rui9(q, 0.055, 0.4 * v, 900 + Math.random() * 300); }, neve(q, v) { rui9(q, 0.05, 0.3 * v, 2700, 'bandpass'); rui9(q + 0.045, 0.05, 0.23 * v, 3600, 'bandpass'); }, areia(q, v) { rui9(q, 0.09, 0.22 * v, 3000 + Math.random() * 800, 'bandpass'); }, pedra(q, v) { not9(200 + Math.random() * 40, q, 0.04, 'triangle', 0.27 * v, 120); rui9(q, 0.022, 0.27 * v, 2400); }, madeira(q, v) { not9(150 + Math.random() * 30, q, 0.075, 'sine', 0.5 * v, 86); rui9(q, 0.03, 0.2 * v, 1300); }, cristal(q, v) { not9(1050 + Math.random() * 220, q, 0.07, 'sine', 0.1 * v); rui9(q, 0.03, 0.2 * v, 2600); }, agua(q, v) { rui9(q, 0.13, 0.34 * v, 1700, 'bandpass'); not9(430 + Math.random() * 160, q + 0.02, 0.07, 'sine', 0.2 * v, 860); }, gelo(q, v) { rui9(q, 0.05, 0.18 * v, 4200, 'bandpass'); not9(1500, q, 0.03, 'sine', 0.06 * v); } };
const CHAO9 = ['relva', 'neve', 'pedra', 'pedra', 'pedra', 'areia', 'terra', 'cristal'], CHAO_L = { coliseu: 'areia', velha: 'madeira', semfim: 'cristal' };
function passo9(L) { const poca = (M.lagos || []).find(o => Math.hypot(o.x - L.x, o.y - L.y) < o.r - 6), k = poca ? (poca.agua ? 'agua' : 'gelo') : M.academia ? 'relva' : M.lugar ? CHAO_L[M.lugar] || 'pedra' : M.i < 0 ? 'terra' : CHAO9[M.i] || 'terra'; (PES[k] || PES.terra)(A.currentTime + 0.005, 0.8 + Math.random() * 0.3); EU.pe = k; }
/* ---------- Passos do herói e asas do dragão (a cada quadro) ---------- */
let px = 0, py = 0, anda = 0, asaT = 0; export function passaSom(dt) {
  if (!A || !fita || A.state !== 'running') return; if (estado === 'voo' && VOO.p) { const p = VOO.p; if (p.turbo > 0 || p.pit < -0.2) return; asaT -= dt * (1 + Math.max(0, p.pit)); if (asaT < 0) { asaT = 0.62; toca('asa', 0, { g: 0.5 + Math.max(0, p.pit) * 0.6 }); } return; }
  if (estado !== 'jogo' || !M || M.parado || conversa) return; const L = M.luis, d = Math.hypot(L.x - px, L.y - py); px = L.x; py = L.y; if (d > 30 || d < 0.05) return; anda += d; if (anda > (L.dragao > 0 ? 74 : 40)) { anda = 0; if (L.dragao > 0) toca('asa', 0, { g: 0.7 }); else if (!(window.SALTO9 && SALTO9.SALTO.y > 0.1)) passo9(L); }
}
/* ---------- O cartão do som, a partir da pausa ---------- */
const NM = v => (v > 0.7 ? 'alta' : v > 0.05 ? 'baixinha' : 'desligada'), poe = () => { poeCaixa(GUARDA, { mus: P.mus, efe: P.efe }); if (A) { const t = A.currentTime; EU.gm = -1; gEfe.gain.setTargetAtTime(0.62 * P.efe, t, 0.05); gAmb.gain.setTargetAtTime(0.62 * P.efe, t, 0.05); } }; window.SOM3.guarda = poe;
window.cartaSom3 = volta => { const mais = f => () => { f(); poe(); Som.toca('toque'); window.cartaSom3(volta); }; abre({ titulo: 'Som e música', corpo: '<p>Carrega para mudar.</p>', botoes: [[`Tudo: ${Som.ligado ? 'ligado' : 'desligado'}`, mais(() => mudaSom()), Som.ligado ? '' : 'outro'], [`Música: ${NM(P.mus)}`, mais(() => { P.mus = P.mus > 0.7 ? 0.4 : P.mus > 0.05 ? 0 : 1; }), P.mus ? 'azul' : 'outro'], [`Efeitos: ${P.efe ? 'ligados' : 'desligados'}`, mais(() => { P.efe = P.efe ? 0 : 1; }), P.efe ? 'azul' : 'outro'], ['Voltar', () => { fecha(); volta(); }, 'outro']] }); };
/* o jogo já tinha pedido uma música antes de esta página chegar */
velho.musica(null); if (typeof estado !== 'undefined') quero = estado === 'capa' ? 'capa' : musicaDaqui();
/* depois de tudo pronto, vai buscar já a música da aldeia: assim não há silêncio quando ele começa */
tabela.then(() => setTimeout(() => { const c = navigator.connection; if (c && c.saveData) return; anel9('m_capa', 2).then(() => anel9('m_vila', 2)).catch(() => {}); }, 1500)).catch(() => {});
