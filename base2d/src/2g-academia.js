/* =====================================================================
   2g. A ACADEMIA NO MUNDO: o recreio, as salas, a pista do Golias, os
   colegas, as lutas do exame e do torneio, e o Azrakh que salta da sombra
   (aqui também não se desenha)
   ===================================================================== */
const ACA = {
  A: 640, B: 600, arena: { x: 0, y: 30 }, R: 128, pista: { rx: 232, ry: 200 }, porta: { x: 0, y: -318 }, saida: { x: 0, y: 476 }, lago: { x: 446, y: 412, r: 104 },
  salas: { logica: { x: -402, y: -130 }, matematica: { x: 402, y: -130 }, cultura: { x: -402, y: 214 }, ingles: { x: 402, y: 190 } },
};
/* Na aldeia, o caminho para a Academia começa do lado de fora do portão leste */
const ARCO_A = { x: 1076, y: -96 }, temAcademia = () => !!J.feitos.sombra;
const naPista = (a, q) => ({ x: ACA.arena.x + Math.cos(a) * (ACA.pista.rx + (q || 0)), y: ACA.arena.y + Math.sin(a) * (ACA.pista.ry + (q || 0)) });
/* Oito bandeiras à volta da arena, para apanhar por ordem; a última é a meta. Entre elas, quatro sacos que vão e vêm */
const bandeiraXY = k => naPista(Math.PI / 2 + (k + 1) * TAU / 8), SACOS_A = [1, 3, 5, 7].map(k => Math.PI / 2 + (k + 0.5) * TAU / 8);
const sacoXY = s => naPista(s.a, M.pista ? Math.sin(s.t * 1.65 + s.f) * 50 : 52);

/* Quem anda pelo recreio. raio = até onde passeia; fixo = não sai do sítio */
const RECREIO = [['mestra', 66, -268, 0], ['gigante', -84, 292, 0], ['mira', 326, 286, 0], ['darian', 112, 336, 26], ['c0', -190, 372, 40], ['c1', -262, -262, 44], ['c2', 262, -262, 44], ['c3', -304, 44, 30], ['c4', 306, 34, 30]];
/* No torneio, toda a gente se junta à volta da arena */
const PLATEIA = ['c3', 'padeiro', 'c1', 'avo', 'c2', 'ferreira', 'c4', 'menina', 'c0', 'darian', 'mira'];
const novoAluno = (q, x, y, raio, op) => ({ q, x, y, cx: x, cy: y, raio, t: Math.random() * 9, vira: x > 0 ? -1 : 1, anda: 0, humor: 'calmo', espera: entre(0.5, 3), alvo: null, ola: 0, pulo: 0, ...op });
function criarAcademia(festa) {
  const m = base(0, ACA.A, ACA.B, 31), rnd = semente(31); M = m; m.academia = true; m.festa = !!festa; m.passeio = true; m.dz = 0; m.brechas = [];
  m.toca = { x: 0, y: 9999, r: 1 }; m.meio = { x: 0, y: 9999, r: 1 }; m.fonte = { x: -150, y: 470, r: 26, t: 0 }; m.saida = { ...ACA.saida, r: 30 }; m.entrada = { x: 0, y: 354 }; m.renasce = { ...m.entrada };
  m.lagos.push({ ...ACA.lago, agua: true }); m.obst.push({ x: ACA.porta.x, y: ACA.porta.y, r: 60, tipo: 'coisa', nome: 'academia' });
  for (const x of [-112, 112]) m.obst.push({ x, y: ACA.porta.y - 14, r: 48, tipo: 'nada' });
  for (const h of SABERES) { const s = ACA.salas[h]; m.obst.push({ x: s.x, y: s.y - 6, r: 40, tipo: 'coisa', nome: 'sala.' + h, dy: 6 }); for (const d of [-34, 34]) m.obst.push({ x: s.x + d, y: s.y - 6, r: 26, tipo: 'nada' }); }
  m.obst.push({ x: 462, y: 420, r: 30, tipo: 'coisa', nome: 'barcoM', dy: 6 }, { x: -46, y: ACA.saida.y - 4, r: 9, tipo: 'nada' }, { x: 46, y: ACA.saida.y - 4, r: 9, tipo: 'nada' });
  for (const [x, y, r] of [[-250, 480, 25], [262, 486, 24], [-520, 60, 25], [524, 32, 24], [-262, -400, 26], [270, -404, 25], [-500, -290, 24], [496, -296, 24], [-476, 366, 23]]) m.obst.push({ x, y, r, tipo: 'arvoreA', v: 0.1 });
  for (let k = 0; k < 150; k++) { const x = (rnd() * 2 - 1) * m.A, y = (rnd() * 2 - 1) * m.B, d = Math.hypot((x - ACA.arena.x) / ACA.pista.rx, (y - ACA.arena.y) / ACA.pista.ry); if (livre(m, x, y, 12) && d > 1.24 && Math.hypot(x - ACA.lago.x, y - ACA.lago.y) > 122 && Math.abs(x) > 34) m.enfeites.push({ x, y, v: rnd(), e: 0.75 + rnd() * 0.5 }); }
  m.sacos = SACOS_A.map((a, k) => ({ a, t: k * 1.3, f: k * 1.7, cd: 0 })); m.pista = null;
  if (festa) {
    const l = PLATEIA.filter(q => q !== festa); m.alunos = l.map((q, k) => { const a = -Math.PI * 1.02 + k / (l.length - 1) * Math.PI * 1.04, p = { x: ACA.arena.x + Math.cos(a) * 186, y: ACA.arena.y - 8 + Math.sin(a) * 160 }; return novoAluno(q, p.x, p.y, 0, { fixo: 1, claque: 1 }); });
    m.alunos.push(novoAluno('mestra', -66, 226, 0, { fixo: 1 }), novoAluno('gigante', 176, 218, 0, { fixo: 1, claque: 1 }));
  } else m.alunos = RECREIO.filter(([q]) => q !== 'darian' || !semDarian()).map(([q, x, y, r]) => novoAluno(q, x, y, r, { fixo: r ? 0 : 1 }));
  const L = m.luis; L.x = m.entrada.x; L.y = m.entrada.y; L.invul = 1; return m;
}

