/* =====================================================================
   A PERGUNTA NA LUTA: a resposta certa é o golpe mais forte.
   1. O escudo dos chefes. As respostas são botões grandes, no sítio dos
      botões da luta (também com as teclas 1 a 4). Enquanto se pensa, o
      tempo pára: o chefe espera. Acertar parte o escudo. Antes, as
      respostas eram letras no mundo, atrás dos botões ou fora do ecrã.
   2. As brechas das fendas. Quem está a pensar não apanha tiros, e os
      botões dos poderes saem da frente dos cristais.
   3. Errar não magoa em lado nenhum: vê-se a resposta certa, e a pergunta
      seguinte é mais fácil.
   Os jogos a dois continuam como estavam.
   ===================================================================== */
import { lim, lerp, suave } from './base.js';
import { U } from './chao.js';
import { FX, grao3 } from './efeitos3.js';
import { brilho } from './cinema3.js';
import { CENA } from './cena3.js';
import { comResposta, leCerta } from './luz3.js';
import { regista, mede, MEDIDA } from './medida3.js';

const el = id => document.getElementById(id), so = () => !DOIS && !!M && estado === 'jogo', PENSAR = ['contas', 'palavras', 'mundo', 'padrao', 'multiplos', 'memoria', 'ordem', 'soma', 'luz'];
/* fase: pensa -> voa (acertou, a luz vai a caminho) ou mostra (enganou-se, vê-se a certa) */
export const RESP = { m: null, q: null, fase: '', t: 0, bs: [], voo: null };
const cx = document.createElement('div'); cx.id = 'resp3'; cx.hidden = true; cx.setAttribute('role', 'group'); cx.setAttribute('aria-label', 'Respostas'); el('hud').append(cx);
export const aberta = () => !!RESP.m && RESP.fase === 'pensa' && !cx.hidden;

