#!/usr/bin/env python3
"""Grava as frases de gravar/frases.json e arruma-as na pasta voz/ do jogo.

   python3 gravar/grava.py               grava o que falta e refaz voz/
   python3 gravar/grava.py --so 0/2      só grava metade (para correr dois ao mesmo tempo)
   python3 gravar/grava.py --recupera    volta a pôr em CACHE o que está em voz/, para não gravar tudo outra vez
   python3 gravar/grava.py --arruma      não grava nada, só refaz voz/ (com --tudo, arruma os ficheiros todos de novo)

   Precisa de: pip install onnxruntime piper-tts soxr lameenc numpy
   e da voz Kokoro 1.0 (licença Apache 2.0) na pasta KOKORO:
   https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2
   Do piper só se usa o espeak-ng, que diz como se pronuncia cada palavra em português de Portugal.
   O que já foi gravado fica em CACHE: mudar um texto só grava esse texto."""
import hashlib, json, os, re, sys, time, unicodedata, warnings
warnings.filterwarnings('ignore')
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQUI)
KOKORO = os.environ.get('KOKORO', '/tmp/voz/kokoro') + '/'; CACHE = os.environ.get('CACHE_VOZ', '/tmp/voz/cache') + '/'
SR = 24000; KBPS = 24; POR_FICHEIRO = 300_000

# As vozes do Kokoro que se usam: d = Dora, e = Dora de Espanha, s = Sara, a = Alex, n = o Pai Natal, i = Nicola; o resto são inglesas
V = dict(dora=42, edora=28, sara=35, alex=43, santa=44, ealex=29, nicola=36, emma=21, isabella=22, lily=23, alice=20, daniel=24, fable=25, george=26, lewis=27)
# Cada letra é uma pessoa do jogo (ver QUEM_V em 6b): a mistura de vozes, a velocidade e o tom (mais de 1 = mais fino)
ELENCO = {
    'n': ([('dora', .7), ('edora', .3)], .86, 1.0), 'l': ([('alex', .55), ('dora', .45)], .92, 1.22), 'f': ([('edora', 1)], .92, 1.0), 'j': ([('dora', .5), ('sara', .5)], .92, 1.08), 's': ([('dora', 1)], .86, .95),
    'v': ([('edora', .5), ('dora', .5)], .80, .90), 'm': ([('sara', .5), ('dora', .5)], .90, .97), 'b': ([('dora', .65), ('sara', .35)], .92, 1.28), 'i': ([('dora', .65), ('sara', .35)], .90, 1.15), 'g': ([('alex', 1)], .92, 1.0),
    'p': ([('santa', 1)], .90, 1.0), 'k': ([('santa', 1)], .80, .90), 'd': ([('alex', .8), ('santa', .2)], .94, 1.14), 'a': ([('dora', .55), ('alex', .45)], .88, 1.28), 't': ([('santa', .6), ('alex', .4)], .82, .86), 'h': ([('nicola', .4), ('santa', .6)], .86, .92), 'o': ([('nicola', .5), ('santa', .5)], .80, .80),
}
ELENCO_EN = {
    'n': ([('emma', 1)], .82, 1.0), 'l': ([('fable', .5), ('emma', .5)], .84, 1.2), 'i': ([('isabella', .6), ('lily', .4)], .84, 1.1), 'j': ([('lily', 1)], .84, 1.0), 'g': ([('george', 1)], .84, 1.0), 'o': ([('lewis', 1)], .80, .82), 'p': ([('george', 1)], .84, .95), 't': ([('lewis', 1)], .82, .88), 'b': ([('lily', 1)], .86, 1.2),
}

