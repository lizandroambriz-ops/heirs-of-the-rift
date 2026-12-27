/* =====================================================================
   2k. OS SÍTIOS DOS ÚLTIMOS CAPÍTULOS: a escola velha, a memória do
   Malakar, as cinco portas e a Fenda Sem Fim  (aqui não se desenha nada)
   ===================================================================== */
Object.assign(CORPOS, { sombraM: { r: 15, vida: 4, vel: 96, perto: 54, peso: 0.8, golpes: ['pulo'] }, sombraG: { r: 44, vida: 60, vel: 40, perto: 120, peso: 99, golpes: ['salta', 'onda'] } });
/* ---------- A escola velha. Sala 0 = a aula; sala 1 = a memória do Malakar ---------- */
const VEL = {
  /* onde está cada memória: a mesa, o quadro, a estante e o livro acorrentado */
  pedacos: [{ x: -196, y: 46 }, { x: 0, y: -196 }, { x: 214, y: -92 }, { x: 160, y: 142 }], arena: { x: 0, y: -10, r: 222 },
};
function criarVelha(sala) {
  const mesas = [[-250, -60], [-120, -40], [-250, 110], [-60, 90], [70, 30], [250, 60]].map(([x, y], i) => ({ x, y, r: 24, tipo: 'coisa', nome: 'velha.mesa', v: i / 6 }));
  const S = sala ? { A: 430, B: 400, entrada: { x: 0, y: 150 }, saida: null, obst: [], pessoas: [] }
    : { A: 420, B: 380, entrada: { x: 0, y: 270 }, saida: { x: -200, y: 268 }, obst: [...mesas, { x: -196, y: 14, r: 26, tipo: 'coisa', nome: 'velha.mesa', v: 0.95 }, { x: 0, y: -236, r: 40, tipo: 'coisa', nome: 'velha.quadro' }, { x: 256, y: -140, r: 34, tipo: 'coisa', nome: 'velha.estante' }, { x: 320, y: 10, r: 34, tipo: 'coisa', nome: 'velha.estante', v: 0.7 }, { x: 160, y: 108, r: 20, tipo: 'coisa', nome: 'velha.banco' }, { x: -330, y: 200, r: 21, tipo: 'coisa', nome: 'ruina.coluna' }, { x: 330, y: 210, r: 21, tipo: 'coisa', nome: 'ruina.coluna' }], pessoas: [['mestra', 70, 262]] };
  const m = criarLugar('velha', { ...S, sala, semente: 180 + sala, dz: 6, pele: sala ? 'abismo' : 'ruina', enf: 'ruina', nEnf: sala ? 0 : 60 });
  if (!sala) m.muralT = { x: -330, y: -150, r: 40 }; if (!sala) m.obst.push({ x: -330, y: -170, r: 34, tipo: 'nada', muro: 1 }); return m;
}
const pertoL = (q, r) => Math.hypot(q.x - M.luis.x, q.y - M.luis.y) - r;
LUGAR.velha = {
  passo(dt) { passoPessoas(dt); if (M.mem) passoMemoria(dt); },
  contexto(op) {
    if (M.sala) return; VEL.pedacos.forEach((q, k) => { if (!temMemoria(k)) op.push([pertoL(q, 66), 'Tocar', { t: 'lugar', a: 'pedaco', k }]); }); if (passo18() < 3) op.push([Math.hypot(M.muralT.x - M.luis.x, M.muralT.y + 26 - M.luis.y) - 78, passo18() > 1 ? 'Espelho' : 'Mural', { t: 'lugar', a: 'mural' }]); pertoP(op);
  },
};

/* ---------- A memória do Malakar: toda a força do mundo, e mesmo assim não chega ----------
   Cada sombra que cai faz nascer outras duas. Depois vem a grande, com um escudo que só se parte com a resposta certa.
   Mas ele já não se lembra de nada: as letras estão trocadas. Aqui não se ganha nem se perde */
