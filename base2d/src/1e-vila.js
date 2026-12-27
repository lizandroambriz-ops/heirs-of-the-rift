/* =====================================================================
   1e. CUIDAR DA ALDEIA: habitantes, trabalhadores, cofre, fortaleza e
   ataques  (aqui também não se desenha nada)
   Tudo o que é novo guarda-se em J.vila.
   ===================================================================== */

/* ---------- A fortaleza: uma muralha à volta de tudo, com quatro portões ---------- */
const LADOS = { N: 'norte', L: 'leste', S: 'sul', O: 'oeste' }, NOMES_L = Object.keys(LADOS);
/* vida = quanto aguenta cada portão; def = quanto vale na defesa; arq = quantos arqueiros cabem em cada lado */
const MURO_N = [
  { nome: 'Paus partidos', vida: 0, def: 0, arq: 0 }, { nome: 'Paliçada de madeira', vida: 60, def: 26, arq: 1 }, { nome: 'Muralha de madeira', vida: 110, def: 46, arq: 1 },
  { nome: 'Muralha de pedra', vida: 190, def: 74, arq: 2 }, { nome: 'Muralha alta', vida: 280, def: 108, arq: 2 }, { nome: 'Fortaleza real', vida: 400, def: 150, arq: 3 },
];
const muroN = () => MURO_N[J.obras.muralha];
Object.assign(OBRAS.muralha, { nome: 'Fortaleza', custo: [50, 120, 240, 400, 650], texto: n => `${MURO_N[n].nome}${n ? `. Defesa ${MURO_N[n].def}, com ${MURO_N[n].arq} arqueiro${MURO_N[n].arq > 1 ? 's' : ''} em cada lado` : ': os bandidos entram por todo o lado'}` });
const VALE = { arqueiro: 18, soldado: 7, amigo: 6 };                                    // quanto vale cada um na defesa
const arqueiros = () => NOMES_L.reduce((a, l) => a + J.vila.lados[l].a, 0), ladosGuardados = () => NOMES_L.filter(l => J.vila.lados[l].a > 0).length;
const custoArq = () => 30 + 14 * arqueiros();
const custoMuro = l => Math.ceil((1 - J.vila.lados[l].v) * (12 + 14 * J.obras.muralha));   // consertar um lado
const custoMuros = () => NOMES_L.reduce((a, l) => a + custoMuro(l), 0);
function partesDef(l) { const q = J.vila.lados[l], am = amigosVila().length; return { muro: Math.round(muroN().def * q.v), arq: q.a * VALE.arqueiro, tropa: Math.round(tropaBoa() * VALE.soldado), amigos: am * VALE.amigo }; }
const defesaL = l => Object.values(partesDef(l)).reduce((a, b) => a + b, 0);
/* A força dos bandidos acompanha a história */
const ATAQUE_N = [18, 38, 70, 105, 140, 180, 215, 245, 260];
const forcaAtq = () => Math.round(ATAQUE_N[Math.min(8, J.fechadas)] * (J.vila.nAt < 1 ? 0.75 : J.vila.nAt < 3 ? 0.9 : 1));

/* ---------- Casas, camas, poço e jardim ---------- */
const MAX_CASAS = 8, POCO = [8, 16, 25, 36], MAX_POCO = 3, MAX_JARDIM = 5;
const inteira = k => !J.vila.danos[k];
const camas = () => [0, 1, 2, 3].filter(k => inteira('vizinho' + k)).length * 2 + Array.from({ length: J.vila.casas }, (_, k) => 'lar' + k).filter(inteira).length * 3;
const desconto = n => Math.round(n * (J.trab.gigante ? 0.8 : 1));
const custoCasa = () => (J.vila.casas < MAX_CASAS ? desconto(50 + 35 * J.vila.casas) : undefined), custoPoco = () => (J.vila.poco < MAX_POCO ? desconto([40, 110, 240][J.vila.poco]) : undefined), custoJardim = () => (J.vila.jardim < MAX_JARDIM ? desconto([40, 110, 240, 480, 800][J.vila.jardim]) : undefined);

