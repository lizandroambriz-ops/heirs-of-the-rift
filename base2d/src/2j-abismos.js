/* =====================================================================
   2j. O ESCONDERIJO DOS SETE ABISMOS: passar sem ser visto, a porta com três
   fechaduras e a mesa das sete cadeiras. E os chefes dos sítios novos
   (aqui não se desenha nada)
   ===================================================================== */
const ABI = {
  /* os espiões que rondam: anda = de um lado para o outro; roda = parado, com a lanterna a rodar */
  vigias: [{ x0: -190, x1: 190, y: 268, v: 62, d: 0 }, { roda: 1, x: -118, y: 66, a: 0, v: 0.72 }, { roda: 1, x: 126, y: -78, a: Math.PI, v: -0.78 }, { x0: 200, x1: -200, y: -232, v: 78, d: 0.4 }, { x0: -200, x1: 200, y: -368, v: 86, d: 0.1 }],
  alc: 146, arco: 0.86, descansos: [440, 170, -170, -480], colunas: [[-66, 180], [92, 150], [18, -6], [-196, -60], [206, 60], [-60, -160], [110, -292], [-120, -300], [36, -424], [-210, 330], [214, 350]],
  mesa: { x: 0, y: -40, r: 88 }, arena: { x: 0, y: 40, r: 214 },
};
function criarAbismos(sala) {
  const S = [
    { A: 300, B: 620, entrada: { x: 0, y: 470 }, obst: ABI.colunas.map(([x, y]) => ({ x, y, r: 22, tipo: 'coisa', nome: 'abismo.coluna' })) },
    { A: 380, B: 330, entrada: { x: 0, y: 224 }, obst: [[-270, 90], [270, 90], [-180, 190], [180, 190]].map(([x, y]) => ({ x, y, r: 22, tipo: 'coisa', nome: 'abismo.coluna' })) },
    { A: 440, B: 430, entrada: { x: 0, y: 320 }, obst: [[-330, 190], [330, 190], [-340, -150], [340, -150]].map(([x, y]) => ({ x, y, r: 22, tipo: 'coisa', nome: 'abismo.coluna' })) },
  ][sala];
  const m = criarLugar('abismos', { ...S, sala, semente: 90 + sala, saida: { x: -S.A * 0.52, y: S.entrada.y - 4 }, dz: 3, pele: 'abismo', nEnf: sala ? 40 : 60 });
  if (sala === 0) { m.vigias = ABI.vigias.map(q => ({ ...q, x: q.roda ? q.x : lerp(q.x0, q.x1, q.d), t: 0, ida: 1, a: q.roda ? q.a : q.x1 > q.x0 ? 0 : Math.PI, ve: 0 })); m.visto = 0; m.vezesV = 0; m.descanso = 0; m.porta = { x: 0, y: -556, r: 44 }; m.aberta = true; m.portaT = 9; }
  if (sala === 1) { poePortaS(m, 0, -218); if (passo9() > 5) { m.aberta = true; m.portaT = 9; m.obst = m.obst.filter(o => o !== m.trinco); } }
  if (sala === 2 && passo9() < 7) { m.obst.push({ x: ABI.mesa.x, y: ABI.mesa.y, r: ABI.mesa.r - 14, tipo: 'nada' }); }
  return m;
}
/* Um espião vê o herói? Tem de estar no cone da lanterna, e sem uma coluna pelo meio */
function veVigia(q) {
  const L = M.luis, dx = L.x - q.x, dy = L.y - q.y, d = Math.hypot(dx, dy); if (d > ABI.alc + 6) return false; if (d > 24 && Math.abs(Math.atan2(Math.sin(Math.atan2(dy, dx) - q.a), Math.cos(Math.atan2(dy, dx) - q.a))) > ABI.arco / 2 + 0.05) return false;
  for (const o of M.obst) if (o.nome === 'abismo.coluna') { const k = lim(((o.x - q.x) * dx + (o.y - q.y) * dy) / (d * d || 1), 0, 1); if (k > 0.05 && k < 0.96 && Math.hypot(q.x + dx * k - o.x, q.y + dy * k - o.y) < o.r - 4) return false; } return true;
}
function passoVigias(dt) {
  const L = M.luis, calma = 1 - Math.min(4, M.vezesV) * 0.13; let ve = false; for (const q of M.vigias) {
    q.t += dt; if (q.roda) q.a += q.v * calma * dt; else { const s = Math.sign(q.x1 - q.x0) * q.ida; if (q.para > 0) { q.para -= dt; if (q.para <= 0) { q.ida *= -1; } q.anda = 0; } else { q.x += s * q.v * calma * dt; q.anda = 1; if ((q.x - (q.ida > 0 ? q.x1 : q.x0)) * s > 0) q.para = 0.8; } const alvo = s > 0 ? 0 : Math.PI; q.a += Math.atan2(Math.sin(alvo - q.a), Math.cos(alvo - q.a)) * Math.min(1, dt * 7); }
    q.ve = !M.parado && L.invul <= 0 && veVigia(q); if (q.ve) ve = true;
  }
  const antes = M.visto; M.visto = lim(M.visto + (ve ? dt * (2.6 - Math.min(4, M.vezesV) * 0.3) : -dt * 1.4), 0, 1); if (ve && antes <= 0) diz('quaseVisto', {});
  for (let k = M.descanso + 1; k < ABI.descansos.length; k++) if (L.y < ABI.descansos[k]) { M.descanso = k; diz('descanso', { k }); }
  if (M.visto >= 1) { M.visto = 0; M.vezesV++; const y = ABI.descansos[M.descanso]; diz('apanhado', { vezes: M.vezesV }); Object.assign(L, { x: 0, y, vx: 0, vy: 0, ex: 0, ey: 0, esq: null, invul: 1.6 }); empurra(L, 14); }
}
LUGAR.abismos = {
  passo(dt) { passoPessoas(dt); if (M.vigias) passoVigias(dt); if (M.portaT !== undefined && M.aberta) M.portaT += dt; if (M.porta) passaPorta(); },
  contexto(op) { if (M.sala === 1) contextoPorta(op, 'Abrir'); if (M.sala === 2 && !M.chefe) { if (passo9() < 7) op.push([dist(ABI.mesa, M.luis) - ABI.mesa.r - 104, 'Ver', { t: 'lugar', a: 'mesa' }]); else if (passo9() < 8) op.push([dist(ABI.arena, M.luis) - 120, 'Lutar', { t: 'lugar', a: 'vigia' }]); } },
};