# ---------- Como se pronuncia ----------
# O espeak engana-se nestas palavras: à esquerda como ele as diz (sem as marcas ˈ e ˌ da força), à direita como se devem dizer.
# Ao juntar uma, só se gravam outra vez as frases que a têm
CERTO = {
    'aʒɾak': 'azɾˈak', 'daɾiɐ\u0303m': 'dˈaɾian', 'liunuɾ': 'lˌiunˈoɾ', 'taɾɛk': 'tˈaɾɛk', 'siku': 'sˈikʊ', 'kilu': 'kˈilʊ',              # Azrakh, Darian, Leonor, Tarek, Siku, Kilu
    'muksikʊ': 'mˌuʃˈikʊ', 'menõŋɡwᵻ': 'mˌenˈo\u0303ŋɡᵻ', 'ʃokwᵻ': 'tʃˈɔkwe', 'dᵻli': 'dˈɛli', 'ɡubi': 'ɡˈɔbi', 'kalahaɾi': 'kˌalaˈaɾi',    # Moxico, Menongue, Chokwe, Deli, Gobi, Kalahari
    'aɪnʃtaɪm': 'ˈaɪnʃtaɪn', 'niwtom': 'nˈiutɔn', 'mulɐ\u0303m': 'mulˈan', 'vĩnsi': 'vˈi\u0303ntʃi', 'jᵻti': 'jˈɛti', 'loʃ': 'lˈɔk',              # Einstein, Newton, Mulan, Vinci, Yeti, Loch
    'ᵻɾɔɪ': 'eɾˈɔɪ', 'ᵻɾɔɪʃ': 'eɾˈɔɪʃ', 'kem': 'kˈe\u0303j', 'keɾʊ': 'kˈɛɾʊ', 'keɾᵻʃ': 'kˈɛɾᵻʃ', 'keɾeɪm': 'kˈɛɾeɪm', 'akela': 'akˈɛla', 'akelaʃ': 'akˈɛlaʃ', 'nakela': 'nakˈɛla', 'kebɹa': 'kˈɛbɹa',
    'ɛʃtᵻ': 'ˈeʃtᵻ', 'ɛʃtᵻʃ': 'ˈeʃtᵻʃ', 'nɛʃtᵻ': 'nˈeʃtᵻ', 'nɛʃtᵻʃ': 'nˈeʃtᵻʃ', 'ɛsᵻ': 'ˈesᵻ', 'ɛsᵻʃ': 'ˈesᵻʃ', 'komᵻ': 'kˈɔmᵻ', 'komᵻʃ': 'kˈɔmᵻʃ', 'komeɪm': 'kˈɔmeɪm', 'fomᵻ': 'fˈɔmᵻ', 'toma': 'tˈɔma',
    'tɔʁᵻ': 'tˈoʁᵻ', 'ɡoʃtʊ': 'ɡˈɔʃtʊ', 'ɔljʊ': 'ˈoljʊ', 'meta': 'mˈɛta', 'elmʊ': 'ˈɛlmʊ', 'delta': 'dˈɛlta', 'esa': 'ˈɛsa', 'kõnsɛɾtʊ': 'kˌo\u0303nsˈeɾtʊ', 'sɔpɹʊ': 'sˈopɹʊ', 'tɹɔkʊ': 'tɹˈokʊ', 'pilɔtʊ': 'pilˈotʊ',
    'pɹᵻsa': 'pɹˈɛsa', 'dᵻpɹᵻsa': 'dᵻpɹˈɛsa', 'sɐ\u0303ŋɡwᵻ': 'sˈɐ\u0303ŋɡᵻ', 'bumᵻɾɐ\u0303ŋɡwᵻ': 'bˌumᵻɾˈɐ\u0303ŋɡᵻ', 'kaɾɐ\u0303ŋɡweʒʊ': 'kˌaɾɐ\u0303ŋɡˈeʒʊ', 'kaɾɐ\u0303ŋɡweʒʊʃ': 'kˌaɾɐ\u0303ŋɡˈeʒʊʃ', 'vieɪm': 'vˈeeɪm',
}
CERTO = {unicodedata.normalize('NFD', a): unicodedata.normalize('NFD', b) for a, b in CERTO.items()}
for a, b in list(CERTO.items()):          # o fim da palavra muda com a que vem a seguir: «queres dar», «veem tudo»
    for x, l in (('m', 'nŋ'), ('ʃ', 'ʒz')):
        if a.endswith(x):
            for y in l: CERTO.setdefault(a[:-1] + y, b[:-1] + y if b.endswith(x) else b)
def emenda(f, t):
    fora = []
    for p in re.split('([\\s.,;:!?…-]+)', f):
        k = re.sub('[ˈˌ]', '', p); p = CERTO.get(k, p)
        if k == 'fiʃa' and 'fixa' in t.lower(): p = 'fˈiksa'                   # «fixa» e «ficha» saem iguais do espeak
        if k not in ('kᵻ', 'sᵻ'): p = p.replace('ˈᵻ', 'ˈe')                      # um «e» mudo nunca leva a força da palavra: fecha
        fora.append(re.sub('k([ˈˌ]?[ei])n(?=[tz])', 'k\\1\u0303n', p))          # quinze, quente, quinto: falta-lhes o nariz
    return ''.join(fora).replace('u\u0303ɪ\u0303', 'u\u0303j')          # muito
