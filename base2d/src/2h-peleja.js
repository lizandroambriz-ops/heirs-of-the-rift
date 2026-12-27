/* =====================================================================
   2h. LUTAS COM MUITA GENTE: equipas de três contra três e todos contra
   todos  (aqui não se desenha nada)
   Cada lutador é um monstro com:
     pel = está nesta luta; eq = a equipa ('A' é a do herói); aliado = é amigo;
     rv = quem ele persegue agora (null = o herói); fora = segundos caído.
   Entre eles, cada golpe tira uma parte da vida, e não um número certo:
   assim a luta dura o mesmo, sejam eles fracos ou fortes. Os amigos batem
   devagar: ajudam, mas quem decide a luta é o herói.
   ===================================================================== */
Object.assign(CORPOS, { guardiaoP: { r: 25, vida: 40, vel: 66, perto: 74, peso: 5, golpes: ['corteG'] } });
const alvoDe = m => (m.rv && !m.rv.morto && !(m.rv.fora > 0) ? m.rv : M.luis);
const outraEq = (a, b) => a !== b && b.pel && a.eq !== b.eq && !b.morto && !(b.fora > 0) && !(b.nasce > 0);
const restamPel = () => M.monstros.filter(m => m.pel && !m.aliado && !m.morto).length > (M.peleja && M.peleja.ate || 0);
/* Um golpe que acertou em alguém: no herói conta como sempre, nos outros tira uma parte da vida */
function acerta(a, dano, m, emp) {
  if (a === M.luis) return fereLuis(dano, m, emp); if (!m.pel || m.eq === a.eq || a.morto || a.fora > 0 || a.livreT > 0) return false;
  const n = dist(m, a) || 1, chao = a.nunca || 0; a.vida = Math.max(a.vidaMax * chao, a.vida - a.vidaMax * dano * (m.aliado ? 0.0026 : a.aliado ? 0.0064 : 0.005) * (m.bateE || 1)); a.dor = 0.14; a.pop = 0.12; a.livreT = 0.5; a.ex += (a.x - m.x) / n * 150 / a.peso; a.ey += (a.y - m.y) / n * 150 / a.peso;
  diz('golpeL', { m: a, por: m }); if (a.vida <= 0) tomba(a, m); return true;
}
function tomba(a, por) {
  a.acao = null; a.some = 0; a.alt = 0; a.vx = a.vy = 0; if (a.aliado) { a.vida = 0; a.fora = 8; diz('amigoCai', { m: a }); return; }
  a.morto = true; diz('tombou', { m: a, por }); if (!restamPel()) acabaPeleja(true);
}
/* Escolhe quem vai perseguir. Nunca vão todos ao herói ao mesmo tempo */
function escolheRv(m) {
  m.trocaT = entre(3.5, 7); const l = M.monstros.filter(q => outraEq(m, q)).sort((a, b) => dist(a, m) - dist(b, m)), P = M.peleja, heroi = !m.aliado && M.luis.vida > 0;
  if (heroi) { const la = M.monstros.filter(q => q !== m && q.pel && !q.aliado && !q.morto && !q.rv).length, max = !l.length ? 9 : P.max || 1; if (la < max && (!l.length || dist(M.luis, m) < dist(l[0], m) * 1.6 || la < 1)) { m.rv = null; return true; } }
  m.rv = l.length ? l[Math.random() < 0.7 ? 0 : Math.min(1, l.length - 1)] : null; return !!m.rv || heroi;
}
/* Devolve verdadeiro se este lutador, agora, não luta: está caído, ou não tem com quem */
function passoLutador(m, dt) {
  if (m.livreT > 0) m.livreT -= dt; const L = M.luis;
  if (m.fora > 0) { m.fora -= dt * (dist(m, L) < 56 ? 4 : 1); m.vx = m.vy = m.anda = 0; m.humor = 'tonto'; m.acao = null; if (m.fora <= 0) { m.fora = 0; m.vida = m.vidaMax * 0.55; m.livreT = 1.2; m.trocaT = 0; diz('levantou', { m }); } return true; }
  if (!M.peleja || M.peleja.fim) { m.acao = null; m.vx = m.vy = m.anda = 0; m.humor = 'calmo'; return true; }
  if (m.rv ? m.rv.morto || m.rv.fora > 0 : m.aliado) m.trocaT = 0; m.trocaT = (m.trocaT || 0) - dt; if (m.trocaT <= 0 && !m.acao) m.temRv = escolheRv(m);
  if (m.temRv) return false; m.humor = 'calmo'; m.anda = 0; return true;
}
/* As balas, as marcas no chão e as ondas também acertam nos lutadores das outras equipas */
function balaPel(b) { for (const q of M.monstros) if (outraEq(b.m, q) && Math.hypot(q.x - b.x, q.y - 12 - b.y) < q.r + b.r) { acerta(q, b.dano, b.m); b.vida = 0; return; } }
function marcaPel(q) { for (const a of M.monstros) if (outraEq(q.m, a) && Math.hypot(q.x - a.x, (q.y - a.y) * 1.15) < q.raio + a.r * 0.6) acerta(a, q.dano, q.m); }
function ondaPel(o) { o.foram = o.foram || new Set(); for (const a of M.monstros) if (!o.foram.has(a) && outraEq(o.m, a) && Math.abs(dist(a, o) - o.r) < 18) { o.foram.add(a); acerta(a, o.dano, o.m); } }

