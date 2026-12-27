// as palavras sozinhas em minúsculas, por parte (muitas são nomes internos)
const T = JSON.parse(require('fs').readFileSync(__dirname + '/textos.json', 'utf8')); const q = process.argv[2].split(','), pf = {}; for (const r of T) if (r.s && q.some(p => r.f.startsWith(p))) { (pf[r.f] = pf[r.f] || new Set()).add(r.t); } for (const f in pf) console.log('## ' + f + ': ' + [...pf[f]].join(' '));
