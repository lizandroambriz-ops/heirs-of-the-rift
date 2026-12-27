// As partes só com regras (1* e 2*), pela ordem em que a página as junta. Assim, um ficheiro novo entra logo nos testes
const fs = require('fs'), path = require('path');
module.exports = () => [...fs.readFileSync(path.join(__dirname, '../src/pagina.html'), 'utf8').matchAll(/\/\*@([\w.-]+)\*\//g)].map(m => m[1].replace('.js', '')).filter(n => /^[12]/.test(n));