_esp = None
def pt_fonemas(t, cru=False):
    global _esp
    if _esp is None:
        from piper_tts.phonemize_espeak import EspeakPhonemizer
        _esp = EspeakPhonemizer()
    f = ' '.join(''.join(x) for x in _esp.phonemize('pt', t))
    # o que esta voz percebe melhor: o «e» quase mudo (noite, grande) é «ᵻ», o «lh» é «lj», o «r» depois de outra consoante é «ɹ», e os ditongos nasais levam «j»
    # e o «a» fechado fica «a» aberto, que se percebe melhor e está mais perto de como se fala em Angola
    f = re.sub('ɐ(?!\u0303)', 'a', unicodedata.normalize('NFD', f)).replace('ʲ', '').replace('ɨ', 'ᵻ').replace('ʎ', 'lj').replace('o\u0303ɪ\u0303', 'o\u0303j').replace('ɐ\u0303ɪ\u0303', 'ɐ\u0303j')
    f = re.sub('(?<=[pbtdkɡfv])ɾ', 'ɹ', f).strip()
    return f if cru else emenda(f, t)
_lex = None
EN_MAIS = {'a': 'ə', 'the': 'ðə', 'to': 'tə', 'of': 'əv', 'and': 'ənd', 'an': 'ən', 'darian': 'dˈɛːɹiən', 'mira': 'mˈɪəɹə', 'azrakh': 'ˈæzɹæk', 'aurora': 'əɹˈɔːɹə', 'mestra': 'mˈɛstɹə', 'mia': 'mˈiːə', 'rui': 'ɹˈuːi', 'eva': 'ˈiːvə', 'noa': 'nˈQə', 'rio': 'ɹˈiːQ', 'luis': 'luːˈiːs',
    "what's": 'wˈɒts', 'grandparents': 'ɡɹˈændpˌɛːɹənts', "mother's": 'mˈʌðəz', "father's": 'fˈɑːðəz', "uncle's": 'ˈʌŋkᵊlz', "sister's": 'sˈɪstəz', 'dragons': 'dɹˈæɡənz', 'happened': 'hˈæpənd', 'gets': 'ɡˈɛts', 'opened': 'ˈQpənd', 'congratulations': 'kənɡɹˌætʃʊlˈAʃənz', 'questions': 'kwˈɛstʃənz'}
def en_fonemas(t):
    global _lex
    if _lex is None:
        _lex = {}
        for l in open(KOKORO + 'lexicon-gb-en.txt', encoding='utf8'):
            p, _, f = l.rstrip('\n').partition(' '); _lex.setdefault(p, f.replace(' ', ''))
        _lex.update(EN_MAIS)
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c)); out = []; ps = re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?|[.,!?;:…]", t.replace('’', "'"))
    for i, p in enumerate(ps):
        if not p[0].isalpha(): out.append(p); continue
        k = p.lower(); f = _lex.get(k) or _lex.get(k.rstrip('s'), '') + 's'
        if k == 'the' and i + 1 < len(ps) and ps[i + 1][0].lower() in 'aeio': f = 'ði'
        if k in EN_MAIS and len(ps) < 3 and k in ('a', 'the', 'to', 'of', 'and', 'an'): f = {'a': 'ˈA', 'the': 'ðˈə', 'to': 'tˈuː', 'of': 'ˈɒv', 'and': 'ˈænd', 'an': 'ˈæn'}[k]
        out.append((' ' if out else '') + f)
    return ''.join(out).replace('tʃ', 'ʧ').replace('dʒ', 'ʤ').strip()

# ---------- A voz ----------
_S = None
def motor():
    global _S, TOK, EST
    if _S is None:
        import onnxruntime as ort
        o = ort.SessionOptions(); o.intra_op_num_threads = int(os.environ.get('FIOS', '1')); o.inter_op_num_threads = 1
        _S = ort.InferenceSession(KOKORO + 'model.onnx', o, providers=['CPUExecutionProvider']); TOK = {}
        for l in open(KOKORO + 'tokens.txt', encoding='utf8'):
            s, i = l.rstrip('\n').rsplit(' ', 1); TOK[s] = int(i)
        EST = np.fromfile(KOKORO + 'voices.bin', dtype=np.float32).reshape(-1, 510, 1, 256)
    return _S
