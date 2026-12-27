// Um robô que joga a página a sério (corre dentro do navegador)
window.piloto = (() => {
  const C = 24; let pensa = 0, cmd = { x: 0, y: 0 };
  function caminho(L, alvo) {
    const A = M.A, B = M.B, w = Math.ceil(A * 2 / C), h = Math.ceil(B * 2 / C), ch = (alvo === M.guarda ? 'g' : 'n') + M.brechas.map(b => (b.fechada || b === alvo ? 0 : 1)).join('');
    if (M.chave !== ch) { M.chave = ch; M.grelha = new Uint8Array(w * h); const ob = M.obst.concat(M.brechas.filter(b => !b.fechada && b !== alvo).map(b => ({ ...b, r: b.r + 6 })), M.lugarEspelho ? [{ ...M.lugarEspelho, r: 30 }] : [], ch[0] === 'g' || !M.toca ? [] : [{ ...M.toca, r: 75 }]);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = (x + .5) * C - A, py = (y + .5) * C - B; if (ob.some(o => Math.hypot(o.x - px, o.y - py) < o.r + 13.5)) M.grelha[y * w + x] = 1; } }
    const cel = p => [Math.max(0, Math.min(w - 1, Math.floor((p.x + A) / C))), Math.max(0, Math.min(h - 1, Math.floor((p.y + B) / C)))];
    const [ax, ay] = cel(alvo), [lx, ly] = cel(L); if (Math.abs(ax - lx) + Math.abs(ay - ly) < 2) return alvo;
    const de = new Int32Array(w * h).fill(-1), fila = [ay * w + ax], meta = ly * w + lx; de[fila[0]] = fila[0];
    for (let k = 0; k < fila.length; k++) { const c = fila[k]; if (c === meta) break; const x = c % w, y = (c / w) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const n = ny * w + nx; if (de[n] !== -1 || (M.grelha[n] && n !== meta)) continue; if (dx && dy && (M.grelha[y * w + nx] || M.grelha[ny * w + x])) continue; de[n] = c; fila.push(n); } }
    if (de[meta] === -1) return alvo; const c = de[meta]; return { x: (c % w + .5) * C - A, y: (((c / w) | 0) + .5) * C - B };
  }
  function decide() {
    if (--pensa > 0) return cmd; pensa = 7; const L = M.luis, Fz = forca(), G = M.guarda; let fx = 0, fy = 0, alvo = null, melhor = -1;
    if (M.i < 0) alvo = M.monstros.find(m => m.treino) || M.portais.find(p => p.i === J.fechadas);
    else {
      for (const m of M.monstros) { const d = dist(m, L); if (m.esp !== 'espelho' && m.nivel > Fz && d < 175 + m.r) { const k = (175 + m.r - d) / 175 * 3.2; fx -= (m.x - L.x) / d * k; fy -= (m.y - L.y) / d * k; } }
      const br = M.brechas.filter(b => !b.fechada).sort((a, b) => a.nivel - b.nivel)[0], bau = M.itens.find(i => i.tipo === 'bau' && !i.aberto);
      if (window.querDuelo && M.monstros.some(m => m.esp === 'espelho')) alvo = M.monstros.find(m => m.esp === 'espelho');
      else if (br && Fz > br.nivel) alvo = br; else if (!br && Fz > G.nivel) alvo = G;
      else if (!br && J.pocoes && M.efeito <= 0 && Fz + M.valorPocao > G.nivel) { alvo = G; if (dist(G, L) < 330) bebePocao(); }
      else { for (const m of M.monstros) { if (m.guarda || m.esp === 'espelho' || m.nivel >= Fz || m.nasce > 0) continue; const v = (m.nivel / Fz + .05) / (dist(m, L) + 60); if (v > melhor) { melhor = v; alvo = m; } } if (bau && dist(bau, L) < 460) alvo = bau; for (const i of M.itens) if (i.tipo === 'pocao' && J.pocoes < 3 && dist(i, L) < 130) alvo = i; }
    }
    if (alvo) { const q = caminho(L, alvo), d = dist(q, L) || 1; fx += (q.x - L.x) / d; fy += (q.y - L.y) / d; }
    const n = Math.hypot(fx, fy) || 1; return (cmd = { x: fx / n, y: fy / n });
  }
  return { decide };
})();
comando = () => (window.robo && M ? piloto.decide() : { x: 0, y: 0 });
