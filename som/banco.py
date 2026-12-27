# Junta as amostras (CC0: VSCO-2 CE e VCSL) num banco só: afina, corta o silêncio do começo, mede a força. Uso: python3 banco.py
import os, re, glob, json, subprocess, numpy as np
from concurrent.futures import ThreadPoolExecutor
SOM=os.environ.get('SOM_DIR',os.path.expanduser('~/som')); V=SOM+'/vsco/'; C=SOM+'/vcsl/'; I=C+'Idiophones/Struck Idiophones/'; PL=C+'Idiophones/Plucked Idiophones/'; ME=C+'Membranophones/Struck Membranophones/'; AE=C+'Aerophones/Edge-blown Aerophones/'; CH=C+'Chordophones/Composite Chordophones/'; P1=V+'VSCO 1 Percussion/'
SR=44100
# nome: (pasta, filtro, duração máxima, camadas: do mais fraco ao mais forte, faixa de afinação)
AF={ # instrumentos afinados
 'violinos':(V+'Strings/Violin Section/susVib','',7,['_v1','_v2']), 'violinosP':(V+'Strings/Violin Section/Pizz','rr1',2,['_v1','_v2']), 'violinosS':(V+'Strings/Violin Section/Spic','',1.4,['_v1','_v2']), 'violinosT':(V+'Strings/Violin Section/Trem','',6,['_v1','_v2']),
 'violas':(V+'Strings/Viola Section/susvib','',7,['_v1','_v2']), 'violasS':(V+'Strings/Viola Section/spic','',1.4,['_v1','_v2']),
 'cellos':(V+'Strings/Cello Section/susvib','_1.wav',7,['_v1','_v3']), 'cellosS':(V+'Strings/Cello Section/spic','',1.4,['_v1','_v2']), 'cellosP':(V+'Strings/Cello Section/pizzT','',2.4,['_v1','_v2']),
 'baixoA':(V+'Strings/Solo Contrabass/SusVib','',6,['_v1','_v3']), 'baixoP':(V+'Strings/Solo Contrabass/Pizz','_v1_',3,['_v1']),
 'violino':(V+'Strings/Solo Violin/Arco Vib','',6,['_p','_f']),
 'harpa':(CH+'Concert Harp','',5,['_mf','_f']), 'harpaF':(CH+'Folk Harp','',5,['_v2','_v3']), 'strum':(CH+'Strumstick/Finger','',4,None),
 'trompa':(V+'Brass/F Horn/sus','',6,['_v1','_v2','_v3']), 'trompaS':(V+'Brass/F Horn/stac','rr1',1.6,['_v2','_v3']), 'trompete':(V+'Brass/Trumpet/sus','',6,['_v1','_v3']), 'trompeteS':(V+'Brass/Trumpet/stac','rr1',1.4,['_v2','_v3']),
 'trombone':(V+'Brass/Tenor Trombone/sus','',6,['_v1','_v2','_v3']), 'tromboneS':(V+'Brass/Tenor Trombone/stac','',1.6,['_v2','_v3']), 'tuba':(V+'Brass/Tuba/sus','',5,['_v1','_v2','_v3']), 'tubaS':(V+'Brass/Tuba/stac','',1.6,['_v2','_v3']),
 'flauta':(V+'Woodwinds/Flute/susvib','',7,None), 'flautaS':(V+'Woodwinds/Flute/stac','',1.4,None), 'oboe':(V+'Woodwinds/Oboe/Vib','',7,['_v1','_v3']), 'clarinete':(V+'Woodwinds/Clarinet/susLong','',7,['_v1','_v2','_v3']), 'fagote':(V+'Woodwinds/Bassoon/sus','',6,['_v1','_v2']), 'fagoteS':(V+'Woodwinds/Bassoon/stac','',1.4,None), 'piccolo':(V+'Woodwinds/Piccolo/Sus','',6,None),
 'glock':(I+'Glockenspiel','',4,['soft','medium','loud']), 'xilo':(V+'Percussion/Xylo','',2,None), 'marimba':(I+'Marimba','Outrigger',3,['soft','med','loud']), 'balafon':(I+'Balafon/Soft Mallet','',2.4,['vl1','vl2','vl3']), 'balafonD':(I+'Balafon/Traditional Mallet','',2.4,['vl1','vl2','vl3']), 'vibra':(I+'Vibraphone/Soft Mallets','',5,['_v1','_v2']), 'sinosT':(I+'Tubular Bells 1','',6,['p','f']), 'carrilhao':(I+'Hand Chimes','',5,None),
 'kalimba':(PL+'Kalimba, Tanzania','',4,None), 'kalimbaQ':(PL+'Kalimba, Kenya','',4,None), 'nyunga':(PL+'Nyunga Nyunga, Mozambique, Low F','',4,None), 'mbira':(PL+'Mbira dzaVadzimu Nyamaropa, Zimbabwe, Low B','',4,None),
 'copos':(C+'Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow','',7,None), 'flautaB':(AE+'Baroque Alto Recorder/SusVib','',6,None), 'flautim':(AE+'Baroque Soprano Recorder/Sustain','',6,None), 'ocarina':(AE+'Ocarina, Typical/Sustains/SusVib','',6,None), 'tenorB':(AE+'Baroque Tenor Recorder/SusVib','',6,None), 'timbales':(ME+'Timpani 1/Hit','',3.5,['_v2','_v3','_v4','_v5']),
}
def le(f, mx):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-t',str(mx+0.6),'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True); return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def corta(a, mx, afinado):
    m=np.abs(a).max(1); p=m.max()
    if p<1e-4: return None
    i=int(np.argmax(m>p*0.04)); i=max(0,i-int(SR*(0.004 if not afinado else 0.006))); a=a[i:i+int(mx*SR)]; n=min(len(a),int(0.05*SR)); 
    # apara o fim e desvanece
    e=np.abs(a).max(1); k=len(e); w=int(0.02*SR); 
    while k>w*4 and e[k-w:k].max()<p*0.0016: k-=w
    a=a[:k]; f=min(int(0.05*SR),len(a)//4); a[-f:]*=np.linspace(1,0,f)[:,None]; a[:40]*=np.linspace(0,1,40)[:,None]; return a
NOTAS={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def pc(nome):
    m=re.findall(r'(?<![A-Za-z])([A-G])(#|b)?(-?\d)(?!\d)', nome)
    if not m: return None
    n,s,o=m[0]; return (NOTAS[n]+(1 if s=='#' else -1 if s=='b' else 0))%12, int(o)
def pitch(a, alvo=None):
    x=a.mean(1); s=int(0.12*SR); x=x[s:s+int(0.5*SR)] if len(x)>s+int(0.3*SR) else x[:int(0.4*SR)]; n=len(x)
    if n<2000: return None
    x=x*np.hanning(n); F=np.fft.rfft(x,1<<17); ac=np.fft.irfft(np.abs(F)**2)[:n]; ac/=ac[0]+1e-9; lo=int(SR/4200); hi=min(n-1,int(SR/27)); w=1-np.arange(n)/n; ac=ac/np.maximum(w,0.25)
    if alvo is None:
        k=lo+int(np.argmax(ac[lo:hi])); 
    else:
        k=None; best=-9
        for o in range(-1,10):
            f=440*2**((alvo+12*o+12-69)/12)
            if f<27 or f>4300: continue
            c=SR/f; a0=max(2,int(c*0.955)); a1=min(n-2,int(c*1.047)+2)
            if a1<=a0: continue
            j=a0+int(np.argmax(ac[a0:a1])); v=ac[j]
            if v>best+0.06: best=v; k=j            # o mais grave só ganha se for claramente melhor
        if k is None: return None
    if 1<k<n-1:
        y0,y1,y2=ac[k-1],ac[k],ac[k+1]; d=(y0-y2)/(2*(y0-2*y1+y2)+1e-12); k=k+np.clip(d,-1,1)
    return 69+12*np.log2(SR/k/440)
def espectral(a, alvo):
    """confirma a oitava pela energia dos harmónicos"""
    x=a.mean(1); s=int(0.1*SR); x=x[s:s+int(0.4*SR)]; n=len(x)
    if n<4000: return None
    S=np.abs(np.fft.rfft(x*np.hanning(n),1<<17)); fr=SR/(1<<17); best=None
    for o in range(0,10):
        m=alvo+12*o; f=440*2**((m-69)/12)
        if f<27 or f>5000: continue
        e=lambda q:S[max(0,int(q*0.985/fr)):int(q*1.015/fr)+1].max() if q<18000 else 0
        fund=e(f); meio=e(f*0.5) if f>54 else 0; terc=e(f*1.5); h=sum(e(f*k) for k in range(1,7)); entre9=sum(e(f*(k+0.5)) for k in range(0,5)); v=h-entre9*1.6
        if best is None or v>best[0]*1.02: best=(v,m)
    return best[1]
def forca(a, afinado):
    x=a[:int((0.7 if afinado else 0.25)*SR)]; 
    F=np.fft.rfft(x.mean(1)); f=np.fft.rfftfreq(len(x),1/SR); A=(12194**2*f**4)/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2)+1e-9)*1.2589; y=np.fft.irfft(F*np.sqrt(np.maximum(A,1e-4))); return float(np.sqrt(np.mean(y**2)*len(y)/max(len(y),int(0.2*SR)))+1e-6)
