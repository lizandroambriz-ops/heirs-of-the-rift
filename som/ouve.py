# «Ouve» uma música sem ouvidos: força de cada papel, choques entre notas, equilíbrio de graves e agudos. python3 ouve.py nome...
import sys, numpy as np
from orquestra import *; from teoria import *; import temas
def forca9(o): F=np.fft.rfft(o,axis=0); f=np.fft.rfftfreq(len(o),1/SR)[:,None]; w=np.sqrt(1/(1+(60/np.maximum(f,1))**4))*(1+.58*np.clip((f-1000)/2000,0,1)); y=np.fft.irfft(F*w,len(o),axis=0); return y
N='C C# D D# E F F# G G# A A# B'.split()
for nome in sys.argv[1:] or list(temas.MUS):
    F,L,(hA,hB)=temas.faz(nome,so='analisa'); raiz,bpm,comp,modo=temas.T[nome]; e=30/bpm*SR; ps=temas.MUS[nome]['partes']; ns=[len(temas.m(temas.A[nome] if p['mel']=='A' else temas.BB[nome])) for p in ps]; cortes=np.cumsum([0]+ns)*e
    nm=lambda d:N[midi(raiz,modo,d)%12]+('m' if midi(raiz,modo,d+2)-midi(raiz,modo,d)==3 else ''); print(f'== {nome}  A: {" ".join(nm(d) for d in hA)}   B: {" ".join(nm(d) for d in hB)}')
    # choques: notas longas a menos de um meio-tom (ou 13) ao mesmo tempo, fora de passagens curtas
    nt=[x for x in F.notas if x[3]>0]; ch={}
    c=[x for x in nt if x[0]=='canto']; o=[x for x in nt if x[0] in('cordas','baixo','contra','terca','arpejo')]
    ts=np.array([x[2] for x in o]); 
    for x in c:
        if x[3]<e*1.6: continue
        for k in np.nonzero((ts<x[2]+x[3]*.6)&(ts>x[2]-e*comp))[0]:
            y=o[k]; so=min(x[2]+x[3],y[2]+y[3])-max(x[2],y[2]); d=abs(round(x[4])-round(y[4]))
            if so>e*1.2 and d in(1,13): ch.setdefault((y[0],N[round(x[4])%12]+'/'+N[round(y[4])%12]),0); ch[(y[0],N[round(x[4])%12]+'/'+N[round(y[4])%12])]+=1
    print('   choques:',ch if ch else 'nenhum')
    a,L=temas.faz(nome); f=np.fft.rfftfreq(L,1/SR); X=(np.abs(np.fft.rfft(a[:,:2],axis=0))**2).sum(1); t=X.sum(); print('   bandas % ',' '.join(f'{n}:{100*X[(f>=lo)&(f<hi)].sum()/t:.1f}' for n,lo,hi in (('<80',0,80),('80-250',80,250),('250-800',250,800),('800-2.5k',800,2500),('2.5-6k',2500,6000),('6k+',6000,22050))),flush=True)
