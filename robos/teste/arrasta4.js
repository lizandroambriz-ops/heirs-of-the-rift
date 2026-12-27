// Arrastar peças com um dedo a sério: quebra-cabeças, mapa de Angola e encaixe
const abre = require('./nav.js'); const [, , LG = '390', AL = '760'] = process.argv;
(async () => {
  const { p, erros, fim } = await abre({ w: +LG, h: +AL }); const c = await p.context().newCDPSession(p); const toque = (type, l) => c.send('Input.dispatchTouchEvent', { type, touchPoints: l });
  await p.evaluate(() => { J.feitos = { chegada: 1, treino: 1, regresso1: 1, arena: 1, escama: 1 }; J.nivel = 1500; vaiVila(); fecha(); M.parado = null; });
  for (const [t, g] of [['quebra', 0], ['quebra', 2], ['quebra', 4], ['provincias', 1], ['provincias', 4], ['pecas', 1], ['pecas', 3]]) {
    await p.evaluate(([a, b]) => { window.fimR = null; abreEnigma(a, b, r => { window.fimR = r; }); }, [t, g]); await p.waitForTimeout(250); let n = 0, falhas = 0;
    for (; n < 60; n++) {
      if (await p.evaluate(() => window.fimR !== null)) break; const q = await p.evaluate(() => { const e2 = enigma; if (!e2 || e2.feita) return null; const b = e2.peca.ajuda(); if (!b || !b.classList.contains('pecaB')) return b ? 'outro ' + b.className : null; const r = b.getBoundingClientRect(), a = document.querySelector('.alvoB').getBoundingClientRect(); let x = r.left + r.width / 2, y = r.top + r.height / 2; if (enigma.tipo !== 'quebra') for (let v = 0; v < 300; v++) { const z = document.elementFromPoint(x, y); if (z && b.contains(z) && z.tagName === 'path') break; x = r.left + r.width * Math.random(); y = r.top + r.height * Math.random(); } const k = a.width / r.width, dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2); return { x, y, ax: a.left + a.width / 2 + dx, ay: a.top + a.height / 2 + dy + Math.min(40, a.height * .32), pos: document.querySelectorAll('.pecaB.posta').length }; });
      if (!q || typeof q === 'string') { await p.waitForTimeout(120); if (typeof q === 'string') { falhas++; if (falhas > 5) { console.log(q); break; } } continue; }
      await toque('touchStart', [{ x: q.x, y: q.y, id: 1 }]); for (let k = 1; k <= 6; k++) await toque('touchMove', [{ x: q.x + (q.ax - q.x) * k / 6, y: q.y + (q.ay - q.y) * k / 6, id: 1 }]); if (n === 1) await p.screenshot({ path: `/tmp/arr_${LG}_${t}${g}.png` }); await toque('touchEnd', []); await p.waitForTimeout(40);
      const pos = await p.evaluate(() => document.querySelectorAll('.pecaB.posta').length); if (pos <= q.pos && await p.evaluate(() => window.fimR === null && enigma && !enigma.feita)) falhas++;
    }
    console.log(t, g, await p.evaluate(() => window.fimR), n, 'arrastos, falhados', falhas); await p.evaluate(() => { if (enigma) fimE(false); });
  }
  console.log('erros', erros); await fim();
})();
