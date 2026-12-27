# corrige a oitava (os nomes usam C3 = dó central, menos a harpa e o violino a solo) e mede quanto cada amostra está desafinada
import json, re, numpy as np
B=json.load(open('banco.json')); D=np.memmap('banco.f32',np.float32,'r').reshape(-1,2); SR=44100; NOTAS={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
TIMB={'1':41.7,'2':46.76,'3':49.54,'4':52.42,'5':54.47}; r={}
for k,l in B.items():
    if k.startswith('p.'): continue
    ds=[]
    for s in l:
        if k=='timbales': s['m']=TIMB[s['a'][7]]; continue
        n,x,o=re.findall(r'(?<![A-Za-z])([A-G])(#|b)?(-?\d)(?!\d)',s['a'])[0]; base=NOTAS[n]+(1 if x=='#' else 0)+12*(int(o)+1)+(0 if k in('harpa','violino') else 12)
        a=np.array(D[s['p']:s['p']+min(s['n'],int(1.2*SR))]).mean(1); i=int(0.08*SR) if len(a)>0.4*SR else 0; a=a[i:]; F=np.abs(np.fft.rfft(a*np.hanning(len(a)),1<<18)); fr=SR/(1<<18); num=den=0
        for h in (1,2,3,4):
            f0=440*2**((base-69)/12)*h
            if f0>9000: break
            a0=int(f0*2**(-0.75/12)/fr); a1=int(f0*2**(0.75/12)/fr)+1; j=a0+int(np.argmax(F[a0:a1])); 
            if j in(a0,a1-1): continue
            w=F[j]**1.0*(1.3 if h==1 else 1)
            if k in('glock','xilo','marimba','balafon','balafonD','vibra','carrilhao','kalimba','kalimbaQ','nyunga','mbira','sinosT') and h>1: continue
            num+=w*(12*np.log2(j*fr/f0)); den+=w
        det=num/den if den>0 else 0; s['m']=base+float(np.clip(det,-0.7,0.7)); ds.append(det)
    if ds: r[k]=(round(float(np.mean(ds))*100),round(float(np.std(ds))*100))
json.dump(B,open('banco.json','w')); print({k:v for k,v in r.items()})
N='C C# D D# E F F# G G# A A# B'.split()
for k,l in B.items():
    if not k.startswith('p.'): m=sorted(set(round(s['m']) for s in l)); print(k.ljust(10),N[m[0]%12]+str(m[0]//12-1),'a',N[m[-1]%12]+str(m[-1]//12-1),'maior buraco',max([b-a for a,b in zip(m,m[1:])] or [0]),'duração média %.1f s'%(np.mean([s['n'] for s in l])/SR))
