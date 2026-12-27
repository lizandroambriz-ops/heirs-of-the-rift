// Folha de contacto: desenha todas as personagens para as ver de perto.
const { chromium, CHROME } = require('./navegador.js');
const fs = require('fs'), path = require('path');
(async () => {
  const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
  const nav = await chromium.launch({ executablePath: CHROME });
  const p = await nav.newPage({ viewport: { width: 1200, height: 1180 } });
  p.on('pageerror', e => console.log('ERRO', e.message));
  await p.setContent(`<body style="margin:0"><canvas id=c width=1200 height=1180></canvas><script>${src('1-mundo.js')}\n${src('2-personagens.js')}</script>
  <script>
  g = document.getElementById('c').getContext('2d');
  const chaos = ['#8f7f68','#2f7d5b','#d7ebf0','#54383f','#7a2455'];
  chaos.forEach((c,i)=>{ g.fillStyle=c; g.fillRect(0,i*236,1200,236); });
  const H = ['calmo','medo','raiva'];
  let x=60; const E4=2.3;
  [0,1,2,3].forEach((n,i)=>ator(luis, 70+i*120, 190, E4, 1, 1.2+i, {patamar:n, anda:i%2, humor:i==3?'raiva':'calmo', ox:.6, oy:0, vira:1, espada:i?LAMINAS[i]:null, halo:'#fff'}));
  ['ferreira','guarda','menina'].forEach((q,i)=>ator(pessoa, 600+i*130, 190, 2.1, 1, 1, {quem:q, ox:.3, oy:.2, vira:1}));
  ator(espelho, 1010, 190, 2.3, -1, 1, {ox:.5,oy:0,vira:-1});
  [['gosma','cogumelo','javali','tronco'],['cristal','morcego','yeti','mamute'],['brasa','raposa','diabrete','golem'],['olho','espectro','cavaleiro','devorador']].forEach((l,r)=>{
    let px=60; l.forEach((n,k)=>{ const quantos = k<3?3:2; for(let q=0;q<quantos;q++){ const s=k<3?1.75:2.5; ator(BICHOS[n], px, 236*(r+2)-40, s, 1, 1.3+q, {humor: k<3?H[q]:(q?'raiva':'dorme'), ox:.8, oy:.2, vira:1, anda:0}); px += k<3?88:170; } px+=k<3?14:0; });
  });
  </script>`);
  await p.screenshot({ path: process.argv[2] || '/tmp/folha.png' });
  await nav.close();
})();
