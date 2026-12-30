/* =====================================================================
   COMEÇO: a capa em 3D e o «Já conheço a história»: escolhe-se um dos 20
   capítulos e começa-se logo a voar, com um herói forte e já dragão. Os
   heróis de cada capítulo estão em capitulos3.json (jogos verdadeiros,
   guardados no começo de cada capítulo pelos robôs dos testes).
   ===================================================================== */
import { guardaAntes } from './nuvem3.js';
import { descola, VOO, universo9 } from './voo3.js';
import { pedeIdade } from './medida3.js';
import { PRIMEIRO, LIVRO2, poeNaSaga } from './saga3.js';

const el = id => document.getElementById(id); let FEITOS = null;
const busca = async () => { if (!FEITOS) { const r = await fetch('tres/capitulos3.json'); if (!r.ok) throw new Error('capitulos'); FEITOS = await r.json(); } return FEITOS; };
export const PARTES = ['Aprendiz', 'Guerreiro', 'Elite', 'Campeão', 'Herdeiro'];
/* o cartão dos 20 capítulos */
export function cartaSei() {
  Som.toca('toque'); busca().catch(() => {}); let g9 = ''; for (let c = 0; c < 5; c++) { let l = ''; for (let n = c * 4 + 1; n < c * 4 + 5; n++) l += `<button data-n="${n}"><b>${n}</b><span>${CAPITULOS[n]}</span><i></i></button>`; g9 += `<p class="mTit2">${typeof NOMES_CAT !== 'undefined' ? NOMES_CAT[c] : PARTES[c]}</p><div class="livroL">${l}</div>`; }
  g9 += `<p class="mTit2">A Vingança do Conde</p><div class="livroL">${LIVRO2.map((C, k) => `<button data-n="${PRIMEIRO + k}"><b>${PRIMEIRO + k}</b><span>${C.nome}</span><i></i></button>`).join('')}</div>`;
  abre({ titulo: 'Onde queres começar?', semFoco: true, fixo: true, corpo: `<p>Escolhe um capítulo. O teu herói já é forte e já se transforma em <b>dragão</b>. Começas a voar!</p>${g9}`, botoes: [['Voltar', fecha, 'outro']] }); el('cartao').classList.add('sei');
  for (const b of el('cartao').querySelectorAll('.livroL button')) b.onclick = () => { Som.toca('toque'); escolheCap(+b.dataset.n); };
}
async function escolheCap(n) {
  let l; try { l = await busca(); } catch (x) { abre({ titulo: 'Sem internet?', corpo: '<p>Não consegui ir buscar este capítulo. Vê se há internet e tenta outra vez.</p>', botoes: [['Tentar outra vez', () => escolheCap(n)], ['Voltar', fecha, 'outro']] }); return; }
  fecha(); const s = leCaixa(CHAVE), antes = valido(s) ? s : null, h = antes && antes.heroi, nome = antes && antes.nome; if (antes) guardaAntes(antes);
  abreJogo(JSON.parse(JSON.stringify(l[Math.min(n, 20) - 1]))); J.livro = 20; if (n >= PRIMEIRO) poeNaSaga(n); J.id3 = undefined; delete J.id3; J.heroi = h ? { p: h.p, c: h.c, f: '' } : null; J.nome = nome || ''; if (!J.espada) J.espada = { ...ESPADA_DO_PAI };
  /* o tamanho das perguntas passa do jogo de antes para este */ delete J.idade3; delete J.med3; if (antes && antes.idade3 !== undefined) { J.idade3 = antes.idade3; J.med3 = antes.med3 ? JSON.parse(JSON.stringify(antes.med3)) : {}; }
  pedeIdade(() => { vaiHeroi(() => comecaAVoar(n)); el('heTitulo').textContent = 'Quem vai voar?'; el('heVai').textContent = 'Começar a voar!'; });
}
/* a aldeia fica pronta, ele chega pelo ar, e a história do capítulo começa quando aterrar */
export function comecaAVoar(n) {
  if (!J.poderes.includes('dragao')) J.poderes.push('dragao'); J.feitos.escama = 1; J.pocoes = Math.max(J.pocoes, 3); { const m = n < 5 ? 2 : n < 8 ? 3 : n < 11 ? 4 : 5; if (J.obras.muralha < m) { J.obras.muralha = m; for (const l of NOMES_L) { J.vila.lados[l].v = 1; J.vila.lados[l].a = Math.max(1, J.vila.lados[l].a); } } } criarVila(); enfeita(); estado = 'jogo'; mostra('hud'); clareia(1, '#ffffff'); calaDica(); guardaSe(); VOO.primeira = () => { if (estado === 'jogo' && M && M.i < 0 && !M.parado) { tituloCap(capJoga() || n); setTimeout(() => { if (estado === 'jogo' && M && M.i < 0 && !M.parado && !conversa) escolhePoderes(novidades); }, 1500); } }; descola('mar');
}
{
  const b = document.createElement('button'); b.id = 'bSei'; b.className = 'bt'; b.innerHTML = '<b>Já conheço a história</b><span>Escolhe o capítulo e começa a voar</span>'; const l = document.createElement('div'); l.className = 'linha'; l.append(b); el('capa').querySelector('.dupla').after(l); b.onclick = () => { Som.arranca(); perguntaVoz(cartaSei); }; window.SEI3 = cartaSei;
  el('fundo').addEventListener('click', () => { if (el('fundo').hidden) el('cartao').classList.remove('sei'); });
}
void universo9;