banco=[]; meta={}
def junta(nome, f, mx, afinado):
    a=le(f,mx); 
    if len(a)<200: return None
    a=corta(a,mx,afinado); return a
def camada(f, cam):
    b=os.path.basename(f)
    if not cam: return 0
    for i in range(len(cam)-1,-1,-1):
        if cam[i] in b: return i
    return None
tarefas=[]
for nome,(pasta,filtro,mx,cam) in AF.items():
    fs=sorted(glob.glob(glob.escape(pasta)+'/*.wav'))+sorted(glob.glob(glob.escape(pasta)+'/*.WAV')); fs=[f for f in fs if filtro in os.path.basename(f)]
    for f in fs:
        c=camada(f,cam)
        if c is None: continue
        q=pc(os.path.basename(f))
        if q is None and nome!='timbales': continue
        tarefas.append((nome,f,mx,c,q))
def trata(t):
    nome,f,mx,c,q=t; a=junta(nome,f,mx,True)
    if a is None: return None
    if q is None: m=pitch(a[:],None); return (nome,f,c,a,m,None,forca(a,True))
    m1=espectral(a,q[0]); m2=pitch(a,q[0]); return (nome,f,c,a,m1,m2,forca(a,True),q)
with ThreadPoolExecutor(2) as ex: res=[r for r in ex.map(trata,tarefas) if r]
# a oitava de cada pasta é sempre a mesma: decide-se por maioria
from collections import Counter
porn={}
for r in res: porn.setdefault(r[0],[]).append(r)
for nome,l in porn.items():
    if nome=='timbales':
        for r in l: meta.setdefault(nome,[]).append((r,r[4]))
        continue
    v=Counter(); 
    for r in l:
        q=r[7]; base=q[0]+12*(q[1]+1)
        for m in (r[4],r[5]):
            if m is not None: v[int(round((round(m)-base)/12))]+=1
    off=v.most_common(1)[0][0]; tot=sum(v.values()); print(nome.ljust(10),len(l),'oitava',off,dict(v))
    for r in l:
        q=r[7]; base=q[0]+12*(q[1]+1)+12*off; m=r[5]; det=0
        if m is not None:
            d=((m-base+6)%12)-6
            if abs(d)<0.6: det=d
        meta.setdefault(nome,[]).append((r,base+det))
