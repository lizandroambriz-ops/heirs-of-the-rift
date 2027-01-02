// Junta às listas de gravação o que é novo e ainda não tem voz, sem mexer no que já lá está. Precisa de site/ acabado de montar.
//   node voz3/junta3.cjs            -> voz3/vistas3.json    (depois: grava3.py)
//   LINGUA=en node voz3/junta3.cjs  -> voz3/frases_en.json  (depois: grava_en.py)
//   ... confere                     -> só diz o que falta
// As frases vêm de LICOES3.textos9(), das falas do Livro 2 em diante (SAGA3) e de window.TEXTOS3: [texto, quem, língua que se aprende, gravar inteira]
const abre = require('../robos/teste/nav.js'), fs = require('fs'), path = require('path'), EN = process.env.LINGUA === 'en', CONFERE = process.argv[2] === 'confere';
(async () => {
  const { p, erros, ouvidas, fim } = await abre({ w: 390, h: 760, dpr: 1, voz: true }); await p.evaluate(() => { J = novoLuis(); J.heroi = { p: 0, c: 0, f: 'curioso' }; J.nome = 'Rui'; });
  const L = await p.evaluate(() => { const l = []; for (const m of [window.LICOES3, window.LUTA3, window.CEUT3, window.FOGUEIRA3, window.LIVRO3, window.CASCAS3, window.LICOES31]) if (m && m.textos9) l.push(...m.textos9()); for (const [t, q] of window.TEXTOS3 || []) l.push([t, q || '', 0, 1]); const o = []; for (const f9 of [false, true]) { J.heroi.p = HEROIS.findIndex(h => !!h.f === f9); for (const [t, q, e, i] of l) if (!f9 || t.includes('{')) o.push([adapta(t), q, e, i]); } return o; });
  const novas = new Map(); let n = 0; for (const inteira of [0, 1]) { const l = L.filter(x => !!x[3] === !!inteira); ouvidas.clear(); for (let i = 0; i < l.length; i += 300) await p.evaluate(async l9 => { for (const [t, q, e] of l9) await Voz.le([{ t, q: q || undefined, en: e || undefined }]); if (window.despejaVoz) despejaVoz(); }, l.slice(i, i + 300)); await p.waitForTimeout(500); for (const [id, o] of ouvidas) { n++; if (o.como === 'falta' || /salta/.test(o.como) || (inteira && o.como === 'montada')) novas.set(id, o); } }
  const F = path.join(__dirname, EN ? 'frases_en.json' : 'vistas3.json'), J9 = JSON.parse(fs.readFileSync(F, 'utf8')), ja = new Set(J9.map(o => (EN ? o[0] + o[1] + o[2] : o.voz + o.en + o.k))), junta = [...novas.values()].filter(o => !ja.has(o.voz + o.en + o.k));
  console.log(n, 'frases;', novas.size, 'sem voz inteira;', junta.length, 'a juntar'); for (const o of (CONFERE ? [...novas.values()] : junta).slice(0, CONFERE ? 40 : 6)) console.log(' ', o.como, o.voz, o.en, '|', o.t.slice(0, 120)); if (erros.length) console.log('erros', erros.slice(0, 3));
  if (!CONFERE) fs.writeFileSync(F, EN ? '[\n' + J9.concat(junta.map(o => [o.voz, o.en ? 1 : 0, o.k, o.t, 'junta3'])).map(u => JSON.stringify(u)).join(',\n') + '\n]\n' : JSON.stringify(J9.concat(junta), null, 1)); await fim(); process.exit(CONFERE && novas.size ? 1 : 0);
})();
