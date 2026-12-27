// Toca todos os sons e todas as músicas, e mede o volume. Um som que falhe aparece aqui.
const { chromium, CHROME } = require('./navegador.js'), fs = require('fs'), path = require('path');
(async () => {
  let src = fs.readFileSync(path.join(__dirname, '../src/6-som.js'), 'utf8').replace('catch (x) { /* sem som, o jogo continua */ }', 'catch (x) { (window.falhas = window.falhas || []).push(n + ": " + x.message); }').replace('const Som =', 'window.Som =').replace('  return {\n    arranca,', '  window.LISTA = Object.keys(EFEITOS); window.TEMAS = Object.keys(TEMAS_SOM); window.CTX = () => [ac, geral];\n  return {\n    arranca,');
  const n = await chromium.launch({ executablePath: CHROME, args: ['--autoplay-policy=no-user-gesture-required'] }), p = await n.newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); await p.setContent('<html><body></body></html>');
  await p.evaluate(fs.readFileSync(path.join(__dirname, '../src/1-regras.js'), 'utf8').split('\n').filter(l => /^const (TAU|lim|lerp|entre) /.test(l)).join('\n').replace(/const /g, 'window.')); await p.addScriptTag({ content: src });
  console.log(await p.evaluate(async () => {
    Som.arranca(); await new Promise(r => setTimeout(r, 300)); const [ac, geral] = CTX(), an = ac.createAnalyser(); an.fftSize = 2048; geral.connect(an); const b = new Float32Array(2048), pico = async s => { let m = 0; const t = performance.now(); while (performance.now() - t < s) { an.getFloatTimeDomainData(b); for (const v of b) m = Math.max(m, Math.abs(v)); await new Promise(r => setTimeout(r, 20)); } return +m.toFixed(2); };
    const o = { estado: ac.state, musicas: {}, sons: {} }; for (const t of TEMAS) { Som.musica(t); await new Promise(r => setTimeout(r, 300)); o.musicas[t] = await pico(1500); } Som.musica(null); await new Promise(r => setTimeout(r, 900)); for (const e of LISTA) { Som.toca(e, 1); o.sons[e] = await pico(260); } o.falhas = window.falhas || []; return JSON.stringify(o);
  })); console.log('erros', er); await n.close();
})();
