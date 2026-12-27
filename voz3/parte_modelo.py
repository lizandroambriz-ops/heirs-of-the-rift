"""Parte o modelo de voz (kokoro/model.onnx) em dois: a.onnx decide como se diz (pouco trabalho) e b.onnx faz o som (quase todo o trabalho).
   O OpenVINO faz a segunda parte muito mais depressa, mas não conhece dois passos da primeira. Uso: python parte_modelo.py /tmp/voz/kokoro /tmp/voz/partido"""
import onnx, sys, os
from onnx import helper, TensorProto
de, para = sys.argv[1], sys.argv[2]; os.makedirs(para, exist_ok=True); m = onnx.load(de + '/model.onnx'); g = m.graph; ini = {i.name: i for i in g.initializer}; prod = {o: n for n in g.node for o in n.output}
CORTE = ['/MatMul_1_output_0', '/If_output_0', '/If_1_output_0', '/Slice_2_output_0']
def usa(n):                       # o que um nó lê, também dentro dos seus ramos
    r = [i for i in n.input if i]
    for a in n.attribute:
        for s in ([a.g] if a.type == onnx.AttributeProto.GRAPH else a.graphs): d = {o for q in s.node for o in q.output} | {i.name for i in s.initializer} | {i.name for i in s.input}; r += [i for q in s.node for i in usa(q) if i not in d] + [o.name for o in s.output if o.name not in d]
    return r
def tira(saidas, entradas, nome):
    vis, pilha, inis = set(), list(saidas), set()
    while pilha:
        t = pilha.pop()
        if t in entradas: continue
        if t in ini: inis.add(t); continue
        n = prod.get(t)
        if n is None or id(n) in vis: continue
        vis.add(id(n)); pilha += usa(n)
    nos = [n for n in g.node if id(n) in vis]; ent = [i for i in g.input if any(i.name in usa(n) for n in nos)] if not entradas else [helper.make_tensor_value_info(e, TensorProto.FLOAT, d) for e, d in entradas.items()]
    q = helper.make_graph(nos, nome, ent, [helper.make_empty_tensor_value_info(s) if s not in TIPOS else helper.make_tensor_value_info(s, *TIPOS[s]) for s in saidas], [ini[i] for i in inis]); r = helper.make_model(q, opset_imports=m.opset_import); r.ir_version = m.ir_version; onnx.save(r, f'{para}/{nome}.onnx'); print(nome, len(nos), 'nós', [i.name for i in ent])
D = {CORTE[0]: [1, 512, 'q'], CORTE[1]: [1, 'f'], CORTE[2]: [1, 'f'], CORTE[3]: [1, 128]}; dur = g.output[1].name; TIPOS = {**{k: (TensorProto.FLOAT, v) for k, v in D.items()}, 'audio': (TensorProto.FLOAT, None), dur: (g.output[1].type.tensor_type.elem_type, None)}
tira([*CORTE, dur], {}, 'a'); tira(['audio'], D, 'b')
