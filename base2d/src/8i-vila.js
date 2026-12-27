/* =====================================================================
   8i. CUIDAR DA ALDEIA NO ECRÃ: muralha, habitantes, Casa do Povo,
   trabalhadores, fortaleza, reconstrução e avisos de ataque
   ===================================================================== */
const plural = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;
const vMuro = l => (M && M.raide && M.raide.portaMax ? Math.max(0, M.raide.portas[l] / M.raide.portaMax) : J.vila.lados[l].v), estragoM = v => (v > 0.7 ? 0 : v > 0.25 ? 1 : 2);

/* ---------- Caminhos: do portão norte às fendas, e do centro a cada prédio e a cada portão ---------- */
function fazTrilhos() {
  const p = new Path2D(), P = PORTAS; p.moveTo(0, 40); p.bezierCurveTo(-96, -90, -96, -260, 0, -340); p.lineTo(0, P.N.y - 40); p.moveTo(0, 40); p.bezierCurveTo(96, -90, 96, -260, 0, -340);
  for (const q of M.portais) if (q.y < 0) { p.moveTo(0, P.N.y - 34); p.quadraticCurveTo(q.x * 0.25, -520, q.x, q.y + 14); } p.moveTo(0, 60); p.lineTo(0, P.S.y); p.lineTo(0, M.portais[CORACAO] ? 745 : M.B - 76);
  p.moveTo(0, 90); p.bezierCurveTo(-200, 170, -420, 214, -620, 214); p.lineTo(P.O.x - 150, P.O.y - 8); p.moveTo(40, 0); p.bezierCurveTo(110, -120, 240, -196, 420, -146); p.bezierCurveTo(560, -96, 700, -90, 860, -90); p.lineTo(P.L.x + 150, P.L.y);
  for (const k of ['casa', 'forja', 'botica', 'arena']) { p.moveTo(0, 90); p.lineTo(LUGARES[k].x * 0.8, LUGARES[k].y + 40); } for (const k of ['mercado', 'quartel', 'quinta']) if (J.obras[k] || obraAberta(k)) { const q = LUGARES[k]; p.moveTo(0, 100); p.quadraticCurveTo(q.x * 0.55, k === 'quinta' ? 240 : 140, q.x, q.y + 30); }
  p.moveTo(-90, -110); p.quadraticCurveTo(-300, -180, -500, -224); p.moveTo(430, -146); p.lineTo(540, -166); p.moveTo(-90, -110); p.lineTo(LUGARES.povo.x, LUGARES.povo.y + 34); return p;
}
/* Quando se constrói uma casa ou a muralha com a vila à vista, as listas do desenho têm de saber */
function refazFixos() { M.fixos = M.fixos.filter(o => o.tipo !== 'predio').concat(M.predios.map(p => ({ x: p.x, y: p.y + 12, tipo: 'predio', p }))); }
function refazMuro() { M.obst = M.obst.filter(o => !o.torre); if (J.obras.muralha) for (const t of M.muro.torres) M.obst.push({ x: t.x, y: t.y, r: 21, tipo: 'nada', torre: 1 }); M.guardas = []; poeGuardas(); }

/* ---------- Desenho ---------- */
function filaVila(fila, ve) {
  const n = J.obras.muralha, R = M.muro; for (const q of R.l) if (ve(q.x, q.y, 70) && (n || q.k % 3 === 0)) fila.push([q.y, 40, q]);
  if (n) { for (const q of R.torres) if (ve(q.x, q.y, 130)) fila.push([q.y + 1, 41, q]); for (const l of NOMES_L) if (ve(PORTAS[l].x, PORTAS[l].y, 130)) fila.push([PORTAS[l].y + (PORTAS[l].nx ? 30 : 0), 42, l]); }
  for (const p of M.povo) if (!p.fora && ve(p.x, p.y, 90)) fila.push([p.y, 43, p]); if (J.vila.jardim && ve(LUGARES.jardim.x, LUGARES.jardim.y, 130)) fila.push([LUGARES.jardim.y, 45, 0]); if (M.saco) fila.push([M.luis.y + 0.2, 46, 0]);
}
function desenhaVila(tipo, o, t, nums) {
  const n = J.obras.muralha, L = M.luis;
  if (tipo === 40) { const z = n ? estragoM(vMuro(o.lado)) : 0; e(o.x + 3, o.y + 4, 20, 6, 'rgba(12,6,16,.2)'); const nome = n ? `m${o.dt ? 'H' : 'V'}.${n}.${z}.${o.k % 6}` : 'm0.' + o.k % 2, q = COISAS[nome]; poe(carimbo(nome, q[0], q[1], q[2], q[3]), o.x, o.y, 1); }
  else if (tipo === 41) {
    const q = COISAS['tM.' + n]; e(o.x + 4, o.y + 5, 28, 9, 'rgba(12,6,16,.25)'); poe(carimbo('tM.' + n, q[0], q[1], q[2], q[3]), o.x, o.y, 1);
    for (const s of M.guardas) if (s.x === o.x && s.y === o.y) { const luta = s.gesto > 0; ator(gente, s.x, s.y - s.alto - 1, 0.86, s.vira, s.t, { quem: 'arqueiro', humor: M.raide ? 'raiva' : 'calmo', anda: 0, armado: 1, fase: luta ? 'ativo' : undefined, f: luta ? 1 - s.gesto / 0.3 : 0, ox: 0.6, oy: 0.2, vira: 1 }); }
    const f = COISAS['tF.' + n]; poe(carimbo('tF.' + n, f[0], f[1], f[2], f[3]), o.x, o.y, 1);
  } else if (tipo === 42) {
    const P = PORTAS[o], v = vMuro(o), fechado = v > 0 && (M.raide || (J.vila.avisou && J.vila.ladoAt === o)), f = v <= 0 ? 2 : fechado ? 1 : 0, nome = `p${P.nx ? 'V' : 'H'}.${n}.${f}`, q = COISAS[nome]; poe(carimbo(nome, q[0], q[1], q[2], q[3]), P.x, P.y, 1);
    if (P.nx) { const a = P.y - P.t - [0, 40, 66, 78, 96, 108][n], b = P.y + P.t - [0, 40, 66, 78, 96, 108][n]; g.strokeStyle = TINTA; g.lineWidth = 2.4; g.beginPath(); g.moveTo(P.x, a + 6); g.quadraticCurveTo(P.x + P.nx * 26, (a + b) / 2 + 26, P.x, b + 4); g.stroke(); for (let k = 1; k < 6; k++) { const z = k / 6, x = P.x + P.nx * 26 * 2 * z * (1 - z), y = lerp(a + 6, b + 4, z) + 20 * 2 * z * (1 - z); g.fillStyle = ['#ff5a8f', '#ffd23c', '#5fd0ff'][k % 3]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + P.nx * 13, y + 5); g.lineTo(x, y + 11); g.fill(); } }
    if (M.raide && M.raide.lados.includes(o) && M.raide.portaMax) { const x = P.x, y = P.y - (P.nx ? 30 : 92); g.fillStyle = TINTA; g.beginPath(); g.roundRect(x - 45, y - 8, 90, 16, 8); g.fill(); if (v > 0) { g.fillStyle = v > 0.5 ? '#8fe05a' : v > 0.25 ? '#ffc22e' : '#ff5a4d'; g.beginPath(); g.roundRect(x - 42, y - 5, Math.max(6, 84 * v), 10, 5); g.fill(); } nums.push([v > 0 ? 'Portão' : 'Portão partido!', x, y - 19, 17, v > 0 ? '#ffffff' : perdes, 1]); }
    else if (!M.raide && dist(P, L) < 230) { nums.push([`Portão ${LADOS[o]}`, P.x, P.y + (P.nx ? 120 : 26), 17, '#ffffff', 1]); if (v < 0.99) nums.push([`${Math.round(v * 100)}%`, P.x, P.y + (P.nx ? 138 : 44), 15, v > 0.5 ? '#ffe27a' : perdes, 1]); }
  } else if (tipo === 43) {
    const esc = CRIANCAS.includes(o.ap) ? 0.8 : 0.96; e(o.x, o.y + 2, 13 * esc, 4.6 * esc, 'rgba(12,6,16,.25)'); const y = o.y - (o.salta > 0 ? Math.abs(Math.sin(o.t * 7 + o.j)) * 13 : 0); habitanteV(o.ap, o.x, y, esc, o.vira, !!o.anda, o.t, !!o.mal); if (M.raide) return;
    if (o.trab && dist(o, L) < 130) nums.push([TRAB_V[o.trab].nome, o.x, o.y - 64, 15, '#ffe9b0', 1]); if (o.quer) balaoPede(o, o.x, o.y - 56 * esc, t);
  } else if (tipo === 45) { const q = COISAS['jardim.' + J.vila.jardim]; poe(carimbo('jardim.' + J.vila.jardim, q[0], q[1], q[2], q[3]), LUGARES.jardim.x, LUGARES.jardim.y, 1); if (J.vila.jardim > 3) { ator(luis, LUGARES.jardim.x, LUGARES.jardim.y - 27, 1.12, 1, 0.3, { h: J.heroi, prata: true, patamar: 1, espada: LAMINAS[3], golpe: -1.1, anda: 0, humor: 'calmo', ox: 0.4, oy: -0.3, vira: 1 }); if (dist(LUGARES.jardim, L) < 190) nums.push([adapta('{N}, protetor{|a} da aldeia'), LUGARES.jardim.x, LUGARES.jardim.y + 46, 15, '#ffe9b0', 1]); } }
  else if (tipo === 46) { const x = L.x + L.vira * 15, y = L.y - 15 + Math.sin(t * 9) * (L.anda || 0) * 1.4; fotoC(BENS[M.saco].foto, x, y, 0.42); }
}
/* No quadro da vila, onde estão os pedidos e o lado do ataque */
function setasVila(alvos) {
  const V = J.vila; if (V.avisou && !M.raide) alvos.unshift([{ x: PORTAS[V.ladoAt].x, y: PORTAS[V.ladoAt].y }, perdes, 'ataque']); const q = M.povo.filter(p => p.quer && !p.fora).sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0]; if (q && !V.avisou) alvos.push([q, '#bff0ff', 'ajuda']); const r = M.predios.filter(p => p.ardido).sort((a, b) => dist(a, M.luis) - dist(b, M.luis))[0]; if (r && !V.avisou) alvos.push([r, '#ffc22e', 'reconstruir']);
}

