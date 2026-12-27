/* =====================================================================
   1j. OS CASOS DOS CAPÍTULOS 9 A 12: mensagens em código, suspeitos, quem
   mente, e o mapa dos sete reinos  (aqui não se desenha nada)
   ===================================================================== */
/* ---------- Capítulo 9, Os Sete Abismos: J.feitos.c9 ----------
   0 = ainda não leu a mensagem; 1 = leu-a; 2 = descobriu o espião; 3 = passou pelos vigias;
   4 a 6 = fechaduras já abertas; 7 = disse que não à sétima cadeira; 8 = venceu o Vigia */
const passo9 = () => J.feitos.c9 || 0, FECHOS9 = ['matematica', 'ingles', 'cultura'];
/* ---------- Capítulo 11, A Traição de Darian: J.feitos.c11 ----------
   0 = ainda não ouviu as testemunhas; 1 = já sabe quem foi; 2 = ficou de pé no torneio; 3 = venceu o Darian */
const passo11 = () => J.feitos.c11 || 0;

/* ---------- Mensagens em código ----------
   [grau, [três palavras], a frase inteira]. Sem acentos, porque os códigos são só de letras */
const MENSAGENS = [
  [0, ['LUA', 'RIO', 'PONTE'], 'Quando houver lua, junto ao rio, debaixo da ponte.'], [0, ['SETE', 'NOITE', 'PORTA'], 'Somos sete. Vem de noite, e bate à porta.'], [0, ['MAPA', 'POÇO', 'CORVO'].map(p => p.replace('Ç', 'C')), 'O mapa está no poço. Assinado: o Corvo.'],
  [1, ['SOMBRA', 'CADEIRA', 'VAZIA'], 'Tragam a sombra. A cadeira está vazia.'], [1, ['CAPUZ', 'LANTERNA', 'PONTE'], 'De capuz, com uma lanterna, na ponte.'], [1, ['ESCUTA', 'MERCADO', 'SEGUE'], 'Escuta no mercado, e segue a sombra.'],
  [2, ['ESCONDERIJO', 'DEBAIXO', 'PONTE'], 'O esconderijo fica debaixo da ponte.'], [2, ['CADEIRAS', 'DRAGONETE', 'SILENCIO'], 'Sete cadeiras, um dragonete e muito silêncio.'], [2, ['MENSAGEIRO', 'CASTELO', 'FECHADURA'], 'O mensageiro do castelo sabe abrir a fechadura.'],
];
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', FIGURAS_C = ['estrela', 'circulo', 'quadrado', 'triangulo', 'coracao', 'gota', 'lua', 'cruz', 'coroa', 'losango'];
/* tipo: 0 = cada letra é um desenho; 1 = cada letra é o seu número no alfabeto; 2 = cada letra andou uma casa para a frente */
function geraCifra(palavra, gr) {
  const letras = [...palavra], usadas = [...new Set(letras)], outras = baralha([...ABC].filter(c => !usadas.includes(c))), extra = outras.slice(0, Math.max(2, 8 - usadas.length)); let codigo, chave = null;
  if (gr < 1) { const figs = baralha(FIGURAS_C), mapa = {}; usadas.concat(extra).slice(0, figs.length).forEach((c, k) => (mapa[c] = figs[k])); codigo = letras.map(c => mapa[c]); chave = Object.keys(mapa).sort().map(c => [c, mapa[c]]); }
  else if (gr < 2) codigo = letras.map(c => String(ABC.indexOf(c) + 1)); else codigo = letras.map(c => ABC[(ABC.indexOf(c) + 1) % 26]);
  return { tipo: lim(gr, 0, 2), letras, codigo, chave, teclas: baralha(usadas.concat(extra).slice(0, Math.max(8, usadas.length + 1))) };
}

