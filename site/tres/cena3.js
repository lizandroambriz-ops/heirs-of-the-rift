/* =====================================================================
   CENA: o realizador. Faz cenas de cinema dentro do próprio mundo: planos
   de câmara, personagens que representam, barras pretas, legendas e um
   botão para saltar. Nunca prende o jogo: cada plano tem um tempo certo, e
   o que a cena muda na história faz-se em «fim», que corre sempre.
     cena([plano, plano...], { fim, musica, gente, heroi, corte })      corte = no fim salta logo para a câmara do jogo
     plano = {
       s        segundos que dura
       de, para onde está a câmara e o que olha, em metros: [x, y, z] ou f => [x, y, z] (f vai de 0 a 1)
       fov, r   abertura; tamanho do buraco por onde se vê quem está atrás de uma árvore (número ou f => número)
       corta    1 = corta logo; se não, desliza do plano anterior
       faz()    uma vez, no começo; passa(f, dt) a cada passo; pinta(f, t, dt, V) a cada quadro
       leg      legenda em baixo; tit, sub: título grande
       toca     texto de um botão grande: o plano espera por um toque (com «espera»), e sem ele continua na mesma
       fala     [[quem, frase]...]: o plano espera que a conversa acabe
     }
   ===================================================================== */
import { T, G, lim, lerp, suave } from './base.js';
import { CAM, plano, largaPlano, furo, fechaFuro, ECRA } from './motor3.js';

