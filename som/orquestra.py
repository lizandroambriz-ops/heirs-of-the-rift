# A orquestra: notas -> acontecimentos -> anel de som. Tudo em quadros a 44100
import numpy as np, json, struct, subprocess, os, scipy.fft as sf
SR=44100; AQUI=os.environ.get('SOM_DIR',os.path.expanduser('~/som'))+'/obra/'; B=json.load(open(AQUI+'banco.json')); EV=struct.Struct('<qii3d7fi')
MODOS={'dorico':[0,2,3,5,7,9,10],'eolio':[0,2,3,5,7,8,10],'maior':[0,2,4,5,7,9,11],'lidio':[0,2,4,6,7,9,11],'mixo':[0,2,4,5,7,9,10],'harm':[0,2,3,5,7,8,11]}
#      ganho dB, lado, reverberação, ataque s, saída s, segura, largura
I={ 'violinos':(-3,-.35,.34,.07,.32,1,1), 'violinosT':(-7,-.35,.34,.12,.4,1,1), 'violinosS':(-2,-.35,.26,0,.18,0,1), 'violinosP':(-3,-.35,.3,0,.3,0,1), 'violas':(-5,.12,.34,.08,.34,1,1), 'violasS':(-3,.14,.26,0,.18,0,1), 'cellos':(-3,.32,.3,.07,.32,1,1), 'cellosS':(-2,.3,.24,0,.18,0,1), 'cellosP':(-2,.3,.26,0,.4,0,1),
 'baixoA':(-3,.2,.2,.06,.3,1,.6), 'baixoP':(-1,.05,.16,0,.35,0,.5), 'violino':(0,-.12,.36,.03,.22,1,.7), 'harpa':(-3,-.5,.34,0,1.2,0,.9), 'harpaF':(-3,-.45,.32,0,1.0,0,.9), 'strum':(-5,.35,.24,0,.5,0,.8),
 'trompa':(0,-.2,.4,.02,.25,1,.8), 'trompaS':(0,-.2,.36,0,.25,0,.8), 'trompete':(-2,.25,.34,.01,.18,1,.7), 'trompeteS':(-2,.25,.3,0,.2,0,.7), 'trombone':(-1,.35,.32,.02,.22,1,.8), 'tromboneS':(-1,.35,.3,0,.2,0,.8), 'tuba':(-2,.15,.24,.02,.22,1,.6), 'tubaS':(-1,.15,.22,0,.2,0,.6),
 'flauta':(-1,.12,.38,.03,.2,1,.7), 'flautaS':(-2,.12,.3,0,.15,0,.7), 'oboe':(-1,.05,.34,.02,.18,1,.7), 'clarinete':(-1,-.08,.32,.02,.18,1,.7), 'fagote':(-2,.22,.28,.02,.18,1,.7), 'fagoteS':(-2,.22,.24,0,.15,0,.7), 'piccolo':(-6,.2,.36,.02,.15,1,.6),
 'glock':(-7,.4,.4,0,1.4,0,.9), 'xilo':(-6,.36,.26,0,.4,0,.9), 'marimba':(-1,.28,.24,0,.7,0,.9), 'balafon':(-2,.42,.22,0,.5,0,.9), 'balafonD':(-2,.42,.22,0,.5,0,.9), 'vibra':(-4,.38,.36,0,1.4,0,.9), 'sinosT':(-6,-.3,.44,0,2.5,0,.9), 'carrilhao':(-4,.25,.4,0,1.6,0,.9),
 'kalimba':(0,-.1,.28,0,1.0,0,1), 'kalimbaQ':(-1,.3,.28,0,1.0,0,1), 'nyunga':(-2,.34,.26,0,1.0,0,1), 'mbira':(-2,-.34,.26,0,1.0,0,1), 'copos':(-9,-.2,.45,.3,.8,1,1), 'flautaB':(-1,.1,.36,.03,.16,1,.6), 'flautim':(-3,.1,.36,.02,.15,1,.6), 'ocarina':(-1,-.05,.38,.03,.16,1,.6), 'tenorB':(-1,.1,.36,.03,.18,1,.6), 'timbales':(-1,.1,.32,0,.9,0,.8) }
