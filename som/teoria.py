# Harmonia: escolhe acordes para uma melodia e conduz as vozes
import numpy as np
from orquestra import MODOS
def midi(raiz,modo,g): o,i=divmod(g,7); return raiz+12*o+MODOS[modo][i]
def mau(modo,d): m=MODOS[modo]; a=[m[(d+k)%7]+12*((d+k)//7) for k in (0,2,4)]; return a[1]-a[0]==3 and a[2]-a[1]==3 or a[2]-a[1]==4 and a[1]-a[0]==4
def harmoniza(mel,comp,modo,fim=0,comeco=0,fixos=None):
    n=len(mel)//comp; ds=[d for d in range(7) if not mau(modo,d)]; E=np.zeros((n,len(ds)))
    for b in range(n):
        l=mel[b*comp:(b+1)*comp]; on=[i for i,x in enumerate(l) if x is not None]
        for j,d in enumerate(ds):
            tri={(d+k)%7 for k in (0,2,4)}; s=0
            for q,i in enumerate(on):
                du=min((on[q+1] if q+1<len(on) else comp)-i,4); w=du*(1.7 if i==0 else 1.25 if i==comp//2 else .8); g=l[i]%7
                if g in tri: s+=w
                elif g==(d+6)%7: s+=.25*w
                else:
                    x=[(MODOS[modo][g]-MODOS[modo][t])%12 for t in tri]; s-=(.55+(.5 if 1 in x else 0))*w
            E[b,j]=s+(.25 if d==0 else 0)
        if b==0 and comeco is not None: E[b]+=[3 if d==comeco else 0 for d in ds]
        if b==n-1 and fim is not None: E[b]+=[4 if d==fim else 0 for d in ds]
        if fixos and fixos[b] is not None: E[b]+=[60 if d==fixos[b]%7 else 0 for d in ds]
    T=np.zeros((len(ds),len(ds)))
    for i,a in enumerate(ds):
        for j,b in enumerate(ds): m=(b-a)%7; T[i,j]={0:-.9,3:.9,4:.5,1:.5,6:.6,2:.2,5:.4}[m]
    S=E[0].copy(); V=[]
    for b in range(1,n): Q=S[:,None]+T; V.append(Q.argmax(0)); S=Q.max(0)+E[b]
    k=int(S.argmax()); r=[k]
    for v in reversed(V): k=int(v[k]); r.append(k)
    return [ds[k] for k in reversed(r)]
def vozes(ant,raiz,modo,d,n=4,lo=50,hi=76,tira=()):
    """as notas do acorde mais perto das vozes de antes"""
    pcs=[x for x in (midi(raiz,modo,d+k)%12 for k in (0,2,4)) if x not in tira]; todas=[m for m in range(lo,hi+1) if m%12 in pcs]
    if ant is None: c=(lo+hi)/2; ant=[c-9+18*i/(n-1) for i in range(n)]
    melhor=None
    import itertools
    cand=[sorted(todas,key=lambda m:abs(m-a))[:5] for a in ant]
    for q in itertools.product(*cand):
        if len(set(q))<n or list(q)!=sorted(q): continue
        c=sum(abs(a-b) for a,b in zip(q,ant))+(0 if len({m%12 for m in q})==len(pcs) else 7)+sum(3 for a,b in zip(q,q[1:]) if b-a<3)
        if melhor is None or c<melhor[0]: melhor=(c,list(q))
    return melhor[1] if melhor else [int(round(a)) for a in ant]
