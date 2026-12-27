const { chromium, CHROME } = require('./navegador.js');
const fs = require('fs'), path = require('path');
(async () => {
  const src = f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8');
  const nav = await chromium.launch({ executablePath: CHROME, args: ['--disable-background-networking'] });
  const p = await nav.newPage({ viewport: { width: 1300, height: 1300 } });
  p.on('pageerror', e => console.log('ERRO', e.message, e.stack));
  await p.setContent(`<body style="margin:0"><canvas id=c width=1300 height=1300></canvas><script>let ESC=1.25, DPR=1;</script><script>${src('1-mundo.js')}</script><script>${src('2-personagens.js')}</script><script>${src('3-cenario.js')}</script>
  <script>
  const ctx = document.getElementById('c').getContext('2d'); g = ctx;
  const linhas = [['raizes',TEMAS.raizes],['gelo',TEMAS.gelo],['fogo',TEMAS.fogo],['final',TEMAS.final]];
  linhas.forEach(([n,tema],r)=>{
    const a = fazChao(tema, n); g.setTransform(1,0,0,1,0,0);
    g.save(); g.beginPath(); g.rect(0,r*220,1300,220); g.clip(); for(let x=0;x<1300;x+=a.lado) g.drawImage(a.c,x,r*220); g.restore();
    let x=80; for (const tipo of ['grande','medio','orla']) for (const v of [0,1]) { const q=COISAS[n+'.'+tipo]; const c=carimbo(n+tipo+v,q[0],q[1],q[2],()=>q[3](v)); g.setTransform(1.25,0,0,1.25,0,0); poe(c,x/1.25,(r*220+200)/1.25,1); x+=q[0]*1.25+14; }
    g.setTransform(1.4,0,0,1.4,0,0); passe=0;
    ENFEITES[n].forEach((f,i)=>{ g.save(); g.translate(880/1.4+i*28,(r*220+60)/1.4); f(); g.restore(); });
    rasgo(930/1.4,(r*220+150)/1.4,15,38,1,3+r,1); rasgo(1050/1.4,(r*220+110)/1.4,17,58,1,8+r); flor(1130/1.4,(r*220+190)/1.4,2,1);
    escreve(['16','118','1.234','118.411'][r],1200/1.4,(r*220+60)/1.4,20,'#ffffff'); escreve(['20','350','7.500','75.000'][r],1200/1.4,(r*220+110)/1.4,18,'#ff6b5e'); escreve(['12','45','60','85'][r],1200/1.4,(r*220+150)/1.4,17,'#a6f56b');
  });
  // vila
  [0,4].forEach((f,k)=>{ J.fechadas=f; const tema=temaVila(); const a=fazChao(tema,'v'+f); g.setTransform(1,0,0,1,0,0); g.save(); g.beginPath(); g.rect(0,880+k*210,1300,210); g.clip(); for(let x=0;x<1300;x+=a.lado) g.drawImage(a.c,x,880+k*210); g.restore();
    let x=110; for (let c=0;c<3;c++){ const q=COISAS['casa'+c+'.'+k]; const s=carimbo('casa'+c+k,q[0],q[1],q[2],q[3]); g.setTransform(1.25,0,0,1.25,0,0); poe(s,x/1.25,(880+k*210+196)/1.25,1); x+=205; }
    for (const n of ['vila.arvore','vila.poco']) { const q=COISAS[n]; const s=carimbo(n+k,q[0],q[1],q[2],()=>q[3](.3)); poe(s,x/1.25,(880+k*210+196)/1.25,1); x+=140; }
    g.setTransform(1.6,0,0,1.6,0,0); passe=0; ENFEITES[k?'prado':'ruina'].forEach((f2,i)=>{ g.save(); g.translate(1000/1.6+i*28,(880+k*210+60)/1.6); f2(); g.restore(); });
    g.save(); g.translate(1010/1.6,(880+k*210+170)/1.6); for(const pp of [1,0]){passe=pp; largLinha=4; DESENHO_POCAO();} g.restore();
    g.save(); g.translate(1090/1.6,(880+k*210+170)/1.6); for(const pp of [1,0]){passe=pp; largLinha=4; DESENHO_BAU[k]();} g.restore();
    [0,1,2,3].forEach(i=>{ g.save(); g.translate((1160+i*36)/1.6,(880+k*210+160)/1.6); g.scale(.9,.9); for(const pp of [1,0]){passe=pp; largLinha=4; desenhaEspada(LAMINAS[i]);} g.restore(); });
  });
  </script>`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: '/tmp/cenario.png' });
  await nav.close();
})();