/* ---------- 1. O escudo ---------- */
function abreResp(m) {
  const q = m.esc.q; RESP.m = m; RESP.q = q; RESP.fase = 'pensa'; RESP.t = 0; RESP.voo = null; el('luzR').hidden = true;
  /* o que já vinha a caminho desaparece: ninguém leva um golpe por estar a ler */
  M.tiros = M.tiros.filter(b => b.bem); M.marcas = []; M.ondas = M.ondas.filter(o => o.bem); M.meteoros = []; M.objs = M.objs.filter(o => !o.doChefe); m.acao = null; largaTudo();
  /* quem já se enganou neste escudo tem menos por onde escolher */
  const certa = String(q.certa), todas = q.opcoes.map(String), er = baralha(todas.filter(o => o !== certa)).slice(0, Math.max(1, Math.min(3, todas.length - 1) - (m.errou || 0))), ops = todas.filter(o => o === certa || er.includes(o)), maior = Math.max(...ops.map(o => o.length));
  cx.innerHTML = ''; cx.className = `n${ops.length} ${maior > 11 ? 'compridas' : maior > 6 ? 'palavras' : ''}`; RESP.bs = ops.map((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; b.dataset.k = i + 1; b.addEventListener('pointerdown', ev => ev.stopPropagation()); b.addEventListener('click', ev => { ev.stopPropagation(); responde(o); }); cx.append(b); return b; });
}
function fechaResp() { RESP.m = null; RESP.q = null; RESP.fase = ''; RESP.bs = []; cx.hidden = true; el('luzR').hidden = true; document.body.classList.remove('comresp9'); if (M) M.paraT = 0; }
export function responde(v) {
  const m = RESP.m; if (!m || RESP.fase !== 'pensa' || !m.esc) return; const E = m.esc, L = M.luis, certa = String(v) === String(E.q.certa); RESP.t = 0; for (const b of RESP.bs) { if (b.textContent === String(E.q.certa)) b.classList.add('sim'); else if (b.textContent === String(v)) b.classList.add('nao'); }
  if (certa) { const dx = m.x - L.x, dy = m.y - L.y, n = Math.hypot(dx, dy) || 1; L.dx = dx / n; L.dy = dy / n; if (Math.abs(L.dx) > 0.12) L.vira = L.dx < 0 ? -1 : 1; atacar(); calaDica(); RESP.fase = 'voa'; RESP.voo = { x: L.x, y: L.y }; Som.toca('certo'); return; }
  RESP.fase = 'mostra'; afina(E.h, false); m.errou = Math.min(3, (m.errou || 0) + 1); Som.toca('nao'); const r = el('luzR'); r.textContent = comResposta(E.q); r.hidden = false; RESP.lida = !Voz.auto; if (Voz.auto) lerV(leCerta(E.q, r), { peso: 2 }).then(() => { RESP.lida = true; });
}
/* a luz chegou: o escudo parte-se, como no jogo de sempre, e o chefe fica tonto */
function parte(m) { const h = m.esc.h; fechaResp(); acertou(h, m.x, m.y); m.esc = null; m.acao = null; m.tonto = 3.4; m.fraco = 3.4; diz('escudoCai', { m, o: { x: m.x, y: m.y } }); if (m.esp === 'besta') pedeSocorro(m); }
/* na luta, a pergunta e as respostas leem-se uma de cada vez, com o botão a brilhar */
{ const v0 = vozPergunta; vozPergunta = per => { const m = so() && M.chefe; if (!per || !m || !m.esc) { v0(per); return; } if (!Voz.auto) return; setTimeout(() => { if (!aberta() || !Voz.auto || Voz.aLer > 2 || el('pergunta').textContent !== per) return; const en = inglesasV(RESP.bs.map(b => b.textContent)); lerV([{ t: per.replace(/ (em português|em inglês)$/, '. $1'), el: el('pergunta') }, ...RESP.bs.map(b => ({ t: b.textContent, el: b, en, p: 240 }))], { peso: 2 }); }, 420); }; }
{ const e0 = REACOES.escudo; REACOES.escudo = ev => { if (DOIS) { e0(ev); return; } const m = ev.m; anel(m.x, m.y - 40, 150, '#7fe0d8', 0.7, 12); Som.toca('gelo'); dica('Escudo! Só a resposta certa o parte.', 4); }; }
{ const f0 = fereLuis; fereLuis = (dano, m, emp) => (so() && RESP.m && RESP.m === M.chefe ? false : f0(dano, m, emp)); }
addEventListener('keydown', ev => { const k = +ev.key; if (aberta() && k >= 1 && k <= RESP.bs.length) { ev.preventDefault(); ev.stopImmediatePropagation(); responde(RESP.bs[k - 1].textContent); } }, true);

/* ---------- 2 e 3. As brechas ---------- */
/* um engano: a certa fica dourada, lê-se a conta toda, e vem outra mais fácil */
function enganou(d, o) {
  const q = d.q, h = HAB_DESAFIO[d.tipo]; afina(h, false); d.errou = Math.min(3, (d.errou || 0) + 1); diz('errado', { x: o.x, y: o.y }); o.morto9 = 1; M.objs = M.objs.filter(z => z.valor === q.certa); for (const z of M.objs) z.ouro9 = 1; d.espera = 9; const r = el('luzR'), m9 = M; r.textContent = comResposta(q); r.hidden = false; let lida = !Voz.auto; if (Voz.auto) lerV(leCerta(q, r), { peso: 2 }).then(() => { lida = true; });
  const segue9 = v => { if (M !== m9) { r.hidden = true; return; } if (!lida && v < 12) { setTimeoutJogo(0.3, () => segue9(v + 1)); return; } r.hidden = true; if (M.desafio !== d) return; M.objs = []; d.q = null; setTimeoutJogo(0.35, () => { if (M.desafio === d) { d.espera = 0; novaConta(d); } }); }; setTimeoutJogo(2.2, () => segue9(0));
}
{ const n0 = novaConta; novaConta = d => { n0(d); if (DOIS || d.luz9 || !d.q) return; if (d.errou) { /* depois de um engano há menos cristais */ const er = M.objs.filter(o => o.valor !== d.q.certa).slice(0, Math.max(1, M.objs.length - 1 - d.errou)); M.objs = M.objs.filter(o => o.valor === d.q.certa || er.includes(o)); }
  for (const o of M.objs) { o.g9 = 1.34; /* maiores, para se lerem num telemóvel */ const b0 = o.bate; o.bate = z => { if (d.espera > 0 || !d.q || z.morto9) return; if (z.valor === d.q.certa) { d.errou = Math.max(0, (d.errou || 0) - 1); b0(z); } else enganou(d, z); }; } }; }
