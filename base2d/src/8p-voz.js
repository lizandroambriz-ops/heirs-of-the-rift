/* =====================================================================
   8p. A VOZ NO ECRÃ: o que se lê em cada sítio, os altifalantes onde se
   toca para ouvir outra vez, e o cartão onde se liga e desliga.
   O motor (gravações, inglês, números) está em 6b.
   ===================================================================== */
const ICONE_V = '<path d="M6 18 H15 L27 8 V40 L15 30 H6Z" fill="#fff" stroke="#1c1320" stroke-width="3" stroke-linejoin="round"/><path class="ondaV" d="M33 16 C37 20 37 28 33 32 M38 11 C45 18 45 30 38 37" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path class="calaV" d="M33 18 L43 30 M43 18 L33 30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const lerV = (itens, op) => Voz.le(itens, op).catch(() => false);
/* Um altifalante: toca-se e lê o que está no ecrã; outra vez, e cala-se */
function altifalante(fn) {
  const b = bot('ouveV', svg('0 0 48 48', ICONE_V), null, 'Ler em voz alta'); b.addEventListener('pointerdown', ev => { ev.stopPropagation(); Som.arranca(); });
  b.addEventListener('click', ev => { ev.stopPropagation(); if (Voz.aLer) Voz.para(); else fn(); b.blur(); }); return b;
}

/* ---------- Os textos de um cartão ----------
   Cada título, parágrafo, linha de lista e botão é um item; a ordem é a do ecrã */
const NAO_V = 'canvas,svg,script,style,input,claude-share,.ouveV,.ouveE,[aria-hidden="true"],.lojaG i,.graus,.livroL i,.moedaL';
function textoV(el) {
  let s = ''; for (const n of el.childNodes) { if (n.nodeType === 3) { s += n.data; continue; } if (n.nodeType !== 1 || n.hidden || n.matches(NAO_V)) continue; if (n.tagName === 'BR') { s += '. '; continue; } const d9 = getComputedStyle(n).display; if (d9 === 'none') continue; const t = textoV(n); s += d9.startsWith('inline') && d9 !== 'inline-grid' ? t : (/[\p{L}\p{N}]\s*$/u.test(s) ? '. ' : ' ') + t + (/[\p{L}\p{N}]\s*$/u.test(t) ? '. ' : ' '); } return s;
}
function itensV(raiz) {
  const l = [], poe9 = (el, t) => { t = t.replace(/\s+/g, ' ').replace(/\. (?=[.,!?:])/g, '').trim(); if (/[\p{L}\p{N}]/u.test(t)) l.push({ t, el }); }, vai = el => {
    for (const n of el.children) {
      if (n.hidden || n.matches(NAO_V) || getComputedStyle(n).display === 'none') continue; if (n.tagName === 'BUTTON') { poe9(n, /[\p{L}\p{N}]/u.test(textoV(n)) ? textoV(n) : n.getAttribute('aria-label') || ''); continue; }
      const direto = [...n.childNodes].some(q => q.nodeType === 3 && q.data.trim()), blocos = [...n.children].some(q => !q.matches(NAO_V) && !getComputedStyle(q).display.startsWith('inline')); if (direto || !blocos || /^(P|LI|H2|H3|TD|TH)$/.test(n.tagName)) poe9(n, textoV(n)); else vai(n);
    }
  }; vai(raiz); return l;
}
/* Respostas curtas que são todas inglesas («Paris.», «banana») leem-se todas em inglês */
const inglesasV = ts => { const w = ts.filter(t => /\p{L}/u.test(t)); if (!w.length) return undefined; const e9 = w.filter(t => linguasV(t).every(x => x[1])).length; return e9 && e9 * 2 >= w.length ? 1 : undefined; };

