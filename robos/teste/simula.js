// Simula fendas inteiras, sem desenho. Uso: node simula.js [partidas] [jeito] [dificuldade]
const fs = require('fs'), path = require('path'), le = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const G = {}; new Function('fora', 'globalThis', le('../src/1-regras.js') + le('../src/2-mundo.js') + le('robo.js') + `
;fora.x = { get J(){return J}, set J(v){J=v}, get M(){return M}, novoLuis, criarFenda, criarVila, passo, eventos, FENDAS, comecaDesafio, chamaTenente, chamaGuarda, resolveDuelo:null, renascer, sorte, vence, ROBO: globalThis.ROBO, vidaMax, forca, comecaRaide, comecaLuta, trancas, fechadasAqui, dist, LUTADORES, ESPADA_DO_PAI, maxPocoes, OBRAS, ARMAS, PODERES, opcoesPoder, recebePoder, grauDe , PODERES, ELEM_FENDA, eficacia, coresD };`)(G, {});
const X = G.x;
function escolhe1() { const o = X.opcoesPoder(); if (o.length) X.recebePoder(o[Math.floor(Math.random() * o.length)]); else X.J.moedas += 25; }
function equipa(i) { const J = X.J, bom = p => { const e2 = X.PODERES[p].elem, a = X.ELEM_FENDA[i]; return e2 && Math.random() < .3 + jeitoG * .6 ? (X.eficacia(e2, a) - 1) * 3 : 0; }, l = J.poderes.slice().map(p => [X.grauDe(p) + bom(p) + (p === 'dragao' ? 5 : 0) + (Math.random() - .5) * .6, p]).sort((a, b) => b[0] - a[0]).map(q => q[1]); J.corD = X.coresD().sort((a, b) => X.eficacia(b, X.ELEM_FENDA[i]) - X.eficacia(a, X.ELEM_FENDA[i]))[0]; J.equip = [l[0] || null, l[1] || null, l[2] || null]; J.arma = process.env.ARMA && J.armas.includes(process.env.ARMA) ? process.env.ARMA : process.env.ARMA === 'espada' ? 'espada' : J.armas[Math.floor(Math.random() * J.armas.length)]; }
function trata(e, st) {
  if (e.t === 'brecha') { while (X.J.escolhas > 0) { X.J.escolhas--; escolhe1(); } }
  if (e.t === 'vitoria') { st.ganhos = st.ganhos || {}; const k = st.onde() + ':' + e.m.esp + (e.m.elite ? '*' : ''), a = X.J.nivel - e.ganho || 1; (st.ganhos[k] = st.ganhos[k] || [0, 0]); st.ganhos[k][0]++; st.ganhos[k][1] += Math.log(1 + e.ganho / Math.max(1, a)); }
  if (e.t === 'alma') { st.ganhos = st.ganhos || {}; }
  if (e.t === 'dor') st.dano[st.onde()] = (st.dano[st.onde()] || 0) + e.v;
  if (e.t === 'empate') { const m = e.m; X.M.parado = null; if (e.final) { if (Math.random() < .65) { m.duelou = true; X.vence(m); } else { m.vida = m.vidaMax * .2; } } else { X.J.feitos['espelho' + X.M.i] = 1; m.nivel = Math.round(X.J.nivel * .2); X.vence(m); } }
  if (e.t === 'derrota') { st.mortes.push(st.onde() + (e.m && e.m.esp ? ':' + e.m.esp : '')); X.renascer(X.sorte()[0]); }
  if (e.t === 'tenente') { const m = X.chamaTenente(); st.nT = st.nT || [X.forca(), m.nivel]; } if (e.t === 'guarda') { const m = X.chamaGuarda(); st.nG = st.nG || [X.forca(), m.nivel]; } if (e.t === 'jaula') X.M.parado = null; if (e.t === 'portal') X.M.parado = null;
}
function corre(st, fim, max) {
  let t = 0; const dt = 1 / 60;
  while (!fim() && t < max) {
    const c = X.ROBO.joga(dt); const ab = X.ROBO.estado.abre, K = X.M.contexto;
    if (ab && K && !X.M.parado) { if (K.t === 'brecha') X.comecaDesafio(K.b); if (K.t === 'bau') { K.it.aberto = true; X.J.baus[X.M.i] = 1; X.J.espada = { ...X.FENDAS[X.M.i].espada }; X.J.moedas += 20; } if (K.t === 'jaula') { X.M.jaula.aberta = true; X.J.ines = 1; X.J.pocoes = X.maxPocoes(); } X.ROBO.estado.abre = null; }
    X.passo(dt, c); t += dt; st.t = t; for (const e of X.eventos.splice(0)) trata(e, st);
  }
  return t;
}
const ON = { obras: [[], ['casa', 'forja'], ['casa', 'botica', 'muralha'], ['forja', 'casa', 'botica', 'muralha']] };
let jeitoG = .6;
function partida(jeito, dif, regs) { jeitoG = jeito;
  X.J = X.novoLuis(); X.J.nivel = 16; X.J.espada = { ...X.ESPADA_DO_PAI }; X.J.feitos.treino = 1; X.J.feitos.jaula = 0; const out = [];
  for (let i = 0; i < 5; i++) {
    if (i === 0 && process.env.EN !== '0') X.J.armas.push('pistola'); if (i === 2) X.J.armas.push('bumerangue'); for (let k = 0; k < 4 + (i < 4 ? 2 : 3); k++) if (Math.random() < +(process.env.EN || .3 + jeito * .6)) { X.J.moedas += 12; escolhe1(); } if (i === 1) X.recebePoder('dragao'); equipa(i); X.J.bonus[i] = Math.random() < .5 ? 3 : 2; X.J.fechadas = i;
    if (i && !process.env.POBRE) X.J.moedas += [0, 105, 160, 200, 60][i];   // o que se ganha na arena
    for (let k = 0; k < 20; k++) { const l = ['casa', 'forja', 'muralha', 'botica'].filter(o => X.J.obras[o] < 3 && (o !== 'botica' || i) && X.J.moedas >= X.OBRAS[o].custo[X.J.obras[o]] && X.J.obras[o] <= Math.min(...Object.values(X.J.obras)) + 1); if (!l.length || (!i && k)) break; const o = l[0]; X.J.moedas -= X.OBRAS[o].custo[X.J.obras[o]]; X.J.obras[o]++; }
    X.J.pocoes = X.maxPocoes(); X.criarFenda(i); X.ROBO.novo(jeito); X.eventos.length = 0; const mapa = {}; let ant = 'mapa', t0 = 0;
    const onde = () => (X.M.desafio ? 'd' + X.M.desafio.b.k + X.M.desafio.tipo : X.M.chefe ? (X.M.chefe.tenente ? 'TENENTE' : 'GUARDA') : 'mapa');
    const st = { dano: {}, mortes: [], onde, t: 0 }, antes = X.J.nivel, m0 = X.J.moedas;
    corre(st, () => { const o = onde(); mapa[o] = (mapa[o] || 0) + 1 / 60; return X.M.fim; }, 1500);
    out.push({ i, obras: { ...X.J.obras }, arma: X.J.arma, eq: X.J.equip.map(p => p + X.grauDe(p)).join(' '), pod: X.J.poderes.length, t: st.t, mapa, ganhos: st.ganhos, nT: st.nT, nG: st.nG, mortes: st.mortes, antes, depois: X.J.nivel, moedas: X.J.moedas - m0, ok: X.M.fim, dano: st.dano, brechas: X.fechadasAqui() });
    if (!X.M.fim) { if (process.env.V) { const L = X.M.luis; console.log('PRESO', i, onde(), 'parado', X.M.parado, 'cmd', JSON.stringify(X.ROBO.estado.cmd), X.ROBO.estado.abre, 'arma', X.J.arma, 'brechas', X.M.brechas.map(b => +b.fechada).join(''), 'ten', X.J.tenentes[i], 'alma', X.M.alma && [X.M.alma.x | 0, X.M.alma.y | 0], 'bau', X.M.itens.map(q => q.tipo + (q.aberto ? '1' : '0') + '@' + (q.x | 0) + ',' + (q.y | 0)).join(' '), 'pausaT', X.M.pausaT, 'L', L.x | 0, L.y | 0, 'vida', L.vida | 0, 'desafio', X.M.desafio && JSON.stringify({ ...X.M.desafio, b: undefined, raio: undefined }).slice(0, 300), X.M.monstros.slice(0, 12).map(m => m.esp + '@' + (m.x | 0) + ',' + (m.y | 0) + (m.alerta ? '!' : '')).join(' ')); } X.J.fechadas = i + 1; X.J.tenentes[i] = 1; X.J.nivel = Math.max(X.J.nivel, X.FENDAS[i].guarda.nivel * 2); }
    if (i < 2) {                                                  // a vila é atacada entre fendas
      X.J.ines = 1; X.criarVila(); X.comecaRaide(i + 1); X.ROBO.novo(jeito); X.eventos.length = 0; const sr = { dano: {}, mortes: [], onde: () => 'raide', t: 0 }, a = X.J.nivel, tr = corre(sr, () => !X.M.raide, 400); Object.assign(out[i], { raide: [a, X.J.nivel, tr | 0, sr.mortes.length] });
    }
  }
  return out;
}
module.exports = { X, partida, corre, trata };
if (require.main === module) {
  const N = +process.argv[2] || 6, jeito = +(process.argv[3] || .7), dif = +(process.argv[4] || 1), r = Array.from({ length: N }, () => partida(jeito, dif)), med = l => l.slice().sort((a, b) => a - b)[l.length >> 1];
  for (let i = 0; i < 5; i++) {
    const c = r.map(x => x[i]), ks = [...new Set(c.flatMap(x => Object.keys(x.mapa)))].sort(), mt = {}; c.forEach(x => x.mortes.forEach(m => (mt[m] = (mt[m] || 0) + 1)));
    console.log(`\n== ${X.FENDAS[i].nome} | acabou ${c.filter(x => x.ok).length}/${N} | tempo ${med(c.map(x => x.t)) | 0}s | mortes ${(c.reduce((s, x) => s + x.mortes.length, 0) / N).toFixed(1)} | nível ${med(c.map(x => x.antes))} -> ${med(c.map(x => x.depois))} | moedas ${med(c.map(x => x.moedas))}`);
    console.log('   obras', JSON.stringify(c.map(x => x.obras)[0]), 'poderes', med(c.map(x => x.pod))); console.log('   números: tenente', med(c.map(x => x.nT ? x.nT[0] : 0)), 'contra', (X.FENDAS[i].tenente || {}).nivel, '| guarda', med(c.map(x => x.nG ? x.nG[0] : 0)), 'contra', X.FENDAS[i].guarda.nivel, i < 2 ? '| ataque à vila ' + med(c.map(x => x.raide[0])) + ' -> ' + med(c.map(x => x.raide[1])) + ', ' + med(c.map(x => x.raide[2])) + 's, mortes ' + (c.reduce((s, x) => s + x.raide[3], 0) / N).toFixed(1) : ''); if (process.env.E) console.log('   equipamento:', c.map(x => x.arma + ' [' + x.eq + ']' + (x.mortes.length ? ' †' + x.mortes.length : '')).join(' | ')); console.log('   tempos:', ks.map(k => k + ' ' + (med(c.map(x => x.mapa[k] || 0)) | 0) + 's').join(', ')); console.log('   dano:', ks.map(k => k + ' ' + (c.reduce((s, x) => s + (x.dano[k] || 0), 0) / N | 0)).join(', ')); console.log('   mortes:', JSON.stringify(mt)); if (process.env.G) { const gg = {}; c.forEach(x => Object.entries(x.ganhos || {}).forEach(([k, [n, v]]) => { gg[k] = gg[k] || [0, 0]; gg[k][0] += n / N; gg[k][1] += v / N; })); console.log('   ganhos:', Object.entries(gg).sort((a, b) => b[1][1] - a[1][1]).slice(0, 14).map(([k, [n, v]]) => `${k} ${n.toFixed(1)}x ×${Math.exp(v).toFixed(2)}`).join(', ')); }
  }
}