# ---------- percussão ----------
PE={'bombo':(ME+'Bass Drum 1','v5|v7'), 'bomboF':(ME+'Bass Drum 1','v2|v3'), 'gigante':(P1+'drums/other/ethnic/giant/mallet','_f_|_ff_|fff'), 'giganteP':(P1+'drums/other/ethnic/giant/sticks','_f_|_ff_|fff'), 'giganteM':(P1+'drums/other/ethnic/giant/hand','_f_|_mf_|_ff_'), 'tenor':(P1+'drums/tenor/tenor_lower','_f_|_ff_'), 'tenorA':(P1+'drums/tenor/tenor_higher','_f_|_ff_'), 'caixa':(ME+'Snare Drum, Rope Tension/Low','sn_Main_vl3|sn_Main_vl4'), 'caixaF':(ME+'Snare Drum, Rope Tension/Low','sn_Main_vl1|sn_Main_vl2'), 'aro':(P1+'drums/snare/drum1','click'),
 'congaA':(ME+'Conga','Quinto_HitN_v3|Quinto_HitN_v4'), 'congaM':(ME+'Conga','Conga_HitN_v3|Conga_HitN_v2'), 'congaB':(ME+'Conga','Tumba_HitN_v3|Tumba_HitN_v4'), 'congaT':(ME+'Conga','Quinto_HitFM1|Quinto_HitM|Conga_HitFM'), 'bongoA':(ME+'Bongos','BongoH_Hit1_v2|BongoH_Hit1_v3'), 'bongoB':(ME+'Bongos','BongoL_Hit1_v2|BongoL_Hit1_v3'), 'bongoM':(ME+'Bongos','BongoH_HitMuted'), 'darbA':(ME+'Darbuka','Darbuka_1_|Darbuka_2_'), 'darbB':(ME+'Darbuka','Darbuka_4_|Darbuka_5_'), 'frame':(ME+'Frame Drum','HDrumL_Hit_v3|HDrumL_Hit_v2|HDrumL_Hand'), 'frameP':(ME+'Frame Drum','HDrumS_Hit_v2|HDrumS_Hit_v3'), 'frameM':(ME+'Frame Drum','HDrumS_HitMuted'),
 'tomA':(ME+'Tom 1/Mallet','HitM_v3|HitM_v4|HitM_v2'), 'tomB':(ME+'Tom 2/Mallet','HitM_v3|HitM_v4'),
 'xequere':(I+'Shaker, Large',''), 'maraca':(I+'Shaker, Small',''), 'shaker':(P1+"varWood/Camo's Shaker",''), 'cabasa':(I+'Cabasa','Hit'), 'cabasaR':(I+'Cabasa','Rub'), 'pandeireta':(I+'Tambourine 1','Hit'), 'pandeiretaS':(I+'Tambourine 1','Shake'), 'palmas':(I+'Claps',''), 'claves':(I+'Claves',''), 'bloco':(I+'Woodblock','_f_|_ff|_mp'), 'agogoA':(I+'Agogo Bells','Agogo_High'), 'agogoB':(I+'Agogo Bells','Agogo_Low'), 'cajonG':(I+'Cajon','hit1'), 'cajonA':(I+'Cajon','hit2|hit3'), 'tronco':(I+'Slit Drum','v3|v4'), 'guizos':(I+'Sleigh Bells',''), 'bigorna':(I+'Anvil','v2|v3'), 'triang':(I+'Triangles','Triangle1_Hit_'), 'triangM':(I+'Triangles','Triangle1_HitM'), 'crotalo':(I+'Finger Cymbals',''),
 'prato':(I+'Suspended Cymbal 1','hit_f|hit_mf|hit_ff'), 'pratoC2':(I+'Suspended Cymbal 1','cresc_2|cresc_3'), 'pratoC4':(I+'Suspended Cymbal 1','cresc_4|cresc_5'), 'choque':(I+'Clash Cymbals 1',''), 'gongo':(I+'Gong 1',''), 'marktree':(I+'Mark Trees',''), 'arvoreS':(I+'Bell Tree/Stroke',''), 'rufo':(ME+'Timpani 1/Roll','v3|v4'), 'bomboR':(ME+'Bass Drum 2','cresc'), 'mar':(C+'Membranophones/Other Membranophones/Ocean Drum','')}