/* ---------- Os colegas: passeiam e, enquanto não conhecem o Azrakh, fogem da sombra dele ---------- */
function passoAlunos(dt) {
  const L = M.luis, medo = !J.feitos.azrakh && !M.festa;
  for (const p of M.alunos) {
    const d = dist(p, L); p.t += dt; p.anda = 0; p.humor = 'calmo'; if (p.pulo > 0) p.pulo -= dt; if (d > 270) p.ola = 0;
    if (p.claque) { p.vira = L.x < p.x ? -1 : 1; if (M.chefe && p.pulo <= 0 && Math.random() < dt * 0.5) p.pulo = 0.5; continue; }
    if (medo && !p.fixo && p.q !== 'darian' && d < 104) {
      const n = d || 1; p.humor = 'medo'; p.x += (p.x - L.x) / n * 104 * dt; p.y += (p.y - L.y) / n * 104 * dt; empurra(p, 12); prende(M, p, 24); p.anda = 1; p.vira = L.x < p.x ? 1 : -1; p.alvo = null; if (!p.ola) { p.ola = 1; diz('olaA', { p, medo: 1 }); } continue;
    }
    if (d < 88) { p.vira = L.x < p.x ? -1 : 1; if (!p.ola) { p.ola = 1; diz('olaA', { p }); } continue; }
    if (p.fixo || M.pista) continue; if (p.alvo) { const n = dist(p, p.alvo) || 1; p.x += (p.alvo.x - p.x) / n * 40 * dt; p.y += (p.alvo.y - p.y) / n * 40 * dt; p.anda = 1; if (Math.abs(p.alvo.x - p.x) > 2) p.vira = p.alvo.x < p.x ? -1 : 1; if (n < 4) { p.alvo = null; p.espera = entre(1.2, 4.5); } }
    else if ((p.espera -= dt) <= 0) { const a = Math.random() * TAU, r = Math.random() * p.raio, x = p.cx + Math.cos(a) * r, y = p.cy + Math.sin(a) * r * 0.7; p.espera = 0.5; if (livre(M, x, y, 14)) p.alvo = { x, y }; }
  }
}

/* ---------- A pista: apanhar as bandeiras por ordem, sem levar com os sacos. Quem falha tem mais tempo da próxima vez ---------- */
const tempoPista = () => 26 + 8 * Math.min(5, J.feitos.tentouP || 0);
function comecaPista() { const L = M.luis, p = naPista(Math.PI / 2); Object.assign(L, { x: p.x, y: p.y, vx: 0, vy: 0, ex: 0, ey: 0, esq: null, dx: -1, dy: 0, vira: -1 }); M.pista = { k: 0, t: 0, max: tempoPista(), bates: 0 }; M.contexto = null; for (const s of M.sacos) s.cd = 0; diz('pista', {}); }
function passoPista(dt) {
  const P = M.pista, L = M.luis; if (!P) return; P.t += dt;
  for (const s of M.sacos) {
    s.t += dt; if (s.cd > 0) { s.cd -= dt; continue; } const q = sacoXY(s); if (L.esq || Math.hypot(q.x - L.x, q.y - L.y) > 29) continue;
    const tx = Math.sin(s.a) * ACA.pista.rx, ty = -Math.cos(s.a) * ACA.pista.ry, n = Math.hypot(tx, ty) || 1; s.cd = 1; P.bates++; L.ex += tx / n * 430; L.ey += ty / n * 430; L.lento = 0.5; diz('saco', { x: q.x, y: q.y });
  }
  const b = bandeiraXY(P.k); if (dist(b, L) < 46) { P.k++; diz('bandeira', { k: P.k, x: b.x, y: b.y }); if (P.k >= 8) { M.pista = null; diz('pistaFim', { t: P.t, bates: P.bates }); return; } }
  if (P.t > P.max) { M.pista = null; J.feitos.tentouP = (J.feitos.tentouP || 0) + 1; diz('pistaFalhou', { k: P.k }); }
}