function comecaMemoria() {
  levantaAca(VEL.arena.x, VEL.arena.y + 60); M.anel = { ...VEL.arena }; M.mascara = 'malakar'; Object.assign(M.luis, { invul: 1.2, vida: vidaMax(), dragao: 0 }); M.mem = { t: 0, fase: 0, mortos: 0, nasce: [], maus: 0, tem: null }; for (let k = 0; k < 4; k++) nasceSombra(k * 1.6); diz('memoria', {}); return M.mem;
}
function nasceSombra(a) { const A2 = VEL.arena, r = A2.r * 0.78; return criarBicho('sombraM', 44, A2.x + Math.cos(a) * r, A2.y + Math.sin(a) * r * 0.9, { mem: true, alerta: true, vidaMax: 3.2, cd: entre(0.8, 1.8), murro: 0.4, nasce: 0.4 }); }
/* Uma sombra caiu: vêm mais duas */
function caiSombra(m) { const Q = M.mem; m.morto = true; M.monstros = M.monstros.filter(o => o !== m); if (!Q) return; Q.mortos++; diz('sombraCai', { x: m.x, y: m.y, n: Q.mortos }); if (Q.fase < 1) for (let k = 0; k < 2; k++) Q.nasce.push(0.35 + k * 0.25); }
function passoMemoria(dt) {
  const Q = M.mem, L = M.luis; if (M.parado || Q.fase > 1) return; Q.t += dt; for (const p in L.cds) if (L.cds[p] > 0) L.cds[p] -= dt * 2;      // toda a força do mundo: os poderes voltam logo
  for (let i = Q.nasce.length - 1; i >= 0; i--) { Q.nasce[i] -= dt; if (Q.nasce[i] <= 0) { Q.nasce.splice(i, 1); if (M.monstros.length < 11) nasceSombra(Math.random() * TAU); } }
  if (Q.fase < 1 && (Q.t > 19 || Q.mortos > 15)) { Q.fase = 1; Q.t = 0; Q.nasce = []; const g9 = criarBicho('sombraG', 76, VEL.arena.x, VEL.arena.y - 96, { mem: true, alerta: true, vidaMax: 999, cd: 1.6, murro: 0.5, nasce: 0.8, prova: true, nome: 'A Sombra' }); M.chefe = g9; g9.nunca = 1; poeRunas(g9); diz('sombraG', { m: g9 }); }
  if (Q.fase === 1 && (Q.t > 17 || Q.maus > 2)) { Q.fase = 2; M.parado = 'fala'; M.tiros = []; M.marcas = []; M.ondas = []; diz('engolido', {}); }
}
/* Os cristais com letras que ele já não sabe ler: nenhum está certo */
const RUNAS = ['△◇', '○□', '☆△', '◇○◇', '□☆', '✕○', '△△✕', '◇□'];
function poeRunas(m) {
  const l = algumas(RUNAS, 5), A2 = VEL.arena; m.esc = { h: 'logica', runa: 1, q: { txt: `${l[4]} = ?`, cru: true, certa: null, opcoes: l.slice(0, 4) }, t: 0 }; M.objs = M.objs.filter(o => !o.doChefe);
  l.slice(0, 4).forEach((v, k) => { const an = Math.PI / 4 + k / 4 * TAU; M.objs.push({ tipo: 'cristal', doChefe: true, valor: v, x: A2.x + Math.cos(an) * A2.r * 0.64, y: A2.y + Math.sin(an) * A2.r * 0.6, r: 16, t: 0, bate: o => { M.mem.maus++; M.objs = M.objs.filter(q => !q.doChefe); diz('errado', { x: o.x, y: o.y }); diz('runaErrada', { n: M.mem.maus }); setTimeoutJogo(1, () => { if (M.mem && M.mem.fase === 1) poeRunas(m); }); } }); });
}

