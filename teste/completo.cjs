// A história toda, do princípio ao fim, como em casa: o jogo aberto por servir.cjs e um navegador que se fecha e volta a abrir em cada capítulo.
// Em cada volta carrega-se em «Continuar» e o que se abre tem de ser igual ao que ficou guardado. node teste/completo.cjs [porta]
const { spawn, spawnSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const AQUI = path.join(__dirname, '..'), PORTA = process.argv[2] || '8095', T = fs.mkdtempSync(path.join(os.tmpdir(), 'completo-')), S = path.join(T, 'sessao.json');
(async () => {
  const srv = spawn('node', ['servir.cjs', PORTA], { cwd: AQUI, stdio: ['ignore', 'pipe', 'inherit'] }); await new Promise(r => srv.stdout.once('data', r));
  let mal = 0, antes = null, cap = 1, acabou = false, parado = 0; const diz = (ok, t) => { if (!ok) mal++; console.log(ok ? ' ok ' : 'MAL ', t); };
  for (let n = 1; n <= 32 && !acabou && parado < 3 && !mal; n++) {
    fs.rmSync(S, { force: true }); const t0 = Date.now(), env = { ...process.env, PERFIL: path.join(T, 'perfil'), PAGINA: `http://localhost:${PORTA}/`, SESSAO: S, MAX: '2400', NOME: 'Weza' }; delete env.ATE; if (cap && cap < 20) env.ATE = 'cap' + cap;
    const r = spawnSync('node', [path.join(AQUI, 'robos/teste/partida20.js'), '.6', 'completo', '0', '.3', '.4'], { env, encoding: 'utf8', maxBuffer: 1e8 }); fs.writeFileSync(path.join(T, `sessao${n}.txt`), r.stdout + r.stderr);
    if (!fs.existsSync(S)) { diz(false, `sessão ${n}: o robô parou\n${(r.stdout + r.stderr).slice(-900)}`); break; }
    const s = JSON.parse(fs.readFileSync(S, 'utf8')), folhas = (o, c = '', l = {}) => { if (o && typeof o === 'object') for (const k in o) folhas(o[k], c ? c + '.' + k : k, l); else l[c] = o; return l; };
    /* o que se perdeu ou mudou é erro; o que é novo só se diz (ao abrir, o jogo pode marcar uma novidade) */
    const igual = (a, b) => { const A = folhas(a), B = folhas(b); return Object.keys(A).filter(k => A[k] !== B[k]).map(k => `${k}: ${A[k]} -> ${B[k]}`); }, novo = (a, b) => { const A = folhas(a), B = folhas(b); return Object.keys(B).filter(k => !(k in A)); };
    if (antes) { const d1 = igual(antes, s.aberto.caixa), d2 = igual(antes, s.aberto.memoria); diz(s.aberto.botao === 'Continuar' && !d1.length && !d2.length, `sessão ${n}: abriu com «${s.aberto.botao}», igual ao que ficou guardado${d1.length || d2.length ? `; MUDOU: no ficheiro [${d1}], no jogo [${d2}]` : novo(antes, s.aberto.memoria).length ? ` (novo ao abrir: ${novo(antes, s.aberto.memoria)})` : ''}`); }
    else diz(s.aberto.botao === 'Jogar' && !s.aberto.caixa, `sessão ${n}: jogo novo, sem nada guardado`);
    diz(!s.erros.length && !s.preso.length, `sessão ${n}: até ${s.cap ? 'ao capítulo ' + s.cap : 'ao fim dos capítulos'}, nível ${s.nivel}, ${s.guardado.moedas} moedas, ${s.guardado.fechadas} fendas, ${Math.round(s.guardado.tempo / 60)} min de jogo, ${s.mortes} quedas (${Math.round((Date.now() - t0) / 1000)} s) ${s.erros.concat(s.preso).join(' ').slice(0, 600)}`);
    const ultimo = s.fim.find(l => !/primeira parte/.test(l)); /* o fim a sério, e não o da primeira parte (capítulo 12) */ if (ultimo && s.guardado.final) { console.log(`  final «${s.guardado.final}»: ${ultimo.slice(0, 200)}`); acabou = true; } parado = s.cap === cap && antes ? parado + 1 : 0; antes = s.guardado; cap = s.cap;
  }
  /* depois do fim, abre-se mais uma vez: o fim também tem de ficar guardado */
  if (acabou) { const env = { ...process.env, PERFIL: path.join(T, 'perfil'), PAGINA: `http://localhost:${PORTA}/`, SESSAO: S, MAX: '1' }; fs.rmSync(S, { force: true }); spawnSync('node', [path.join(AQUI, 'robos/teste/partida20.js'), '.6', 'completo', '0', '.3', '.4'], { env }); const s = fs.existsSync(S) && JSON.parse(fs.readFileSync(S, 'utf8')); diz(s && s.aberto.botao === 'Continuar' && s.aberto.memoria.final === antes.final && s.aberto.memoria.moedas === antes.moedas, 'depois do fim: volta a abrir com a história acabada'); }
  diz(acabou, acabou ? 'a história chegou ao fim' : 'a história não chegou ao fim'); srv.kill(); console.log(mal ? `FALHOU: ${mal} (${T})` : 'COMPLETO: tudo bem'); if (!mal) fs.rmSync(T, { recursive: true, force: true }); process.exit(mal ? 1 : 0);
})();
