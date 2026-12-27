// Folha de desenhos na página verdadeira: node folha6.js saida.png largura altura "código que desenha com g"
const abre = require('./nav.js'), fs = require('fs'); const [, , OUT, LG, AL, COD] = process.argv;
(async () => {
  const { p, erros, fim } = await abre({ w: +LG, h: +AL, toque: false, dpr: 1 }); const cod = fs.existsSync(COD) ? fs.readFileSync(COD, 'utf8') : COD;
  const r = await p.evaluate(c => { window.requestAnimationFrame = () => 0; for (const e of document.body.children) if (e.tagName !== 'CANVAS' && e.tagName !== 'SCRIPT') e.style.display = 'none'; const cv = document.createElement('canvas'); cv.width = innerWidth; cv.height = innerHeight; cv.style.cssText = 'position:fixed;left:0;top:0;z-index:9999'; document.body.append(cv); g = cv.getContext('2d'); g.lineJoin = 'round'; passe = 0; try { (0, eval)('(() => {' + c + '})()'); return 'ok'; } catch (x) { return x.stack; } }, cod);
  await p.waitForTimeout(80); await p.screenshot({ path: OUT }); console.log(r, erros.slice(0, 3)); await fim();
})();