/* ---------- Trabalhadores: cada um precisa de um habitante sem trabalho ---------- */
const TRAB_V = {
  semeador: { nome: 'Semeador', custo: 50, max: 2, faz: 'Semeia os canteiros vazios, mesmo quando não estás cá.', pede: () => J.obras.horta > 0, falta: 'Primeiro precisas de uma horta.' },
  colhedora: { nome: 'Colhedora', custo: 50, max: 2, faz: 'Colhe o que está maduro e leva para o celeiro.', pede: () => J.obras.horta > 0, falta: 'Primeiro precisas de uma horta.' },
  vendedor: { nome: 'Vendedor', custo: 80, max: 2, faz: 'Vende o que há a mais no celeiro. O dinheiro vai para o cofre.', pede: () => J.obras.mercado > 0, falta: 'Primeiro precisas de um mercado.' },
  tratador: { nome: 'Tratadora', custo: 70, max: 1, faz: 'Trata dos animais e guarda os ovos, o leite e a carne.', pede: () => J.obras.quinta > 0, falta: 'Primeiro precisas de uma quinta.' },
  enfermeira: { nome: 'Enfermeira', custo: 70, max: 1, faz: 'Cura as pessoas que ficam doentes.', pede: () => true, falta: '' },
  pedreiro: { nome: 'Pedreiro', custo: 110, max: 1, faz: 'Conserta a muralha e reconstrói casas, de graça. Mas leva tempo!', pede: () => J.obras.muralha > 0, falta: 'Primeiro precisas de uma muralha.' },
};
const temTrab = k => J.vila.trabs[k] || 0, quantosTrabV = () => Object.keys(TRAB_V).reduce((a, k) => a + temTrab(k), 0), custoTrab = k => Math.round(TRAB_V[k].custo * (1 + 0.6 * temTrab(k)));
const empregados = () => quantosTrabV() + arqueiros(), livres = () => Math.max(0, J.vila.povo - empregados());

/* ---------- Como está o povo: seis coisas, de 0 a 100 ---------- */
const nivComida = () => J.vila.comida, nivAgua = () => lim(Math.round(100 * POCO[J.vila.poco] / J.vila.povo), 0, 100), nivSaude = () => lim(Math.round(100 - 260 * J.vila.doentes / J.vila.povo), 0, 100);
const nivCasa = () => lim(Math.round(100 * camas() / J.vila.povo), 0, 100), nivAlegria = () => J.vila.alegria, nivSeguro = () => lim(Math.round(100 * Math.min(...NOMES_L.map(defesaL)) / forcaAtq()), 0, 100);
const CUIDA = { comida: { nome: 'Comida', peso: 0.26, v: nivComida }, agua: { nome: 'Água', peso: 0.14, v: nivAgua }, saude: { nome: 'Saúde', peso: 0.16, v: nivSaude }, casa: { nome: 'Casas', peso: 0.12, v: nivCasa }, alegria: { nome: 'Alegria', peso: 0.18, v: nivAlegria }, seguro: { nome: 'Defesa', peso: 0.14, v: nivSeguro } };
const felicidade = () => Math.round(Object.values(CUIDA).reduce((a, c) => a + c.v() * c.peso, 0));
const caraPovo = () => { const f = felicidade(); return f >= 72 ? 3 : f >= 48 ? 2 : f >= 26 ? 1 : 0; }, NOMES_CARA = ['Muito triste', 'Preocupado', 'Contente', 'Muito feliz'];
const piorV = () => Object.keys(CUIDA).sort((a, b) => CUIDA[a].v() - CUIDA[b].v())[0];
const maisAlegria = n => { J.vila.alegria = lim(J.vila.alegria + n, 0, 100); };
const maxCofre = () => 40 + 4 * J.vila.povo + 40 * temTrab('vendedor') * Math.max(1, J.obras.mercado);
const comemDia = () => Math.max(1, Math.ceil(J.vila.povo / 4));                          // quanta comida gastam por minuto
/* O que é preciso guardar para uma missão que já se aceitou: ninguém come nem vende isso, a não ser que não haja mais nada */
const guardado = b => ativas().reduce((a, id) => { const [t, q, n] = MISSOES[id].alvo; return t !== 'entrega' ? a : Math.max(a, q === 'jantar' ? JANTAR[b] || 0 : q === b ? n : 0); }, 0);
/* O povo come primeiro do que há mais */
function tiraComida(n) { let k = 0; const G = Object.fromEntries(Object.keys(BENS).map(b => [b, guardado(b)])); while (k < n) { const l = Object.keys(BENS).filter(q => J.bens[q] > 0), b = l.sort((a, c) => (J.bens[c] - G[c]) - (J.bens[a] - G[a]))[0]; if (!b) break; J.bens[b]--; k++; } return k; }

