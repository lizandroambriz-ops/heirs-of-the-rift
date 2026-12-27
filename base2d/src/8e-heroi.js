/* =====================================================================
   8e. QUEM ÉS TU?  Escolher o nome, a personagem, a cor e o feitio
   ===================================================================== */
let feitura = null;                                        // o que se está a escolher neste momento
const parte2 = (txt, menina) => adapta(txt, menina);
function vaiHeroi(depois, antigo) {
  const h = J.heroi || { p: 0, c: 0, f: 'corajoso' }; feitura = { p: h.p, c: h.c, f: h.f || 'corajoso', nome: J.nome || (antigo ? 'Luís' : ''), depois, antigo: !!antigo, t: 0 };
  estado = 'heroi'; mostra('heroi'); Som.musica('capa'); $('heTitulo').textContent = antigo ? 'Escolhe a tua personagem!' : 'Quem és tu?'; $('heNome').value = feitura.nome; $('heVai').textContent = antigo ? 'Continuar a aventura' : 'Começar a aventura'; $('heAntigo').hidden = !antigo; $('heroi').scrollTop = 0; montaHeroi(); if (Voz.auto) maisLogo(vozHeroi, 300);
}
function montaHeroi() {
  const q = feitura, m = !!HEROIS[q.p].f; $('heNome').placeholder = HEROIS[q.p].nome;
  $('hePers').innerHTML = HEROIS.map((h, k) => `<button type="button" data-p="${k}" class="${q.p === k ? 'on' : ''}" aria-label="${h.nome}" aria-pressed="${q.p === k}"><canvas width="132" height="132"></canvas></button>`).join('');
  $('heCores').innerHTML = ROUPAS.map((r, k) => `<button type="button" data-c="${k}" class="${q.c === k ? 'on' : ''}" aria-label="Roupa: ${r.nome}" aria-pressed="${q.c === k}" style="background:linear-gradient(135deg,${r.roupa} 0 56%,${r.capa} 57%)"></button>`).join('');
  $('heFeitio').innerHTML = Object.keys(FEITIOS).map(f => { const F9 = FEITIOS[f]; return `<button type="button" data-f="${f}" class="${q.f === f ? 'on' : ''}" aria-pressed="${q.f === f}" style="--c:${HAB[F9.h].cor}">${svgHab(F9.h, 30)}<b>${parte2(F9.nome, m)}</b></button>`; }).join('');
  const F2 = FEITIOS[q.f]; $('heTxt').innerHTML = `${F2.txt} Começas com <b>${HAB[F2.h].nome} no nível 2</b> e com o poder <b>${nomePremio(ABRE[F2.h][2])}</b>.`;
  $('hePers').querySelectorAll('button').forEach((b, k) => { pintaHeroi(b.querySelector('canvas'), { p: k, c: q.c }, 2.35, 62, 146); b.onclick = () => { Som.toca('toque'); q.p = k; q.t = 0; montaHeroi(); vozEscolha(HEROIS[k].nome); }; });
  for (const b of $('heCores').querySelectorAll('button')) b.onclick = () => { Som.toca('toque'); q.c = +b.dataset.c; montaHeroi(); vozEscolha(ROUPAS[q.c].nome); };
  for (const b of $('heFeitio').querySelectorAll('button')) b.onclick = () => { Som.toca('toque'); q.f = b.dataset.f; montaHeroi(); vozEscolha($('heTxt').textContent, $('heTxt')); };
}
/* O palco: a personagem em grande, a respirar e a brandir a espada de vez em quando */
function pintaPalco(t, dt) {
  const q = feitura; if (!q) return; q.t += dt; const cv = $('hePalco'), antes2 = g; g = cv.getContext('2d'); const w = cv.width, h = cv.height; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.save(); passe = 0;
  e(w / 2, h - 34, 130, 26, 'rgba(12,6,16,.45)'); for (let k = 0; k < 9; k++) { const f = (t * 0.3 + k / 9) % 1, a = k * 2.4; g.globalAlpha = Math.sin(f * Math.PI) * 0.8; e(w / 2 + Math.cos(a) * 150, h - 40 - f * 250, 5, 5, ROUPAS[q.c].capa); } g.globalAlpha = 1;
  const s = q.t % 3.2, f = s > 2.4 ? (s - 2.4) / 0.42 : -1, golpe = f >= 0 && f <= 1 ? lerp(-1.5, 2.3, f * f * (3 - 2 * f)) : undefined; ator(luis, w / 2 - 8, h - 38 - (q.t < 0.3 ? Math.sin(q.t / 0.3 * Math.PI) * 26 : 0), 4.5, 1, t * 1.4, { h: { p: q.p, c: q.c }, patamar: 0, espada: LAMINAS[0], golpe, ox: 0.4, oy: 0, vira: 1, humor: f >= 0 && f < 1.4 ? 'raiva' : 'calmo', pisca: t % 3.7 < 0.12, halo: '#ffffff' });
  g.restore(); g = antes2;
}
function acabaHeroi() {
  const q = feitura; if (!q) return; Voz.para(); Som.toca('evolui'); J.nome = limpaNome($('heNome').value) || HEROIS[q.p].nome; J.heroi = { p: q.p, c: q.c, f: '' }; poeFeitio(q.f); feitura = null; medidas.clear(); paletas.clear(); for (const k in ultimo) if (/^pod|^esp|^bn/.test(k)) delete ultimo[k]; if (J.feitos.chegada) guarda(); if (document.activeElement) document.activeElement.blur(); q.depois();
}
