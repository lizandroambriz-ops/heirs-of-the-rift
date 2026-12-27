// Abre uma página de teste com o three local, corre um script e guarda uma imagem
const { chromium, CHROME } = require('../robos/teste/navegador.js'); const fs = require('fs'), http = require('http'), path = require('path');
const { LIB, SITE } = require('../robos/teste/navegador.js'), RAIZ = process.env.RAIZ || SITE, FOTOS = path.join(__dirname, '../fotos'); fs.mkdirSync(FOTOS, { recursive: true });
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
exports.abre = async (o = {}) => {
  const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = p.startsWith('/_teste/') ? path.join(__dirname, p.slice(8)) : RAIZ + (p === '/' ? '/index.html' : p); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); }); }).listen(0);
  const porta = srv.address().port;
  const b = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
  const cx = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, deviceScaleFactor: o.dpr || 1, hasTouch: !!o.toque, isMobile: !!o.toque });
  const p = await cx.newPage(); p.erros = [];
  p.on('console', m => { const t = m.text(); if (m.type() === 'error' || m.type() === 'warning' || o.log) { if (/deprecated|ERR_|GPU stall|GL Driver|swiftshader|ReadPixels/i.test(t)) return; p.erros.push(t); console.log('[' + m.type() + ']', t.slice(0, 600)); } });
  p.on('pageerror', e => { p.erros.push(e.message); console.log('[ERRO]', e.message, (e.stack || '').split('\n').slice(1, 5).join(' | ').slice(0, 500)); });
  await cx.route(/cdn\.jsdelivr\.net|unpkg\.com|cdnjs/, r => { const u = r.request().url(); if (/three/.test(u)) return r.fulfill({ body: fs.readFileSync(LIB + '/three/build/three.min.js'), contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }); r.abort(); });
  await cx.route(/fonts\.googleapis\.com/, r => r.fulfill({ contentType: 'text/css', body: [500, 700, 800].map(w => `@font-face{font-family:Grenze;font-weight:${w};src:url(https://fonts.gstatic.com/grenze/files/grenze-latin-${w}-normal.woff2) format("woff2")}`).join('') + [600, 800].map(w => `@font-face{font-family:"Grenze Gotisch";font-weight:${w};src:url(https://fonts.gstatic.com/grenze-gotisch/files/grenze-gotisch-latin-${w}-normal.woff2) format("woff2")}`).join('') }));
  await cx.route(/fonts\.gstatic\.com/, r => { const f = LIB + '/@fontsource' + new URL(r.request().url()).pathname; fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 'font/woff2', headers: { 'access-control-allow-origin': '*' } }) : r.abort(); });
  const { linguaEn, guardaEspia } = require('../robos/teste/nav.js'); await linguaEn(cx);
  if (o.antes) await p.addInitScript(o.antes);
  /* a língua já escolhida (LINGUA=en joga em inglês); o.lingua = null deixa o ecrã inicial perguntar */ if (o.lingua !== null) await p.addInitScript(l => { try { if (localStorage.getItem('herdeiros-3d-lingua') === null) localStorage.setItem('herdeiros-3d-lingua', JSON.stringify(l)); } catch (x) { /* sem caixa */ } }, o.lingua || process.env.LINGUA || 'pt');
  await p.goto(`http://localhost:${porta}${o.url || '/'}`); 
  return { p, b, porta, foto: async (n, op = {}) => { await p.screenshot({ path: `${FOTOS}/${n}.jpg`, type: 'jpeg', quality: op.q || 78, ...(op.clip ? { clip: op.clip } : {}) }); }, fim: async () => { await guardaEspia(p); await b.close(); srv.close(); } };
};
