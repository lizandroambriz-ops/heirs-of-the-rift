#!/usr/bin/env python3
"""Grava as frases da versão inglesa (voz3/frases_en.json, feito por colhe_en.cjs) e arruma-as em voz3/en/ (o montar.cjs copia-as para site/voz-en/).
   /tmp/voz/venv/bin/python voz3/grava_en.py [--so 0/2] [--arruma] [--tudo]
   Precisa do que gravar/LEIA-ME.md (no 2D) diz, e mais: um venv com spacy, en_core_web_sm e misaki 0.9.4 (é quem sabe como se diz cada palavra em inglês).
   O inglês diz-se com vozes inglesas do Kokoro; o português (o que se ensina) com as mesmas vozes portuguesas da outra versão, mais devagar.
   Os nomes que o dicionário não conhece estão em nomes_en.json. O que já foi gravado fica em CACHE_EN: mudar um texto só grava esse texto."""
import hashlib, json, os, re, sys, time, unicodedata, warnings
warnings.filterwarnings('ignore'); AQUI = os.path.dirname(os.path.abspath(__file__)); DOIS = os.environ.get('JOGO2D', AQUI + '/../base2d'); sys.dont_write_bytecode = True; sys.path.insert(0, DOIS + '/gravar')
import grava as G
CACHE = (os.environ.get('CACHE_EN') or next((p for p in ('/home/claude/voz_en_cache',) if os.path.isdir(p)), os.path.expanduser('~/.cache/voz_en'))) + '/'; PASTA = AQUI + '/en'; VERSAO = '1'
G.V.update(dict(alloy=0, aoede=1, bella=2, heart=3, jessica=4, kore=5, nicole=6, nova=7, river=8, sarah=9, sky=10, adam=11, echo=12, eric=13, fenrir=14, liam=15, michael=16, onyx=17, puck=18))
# Cada letra é uma pessoa do jogo (QUEM_V em 6b): a mistura de vozes, a velocidade e o tom (mais de 1 = mais fino)
ELENCO = {
    'n': ([('emma', .75), ('heart', .25)], .90, 1.0), 'l': ([('fable', .5), ('emma', .5)], .95, 1.2), 'f': ([('isabella', 1)], .94, 1.0), 'j': ([('heart', .6), ('lily', .4)], .94, 1.06), 's': ([('emma', 1)], .88, .94),
    'v': ([('isabella', .5), ('alice', .5)], .84, .89), 'm': ([('bella', .5), ('emma', .5)], .92, .98), 'b': ([('lily', .6), ('heart', .4)], .95, 1.24), 'i': ([('isabella', .6), ('lily', .4)], .92, 1.12), 'g': ([('george', 1)], .94, 1.0),
    'p': ([('george', .6), ('michael', .4)], .92, .97), 'k': ([('lewis', .6), ('george', .4)], .83, .90), 'd': ([('fable', .7), ('puck', .3)], .96, 1.12), 'a': ([('fable', .5), ('emma', .5)], .91, 1.28), 't': ([('lewis', .7), ('george', .3)], .85, .84), 'h': ([('lewis', .5), ('fenrir', .5)], .88, .90), 'o': ([('lewis', 1)], .83, .78),
}
POR_FICHEIRO = 700_000  # um artefacto leva 512 ficheiros ao todo: estes são maiores do que os da voz portuguesa
DEVAGAR = .9          # as frases em português são para aprender: um bocadinho mais devagar do que na versão portuguesa
NOMES = json.load(open(AQUI + '/nomes_en.json', encoding='utf8')); INTEIRAS = {'mon': 'mˈʌndA', 'tue': 'tjˈuːzdA', 'wed': 'wˈɛnzdA', 'thu': 'θˈɜːzdA', 'fri': 'fɹˈIdA', 'sat': 'sˈatədA', 'a': 'ˈA', 'no': 'nˈQ'}
PARTIDO = os.environ.get('PARTIDO', '/tmp/voz/partido/')
class Depressa:
    """O mesmo modelo, partido em dois por parte_modelo.py: o som é feito pelo OpenVINO em bf16, que nesta máquina gasta menos de metade do tempo. Sem ele, usa-se o modelo inteiro."""
    def __init__(self):
        import onnxruntime as ort, openvino as ov
        o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1; self.a = ort.InferenceSession(PARTIDO + 'a.onnx', o, providers=['CPUExecutionProvider']); self.sai = [q.name for q in self.a.get_outputs()]
        c = ov.Core(); m = c.read_model(PARTIDO + 'b.onnx'); self.ent = [i.get_any_name() for i in m.inputs]; self.b = c.compile_model(m, 'CPU', {'INFERENCE_PRECISION_HINT': 'bf16', 'INFERENCE_NUM_THREADS': 1, 'NUM_STREAMS': 1, 'CPU_RUNTIME_CACHE_CAPACITY': 0}).create_infer_request()
    def run(self, _, x): y = dict(zip(self.sai, self.a.run(None, x))); return [np.array(self.b.infer({n: y[n] for n in self.ent})[0]), y[self.sai[-1]]]