UNI = 600; PAUSA = set('.,;:!?…— ')                     # a voz diz quanto dura cada símbolo, em bocados de 25 ms
def canta(f, mix, vel, tom, en=False):
    import soxr
    s = motor(); cs = [c for c in f if c in TOK][:508]; ids = [TOK[c] for c in cs]; w = sum(p for _, p in mix); st = sum(EST[V[v]][min(len(ids), 509)] * (p / w) for v, p in mix).astype(np.float32)
    a, d = s.run(None, {'tokens': np.array([[0, *ids, 0]], dtype=np.int64), 'style': st, 'speed': np.array([vel / tom], dtype=np.float32)})[:2]
    a = apara(a.flatten().astype(np.float32), d.flatten(), cs, en)
    return soxr.resample(a, SR * tom, SR, quality='VHQ').astype(np.float32) if abs(tom - 1) > 1e-3 else a      # mais fino e mais depressa: a velocidade já vinha descontada
# Que tipo de som é cada símbolo: vogais, sopros sem voz, toques (p, t, k...) e os que acabam em sopro
VOG = set('aeiouɐɛɔɪʊᵻəæɑɒʌɜIAQWOY'); SURDAS = set('sʃfθʧ'); TOQUE = set('ptkbdɡʤ'); SIB = set('ʃʒszθʧʤfvS'); PASSO = 240; JAN = np.hanning(480); FRE = np.fft.rfftfreq(480, 1 / SR)
letra = lambda c: c.isalpha() and c not in 'ˈˌː'
def _som(a, i):
    """À volta deste ponto: quanto do som é sopro (agudos), e com que força."""
    x = a[max(0, i - 240):i + 240]; x = np.pad(x, (0, 480 - len(x))) if len(x) < 480 else x
    p = np.abs(np.fft.rfft(x * JAN)) ** 2; return p[FRE > 3000].sum() / max(p.sum(), 1e-12), float(np.sqrt((x * x).mean()))
def _comeca(a, b0, c0, pico, en):
    """Onde começa mesmo a primeira letra, e em quanto tempo se faz entrar. A voz diz que é em b0, mas o som vem uns 50 a 100 ms antes;
    e antes dele há às vezes um som a mais («Água» parecia «Tágua», «storm» parecia «a storm»), que tem de ficar de fora."""
    if en and c0 in VOG: return b0 - int(.035 * SR), .015
    if en and c0 not in SURDAS | TOQUE: return b0 - int(.075 * SR), .015
    if c0 in VOG:                                  # para trás desde o mais forte da vogal, até ela enfraquecer ou haver sopro
        m, i = max((_som(a, j)[1], j) for j in range(max(PASSO, b0 - 1200), b0 + 481, PASSO))
        while i > b0 - int(.13 * SR) and i > PASSO:
            r, e = _som(a, i - PASSO)
            if e < .68 * m or r > .3: break
            i -= PASSO
        return i - PASSO // 2 - (PASSO // 2 if _som(a, i - PASSO)[0] <= .3 else 0), .025
    if c0 in SURDAS:                               # todo o sopro que está antes
        i = b0 - 2 * PASSO
        while i > b0 - int(.14 * SR) and i > PASSO:
            r, e = _som(a, i - PASSO)
            if r < .3 or e < .015 * pico: break
            i -= PASSO
        return i - PASSO // 2, .01
    if c0 in TOQUE:                                # o silêncio que há mesmo antes do toque
        return -min((round(_som(a, j)[1] / pico, 2), -j) for j in range(max(PASSO, b0 - int(.11 * SR)), b0 - PASSO + 1, PASSO))[1] - PASSO // 2, .006
    i = b0
    while i > b0 - int(.09 * SR) and i > PASSO and _som(a, i - PASSO)[1] > .04 * pico: i -= PASSO
    return i - PASSO // 2, .015
