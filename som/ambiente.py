# O som de cada lugar: pássaros, mar, vento, lava... Anéis de uns 24 segundos, em estéreo. python3 ambiente.py
import numpy as np, os, sys, scipy.fft as sf
from orquestra import *; import efeitos as X
from efeitos import n_, tempo, filtra, arco, tom, junta, crep, bum, inst, chispas, rugido
R=np.random.default_rng(5); S=24.0; L=sf.next_fast_len(n_(S),real=True)
def vento(lo,hi,anda=.12,forca9=.5,sem=0):
    """ruído em anel, com a banda a respirar devagar; esquerda e direita um pouco diferentes"""
    r=np.random.default_rng(100+sem); o=np.zeros((L,2)); f=np.fft.rfftfreq(L,1/SR); t=np.arange(L)/L
    base=r.normal(0,1,L)
    for c in range(2):
        x=base*.6+r.normal(0,1,L)*.8; F=np.fft.rfft(x); 
        for i in range(4):
            c0=lo*(hi/lo)**((i+.5)/4); g=np.exp(-.5*(np.log2(np.maximum(f,1)/c0)/.42)**2); y=np.fft.irfft(F*g,L); y/=np.sqrt((y**2).mean())+1e-9; k=1+int(r.integers(1,4)); m=.55+forca9*np.sin(2*np.pi*(k*t+r.random()))*.5+forca9*.35*np.sin(2*np.pi*((k+2+i)*t+r.random())); o[:,c]+=y*np.maximum(.05,m)*(.9**i)/(1+i*.35)
    return o*.06
def poe(o,x,q,g=1,lado=0,longe=0):
    a=np.array(x,float); i=n_(q)%L; ix=(i+np.arange(len(a)))%L; gl=np.cos((lado+1)*np.pi/4)*1.414; gr=np.sin((lado+1)*np.pi/4)*1.414; np.add.at(o[:,0],ix,a*g*gl); np.add.at(o[:,1],ix,a*g*gr); 
    if longe: np.add.at(E[:,0],ix,a*g*gl*longe); np.add.at(E[:,1],ix,a*g*gr*longe)
E=np.zeros((L,2))
def acaba(nome,o,alvo,s9=1.8,kb=64):
    global E; ir=sala(s9,.5,semente=21); f=lambda a,c:sf.irfft(sf.rfft(a[:,c],L)*sf.rfft(ir[:,c],L),L); o=o+np.stack([f(E,0),f(E,1)],1); E=np.zeros((L,2)); o=limita(o,ganhoPara(o,alvo)); grava(o,'ambiente/'+nome,kb,sr=32000); print(nome,'%.0f KB'%(os.path.getsize(f'ambiente/{nome}.mp3')/1024),lufs(f'ambiente/{nome}.mp3'),flush=True)
def passaro(tipo):
    r=R
    if tipo==0: # trinado
        f=r.uniform(3200,4200); n=int(r.integers(4,9)); return junta(*[(tom(.055,f*(1+.05*r.random()),f*1.28,.05,'seno',.006),i*.075,.8) for i in range(n)])
    if tipo==1: # assobio que desce
        f=r.uniform(2600,3400); return junta((tom(.22,f*1.25,f,.3,'seno',.02),0,.8),(tom(.3,f*1.05,f*.8,.3,'seno',.02),.28,.8))
    if tipo==2: # duas notas
        f=r.uniform(1900,2500); return junta((tom(.16,f,f*1.02,.3,'seno',.02),0,.8),(tom(.24,f*.8,f*.78,.3,'seno',.02),.2,.8))
    t=tempo(.5); f=r.uniform(3600,4600); p=2*np.pi*np.cumsum(f*(1+.12*np.sin(2*np.pi*22*t)))/SR; return np.sin(p)*arco(.5,.3)*.35
def grilo(s=1.4,f=4300,rit=28): t=tempo(s); return np.sin(2*np.pi*f*t)*np.maximum(0,np.sin(2*np.pi*rit*t))**3*arco(s,.4)*.3
def ra(): f=R.uniform(260,420); t=tempo(.24); p=np.cumsum(f*(1+.5*t/.24))/SR; return filtra(np.where(p%1<.3,1,-.3)*np.maximum(0,np.sin(2*np.pi*34*t))**.6*arco(.24,.35),200,1800)*.5
def gaivota(): f=R.uniform(1150,1500); return junta(*[(filtra(tom(.32,f*1.3,f*.86,.5,'serra',.04,.8),700,5200),i*.36,.5*(1-.15*i)) for i in range(int(R.integers(2,5)))])
def ondas(o,g=1,n=5,sem=0):
    r=np.random.default_rng(40+sem)
    for i in range(n):
        d=float(r.uniform(4.4,6.2)); a=X.ar(d,lambda k:330+620*np.sin(np.pi*min(1,k*1.15))**2,.95,arco(d,.42)); b=X.ar(d*.8,lambda k:2600+1500*k,.85,arco(d*.8,.35)); q=i*S/n+r.uniform(-.5,.5); la=float(r.uniform(-.6,.6)); poe(o,a,q,1.0*g,la); poe(o,b,q+d*.3,.4*g,-la*.5)
