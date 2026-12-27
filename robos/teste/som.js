// Grava o som verdadeiro do jogo para medir volumes
const abre = require('./nav.js'), fs = require('fs');
(async () => {
  const { p, erros, fim } = await abre();
  await p.evaluate(() => { const o = AudioNode.prototype.connect; AudioNode.prototype.connect = function (d, ...a) { if (d instanceof AudioDestinationNode && !window.fita) { const s = this.context.createMediaStreamDestination(); o.call(this, s); window.fita = s.stream; } return o.call(this, d, ...a); }; });
  await p.click('#bAjuda'); await p.waitForTimeout(300); await p.click('#cartao .bt');
  for (const [n, seg, acao] of [['capa', 7, ''], ['vila', 7, "Som.musica('vila')"], ['raizes', 8, "Som.musica('raizes')"], ['gelo', 8, "Som.musica('gelo')"], ['fogo', 8, "Som.musica('fogo')"], ['final', 8, "Som.musica('final')"], ['efeitos', 16, "Som.musica(null); ['toque','come','embate','grande','perde','pocao','bebe','espada','bau','nao','brecha','evolui','ruge','aterra','sino','golpe','portal'].forEach((e,i)=>setTimeout(()=>Som.toca(e,2),300+i*900))"]]) {
    const b64 = await p.evaluate(async ([acao, seg]) => { new Function('Som', acao)(Som); const r = new MediaRecorder(window.fita), bs = []; r.ondataavailable = e => bs.push(e.data); r.start(); await new Promise(ok => setTimeout(ok, seg * 1000)); await new Promise(ok => { r.onstop = ok; r.stop(); }); const u = new Uint8Array(await new Blob(bs).arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, [acao, seg]);
    fs.writeFileSync(`/tmp/som_${n}.webm`, Buffer.from(b64, 'base64'));
  }
  console.log('erros', erros); await fim();
})();
