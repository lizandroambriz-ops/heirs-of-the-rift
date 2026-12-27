# compara.py cond1 cond2 ... : as mesmas 20 crianças em cada maneira de afinar o jogo; e quantas vezes cada maneira ganha se os pesos do modelo estiverem errados
import json,sys,random,collections
from resumo import le,linha,G
C=[c for c in sys.argv[1:] if le(c)]
print(f"{'maneira':12}{'n':>3}{'min':>6}{'ficou%':>7}{'gosto':>6}{'fim':>5}{'úteis':>6}{'aprende':>8}{'difíceis':>9}{'fáceis':>7}{'lutar%':>7}{'aprender%':>10}{'cartões%':>9}{'cap':>5}")
D={c:le(c) for c in C}
for c in C:
    q=linha(D[c]); print(f"{c:12}{q['n']:3}{q['minutos']:6.1f}{q['ficou']:7.0f}{q['gosto']:6.0f}{q['fim']:5.0f}{q['uteis']:6.0f}{q['aprende']:8.1f}{q['dificeis']:9.0f}{q['faceis']:7.0f}{q['lutar']:7.0f}{q['aprender']:10.0f}{q['cartao']:9.0f}{q['cap']:5.1f}")
print('\npor idades: minutos / gosto no fim / perguntas úteis')
for nome,(a,b) in G:
    print(f'{nome:6}',' '.join(f"{c}: {q['minutos']:.0f}/{q['fim']:.0f}/{q['uteis']:.0f}".ljust(24) for c in C for q in [linha([d for d in D[c] if a<=d['perfil']['idade']<=b])]))
# e se os pesos estiverem errados? baralha-os entre metade e uma vez e meia, 4000 vezes
if len(C)>1:
    random.seed(4); K=sorted({k for c in C for d in D[c] for k in d['porque']}); ganha=collections.Counter(); g2=collections.Counter(); N=4000
    ids=set.intersection(*[{d['perfil']['id'] for d in D[c]} for c in C])
    por={c:{k:sum(d['porque'].get(k,0) for d in D[c] if d['perfil']['id'] in ids)/len(ids) for k in K} for c in C}; ap={c:sum(sum(d['ganho'].values()) for d in D[c] if d['perfil']['id'] in ids)/len(ids) for c in C}
    for _ in range(N):
        w={k:random.uniform(.5,1.5) for k in K}; s={c:sum(w[k]*por[c][k] for k in K) for c in C}; ganha[max(C,key=lambda c:s[c])]+=1
        m0,m1=min(s.values()),max(s.values()); a0,a1=min(ap.values()),max(ap.values()); g2[max(C,key=lambda c:(s[c]-m0)/(m1-m0+1e-9)+(ap[c]-a0)/(a1-a0+1e-9))]+=1
    print('\ncom os pesos baralhados, ganha em gosto:',{c:f'{100*v/N:.0f}%' for c,v in ganha.most_common()}); print('ganha em gosto + aprender:',{c:f'{100*v/N:.0f}%' for c,v in g2.most_common()})
