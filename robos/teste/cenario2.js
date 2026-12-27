const { chromium, CHROME } = require('./navegador.js'); const fs = require('fs'), path = require('path');
(async () => {
  const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'); const nav = await chromium.launch({ executablePath: CHROME }); const p = await nav.newPage({ viewport: { width: 1400, height: 1180 } }); p.on('pageerror', e => console.log('ERRO', e.message, (e.stack || '').split('\n').slice(1, 3).join('')));
  await p.setContent(`<body style="margin:0"><canvas id=c width=1400 height=1180></canvas><script>let ESC=1.2,DPR=1,W=390,H=700;</script>` + ['1-regras.js', '2-mundo.js', '3-personagens.js', '4-cenario.js'].map(f => `<script>${src(f)}</script>`).join('') + `<script>
  const c0=document.getElementById('c').getContext('2d'); g=c0; [['#74b356',0,560],['#2f7d5b',560,180],['#54383f',740,150],['#8b7a66',890,290]].forEach(([c,y,h])=>{g.fillStyle=c;g.fillRect(0,y,1400,h);}); g.setTransform(1.2,0,0,1.2,0,0); const t=1.3;
  const poeC=(n,x,y)=>{const q=COISAS[n]; poe(carimbo(n,q[0],q[1],q[2],()=>q[3](0)),x,y,1);};
  [0,1,2,3].forEach(n=>poeC('casaL.'+n,95+n*165,215)); [0,1,2,3].forEach(n=>poeC('forja.'+n,95+n*165,430)); [0,1,2,3].forEach(n=>poeC('botica.'+n,760+n*120,215));
  const nums=[]; let x=40; const y=590; for(const o of [{tipo:'cristal',valor:42},{tipo:'pilar',k:0},{tipo:'pilar',k:1,brilho:.3},{tipo:'pilar',k:2},{tipo:'pilar',k:3},{tipo:'placa',txt:'17'},{tipo:'placa',txt:'7×8',on:1},{tipo:'espelhoLuz',dir:1},{tipo:'espelhoLuz',dir:6,aceso:1},{tipo:'emissor',dir:0},{tipo:'faisca',t:.4}]) { desenhaObjeto({...o,x,y},t,nums); x+=62; }
  x+=10; [DESENHO_MOEDA,DESENHO_CORACAO,DESENHO_POCAO].forEach(f=>{g.save();g.translate(x,y);for(const q of [1,0]){passe=q;largLinha=3.4;f(.1);}g.restore();x+=40;}); poeC('pote',x,y); x+=60; desenhaFonte({x,y},t); x+=90; desenhaJaula({x,y},t); x+=95; desenhaJaula({x,y,aberta:1},t);
  desenhaRaioLuz([{x:50,y:530},{x:250,y:530},{x:300,y:500}],t,1);
  x=50; for(const tp of ['espinhos','geiser','estalactite']) for(const f of ['dorme','avisa','ativo']) { desenhaArmadilhaChao({tipo:tp,x,y:700,r:32,fase:f,t:f==='dorme'&&tp==='estalactite'?-1:1,q:.3},t); x+=92; } desenhaArmadilhaChao({tipo:'lamina',x:x+40,y:700,x1:x-10,y1:700,x2:x+120,y2:700,r:19},t);
  desenhaAnel({x:1040,y:680,r:46},t); 
  LUGARES.muralha.y=850; g.save(); g.beginPath(); g.rect(0,740,1200,300); g.clip(); g.translate(440,0); desenhaMuralha(1,t,()=>1); g.translate(0,110); desenhaMuralha(3,t,(x)=>x<0); desenhaMuralha(2,t,(x)=>x>0); g.restore();
  desenhaArena({x:1030,y:880},t); postesArena({x:1030,y:880},t,false); postesArena({x:1030,y:880},t,true);
  for(const [a,b,c2,d2,e2] of nums) escreve(a,b,c2,d2,e2,1);
  </script>`); await p.waitForTimeout(200); await p.screenshot({ path: '/tmp/cen2.png' }); await nav.close();
})();
