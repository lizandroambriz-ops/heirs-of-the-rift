/* =====================================================================
   PRINCIPAL: liga o jogo (as regras, a história e os cartões, que são os
   do 2D) ao mundo em 3D. Troca-se quem desenha; o que acontece é igual.
   ===================================================================== */
import { T, G, TAU, lim } from './base.js';
import { fazMotor, tamanho, ECRA, CAM, vigiaRitmo, rodaCam, noChao } from './motor3.js';
import { U } from './chao.js';
import { FX, faiscas3, anel3, letreiro3, raiz } from './efeitos3.js';
import { fazVista, novoMundo, desenhaMundo3, escondeMundo, V } from './vista.js';
import { setas3 } from './sobre.js';
import { heroiFazPoder } from './vivos.js';
import { SALTO, passaMolas } from './salto3.js';
import './aldeia3.js';
import './lugares3.js';
import './multidao3.js';
import './dois3.js';
import './ultimos3.js';
import { troca, ligaEstudio } from './estudio3.js';
import { ligaConta } from './nuvem3.js';
import './praca3.js';
import './comeco3.js';
import './opcoes3.js';
import './passa3.js';
import { capa3 } from './capa3.js';
import { passaPeso } from './peso3.js';
import { passaSom } from './som3.js';
import { passaCena } from './cena3.js';
import { vigiaMuro } from './muralha3.js';
import './cinema3.js';
import './cenas3.js';
import './saga3.js';
import './magias3.js';
import './arsenal3.js';
import './ritmo3.js';
import './medida3.js';
import { passaAcao } from './acao3.js';
import { passaLuz } from './luz3.js';
import { passaResp } from './pergunta3.js';
import { passaAjuda } from './ajuda3.js';
import './desenhos3.js';
import './dia3.js';
import './leve3.js';
import './vida3.js';
import './estrada3.js';
import { vigiaJornada } from './jornada3.js';
import { passaBilhete } from './licoes3.js';
import { passaLuta } from './luta3.js';
import { passaMemoria } from './memoria3.js';
import { passaFogo } from './fogueira3.js';
import { passaCascas } from './cascas3.js';
import './licoes31.js';
import { passaLivro3 } from './livro3.js';
import './cenas31.js';
import { vigiaEspada } from './espada3.js';
import { VOO, descola, passoVoo, desenhaVoo, toqueVoo, podeVoar, aterra, PILOTO } from './voo3.js';