def pinga(): f=R.uniform(900,1700); return tom(.1,f,f*1.7,.05,'seno',.002,1.4)*.7
def pinta():
    os.makedirs('ambiente',exist_ok=True); quer=sys.argv[1:]
    def sim(n): return not quer or n in quer
    if sim('vila'):
        o=vento(180,900,forca9=.4)*.55; ondas(o,.22,4)
        for i in range(17): poe(o,passaro(int(R.integers(0,4))),R.uniform(0,S),R.uniform(.12,.4),R.uniform(-.9,.9),.35)
        acaba('vila',o,-33)
    if sim('voo'): o=vento(140,1100,forca9=.7,sem=3)*1.2+vento(1200,4200,forca9=.8,sem=4)*.35; acaba('voo',o,-30)
    if sim('mar'):
        o=vento(300,1200,forca9=.4,sem=5)*.3; ondas(o,.8,5,1); [poe(o,gaivota(),R.uniform(0,S),R.uniform(.06,.16),R.uniform(-.8,.8),.4) for _ in range(5)]; acaba('mar',o,-29)
    if sim('raizes'):
        o=vento(160,700,forca9=.3,sem=6)*.4
        for i in range(12): poe(o,passaro(int(R.integers(0,4))),R.uniform(0,S),R.uniform(.08,.3),R.uniform(-1,1),.6)
        for i in range(9): poe(o,ra(),R.uniform(0,S),R.uniform(.12,.3),R.uniform(-1,1),.4)
        for i in range(10): poe(o,grilo(R.uniform(1,2),R.uniform(3900,4900),R.uniform(22,34)),i*S/10+R.uniform(0,1),.12,(-1)**i*.7,.1)
        [poe(o,pinga(),R.uniform(0,S),.2,R.uniform(-.8,.8),1.2) for _ in range(9)]; acaba('raizes',o,-31,2.4)
    if sim('gelo'):
        o=vento(260,1500,forca9=1.0,sem=7)*1.1
        for k in range(3): d=6.0; poe(o,X.ar(d,lambda q:700+380*np.sin(q*5+k)+160*np.sin(q*13),.1,arco(d,.5)),k*8+R.uniform(0,2),.5,(-1)**k*.6,.4)
        for _ in range(5): poe(o,chispas(1.2,4,-8,96,103),R.uniform(0,S),.35,R.uniform(-.8,.8),.5)
        acaba('gelo',o,-30,3.4)
    if sim('fogo'):
        o=vento(50,260,forca9=.7,sem=8)*1.8+vento(400,1100,forca9=.8,sem=9)*.35; c=np.stack([crep(L/SR,26,.32)[:L],crep(L/SR,26,.32)[:L]],1); o[:len(c)]+=c
        for _ in range(26): f=R.uniform(70,170); poe(o,tom(.22,f,f*1.9,.12,'quente',.02,1.6),R.uniform(0,S),R.uniform(.2,.6),R.uniform(-.8,.8),.3)
        acaba('fogo',o,-29,2.0)
    if sim('final'):
        o=vento(60,340,forca9=.8,sem=10)*1.6+vento(500,1400,forca9=1.0,sem=11)*.35
        for q,n in ((2,41),(9.5,38),(17,43)): poe(o,inst([('sinosT',n+24,0,.4,-4)],5,3.5),q,.35,R.uniform(-.5,.5),.8)
        for _ in range(6): poe(o,pinga(),R.uniform(0,S),.16,R.uniform(-.8,.8),1.6)
        acaba('final',o,-31,3.6)
    if sim('tempestade'):
        o=vento(180,800,forca9=.9,sem=12)*1.1; r=np.random.default_rng(9)
        for c in range(2): h=np.zeros(L); i=r.integers(0,L,int(S*900)); np.add.at(h,i,r.normal(0,1,len(i))*r.random(len(i))**2); o[:,c]+=filtra(h,1500,9500)*.55
        for q in (3.0,13.5,19.5): x=filtra(R.normal(0,1,n_(4.2))*X.exp(4.2,1.3,.25),30,230)*(1+.5*np.sin(np.linspace(0,46,n_(4.2)))); poe(o,x,q,1.5,R.uniform(-.6,.6),.5)
        acaba('tempestade',o,-28,2.6)
    if sim('coracao'):
        o=vento(45,200,forca9=.6,sem=13)*1.3; n=22
        for i in range(n): poe(o,bum(.5,70,38,.13,0),i*S/n,1.3,0,.3); poe(o,bum(.4,62,36,.1,0),i*S/n+.24,.9,0,.3)
        for _ in range(7): poe(o,chispas(1.4,3,-10,84,91),R.uniform(0,S),.4,R.uniform(-.9,.9),.9)
        acaba('coracao',o,-31,3.4)
    if sim('noite'):
        o=vento(150,600,forca9=.4,sem=14)*.5
        for i in range(14): poe(o,grilo(R.uniform(1,2.2),R.uniform(3800,4700),R.uniform(20,32)),i*S/14+R.uniform(0,1),.2,(-1)**i*.75,.15)
        acaba('noite',o,-34)
    if sim('povo'):
        # uma multidão contente (Coliseu): muitas vozes ao longe
        o=np.zeros((L,2)); r=np.random.default_rng(3)
        for i in range(420): v='aeiouã'[int(r.integers(0,6))]; f=float(r.uniform(110,330)); poe(o,X.silaba(v,float(r.uniform(.16,.4)),f),r.uniform(0,S),r.uniform(.03,.1),r.uniform(-1,1),.35)
        for i in range(60): poe(o,inst([('palmas',None,0,.5,0)],.3),r.uniform(0,S),r.uniform(.03,.09),r.uniform(-1,1),.35)
        acaba('povo',o,-31,2.2)
    if sim('ruinas'):
        o=vento(70,420,forca9=.9,sem=15)*1.2; [poe(o,pinga(),R.uniform(0,S),R.uniform(.15,.35),R.uniform(-.9,.9),1.8) for _ in range(13)]
        for _ in range(4): poe(o,inst([('copos',int(R.choice([75,78,82])),0,.4,-6,3.5)],4.5,3.0),R.uniform(0,S),.35,R.uniform(-.7,.7),.6)
        acaba('ruinas',o,-32,3.6)
if __name__=='__main__': pinta()
