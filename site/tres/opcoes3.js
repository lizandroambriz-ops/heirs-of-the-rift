/* =====================================================================
   OPÇÕES: o ecrã inicial, as definições, a distância da câmara e a língua.
   - O ecrã inicial só tem o nome do jogo e um botão. Tudo o resto (jogar a
     dois, escolher o capítulo, som, leitura...) está na roda dentada.
   - As mesmas definições abrem-se na pausa e no voo: DEFS3(volta).
   - A câmara: CAM.longe multiplica a distância (1 = perto, 1,5 = média,
     2 = longe). Guarda-se em herdeiros-3d-camara. No computador, a roda do
     rato também a aproxima e afasta.
   - A língua: escolhe-se da primeira vez, no ecrã inicial, e muda-se quando
     se quiser. Cada língua é uma versão inteira do jogo (ver idioma/), por
     isso mudar guarda o jogo, abre a página outra vez e continua. A página
     (pecas/pe.html) lê herdeiros-3d-lingua antes de ir buscar o jogo.
   ===================================================================== */
import { CAM } from './motor3.js';

const el = id => document.getElementById(id), W3 = window, CH_CAM = 'herdeiros-3d-camara', CH_LING = 'herdeiros-3d-lingua', CH_SEGUE = 'herdeiros-3d-segue';
export const LINGUAS = { pt: 'Português', en: 'English' }, DISTANCIAS = [['Perto', 1], ['Média', 1.5], ['Longe', 2]];
{ const v = +leCaixa(CH_CAM); if (v >= 0.8 && v <= 2.2) CAM.longe = v; }
export const zoom = (v, guarda9) => { CAM.longe = Math.min(2.2, Math.max(0.8, v)); if (guarda9) poeCaixa(CH_CAM, CAM.longe); };
const perto9 = () => DISTANCIAS.reduce((a, b) => (Math.abs(b[1] - CAM.longe) < Math.abs(a[1] - CAM.longe) ? b : a))[1];
addEventListener('wheel', ev => { if ((estado !== 'jogo' && estado !== 'voo') || !el('fundo').hidden || enigma) return; zoom(CAM.longe * (1 + Math.max(-60, Math.min(60, ev.deltaY)) * 0.0016), true); }, { passive: true });

/* ---------- Língua ---------- */
const HA = W3.LINGUAS9 || ['pt'], AQUI9 = W3.LINGUA9 || 'pt';
/* muda de língua. No jogo, guarda-se e continua-se na aldeia; numa fenda pergunta-se antes, porque se sai dela */
export function mudaLingua(l, volta) {
  if (!HA.includes(l)) return; if (l === AQUI9) { poeCaixa(CH_LING, l); return; }
  const vai = () => { fecha(); try { if (estado !== 'capa') { if (J && !DOIS) guardaSe(); poeCaixa(CH_SEGUE, Date.now()); } } catch (x) { /* fica o que já estava guardado */ } poeCaixa(CH_LING, l); Voz.para(); el('esperaT').textContent = l === 'en' ? 'Opening the rift…' : 'A abrir a fenda…'; el('espera').hidden = false; setTimeout(() => location.reload(), 80); };
  if (estado !== 'capa' && M && (M.i >= 0 || M.lugar || M.multi)) { abre({ titulo: LINGUAS[l] + '?', corpo: '<p>O jogo abre outra vez nessa língua e continuas na aldeia.</p>', botoes: [['Mudar de língua', vai], ['Agora não', () => { fecha(); volta(); }, 'outro']] }); return; } vai();
}

