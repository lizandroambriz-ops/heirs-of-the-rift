# Os efeitos do jogo: cada um é uma pequena receita com instrumentos, tambores, ar e vozes de monstro. Vão todos numa só fita (efeitos.mp3) com uma tabela
import numpy as np, json, re, subprocess, os, sys, scipy.fft as sf
from orquestra import *
R=np.random.default_rng(77); C4=60
def n_(s): return int(round(s*SR))
def tempo(s): return np.arange(n_(s))/SR
def exp(s,d,a=.003): t=tempo(s); return np.clip(t/a,0,1)*np.exp(-t/d)
def sobe(s,p=2): return np.linspace(0,1,n_(s))**p
def arco(s,m=.35,p=1.0): t=np.linspace(0,1,n_(s)); return np.where(t<m,(t/m)**1.4,((1-t)/(1-m))**(1.6*p))
def junta(*l):
    """[(som, quando, ganho)...]"""
    n=max(n_(q)+len(x) for x,q,g in l); o=np.zeros(n)
    for x,q,g in l: i=n_(q); o[i:i+len(x)]+=apaga(x,.018)*g
    return o
def apaga(x,s):
    """acaba devagarinho, para não fazer um estalo"""
    x=np.array(x,float); k=min(n_(s),len(x)//3); x[-k:]*=.5+.5*np.cos(np.linspace(0,np.pi,k)); return x
def ar(s,f,larg=.5,e=None,cor=0):
    """vento: ruído numa banda que anda. f = função do tempo 0..1 -> Hz; larg em oitavas"""
    n=n_(s); N=1024; H=256; x=R.normal(0,1,n+N*2); w=np.hanning(N); fr=np.fft.rfftfreq(N,1/SR); o=np.zeros(len(x)); lf=np.log2(np.maximum(fr,20))
    for i in range(0,len(x)-N,H):
        k=np.clip((i-N/2)/max(1,n),0,1); c=np.log2(f(k)); la=larg(k) if callable(larg) else larg; g=np.exp(-.5*((lf-c)/la)**2)*(np.maximum(fr,40)/1000)**cor; o[i:i+N]+=np.fft.irfft(np.fft.rfft(x[i:i+N]*w)*g)*w
    o=o[N//2:N//2+n]; o/=np.sqrt((o**2).mean())+1e-9; return o*.2*(e if e is not None else 1)
def filtra(x,lo=0,hi=0,ord9=3):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.ones(len(f)); 
    if lo: g/=np.sqrt(1+(lo/np.maximum(f,1))**(2*ord9))
    if hi: g/=np.sqrt(1+(f/hi)**(2*ord9))
    return np.fft.irfft(F*g,len(x))
def tom(s,f0,f1=None,d=.2,forma='seno',a=.003,curva=1.0):
    t=tempo(s); k=np.linspace(0,1,len(t))**curva; f=f0*((f1 or f0)/f0)**k; p=2*np.pi*np.cumsum(f)/SR; y=np.sin(p)
    if forma=='quente': y=np.sin(p)+.35*np.sin(2*p)+.18*np.sin(3*p)+.08*np.sin(4*p)
    if forma=='serra': y=sum(np.sin(k9*p)/k9 for k9 in range(1,14))*.6
    if forma=='quadrada': y=sum(np.sin(k9*p)/k9 for k9 in range(1,16,2))*.8
    return y*np.clip(t/a,0,1)*np.exp(-t/d)*.5
def bum(s=.5,f0=150,f1=42,d=.16,clique=.5): x=tom(s,f0,f1,d,'seno',.001,.35)*1.6; c=filtra(R.normal(0,1,n_(.03))*np.exp(-tempo(.03)/.004),400,5000)*clique; x[:len(c)]+=c; return np.tanh(x*1.3)
def rugido(s,f=70,abre=.45,asp=.5,bri=1.0,e=None,sub=1,formas=((520,1.0),(1050,.7),(1900,.35),(3000,.18))):
    """a voz de um monstro: impulsos graves com tremuras, uma boca que abre e fecha, e ar"""
    n=n_(s); t=np.linspace(0,1,n); f=f*(1+.35*np.sin(np.pi*np.clip(t*1.15,0,1))**1.3-.28*t); j=filtra(R.normal(0,1,n),0,28); j/=np.abs(j).max()+1e-9; f=f*(1+.16*j); p=np.cumsum(f)/SR; fase=p%1; g=np.where(fase<.6,np.sin(np.pi*fase/.6)**2,0)-.3; 
    if sub: g*=1+.75*np.sign(np.sin(np.pi*np.floor(p)))*(.6+.4*j)
    g+=asp*R.normal(0,1,n)*(.25+.75*np.maximum(0,g)); G=np.zeros(n); N=2048; H=512; w=np.hanning(N); gg=np.concatenate([np.zeros(N),g,np.zeros(N)]); o=np.zeros(len(gg)); fr=np.fft.rfftfreq(N,1/SR)
    for i in range(0,len(gg)-N,H):
        k=np.clip((i-N/2)/n,0,1); ab=.55+abre*np.sin(np.pi*min(1,k*1.2)); m=.12/(1+(fr/420)**2)
        for ff,a in formas: c=ff*ab; m=m+a*np.exp(-.5*((fr-c)/(c*.2+50))**2)
        m=m*np.where(fr>2500,bri,1); o[i:i+N]+=np.fft.irfft(np.fft.rfft(gg[i:i+N]*w)*m)*w
    o=o[N:N+n]; o/=np.abs(o).max()+1e-9; o=np.tanh(o*3.2); o*=e if e is not None else arco(s,.16,1.0); return o*.7
def inst(l,s,sala9=0,molho=1.0):
    """[(instrumento, midi ou None, quando, força, ganho dB[, dura])...] tocados pela orquestra"""
    F=Fita(n_(s),semente=int(R.integers(1e6)))
    for q in l:
        k,m,t,v,g=q[:5]
        if m is None: F.bate(k,n_(t),v,g,q[5] if len(q)>5 else 0,humano=0)
        else: F.nota(k,n_(t),n_(q[5] if len(q)>5 else s),m,v,g,humano=0)
    a=F.toca(0); o=a[:,0]+a[:,1]; 
    if sala9: ir=sala(sala9,.6,semente=3); N=sf.next_fast_len(len(o)+len(ir)); o=o+sf.irfft(sf.rfft(a[:,2]+a[:,3],N)*sf.rfft(ir.mean(1),N),N)[:len(o)]*1.4*molho
    if all(q[0] in('glock','crotalo','triang','guizos','xilo') for q in l): o=filtra(o,320)
    return apaga(o*2.2,s*.45 if s>.7 else s*.25)
def eco(x,s=1.2,k=.3,t9=None): ir=sala(s,.6,semente=8).mean(1); n=len(x)+n_(min(s*.6,t9 or 9)); N=sf.next_fast_len(len(x)+len(ir)); w=sf.irfft(sf.rfft(x,N)*sf.rfft(ir,N),N)[:n]; o=np.zeros(n); o[:len(x)]=x; return o+w*k*3
def ac(raiz,ints): return [raiz+i for i in ints]
def glis(k,notas,passo,s,v=.75,g=0,sala9=1.6,cresce=0): return inst([(k,m,i*passo,min(1,v+cresce*i/len(notas)),g) for i,m in enumerate(notas)],s,sala9)
def chispas(s,n=10,g=0,lo=84,hi=101): e=[0,2,4,7,9]; return inst([('glock',lo+12*int(R.integers(0,2))+e[int(R.integers(0,5))],float(R.uniform(0,s*.55)),.35+.3*R.random(),g) for _ in range(n)],s,1.4)
def crepita(s,n=30,g=1): x=np.zeros(n_(s)); 
def crep(s,dens=60,g=.5):
    x=np.zeros(n_(s)); 
    for _ in range(int(dens*s)): i=int(R.integers(0,len(x)-400)); m=int(R.integers(20,200)); x[i:i+m]+=R.normal(0,1,m)*np.exp(-np.arange(m)/(m*.25))*R.uniform(.1,1)**2
    return filtra(x,900,9000)*g
E={}   # nome: (nível dB, [variantes])
def ef(nome,nivel,*v): E[nome]=(nivel,list(v))
M=[0,4,7,12]
# ---------- cartões e botões ----------
ef('toque',-27,*[inst([('bloco',None,0,.6,-2,p),('marimba',79+q,0,.45,-6)],.22) for p,q in ((4,0),(5,2))])
ef('carta',-25,junta((ar(.16,lambda k:2600+2600*k,.6,arco(.16,.3)),0,.9),(inst([('kalimba',76,0,.4,-4)],.4),.05,.6)))
ef('nao',-22,inst([('marimba',50,0,.75,2),('marimba',47,.11,.8,2),('fagoteS',50,0,.6,-4),('fagoteS',46,.11,.65,-3)],.5))
ef('certo',-18,glis('glock',ac(79,[0,4,7,12]),.06,1.3,.55,-2),junta((glis('glock',ac(79,[0,4,7,12]),.06,1.3,.5,-3),0,1),(glis('marimba',ac(67,[0,4,7,12]),.06,1.0,.7),0,.7)))
ef('pilar',-19,inst([('carrilhao',67,0,.6,2),('kalimba',67,0,.7,0)],1.5,1.4)); ef('sino',-19,inst([('sinosT',69,0,.8,4),('crotalo',None,0,.6,0)],2.6,2.2)); ef('chave',-20,inst([('glock',84,0,.6,0),('glock',91,.08,.65,0),('triang',None,.08,.4,-2)],1.0,1.2))
ef('encaixa',-19,inst([('bloco',None,0,.8,3,-5),('frameM',None,0,.7,0),('marimba',64,.01,.5,-6)],.3)); ef('fala',-27,*[None]*6)
ef('evolui',-16,junta((glis('harpa',ac(62,[0,3,7,10,12,15,19,22,24,27,31]),.04,2.0,.75,1,1.8,.2),0,1),(inst([('trompete',74,.42,.75,0,.7),('trompa',62,.42,.75,0,.7),('trompa',69,.42,.7,0,.7),('prato',None,.42,.5,-6)],1.9,1.8),0,.8),(chispas(1.4,9,-4),.4,.7)))
ef('poder',-16,junta((glis('harpaF',ac(55,[0,7,12,19,24,31]),.045,1.5,.8,2,1.6),0,.9),(ar(.7,lambda k:300+2600*k,.7,arco(.7,.5)),0,.7),(inst([('gigante',None,0,.75,-2)],1.0,1.4),.02,.6)))
ef('fimPoder',-22,inst([('kalimba',76,0,.6,0),('kalimba',69,.09,.55,0),('kalimba',64,.18,.5,0)],1.0,1.2)); ef('acaba',-22,inst([('kalimba',69,0,.6,0),('kalimba',57,.12,.55,0)],1.0,1.2))
ef('alerta',-21,inst([('bloco',None,0,.8,0,3),('xilo',82,0,.7,2),('xilo',87,.09,.75,2)],.5,.8)); ef('apito',-21,junta((tom(.12,2350,2300,.4,'seno')*(1+.4*np.sin(2*np.pi*38*tempo(.12))),0,.8),(tom(.3,2380,2250,.3,'seno')*(1+.4*np.sin(2*np.pi*38*tempo(.3))),.16,.9),(ar(.4,lambda k:2600,.4,arco(.4,.2)),0,.25)))
ef('portaBoa',-17,junta((glis('glock',ac(72,[0,4,7,12,16]),.045,1.4,.6,0),0,1),(glis('harpaF',ac(60,[0,4,7,12,16]),.045,1.3,.75,1),0,.8),(ar(.5,lambda k:700+3200*k,.7,arco(.5,.3)),0,.5)))
ef('portaMa',-19,junta((inst([('marimba',64,0,.75,2),('marimba',61,.09,.75,2),('marimba',57,.18,.8,3),('fagoteS',45,.18,.7,0)],.9,1.0),0,1),(ar(.3,lambda k:900-500*k,.6,arco(.3,.2)),0,.3)))
ef('p_escudo',-17,junta((glis('carrilhao',ac(67,[0,4,7,12,16,19]),.05,1.8,.7,1),0,1),(ar(.8,lambda k:1800+800*np.sin(k*9),.5,arco(.8,.3)),0,.35)))
ef('p_cura',-18,glis('harpa',ac(69,[0,4,7,12,16,19,24]),.07,2.0,.65,1,2.0)); ef('cura',-20,glis('kalimba',ac(72,[0,7,12]),.055,1.1,.65,1)); ef('p_clone',-19,inst([('nyunga',71,0,.8,2),('nyunga',76,.09,.8,2),('nyunga',81,.18,.85,2),('xequere',None,0,.6,0),('xequere',None,.09,.6,0),('xequere',None,.18,.7,0)],1.0,1.1))
ef('p_soma',-18,glis('balafon',ac(64,[0,4,7,12,16]),.1,1.3,.7,3,1.0,.25)); ef('p_tempo',-18,junta((inst([('claves',None,i*.1,.7,2,(i%2)*3) for i in range(5)],.8,.8),0,1),(inst([('gongo',None,.5,.5,-4,5)],2.2,1.8),0,.6),(tom(.9,900,170,.5,'seno'),.5,.35)))
ef('p_vento',-17,ar(1.5,lambda k:420+1500*np.sin(np.pi*k)**1.2,.55,arco(1.5,.4))*(1+.35*np.sin(np.linspace(0,42,n_(1.5))))); ef('p_gigante',-15,junta((inst([('tuba',38,0,.9,2,.9),('trombone',50,.12,.85,0,.8),('trompa',57,.24,.85,0,.7),('gigante',None,0,.9,1),('gigante',None,.24,.95,2)],1.5,1.5),0,1),(rugido(.9,58,.4,.4),.05,.35)))
ef('p_meteoro',-14,junta((ar(.9,lambda k:3200*(.18**k),.6,sobe(.9,1.2)),0,1.0),(bum(.9,120,30,.3),.86,1.2),(inst([('gigante',None,0,1,4),('prato',None,0,.8,-3)],1.6,1.8),.86,.9),(crep(.8,80,.5)*exp(.8,.3),.9,.8)))
ef('coroa',-13,inst(sum([[('trompete',m+67,t,.85+.1*(i>6),0,d),('trompete',m+63 if m not in(0,5) else m+64,t,.75,-4,d),('trompa',m+55,t,.85,-1,d)] for i,(m,t,d) in enumerate(((0,0,.11),(0,.13,.11),(0,.26,.11),(5,.39,.19),(9,.6,.19),(12,.81,.19),(9,1.02,.11),(12,1.15,.19),(17,1.36,1.0)))],[])+[('caixa',None,t,.7,-2) for t in (0,.13,.26,.39,.6,.81,1.02,1.15)]+[('timbales',45,1.36,.9,2),('choque',None,1.36,.75,-3)],2.8,2.0))
ef('perde',-18,inst([('fagote',57,0,.7,2,.2),('fagote',55,.17,.7,2,.2),('fagote',53,.34,.7,2,.2),('fagote',50,.51,.75,3,.6),('cellosP',38,.51,.7,3),('bomboF',None,.51,.7,0)],1.5,1.4)); ef('grande',-13,junta((bum(.8,130,34,.26),0,1.0),(inst([('gigante',None,0,1,3),('choque',None,.01,.8,-3),('trompa',60,.05,.95,2,.7),('trompa',67,.05,.9,2,.7),('trompete',72,.05,.9,1,.7),('trombone',48,.05,.95,2,.7),('timbales',48,.05,.9,2)],2.0,1.9),0,1),(glis('harpa',ac(72,[0,4,7,12,16,19]),.05,1.4,.7,0),.2,.6)))
ef('vende',-20,inst([('glock',88,0,.6,0),('glock',93,.055,.6,0),('glock',97,.11,.6,0),('guizos',None,.02,.7,2),('triang',None,.14,.4,0)],.9,.9)); 
# ---------- moedas, comida, coisas ----------
ef('moeda',-22,*[inst([('glock',88+q,0,.5,-1),('glock',93+q,.05,.55,0),('crotalo',None,.05,.35,-6,5)],.55,.7) for q in (0,0)]); ef('tlim',-21,inst([('triang',None,0,.6,4,2),('glock',93,0,.5,-2)],.6,.7)); ef('forte',-21,inst([('xilo',79,0,.7,2),('xilo',86,.05,.75,2)],.4,.6)); ef('fraco',-22,inst([('frameM',None,0,.6,2),('marimba',52,0,.5,0),('marimba',49,.07,.45,-1)],.4))
ef('pocao',-21,junta((tom(.09,480,760,.1),0,.7),(tom(.09,560,900,.1),.08,.7),(inst([('glock',84,.12,.5,-2),('glock',91,.19,.5,-2)],.9,1.0),0,.8))); ef('bebe',-20,*[junta(*[(tom(.1,240+60*i+20*v,420+110*i,.07,'quente'),i*.095+R.uniform(0,.01),.8) for i in range(4)],(ar(.42,lambda k:900,.7,arco(.42,.5)),0,.18)) for v in (0,1)])
ef('bolha',-20,*[junta((tom(.11,420+90*v,1150+160*v,.09,'seno',.004,1.6),0,1),(ar(.05,lambda k:3000,.6,arco(.05,.3)),.07,.3)) for v in (0,1,2)]); ef('nham',-19,junta((ar(.07,lambda k:1500,.7,arco(.07,.3)),0,1),(tom(.08,260,420,.06,'quente'),0,.7),(ar(.06,lambda k:1900,.7,arco(.06,.3)),.13,1),(tom(.1,230,150,.08,'quente'),.13,.8))); ef('come2',-20,*[junta(*[(filtra(R.normal(0,1,n_(.06))*exp(.06,.018),500,3800),i*.14+R.uniform(0,.02),.5) for i in range(3)],*[(tom(.05,230+50*i,180,.03,'quente'),i*.14+.01,.5) for i in range(3)]) for v in (0,1)])
ef('come',-19,inst([('kalimba',67,0,.7,1),('kalimba',71,.05,.7,1),('kalimba',74,.1,.7,1),('kalimba',79,.15,.75,1),('xequere',None,0,.5,-3)],.7,.7)); ef('colhe',-21,junta((ar(.13,lambda k:3000-900*k,.7,arco(.13,.25)),0,.8),(inst([('kalimba',72,.04,.6,1),('kalimba',79,.1,.6,1)],.5,.6),0,.8))); ef('obra',-19,inst([('bloco',None,0,.9,3,-7),('bigorna',None,0,.5,-6),('bloco',None,.16,.8,2,-5),('bloco',None,.32,.95,4,-7),('bigorna',None,.32,.55,-5),('frameM',None,.32,.7,0)],.8,.7)); ef('bau',-17,junta((inst([('bloco',None,0,.7,1,-9),('frameM',None,.03,.7,0)],.4),0,.8),(glis('harpa',ac(67,[0,4,7,11,14,19]),.075,1.8,.7,2,1.7),.05,1),(chispas(1.2,8,-5),.25,.8)))
ef('coleira',-15,junta((inst([('bigorna',None,0,.95,4),('triang',None,.02,.7,2),('choque',None,0,.6,-6)],1.4,1.6),0,1),(glis('glock',[79,86,91,98],.03,1.4,.6,0),.04,.8),(crep(.3,120,.6),0,.6)))
# ---------- armas ----------
W9=lambda s,a,b,g=1: ar(s,lambda k:a+(b-a)*np.sin(np.pi*min(1,k*1.25)),.45,arco(s,.35))*g
ef('espada',-17,junta((inst([('bigorna',None,0,.6,-2,7),('triang',None,.0,.6,0,-3),('crotalo',None,.02,.5,-2)],1.2,1.2),0,1),(W9(.28,1800,6500),0,.7))); ef('guarda',-22,junta((W9(.2,3800,1200),0,.8),(inst([('bloco',None,.13,.6,0,-6)],.3),0,.7)))
ef('corte',-19,*[junta((W9(.17,900+250*v,4200-500*v),0,1.1),(inst([('triang',None,.01,.25,-10,6)],.2),0,.5)) for v in (0,1,2)]); ef('corteF',-16,*[junta((W9(.26,600,4600),0,1.2),(W9(.2,300,1500),0,.7),(inst([('bigorna',None,.03,.3,-9,9)],.5,.8),0,.6)) for v in (0,1)])
ef('bate',-17,*[junta((bum(.16,230-20*v,80,.05,1.0),0,.9),(filtra(R.normal(0,1,n_(.08))*exp(.08,.018,.001),500,5500),0,.55),(inst([('cajonA',None,0,.8,0,-1+v)],.25),0,.7)) for v in (0,1,2)]); ef('bateF',-15,*[junta((bum(.3,170,48,.1,1.0),0,1.1),(filtra(R.normal(0,1,n_(.12))*exp(.12,.03,.001),300,4500),0,.6),(inst([('gigante',None,0,.8,0,2),('frameM',None,0,.9,2)],.5,.7),0,.8)) for v in (0,1)])
ef('embate',-16,*[junta((bum(.3,190,52,.09,1.2),0,1),(inst([('bigorna',None,0,.45,-6),('tomB',None,0,.9,2),('cajonG',None,0,.9,1)],.6,.8),0,.9)) for v in (0,1)]); ef('golpe',-16,junta((W9(.12,1500,6000),0,.9),(bum(.2,260,70,.06,1.2),.05,1),(inst([('triang',None,.05,.5,-4,8)],.5,.7),0,.7)))
ef('garra',-18,*[junta(*[(W9(.11,1400+300*i,4600),i*.035,.7) for i in range(3)],(rugido(.16,130,.3,.8,1.2),0,.25)) for v in (0,1)]); ef('garraF',-15,junta(*[(W9(.16,1000+250*i,3800),i*.04,.8) for i in range(3)],(rugido(.3,95,.35,.8),0,.45),(bum(.25,150,50,.08),.08,.8)))
ef('pistola',-15,*[junta((filtra(R.normal(0,1,n_(.22))*exp(.22,.03,.0005),300,9000),0,1.2),(bum(.2,240,60,.05,1),0,.9)) for v in (0,1)]); ef('disparo',-20,*[junta((W9(.14,2400,700),0,.8),(tom(.14,760,240,.07,'quente'),0,.5)) for v in (0,1)]); ef('canhao',-13,*[junta((bum(.8,130,32,.22,1.4),0,1.2),(filtra(R.normal(0,1,n_(.7))*exp(.7,.16,.001),60,2600),0,.9),(inst([('gigante',None,0,1,3,-2)],1.2,1.5),0,.8)) for v in (0,1)])
ef('arco',-18,*[junta((tom(.16,190,150,.05,'serra'),0,.5),(inst([('strum',57,0,.7,0)],.2),0,.5),(W9(.24,2200,5200),.02,.9)) for v in (0,1)]); ef('bume',-18,ar(.5,lambda k:900+500*np.sin(k*30),.45,arco(.5,.4))*(1+.9*np.sin(np.linspace(0,60,n_(.5))))); ef('pesado',-16,*[junta((W9(.3,260,1100),0,1.1),(bum(.35,120,45,.12,.7),.16,1)) for v in (0,1)]); ef('disparoF',-20,W9(.14,2400,700))
ef('tiroM',-23,*[W9(.1,2600,5200) for v in (0,1)]); ef('tiroMc',-17,junta((bum(.3,150,50,.09,1),0,1),(filtra(R.normal(0,1,n_(.2))*exp(.2,.05,.001),100,2500),0,.6))); ef('morreM',-20,*[junta((tom(.12,520,190,.07,'quente'),0,.8),(inst([('bongoM',None,0,.7,3)],.2),0,.8),(ar(.12,lambda k:1800-900*k,.7,arco(.12,.2)),0,.5)) for v in (0,1)])
ef('esquiva',-20,*[W9(.24,600,2300) for v in (0,1)]); ef('empurra',-21,ar(.2,lambda k:420,.6,arco(.2,.3))); ef('dor',-17,*[junta((bum(.2,200,70,.06,.9),0,.9),(rugido(.22,190+30*v,.3,.4,1,arco(.22,.12)),.01,.4),(inst([('frameM',None,0,.9,2)],.3),0,.7)) for v in (0,1)]); ef('pancada',-18,*[junta((bum(.25,140,50,.09,.8),0,1),(inst([('frame',None,0,.9,2,-2)],.6,.9),0,.8)) for v in (0,1)])
ef('parte',-17,*[junta((filtra(R.normal(0,1,n_(.2))*exp(.2,.04,.001),900,8000),0,.6),(inst([('bloco',None,0,.9,2,-3+v),('tronco',None,.01,.8,0,3),('claves',None,.05,.5,-4,-6)],.5,.7),0,.9),(crep(.25,120,.5),.02,.6)) for v in (0,1)]); ef('gigCai',-13,junta((bum(.8,120,32,.24,1.2),0,1.2),(inst([('gigante',None,0,1,3),('tomB',None,.12,.7,0),('prato',None,0,.5,-8)],1.4,1.5),0,.9),(rugido(.6,64,.35,.5),0,.4),(inst([('trompa',60,.12,.8,0,.35),('trompa',67,.12,.8,0,.35),('trompete',72,.22,.85,0,.5)],1.2,1.5),0,.7)))
# ---------- fogo, gelo, raio, água ----------
def chama(s,e): return ar(s,lambda k:520+160*np.sin(k*17),.95,e)*(1+.35*filtra(R.normal(0,1,n_(s)),0,14)*14)+crep(s,55,.35)*np.minimum(1,e*2)
ef('fogo',-16,junta((chama(1.6,arco(1.6,.18)),0,1),(bum(.4,110,45,.14,.3),0,.6))); ef('p_sopro',-14,junta((chama(1.7,arco(1.7,.15)),0,1.1),(rugido(1.5,72,.45,.6,1,arco(1.5,.2)),0,.55),(ar(1.6,lambda k:180,.6,arco(1.6,.2)),0,.8))); ef('labareda',-21,*[chama(.42,arco(.42,.35)) for v in range(4)])
ef('gelo',-19,junta((glis('glock',[91,98,103,96],.045,1.2,.55,0),0,1),(inst([('triang',None,0,.6,1,3),('marktree',None,0,.5,-4,3)],1.2,1.4),0,.7),(crep(.35,60,.6),0,.7))); ef('neve',-22,*[filtra(crep(.24,260,1.0),500,5200)*arco(.24,.3)*1.5 for v in (0,1)]); ef('trovao',-13,junta((filtra(R.normal(0,1,n_(.35))*exp(.35,.05,.0005),200,9000),0,1.3),(filtra(R.normal(0,1,n_(1.9))*exp(1.9,.55,.02),30,340)*(1+.6*np.sin(np.linspace(0,40,n_(1.9)))),.03,2.4),(bum(.9,90,28,.3,0),.02,1.0)))
ef('faiscaE',-19,*[junta((filtra(crep(.2,500,1.2),1500,9000)*exp(.2,.06),0,1),(tom(.12,1700,300,.05,'serra'),0,.35)) for v in (0,1)]); ef('agua',-19,*[junta(*[(tom(.08,420+R.uniform(0,300),900+R.uniform(0,400),.05,'seno',.004,1.5),i*.05+R.uniform(0,.02),.6) for i in range(5)],(filtra(R.normal(0,1,n_(.4))*arco(.4,.12),500,5200),0,.35)) for v in (0,1)]); ef('onda',-16,junta((ar(1.4,lambda k:380+500*np.sin(np.pi*k),.8,arco(1.4,.45)),0,1.2),(ar(1.0,lambda k:2600,.7,arco(1.0,.4)),.45,.45)))
ef('bum',-13,*[junta((bum(.8,125,30,.24,1.2),0,1.2),(filtra(R.normal(0,1,n_(.9))*exp(.9,.2,.002),50,2400),0,.8),(crep(.7,90,.6)*exp(.7,.3),.08,.8)) for v in (0,1)]); ef('estrelaCai',-17,junta((tom(.35,1800,240,.3,'quente'),0,.35),(ar(.35,lambda k:4200*(.12**k),.5,sobe(.35,1)),0,.7),(bum(.35,170,50,.1,1),.32,1),(chispas(.6,6,-3),.33,.7)))
# ---------- monstros e bichos ----------
ef('ruge',-14,rugido(1.25,78,.5,.5),rugido(1.15,68,.55,.55)); ef('rugeD',-12.5,junta((rugido(1.7,56,.55,.5,1.1),0,1),(rugido(1.5,84,.5,.7,1.2),.03,.6),(ar(1.6,lambda k:240,.7,arco(1.6,.2)),0,.6)),junta((rugido(1.5,62,.6,.5,1.1),0,1),(rugido(1.35,95,.5,.7,1.2),.03,.6))); ef('prepara',-19,rugido(.45,92,.25,.4,.8,sobe(.45,1.2)*np.minimum(1,np.linspace(12,0,n_(.45)))))
ef('pisada',-17,*[junta((bum(.4,85,34,.13,.6),0,1.2),(filtra(R.normal(0,1,n_(.2))*exp(.2,.05,.002),40,500),0,1.0)) for v in (0,1)]); ef('aterra',-15,junta((bum(.5,110,34,.16,.8),0,1.2),(ar(.5,lambda k:700-350*k,.9,arco(.5,.1)),0,.7),(inst([('frame',None,0,.9,2,-4)],.8,1.0),0,.7))); ef('voo',-17,*[junta((W9(.5,240,900),0,1.2),(W9(.4,900,2400),.05,.5)) for v in (0,1)]); ef('asa',-22,*[W9(.34,150+20*v,520,1.2) for v in (0,1,2)])
def bale(s,f,trem,fm): t=tempo(s); g=f*(1+.05*np.sin(2*np.pi*trem*t)); p=np.cumsum(g)/SR; x=np.where(p%1<.35,1,-.4)*(1+.5*np.sign(np.sin(2*np.pi*trem*t))); F=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); m=sum(a*np.exp(-.5*((fr-c)/(c*.16))**2) for c,a in fm); y=np.fft.irfft(F*m,len(x)); return y/np.abs(y).max()*arco(s,.12)*.6
ef('cabra',-19,bale(.62,310,9.5,((700,1),(1500,.8),(2700,.4))),bale(.5,350,10.5,((760,1),(1600,.8),(2700,.4)))); ef('vaca',-18,rugido(1.1,118,.25,.12,.3,arco(1.1,.25),0,((380,1),(720,.6),(2300,.12)))); ef('galinha',-21,junta(*[(bale(.07,520+60*i,1,((1000,1),(2300,.7))),i*.12,.7) for i in range(3)],(bale(.22,760,1,((1200,1),(2500,.8))),.4,1)))
ef('portal',-15,junta((ar(1.2,lambda k:260+2400*k**1.5,.45,arco(1.2,.6)),0,1),(tom(1.1,110,520,.9,'quente',.05),0,.45),(glis('harpa',ac(57,[0,7,12,16,19,24,28,31]),.08,1.9,.7,0,2.2),.1,.8),(inst([('gongo',None,0,.5,-6,3)],1.8,2.0),0,.6))); ef('brecha',-15,junta((crep(.5,160,.8),0,.8),(ar(.8,lambda k:3400*(.2**k),.6,arco(.8,.15)),0,1),(glis('carrilhao',ac(57,[0,7,12,19,24]),.06,1.9,.75,2,2.0),.05,1),(bum(.5,140,40,.15,.8),0,.9)))
ef('passoE',-27,*[inst([('cajonA' if v%2 else 'frameM',None,0,.35,0,-4+v),('maraca',None,0,.3,-4)],.12) for v in range(4)]); ef('passo',-30,*[junta((filtra(crep(.09,260,1),400,4200)*arco(.09,.25),0,1),(tom(.06,130,70,.02),0,.5)) for v in range(4)])
# a voz das conversas: sílabas pequeninas, cada pessoa com a sua altura
def silaba(v,s=.085,f=220):
    t=tempo(s); p=np.cumsum(f*(1.06-.12*t/s)*np.ones(len(t)))/SR; g=np.where(p%1<.42,np.sin(np.pi*(p%1)/.42)**2,0)-.2; NF=max(8192,2*len(g)); F=np.fft.rfft(g,NF); fr=np.fft.rfftfreq(NF,1/SR); fm={'a':(730,1200,2500),'e':(480,1850,2550),'i':(310,2200,2950),'o':(500,900,2500),'u':(340,780,2400),'ã':(650,1100,2400)}[v]; m=sum(a*np.exp(-.5*((fr-c)/(c*.09+45))**2) for c,a in zip(fm,(1,.6,.25)))+.04; y=np.fft.irfft(F*m,NF)[:len(t)]; y/=np.abs(y).max(); return y*np.minimum(1,t/.008)*np.minimum(1,(s-t)/.03)*.5
E['fala']=(-25,[silaba(v) for v in 'aeiouã'])
if __name__=='__main__':
    MIN={'fala':.1}; fita=[np.zeros(n_(.15))]; m=np.zeros(n_(.1)); m[:220]=np.sin(2*np.pi*2000*np.arange(220)/SR)*np.hanning(220)*.9; fita.append(m); pos=.25; T={}
    for nome,(nivel,vs) in E.items():
        T[nome]=[]
        for x in vs:
            x=np.asarray(x,float); p=np.abs(x).max(); k=len(x); 
            while k>400 and np.abs(x[k-200:k]).max()<p*.004: k-=200
            x=x[:k].copy(); f=min(n_(.02),k//5); x[-f:]*=np.linspace(1,0,f)
            # força percebida: a parte mais forte (100 ms)
            F=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); w=np.sqrt(1/(1+(90/np.maximum(fr,1))**4))*(1+.58*np.clip((fr-1000)/2000,0,1)); y=np.fft.irfft(F*w,len(x)); b=max(1,min(len(y),n_(.1))); c=np.convolve(y**2,np.ones(b)/n_(.1),'same').max(); g=db(nivel+7)/np.sqrt(c+1e-12); x*=g; mx=np.abs(x).max(); 
            if mx>.9: x=np.tanh(x/mx*1.5)/np.tanh(1.5)*.9
            fita.append(x); T[nome].append([round(pos,4),round(len(x)/SR,3)]); pos+=len(x)/SR; z=n_(.045); fita.append(np.zeros(z)); pos+=z/SR
    o=np.concatenate(fita+[np.zeros(n_(.2))]); os.makedirs('efeitos',exist_ok=True); o.astype(np.float32).tofile('efeitos/e.f32'); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','efeitos/e.f32','-c:a','libmp3lame','-b:a','80k','-compression_level','0','efeitos/efeitos.mp3'],check=True); os.remove('efeitos/e.f32'); json.dump(T,open('efeitos/efeitos.json','w'),separators=(',',':')); print(len(T),'efeitos',sum(len(v) for v in T.values()),'variantes','%.1f s'%(len(o)/SR),'%.0f KB'%(os.path.getsize('efeitos/efeitos.mp3')/1024),lufs('efeitos/efeitos.mp3'))
    l=[(n,round(max(d for _,d in v),2)) for n,v in T.items()]; print('mais compridos',sorted(l,key=lambda x:-x[1])[:12])
