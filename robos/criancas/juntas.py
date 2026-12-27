# juntas.py : o que as 20 crianças disseram, somado por idades
import json,collections,statistics as st,unicodedata
V=[json.load(open(f'vozes/voz_{i}.json')) for i in range(1,21)]; G=[('5-6',5,6),('7-8',7,8),('9-10',9,10),('11-12',11,12),('todas',5,12)]
n=lambda s: unicodedata.normalize('NFD',str(s).lower()).encode('ascii','ignore').decode().split(' ')[0].split('(')[0]
for nome,a,b in G:
    l=[d for d in V if a<=d['idade']<=b]; print(f"\n{nome} ({len(l)}): voltava amanhã {st.mean(d['voltava_amanha'] for d in l):.1f}/10 | perguntas seguidas {st.mean(float(str(d['perguntas_seguidas']).split('-')[0]) for d in l):.1f}")
    for k in ('luta','falas','menus','espada_apaga'): print('  ',k,dict(collections.Counter(n(d[k]) for d in l)))
    for h in ('matematica','ingles','cultura','logica'): print('  ',h,dict(collections.Counter(n(d['perguntas'].get(h)) for d in l)))
print('\nQueixas do bloco adulto, da mais grave para a menos:')
P=[(p['gravidade'],d['idade'],d['nome'],p['ecra'],p['o_que']) for d in V for p in d['adulto']['problemas']]
for p in sorted(P,key=lambda q:-q[0]): print('  ',p[0],f'{p[2]} {p[1]}',p[3],'|',p[4])