/* ---------- Lutas a brincar dentro da arena da Academia. Quem perde pode repetir, e o outro volta mais cansado ---------- */
function comecaProva(q) {
  const A2 = { ...ACA.arena, r: ACA.R }, L = M.luis, n = Math.min(5, q.tentou || 0); levantaAca(); Object.assign(L, { x: A2.x, y: A2.y + 66, dx: 0, dy: -1, invul: 1 }); M.anel = A2;
  const m = criarBicho(q.esp || 'aluno', q.nivel, A2.x, A2.y - 56, { prova: true, amigo: true, alerta: true, golpes: q.golpes, vidaMax: q.vida * dif().chefe * (1 - n * 0.1), quem: q.quem, nome: q.nome, cd: 1.3, perto: q.perto || 70, r: q.r || 18, murro: (q.murro || 1) * (1 - n * 0.1), aoVencer: q.vence, aoPerder: q.perde });
  m.cansadoDe = n; M.chefe = m; M.contexto = null; diz('chefe', { m }); return m;
}
/* Põe tudo outra vez em ordem depois de uma luta: ele de pé, com a vida cheia, ao pé da arena */
function levantaAca(x, y) { M.monstros = []; M.anel = null; M.chefe = null; M.tiros = []; M.marcas = []; M.ondas = []; M.clones = []; M.ventos = []; M.meteoros = []; M.paraT = 0; M.agenda = []; M.objs = []; Object.assign(M.luis, novoCorpo(), { x: x === undefined ? ACA.arena.x : x, y: y === undefined ? ACA.arena.y + 92 : y, invul: 1 }); M.parado = null; }
Object.assign(CORPOS, { aluno: { r: 18, vida: 30, vel: 98, perto: 70, peso: 3, golpes: ['corte'], gente: true }, bonecoP: { r: 19, vida: 26, vel: 52, perto: 58, peso: 6, golpes: ['gira'] } });
Object.assign(GOLPES, { giraP: { modo: 'gira', alc: 150, prep: 0.95, dur: 1.2, rec: 1.7, dano: 11, raio: 52, vel: 84 } });
const BONECO = () => ({ esp: 'bonecoP', nome: 'O Boneco de Pau', nivel: Math.max(4, meuNivel() - 4), vida: 21, murro: 0.7, golpes: ['giraP'], perto: 50, r: 19, tentou: J.feitos.tentouB || 0 });
const RIVAL = r => { const q = RONDAS_T[r]; return { esp: 'aluno', quem: q.quem, nome: nomeColega(q.quem), nivel: nivelRonda(r), vida: q.vida, murro: q.murro, golpes: q.golpes, perto: q.perto, r: q.r || 18, tentou: tentouT() }; };

/* ---------- O que se pode fazer em cada sítio da Academia ---------- */
function contextoAca(op) {
  const L = M.luis; if (faltaBoneco()) op.push([dist(ACA.arena, L) - 84, 'Lutar', { t: 'boneco' }]);
  for (const h of SABERES) { const s = ACA.salas[h]; op.push([Math.hypot(s.x - L.x, s.y + 34 - L.y) - 60, 'Entrar', { t: 'sala', h }]); }
  for (const p of M.alunos) if (!p.claque) op.push([dist(p, L) - 62, p.q === 'gigante' ? 'Correr' : M.festa && p.q === 'mestra' ? 'Torneio' : 'Falar', { t: 'aluno', p }]);
}

/* ---------- O Azrakh salta da sombra para comer uma resposta certa e volta a esconder-se ---------- */
function chamaAz(o) { const L = M && M.luis; if (!L || !J.feitos.azrakh && !(o && o.fixo)) return false; if (M.azr && M.azr.fixo && !(o && o.fixo)) return false; M.azr = { t: 0, dura: 1.7, lado: L.vira > 0 ? -1 : 1, x: L.x, y: L.y, come: 0, ...o }; return true; }
function passoAz(dt) { const a = M.azr, L = M.luis; a.t += dt; const k = 1 - Math.exp(-dt * 7); a.x += (L.x + a.lado * 34 - a.x) * k; a.y += (L.y + 2 - a.y) * k; if (a.t > a.dura) M.azr = null; }

function passoAcademia(dt) { passoAlunos(dt); passoPista(dt); }