/* ---------- O que se lê em cada sítio ---------- */
let cartaoV = { titulo: '', ja: new Set(), t: 0 }, tituloV = null, textoEV = '', esperaV = 0;
const maisLogo = (fn, ms) => { clearTimeout(esperaV); esperaV = setTimeout(() => { if (Voz.auto) fn(); }, ms); };
/* Conversas: o nome de quem fala só se diz da primeira vez. so = só a linha (a Mira ouve-se sempre, porque fala inglês) */
function vozFala(c, pediu, so) {
  if (!c || c.k < 0 || !c.linhas[c.k]) return; const [q, t] = c.linhas[c.k], v = VOZES[q], l = []; c.ditos = c.ditos || new Set(); if (tituloV && performance.now() - tituloV.t < 1500) l.push({ t: tituloV.txt, p: 420 }); tituloV = null;
  if (v && !so && q !== 'luis' && /\p{L}/u.test(v.nome) && (pediu || !c.ditos.has(v.nome))) { c.ditos.add(v.nome); l.push({ t: v.nome + '.', p: 60 }); } l.push({ t, q, el: $('dTxt') }); lerV(l, { peso: 4 });
}
/* Cartões: se o mesmo cartão volta logo a abrir (numa loja, por exemplo), só se lê o que mudou */
function vozCartao(tudo) {
  if ($('fundo').hidden) return; const titulo = $('cTitulo') ? $('cTitulo').textContent : '', agora9 = performance.now(), l = itensV($('cartao')), ops9 = l.filter(i => i.el.closest('.opcoes')), en9 = inglesasV(ops9.map(i => i.t)); for (const i of ops9) { i.en = en9; i.p = 260; } const igual = !tudo && cartaoV.titulo === titulo && agora9 - cartaoV.t < 1600, novos = igual ? l.filter(i => !cartaoV.ja.has(i.t)) : l;
  cartaoV = { titulo, ja: new Set(l.map(i => i.t)), t: agora9 }; if (novos.length) lerV(novos, { peso: 3 });
}
/* Enigmas: a pergunta, o que a acompanha, e as respostas uma a uma. Os desenhos veem-se: só se lê o que está escrito */
const LE_ENIGMA = '.adivinha,.palavraE,.balaoE,.textoL p,.contaQ b,.pistasD li,.pistasS p,.relTopo p,.bandT b,.bandT p,.dragaoL b,.alvoT,.precoE,.passoO,.genteM button,.sobraD,.portaD small,.opE,.prontoD', nadaV = el => /[\p{L}\p{N}?]/u.test(el.textContent);
function vozEnigma(tudo) {
  const q = enigma; if (!q) return; const mesa = $('eMesa'), l = [], pede9 = $('eTexto').textContent; if (tudo || (q.ronda < 1 && !q.erros)) l.push({ t: $('eTitulo').textContent.replace(/([^.!?…])$/, '$1.'), el: $('eTitulo') }); if (pede9 && (tudo || pede9 !== textoEV || q.tipo === 'aula' || /^licao/.test(q.tipo))) l.push({ t: pede9, el: $('eTexto') }); textoEV = pede9;
  const els = [...mesa.querySelectorAll(LE_ENIGMA)].filter(el => nadaV(el) && !el.disabled && !el.closest('[hidden]')), resp = els.filter(el => el.matches('.opE')), en = inglesasV(resp.map(el => textoV(el)));
  for (const el of els) { const r = el.matches('.opE'), t = r && el.querySelector('.fracE') ? [...el.querySelectorAll('.fracE i')].map(x => x.textContent).join('/') : textoV(el); l.push({ t: t.replace(/\s+/g, ' ').trim(), el, en: r ? en : el.matches('.palavraE,.balaoE,.textoL p') ? 1 : undefined, p: r ? 260 : undefined }); }
  if (tudo && $('eAviso').textContent) l.push({ t: $('eAviso').querySelector('span').textContent, el: $('eAviso').querySelector('span') }); lerV(l, { peso: 3 });
}
/* O que aparece por baixo do enigma: «Muito bem!», ou porque é que estava errado. Devolve uma promessa, para a ronda seguinte esperar */
const vozAviso = txt => (Voz.auto && txt ? lerV([{ t: txt, el: $('eAviso').querySelector('span') }, ...($('eOutra') ? [{ t: $('eOutra').textContent, el: $('eOutra') }] : [])], { peso: 3 }) : null);
/* Uma pista que alguém diz num enigma. Com a leitura desligada só se ouvem as da Mira, que são em inglês */
const vozPista = (q, txt, el, depois) => { if (Voz.auto || q === 'mira') lerV([{ t: txt, q, el, en: q === 'mira' ? 1 : 0 }, ...(depois && Voz.auto ? [{ t: depois, el: $('eAviso').querySelector('span') }] : [])], { peso: 3 }); };
/* O duelo: primeiro lê-se a regra, e só depois começa a espera pelo AGORA. No fim, diz-se quem ganhou */
function vozDuelo(ids) { const q = duelo; if (!q || !Voz.auto) return; q.lendo = true; lerV(ids.map(i => ({ t: $(i).textContent, el: $(i) })), { peso: 4 }).then(() => { q.lendo = false; }); }
const vozHistoria = () => lerV([{ t: $('hTexto').textContent, el: $('hTexto') }], { peso: 4 });
const vozHeroi = () => lerV(['heTitulo', 'heAntigo'].map(i => ({ t: $(i).textContent, el: $(i) })).filter(i => !i.el.hidden).concat([{ t: 'Escreve o teu nome.', el: $('heNome') }, { t: 'Escolhe a personagem.', el: $('hePers') }, { t: 'Escolhe a cor da roupa.', el: $('heCores') }, { t: 'Como és tu?', el: $('heFeitio') }, { t: $('heTxt').textContent, el: $('heTxt') }, { t: $('heVai').textContent, el: $('heVai') }]), { peso: 3 });
/* As dicas só se leem quando não há nada mais importante a ser lido */
function vozDica(txt) { if (Voz.auto && Voz.aLer < 2 && $('fundo').hidden && !conversa && !enigma) lerV([{ t: txt, el: $('dica') }], { peso: 1 }); }
/* Nas lutas: a pergunta que está lá em cima e, à volta, um cristal de cada vez, com um anel de luz */
function vozPergunta(per) {
  if (!Voz.auto) return; if (!per) { if (Voz.aLer === 2) Voz.para(); return; } clearTimeout(esperaV); esperaV = setTimeout(() => { if (!M || !Voz.auto || $('pergunta').hidden || $('pergunta').textContent !== per || Voz.aLer > 2) return; const os = M.objs.filter(o => o.tipo === 'cristal').sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x)), en = inglesasV(os.map(o => String(o.valor))); lerV([{ t: per.replace(/ (em português|em inglês)$/, '. $1'), el: $('pergunta') }, ...os.map(o => ({ t: String(o.valor), en, faz: () => { o.lidoV = relogio; }, fim: () => { o.lidoV = relogio - 0.8; }, p: 240 }))], { peso: 2 }); }, 380);
}
/* «Capítulo 4»: se a seguir vier uma conversa, é ela que o diz primeiro */
function vozTitulo(n) { if (!Voz.auto) return; tituloV = { txt: `Capítulo ${n}. ${CAPITULOS[n]}.`, t: performance.now() }; const eu = tituloV; setTimeout(() => { if (tituloV === eu) { tituloV = null; if (Voz.auto && !conversa && Voz.aLer < 2) lerV([{ t: eu.txt, el: $('capit') }], { peso: 2 }); } }, 420); }
/* Ler outra vez o que está à frente de tudo */
function vozTudo() { if (!$('fundo').hidden) vozCartao(true); else if (conversa) vozFala(conversa, true); else if (enigma) vozEnigma(true); else if (estado === 'historia' || estado === 'epilogo') vozHistoria(); else if (estado === 'heroi') vozHeroi(); }