/* ---------- O que acontece a cada minuto. Quando ele está fora, o tempo da aldeia anda a metade ---------- */
const DIA = 60;
function diaVila() {
  const V = J.vila, n = comemDia(), c = tiraComida(n); V.comida = lim(V.comida + (c >= n ? 40 : -26 * (1 - c / n)), 0, 100); if (c < n) diz('povoFome', {});
  const chao = 28 + 9 * V.jardim; V.alegria = V.alegria > chao ? Math.max(chao, V.alegria - 4) : Math.min(chao, V.alegria + 3);
  if (V.doentes < Math.ceil(V.povo / 4) && Math.random() < 0.14 + (V.comida < 30 ? 0.3 : 0) + (nivAgua() < 70 ? 0.2 : 0)) { V.doentes++; diz('adoeceu', {}); } else if (V.doentes && V.comida > 60 && Math.random() < 0.08) V.doentes--;
  const f = felicidade();
  if (V.povo < camas() && f >= 48) { V.cresce += f / 100; if (V.cresce >= 1.25) { V.cresce = 0; V.povo++; diz('chegouP', { n: V.povo }); } }
  if (f < 26 && V.povo > Math.max(5, empregados())) { if (++V.triste >= 3) { V.triste = 0; V.povo--; V.doentes = Math.min(V.doentes, V.povo - 1); diz('partiuP', { n: V.povo }); } } else V.triste = 0;
  V.cofre = Math.min(Math.max(V.cofre, maxCofre()), V.cofre + V.povo * 0.55 * f / 100);
}
/* ---------- A horta: semeia-se, espera-se, colhe-se. Depois da colheita, a terra fica vazia ---------- */
const SEMENTE = { milho: 0, tomate: 1, feijao: 1, banana: 2, mandioca: 3 };                // quanto custa cada semente
const vazio = k => k < canteiros() && !(J.horta[k] && J.horta[k].p), maduro = k => k < canteiros() && cresceu(J.horta[k]) >= 1;
const primeiroV = fn => { for (let k = 0; k < canteiros(); k++) if (fn(k)) return k; return -1; };
function semeia(k, p, quem) {
  if (!vazio(k) || J.fechadas < PLANTAS[p].abre) return false; if (J.moedas < SEMENTE[p]) { if (!quem) { diz('semSementes', { p }); return false; } p = 'milho'; }
  J.moedas -= SEMENTE[p]; J.horta[k] = { p, t: J.tempo, u: p }; diz('semeou', { k, p, quem }); return true;
}
/* Relógio de um trabalhador: faz a sua tarefa de tantos em tantos segundos, mais depressa se forem dois */
function vezDe(k, cada, fn) { const T = J.vila.T, n = temTrab(k); if (!n) { delete T[k]; return; } if (!T[k]) T[k] = J.tempo + cada / n; let v = 0; while (J.tempo >= T[k] && v++ < 40) { T[k] += cada / n; fn(); } }
const RITMO_V = { semeador: 9, colhedora: 9, vendedor: 15, tratador: 12, enfermeira: 45, pedreiro: 10 };
const reservaV = () => 12 + J.tropa * 2 + comemDia() * 5 + (quantosBichos() ? 6 : 0);      // o que o vendedor nunca vende
function vendeUm() { const V = J.vila; if (V.cofre >= maxCofre() || temComida() <= reservaV()) return; const b = Object.keys(BENS).filter(q => J.bens[q] > Math.max(guardado(q), q === 'milho' && quantosBichos() ? 10 : 2)).sort((a, c) => J.bens[c] * BENS[c].preco - J.bens[a] * BENS[a].preco)[0]; if (!b) return; J.bens[b]--; V.cofre += BENS[b].preco * ganhoMercado(); V.vendas++; diz('vendeu', { b }); }
function arranja() {
  const V = J.vila, q = Object.keys(V.danos)[0]; if (q) { if (V.arr !== q) { V.arr = q; V.arrN = 0; } if (++V.arrN >= 9) { V.arrN = 0; V.arr = null; reergue(q); diz('ergueu', { k: q, quem: 'pedreiro' }); } return; }
  const l = NOMES_L.filter(a => V.lados[a].v < 1).sort((a, b) => V.lados[a].v - V.lados[b].v)[0]; if (l && J.obras.muralha) V.lados[l].v = Math.min(1, V.lados[l].v + 0.06);
}
const reergue = k => { delete J.vila.danos[k]; maisAlegria(5); };
const custoArranjo = k => desconto(/^(vizinho|lar)/.test(k) ? 14 + 2 * J.fechadas : 14 + 9 * (J.obras[k] || 0));
function trabalhaV() {
  vezDe('semeador', RITMO_V.semeador, () => { const k = primeiroV(vazio); if (k >= 0) { const u = J.horta[k] && J.horta[k].u; semeia(k, u && J.fechadas >= PLANTAS[u].abre ? u : J.vila.semente, 'semeador'); } });
  vezDe('colhedora', RITMO_V.colhedora, () => { const k = primeiroV(maduro); if (k >= 0) colhe(k, 'colhedora'); });
  vezDe('vendedor', RITMO_V.vendedor, vendeUm);
  vezDe('tratador', RITMO_V.tratador, () => { for (const a in ANIMAIS) if (J.prontos[a] > 0) { guardaBem(ANIMAIS[a].da, J.prontos[a]); J.prontos[a] = 0; break; } });
  vezDe('enfermeira', RITMO_V.enfermeira, () => { if (J.vila.doentes) { J.vila.doentes--; diz('curou', { quem: 'enfermeira' }); } });
  vezDe('pedreiro', RITMO_V.pedreiro, arranja);
}