/* ---------- Os suspeitos: quem é, onde estava e o que levava ---------- */
const CAPAS_S = { vermelha: ['vermelha', 'red', '#d0304a', '#96203a'], azul: ['azul', 'blue', '#2f7fe0', '#1f57a4'], verde: ['verde', 'green', '#4c9a3f', '#33702a'], amarela: ['amarela', 'yellow', '#f0b429', '#c08512'] };
const LEVA_S = { lanterna: ['uma lanterna', 'a lantern'], mapa: ['um mapa', 'a map'], corda: ['uma corda', 'a rope'], livro: ['um livro', 'a book'] };
const SITIO_S = { mercado: ['no mercado', 'at the market'], ponte: ['na ponte', 'on the bridge'], moinho: ['no moinho', 'at the mill'], poco: ['no poço', 'at the well'] };
/* Inventa os suspeitos e as pistas: só um serve a todas, e cada pista faz falta */
function geraSuspeitos(gr) {
  const n = gr < 1 ? 4 : 6; for (let v = 0; v < 4000; v++) {
    const cs = algumas(Object.keys(CAPAS_S), 3), ls = algumas(Object.keys(LEVA_S), 3), ss = algumas(Object.keys(SITIO_S), 3), l = [], ja = new Set(); while (l.length < n) { const p = { c: escolhe(cs), l: escolhe(ls), s: escolhe(ss) }, k = p.c + p.l + p.s; if (!ja.has(k)) { ja.add(k); l.push(p); } }
    const certa = inteiro(0, n - 1), T = l[certa], nao = (x, y) => escolhe(x.filter(z => z !== y)), c2 = nao(cs, T.c), l2 = nao(ls, T.l), s2 = nao(ss, T.s);
    const PT = [{ k: 'c', txt: `Tinha uma capa ${CAPAS_S[T.c][0]}.`, ok: p => p.c === T.c }, { k: 'l', txt: `Levava ${LEVA_S[T.l][0]}.`, ok: p => p.l === T.l }, { k: 's', txt: `Estava ${SITIO_S[T.s][0]}.`, ok: p => p.s === T.s }, { k: 'c', nao: 1, txt: `A capa não era ${CAPAS_S[c2][0]}.`, ok: p => p.c !== c2 }, { k: 'l', nao: 1, txt: `Não levava ${LEVA_S[l2][0]}.`, ok: p => p.l !== l2 }, { k: 's', nao: 1, txt: `Não estava ${SITIO_S[s2][0]}.`, ok: p => p.s !== s2 }];
    const EN = [{ k: 's', en: 1, txt: `Where was he? He was ${SITIO_S[T.s][1]}.`, pt: `Onde estava ele? Estava ${SITIO_S[T.s][0]}.`, ok: p => p.s === T.s }, { k: 'l', en: 1, txt: `What did he have? He had ${LEVA_S[T.l][1]}.`, pt: `O que tinha ele? Tinha ${LEVA_S[T.l][0]}.`, ok: p => p.l === T.l }, { k: 'c', en: 1, txt: `Who was he? The man in ${CAPAS_S[T.c][1]}.`, pt: `Quem era ele? O homem de ${CAPAS_S[T.c][0].replace('vermelha', 'vermelho').replace('amarela', 'amarelo')}.`, ok: p => p.c === T.c }];
    const en = escolhe(EN), pool = PT.filter(q => q.k !== en.k && (gr > 0 || !q.nao || Math.random() < 0.4) && (gr < 2 || q.nao || Math.random() < 0.35)), a = escolhe(pool), b = escolhe(pool.filter(q => q !== a && !(q.k === a.k && (!a.nao || !q.nao)))); if (!a || !b) continue;
    const ps = baralha([en, a, b]), serve = x => l.filter(p => x.every(q => q.ok(p))).length; if (serve(ps) !== 1) continue; if (gr > 0 && ps.some((q, i) => serve(ps.filter((z, j) => j !== i)) < 2)) continue; if (gr < 1 && serve(ps.slice(0, 1)) < 2) continue;
    return { l, certa, pistas: ps, falha: i => ps.find(q => !q.ok(l[i])) };
  }
}

/* ---------- Verdade ou mentira: só uma pessoa mente ----------
   No primeiro grau vê-se a mentira no desenho. Nos outros, é preciso pensar: se este mentisse, os outros podiam estar todos a dizer a verdade? */
