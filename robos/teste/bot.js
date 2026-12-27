// Joga muitas partidas sem desenho, para afinar a dificuldade.
const fs = require('fs'), vm = require('vm'), path = require('path');
const fonte = fs.readFileSync(path.join(__dirname, '../src/1-mundo.js'), 'utf8');
const ctx = { };
new Function('globalThis', fonte + `
;globalThis.API = { FENDAS, forca, escudo, criarFenda, criarVila, passo, resolver, sorte, renascer, bebePocao, trocaEspada, eventos, novoLuis, dist,
  get J(){return J}, set J(v){J=v}, get M(){return M} };`)(ctx);
const A = ctx.API;

// jeito: 1 = joga bem, 0 = distraído (criança a aprender)
function comando(jeito, mem, dt) {
  const { M, J } = A, L = M.luis, F = A.forca(), G = M.guarda;
  mem.pensa -= dt;
  if (mem.pensa > 0) return mem.cmd;
  mem.pensa = jeito > .5 ? .12 : .32;
  let fx = 0, fy = 0, perigo = 0;
  for (const m of M.monstros) {
    const d = A.dist(m, L);
    if (m.esp === 'espelho') continue;
    const alcance = jeito > .5 ? 175 : 125;
    if (m.nivel > F && d < alcance + m.r) { const k = (alcance + m.r - d) / alcance * 3.2; fx -= (m.x - L.x) / d * k; fy -= (m.y - L.y) / d * k; perigo = Math.max(perigo, k); }
  }
  let alvo = null, melhor = -1;
  const bau = M.itens.find(i => i.tipo === 'bau' && !i.aberto);
  const br = M.brechas.filter(b => !b.fechada).sort((a, b) => a.nivel - b.nivel)[0];
  if (br && F > br.nivel) alvo = br;
  else if (G && !br && F > G.nivel) alvo = G;
  else if (G && !br && J.pocoes && M.efeito <= 0 && F + M.valorPocao > G.nivel) { alvo = G; if (A.dist(G, L) < 330) A.bebePocao(); }
  else {
    for (const m of M.monstros) {
      if (m.guarda || m.esp === 'espelho' || m.nivel >= F || m.nasce > 0) continue;
      const v = (m.nivel / F + .05) / (A.dist(m, L) + 60) * (1 - .5 * (1 - jeito) * Math.random());
      if (v > melhor) { melhor = v; alvo = m; }
    }
    if (bau && A.dist(bau, L) < 420) alvo = bau;
    for (const i of M.itens) if (i.tipo === 'pocao' && J.pocoes < 3 && A.dist(i, L) < 130) alvo = i;
  }
  if (alvo) { const q = caminho(M, L, alvo); const d = A.dist(q, L) || 1; fx += (q.x - L.x) / d; fy += (q.y - L.y) / d; }
  const n = Math.hypot(fx, fy) || 1;
  mem.cmd = { x: fx / n, y: fy / n };
  return mem.cmd;
}

// caminho numa grelha, para o robô não ficar preso atrás das árvores
const C = 24;
function caminho(M, L, alvo) {
  const W = Math.ceil(M.A * 2 / C), H = Math.ceil(M.B * 2 / C);
  const chave = (alvo === M.guarda ? 'g' : 'n') + M.brechas.map(b => (b.fechada || b === alvo ? 0 : 1)).join('');
  if (M.chave !== chave) {
    M.chave = chave;
    M.grelha = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const px = (x + .5) * C - M.A, py = (y + .5) * C - M.B; if (M.obst.concat(M.brechas.filter(b => !b.fechada && b !== alvo).map(b => ({ ...b, r: b.r + 6 })), M.lugarEspelho ? [{ ...M.lugarEspelho, r: 30 }] : [], alvo === M.guarda || !M.toca ? [] : [{ ...M.toca, r: 75 }]).some(o => Math.hypot(o.x - px, o.y - py) < o.r + 13.5)) M.grelha[y * W + x] = 1; }
  }
  const cel = p => [Math.max(0, Math.min(W - 1, Math.floor((p.x + M.A) / C))), Math.max(0, Math.min(H - 1, Math.floor((p.y + M.B) / C)))];
  const [ax, ay] = cel(alvo), [lx, ly] = cel(L);
  if (Math.abs(ax - lx) + Math.abs(ay - ly) < 2) return alvo;
  const de = new Int32Array(W * H).fill(-1), fila = [ay * W + ax]; de[fila[0]] = fila[0];
  const meta = ly * W + lx;
  for (let k = 0; k < fila.length; k++) {
    const c = fila[k]; if (c === meta) break;
    const x = c % W, y = (c / W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const n = ny * W + nx; if (de[n] !== -1 || (M.grelha[n] && n !== meta)) continue;
      if (dx && dy && (M.grelha[y * W + nx] || M.grelha[ny * W + x])) continue;
      de[n] = c; fila.push(n);
    }
  }
  if (de[meta] === -1) return alvo;
  const c = de[meta]; return { x: (c % W + .5) * C - M.A, y: (((c / W) | 0) + .5) * C - M.B };
}

