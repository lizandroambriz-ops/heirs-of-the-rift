// Simula a multidão: node multi.js fenda jeito dif vezes [arma]
const fs = require('fs'), path = require('path'), le = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
const X = new Function(le('1-regras.js') + le('2-mundo.js') + le('2b-multidao.js') + ';return {get J(){return J},set J(v){J=v},novoLuis,criarMultidao,passoMultidao,poderM,get Q(){return Q},eventos,ARMAS_M,PODERES};')();
function joga(i, jeito, dif, arma, eq) {
  X.J = X.novoLuis(); X.J.dif = dif; X.J.arma = arma || 'espada'; X.J.poderes = eq || ['escudo', 'terra', 'vento']; X.J.equip = X.J.poderes.slice(0, 3); X.J.poderes.forEach(p => { X.J.grau[p] = 1 + (i > 1 ? 1 : 0); });
  const q = X.criarMultidao(i); let x = 0, pensa = 0, esc = new Map(), certas = 0, tot = 0, t = 0;
  while (!q.fim && t < 200) {
    t += 1 / 60; pensa -= 1 / 60;
    if (pensa <= 0) { pensa = .12 + (1 - jeito) * .25; const p = q.portas.filter(p => !p.foi)[0]; let al = null; if (p && p.z < .42) { if (!esc.has(p)) { const vs = p.ops.map(o => o.f(q.P)), m = vs.indexOf(Math.max(...vs)); const ok = Math.random() < jeito * .6 + .4; tot++; certas += ok; esc.set(p, ok ? m : Math.floor(Math.random() * vs.length)); } const n = p.ops.length; al = -1 + (esc.get(p) + .5) * 2 / n; } else { const b = q.bichos.filter(b => b.z > .02 && b.z < .8).sort((a, b) => (a.z - (a.gig ? .12 : 0)) - (b.z - (b.gig ? .12 : 0)))[0]; if (b) al = b.x + (Math.random() - .5) * .3 * (1 - jeito); } if (al !== null) x = al;
      if (q.bichos.filter(b => b.z < .35).length > 3 || q.bichos.some(b => b.gig && b.z < .3)) for (let k = 0; k < 3; k++) if (Math.random() < jeito) { if (X.poderM(k)) break; } }
    X.passoMultidao(1 / 60, x); X.eventos.length = 0;
  }
  return { v: q.fim === 'vitoria', P: q.P, ot: q.otimo, e: q.estrelas || 0, t: q.t, d: q.d, prog: q.d / q.fimD, mortos: q.mortos };
}
module.exports = { X, joga };
if (require.main === module) { const [, , i = 0, j = .55, d = 1, n = 60, a] = process.argv, r = Array.from({ length: +n }, () => joga(+i, +j, +d, a)), v = r.filter(x => x.v), med = l => l.sort((a, b) => a - b)[l.length >> 1]; console.log(`fenda ${i} jeito ${j} dif ${d} ${a || 'espada'}: vence ${(v.length / r.length * 100).toFixed(0)}% | P final ${med(v.map(x => x.P))} de ${med(r.map(x => x.ot))} | estrelas ${(v.reduce((s, x) => s + x.e, 0) / (v.length || 1)).toFixed(1)} | tempo ${med(r.map(x => x.t)).toFixed(0)}s | onde cai ${(med(r.filter(x => !x.v).map(x => x.prog)) || 0).toFixed(2)}`); }