const GENTE_M = ['c0', 'c1', 'c2', 'c3', 'c4'], artC = q => (colega(q).f ? 'a' : 'o');      // os colegas da Academia
function geraMentira(gr) {
  if (gr < 1) {
    const n = 3, qs = algumas(GENTE_M, n), cs = algumas(Object.keys(CAPAS_S), n), ls = algumas(Object.keys(LEVA_S), n), l = qs.map((q, i) => ({ q, art: artC(q), c: cs[i], l: ls[i] })), certa = inteiro(0, n - 1), lados = ['do lado esquerdo', 'no meio', 'do lado direito'];
    const ditos = l.map((p, i) => { const m = i === certa, outra = (x, y) => escolhe(Object.keys(x).filter(z => z !== y)), t = escolhe([0, 1, 2]); return t === 0 ? `A minha capa é ${CAPAS_S[m ? outra(CAPAS_S, p.c) : p.c][0]}.` : t === 1 ? `Eu tenho ${LEVA_S[m ? outra(LEVA_S, p.l) : p.l][0]}.` : `Eu estou ${lados[m ? (i + inteiro(1, 2)) % 3 : i]}.`; });
    return { olha: 1, l, ditos, certa, pede: 'Olha bem para eles. Quem está a mentir?', porque: () => `É ${l[certa].art} ${nomeColega(l[certa].q)}: basta olhar!` };
  }
  const n = gr < 2 ? 3 : 4; for (let v = 0; v < 6000; v++) {
    const l = algumas(GENTE_M, n).map(q => ({ q, art: artC(q), nome: nomeColega(q) })), o = p => `${p.art} ${p.nome}`, tipos = [i => ({ txt: 'Não fui eu.', ok: c => c !== i }), i => { const k = escolhe([...l.keys()].filter(x => x !== i)); return { txt: `Foi ${o(l[k])}.`, ok: c => c === k }; }, i => { const k = escolhe([...l.keys()].filter(x => x !== i)); return { txt: `Não foi ${o(l[k])}.`, ok: c => c !== k }; }, i => { const [a, b] = algumas([...l.keys()].filter(x => x !== i), 2); return n > 3 ? { txt: `Foi ${o(l[a])} ou ${o(l[b])}.`, ok: c => c === a || c === b } : { txt: `Não foi ${o(l[a])}.`, ok: c => c !== a }; }];
    const ds = l.map((p, i) => escolhe(tipos)(i)); if (new Set(ds.map(d9 => d9.txt)).size < Math.min(n, 3)) continue; const sols = [...l.keys()].filter(c => ds.filter(d9 => !d9.ok(c)).length === 1); if (sols.length !== 1) continue;
    const foi = sols[0], mente = ds.findIndex(d9 => !d9.ok(foi)), quer = gr > 1 && Math.random() < 0.5 ? 'mente' : 'foi', certa = quer === 'foi' ? foi : mente;
    return { l, ditos: ds.map(d9 => d9.txt), certa, foi, mente, pede: quer === 'foi' ? 'Só uma pessoa mente. Quem abriu o portão?' : 'Só uma pessoa mente. Quem é?', porque: () => `Foi ${o(l[foi])}. Assim, só ${o(l[mente])} é que mente, quando diz: «${ds[mente].txt}»` };
  }
}

/* ---------- Os sete reinos de Eryndor ----------
   [nome, fenda, o que se diz dele]. Pela ordem das cores em COR_R (3j). A fenda -1 é a aldeia */
const REINOS = [
  ['Reino das Raízes', 0, 'Uma floresta tão antiga que as árvores têm nome.'], ['Reino do Gelo', 1, 'Montanhas brancas e lagos onde se anda a pé.'], ['Reino do Fogo', 2, 'Rios de lava e a melhor forja do mundo.'], ['Reino do Corvo', 3, 'O castelo mais alto. E o mais escuro.'],
  ['Reino do Mar', 5, 'Ilhas, corais e barcos de todas as cores.'], ['Reino da Tempestade', 6, 'Ilhas que voam por cima das nuvens.'], ['Reino do Sol', -1, 'É o nosso! No meio dele fica a nossa aldeia.'],
];
const temMundo = () => !!J.feitos.mapa7 || !!J.feitos.cap9 || J.fechadas > MAR || !!J.rei;
