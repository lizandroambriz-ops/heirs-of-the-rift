// Abre o jogo neste computador, sem instalar nada: node servir.cjs [porta]   ->   http://localhost:8080
const http = require('http'), fs = require('fs'), path = require('path'), SITE = path.join(__dirname, 'site'), PORTA = +process.argv[2] || 8080;
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.mp3': 'audio/mpeg', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
http.createServer((q, r) => {
  let u; try { u = decodeURIComponent(q.url.split('?')[0]); } catch (x) { r.writeHead(400).end(); return; } const f = path.join(SITE, u === '/' ? 'index.html' : u);
  if (f !== SITE && !f.startsWith(SITE + path.sep)) { r.writeHead(403).end(); return; }
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404).end('404'); return; } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }).end(d); });
}).listen(PORTA, () => console.log(`Os Herdeiros das Fendas / Heirs of the Rifts: http://localhost:${PORTA}`));