const W3 = window, el = id => document.getElementById(id); W3.CAPA3 = capa3;
fazMotor(el('mundo3')); fazVista();
/* ---------- Ecrã ---------- */
const medir0 = medir; medir = () => { medir0(); tamanho(); }; removeEventListener('resize', medir0); addEventListener('resize', medir);
/* ---------- Mundo ---------- */
const enfeita0 = enfeita; enfeita = () => { enfeita0(); novoMundo(); }; desenhaMundo = dt => { passaSom(dt || 0); if (estado === 'voo') desenhaVoo(dt); else desenhaMundo3(dt); }; W3.SETAS3 = setas3;
/* ---------- Efeitos: com as palavras do 2D, na altura certa ---------- */
const noMundo = () => (estado === 'jogo' && !!M) || estado === 'dois'; const faiscas0 = faiscas, anel0 = anel, letreiro0 = letreiro, enf0 = enf;
faiscas = (x, y, n, c, v, tam) => (noMundo() ? faiscas3(x, y, n, c, v, tam) : faiscas0(x, y, n, c, v, tam)); anel = (x, y, r1, cor, vida, w) => (noMundo() ? anel3(x, y, r1, cor, vida, w) : anel0(x, y, r1, cor, vida, w)); letreiro = (txt, x, y, cor, tam, vida) => (noMundo() ? letreiro3(txt, x, y, cor, tam, vida) : letreiro0(txt, x, y, cor, tam, vida));
const poder0 = REACOES.poder; REACOES.poder = q => { heroiFazPoder(); poder0(q); };
/* ---------- Comandos: o manche anda para onde se vê, não para o norte ---------- */
const comando0 = comando; comando = () => { const c = comando0(); if (estado !== 'jogo' || !M || (!c.x && !c.y)) return c; const q = CAM.yaw, s = Math.sin(q), k = Math.cos(q); return { ...c, x: c.x * k + c.y * s, y: -c.x * s + c.y * k }; };
const olho = { id: null, x: 0, y: 0 };
W3.TOQUE3 = (tipo, ev) => {
  if (estado === 'voo') return toqueVoo(tipo, ev);
  if (tipo === 'baixo') {
    if (conversa || estado !== 'jogo' || !M) return false; if (ev.pointerType === 'mouse') { if (ev.button !== 0) { olho.id = ev.pointerId; olho.x = ev.clientX; olho.y = ev.clientY; try { tela.setPointerCapture(ev.pointerId); } catch (x) { /* nem todos deixam */ } return true; } ataque(true); const L = M && M.luis, p = L && noChao(ev.clientX, ev.clientY, FX.H(L.x, L.y) + 0.5); if (p && (!L.golpe || L.golpe.t < 0.03)) { const x = p.x / U - L.x, y = p.z / U - L.y, n = Math.hypot(x, y) || 1; L.dx = x / n; L.dy = y / n; if (Math.abs(L.dx) > 0.1) L.vira = L.dx < 0 ? -1 : 1; } return true; }
    if (olho.id === null && (ev.clientX > ECRA.W * 0.5 || manche.id !== null)) { olho.id = ev.pointerId; olho.x = ev.clientX; olho.y = ev.clientY; try { tela.setPointerCapture(ev.pointerId); } catch (x) { /* nem todos deixam */ } return true; } return false;
  }
  if (ev.pointerId !== olho.id) return false; if (tipo === 'move') { rodaCam((ev.clientX - olho.x) * 0.0062, (ev.clientY - olho.y) * 0.0042); olho.x = ev.clientX; olho.y = ev.clientY; return true; } olho.id = null; return true;
};
/* z e x rodam a câmara no computador */
const roda = {}; addEventListener('keydown', ev => { roda[ev.key.toLowerCase()] = 1; }); addEventListener('keyup', ev => { roda[ev.key.toLowerCase()] = 0; });
/* Uma vez só, quando está tudo calmo na aldeia, diz-se como se olha à volta */
let calmo = 0; const ensinaOlhar = dt => { if (!J || !J.feitos || J.feitos.olha3 || estado !== 'jogo' || !M) return; if (CAM.livre > 0) { J.feitos.olha3 = 1; return; } if (M.i >= 0 || M.parado || conversa || M.raide || !J.feitos.treino || el('dica').classList.contains('ve')) { calmo = 0; return; } calmo += dt; if (calmo > 4) { J.feitos.olha3 = 1; dica(dedo ? 'Arrasta o dedo no lado direito para olhares à volta!' : 'Arrasta com o botão direito do rato para olhares à volta!', 5); } };
/* O começo de um capítulo pode perder-se, se nesse instante se estiver noutra coisa (num treino, por exemplo). Na aldeia, com tudo calmo, volta-se a tentar */
const COMECOS = [5, 9, 11, 16, 18, 19]; let paz = 0; const lembraCap = dt => { if (estado !== 'jogo' || !M || !J || !J.livro || M.i >= 0 || M.lugar || M.academia || M.parado || M.raide || conversa || enigma || !el('fundo').hidden) { paz = 0; return; } paz += dt; if (paz < 12) return; paz = 0; const n = capJoga(), c = capV(); if (((COMECOS.includes(n) && !J.feitos['cap' + n + 'v']) || (n > 20 && !J.feitos['tit' + n])) && c.novidades) c.novidades(); };
const avanca0 = avanca; avanca = dt => { if (!(dt >= 0)) dt = 0; if (estado === 'voo') { avanca0(dt); passoVoo(dt); vigiaRitmo(dt); return; } if (estado === 'jogo' && (roda.z || roda.x)) rodaCam((roda.z ? -1 : 1) * dt * 2.2, 0); avanca0(passaPeso(dt)); passaMolas(dt); passaAcao(dt); passaLuz(dt); passaResp(dt); passaAjuda(dt); passaCena(dt); vigiaMuro(dt); vigiaJornada(dt); passaBilhete(dt); passaLuta(dt); passaMemoria(dt); passaFogo(dt); passaCascas(dt); passaLivro3(dt); vigiaEspada(); ensinaOlhar(dt); lembraCap(dt); vigiaRitmo(dt); };
/* ---------- Voar: um botão na aldeia, para quem já se transforma em dragão ---------- */
const bVoar = document.createElement('button'); bVoar.id = 'bVoar'; bVoar.hidden = true; bVoar.setAttribute('aria-label', 'Voar'); bVoar.innerHTML = '<canvas width="132" height="132"></canvas>Voar'; el('hud').insertBefore(bVoar, el('chefe')); bVoar.onclick = () => { if (podeVoar()) { bVoar.classList.add('visto'); descola(); } };
const painel0 = painel; let bvCor = ''; painel = () => { painel0(); const v = podeVoar() || (!bVoar.hidden && M && M.i < 0 && !M.raide && !M.academia && !M.lugar && !!M.parado && J.poderes.includes('dragao')); if (bVoar.hidden === v) bVoar.hidden = !v; if (v && bvCor !== J.corD) { bvCor = J.corD; pintaEm(bVoar.querySelector('canvas'), () => iconePoderE('dragao'), 1.85, 66, 66); } if (v && J.voo3 && J.voo3.m && !bVoar.classList.contains('visto')) bVoar.classList.add('visto'); };
addEventListener('keydown', ev => { if ((ev.key === 'h' || ev.key === 'H') && !ev.repeat && podeVoar()) descola(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && estado === 'voo' && (!VOO.fase || VOO.fase === 'gruta')) el('vPausa').click(); }); Object.assign(W3, { VOO3: VOO, VOAR3: descola, ATERRA3: aterra, PILOTO3: PILOTO });
/* ---------- As personagens dos cartões, das conversas e da história também são em 3D ---------- */
troca('luis', luis, w => { luis = w; }); troca('pessoa', pessoa, w => { pessoa = w; }); troca('pessoaNova', pessoaNova, w => { pessoaNova = w; }); troca('darian', darian, w => { darian = w; }); troca('mira', mira, w => { mira = w; }); troca('campeao', campeao, w => { campeao = w; }); troca('azrakh', azrakh, w => { azrakh = w; }); troca('dragaoG', dragaoG, w => { dragaoG = w; }); troca('dragao', dragao, w => { dragao = w; }); troca('elemental', elemental, w => { elemental = w; }); troca('bandido', bandido, w => { bandido = w; }); troca('barao', barao, w => { barao = w; }); troca('bonecoPau', bonecoPau, w => { bonecoPau = w; });
troca('espiao', espiao, w => { espiao = w; }); troca('vigia', vigia, w => { vigia = w; }); troca('malakar', malakar, w => { malakar = w; }); troca('cavaleiroN', cavaleiroN, w => { cavaleiroN = w; }); troca('guardiaoP', guardiaoP, w => { guardiaoP = w; }); troca('bicho100', bicho100, w => { bicho100 = w; }); troca('besta', besta, w => { besta = w; }); troca('baraoS', baraoS, w => { baraoS = w; }); troca('sombraM', sombraM, w => { sombraM = w; }); troca('sombraG', sombraG, w => { sombraG = w; });
for (const k of ['gosma', 'cogumelo', 'javali', 'tronco', 'cristal', 'morcego', 'yeti', 'mamute', 'brasa', 'raposa', 'diabrete', 'golem', 'olho', 'espectro', 'cavaleiro', 'devorador', 'machadao', 'flecha', 'polvora', 'caranguejo', 'alforreca', 'tubarao', 'barbatana', 'kraken', 'centelha', 'aguia', 'armadura', 'trovoada', 'tita']) troca(k, BICHOS[k], () => {});
ligaEstudio();
ligaConta();
G.pronto = 1; medir(); el('espera').hidden = true; W3.PRONTO3 = 1; COMECA3(); if (W3.SEGUE9) W3.SEGUE9();
export { U, T, TAU, lim, raiz, SALTO, V, escondeMundo };
