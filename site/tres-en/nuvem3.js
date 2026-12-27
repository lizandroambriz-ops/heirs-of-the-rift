/* =====================================================================
   NUVEM: uma cópia de cada jogo na conta de quem joga, que mais ninguém
   vê. Assim a aventura não se perde se o navegador limpar a memória, e
   pode continuar noutro aparelho. Sem conta ou sem rede joga-se na mesma:
   fica só a cópia deste aparelho, como no jogo 2D.
   Cada jogo tem o seu lugar (id3): dois meninos na mesma conta nunca
   apagam o jogo um do outro.
   ===================================================================== */
const N = { col: null, lido: false, la: new Map(), ocupada: false, fila: null, quando: 0, ultimo: '' }, el = id => document.getElementById(id), espera = ms => new Promise(r => setTimeout(r, ms));
/* o que conta para saber se há novidades: tudo menos o relógio */
const resumo = t => t.replace(/"tempo":[\d.]+/, '');
const novoId = () => 'j' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const abreFicha = v => { try { const s = JSON.parse(v.jogo); return valido(s) ? s : null; } catch (x) { return null; } };

export async function abreConta() {
  try {
    const c = window.claude; if (!c || !c.use) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const col = db.collection(`data/users/${id}/jogos3d/lista`); let s = null;
    for (let v = 0; v < 4; v++) { s = await col.get(); if (!(s.metadata && s.metadata.fromCache)) break; await espera(2500); } if (s.metadata && s.metadata.fromCache) return;
    for (const d of s.docs) { const v = d.data(); if (v && typeof v.jogo === 'string') N.la.set(d.id, { ...v }); } N.col = col; N.lido = true; naCapa(); if (N.fila) escreve();
  } catch (x) { /* fica só a cópia deste aparelho */ }
}
/* Os jogos de antes que ficam só neste aparelho: quando se começa outro, o que lá estava não se perde */
const CHAVE_O = 'herdeiros-3d-outros', daqui = () => { const l = leCaixa(CHAVE_O); return Array.isArray(l) ? l.filter(v => v && v.id && abreFicha(v)) : []; };
const fichaDe3 = s => { const J0 = J; let nivel = 0; try { J = s; nivel = meuNivel(); } catch (x) { nivel = 0; } finally { J = J0; } return { id: s.id3, v: 1, nome: String(s.nome || '').slice(0, 24), aldeia: String((s.vila && s.vila.nome) || '').slice(0, 24), nivel, tempo: Math.round(s.tempo || 0), quando: Date.now(), jogo: JSON.stringify(s) }; };
export function guardaAntes(s) { if (!s || (s.tempo || 0) < 20) return; if (!s.id3) s.id3 = novoId(); marca(s); escreve(); poeCaixa(CHAVE_O, [fichaDe3(s), ...daqui().filter(v => v.id !== s.id3)].slice(0, 5)); }
const juntos = s => { const m = new Map(); for (const v of daqui()) m.set(v.id, v); for (const [id, v] of N.la) { const q = m.get(id); if (!q || (v.tempo || 0) >= (q.tempo || 0)) m.set(id, { id, ...v }); } return [...m.values()].filter(v => (!s || v.id !== s.id3) && abreFicha(v)).sort((a, b) => (b.quando || 0) - (a.quando || 0)); };
const poeOutros = s => { const l = juntos(s); el('bConta').hidden = !l.length; el('bConta').onclick = () => cartaConta(l); };
/* Na capa: se a conta tem este jogo mais adiantado (ou se aqui não há nenhum), é esse que continua */
function naCapa() {
  if (!N.lido || estado !== 'capa') return; let s = leCaixa(CHAVE); if (!valido(s)) s = null; const l = [...N.la].map(([id, v]) => ({ id, ...v })).sort((a, b) => (b.quando || 0) - (a.quando || 0)); let adota = null; if (!s) adota = l.find(v => abreFicha(v)); else if (s.id3) { const v = l.find(q => q.id === s.id3); if (v && v.tempo > (s.tempo || 0) + 5) adota = v; }
  if (adota) { const j = abreFicha(adota); if (j) { j.id3 = adota.id; poeCaixa(CHAVE, j); s = j; mostraCapa(j); } } else if (s && (s.tempo || 0) > 60) marca(s);
  poeOutros(s);
}
function mostraCapa(s) { poeCapa(s); el('bComeca').textContent = 'Continue'; el('bDeNovo').hidden = false; }
const haQuanto = q => { const m = Math.max(0, (Date.now() - q) / 60000); return m < 60 ? 'just now' : m < 60 * 24 ? `${Math.round(m / 60)} h ago` : m < 60 * 48 ? 'yesterday' : `${Math.round(m / 60 / 24)} days ago`; };
function cartaConta(l) {
  Som.toca('toque'); const tx = v => String(v || '').replace(/[<>&"]/g, '').slice(0, 24); abre({ titulo: 'Other games', corpo: '<p>These games are saved. Which one do you want to continue?</p><p>The one you\'re playing now is saved too.</p>', botoes: [...l.slice(0, 4).map(v => [`${tx(v.nome) || 'No name'}${v.aldeia ? ', from ' + tx(v.aldeia) : ''} · level ${v.nivel | 0} · ${haQuanto(v.quando || 0)}`, () => { const j = abreFicha(v); if (!j) return; const s = leCaixa(CHAVE); if (valido(s) && s.id3 !== v.id) guardaAntes(s); j.id3 = v.id; poeCaixa(CHAVE, j); fecha(); vaiCapa(); }]), ['Back', fecha, 'outro']] });
}
/* ---------- Guardar ---------- */
function marca(s) { if (!s.id3) s.id3 = novoId(); const v = N.la.get(s.id3), jogo = JSON.stringify(s); if (v && resumo(v.jogo) === resumo(jogo)) return; let nivel = 0; try { nivel = s === J ? meuNivel() : (v && v.nivel) || 0; } catch (x) { nivel = 0; } N.fila = { id: s.id3, d: { v: 1, nome: String(s.nome || '').slice(0, 24), aldeia: String((s.vila && s.vila.nome) || '').slice(0, 24), nivel, tempo: Math.round(s.tempo || 0), quando: Date.now(), jogo } }; }
/* Um pedido de cada vez, e só quando há mesmo novidades */
async function escreve() {
  if (!N.col || N.ocupada || !N.fila) return; const q = N.fila; N.fila = null; N.ocupada = true;
  try { await N.col.doc(q.id).set(q.d); N.la.set(q.id, q.d); N.quando = Date.now(); }
  catch (x) { N.quando = Date.now(); if (x && x.code && x.code !== 'unavailable' && x.code !== 'resource_exhausted') N.col = null; else N.fila = N.fila || q; } finally { N.ocupada = false; }
}
export function ligaConta() {
  const guarda0 = guarda; guarda = () => { if (!DOIS && J && !J.id3) J.id3 = novoId(); guarda0(); if (DOIS || !J || !J.feitos || !J.feitos.chegada || (J.tempo || 0) < 60) return; marca(J); if (Date.now() - N.quando > 25000) escreve(); };
  const vaiCapa0 = vaiCapa; vaiCapa = () => { vaiCapa0(); { const s = leCaixa(CHAVE); poeOutros(valido(s) ? s : null); } naCapa(); escreve(); };
  const comeca0 = comecaNovo; comecaNovo = () => { const s = leCaixa(CHAVE); if (valido(s)) guardaAntes(s); comeca0(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) escreve(); }); setInterval(() => { if (N.fila && Date.now() - N.quando > 25000) escreve(); }, 10000); abreConta();
}
export const conta3 = N;