/* ---------- O botão do povo no painel: a cara, quantos são, e o relógio quando vem aí um ataque ---------- */
const relogioTxt = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.ceil(s) % 60)).padStart(2, '0')}`;
let caraVista = -1;
function painelVila() {
  const V = J.vila, ve = V.aberta && M.i < 0 && !M.raide && !M.chefe && !M.anel; poeOculto('bPovo', !ve); if (!ve) return; const al = V.avisou && V.proxAt; muda('povoAl', !!al, v => $('bPovo').classList.toggle('alarme', v));
  if (al) poeTxt('nPovo', `${W < 340 ? '' : W >= 430 ? Maius(LADOS[V.ladoAt]) + ' ' : V.ladoAt + ' '}${relogioTxt(faltaAtaque())}`); else poeTxt('nPovo', V.povo); const c = al ? 9 : caraPovo(); muda('caraP', c, v => { caraVista = v; pintaEm($('bPovo').querySelector('canvas'), v === 9 ? iconeEscudo : () => caraV(v), v === 9 ? 1.15 : 1.2, 28, 28); });
  muda('povoMal', !al && (Object.values(CUIDA).some(x => x.v() < 30) || Object.keys(V.danos).length > 0 || V.cofre > maxCofre() * 0.9), v => $('bPovo').classList.toggle('aviso', v)); muda('povoAr', V.povo, v => $('bPovo').setAttribute('aria-label', `Casa do Povo: ${v} pessoas`));
}
const iconeEscudo = () => { F('M0 -20 C7 -15 14 -15 18 -15 C18 4 11 15 0 21 C-11 15 -18 4 -18 -15 C-14 -15 -7 -15 0 -20Z', '#ff5a4d'); D('M0 -20 C7 -15 14 -15 18 -15 C18 4 11 15 0 21Z', '#c9303c'); if (!passe) { linha(0, -9, 0, 3, '#ffffff', 4.4); e(0, 10, 2.8, 2.8, '#ffffff'); } };
const ICONE_C = {
  comida: () => grupo(0, 0, 0, 0.9, 0.9, FOTOS.pao[1]), agua: () => grupo(0, 0, 0, 1.6, 1.6, ICONE_P.agua), saude: () => grupo(0, 12, 0, 1.5, 1.5, DESENHO_CORACAO), casa: () => { F('M-24 0 L0 -22 L24 0 L18 4 H-18Z', '#e2434a'); F('M-16 2 H16 V22 H-16Z', '#fff3dc'); F('M-5 22 V9 H5 V22Z', '#8a5a3c'); }, alegria: () => { grupo(-3, 3, 0, 0.86, 0.86, () => caraV(3)); if (!passe) for (const [x, y, c] of [[17, -16, '#ff5a8f'], [21, -4, '#5fd0ff'], [8, -21, '#ffd23c'], [20, 9, '#8fe05a']]) D(`M${x - 3} ${y - 3} h6 v6 h-6Z`, c); }, seguro: () => { F('M0 -22 C8 -16 15 -16 20 -16 C20 5 12 17 0 23 C-12 17 -20 5 -20 -16 C-15 -16 -8 -16 0 -22Z', '#2d6fd2'); D('M0 -22 C8 -16 15 -16 20 -16 C20 5 12 17 0 23Z', '#1f4fa0'); D('M-2.8 -11 h5.6 v7 h7 v5.6 h-7 v9 h-5.6 v-9 h-7 v-5.6 h7Z', '#ffe27a'); },
};
const corV = v => (v >= 60 ? '#8fe05a' : v >= 30 ? '#ffc22e' : '#ff5a4d');

/* ---------- A Casa do Povo: como estão as pessoas e o que se pode fazer por elas ---------- */
const CONSELHO = {
  comida: () => `Comem ${plural(comemDia(), 'coisa', 'coisas')} por minuto. No celeiro há <b>${temComida()}</b>. ${temComida() < comemDia() * 5 ? 'Planta mais, ou contrata quem plante!' : 'Chega bem!'}`, agua: () => `O poço dá água a <b>${POCO[J.vila.poco]} pessoas</b>, e vocês são ${J.vila.povo}. ${nivAgua() < 100 ? 'Aumenta o poço!' : ''}`,
  saude: () => (J.vila.doentes ? `Há <b>${plural(J.vila.doentes, 'pessoa doente', 'pessoas doentes')}</b>. Vai ter com quem tem a cruz vermelha.` : 'Ninguém está doente. Boa!'), casa: () => `Há <b>${camas()} camas</b> para ${J.vila.povo} pessoas. ${camas() > J.vila.povo ? 'Pode chegar mais gente!' : 'Faz uma casa nova, para virem mais pessoas.'}`,
  alegria: () => 'Ajuda quem te pede, faz festas e arranja o jardim. Assim ficam todos alegres!', seguro: () => { const l = NOMES_L.slice().sort((a, b) => defesaL(a) - defesaL(b))[0]; return `O lado mais fraco é o <b>${LADOS[l]}</b>: defesa ${defesaL(l)}. Os bandidos têm ${forcaAtq()}.`; },
};
function cartaPovo(sel) {
  M.parado = 'carta'; const V = J.vila; confereAldeia();
  const faz = av => {
    const s = sel || piorV(), cof = Math.floor(V.cofre), dn = Object.keys(V.danos), f = felicidade();
    abre({ titulo: 'Casa do Povo', semFoco: true, fixo: true, corpo: `<div class="povoT"><canvas width="112" height="112"></canvas><div><b>${NOMES_CARA[caraPovo()]}</b><i class="barraD"><i style="width:${f}%;background:${corV(f)}"></i></i><span>${J.vila.nome ? '{V}: ' : ''}${V.povo} pessoas · ${livres()} sem trabalho</span></div></div><div class="cuida6">${Object.keys(CUIDA).map(k => { const v = Math.round(CUIDA[k].v()); return `<button data-c="${k}" class="${k === s ? 'sel' : ''}" aria-label="${CUIDA[k].nome}: ${v} de 100"><canvas width="96" height="96"></canvas><b>${CUIDA[k].nome}</b><i class="barraD"><i style="width:${Math.max(4, v)}%;background:${corV(v)}"></i></i></button>`; }).join('')}</div><p class="mTxt2 ${av ? 'av' : ''}" role="status">${av || CONSELHO[s]()}</p>`,
      botoes: [[cof ? `Recolher ${moedasTxt(cof)}` : 'O cofre está vazio', () => { V.cofre -= cof; J.moedas += cof; Som.toca('moeda'); guarda(); faz(`+${moedasTxt(cof)}! O povo paga um bocadinho todos os minutos.`); }, 'ouro', !cof], ...(dn.length ? [[`Reconstruir (${dn.length})`, () => cartaRuinas(cartaPovo), '']] : []), ['Trabalhadores', () => cartaTrabs(), 'azul meio longoB'], ['Construir', () => cartaCasas(), 'azul meio longoB'], ['Fortaleza', () => cartaForte(), 'azul meio longoB'], ['Fazer festa', () => cartaFesta(), 'azul meio longoB'], ['Fechar', segue, 'outro']] }); $('cartao').querySelector('.botoes').classList.add('muitos');
    pintaEm($('cartao').querySelector('.povoT canvas'), () => caraV(caraPovo()), 2.3, 56, 56); for (const b of $('cartao').querySelectorAll('.cuida6 button')) { pintaEm(b.querySelector('canvas'), ICONE_C[b.dataset.c], 1.6, 48, 48); b.onclick = () => { sel = b.dataset.c; Som.toca('toque'); const y = $('cartao').scrollTop; faz(); $('cartao').scrollTop = y; }; }
  }; faz();
}

/* ---------- Contratar trabalhadores ---------- */
function cartaTrabs() {
  loja({ titulo: 'Trabalhadores', topo: () => `Tens <b>${moedasTxt(J.moedas)}</b> e <b>${plural(livres(), 'pessoa', 'pessoas')}</b> sem trabalho.`, fichas: () => Object.keys(TRAB_V).map(k => { const T1 = TRAB_V[k], ab = T1.pede(), ch = temTrab(k) >= T1.max; return { k, nome: T1.nome, txt: ch ? 'Já trabalha!' : ab ? moedasTxt(custoTrab(k)) : 'Ainda não', off: !ab, n: temTrab(k) || 0, pinta: () => gente(0.4, { quem: k, humor: 'calmo', ox: 0.4, oy: 0, vira: 1 }), esc: 2.1, py: 122 }; }),
    texto: k => `<b>${TRAB_V[k].nome}.</b> ${TRAB_V[k].pede() ? TRAB_V[k].faz : TRAB_V[k].falta}`,
    botoes: (k, faz) => { const T1 = TRAB_V[k], c = custoTrab(k), ab = T1.pede(), ch = temTrab(k) >= T1.max; return [[ch ? 'Já tens que chegue' : !ab ? 'Ainda não podes' : !livres() ? 'Falta gente: faz mais casas' : J.moedas < c ? falta3(c) : `Contratar por ${moedasTxt(c)}`, () => { pagou(c); J.vila.trabs[k] = temTrab(k) + 1; refazPovo(); avisaM('trabV'); confereAldeia(); guarda(); Som.toca('evolui'); faz(`${T1.nome}: ao trabalho!`); }, '', ch || !ab || !livres() || J.moedas < c], ['Voltar', () => cartaPovo(), 'outro meio']]; } });
}

/* ---------- Casas novas, poço e jardim ---------- */
const OBRAS_V = {
  casa: { nome: 'Casa nova', n: () => J.vila.casas, max: MAX_CASAS, custo: custoCasa, txt: () => `Dá <b>3 camas</b>. Com camas vazias e o povo contente, chega gente nova à aldeia.`, faz: () => J.vila.casas++, onde: () => LARES[J.vila.casas - 1], diz: 'Casa nova! Mais três camas.' },
  poco: { nome: 'Poço maior', n: () => J.vila.poco, max: MAX_POCO, custo: custoPoco, txt: () => `Agora dá água a ${POCO[J.vila.poco]} pessoas. Depois dá a <b>${POCO[Math.min(3, J.vila.poco + 1)]}</b>.`, faz: () => J.vila.poco++, onde: () => LUGARES.poco, diz: 'O poço está maior: há água para todos!' },
  jardim: { nome: 'Jardim', n: () => J.vila.jardim, max: MAX_JARDIM, custo: custoJardim, txt: () => `${['Canteiros de flores e um banco.', 'Uma fonte a sério, com árvores.', 'Uma fonte maior, com uma estrela.', 'Uma estátua tua, com a espada no ar!', 'Luzes e pedra dourada à volta da estátua.'][Math.min(4, J.vila.jardim)]} As pessoas ficam mais alegres, todos os dias.`, faz: () => { J.vila.jardim++; maisAlegria(12); if (J.vila.jardim === 1) M.obst.push({ x: LUGARES.jardim.x, y: LUGARES.jardim.y - 4, r: 22, tipo: 'nada' }); }, onde: () => LUGARES.jardim, get diz() { return J.vila.jardim === 4 ? 'O povo fez uma estátua tua!' : 'O jardim ficou lindo!'; } },
};
function cartaCasas() {
  const pinta = { casa: () => larV(J.vila.casas % 3), poco: () => COISAS['poco.' + Math.min(MAX_POCO, J.vila.poco + 1)][3](), jardim: () => COISAS['jardim.' + Math.min(MAX_JARDIM, J.vila.jardim + 1)][3]() };
  loja({ titulo: 'Construir', topo: () => `Tens <b>${moedasTxt(J.moedas)}</b>.`, fichas: () => Object.keys(OBRAS_V).map(k => { const O = OBRAS_V[k], c = O.custo(); return { k, nome: O.nome, txt: c === undefined ? 'Completo!' : moedasTxt(c), n: O.n() ? `${O.n()}/${O.max}` : 0, pinta: pinta[k], esc: { casa: 1.08, poco: 1.2, jardim: 0.62 }[k], py: { casa: 118, poco: 112, jardim: 78 }[k] }; }), texto: k => OBRAS_V[k].txt(),
    botoes: (k, faz) => { const O = OBRAS_V[k], c = O.custo(); void faz; return [[c === undefined ? 'Já está completo' : J.moedas < c ? falta3(c) : `Construir por ${moedasTxt(c)}`, () => { const antes2 = forcaAldeia(); pagou(c); O.faz(); const p = O.onde(); fecha(); M.parado = null; refazPovo(); refazFixos(); empurra(M.luis, 14); avisaM('casas'); guarda(); mostraObra(p, O.diz, antes2); }, '', c === undefined || J.moedas < c], ['Voltar', () => cartaPovo(), 'outro meio']]; } });
}
/* A câmara vai ver a obra acabada e volta */
function mostraObra(p, txt, antes2) { M.olha = { x: p.x, y: p.y - 30, t: 1.7 }; Som.toca('obra'); setTimeout(() => Som.toca('evolui'), 450); faiscas(p.x, p.y - 30, 46, ['#ffd23c', '#ffffff', '#d8cbbd'], 270, 7); anel(p.x, p.y - 10, 150, '#ffd23c', 0.8, 14); treme(6); const mais = (forcaAldeia() - antes2) * 4; if (mais > 0) letreiro(`Aldeia +${mais}`, p.x, p.y - 108, HAB.aldeia.luz, 28, 1.8); dica(txt, 5); }

/* ---------- Festa ---------- */
function cartaFesta() {
  const c = custoFesta(), m = comidaFesta(), tem = temComida(), ja = !podeFesta(), pode = !ja && J.moedas >= c && tem >= m;
  abre({ titulo: 'Fazer uma festa', corpo: `<canvas class="retrato larga" id="cRetrato" width="560" height="260"></canvas><p>Música, comida e dança para toda a aldeia. A alegria sobe muito!</p><div class="conta"><div>Moedas<b>${c}</b>tens ${J.moedas}</div><div>Comida<b>${m}</b>tens ${tem}</div></div>`, botoes: [[ja ? 'Ainda estão cansados da última' : J.moedas < c ? falta3(c) : tem < m ? 'Falta comida no celeiro' : 'Começar a festa!', () => { segue(); fazFesta(); guarda(); }, '', !pode], ['Voltar', () => cartaPovo(), 'outro']] });
  pintaEm($('cRetrato'), () => { [5, 3, 0, 8, 4].forEach((q, k) => grupo((k - 2) * 27, k % 2 ? -7 : 0, 0, 1, 1, () => gente(passosP[k % 4], { quem: String(q), anda: 1, humor: 'calmo', ox: 0.2, oy: 0, vira: 1 }))); if (!passe) for (let k = 0; k < 24; k++) D(`M${-76 + k * 6.6} ${-58 + (k * 37 % 17)} h3.6 v3.6 h-3.6Z`, ['#ff5a8f', '#ffd23c', '#5fd0ff', '#8fe05a'][k % 4]); }, 3.1, 280, 244);
}

/* ---------- A fortaleza: um plano com os quatro lados, a defesa e o ataque ---------- */
function pintaPlano(cv, sel) {
  const n = J.obras.muralha, cx = c => pintaEm(cv, c, 0.292, 320, 178); cx(() => {
    if (passe) return; const c = new Path2D(); for (let k = 0; k <= 80; k++) { const a = k / 80 * TAU, co = Math.cos(a), s = Math.sin(a), r = Math.pow(Math.pow(Math.abs(co) / ANEL_V.a, ANEL_V.n) + Math.pow(Math.abs(s) / ANEL_V.b, ANEL_V.n), -1 / ANEL_V.n); k ? c.lineTo(co * r, s * r) : c.moveTo(co * r, s * r); }
    g.fillStyle = '#4f8f4a'; g.fill(c); g.lineWidth = 58; g.strokeStyle = TINTA; g.stroke(c); g.lineWidth = 30; g.strokeStyle = n > 4 ? '#f0e6d2' : n > 2 ? '#c3bdcc' : n ? '#b07a4c' : '#5a4650'; if (!n) g.setLineDash([26, 60]); g.stroke(c); g.setLineDash([]);
    g.strokeStyle = '#d8b27c'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); for (const l of NOMES_L) { g.moveTo(0, -20); g.lineTo(PORTAS[l].x * 0.97, (PORTAS[l].y - 60) * 0.97); } g.stroke();
    for (const p of M.predios) { const d9 = p.ardido; g.fillStyle = TINTA; g.beginPath(); g.roundRect(p.x - 42, p.y - 60 - 62, 84, 74, 12); g.fill(); g.fillStyle = d9 ? '#ff5a4d' : /^(vizinho|lar)/.test(p.k) ? '#ffe9b0' : p.k === 'povo' ? '#ffd23c' : '#ff9a6a'; g.beginPath(); g.roundRect(p.x - 32, p.y - 60 - 52, 64, 54, 8); g.fill(); }
    for (let k = 0; k < canteiros(); k++) { g.fillStyle = J.horta[k] && J.horta[k].p ? '#8fe05a' : '#7a5236'; g.fillRect(CANTEIROS[k].x - 30, CANTEIROS[k].y - 60 - 26, 60, 52); }
    for (const l of NOMES_L) { const P = PORTAS[l], v = J.vila.lados[l].v, x = P.x, y = P.y - 60; e(x, y, 74, 74, TINTA); e(x, y, 60, 60, !n ? '#8d8799' : v > 0.7 ? '#8fe05a' : v > 0.25 ? '#ffc22e' : '#ff5a4d'); if (l === sel) { g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 82, 0, TAU); g.stroke(); } g.font = '800 88px Grenze, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = TINTA; g.fillText(l, x, y + 4); const max = MURO_N[n].arq; for (let k = 0; k < max; k++) { const a = (k - (max - 1) / 2) * 50, bx = x - P.nx * 118 + -P.ny * a, by = y - P.ny * 118 + P.nx * a; e(bx, by, 24, 24, TINTA); e(bx, by, 16, 16, k < J.vila.lados[l].a ? '#5fd0ff' : '#5a4650'); } }
  });
}
function cartaForte(lado) {
  M.parado = 'carta'; const V = J.vila; let sel = lado || (V.avisou ? V.ladoAt : NOMES_L.slice().sort((a, b) => defesaL(a) - defesaL(b))[0]);
  const faz = av => {
    const n = J.obras.muralha, q = V.lados[sel], p = partesDef(sel), d9 = defesaL(sel), a = forcaAtq(), ca = custoArq(), cheio = q.a >= MURO_N[n].arq, cm = custoMuros(), cn = custoObra('muralha'), bts = [];
    if (V.avisou && podeAtacar()) av = av || `<b class="mal">Vêm bandidos pelo ${LADOS[V.ladoAt]}, daqui a ${relogioTxt(faltaAtaque())}!</b>`;
    if (cn !== undefined) bts.push([J.moedas < cn ? `${MURO_N[n + 1].nome}: ${falta3(cn).toLowerCase()}` : `${MURO_N[n + 1].nome} (${cn})`, () => { const antes2 = forcaAldeia(); pagou(cn); J.obras.muralha++; for (const l of NOMES_L) V.lados[l].v = 1; refazMuro(); confereAldeia(); if (J.missoes.espada && J.missoes.espada.e === 1) diz('missao', { id: 'espada' }); guarda(); segue(); const P = PORTAS[sel]; mostraObra({ x: P.x, y: P.y }, `${muroN().nome} à volta da aldeia toda!`, antes2); }, 'longoB', J.moedas < cn]);
    if (n) bts.push([cheio ? (n < 5 ? 'Mais arqueiros? Melhora a muralha' : 'Torres cheias') : !livres() ? 'Falta gente: faz casas' : J.moedas < ca ? `Arqueiro: ${falta3(ca).toLowerCase()}` : `Arqueiro a ${LADOS[sel]} (${ca})`, () => { pagou(ca); q.a++; poeGuardas(); refazPovo(); avisaM('torres'); confereAldeia(); guarda(); Som.toca('espada'); faz(`Contrataste um arqueiro para o lado ${LADOS[sel]}!`); }, 'azul longoB', cheio || !livres() || J.moedas < ca]);
    if (n && cm) bts.push([J.moedas < cm ? `Consertar: ${falta3(cm).toLowerCase()}` : `Consertar tudo (${cm})`, () => { pagou(cm); for (const l of NOMES_L) V.lados[l].v = 1; guarda(); Som.toca('obra'); faz('A muralha está como nova!'); }, 'azul longoB', J.moedas < cm]);
    if (J.feitos.fim2) bts.push([`Treinar a defesa a ${LADOS[sel]}`, () => { segue(); comecaRaide(Math.max(3, J.raides), sel); }, 'azul longoB']);
    bts.push(['Fechar', segue, 'outro']);
    abre({ titulo: 'Fortaleza', semFoco: true, fixo: true, corpo: `<div class="forteG"><div class="plano"><canvas width="640" height="356"></canvas>${NOMES_L.map(l => `<button data-l="${l}" style="left:${50 + PORTAS[l].x * 0.292 / 6.4}%;top:${50 + (PORTAS[l].y - 60) * 0.292 / 3.56}%" aria-label="Lado ${LADOS[l]}: muralha ${Math.round(V.lados[l].v * 100)}%, ${plural(V.lados[l].a, 'arqueiro', 'arqueiros')}"></button>`).join('')}</div><div class="forteT"><p class="topoL"><b>${muroN().nome}</b>. Lado ${LADOS[sel]}: ${n ? `${q.v <= 0 ? 'muralha destruída' : q.v > 0.99 ? 'muralha inteira' : `${Math.round(q.v * 100)}% de pé`}, ${q.a} de ${plural(MURO_N[n].arq, 'arqueiro', 'arqueiros')}` : 'aberto!'}</p>
      <div class="conta versus"><div class="${d9 >= a ? 'novo' : 'fraco'}">Defesa<b>${d9}</b></div><div>Bandidos<b>${a}</b></div></div><p class="mTxt2 ${av ? 'av' : ''}" role="status">${av || `Muralha ${p.muro} + arqueiros ${p.arq} + soldados ${p.tropa}${p.amigos ? ` + amigos ${p.amigos}` : ''} = <b>${d9}</b>. ${d9 >= a ? '<b class="bom">Aguenta!</b>' : `<b class="mal">Faltam ${a - d9}.</b> Reforça este lado!`}`}</p></div></div>`, botoes: bts });
    const cv = $('cartao').querySelector('.plano canvas'); pintaPlano(cv, sel); for (const b of $('cartao').querySelectorAll('.plano button')) b.onclick = () => { sel = b.dataset.l; Som.toca('toque'); const y = $('cartao').scrollTop; faz(); $('cartao').scrollTop = y; };
  }; faz();
}

/* ---------- Reconstruir o que ardeu: com moedas ou a montar as peças ---------- */
const nomePredio = k => (k === 'povo' ? 'Casa do Povo' : /^vizinho/.test(k) ? 'Casa de um vizinho' : /^lar/.test(k) ? 'Casa nova' : adapta(OBRAS[k].nome));
function cartaArranja(k, volta) {
  M.parado = 'carta'; const c = custoArranjo(k), p = M.predios.find(q => q.k === k), feito = () => { reergue(k); const antes2 = forcaAldeia(); refazPovo(); refazFixos(); guarda(); segue(); mostraObra(p, `${nomePredio(k)}: já está de pé outra vez!`, antes2); const n = Object.keys(J.vila.danos).length; if (n) quandoDer(() => dica(`Ainda ${n === 1 ? 'há 1 casa' : `há ${n} casas`} por reconstruir.`, 4), 3); };
  abre({ titulo: nomePredio(k), corpo: `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p>Os bandidos destruíram ${/^(vizinho|lar)/.test(k) ? 'esta casa. Quem lá mora não tem onde dormir!' : 'este prédio. Até o reconstruíres, não funciona.'}</p>`, botoes: [[J.moedas < c ? falta3(c) : `Reconstruir por ${moedasTxt(c)}`, () => { pagou(c); feito(); }, '', J.moedas < c], ['Montar as peças, de graça', () => abreEnigma('quebra', Math.min(2, J.fechadas >> 1), ganhou => { if (ganhou) { J.enigmas++; ganha('logica', 12); feito(); } else cartaArranja(k, volta); }, { titulo: 'Reconstruir' }), 'azul'], [volta ? 'Voltar' : 'Agora não', volta || segue, 'outro']] });
  pintaEm($('cRetrato'), () => COISAS['ruina.' + Math.abs(p.x | 0) % 3][3](), 2.6, 220, 268);
}
function cartaRuinas(volta) {
  const l = Object.keys(J.vila.danos), soma = l.reduce((a, k) => a + custoArranjo(k), 0); if (!l.length) { (volta || segue)(); dica('Já está tudo reconstruído!', 3); return; } if (l.length === 1) { cartaArranja(l[0], volta); return; } M.parado = 'carta';
  abre({ titulo: 'Reconstruir', semFoco: true, corpo: `<p>Os bandidos destruíram ${plural(l.length, 'casa', 'casas')}.</p><div class="atalhos dois">${l.map(k => `<button data-k="${k}">${nomePredio(k)}</button>`).join('')}</div>`, botoes: [[J.moedas < soma ? `Tudo: ${falta3(soma).toLowerCase()}` : `Reconstruir tudo por ${moedasTxt(soma)}`, () => { pagou(soma); const antes2 = forcaAldeia(); for (const k of l) reergue(k); refazPovo(); refazFixos(); guarda(); segue(); mostraObra(M.predios.find(q => q.k === l[0]), 'A aldeia está outra vez inteira!', antes2); }, '', J.moedas < soma], ['Voltar', volta || segue, 'outro']] });
  for (const b of $('cartao').querySelectorAll('.atalhos button')) b.onclick = () => { Som.toca('toque'); cartaArranja(b.dataset.k, () => cartaRuinas(volta)); };
}

/* ---------- Ajudar uma pessoa ---------- */
const PEDE_TXT = { comida: b => [`Olá, {N}! Estou com fome. Tens ${{ leite: 'uma garrafa de leite', carne: 'um pedaço de carne', banana: 'uma banana', mandioca: 'uma mandioca' }[b] || `um ${BENS[b].nome}`} para mim?`], agua: () => ['Que calor! Dás-me um gole de água do teu cantil?'], doente: () => ['Não me sinto bem... Dói-me a barriga.', 'Atchim! Acho que apanhei frio.', 'Estou com febre. Podes ajudar-me?'], pergunta: () => ['Tu, que sabes tanto, explica-me uma coisa!', 'Aposto que não sabes esta!', 'Ajudas-me com os trabalhos de casa?'] };
const REMEDIO = ['tomate', 'banana', 'leite'], custoRemedio = 5;
function cartaPedido(p) {
  M.parado = 'carta'; const q = p.quer, t = q.t; if (!q) { segue(); return; } p.vira = M.luis.x < p.x ? -1 : 1;
  const fim = (x, frase) => { const m = atende(t, x); p.quer = null; if (t === 'doente') { p.mal = false; poeDoentes(); } p.salta = 1.6; p.ola = 30; guarda(); segue(); Som.toca('certo'); setTimeout(() => Som.toca('moeda'), 260); faiscas(p.x, p.y - 34, 18, ['#ff5a8f', '#ffd23c', '#ffffff'], 190, 5); letreiro(`+${m} moedas`, p.x, p.y - 84, '#ffd23c', 23, 1.3); balao(p, frase || escolhe([[0, 2, 5, 6, 8, 9].includes(p.ap) ? 'Obrigada, {N}!' : 'Obrigado, {N}!', 'És {o|a} melhor!', 'Que bom!', 'Viva!']), 2.6); };
  const tira = () => { p.quer = null; segue(); };
  const cab = frase => `<canvas class="retrato" id="cRetrato" width="440" height="340"></canvas><p class="fala">«${frase}»</p>`, ret = () => pintaEm($('cRetrato'), () => gente(0.4, { quem: String(p.ap), humor: t === 'doente' ? 'medo' : 'calmo', ox: 0.3, oy: 0, vira: 1 }), 4.9, 212, 322);
  if (t === 'pergunta') {
    const h = escolhe(['cultura', 'ingles', 'logica', 'matematica']), Q9 = h === 'cultura' ? perguntaMundo([], grauH('cultura')) : h === 'ingles' ? perguntaPalavra([], grauH('ingles')) : h === 'logica' ? perguntaPadrao(Math.min(6, J.fechadas)) : conta(grauConta()); if (!Q9.cru) Q9.txt = contaTxt(Q9);
    abre({ titulo: 'Uma pergunta', semFoco: true, corpo: `${cab(escolhe(PEDE_TXT.pergunta()))}<p><b>${Q9.txt}</b></p><div class="opcoes ${Q9.opcoes.some(o => String(o).length > 6) ? 'medias' : ''}">${Q9.opcoes.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><p class="elR" role="status"></p>` }); ret();
    const bs = [...$('cartao').querySelectorAll('.opcoes button')]; bs.forEach((b, k) => { b.onclick = () => { const ok = Q9.opcoes[k] === Q9.certa; bs.forEach((x, j) => { x.onclick = null; if (Q9.opcoes[j] === Q9.certa) x.classList.add('sim'); }); if (ok) { acertou(h); Som.toca('certo'); } else { afina(h, false); b.classList.add('nao'); Som.toca('nao'); } $('cartao').querySelector('.elR').innerHTML = ok ? '<b class="bom">Certo!</b>' : `<b class="mal">Quase!</b> A resposta é ${Q9.certa}.`; setTimeout(() => { if ($('fundo').hidden) return; if (ok) fim(null, 'Aprendi contigo!'); else { p.quer = null; p.ola = 30; maisAlegria(2); segue(); balao(p, 'Agora já sei!', 2.4); } }, ok ? 800 : 1900); }; }); return;
  }
  const bts = []; let frase = escolhe(PEDE_TXT[t](q.b));
  if (t === 'comida') { const tem = J.bens[q.b] > 0; bts.push([tem ? `Dar ${curtoB(q.b).toLowerCase()} (tens ${J.bens[q.b]})` : 'Já não tens disso', () => fim(q.b), '', !tem]); if (!tem) { const b = Object.keys(BENS).find(x => J.bens[x] > 0); if (b) bts.unshift([`Dar ${curtoB(b).toLowerCase()} em vez disso`, () => fim(b)]); } }
  else if (t === 'agua') bts.push([J.cantil > 0 ? `Dar água (tens ${J.cantil} goles)` : 'O cantil está vazio', () => fim(), '', J.cantil < 1]);
  else { for (const b of REMEDIO.filter(x => J.bens[x] > 0).slice(0, 2)) bts.push([`Dar ${curtoB(b).toLowerCase()} (tens ${J.bens[b]})`, () => { J.bens[b]--; fim(null, 'Já me sinto melhor!'); }]); bts.push([J.moedas < custoRemedio ? falta3(custoRemedio) : `Comprar remédio (${custoRemedio})`, () => { pagou(custoRemedio); fim(null, 'Já me sinto melhor!'); }, 'azul', J.moedas < custoRemedio]); }
  if (t === 'agua' && J.cantil < 1) frase += ' O poço fica no meio da aldeia.'; bts.push(['Agora não', t === 'doente' ? segue : tira, 'outro']); abre({ titulo: t === 'doente' ? 'Está doente' : 'Um pedido', corpo: cab(frase), botoes: bts }); ret();
}

/* ---------- Relatório: o que aconteceu enquanto ele estava fora ---------- */
function cartaRelatorio() {
  const u = J.vila.ult; if (!u || u.visto || u.joga) return false; u.visto = 1; guarda(); M.parado = 'carta'; const ok = !u.queimou.length, resta = u.queimou.filter(k => J.vila.danos[k]).length;
  abre({ titulo: ok ? 'A fortaleza aguentou!' : 'Atacaram a aldeia!', corpo: `<p>Vieram pelo lado <b>${LADOS[u.l]}</b> enquanto estavas fora.</p><div class="conta versus"><div class="${u.d >= u.a ? 'novo' : 'fraco'}">Defesa<b>${u.d}</b></div><div>Bandidos<b>${u.a}</b></div></div><p>${ok ? `Nem uma casa ardeu. Há mais <b>${moedasTxt(u.pr)}</b> no cofre!` : `Destruíram: <b>${junta(u.queimou.map(nomePredio))}</b>.${u.foi ? ` E levaram ${moedasTxt(u.foi)} do cofre.` : ''}${resta ? '' : ' Mas o pedreiro já reconstruiu tudo!'}`}</p>`, botoes: ok ? [['Boa!', segue], ['Ver a fortaleza', () => cartaForte(u.l), 'outro']] : [...(resta ? [['Reconstruir', () => cartaRuinas()]] : []), ['Reforçar a fortaleza', () => cartaForte(u.l), 'azul'], ['Depois', segue, 'outro']] }); M.novidade = 1; Som.toca(ok ? 'grande' : 'fraco'); return true;
}

/* ---------- O que se vê e ouve ---------- */
Object.assign(REACOES_V, {
  semeou({ k, p, quem }) { const { x, y } = CANTEIROS[k]; if (M.i >= 0 || longe({ x, y })) return; faiscas(x, y - 4, 8, ['#8a5a3c', '#8fd05a', '#ffe27a'], 110, 4); if (!quem) { Som.toca('colhe'); if (SEMENTE[p]) letreiro(`−${SEMENTE[p]}`, x, y - 30, '#ffd23c', 19, 0.8); if (primeiroV(vazio) < 0) dica('A horta está toda semeada! Agora é só esperar que cresça.', 4); } },
  semSementes({ p }) { dica(`Não tens moedas para sementes de ${BENS[p].nome}. O milho é de graça!`, 4); Som.toca('nao'); },
  saco({ p }) { Som.toca('encaixa'); if (J.dicas.semear) umaVez('sementes', 'Queres semear outra coisa? Escolhe as sementes na casinha da Horta.', 5); umaVez('semear', 'Passa por cima da terra vazia para semear. O milho leva 45 segundos a crescer!', 6); letreiro(`Sementes de ${BENS[p].nome}`, M.luis.x, M.luis.y - 98, '#ffe27a', 20, 1.2); },
  povoFome() { if (M.i < 0) umaVez('povoFome', 'O povo está com fome! Enche o celeiro: semeia, colhe e guarda comida.', 6); }, adoeceu() { if (M.i < 0) { poeDoentes(); umaVez('doente', 'Alguém ficou doente. Procura a cruz vermelha e leva fruta ou remédio.', 6); } }, curou() { if (M.i < 0) poeDoentes(); },
  chegouP({ n }) { if (M.i >= 0) return; refazPovo(); Som.toca('chave'); dica(`Chegou gente nova à aldeia! Agora são ${n}.`, 4); }, partiuP({ n }) { if (M.i >= 0) return; refazPovo(); Som.toca('fraco'); dica(`Alguém foi embora, porque estava triste. Agora são ${n}.`, 5); },
  ergueu({ k }) { if (M.i >= 0) return; refazPovo(); refazFixos(); const p = M.predios.find(q => q.k === k); if (p) { faiscas(p.x, p.y - 30, 26, ['#ffd23c', '#ffffff', '#d8cbbd'], 220, 6); Som.toca('obra'); } dica(`O pedreiro reconstruiu: ${nomePredio(k)}!`, 4); },
  vemAi({ l, s, fora }) { Som.toca('sino'); if (fora) { const d9 = defesaL(l), a = forcaAtq(); dica(`Vão atacar a aldeia pelo ${LADOS[l]}! Defesa ${d9}, bandidos ${a}. ${d9 >= a ? 'A fortaleza deve aguentar.' : 'A fortaleza está fraca!'}`, 6); return; } const gd = M.gente.find(p => p.quem === 'guarda'); if (gd) balao(gd, `Bandidos a ${LADOS[l]}!`, 4); dica(`O guarda viu bandidos a ${LADOS[l]}! Chegam daqui a ${relogioTxt(s)}. Prepara a fortaleza!`, 7); treme(4); },
  ataqueLonge(u) { Som.toca(u.queimou.length ? 'fraco' : 'chave'); dica(u.queimou.length ? `Na aldeia, os bandidos destruíram ${plural(u.queimou.length, 'casa', 'casas')}. Quando voltares, reconstrói!` : 'A fortaleza aguentou o ataque! A aldeia está bem.', 6); guarda(); },
  festa() { M.festaT = 9; Som.musica('festa'); Som.toca('grande'); for (const p of M.povo) if (!p.mal) p.salta = 9; for (const p of M.gente.slice(0, 6)) balao(p, escolhe(['Festa!', 'Viva!', 'Lá lá lá!', 'Que bom!']), 4); dica('Que festa! A aldeia inteira está a dançar.', 5); setTimeout(() => { if (M && M.i < 0 && !M.raide && estado === 'jogo') Som.musica('vila'); }, 9000); },
  olaPovo({ p }) { if (M.parado || Math.random() > 0.6) return; const c = caraPovo(); balao(p, escolhe(c > 1 ? ['Bom dia, {N}!', 'A aldeia está linda!', 'Gosto de viver aqui!', J.rei ? 'Viva {o rei|a rainha}!' : 'Olá!'] : c ? ['Olá, {N}.', nivComida() < 40 ? 'Há pouca comida...' : 'Podia estar melhor...', nivSeguro() < 50 ? 'Tenho medo dos bandidos.' : 'Olá!'] : ['Estou triste...', 'Precisamos de ti!', 'Tenho fome.']), 2.6); },
  pede({ p }) { if (dist(p, M.luis) < 460) Som.toca('tlim'); umaVez('pede', 'Um balão branco é um pedido. Chega perto e carrega em AJUDAR!', 5); },
  arqueiro({ x, y }) { faiscas(x, y, 3, ['#ffffff'], 80, 3); if (!longe({ x, y })) Som.toca('disparo'); },
  batePorta({ x, y, m }) { faiscas(x + entre(-20, 20), y - 24, 5, ['#c98a4a', '#ffffff'], 130, 4); if (!longe({ x, y })) Som.toca('bate', 1); void m; },
  portaCai({ l, x, y, chefe }) { treme(16); faiscas(x, y - 26, 46, ['#8a5a3c', '#c98a4a', '#ffffff'], 330, 8); anel(x, y - 10, 130, '#ffb08a', 0.6, 14); Som.toca('bum'); Som.toca('parte'); letreiro(chefe ? 'O Barão arrombou o portão!' : 'Partiram o portão!', M.luis.x, M.luis.y - 118, perdes, 27, 1.7); void l; },
  leva({ n, de, lados }) { if (M.raide && M.raide.quatro) { levaQuatro(lados[0]); return; } letreiro(`Grupo ${n} de ${de}`, M.luis.x, M.luis.y - 124, '#ffde4a', 30, 1.9); if (lados && lados.length > 1) { letreiro(lados.length > 3 ? 'De todos os lados!' : `A ${junta(lados.map(l => LADOS[l]))}!`, M.luis.x, M.luis.y - 92, perdes, 26, 2.4); dica(lados.length > 3 ? 'Vêm de todos os lados!' : `Atenção: vêm a ${junta(lados.map(l => LADOS[l]))}, ao mesmo tempo!`, 4); } Som.toca('ruge'); if (n === 1) umaVez('tocha', 'Quem leva uma tocha não luta: corre para as casas. Apanha esses primeiro!', 6); },
  raide({ lado }) { Som.musica('luta'); Som.toca('sino'); dica(`Vêm pelo ${LADOS[lado]}! ${J.obras.muralha ? 'Defende o portão, para não entrarem.' : 'Não há muralha: corre para as casas!'}`, 5); for (const p of M.gente) if (!p.fora && dist(p, M.luis) < 420 && Math.random() < 0.7) balao(p, p.quem === 'guarda' ? 'Às armas!' : escolhe(SUSTOS), 2.6); },
  ardeu({ p }) { treme(9); faiscas(p.x, p.y - 30, 34, ['#ff5a1f', '#ffb52e', '#3a2a2b'], 240, 6); Som.toca('bum'); dica(`Destruíram: ${nomePredio(p.k)}!`, 3); },
  raideFim({ n, salvos, total, queimou, lado }) {
    const pr = 20 + (n > 2 ? 10 : 0) + Math.min(14, salvos) * 5, ruins = queimou.length; J.moedas += pr; M.luis.vida = vidaMax(); poePovo(); guarda(); Som.musica('vila'); Som.toca('grande');
    const depois = extra => { let txt = `Salvaste ${salvos} de ${total} casas: +${pr} moedas.${extra || ''}`; if (ruins && !J.dicas.ruina) { J.dicas.ruina = 1; txt = `+${pr} moedas. ${ruins === 1 ? 'Uma casa ficou destruída' : `${ruins} casas ficaram destruídas`}: procura o martelo e reconstrói!`; } dica(txt, 6); };
    if (n === 1) fala(GUIAO.raide1Fim, () => depois()); else if (n === 2) fala(GUIAO.rapto, () => { J.ines = 2; J.feitos.rapto = 1; guarda(); vaiVila(); setTimeout(() => dica('Entra na Fenda do Fogo e descobre onde está a Inês.', 6), 400); }, 'rapto');
    else fala([['guarda', ruins ? 'Fugiram! Mas algumas casas ficaram destruídas...' : vMuro(lado) > 0.6 ? 'Nem uma casa ardeu, e a muralha está quase inteira! Que vitória!' : 'Nem uma casa ardeu! Mas a muralha precisa de um conserto.'], ['luis', ruins ? 'Vamos reconstruir tudo. E reforçar a fortaleza!' : J.rei ? 'Ninguém magoa o meu povo.' : 'Aqui ninguém passa.']], () => { let ex = ''; if (!ruins) { J.escolhas++; ex = ' E ganhaste um poder!'; } else { const b = Object.keys(BENS).sort((x, y) => (J.bens[y] || 0) - (J.bens[x] || 0))[0], q = Math.min(J.bens[b] || 0, ruins * 2); if (q) { J.bens[b] -= q; ex = ` Levaram ${quantos(b, q)}.`; } } guarda(); depois(ex); escolhePoderes(() => {}); });
  },
});
/* O povo pede-lhe que cuide da aldeia: abre a Casa do Povo */
function abreVila() {
  calaDica(); fala(GUIAO.povo(), () => { const n = 60, antes2 = forcaAldeia(); J.vila.aberta = 1; J.moedas += n; J.vila.comida = 70; const p = { ...LUGARES.povo, k: 'povo', fogo: 0, ardido: false }; if (!M.predios.some(q => q.k === 'povo')) { M.predios.push(p); poeObstPredio(p); } refazPovo(); refazFixos(); empurra(M.luis, 14); confereAldeia(); guarda(); Som.toca('grande'); mostraObra(p, `A Casa do Povo abriu! Recebeste ${n} moedas para começar. Toca na carinha, ao lado das moedas, para veres como está o povo.`, antes2); dicaT = 9; });
}
/* Chegou a hora do ataque e ele está na aldeia: começa logo que não haja nada aberto */
function vigiaAtaque() {
  if (!podeAtacar() || M.raide || faltaAtaque() > 0) return false; const l = J.vila.ladoAt; J.vila.avisou = 0; J.vila.proxAt = J.tempo + 400; fala(GUIAO.raideN(), () => { if (M && M.i < 0) comecaRaide(Math.max(3, J.raides + 1), l); }); return true;
}
