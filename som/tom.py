# Confirma a afinação de cada amostra: junta os picos dos primeiros harmónicos perto do que se espera. Diz quais falham
import json, numpy as np, sys
B=json.load(open('banco.json')); D=np.memmap('banco.f32',np.float32,'r').reshape(-1,2); SR=44100
PLUCK={'glock','xilo','marimba','balafon','balafonD','vibra','carrilhao','kalimba','kalimbaQ','nyunga','mbira','sinosT','harpa','harpaF','strum','baixoP','cellosP','violinosP','timbales'}; SO1={'glock','xilo','marimba','balafon','balafonD','vibra','carrilhao','kalimba','kalimbaQ','nyunga','mbira','sinosT','timbales'}
muda=0
for k,l in B.items():
    if k.startswith('p.'): continue
    er=[]
    for s in l:
        a=np.array(D[s['p']:s['p']+min(s['n'],int(1.6*SR))]).mean(1); i=int((.05 if k in PLUCK else .25)*SR); a=a[i:] if len(a)>i+9000 else a; n=len(a); F=np.abs(np.fft.rfft(a*np.hanning(n),1<<19)); fr=SR/(1<<19); vs=[]
        for h in ((1,) if k in SO1 else (1,2,3,4,5)):
            f0=440*2**((s['m']-69)/12)*h
            if f0>10000: break
            a0,a1=int(f0*2**(-.9/12)/fr),int(f0*2**(.9/12)/fr)+1; j=a0+int(np.argmax(F[a0:a1]))
            if j<=a0+1 or j>=a1-2: continue
            y0,y1,y2=np.log(F[j-1]+1e-9),np.log(F[j]+1e-9),np.log(F[j+1]+1e-9); d=(y0-y2)/(2*(y0-2*y1+y2)-1e-12); vs.append((F[j]*(1.5 if h<3 else 1),1200*np.log2((j+d)*fr/f0)))
        if not vs: er.append((s['a'],None)); continue
        w=np.array(vs); o=np.argsort(w[:,1]); c=np.cumsum(w[o,0]); e=w[o,1][np.searchsorted(c,c[-1]/2)]; er.append((s['a'],round(float(e)),round(float(w[:,0].max()/F.max()),2)))
        if '-corrige' in sys.argv and abs(e)>4 and abs(e)<80: s['m']+=e/100; muda+=1
    mau=[x for x in er if x[1] is None or abs(x[1])>9]; print(k.ljust(10),len(l),'fora de tom:',len(mau),[(x[0].split('_')[-4:] and x[0][-26:],)+x[1:] for x in mau][:5])
if '-corrige' in sys.argv: json.dump(B,open('banco.json','w')); print('corrigidas',muda)