/* ---------- Um chefe num destes sítios. Quem perde não perde pontos, e pode repetir ----------
   q = { esp, quem, nome, nivel, vida, murro, golpes, perto, r, caos, cor, luz, elem, materias, capQ, cortes, escudos, tentou, vence, perde } */
Object.assign(CORPOS, { vigia: { r: 26, vida: 46, vel: 72, perto: 96, peso: 7, golpes: ['corteG'] }, cavaleiroN: { r: 25, vida: 60, vel: 84, perto: 100, peso: 7, golpes: ['corteG'] } });
function comecaChefeS(q, lugar) {
  const A2 = { ...lugar }, L = M.luis, n = Math.min(7, q.tentou || 0), jus = (1 - n * 0.08) * lim(0.55 + 0.45 * preparo(), 0.55, 1.08); levantaAca(A2.x, A2.y + A2.r * 0.5); M.amigos = []; Object.assign(L, { dx: 0, dy: -1, invul: 1.2, vida: vidaMax() }); J.pocoes = Math.max(J.pocoes, maxPocoes()); M.anel = A2;
  const m = criarBicho(q.esp || 'aluno', q.nivel, A2.x, A2.y - A2.r * 0.4, { prova: true, amigo: true, alerta: true, golpes: q.golpes, vidaMax: q.vida * dif().chefe * jus, quem: q.quem, nome: q.nome, cd: 1.4, perto: q.perto || 76, r: q.r || CORPOS[q.esp || 'aluno'].r, murro: (q.murro || 1) * jus, caos: q.caos, cor: q.cor, luz: q.luz, elem: q.elem, materias: q.materias, capQ: q.capQ, cortes: q.cortes || [0.68, 0.36], aoMudar: q.aoMudar || (x => { if (q.escudos !== 0) poeEscudo(x); }), aoVencer: q.vence, aoPerder: q.perde });
  m.cansadoDe = n; M.chefe = m; M.contexto = null; diz('chefe', { m }); return m;
}