if os.path.exists(PARTIDO + 'b.onnx') and not os.environ.get('INTEIRO'):
    import numpy as np
    _motor = G.motor
    def motor():
        if G._S is None:
            G._S = Depressa(); G.TOK = {}
            for l in open(G.KOKORO + 'tokens.txt', encoding='utf8'): s, i = l.rstrip('\n').rsplit(' ', 1); G.TOK[s] = int(i)
            G.EST = np.fromfile(G.KOKORO + 'voices.bin', dtype=np.float32).reshape(-1, 510, 1, 256)
        return G._S
    G.motor = motor
_g = None
def fonemas(t):
    """Como se diz em inglês. Os nomes portugueses e angolanos vêm da lista; o resto do misaki, que percebe a frase (o «read» de ontem e o de hoje)."""
    global _g
    k = re.sub(r'[\s.,;:!?…]+$', '', t).strip().lower()
    if k in INTEIRAS: return INTEIRAS[k] + (t.strip()[-1] if t.strip()[-1] in '.,!?' else '')
    if _g is None:
        from misaki import en, espeak
        _g = en.G2P(trf=False, british=True, fallback=espeak.EspeakFallback(british=True))
        for n, f in NOMES.items():
            for x in {n, n.lower(), n.capitalize()}: _g.lexicon.golds[x] = f
    t = re.sub(r"([^\W\d_])(…)(?=[^\s])", r'\1\2 ', t).replace('…', '...'); f, _ = _g(t); return f.replace('...', '…').strip()
def diz(v, e, t):
    if e:
        mix, vel, tom = G.ELENCO.get(v) or G.ELENCO['n']; f = G.pt_fonemas(t); return G.nivel(G.canta(f, mix, vel * DEVAGAR, tom, False)), f
    mix, vel, tom = ELENCO.get(v) or ELENCO['n']; f = fonemas(t); return G.nivel(G.canta(f, mix, vel, tom, True)), f
def cache(v, e, t):
    q = (G.ELENCO.get(v) or G.ELENCO['n']) if e else (ELENCO.get(v) or ELENCO['n']); n = [] if e else sorted((k, f) for k, f in NOMES.items() if re.search(r'(?<![^\W\d_])' + re.escape(k) + r'(?![^\W\d_])', t, re.I))
    return CACHE + hashlib.sha1(json.dumps([VERSAO, G.KBPS, e, q, DEVAGAR if e else 0, n, t], ensure_ascii=False).encode()).hexdigest()[:20] + '.mp3'