/* ---------- Ataques: de sete em sete minutos, mais ou menos. Avisam antes, e dizem de que lado vêm ---------- */
const AVISO_A = 75, entreAtaques = () => entre(390, 470);
const podeAtacar = () => J.vila.aberta && J.feitos.treino && J.raides >= 1 && !cap5On() && !(J.fechadas === 2 && !J.feitos.rapto) && !(J.fechadas > TORRE && !J.feitos.pais) && !(J.fechadas === CORACAO && !J.feitos.cerco) && !J.feitos.fim2;
const faltaAtaque = () => (J.vila.proxAt ? J.vila.proxAt - J.tempo : 1e9);
function marcaAtaque(t) { const V = J.vila; V.proxAt = J.tempo + (t || entreAtaques()); V.ladoAt = escolhe(NOMES_L.filter(l => l !== V.ladoAt)); V.avisou = 0; }
function relogioAtaque() {
  const V = J.vila; if (!podeAtacar()) { V.proxAt = 0; V.avisou = 0; return; } if (!V.proxAt) { marcaAtaque(entre(240, 320)); return; } if (M && M.raide) { V.proxAt = Math.max(V.proxAt, J.tempo + 60); return; }
  const f = faltaAtaque(), fora = M && M.i >= 0; if (fora && M.atacada) { V.proxAt = Math.max(V.proxAt, J.tempo + AVISO_A + 30); return; }
  if (f <= AVISO_A && f > 0 && !V.avisou) { V.avisou = 1; diz('vemAi', { l: V.ladoAt, s: Math.round(f), fora }); }
  if (f <= 0) { if (fora) { M.atacada = true; diz('ataqueLonge', ataqueLonge(V.ladoAt)); } else if (M) diz('chegaramB', { l: V.ladoAt }); }
}
/* O que pode arder: os prédios já construídos e as casas das pessoas. A escola e a Casa das Armas são de pedra e não ardem */
const ardemV = () => TODAS_OBRAS.filter(k => J.obras[k] && !['muralha', 'escola', 'armaria', 'horta'].includes(k)).concat(['vizinho0', 'vizinho1', 'vizinho2', 'vizinho3'], Array.from({ length: J.vila.casas }, (_, k) => 'lar' + k)).filter(inteira);
const premioAtaque = () => 14 + 6 * J.fechadas;
/* Ele está numa fenda: a fortaleza tem de se aguentar sozinha. Compara-se a defesa com o ataque */
function ataqueLonge(l) {
  const V = J.vila, d = defesaL(l), a = forcaAtq(), r = d / a, lista = baralha(ardemV()), n = Math.min(r >= 1 ? 0 : r > 0.72 ? 1 : r > 0.4 ? 2 : 3, lista.length), queimou = lista.slice(0, n); for (const k of queimou) V.danos[k] = 1;
  if (J.obras.muralha) V.lados[l].v = Math.max(r >= 1 ? 0.3 : 0, V.lados[l].v - (r >= 1.5 ? 0.12 : r >= 1 ? 0.25 : 0.55)); const pr = n ? 0 : premioAtaque(), foi = n ? Math.floor(V.cofre * 0.3) : 0; V.cofre += pr - foi; maisAlegria(n ? -7 * n : 6); V.nAt++;
  V.ult = { l, d, a, queimou, pr, foi }; marcaAtaque(); return V.ult;
}

/* A cada segundo, esteja ele onde estiver */
function relogioVila() {
  const V = J.vila; if (!V.aberta || !M) return; const T = V.T; if (M.raide) { for (const k in T) T[k]++; return; } if (!T.dia) T.dia = J.tempo + DIA; let v = 0;
  while (J.tempo >= T.dia && v++ < 40) { T.dia += DIA * (M.i >= 0 ? 2 : 1); diaVila(); }
  trabalhaV(); relogioAtaque();
}