function partida(jeito) {
  A.J = A.novoLuis(); A.J.treino = true; A.J.nivel = 16;
  const linhas = [];
  for (let i = 0; i < 4; i++) {
    A.criarFenda(i); A.eventos.length = 0;
    const antes = A.J.derrotas, entrou = A.J.nivel, v0 = A.J.vitorias; let t = 0; const mem = { pensa: 0, cmd: { x: 0, y: 0 } };
    let duelos = 0, presoT = 0, ux = 0, uy = 0;
    while (!A.M.fim && t < 900) {
      A.passo(1 / 60, comando(jeito, mem, 1 / 60)); t += 1 / 60;
      for (const e of A.eventos.splice(0)) {
        if (e.t === 'choque') A.resolver(e.m, e.venceu);
        else if (e.t === 'empate') { duelos++; A.resolver(e.m, Math.random() < .6); }
        else if (e.t === 'derrota') A.renascer(A.sorte()[0]);
      }
    }
    if (t >= 900 || A.J.derrotas - antes > 25) { const L = A.M.luis; console.log('PRESO', i, 't', t | 0, 'P', A.J.nivel, 'F', A.forca(), 'min', A.M.minimo, 'pos', L.x | 0, L.y | 0, 'mortes', A.J.derrotas - antes, 'brechas', A.M.brechas.map(b => b.nivel + (b.fechada ? 'x' : '') + '@' + (b.x | 0) + ',' + (b.y | 0)).join(' '), 'parado', A.M.parado, 'pocoes', A.J.pocoes, 'efeito', A.M.efeito); console.log('   ', A.M.monstros.map(m => m.nivel + (m.guarda ? 'G' : '') + '@' + (m.x | 0) + ',' + (m.y | 0)).join(' ')); }
    linhas.push({ t: Math.round(t), mortes: A.J.derrotas - antes, entrou, saiu: A.J.nivel, lutas: A.J.vitorias - v0, duelos, ok: A.M.fim, espada: A.J.espada && A.J.espada.nivel });
  }
  return linhas;
}
const N = +process.argv[2] || 40;
for (const jeito of [1, 0]) {
  const r = Array.from({ length: N }, () => partida(jeito));
  console.log(jeito ? '== joga bem ==' : '== distraído ==');
  for (let i = 0; i < 4; i++) {
    const c = r.map(x => x[i]), med = k => c.map(x => +x[k]).sort((a, b) => a - b)[N >> 1], max = k => Math.max(...c.map(x => +x[k]));
    console.log(A.FENDAS[i].nome.padEnd(18), 'tempo', med('t'), '(max', max('t') + ')', 'mortes', med('mortes'), '(max', max('mortes') + ')', 'lutas', med('lutas'), 'entra', med('entrou'), 'sai', med('saiu'), 'espada', med('espada'), 'acabou', c.filter(x => x.ok).length + '/' + N);
  }
  console.log('total mediano', r.map(x => x.reduce((s, y) => s + y.t, 0)).sort((a, b) => a - b)[N >> 1], 's');
}
