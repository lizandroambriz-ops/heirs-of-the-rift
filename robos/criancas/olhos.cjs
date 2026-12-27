// olhos.cjs <id> ['{"resposta":...}'] : responde ao que está no ecrã (se for dado) e espera pelo ecrã seguinte
const fs = require('fs'), [, , id, r] = process.argv, D = `/tmp/olhos/${id}`; (async () => {
  const l = () => fs.readdirSync(D).filter(f => /^olhar_\d+\.json$/.test(f)).sort(), dorme = ms => new Promise(q => setTimeout(q, ms)); if (!fs.existsSync(D)) { console.log('Esta criança ainda não começou.'); return; }
  const semR = () => l().filter(f => !fs.existsSync(`${D}/${f.replace('olhar', 'resposta')}`));
  if (r !== undefined) { let q; try { q = JSON.parse(r); } catch { console.log('A resposta tem de ser JSON, por exemplo {"continua":true} ou {"resposta":"7"}'); return; } const a = semR()[0]; if (!a) { console.log('Não há nada à espera de resposta.'); return; } fs.writeFileSync(`${D}/${a.replace('olhar', 'resposta')}`, JSON.stringify(q)); }
  for (let k = 0; k < 520; k++) { const a = semR()[0]; if (a) { const e = JSON.parse(fs.readFileSync(`${D}/${a}`, 'utf8')); console.log(JSON.stringify(e, null, 1)); if (e.tipo === 'acabou') console.log('O TEMPO DE JOGO ACABOU.'); return; } if (fs.existsSync(`${D}/FIM`)) { console.log('O TEMPO DE JOGO ACABOU.'); return; } await dorme(200); }
  console.log('Ainda está a jogar. Volta a chamar sem resposta para esperar mais.');
})();