tp=[]
for nome,(pasta,f) in PE.items():
    fs=sorted(set(glob.glob(glob.escape(pasta)+'/**/*.wav',recursive=True))); fs=[x for x in fs if re.search(f,os.path.basename(x))] if f else fs; print(nome.ljust(10),len(fs),' '.join(os.path.basename(x) for x in fs[:5])[:150])
    for x in fs[:8]: tp.append((nome,x,9 if nome in('gongo','pratoC4','mar','marktree','rufo','bomboR','arvoreS') else 5 if nome in('prato','choque','pratoC2','bombo','gigante','triang') else 2.2))
def trataP(t):
    a=junta(t[0],t[1],t[2],False); return None if a is None else (t[0],t[1],a,forca(a,False))
with ThreadPoolExecutor(2) as ex: rp=[r for r in ex.map(trataP,tp) if r]
# ---------- grava ----------
blob=open('banco.f32','wb'); pos=0; out={}
def grava(a):
    global pos
    p=pos; blob.write(a.astype(np.float32).tobytes()); pos+=len(a); return p,len(a)
for nome,l in meta.items():
    for (r,m) in l:
        p,n=grava(r[3]); out.setdefault(nome,[]).append(dict(p=p,n=n,m=float(m),c=int(r[2]),f=r[6],a=os.path.basename(r[1])))
for (nome,f,a,fo) in rp:
    p,n=grava(a); out.setdefault('p.'+nome,[]).append(dict(p=p,n=n,m=60.0,c=0,f=fo,a=os.path.basename(f)))
blob.close(); json.dump(out,open('banco.json','w')); print('amostras',sum(len(v) for v in out.values()),'MB',pos*8/1e6)
