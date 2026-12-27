/* =====================================================================
   NINGUÉM FICA PRESO NUM ENIGMA.
   1. Quem sai a meio volta ao sítio onde ficou: as rondas que já fez
      continuam feitas (J.meio3).
   2. Da segunda vez há ajuda. A peça a mexer a seguir brilha, uma de cada
      vez, e nas perguntas tiram-se respostas erradas. Quem tem 10 anos ou
      mais só tem essa ajuda se a pedir: o botão diz «Mostra-me».
   3. Também há ajuda logo da primeira vez quando a história pede um enigma
      para alguém bem mais velho. Aprende-se a ver como se faz.
   4. Quando acabam as três dicas, o botão passa a «Mostra-me». Quem está
      parado há muito tempo vê o botão da dica a bater. Nada se resolve
      sozinho sem ninguém pedir, e não há relógio nenhum.
   5. A frase de quem pediu o enigma fica em baixo, com a cara dele. Antes
      desaparecia no instante em que o enigma se abria.
   Os duelos, a Kiela e os jogos a dois continuam como estavam.
   ===================================================================== */
import { mede, alvo, idade9, idadeEnigma } from './medida3.js';
import { RAD, cara9, cala9 } from './ritmo3.js';

const el = id => document.getElementById(id), pode = q => !!q && !DOIS && !(REDE && REDE.sala) && !q.op.rival && !q.op.contra && q.tipo !== 'kiela', AULA = q => q.tipo === 'aula';
export const AJUDA = { q: null, b: null, s: '', espera: 0, quieto: 0 };
let vem = null;

/* ---------- As rondas: quem é pequeno faz menos de cada vez ---------- */
const SOLTAS = new Set(['intruso', 'sequencia', 'padrao', 'balanca', 'adivinha', 'sombra', 'troco', 'detetive', 'sumiu', 'relogio', 'fracoes', 'letras', 'ingles', 'bandeiras', 'mapa', 'quiz', 'natureza', 'licaoI', 'licaoC']);
const rondas9 = q => (!mede() || !SOLTAS.has(q.tipo) ? q.rondas : Math.min(q.rondas, idade9() < 7 ? 2 : idade9() < 9 ? 3 : 9));

/* ---------- A frase de quem pede ---------- */
let cx = null; function tiraQuem() { if (cx) cx.remove(); cx = null; }
function poeQuem(f) { tiraQuem(); if (!f) return; cx = document.createElement('div'); cx.id = 'eQuem'; cx.innerHTML = '<canvas width="112" height="112"></canvas><p></p>'; cx.lastChild.textContent = f.t; el('enigma').insertBefore(cx, el('eAviso')); cara9(f.quem, cx.firstChild); }
const falava = () => { if (!RAD.q) return null; const l = [RAD.q, ...RAD.l.map(([quem, t]) => ({ quem, t: cola(adapta(t)) }))].filter(q => q.quem !== 'luis'); return l[l.length - 1] || null; };

/* ---------- Abrir, desistir e voltar ---------- */
{ const a0 = abreEnigma; abreEnigma = (tipo, grau, depois, op) => {
  if (DOIS || !J) { a0(tipo, grau, depois, op); return; } const f = falava(), chave = tipo + '|' + ((op && op.titulo) || ''), m = (J.meio3 || {})[chave]; vem = { chave, ronda: m ? m[0] : 0, vezes: m ? m[1] : 0 }; /* a frase entra antes: assim as peças já se arrumam a contar com o lugar dela */ poeQuem(f); try { a0(tipo, grau, depois, op); } finally { vem = null; }
  if (enigma && pode(enigma) && f) { enigma.quem9 = f; cala9(); /* com o telemóvel deitado, um enigma com muitas letras não deixa lugar para ela: aí só se ouve */ if (cx && cx.getBoundingClientRect().bottom > innerHeight - 1) cx.style.display = 'none'; } else tiraQuem();
}; }
{ const n0 = novaRondaE; novaRondaE = nova => {
  const q = enigma; if (!q || !pode(q)) { el('eDica').hidden = false; n0(nova); return; } const primeira = !q.vivo;
  if (primeira && vem) { q.chave9 = vem.chave; q.rondas = rondas9(q); if (vem.vezes) q.ronda = Math.max(0, Math.min(vem.ronda, q.rondas - 1)); const b = AULA(q) ? undefined : idadeEnigma(q.tipo, q.grau), dificil = mede() && b !== undefined && b > alvo(q.op.h || habJogo(q.tipo)) + 1.4; q.tempo9 = 0; if (!AULA(q) && ((vem.vezes && idade9() < 10) || vem.vezes > 1 || dificil)) q.guia = 1; else if (vem.vezes) q.mostra9 = 1; q.diz9 = q.ronda ? (q.guia ? 'You carry on where you stopped, and I\'ll help you.' : 'You carry on where you stopped.') : !q.guia ? '' : vem.vezes ? 'This time I\'ll help you!' : 'This one is hard. I\'ll help you!'; }
  n0(nova); if (enigma !== q) return; AJUDA.s = ''; AJUDA.espera = 0.5; AJUDA.quieto = 0; if (q.guia) menosRespostas(q); if (primeira && q.diz9) avisoE(q.diz9); botao(q);
}; }
{ const f0 = fimE; fimE = ganhou => { const q = enigma; if (q && q.chave9 && pode(q)) { const m = J.meio3 || (J.meio3 = {}), v = m[q.chave9]; delete m[q.chave9]; if (!ganhou && (v || q.ronda || q.erros || q.tempo9 > 15)) { m[q.chave9] = [q.ronda, (v ? v[1] : 0) + 1]; const ks = Object.keys(m); if (ks.length > 14) delete m[ks[0]]; } if (q.guia && q.dicas > 2) q.dicas = 2; } tiraQuem(); larga9(); f0(ganhou); }; }