/* pedras e pilares: enganar-se recomeça a fila, mas não dói */
{ const e0 = erra; erra = (o, dano) => { if (DOIS || !M) { e0(o, dano); return; } diz('errado', { x: o.x, y: o.y }); const D = M.desafio; if (D) D.mal9 = (D.mal9 || 0) + 1; if (D && !D.luz9 && ['memoria', 'ordem', 'soma'].includes(D.tipo) && mede()) { const h = HAB_DESAFIO[D.tipo]; regista(h, false, MEDIDA.ult[h], 0.6); } }; }
{ const a0 = acabaDesafio; acabaDesafio = () => { const D = M && M.desafio; if (D && !DOIS && !D.luz9 && ['memoria', 'ordem', 'soma', 'multiplos'].includes(D.tipo) && mede()) { const h = HAB_DESAFIO[D.tipo]; regista(h, true, MEDIDA.ult[h], D.ajudou9 ? 0.3 : 1.5); } a0(); }; }
/* quem carrega muito depressa na espada batia duas vezes no mesmo pilar, e a segunda contava como engano: a fila recomeçava sem ninguém perceber porquê.
   No segundo a seguir a uma pancada certa, outra no mesmo pilar não conta */
{ const b0 = bateMemoria; bateMemoria = (d, o) => { if (!DOIS && d.fase === 'repete' && d.ult9 === o.k && o.k !== d.seq[d.pos] && relogio - d.ultT9 < 1.1) return; b0(d, o); d.ult9 = o.k; d.ultT9 = relogio; }; }
/* 4. Ninguém fica preso: depois de dois enganos seguidos nos pilares ou nas pedras, a peça que vem a seguir começa a brilhar.
   Na soma não há enganos: é quando já se pisou muito sem lá chegar */
function ajuda9() { const D = so() && M.desafio; if (!D || !['memoria', 'ordem', 'soma'].includes(D.tipo)) return null; const s = D.tipo + (D.ronda || 0); if (D.vez9 !== s) { D.vez9 = s; D.mal9 = 0; D.passos9 = 0; D.soma9 = 0; } if (D.tipo === 'soma' && D.soma !== D.soma9) { D.soma9 = D.soma; D.passos9++; }
  if (D.tipo === 'soma' ? D.passos9 < 7 : (D.mal9 || 0) < 2) return null; let o = null; if (D.tipo === 'memoria') { if (D.fase === 'repete') o = M.objs.find(q => q.k === D.seq[D.pos]); } else if (D.espera > 0 && D.tipo === 'ordem') o = null; else if (D.tipo === 'ordem') o = M.objs.find(q => !q.on && q.valor === D.certas[D.pos]); else { const l = M.objs; for (let k = 1; k < 1 << l.length && !o; k++) { let v = 0; for (let j = 0; j < l.length; j++) if (k >> j & 1) v += l[j].valor; if (v === D.alvo) { D.par9 = l.filter((q, j) => k >> j & 1); o = l.find((q, j) => !!(k >> j & 1) !== !!q.on && q !== D.pisa) || null; if (!o) break; } } }
  if (o && !D.ajudou9) { D.ajudou9 = 1; dica('A peça que vem a seguir está a brilhar!', 5); } return o; }