/* ---------- As cinco portas: um corredor por porta e, no fim, a sala do Darian ---------- */
const POR = { arena: { x: 0, y: -6, r: 186 }, porta: -262, guarda: { x: 0, y: -176 } };
function criarPortas(sala) {
  const colunas = l => l.map(([x, y]) => ({ x, y, r: 21, tipo: 'coisa', nome: 'ruina.coluna' })), fim9 = sala > 4, m = criarLugar('portas', { sala, A: fim9 ? 430 : 380, B: 390, semente: 190 + sala, entrada: { x: 0, y: 284 }, saida: { x: -170, y: 286 }, dz: 7, pele: 'ruina', enf: 'ruina', nEnf: 46, obst: colunas(fim9 ? [[-330, 170], [330, 170], [-330, -190], [330, -190]] : [[-292, 130], [292, 130], [-292, -70], [292, -70]]), pessoas: fim9 ? [['mira', 78, 268]] : [['mira', 74, 270]] });
  if (!fim9) { poePortaS(m, 0, POR.porta); if (passo19() > sala) { m.aberta = true; m.portaT = 9; m.obst = m.obst.filter(o => o !== m.trinco); } else m.pessoas.push(novoAluno('g' + GUARDA19[sala], POR.guarda.x, POR.guarda.y, 0, { fixo: 1, guarda19: 1 })); }
  else if (passo19() < 6) m.pessoas.push(novoAluno('darianC', 0, -96, 0, { fixo: 1, preso19: 1 })); else m.pessoas.push(novoAluno('darian', -70, 262, 0, { fixo: 1 }));
  return m;
}
LUGAR.portas = {
  passo(dt) { passoPessoas(dt); if (M.portaT !== undefined && M.aberta) M.portaT += dt; if (M.porta) passaPorta(); },
  contexto(op) { if (M.chefe) return; const g9 = M.pessoas.find(p => p.guarda19 || p.preso19); if (g9) op.push([pertoL(g9, g9.guarda19 ? 104 : 118), 'Falar', { t: 'lugar', a: g9.guarda19 ? 'guarda' : 'darian' }]); for (const p of M.pessoas) if (p !== g9) op.push([dist(p, M.luis) - 62, 'Falar', { t: 'lugar', a: 'pessoa', p }]); },
};

/* ---------- A Fenda Sem Fim ---------- */
const SF = { arena: { x: 0, y: -20, r: 224 } };
function criarSemFim() { const m = criarLugar('semfim', { A: 460, B: 420, semente: 233, entrada: { x: 0, y: 300 }, saida: { x: -150, y: 312 }, dz: 7, pele: 'abismo', enf: 'ruina', nEnf: 60, limpo: SF.arena, pessoas: [] }); m.andar = 0; m.certas = 0; return m; }
LUGAR.semfim = { passo(dt) { passoPessoas(dt); }, contexto(op) { if (!M.peleja && !M.chefe) op.push([pertoL(SF.arena, 150), 'Começar', { t: 'lugar', a: 'comeca' }]); } };
/* Os seis campeões ajudam na grande batalha: cada um no seu portão */
const CAMP_AJUDA = { r0: { longe: 210, cad: 1.2, mult: 1, bala: 'luzA' }, r1: { longe: 0, cad: 0.8, mult: 1, vel: 200, alc: 34 }, r2: { longe: 0, cad: 1.2, mult: 1.7, vel: 170, alc: 38 }, r3: { longe: 0, cad: 0.7, mult: 0.95, vel: 205, alc: 34 }, r4: { longe: 0, cad: 0.75, mult: 0.95, vel: 215, alc: 36 }, r5: { longe: 240, cad: 0.95, mult: 1, bala: 'flecha' } };
const amigoF = q => AMIGOS[q] || { nome: nomeColega(q), ...CAMP_AJUDA[q] };
function juntaCampeoes() { if (aliados() < 6) return false; CAMPEOES.forEach((c, i) => { const l = NOMES_L[i % 4], P = PORTAS[l]; M.amigos.push({ q: c.q, x: P.x - P.nx * 90 + (i > 3 ? 40 : 0), y: P.y - P.ny * 90, vira: 1, t: i, anda: 0, golpeT: 1, gesto: 0 }); }); return true; }