def _acaba(a, d, cs, k, pico):
    """Onde acaba a última letra. Depois de uma vogal esta voz deixa um sopro que parecia um «s» («abelha» parecia «abelhas»), e depois de um «s» deixa às vezes uma vogal."""
    u = max(i for i in range(k) if letra(cs[i])); fim = min(len(a), int(d[:1 + k].sum() * UNI) + int((.05 if cs[u] in TOQUE | SIB else .12) * SR)); i0 = max(int(d[0] * UNI), int(d[:1 + u].sum() * UNI) - int(.09 * SR))
    if cs[u] in SIB:
        i = i0; achou = False
        while i < fim:
            r, e = _som(a, i)
            if r > .35 and e > pico * .02: achou = True
            elif achou and (r < .3 or e < pico * .015): break
            i += PASSO
        fim = min(fim, i)
    elif cs[u] not in TOQUE:
        vivo, i = max((_som(a, j)[1], j) for j in range(i0, max(i0 + 1, fim), PASSO))
        while i < fim:
            r, e = _som(a, i)
            if (r > .18 and e < vivo * .5) or e < vivo * .06: break
            i += PASSO
        fim = min(fim, i)
    while fim > i0 + 2400 and _som(a, fim - PASSO)[1] < pico * .012: fim -= PASSO          # o silêncio que sobra não faz falta
    return fim