P={ 'bombo':(0,0,.2),'bomboF':(-4,0,.2),'gigante':(1,-.1,.3),'giganteP':(-1,.12,.26),'giganteM':(-2,.1,.24),'tenor':(-2,-.25,.24),'tenorA':(-3,.25,.24),'caixa':(-4,.08,.24),'caixaF':(-8,.08,.22),'aro':(-7,.1,.2),'congaA':(-3,-.3,.18),'congaM':(-3,-.2,.18),'congaB':(-2,-.12,.18),'congaT':(-6,-.3,.18),'bongoA':(-6,.35,.18),'bongoB':(-6,.3,.18),'bongoM':(-9,.35,.18),'darbA':(-4,.24,.2),'darbB':(-5,.24,.2),'frame':(-2,.05,.26),'framP':(-4,.1,.24),'frameP':(-4,.1,.24),'frameM':(-6,.1,.2),'tomA':(-3,-.3,.26),'tomB':(-2,.3,.26),
 'xequere':(-9,.45,.16),'maraca':(-12,-.45,.16),'shaker':(-12,.4,.14),'cabasa':(-11,-.4,.16),'cabasaR':(-13,-.4,.16),'pandeireta':(-11,.4,.2),'pandeiretaS':(-13,.4,.2),'palmas':(-7,.12,.26),'claves':(-10,-.35,.28),'bloco':(-10,.3,.28),'agogoA':(-10,.42,.24),'agogoB':(-10,.42,.24),'cajonG':(-3,0,.16),'cajonA':(-5,.05,.16),'tronco':(-5,-.3,.24),'guizos':(-13,.3,.3),'bigorna':(-9,-.2,.34),'triang':(-14,.4,.36),'triangM':(-15,.4,.3),'crotalo':(-13,-.4,.4),
 'prato':(-7,.2,.34),'pratoC2':(-7,-.1,.34),'pratoC4':(-7,-.1,.34),'choque':(-6,0,.34),'gongo':(-6,-.1,.4),'marktree':(-13,.3,.4),'arvoreS':(-13,-.3,.4),'rufo':(-3,.1,.3),'bomboR':(-3,0,.3),'mar':(-14,0,.2) }
def db(x): return 10**(x/20)
class Fita:
    """um anel de som com L quadros"""
    def __init__(s,L,semente=1): s.L=int(L); s.ev=[]; s.papel=''; s.pp=[]; s.notas=[]; s.r=np.random.default_rng(semente); s.rr={}
    def som(s,k,am,t,dura,passo,g,lado,envio,ata,sol,laco,larg,brilho=0):
        a=np.clip(lado,-1,1); gl=g*np.cos((a+1)*np.pi/4)*1.4142; gr=g*np.sin((a+1)*np.pi/4)*1.4142
        s.pp.append(s.papel); s.ev.append(EV.pack(am['p'],am['n'],int(laco),passo,float(t),float(dura),float(gl),float(gr),float(envio),float(max(1,ata*SR)),float(max(60,sol*SR)),float(brilho),float(larg),0))
    def nota(s,inst,t,dura,midi,vel=.8,mais=0,lado=0,solta=None,humano=.005):
        l=B[inst]; g,la,en,at,so,seg,lg=I[inst]; nc=max(x['c'] for x in l)+1; c=min(nc-1,int(vel*nc*.999)); c1=[x for x in l if x['c']==c] or l; d=min(abs(x['m']-midi) for x in c1)
        if d>4.5: c1=l; d=min(abs(x['m']-midi) for x in l)
        q=[x for x in c1 if abs(x['m']-midi)<d+.6]; k=(inst,round(midi)); s.rr[k]=s.rr.get(k,-1)+1; am=q[s.rr[k]%len(q)]; s.notas.append((s.papel,inst,t,dura,midi,vel)); passo=2**((midi-am['m'])/12); v=db(g+mais+(vel-.8)*22+s.r.normal(0,.5)); tt=t+s.r.normal(0,humano)*SR
        s.som(inst,am,tt,max(dura,0.03*SR) if seg else max(dura,.12*SR),passo,.05/am['f']*v,la+lado,en,at,solta if solta is not None else so,seg,lg)
    def bate(s,inst,t,vel=.8,mais=0,afina=0,humano=.004):
        l=B['p.'+inst]; g,la,en=P[inst]; k=s.rr.get(inst,-1)+1; s.rr[inst]=k; am=l[k%len(l)]; s.som(inst,am,t+s.r.normal(0,humano)*SR,am['n'],2**((afina+s.r.normal(0,.12))/12),.05/am['f']*db(g+mais+(vel-.8)*20+s.r.normal(0,.7)),la,en,0.0005,.05,0,.9)
    def toca(s,anel=1,papel=None):
        f=AQUI+f'_ev{os.getpid()}.bin'; o=AQUI+f'_o{os.getpid()}.f32'; open(f,'wb').write(b''.join(x for x,p in zip(s.ev,s.pp) if papel is None or p==papel)); subprocess.run([AQUI+'toca',AQUI+'banco.f32',f,str(s.L),o,str(anel)],check=True); a=np.fromfile(o,np.float32).reshape(-1,4); os.remove(f); os.remove(o); return a