/* ---------- A ajuda ---------- */
/* nas perguntas de escolher ficam só duas respostas possíveis; nas outras brilha a peça a mexer */
const deEscolher = q => !!(q.peca && q.peca.dica), porEscolher = () => [...el('eMesa').querySelectorAll('button:not(:disabled):not(.botOuve):not(.ouveE)')].filter(b => b.offsetParent);
function menosRespostas(q) { if (!deEscolher(q)) return; for (let k = 0; k < 3 && porEscolher().length > 2; k++) { try { q.peca.dica(); } catch (x) { return; } } }
export function ligaGuia(q) { q.guia = 1; q.mostra9 = 0; if (q.dicas > 2) q.dicas = 2; AJUDA.s = ''; AJUDA.espera = 0; menosRespostas(q); botao(q); Som.toca('chave'); }
/* o botão: as três dicas de sempre, e depois «Mostra-me» */
function botao(q) { const b = el('eDica'); b.hidden = pode(q) && !!q.guia; if (!pode(q) || q.guia || AULA(q)) return; if (q.dicas < 1 || q.mostra9) { b.textContent = 'Show me'; b.disabled = false; } }
{ const p0 = pedeDica; pedeDica = () => { const q = enigma; AJUDA.quieto = 0; if (q && !q.feita && pode(q) && !AULA(q) && !q.guia && (q.dicas < 1 || q.mostra9)) { ligaGuia(q); return; } p0(); if (q && enigma === q) { q.dicou9 = q.erros || 0; botao(q); } }; el('eDica').onclick = () => pedeDica(); }
function larga9() { if (AJUDA.b) AJUDA.b.classList.remove('guia9'); AJUDA.b = null; el('eMesa').classList.remove('comguia9'); el('eDica').classList.remove('pulsa9'); AJUDA.q = null; }
addEventListener('pointerdown', () => { AJUDA.quieto = 0; }, true); addEventListener('keydown', () => { AJUDA.quieto = 0; }, true);

/* ---------- A cada passo ---------- */
export function passaAjuda(dt) {
  const q = enigma, A = AJUDA; if (!pode(q) || pausado) { if (A.q) larga9(); return; } if (A.q !== q) { larga9(); A.q = q; A.quieto = 0; A.espera = 0.4; A.s = ''; } q.tempo9 = (q.tempo9 || 0) + dt; const mesa = el('eMesa'), bd = el('eDica');
  if (q.feita || !q.peca || !q.peca.ajuda) { if (A.b) { A.b.classList.remove('guia9'); A.b = null; } A.s = ''; A.quieto = 0; bd.classList.remove('pulsa9'); return; }
  if (!(Voz.aLer > 2)) A.quieto += dt; const bate = !q.guia && !bd.disabled && (A.quieto > 24 || (q.erros || 0) - (q.dicou9 || 0) > 1); if (bd.classList.contains('pulsa9') !== bate) bd.classList.toggle('pulsa9', bate);
  if (!q.guia || (A.espera -= dt) > 0) return;
  /* nas perguntas, a resposta certa só brilha depois de mais um engano */
  if (deEscolher(q) && !(q.erros > 0)) { A.espera = 0.5; return; }
  const palco = mesa.querySelector('.palcoB'); if (palco) { if (palco.querySelector('.pega')) { A.espera = 0.15; return; } const s = [q.vivo, palco.querySelectorAll('.posta').length, palco.querySelectorAll('.sel').length].join(); if (s === A.s) { A.espera = 0.2; return; } A.s = s; }
  const t0 = performance.now(); let b = null; try { b = q.peca.ajuda(); } catch (x) { b = null; } A.espera = Math.min(3, Math.max(0.3, (performance.now() - t0) * 0.03));
  if (b === A.b && b && b.classList.contains('guia9')) return; if (A.b) A.b.classList.remove('guia9'); A.b = b; if (b) { b.classList.remove('brilha'); b.classList.add('guia9'); mesa.classList.add('comguia9'); }
}

/* ---------- A voz: primeiro quem pede, depois o enigma ---------- */
{ const v0 = vozEnigma; vozEnigma = tudo => { const q = enigma, l = []; if (q && cx && (tudo || !q.lido9) && q.quem9) l.push({ t: q.quem9.t, q: q.quem9.quem, el: cx.lastChild }); if (q && !tudo && q.diz9 && !q.lido9 && el('eAviso').querySelector('span')) l.push({ t: q.diz9, el: el('eAviso').querySelector('span') }); if (q) q.lido9 = 1; if (!l.length) { v0(tudo); return; } const vivo = q.vivo; lerV(l, { peso: 3 }).then(ok => { if (ok && enigma === q && q.vivo === vivo && !q.feita) v0(tudo); }); }; }
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(['Show me', ''], ['You carry on where you stopped, and I\'ll help you.', ''], ['You carry on where you stopped.', ''], ['This one is hard. I\'ll help you!', ''], ['This time I\'ll help you!', '']);
window.AJUDA3 = { AJUDA, passaAjuda, ligaGuia };