def apara(a, d, cs, en):
    """Fica só a frase: sem os sons que a voz faz a mais antes e depois, e sem cortar nenhuma letra."""
    k = len(cs)
    while k and cs[k - 1] in PAUSA: k -= 1
    ls = [c for c in cs[:k] if letra(c)]; b0 = int(d[0] * UNI); b1 = int(d[:1 + k].sum() * UNI)
    if not ls: return a[b0:b1]
    pico = max(_som(a, j)[1] for j in range(b0, max(b0 + 1, b1), 480)); ini, f = _comeca(a, b0, ls[0], pico, en); fim = _acaba(a, d, cs, k, pico); ini = max(0, min(ini, fim - 1200))
    b = a[ini:fim].copy(); n = min(int(f * SR), len(b)); b[:n] *= np.linspace(0, 1, n); n = min(int(.03 * SR), len(b) // 2); b[len(b) - n:] *= np.linspace(1, 0, n) ** 1.3
    return b
def nivel(a, alvo=.09):
    """Todas as frases com o mesmo volume."""
    e = np.abs(a); v = a[e > e.max() * .1]; r = np.sqrt((v * v).mean()) if len(v) else 1; b = a * (alvo / max(r, 1e-4)); p = np.abs(b).max()
    return (b * (.92 / p) if p > .92 else b).astype(np.float32)
def diz(voz, en, t):
    mix, vel, tom = (ELENCO_EN.get(voz) or ELENCO_EN['n']) if en else (ELENCO.get(voz) or ELENCO['n'])
    f = en_fonemas(t) if en else pt_fonemas(t)
    return nivel(canta(f, mix, vel, tom, en)), f
def mp3(a):
    import lameenc
    c = lameenc.Encoder(); c.set_bit_rate(KBPS); c.set_in_sample_rate(SR); c.set_channels(1); c.set_quality(2); c.silence()
    return bytes(c.encode((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()) + c.flush())

# ---------- Correr ----------
def marca(s):
    """A mesma conta de marcaV, em 6b: 10 letras por frase."""
    a, b = 0x811c9dc5, 0x9e3779b9; u = s.encode('utf-16-le')
    for i in range(0, len(u), 2):
        c = u[i] | u[i + 1] << 8; a = ((a ^ c) * 0x01000193) & 0xffffffff; b = ((b ^ c) * 0x5bd1e995) & 0xffffffff; b ^= b >> 15
    def b36(n, k):
        d = '0123456789abcdefghijklmnopqrstuvwxyz'; o = ''
        for _ in range(k): o = d[n % 36] + o; n //= 36
        return o
    return b36(a, 7) + b36(b % 46656, 3)
VERSAO = '5'          # subir quando muda a maneira de pronunciar ou de aparar
def cache(v, e, t):
    q = (ELENCO_EN.get(v) or ELENCO_EN['n']) if e else (ELENCO.get(v) or ELENCO['n']); m = [VERSAO, KBPS, e, q, t]
    if e: m += ['sem acentos'] if re.search('[À-ÿ]', t) else []
    else:
        f = pt_fonemas(t)
        if f != pt_fonemas(t, True): m.append(f)          # só as frases com palavras emendadas mudam de nome
    return CACHE + hashlib.sha1(json.dumps(m, ensure_ascii=False).encode()).hexdigest()[:20] + '.mp3'
def main():
    os.makedirs(CACHE, exist_ok=True); L = json.load(open(AQUI + '/frases.json', encoding='utf8')); so = None
    if '--so' in sys.argv: so = tuple(map(int, sys.argv[sys.argv.index('--so') + 1].split('/')))
    if '--recupera' in sys.argv:
        onde = {marca(f"{'e' if e else 'p'}|{v}|{k}"): cache(v, e, t) for v, e, k, t, g in L}; n = 0
        for nome, hs, ls in json.load(open(RAIZ + '/voz/indice.json'))['f']:
            d = open(f'{RAIZ}/voz/{nome}', 'rb').read(); p = 0
            for i, x in enumerate(ls):
                c = onde.get(hs[i * 10:i * 10 + 10])
                if c and not os.path.exists(c): open(c, 'wb').write(d[p:p + x]); n += 1
                p += x
        print(n, 'gravações recuperadas de voz/'); return
    if '--arruma' not in sys.argv:
        falta = [(v, e, t) for v, e, k, t, g in L if not os.path.exists(cache(v, e, t))]; falta = list(dict.fromkeys(falta))
        if so: falta = [x for x in falta if int(hashlib.md5(x[2].encode()).hexdigest(), 16) % so[1] == so[0]]
        print(len(falta), 'por gravar', flush=True); t0 = time.time(); seg = 0
        for i, (v, e, t) in enumerate(falta):
            c = cache(v, e, t)
            if os.path.exists(c): continue
            a, _ = diz(v, e, t); seg += len(a) / SR; d = mp3(a); open(c + f'.{os.getpid()}', 'wb').write(d); os.replace(c + f'.{os.getpid()}', c)
            if i % 100 == 99: print(f'{i + 1}/{len(falta)}  {seg / 60:.1f} min de voz em {(time.time() - t0) / 60:.1f} min', flush=True)
    if so: return
    # arrumar: as frases que se dizem seguidas ficam no mesmo ficheiro. Um ficheiro antigo onde tudo continua certo não se mexe:
    # assim, mudar dez frases só muda dois ou três ficheiros no link
    pasta = RAIZ + '/voz'; os.makedirs(pasta, exist_ok=True); quer = {}; falta = 0
    for v, e, k, t, g in L:
        c = cache(v, e, t); h = marca(f"{'e' if e else 'p'}|{v}|{k}")
        if h in quer: continue
        if not os.path.exists(c): falta += 1; continue
        quer[h] = (open(c, 'rb').read(), g)
    ind = []; ja = set()
    if os.path.exists(pasta + '/indice.json') and '--tudo' not in sys.argv:
        for nome, hs, ls in json.load(open(pasta + '/indice.json'))['f']:
            if not os.path.exists(f'{pasta}/{nome}'): continue
            d = open(f'{pasta}/{nome}', 'rb').read(); ms = [hs[i:i + 10] for i in range(0, len(hs), 10)]; p = 0; certo = sum(ls) == len(d)
            for h, n in zip(ms, ls): certo = certo and h in quer and quer[h][0] == d[p:p + n]; p += n
            if certo: ind.append([nome, hs, ls]); ja.update(ms)
    fs = []; at = None; grupo = None; num = 1 + max([int(x[0][:3]) for x in ind], default=-1)
    for h, (d, g) in quer.items():
        if h in ja: continue
        if at is None or at['n'] + len(d) > POR_FICHEIRO or (g != grupo and at['n'] > POR_FICHEIRO * .55): at = {'h': [], 'l': [], 'd': [], 'n': 0}; fs.append(at)
        grupo = g; at['h'].append(h); at['l'].append(len(d)); at['d'].append(d); at['n'] += len(d)
    ficam = {x[0] for x in ind}; tirados = [x for x in os.listdir(pasta) if x.endswith('.mp3') and x not in ficam]
    for x in tirados: os.remove(pasta + '/' + x)
    novos = []
    for i, f in enumerate(fs):
        d = b''.join(f['d']); nome = f'{num + i:03}-{hashlib.sha1(d).hexdigest()[:6]}.mp3'; open(f'{pasta}/{nome}', 'wb').write(d); ind.append([nome, ''.join(f['h']), f['l']]); novos.append(nome)
    json.dump({'v': 1, 'f': ind}, open(pasta + '/indice.json', 'w'), separators=(',', ':'))
    tot = sum(sum(x[2]) for x in ind); print(f"{len(quer)} frases em {len(ind)} ficheiros, {tot / 1e6:.1f} MB, {tot * 8 / KBPS / 1000 / 60:.0f} minutos; faltam {falta}")
    print(f"ficheiros novos: {len(novos)}; tirados: {len(set(tirados) - set(novos))}"); print('tirar do link:', ' '.join(sorted(set(tirados) - set(novos))))
if __name__ == '__main__': main()
