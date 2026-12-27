const abre = require('./nav.js');
(async () => {
  const { p, erros, fim } = await abre();
  await p.evaluate(() => { J = novoLuis(); J.feitos.chegada = 1; J.feitos.treino = 1; entraFenda(0); });
  await p.waitForTimeout(2500);
  await p.evaluate(() => { window.n1 = 0; cadeado('A jaula está trancada', 2, () => { window.n1++; }); });
  for (let i = 0; i < 5; i++) {
    const r = await p.evaluate(() => { const o = document.querySelector('.contaG'); if (!o || $('fundo').hidden) return ['fechado', window.n1]; const tx = o.textContent.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'), bs = [...document.querySelectorAll('.opcoes button')]; const ok = v => { const e2 = tx.includes('? =') ? tx.replace('?', v).split('=') : [tx.split('=')[0], v]; return Math.abs(eval(e2[0]) - eval(e2[1])) < 1e-6; }; const b = bs.find(b => ok(+b.dataset.v)); b.click(); return [tx, b.dataset.v, J.contas, $('cartao').innerText.slice(0, 80)]; });
    console.log(r); await p.waitForTimeout(750);
  }
  console.log(erros); await fim();
})();
