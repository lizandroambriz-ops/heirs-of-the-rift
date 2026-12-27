const { chromium, CHROME } = require('./navegador.js'); const fs = require('fs'), path = require('path');
(async () => {
  const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8'); const nav = await chromium.launch({ executablePath: CHROME }); const p = await nav.newPage({ viewport: { width: 1300, height: 900 } }); p.on('pageerror', e => console.log('ERRO', e.message, (e.stack || '').split('\n')[1]));
  await p.setContent(`<body style="margin:0"><canvas id=c width=1300 height=900></canvas><script>let ESC=1.25,DPR=1,W=390,H=700;</script>` + ['1-regras.js', '2-mundo.js', '3-personagens.js', '4-cenario.js'].map(f => `<script>${src(f)}</script>`).join('') + `<script>
  g=document.getElementById('c').getContext('2d'); ['#2f7d5b','#7a2455','#dceff4','#74b356'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*225,1300,225);});
  let x=50; for (const e2 of ['faca','arco','bomba','escudo']) for (const f of [undefined,'prep','ativo']) { ator(bandido,x,190,1.9,1,1.1,{esp:e2,fase:f,f:.7,ox:.6,oy:0,vira:1,humor:f?'raiva':'calmo',anda:f?0:1}); x+=104; }
  x=80; for (const [fn,k] of [[machadao,1.9],[flecha,2],[polvora,2],[barao,2]]) for (const f of [undefined,'prep','ativo']) { ator(fn,x,420,k,1,1.1,{fase:f,f:.6,ox:.6,oy:0,vira:1,humor:f?'raiva':'calmo'}); x+=105; }
  x=50; for (const q of ['mae','pai','ines','princesa']) { ator(gente,x,650,2.2,1,1,{quem:q,ox:.5,oy:0,vira:1}); x+=95; } ator(gente,x,650,2.2,1,1,{quem:'ines',ox:.5,oy:0,vira:1,humor:'medo'}); x+=95; for (const q of ['ferreira','guarda','menina']) { ator(gente,x,650,2.1,1,1,{quem:q,ox:.5,oy:0,vira:1}); x+=95; }
  x=50; for (const q of ['padeiro','cacador','marinheira','gigante','mestra','mascarado']) { ator(gente,x,875,q==='gigante'?2.7:2.1,1,1,{quem:q,armado:1,ox:.5,oy:0,vira:1,humor:'calmo'}); ator(gente,x+95,875,q==='gigante'?2.7:2.1,1,1,{quem:q,fase:'prep',f:.7,ox:.5,oy:0,vira:1,humor:'raiva'}); x+=205; }
  </script>`); await p.waitForTimeout(200); await p.screenshot({ path: '/tmp/folha2.png' }); await nav.close();
})();
