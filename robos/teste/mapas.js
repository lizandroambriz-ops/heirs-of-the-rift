// Confirma que se chega a pé a todos os cantos importantes de cada mapa
const fs = require('fs'), path = require('path');
const api = {}; new Function('g_', fs.readFileSync(path.join(__dirname, '../src/1-mundo.js'), 'utf8') + ';Object.assign(g_,{criarFenda,criarVila,FENDAS,bordaEm,get M(){return M}, J:J, setJ(v){J=v}})')(api);
for (let i = -1; i < 4; i++) {
  api.J.treino = true; const M = i < 0 ? api.criarVila() : api.criarFenda(i), C = 6, w = Math.ceil(M.A * 2.1 / C), h = Math.ceil(M.B * 2.1 / C), X = x => (x + .5) * C - M.A * 1.05, Y = y => (y + .5) * C - M.B * 1.05;
  const livre = new Uint8Array(w * h); let nl = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = X(x), py = Y(y); if (Math.hypot(px, py) < api.bordaEm(M, Math.atan2(py, px)) - 18 && M.obst.every(o => Math.hypot(o.x - px, o.y - py) > o.r + 12.5)) { livre[y * w + x] = 1; nl++; } }
  const id = p => Math.floor((p.y + M.B * 1.05) / C) * w + Math.floor((p.x + M.A * 1.05) / C);
  const v = new Uint8Array(w * h), f = [id(M.entrada)]; v[f[0]] = 1; for (let k = 0; k < f.length; k++) for (const s of [1, -1, w, -w]) { const n = f[k] + s; if (livre[n] && !v[n]) { v[n] = 1; f.push(n); } }
  const chega = p => { for (let a = 0; a < 16; a++) for (const r of [0, 14, 28, 40]) if (v[id({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r })]) return true; return false; };
  console.log(i < 0 ? 'Vila' : api.FENDAS[i].nome, 'livres', nl, 'alcançáveis', f.length, 'isolados', nl - f.length, 'obst', M.obst.length, 'destinos', [...M.brechas, ...M.itens, M.toca, M.lugarEspelho, ...(M.portais || [])].filter(Boolean).map(chega).every(Boolean));
}