/* Começa uma luta destas.
   op = { lugar: {x,y,r}, nossos: [fichas], deles: [fichas], todos: cada um por si, max: quantos podem ir ao herói, tentou, vence, perde }
   ficha = { esp, quem, nome, nivel, vida, murro, golpes, perto, r, bate, nunca } */
function comecaPeleja(op) {
  const A2 = op.lugar, L = M.luis, n = Math.min(7, op.tentou || 0), jus = (1 - n * 0.085) * lim(0.5 + 0.5 * preparo(), 0.5, 1.08);      // quem já tentou, ou tem poucos poderes, encontra-os mais fracos
  levantaAca(A2.x, A2.y + (op.todos ? A2.r * 0.62 : A2.r * 0.5)); M.amigos = []; M.anel = { ...A2 }; M.contexto = null; Object.assign(L, { dx: 0, dy: -1, invul: 1.4, vida: vidaMax() }); J.pocoes = Math.max(J.pocoes, maxPocoes()); M.peleja = { ...op, t: 0, fim: false, total: op.deles.length };
  const poe9 = (q, x, y, eq, aliado) => { const m = criarBicho(q.esp || 'aluno', q.nivel, x, y, { pel: true, amigo: true, alerta: true, eq, aliado: !!aliado, quem: q.quem, nome: q.nome, golpes: q.golpes, vidaMax: q.vida * dif().chefe * (aliado ? 1 : jus), murro: (q.murro || 1) * jus, bateE: q.bate || 1, nunca: q.nunca || 0, perto: q.perto || 70, r: q.r || 18, cd: entre(0.8, 1.8), nasce: 0.3, vira: x > A2.x ? -1 : 1, cor: q.cor, luz: q.luz, caos: q.caos, elem: q.elem, cortes: q.cortes, aoMudar: q.aoMudar }); return m; };
  (op.nossos || []).forEach((q, k) => poe9(q, A2.x + (k % 2 ? 66 : -66) * (1 + Math.floor(k / 2) * 0.7), A2.y + A2.r * 0.6, 'A', true));
  op.deles.forEach((q, k) => { const z = op.deles.length; if (op.todos) { const a = Math.PI / 2 + (k + 1) / (z + 1) * TAU; poe9(q, A2.x + Math.cos(a) * A2.r * 0.66, A2.y + Math.sin(a) * A2.r * 0.62, 'e' + k); } else poe9(q, A2.x + (k - (z - 1) / 2) * 84, A2.y - A2.r * (k % 2 || z < 2 ? 0.52 : 0.36), 'B'); });
  diz('peleja', { op }); return M.peleja;
}
function acabaPeleja(ganhou) {
  const P = M.peleja; if (!P || P.fim) return; P.fim = true; P.ganhou = ganhou; M.sobrou = M.luis.vida; M.tiros = []; M.marcas = []; M.ondas = []; M.objs = M.objs.filter(o => !o.doChefe); if (ganhou) M.luis.vida = vidaMax(); else M.parado = 'morto'; diz('pelejaFim', { ganhou });
}
/* Os dois amigos, quando lutam ao lado do herói */
const FICHA_DARIAN = n => ({ quem: 'darian', nome: 'Darian', nivel: n, vida: 30, golpes: ['corteG', 'salta', 'gira'], perto: 72, r: 20, bate: 1.15 }), FICHA_MIRA = n => ({ quem: 'mira', nome: 'Mira', nivel: n, vida: 24, golpes: ['onda', 'tiro3', 'corte'], perto: 120, bate: 0.95 });