# primeiro a história e os menus, depois as perguntas, e no fim os números: se for preciso parar a meio, o mais importante já está
def vez(g): return 0 if re.match(r'^(pagina|3d|7|5|8)', g) and g not in ('7i-licoes', '7d-jogos') else 1 if re.match(r'^1[b-fhj-m]-', g) else 4 if g == 'num' else 2 if re.match(r'^[17]', g) else 3
def main():
    os.makedirs(CACHE, exist_ok=True); L = json.load(open(AQUI + '/frases_en.json', encoding='utf8')); so = tuple(map(int, sys.argv[sys.argv.index('--so') + 1].split('/'))) if '--so' in sys.argv else None
    if '--arruma' not in sys.argv:
        falta = list(dict.fromkeys((v, e, t, vez(g)) for v, e, k, t, g in L if not os.path.exists(cache(v, e, t)))); falta.sort(key=lambda x: x[3])
        if so: falta = [x for x in falta if int(hashlib.md5(x[2].encode()).hexdigest(), 16) % so[1] == so[0]]
        if '--max' in sys.argv: falta = falta[:int(sys.argv[sys.argv.index('--max') + 1])]      # o OpenVINO vai enchendo a memória: grava-se aos bocados
        print(len(falta), 'por gravar', flush=True); t0 = time.time(); seg = 0; mal = 0
        for i, (v, e, t, _) in enumerate(falta):
            c = cache(v, e, t)
            if os.path.exists(c): continue
            try: a, _ = diz(v, e, t)
            except Exception as x: mal += 1; print('NÃO GRAVOU', v, e, t, repr(x)[:160], flush=True); continue
            seg += len(a) / G.SR; open(c + f'.{os.getpid()}', 'wb').write(G.mp3(a)); os.replace(c + f'.{os.getpid()}', c)
            if i % 100 == 99: print(f'{i + 1}/{len(falta)}  {seg / 60:.1f} min de voz em {(time.time() - t0) / 60:.1f} min', flush=True)
        print('acabou', len(falta), 'mal', mal, flush=True)
    if so: return
    # arrumar, como em grava.py: um ficheiro onde tudo continua certo não se mexe
    os.makedirs(PASTA, exist_ok=True); quer = {}; falta = 0
    for v, e, k, t, g in L:
        c = cache(v, e, t); h = G.marca(f"{'e' if e else 'p'}|{v}|{k}")
        if h in quer: continue
        if not os.path.exists(c): falta += 1; continue
        quer[h] = (open(c, 'rb').read(), g)
    ind = []; ja = set()
    if os.path.exists(PASTA + '/indice.json') and '--tudo' not in sys.argv:
        for nome, hs, ls in json.load(open(PASTA + '/indice.json'))['f']:
            if not os.path.exists(f'{PASTA}/{nome}'): continue
            d = open(f'{PASTA}/{nome}', 'rb').read(); ms = [hs[i:i + 10] for i in range(0, len(hs), 10)]; p = 0; certo = sum(ls) == len(d)
            for h, n in zip(ms, ls): certo = certo and h in quer and quer[h][0] == d[p:p + n]; p += n
            if certo: ind.append([nome, hs, ls]); ja.update(ms)
    fs = []; at = None; grupo = None; num = 1 + max([int(x[0].split('-')[1]) for x in ind], default=-1)
    for h, (d, g) in quer.items():
        if h in ja: continue
        if at is None or at['n'] + len(d) > POR_FICHEIRO or (g != grupo and at['n'] > POR_FICHEIRO * .8): at = {'h': [], 'l': [], 'd': [], 'n': 0}; fs.append(at)
        grupo = g; at['h'].append(h); at['l'].append(len(d)); at['d'].append(d); at['n'] += len(d)
    ficam = {x[0] for x in ind}
    for x in os.listdir(PASTA):
        if x.endswith('.mp3') and x not in ficam: os.remove(PASTA + '/' + x)
    for i, f in enumerate(fs): d = b''.join(f['d']); nome = f'en-{num + i:03}-{hashlib.sha1(d).hexdigest()[:6]}.mp3'; open(f'{PASTA}/{nome}', 'wb').write(d); ind.append([nome, ''.join(f['h']), f['l']])
    json.dump({'v': 1, 'f': ind}, open(PASTA + '/indice.json', 'w'), separators=(',', ':')); tot = sum(sum(x[2]) for x in ind); print(f"{len(quer)} frases em {len(ind)} ficheiros, {tot / 1e6:.1f} MB, {tot * 8 / G.KBPS / 1000 / 60:.0f} minutos; faltam {falta}")
if __name__ == '__main__': main()
