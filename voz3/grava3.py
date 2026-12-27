#!/usr/bin/env python3
"""Grava as frases que só existem no 3D (voz3/vistas3.json, feito por colhe3.cjs) com as mesmas vozes do 2D.
   KOKORO=/tmp/voz/kokoro python3 voz3/grava3.py [--so 0/2]     (como arranjar a voz: gravar/LEIA-ME.md, no 2D)
   Escreve voz3/3d-*.mp3 e voz3/indice.json; depois, «node montar.cjs» junta-os aos do 2D."""
import hashlib, json, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); DOIS = os.environ.get('JOGO2D', AQUI + '/../base2d'); sys.dont_write_bytecode = True; sys.path.insert(0, DOIS + '/gravar')
import grava as G
os.makedirs(G.CACHE, exist_ok=True); L = [(o['voz'], o['en'], o['k'], o['t']) for o in json.load(open(AQUI + '/vistas3.json', encoding='utf8')) if o['como'] != 'inteira']
so = tuple(map(int, sys.argv[sys.argv.index('--so') + 1].split('/'))) if '--so' in sys.argv else None; n = 0
for i, (v, e, k, t) in enumerate(L):
    if so and i % so[1] != so[0]: continue
    c = G.cache(v, e, t)
    if os.path.exists(c): continue
    a, f = G.diz(v, e, t); open(c + '.t%d' % os.getpid(), 'wb').write(G.mp3(a)); os.replace(c + '.t%d' % os.getpid(), c); n += 1
    if n % 50 == 0: print(n, 'gravadas', flush=True)
print(n, 'gravadas agora', flush=True)
if so: sys.exit()
for x in os.listdir(AQUI):
    if x.endswith('.mp3'): os.remove(AQUI + '/' + x)
fs = []; ja = set(); at = None
for v, e, k, t in L:
    h = G.marca(f"{'e' if e else 'p'}|{v}|{k}")
    if h in ja: continue
    ja.add(h); d = open(G.cache(v, e, t), 'rb').read()
    if at is None or at['n'] + len(d) > G.POR_FICHEIRO: at = {'h': [], 'l': [], 'd': [], 'n': 0}; fs.append(at)
    at['h'].append(h); at['l'].append(len(d)); at['d'].append(d); at['n'] += len(d)
ind = []
for i, f in enumerate(fs):
    d = b''.join(f['d']); nome = f'3d-{i:02}-{hashlib.sha1(d).hexdigest()[:6]}.mp3'; open(f'{AQUI}/{nome}', 'wb').write(d); ind.append([nome, ''.join(f['h']), f['l']])
json.dump({'v': 1, 'f': ind}, open(AQUI + '/indice.json', 'w'), separators=(',', ':')); print(len(ja), 'frases em', len(ind), 'ficheiros,', round(sum(sum(x[2]) for x in ind) / 1e6, 2), 'MB')
