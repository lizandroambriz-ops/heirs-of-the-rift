/* =====================================================================
   DESENHOS QUE ENGANAVAM. Cada um destes confundiu mais do que uma criança.
   1. O mapa de Angola: os nomes tinham 5 a 11 pontos e ficavam uns por cima
      dos outros. Agora têm sempre pelo menos 12, e o nome da província em
      que se toca aparece em grande por baixo do mapa (e ouve-se).
   2. «Pistas para Três»: onde estava «...» diz-se que é para tocar.
   (A pirâmide e os arbustos do dragão são só estilo: ver estilo3d.css.
   Os suspeitos estão em estudio3.js.)
   ===================================================================== */
import { mede } from './medida3.js';
const el = id => document.getElementById(id);

/* ---------- 1. O mapa ---------- */
const PEQUENAS = { 'Cuanza Norte': 0.86 };
/* junta as linhas de um nome num grupo que cresce e encolhe à volta do seu meio */
function grupoNome(svg, textos, nome) {
  const ns = 'http://www.w3.org/2000/svg', x = +textos[0].getAttribute('x'), ys = textos.map(t => +t.getAttribute('y')), y = ys.reduce((a, b) => a + b, 0) / ys.length, fora = document.createElementNS(ns, 'g'), dentro = document.createElementNS(ns, 'g'), t0 = +textos[0].getAttribute('font-size'); fora.setAttribute('transform', `translate(${x - (/^Luanda,/.test(nome) ? 8 : 0)} ${y})`); /* Luanda chega-se ao mar, para não ficar por baixo de Cuanza Norte */ dentro.setAttribute('class', 'nome9'); fora.append(dentro);
  const linhas = /^Luanda,/.test(nome) ? textos.slice(0, 1) : textos; if (linhas.length < textos.length) { linhas[0].textContent = 'Luanda'; for (const t of textos.slice(1)) t.remove(); }
  linhas.forEach((t, i) => { t.setAttribute('x', 0); t.setAttribute('y', linhas.length < textos.length ? 3 : (ys[i] - y) * 11 / t0); t.setAttribute('font-size', 11); dentro.append(t); }); svg.append(fora); dentro.style.setProperty('--n', PEQUENAS[nome] || 1); return dentro;
}
{ const f0 = ENIGMAS.provincias.faz; ENIGMAS.provincias.faz = (mesa, gr, api, est) => {
  const r = f0(mesa, gr, api, est), palco = mesa.querySelector('.palcoB'), mapa = mesa.querySelector('.mapaQ svg'); if (!palco || !mapa) return r; const nomes = Object.keys(MAPA_ANGOLA.p), base = [...mapa.querySelectorAll('text')], porXY = new Map(); for (const t of base) { const k = t.getAttribute('x'); if (!porXY.has(k)) porXY.set(k, []); porXY.get(k).push(t); }
  for (const l of porXY.values()) { const x = +l[0].getAttribute('x'), nome = nomes.find(n => MAPA_ANGOLA.p[n][1] === x) || ''; grupoNome(mapa, l, nome); } const pecas = [...mesa.querySelectorAll('.provE')]; for (const p of pecas) grupoNome(p.querySelector('svg'), [...p.querySelectorAll('text')], p.getAttribute('aria-label') || '');
  const mede9 = () => { if (!api.vale()) { removeEventListener('resize', logo); return; } const u = mapa.getBoundingClientRect().width / MAPA_ANGOLA.w; if (!u) return; mapa.style.setProperty('--s1', 12.8 / 11 / u); for (const p of pecas) { const k = +(/scale\(([\d.]+)\)/.exec(p.style.transform) || [0, 1])[1]; p.style.setProperty('--s1', 12.8 / 11 / u); p.style.setProperty('--s2', 12.8 / 11 / u / k); } }, logo = () => setTimeout(mede9, 60); mede9(); logo(); addEventListener('resize', logo);
  let dito = ''; const diz = p => { const n = p && p.getAttribute('aria-label'); if (!n || n === dito || p.classList.contains('posta')) return; dito = n; api.aviso(n); }; palco.addEventListener('pointerdown', ev => { if (ev.target.closest) diz(ev.target.closest('.provE')); }); palco.addEventListener('pointermove', () => diz(palco.querySelector('.pega'))); palco.addEventListener('pointerup', () => setTimeout(() => diz(palco.querySelector('.sel')), 0)); return r;
}; }

/* ---------- O Intruso ---------- */
/* a segunda ronda é com palavras escritas: quem tem 5 ou 6 anos ainda não as lê, e fica com figuras */
{ const f0 = ENIGMAS.intruso.faz; ENIGMAS.intruso.faz = (mesa, gr, api, q) => f0(mesa, gr, api.ronda === 1 && mede() && J.idade3 && J.idade3 < 7 ? Object.create(api, { ronda: { value: 0 } }) : api, q); }

/* ---------- 2. Pistas para três ---------- */
{ const f0 = ENIGMAS.equipa.faz; ENIGMAS.equipa.faz = (mesa, gr, api, q) => { const r = f0(mesa, gr, api, q); for (const p of mesa.querySelectorAll('.pistaT p')) if (p.textContent === '...') p.textContent = 'Tap here!'; return r; }; }
if (!window.TEXTOS3) window.TEXTOS3 = []; window.TEXTOS3.push(['Tap here!', ''], /* duas perguntas mudadas em remendos.cjs */ ['Which community brings together the nine countries that speak Portuguese?', ''], ['Until what age are you a child, in the Convention on the Rights of the Child?', '']); void el;
