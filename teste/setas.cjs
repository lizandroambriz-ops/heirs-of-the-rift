// Há sempre uma setinha? Em cada passo da saga e em cada capítulo, na aldeia e no ar. node teste/setas.cjs
const abre = require('../robos/teste/nav.js'), fs = require('fs'), path = require('path');
(async () => {
  const { p, erros, fim } = await abre({ w: 390, h: 760, dpr: 1 }); const caps = JSON.parse(fs.readFileSync(path.join(__dirname, '../site/tres/capitulos3.json'), 'utf8'));
  const r = await p.evaluate(async caps => {
    window.requestAnimationFrame = () => 0; if (window.ECRA3) ECRA3.lentos = -1e9; const out = []; const s0 = setas3x(); function setas3x() { const f = SETAS3; W3x(l => { window.ULT = l.map(a => a[2] || '·'); f(l); }); return f; } function W3x(f) { window.SETAS9 = f; } void s0;
    const limpa = () => { conversa = null; enigma = null; fecha(); if (M) M.parado = null; }, chao = () => { const l = []; const R0 = 1; void R0; const g = []; window.PEGA9 = g; setasTeste(g); return g; };
    function setasTeste(g) { if (M.academia) setasCap(g); else if (M.lugar) { if (LUGAR[M.lugar].setas) LUGAR[M.lugar].setas(g); } else { if (J.feitos.treino) { setasCap(g); setasLivro(g); } setasAldeia(g); } }
    const poe = (j, n) => { J = carrega(JSON.parse(JSON.stringify(j))); J.livro = 20; J.idade3 = 8; J.nome = 'Weza'; J.heroi = J.heroi || { p: 0, c: 0, f: '' }; J.vila.nome = 'Kimbo'; J.vila.aberta = 1; J.feitos.vila4 = J.feitos.viuNumeros = 1; J.novos = []; if (n > 20) SAGA3.poeNaSaga(n); else if (n < 0) { SAGA3.poeNaSaga(30); J.feitos.cap30 = 1; } J.feitos['tit' + n] = 1; };
    const veVoo = () => { for (let i = 0; i < 30; i++) avanca(1 / 60); window.ULTV = null; estado = 'voo'; VOO3.fase = ''; VOO3.l = []; VOO3.missao = null; VOO3.dicaT = 0; Object.assign(VOO3.p, { x: 0, y: 24, z: 40 }); VOO3.setas9 = []; VOO3.t = 9; desenhaMundo(1 / 60); return VOO3.setas9.slice(); };
    for (let n = 1; n <= 31; n++) { const passos = n > 20 && n < 31 ? SAGA3.LIVRO2[n - 21].passos.length : 1; for (let q = 0; q < passos; q++) { try { poe(caps[Math.min(n, 20) - 1], n === 31 ? -1 : n); if (n > 20 && n < 31) { J.saga.p = q; const F = SAGA3.LIVRO2[n - 21].passos[q].faz; if (F.t === 'voo') J.saga.v = F.ilha; if (F.t === 'argolasS') J.saga.r = 1; } limpa(); criarVila(); enfeita(); estado = 'jogo'; mostra('hud'); for (let i = 0; i < 10; i++) avanca(1 / 60); limpa(); const c = chao().map(a => a[2] || '·'); let v = '-'; if (window.podeVoar ? podeVoar() : J.poderes.includes('dragao')) { VOAR3(); v = veVoo(); estado = 'jogo'; } out.push([n, q, c, v]); } catch (e) { out.push([n, q, 'ERRO ' + e.message]); } } }
    return out;
  }, caps);
  let mal = 0; for (const [n, q, c, v] of r) { const m = typeof c === 'string' || (n > 20 && !c.length) || (Array.isArray(v) && !v.length) || (n > 20 && v === '-'); if (m) mal++; console.log(m ? 'MAL' : ' ok', `cap ${n} passo ${q}`, 'chão:', String(c), '| ar:', String(v)); }
  console.log(erros.slice(0, 3).join(' | ')); console.log(mal || erros.length ? 'FALHOU' : 'SETAS: tudo bem'); await fim(); process.exit(mal ? 1 : 0);
})();
