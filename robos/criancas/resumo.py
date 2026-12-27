import json,glob,sys,collections
G=[('5-6',(5,6)),('7-8',(7,8)),('9-10',(9,10)),('11-12',(11,12))]
def le(c):
    l=[]
    for i in range(1,21):
        try: l.append(json.load(open(f'/tmp/cri/{i}_{c}.json')))
        except Exception: pass
    return l
def linha(l):
    n=len(l) or 1; m=lambda f: sum(f(d) for d in l)/n
    return dict(n=len(l),minutos=m(lambda d:d['t']/60),ficou=sum(d['saiu']=='fim da sessão' for d in l)/n*100,gosto=m(lambda d:sum(d['linha'])/max(1,len(d['linha']))),fim=m(lambda d:d['gosto']),uteis=m(lambda d:d['uteis']),dificeis=m(lambda d:d['dificeis']),faceis=m(lambda d:d['faceis']),aprende=m(lambda d:sum(d['ganho'].values())),caiu=m(lambda d:d['mortes']),lutar=m(lambda d:100*d['tempo'].get('lutar',0)/d['t']),aprender=m(lambda d:100*d['tempo'].get('aprender',0)/d['t']),cartao=m(lambda d:100*d['tempo'].get('cartão',0)/d['t']),andar=m(lambda d:100*d['tempo'].get('andar',0)/d['t']),fala=m(lambda d:100*(d['tempo'].get('conversa',0)+d['tempo'].get('cena',0))/d['t']),cap=m(lambda d:d['cap'] or 21))
if __name__=='__main__':
    for c in sys.argv[1:]:
        l=le(c); print('=====',c,len(l))
        print(f"{'idades':8}{'min':>6}{'ficou%':>7}{'gosto':>6}{'fim':>5}{'úteis':>6}{'difíc':>6}{'fáceis':>7}{'aprende':>8}{'quedas':>7} | {'lutar':>5}{'aprend':>7}{'cartões':>8}{'andar':>6}{'fala':>5} | cap")
        for nome,(a,b) in G+[('todos',(5,12))]:
            q=linha([d for d in l if a<=d['perfil']['idade']<=b]); print(f"{nome:8}{q['minutos']:6.1f}{q['ficou']:7.0f}{q['gosto']:6.0f}{q['fim']:5.0f}{q['uteis']:6.0f}{q['dificeis']:6.0f}{q['faceis']:7.0f}{q['aprende']:8.1f}{q['caiu']:7.1f} | {q['lutar']:5.0f}{q['aprender']:7.0f}{q['cartao']:8.0f}{q['andar']:6.0f}{q['fala']:5.0f} | {q['cap']:.1f}")