/* ---------- Cuidar de uma pessoa: pedidos que aparecem por cima da cabeça ---------- */
const PEDIDOS = ['comida', 'comida', 'agua', 'doente', 'pergunta', 'pergunta'];
function atende(t, x) {                                              // o que muda quando ele ajuda alguém. Devolve as moedas ganhas
  const V = J.vila; V.cuidou++; let m = 3 + Math.floor(J.fechadas / 2); if (t === 'comida') { J.bens[x]--; V.comida = Math.min(100, V.comida + 4); m += BENS[x].preco; } else if (t === 'agua') J.cantil--; else if (t === 'doente') V.doentes = Math.max(0, V.doentes - 1); else if (t === 'pergunta') m += 3;
  maisAlegria(6); J.moedas += m; conta1('cuida', '', 1); return m;
}
const custoFesta = () => 20 + 2 * J.vila.povo, comidaFesta = () => 4 + Math.ceil(J.vila.povo / 3);
const podeFesta = () => J.tempo - (J.vila.festa || -999) > 180;
function fazFesta() { J.moedas -= custoFesta(); tiraComida(comidaFesta()); J.vila.festa = J.tempo; J.vila.comida = 100; maisAlegria(50); conta1('festa', '', 1); diz('festa', {}); }

/* ---------- Missões novas ---------- */
Object.assign(MISSOES, {
  campo: { de: 'avo', nome: 'Mãos para o campo', alvo: ['trabV', '', 2], quando: () => J.vila.aberta && estadoM('horta') === 2, moedas: 40 },
  lar: { de: 'mestra', nome: 'Uma casa para todos', alvo: ['casas', '', 1], quando: () => J.vila.aberta && J.raides >= 1, moedas: 35 },
  torres: { de: 'guarda', nome: 'Os quatro lados', alvo: ['torres', '', 4], quando: () => J.vila.aberta && J.raides >= 1 && estadoM('soldados') === 2, moedas: 60 },
  cuida: { de: 'menina', nome: 'Cuidar de quem precisa', alvo: ['cuida', '', 5], quando: () => J.vila.aberta && J.fechadas >= 2 && estadoM('desenho') === 2, moedas: 45 },
  festa: { de: 'padeiro', nome: 'Uma festa na aldeia', alvo: ['festa', '', 1], quando: () => J.vila.aberta && J.fechadas >= 3 && J.trab.padeiro, moedas: 50 },
});
/* Missões que se medem pelo que já há na aldeia, e não por uma contagem */
const DERIVA = { casas: () => J.vila.casas, trabV: () => quantosTrabV(), torres: () => ladosGuardados() };
const avisaM = t => { for (const id of ativas()) if (MISSOES[id].alvo[0] === t) diz('missao', { id }); };

/* ---------- O nome da aldeia: escolhe-o quem joga. Estas são só ideias ---------- */
const NOMES_VILA = ['Nova Aurora', 'Terra Forte', 'Vale do Dragão', 'Mulemba', 'Sol Nascente', 'Pedra Alta', 'Imbondeiro', 'Porto Luar', 'Monte Estrela', 'Boa Esperança', 'Palanca Real', 'Rio Claro', 'Ninho do Dragão', 'Flor do Cuanza', 'Vila Coragem', 'Serra Azul'];
const nomeVila = () => J.vila.nome || 'a aldeia';

/* ---------- O que se guarda ---------- */
const novaVila = () => ({
  nome: '', aberta: 0, povo: 7, casas: 0, poco: 0, jardim: 0, comida: 70, alegria: 45, doentes: 0, cofre: 0, cresce: 0, triste: 0, vendas: 0, cuidou: 0, festa: 0, trabs: {}, semente: 'milho', T: {}, danos: {}, arr: null, arrN: 0,
  lados: { N: { v: 1, a: 0 }, L: { v: 1, a: 0 }, S: { v: 1, a: 0 }, O: { v: 1, a: 0 } }, proxAt: 0, ladoAt: 'S', avisou: 0, nAt: 0, ult: null,
});
{ const base1 = novoLuis; novoLuis = () => Object.assign(base1(), { vila: novaVila() }); J = novoLuis(); }
/* Um jogo guardado antes de haver povo e fortaleza: a muralha que ele já pagou passa a dar a volta à aldeia toda */
function poeVila(j, s) {
  const n = novaVila(); if (s.vila) { j.vila = Object.assign(n, s.vila, { lados: Object.assign(n.lados, s.vila.lados) }); return j; }
  const f = j.fechadas || 0; n.povo = f ? 8 : 7; if ((j.obras.muralha || 0) > 1) for (const l of NOMES_L) n.lados[l].a = 1; j.vila = n; for (const c of j.horta || []) if (c) c.u = c.p; return j;
}
