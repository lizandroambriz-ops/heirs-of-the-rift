// Procura nomes repetidos no topo dos ficheiros (todos partilham o mesmo espaço)
const fs = require('fs'), dir = __dirname + '/../src/'; const vistos = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) {
  const t = fs.readFileSync(dir + f, 'utf8'); let prof = 0;
  for (const linha of t.split('\n')) {
    if (/^(const|let|function)\b/.test(linha)) {
      const m = linha.match(/^function\s+([\w$]+)/); const nomes = m ? [m[1]] : [];
      if (!m) { // const a = ..., b = ...  (apanha os nomes ao nível de cima)
        let s = linha.replace(/^(const|let)\s+/, ''), p = 0, q = null, ini = true, at = '';
        for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '\\') { i++; continue; } if (c === q) q = null; continue; } if ('"\'`'.includes(c)) { q = c; ini = false; continue; } if ('([{'.includes(c)) { p++; if (!ini) continue; } if (')]}'.includes(c)) { p--; continue; } if (p === 0 && c === ',') { ini = true; at = ''; continue; } if (p === 0 && ini) { if (/[\w$]/.test(c)) at += c; else if (at) { if (/[=;\s]/.test(c)) { nomes.push(at); ini = false; } at = ''; } } }
      }
      for (const n of nomes) { (vistos[n] = vistos[n] || []).push(f); }
    }
  }
}
const alvo = process.argv.slice(2); let mal = 0; for (const n in vistos) if (vistos[n].length > 1) { mal++; console.log('REPETIDO', n, vistos[n].join(' ')); }
for (const a of alvo) console.log(a, vistos[a] ? 'JÁ EXISTE em ' + vistos[a].join(' ') : 'livre');
console.log(Object.keys(vistos).length + ' nomes, ' + mal + ' repetidos');