/* ---------- As definições ---------- */
const linha = (id, nome, ops, v) => `<div class="defL"><b id="dq-${id}">${nome}</b><div class="segS" data-d="${id}" role="radiogroup" aria-labelledby="dq-${id}">${ops.map(([t, q]) => `<button type="button" role="radio" data-q="${q}" aria-checked="${q === v}"${q === v ? ' class="on"' : ''}>${t}</button>`).join('')}</div></div>`;
/* volta() = o que se abre depois («Pausa», por exemplo). No ecrã inicial também tem as outras maneiras de jogar */
export function cartaDefs(volta = () => {}) {
  const capa = estado === 'capa', S = W3.SOM3, mus = !Som.ligado ? 0 : S ? (S.P.mus > 0.7 ? 1 : S.P.mus > 0.05 ? 0.4 : 0) : 1, efe = !Som.ligado ? 0 : S ? (S.P.efe ? 1 : 0) : 1, l = [];
  if (HA.length > 1) l.push(linha('ling', 'Língua', HA.map(q => [LINGUAS[q], q]), AQUI9)); l.push(linha('cam', 'Câmara', DISTANCIAS, perto9()), linha('mus', 'Música', [['Alta', 1], ['Baixa', 0.4], ['Não', 0]], mus), linha('efe', 'Sons', [['Sim', 1], ['Não', 0]], efe)); if (Voz.ha) l.push(linha('voz', 'Ler em voz alta', [['Sim', 1], ['Não', 0]], Voz.quer ? 1 : 0)); if (W3.RITMO3) l.push(linha('fala', 'Conversas', [['Curtas', 1], ['Completas', 0]], W3.RITMO3.RITMO.curto ? 1 : 0));
  if (!capa && W3.LUTA3 && J && !DOIS) l.push(linha('vento', 'Força', [['Brisa', 1], ['Vento', 2], ['Trovão', 3]], W3.LUTA3.vento()));
  const outra = fn => () => { fecha(); fn(); }, de9 = () => cartaDefs(volta), bts = [];
  if (capa) { bts.push(['Jogar a dois', outra(() => abreDois()), 'outro meio'], ['Escolher capítulo', outra(() => { Som.arranca(); perguntaVoz(W3.SEI3); }), 'outro meio']); if (!el('bDeNovo').hidden) bts.push(['Começar de novo', outra(() => el('bDeNovo').onclick()), 'outro meio']); if (!el('bConta').hidden) bts.push(['Outros jogos', outra(() => el('bConta').onclick()), 'outro meio']); if (W3.PASSA3) bts.push(['Mudar de aparelho', outra(() => W3.PASSA3.cartaPassa(de9)), 'outro meio']); }
  else if (W3.LUZ3 && J && !DOIS) bts.push(['Idade e tempo', outra(() => W3.LUZ3.cartaLuz(de9)), 'outro meio']); if (!capa && W3.CEUT3 && J && !DOIS) bts.push(['Para os crescidos', outra(() => W3.CEUT3.cartaPais(de9)), 'outro meio']);
  bts.push(['Como se joga', outra(() => cartaAjuda(de9)), 'outro meio']); if (bts.length % 2) bts[bts.length - 1][2] = 'outro'; bts.push(['Pronto', () => { fecha(); volta(); }]);
  abre({ titulo: 'Definições', corpo: `<div class="defs9">${l.join('')}</div>`, botoes: bts, semFoco: true }); el('cartao').classList.add('defs');
  for (const b of el('cartao').querySelectorAll('.segS button')) b.onclick = () => { const g9 = b.parentNode, d = g9.dataset.d, q = b.dataset.q; if (b.classList.contains('on') && d !== 'ling') return; for (const o of g9.children) { o.classList.toggle('on', o === b); o.setAttribute('aria-checked', o === b); } escolhe9(d, q, volta); Som.toca('toque'); };
}
function escolhe9(d, q, volta) {
  if (d === 'ling') mudaLingua(q, () => cartaDefs(volta)); else if (d === 'cam') zoom(+q, true); else if (d === 'vento') { J.vento = +q; J.limpos = 0; guarda(); } else if (d === 'fala') W3.RITMO3.mudaRitmo(q === '1'); else if (d === 'voz') { Voz.para(); if (q === '1' && !Som.ligado) mudaSom9(true); ligaVoz(q === '1'); if (q === '1') vozCartao(true); }
  else if (d === 'mus' || d === 'efe') { const S = W3.SOM3; if (!S) { mudaSom9(+q > 0); return; } if (+q > 0 && !Som.ligado) { if (d === 'mus') S.P.efe = 0; else S.P.mus = 0; mudaSom9(true); } S.P[d] = +q; S.guarda(); }
}
const mudaSom9 = v => { if (Som.ligado !== v) mudaSom(); };
if (!W3.TEXTOS3) W3.TEXTOS3 = []; W3.TEXTOS3.push(...['Definições', 'Língua', 'Português.', 'Câmara', 'Perto.', 'Média.', 'Longe.', 'Música', 'Alta.', 'Baixa.', 'Sons', 'Sim.', 'Não.', 'Ler em voz alta', 'Conversas', 'Curtas.', 'Completas.', 'Jogar a dois', 'Escolher capítulo', 'Começar de novo', 'Outros jogos', 'Idade e tempo', 'Como se joga', 'Pronto', 'O jogo abre outra vez nessa língua e continuas na aldeia.', 'Mudar de língua', 'Agora não', 'Sair'].map(t => [t, '']), ['English', '', 1]);
W3.DEFS3 = cartaDefs; W3.OPC3 = { zoom, mudaLingua, cartaDefs, CAM };

/* ---------- O ecrã inicial ---------- */
{
  el('bDefs').onclick = () => { Som.arranca(); cartaDefs(); }; el('fundo').addEventListener('click', () => { if (el('fundo').hidden || !el('cartao').querySelector('.defs9')) el('cartao').classList.remove('defs'); });
  const pede = () => HA.length > 1 && !HA.includes(leCaixa(CH_LING)), poe = () => { const p = pede(); el('capa').classList.toggle('pedeL', p); el('capaL').hidden = !p; el('bComeca').hidden = p; el('bLing').hidden = p || HA.length < 2; };
  for (const [pai, longo] of [['capaL', 1], ['bLing', 0]]) for (const q of HA) { const b = document.createElement('button'); b.type = 'button'; b.dataset.l = q; b.lang = q; b.textContent = longo ? LINGUAS[q] : q.toUpperCase(); if (longo) b.className = 'bt'; else { b.setAttribute('aria-label', LINGUAS[q]); if (q === AQUI9) { b.className = 'on'; b.setAttribute('aria-current', 'true'); } } b.onclick = () => { Som.arranca(); Som.toca('toque'); mudaLingua(q); poe(); }; el(pai).append(b); }
  const v0 = vaiCapa; vaiCapa = () => { v0(); poe(); }; poe();
  /* mudou-se de língua a meio do jogo: continua-se logo, sem passar pelo ecrã inicial */
  const s9 = leCaixa(CH_SEGUE); if (s9) { try { localStorage.removeItem(CH_SEGUE); } catch (x) { /* sem caixa */ } const s = leCaixa(CHAVE); if (Date.now() - s9 < 120000 && valido(s) && !pede()) W3.SEGUE9 = () => { abreJogo(s); vaiVila(); }; }
}