/* ---------- Ligar e desligar ---------- */
function ligaVoz(sim) { Voz.auto = sim; poeCaixa(CHAVE_VOZ, sim ? 1 : 0); poeVozUI(); }
function poeVozUI() { const ha = Voz.ha; document.body.classList.toggle('comvoz', ha); document.body.classList.toggle('alerV', !!Voz.aLer); $('bVoz').hidden = !ha; $('bVoz').classList.toggle('on', Voz.quer); $('bVozT').textContent = Voz.quer ? 'Leio para ti' : 'Lê para mim'; $('bVoz').setAttribute('aria-label', Voz.quer ? 'Ler em voz alta: ligado' : 'Ler em voz alta: desligado'); }
/* O cartão da voz. Lê-se sempre a si próprio: quem ainda não sabe ler tem de o poder perceber */
function cartaVoz(depois, primeira) {
  const sai = v => () => { fecha(); Voz.para(); if (v !== undefined) ligaVoz(v); depois(); }, on = Voz.quer && !primeira;
  abre({ titulo: 'Leio para ti?', semFoco: true, corpo: `<p>${on ? 'Agora leio em voz alta tudo o que aparece escrito.' : 'Posso ler em voz alta tudo o que aparece escrito. É bom para quem ainda não sabe ler.'}</p><p>Para ouvir outra vez, toca no altifalante.</p>`, botoes: on ? [['Sim, continua a ler', sai()], ['Não, eu leio', sai(false), 'outro']] : [['Sim, lê para mim', sai(true)], ['Não, eu leio', sai(false), 'outro']] });
  clearTimeout(esperaV); setTimeout(() => { if (!$('fundo').hidden && $('cTitulo') && $('cTitulo').textContent === 'Leio para ti?') vozCartao(true); }, 160);
}
/* Pergunta-se uma vez, a quem ainda nunca escolheu */
const perguntaVoz = depois => { if (Voz.ha && leCaixa(CHAVE_VOZ) === null) cartaVoz(depois, true); else depois(); };
/* Ao escolher a personagem, a cor ou o feitio, diz-se o que se escolheu */
const vozEscolha = (txt, el) => { if (Voz.auto) { clearTimeout(esperaV); lerV([{ t: txt, el }], { peso: 3 }); } };
/* Uma vez só, quando a página abre: põe os altifalantes no lugar e vai buscar a lista das gravações */
function montaVoz() {
  Voz.auto = leCaixa(CHAVE_VOZ) === 1; Voz.quandoMuda(poeVozUI); $('dialogo').firstElementChild.append(altifalante(vozTudo)); $('eTopo').append(altifalante(vozTudo)); $('bSegue').before(altifalante(vozTudo)); $('heTitulo').before(altifalante(vozTudo));
  $('bVoz').onclick = () => { Som.arranca(); Som.toca('toque'); cartaVoz(() => {}); }; $('cartao').addEventListener('pointerdown', () => { $('cartao').mexeu = true; }, true); $('cartao').addEventListener('wheel', () => { $('cartao').mexeu = true; }, { passive: true });
  try { if (window.speechSynthesis) speechSynthesis.addEventListener('voiceschanged', poeVozUI); } catch (x) { /* sem voz do aparelho */ } poeVozUI(); Voz.traz();
}