/* «Errado!» em letras vermelhas a tremer era um ralhete */
{ const e0 = REACOES.errado; REACOES.errado = ev => { if (DOIS) { e0(ev); return; } letreiro('Ainda não!', ev.x, ev.y - 50, '#ffc9a0', 27, 1.1); faiscas(ev.x, ev.y - 16, 10, ['#ffc9a0', '#ffffff'], 150); Som.toca('nao'); }; }

/* ---------- A cada passo ---------- */
export function passaResp(dt) {
  const m = so() ? M.chefe : null, E = m && m.esc && !m.esc.runa && !m.morto ? m.esc : null, D = so() && M.desafio;
  /* a brecha não dispara a quem está a pensar, e os poderes saem da frente das respostas */
  const pensa = !!(D && PENSAR.includes(D.tipo)); if (pensa && D.tiroT < 2) D.tiroT = 2; if (document.body.classList.contains('comperg9') !== pensa) document.body.classList.toggle('comperg9', pensa);
  RESP.ajuda = D ? ajuda9() : null; if (RESP.ajuda && RESP.ajuda.tipo === 'pilar' && Math.sin(performance.now() / 160) > 0) RESP.ajuda.brilho = Math.max(RESP.ajuda.brilho || 0, 0.05);
  if (!E) { if (RESP.m) fechaResp(); return; } if (RESP.q !== E.q) abreResp(m);
  const ve = !M.parado && !conversa && !enigma && el('fundo').hidden && !apresenta && !CENA.on && !pausado; if (cx.hidden === ve) { cx.hidden = !ve; document.body.classList.toggle('comresp9', ve); } if (!ve) return;
  M.paraT = 9; RESP.t += dt; if (RESP.fase === 'voa') { if (RESP.t > 0.42) parte(m); } else if (RESP.fase === 'mostra' && RESP.t > 2.2 && (RESP.lida || RESP.t > 6)) { el('luzR').hidden = true; poeEscudo(m); }
}
/* a luz da resposta certa a voar do herói para o chefe; e o brilho da peça que vem a seguir */
function pintaAjuda(t) { const o = RESP.ajuda; if (!o || !M || !M.objs.includes(o)) return; const x = o.x * U, z = o.y * U, y = FX.H(o.x, o.y), k = 0.75 + Math.sin(t * 5) * 0.25; for (let i = 0; i < 5; i++) brilho(x, y + 0.4 + i * 0.55, z, (1.5 - i * 0.16) * k, i % 2 ? '#fff3c0' : '#ffd24a', 0.5 - i * 0.07); FX.mantas.anel(FX.H, o.x, o.y, 30 + Math.sin(t * 5) * 4, 7, { cor: '#ffd24a', cor2: '#ffffff', op: 0.85 }); if (Math.random() < 0.4) grao3(x + (Math.random() - 0.5) * 0.8, y + 0.3, z + (Math.random() - 0.5) * 0.8, 1.2, 0.6, 0.07, '#ffd24a', -1); }
{ const p0 = FX.pintaLuz; FX.pintaLuz = t => { if (p0) p0(t); pintaAjuda(t); const v = RESP.voo, m = RESP.m; if (!v || !m || RESP.fase !== 'voa' || !M) return; const k = suave(lim(RESP.t / 0.42, 0, 1)), x = lerp(v.x, m.x, k) * U, z = lerp(v.y, m.y, k) * U, y = FX.H(v.x, v.y) + 1.2 + Math.sin(k * Math.PI) * 1.1; for (let i = 0; i < 4; i++) brilho(x, y, z, 1.3 - i * 0.25, i % 2 ? '#ffffff' : '#ffd24a', 0.9); for (let i = 0; i < 3; i++) grao3(x + (Math.random() - 0.5) * 0.5, y + (Math.random() - 0.5) * 0.5, z + (Math.random() - 0.5) * 0.5, 0.6, 0.45, 0.08, i ? '#ffd24a' : '#ffffff', -0.2); }; }
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(['Escudo! Só a resposta certa o parte.', ''], ['A peça que vem a seguir está a brilhar!', '']);
window.PERG3 = { RESP, aberta, responde, passaResp };