export const CENA = { on: false, l: [], k: -1, t: 0, f: 0, M: null, op: {}, p: null, gente: null, heroi: null, olha: new T.Vector3(), n: 0 };
const el = id => document.getElementById(id); let cx = null;
function caixa() {
  if (cx) return cx; cx = document.createElement('div'); cx.id = 'cena3'; cx.hidden = true; cx.innerHTML = '<i></i><i></i><div class="tit9"><b></b><span></span></div><p role="status"></p><button type="button" aria-label="Saltar a cena">Saltar <u></u></button>'; { const b = document.createElement('button'); b.type = 'button'; b.className = 'toca9'; b.hidden = true; cx.append(b); } document.body.append(cx);
  cx.querySelector('button').onclick = ev => { ev.stopPropagation(); Som.toca('toque'); saltaCena(); }; cx.querySelector('.toca9').onclick = ev => { ev.stopPropagation(); toca9(); }; return cx;
}
const poeTexto = p => { const c = caixa(), q = c.querySelector('p'), t9 = c.querySelector('.tit9'); const leg = p.leg ? adapta(p.leg) : ''; q.textContent = leg; q.classList.toggle('ve', !!leg); t9.classList.toggle('ve', !!p.tit); if (p.tit) { t9.querySelector('b').textContent = adapta(p.sub || ''); t9.querySelector('span').textContent = adapta(p.tit); } if ((leg || p.tit) && Voz.auto && !p.mudo) lerV((p.tit ? [{ t: t9.querySelector('span').textContent }] : []).concat(leg ? [{ t: leg, q: p.q }] : []), { peso: 3 }); };
/* Pode-se começar uma cena agora? */
export const podeCena = () => !CENA.on && estado === 'jogo' && !!M && !M.parado && !conversa && !enigma && !pausado && el('fundo').hidden;
export function cena(l, op = {}) {
  if (CENA.on) { acaba(true); } if (!M || estado !== 'jogo') { if (op.fim) op.fim(); return; }
  Object.assign(CENA, { on: true, l, k: -1, t: 0, f: 0, M, op, p: null, gente: op.gente || null, heroi: op.heroi || null, n: CENA.n + 1, tt: 0 }); M.parado = 'cena'; largaTudo(); calaDica(); M.olha = null; const c = caixa(); c.hidden = false; void c.offsetWidth; c.classList.add('ve'); document.body.classList.add('emcena'); if (op.musica) Som.musica(op.musica); segue9();
}
function segue9() {
  CENA.k++; CENA.t = 0; CENA.f = 0; CENA.tocou = 0; const p = CENA.p = CENA.l[CENA.k], b9 = caixa().querySelector('.toca9'); b9.hidden = !(p && p.toca); if (p && p.toca) b9.textContent = adapta(p.toca); if (!p) { acaba(); return; } CENA.gente = p.gente || CENA.op.gente || null; CENA.heroi = p.heroi || CENA.op.heroi || null; if (p.corta || !CENA.k && !p.desliza) CAM.corte = 1; CENA.de0 = G.camara.position.toArray(); CENA.pa0 = CAM.olha ? CAM.olha.toArray() : [0, 1, 0]; CENA.fov0 = G.camara.fov; poeTexto(p); if (p.som) Som.toca(p.som); if (p.faz) p.faz(); if (p.fala) fala(p.fala, () => { if (CENA.on && CENA.M === M) M.parado = 'cena'; });
}
/* todas as cenas correm um pouco mais depressa do que foram escritas: ninguém quer esperar para voltar a jogar */
const RAPIDO = 0.66;
document.addEventListener('pointerdown', ev => { if (!CENA.on || conversa || (ev.target.closest && ev.target.closest('#cena3 button, #radio'))) return; ev.preventDefault(); ev.stopPropagation(); if ((CENA.tt || 0) < 0.8 || CENA.t < 0.45) return; planoSeguinte(); }, true);
/* um toque mostra o plano seguinte (o botão «Saltar» é que acaba a cena). O plano que se deixa fica como ficaria no fim */
export function planoSeguinte() { const p = CENA.p; if (!CENA.on || !p) return; if (p.toca && !CENA.tocou) { toca9(); return; } CENA.f = 1; if (p.passa) p.passa(1, 0, CENA.t); if (CENA.on && CENA.p === p) { if (Voz.aLer) Voz.para(); segue9(); } }
/* um plano com «toca» espera (pouco) por um toque da criança: aparece um botão grande e, com o toque ou sem ele, a história continua */
function toca9() { const p = CENA.p; if (!p || !p.toca || CENA.tocou) return; CENA.tocou = 1; Som.toca('certo'); segue9(); }
/* a cada passo do jogo (avanca, em principal.js) */
export function passaCena(dt) {
  if (!CENA.on) return; if (CENA.M !== M || (estado !== 'jogo' && estado !== 'duelo')) { limpa(); return; } if (pausado) return; const p = CENA.p; if (!conversa && M.parado !== 'cena') { if (M.parado) { limpa(); return; } M.parado = 'cena'; }
  CENA.t += dt; CENA.tt = (CENA.tt || 0) + dt; const dura = (p.s || 2) * RAPIDO; CENA.f = lim(CENA.t / dura, 0, 1); if (p.passa) p.passa(CENA.f, dt, CENA.t); if (!CENA.on || CENA.p !== p) return; if (CENA.t >= dura && !(p.fala && conversa) && !(p.espera && CENA.t < dura + 5 && p.espera())) segue9(); /* nunca espera mais de 5 segundos */
}
function limpa() { const corte = CENA.op && CENA.op.corte; CENA.on = false; CENA.p = CENA.gente = CENA.heroi = null; if (cx) { cx.classList.remove('ve'); cx.hidden = true; } document.body.classList.remove('emcena'); if (CAM.cena) { if (corte) { CAM.cena = CAM.volta = null; CAM.corte = 1; } else largaPlano(0.9); } }
function acaba(jaOutra) {
  const { op, M: m9 } = CENA; limpa(); if (M && M === m9 && (M.parado === 'cena' || !M.parado)) M.parado = null; if (op.musica && !jaOutra) Som.musica(musicaDaqui()); if (op.fim) op.fim();
}
/* o botão «Saltar»: fecha a conversa, acaba a cena e faz já o que ela ia fazer */
export function saltaCena() {
  if (!CENA.on) return; if (conversa) { const c = conversa; c.depois = null; c.k = c.linhas.length - 1; c.n = 1e9; proximaFala(); } if (Voz.aLer) Voz.para(); CAM.corte = 1; const l = CENA.l.slice(Math.max(0, CENA.k + 1)); CENA.l = []; for (const p of l) if (p.sempre) p.sempre(); acaba();
}
/* a câmara da cena, a cada quadro (vista.js). Devolve verdadeiro se tratou dela */
const _d = [0, 0, 0], _p = [0, 0, 0], v3 = (q, f, o) => { const r = typeof q === 'function' ? q(f) : q; o[0] = r[0]; o[1] = r[1]; o[2] = r[2]; return o; };
export function camaraCena(dt) {
  if (!CENA.on || !CENA.p) return false; const p = CENA.p; if (!p.de) { CENA.semCam = 1; return false; } CENA.semCam = 0; const f = G.calmo ? 1 : p.linear ? CENA.f : suave(CENA.f); /* quem pede menos movimento vê planos parados */ v3(p.de, f, _d); v3(p.para, f, _p); let fov = typeof p.fov === 'function' ? p.fov(f) : p.fov || CAM.fov0; if (ECRA.alto) fov *= p.alto || 1.12; else fov *= p.largo || 0.92;
  if (!p.corta && CENA.k && !G.calmo) { const s = p.desliza || 0.9, q = suave(lim(CENA.t / s, 0, 1)); if (q < 1) for (let i = 0; i < 3; i++) { _d[i] = lerp(CENA.de0[i], _d[i], q); _p[i] = lerp(CENA.pa0[i], _p[i], q); } fov = lerp(CENA.fov0, fov, q); }
  if (p.anda9) { const t = relogio; _d[0] += Math.sin(t * 0.7) * 0.03; _d[1] += Math.sin(t * 0.9 + 1) * 0.025; } CENA.olha.set(_p[0], _p[1], _p[2]); plano([_d[0], _d[1], _d[2]], [_p[0], _p[1], _p[2]], 0, dt, fov); CAM.corte = 0; CAM.x = _p[0]; CAM.y = _p[1]; CAM.z = _p[2]; CAM.d = Math.hypot(_d[0] - _p[0], _d[1] - _p[1], _d[2] - _p[2]); return true;
}
/* o buraco por onde se vê, durante a cena */
export const furoCena = () => { const p = CENA.p, r = !p || p.r === undefined ? 1.6 : typeof p.r === 'function' ? p.r(CENA.f) : p.r; if (!r) fechaFuro(); else furo(CENA.olha.x, CENA.olha.y, CENA.olha.z, r); };
export const pintaCena = (t, dt, V) => { if (CENA.on && CENA.p && CENA.p.pinta) CENA.p.pinta(CENA.f, t, dt, V); };
/* até onde se desenha o mundo durante um plano largo */
export const longeCena = d => (CENA.on && CENA.p && CENA.p.longe ? Math.max(d || 0, CENA.p.longe) : d);
window.CENA3 = { CENA, cena, saltaCena };