def sala(tempo=2.2,brilho=.5,semente=5,antes=.018):
    """uma sala de concerto a fingir: primeiras reflexões e uma cauda que perde agudos"""
    r=np.random.default_rng(semente); n=int(SR*(tempo*1.15+.1)); t=np.arange(n)/SR; o=np.zeros((n,2)); 
    for c in range(2):
        x=r.normal(0,1,n); F=np.fft.rfft(x); f=np.fft.rfftfreq(n,1/SR); y=np.zeros(n)
        for lo,hi,k in ((60,300,1.12),(300,1200,1),(1200,3500,.78),(3500,7500,.42+.2*brilho),(7500,14000,.2+.15*brilho)):
            m=np.clip((f-lo*.8)/(lo*.4),0,1)*np.clip((hi*1.2-f)/(hi*.4),0,1); y+=np.fft.irfft(F*m,n)*np.exp(-6.9*t/(tempo*k))*(1 if hi<4000 else .5+.5*brilho)
        y*=np.clip((t-antes)/.03,0,1)
        for i in range(9): j=int(SR*(antes*.6+r.uniform(.004,.07))); y[j]+=r.choice([-1,1])*r.uniform(4,9)*(1-i/12)
        o[:,c]=y
    return o/np.sqrt((o**2).sum(0))
def mistura(a,ir,molhado=1.0,anel=1):
    L=len(a); d=a[:,:2].astype(np.float64); e=a[:,2:].astype(np.float64); N=L if anel else L+len(ir); 
    if anel and len(ir)>L: q=np.zeros((L,2)); [np.add(q[:len(ir[i:i+L])],ir[i:i+L],out=q[:len(ir[i:i+L])]) for i in range(0,len(ir),L)]; ir=q
    o=np.zeros((L,2)); f=np.fft.rfftfreq(N,1/SR); hp=1/(1+(32/np.maximum(f,1e-3))**4)
    for c in range(2): o[:,c]=sf.irfft((sf.rfft(d[:,c],N)+sf.rfft(e[:,c],N)*sf.rfft(ir[:,c],N)*molhado)*hp*(1+.95*np.clip((f-1200)/4000,0,1))*(1-.22*np.clip((160-f)/90,0,1))*(1-.2*np.exp(-.5*(np.log2(np.maximum(f,1)/390)/.7)**2)),N)[:L]
    return o.astype(np.float32)
def lufs(w): 
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',w,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; i=r.rfind('Summary'); q=r[i:]; import re; return float(re.search(r'I:\s+(-?[\d.]+|-inf)',q)[1]),float(re.search(r'Peak:\s+(-?[\d.]+|-inf)',q)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',q)[1])
def ganhoPara(o,alvo):
    """força média medida por blocos, sem contar os silêncios"""
    F=np.fft.rfft(o,axis=0); f=np.fft.rfftfreq(len(o),1/SR)[:,None]; w=np.sqrt(1/(1+(60/np.maximum(f,1))**4))*(1+.58*np.clip((f-1000)/2000,0,1)); y=np.fft.irfft(F*w,len(o),axis=0); n=int(.4*SR); k=len(y)//n; e=(y[:k*n]**2).reshape(k,n,2).mean(1).sum(1); e=e[e>e.max()*1e-3]; L=-.691+10*np.log10(e.mean()+1e-12); return db(alvo-L)
def limita(o,ganho,anel=1):
    p=AQUI+f'_l{os.getpid()}'; o.astype(np.float32).tofile(p+'a'); subprocess.run([AQUI+'limita',p+'a',str(len(o)),p+'b',str(ganho),str(anel)],check=True); a=np.fromfile(p+'b',np.float32).reshape(-1,2); os.remove(p+'a'); os.remove(p+'b'); return a
def grava(o,nome,kb=96,antes=.1,depois=.3,mono=0,sr=44100):
    """em anel: junta um bocadinho do fim antes e um bocadinho do começo depois, e o ponto de volta fica dentro do som"""
    if antes: o=np.concatenate([o[-int(antes*SR):],o,o[:int(depois*SR)]])
    o.astype(np.float32).tofile(nome+'.f32'); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i',nome+'.f32']+(['-ac','1'] if mono else [])+['-ar',str(sr),'-c:a','libmp3lame','-b:a',f'{kb}k','-compression_level','0',nome+'.mp3'],check=True); os.remove(nome+'.f32')
