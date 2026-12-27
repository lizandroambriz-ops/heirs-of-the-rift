/* =====================================================================
   PASSAR O JOGO: levar um jogo guardado para outro aparelho, sem conta nem
   internet. O jogo vira um código (HF1.…) que se copia, se manda por
   mensagem e se cola do outro lado. Nada sai daqui sozinho.
   - O que vai: o jogo guardado, o recorde e o tempo de luta.
   - Quem traz um jogo não perde o que já lá estava: vai para «Outros jogos».
   - Sem o Claude não há salas: «Cada um no seu» deixa de aparecer.
   ===================================================================== */
import { guardaAntes } from './nuvem3.js';

const el = id => document.getElementById(id), W3 = window, OUTRAS = [CHAVE_REC, 'herdeiros-3d-luz'], MAX = 4e5;
const volta64 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const passa = async (dados, T, limite) => { const c = new Blob([dados]).stream().pipeThrough(T).getReader(), l = []; let n = 0; for (;;) { const { done, value } = await c.read(); if (done) break; n += value.length; if (n > limite) { c.cancel(); throw new Error('grande'); } l.push(value); } return new Uint8Array(await new Blob(l).arrayBuffer()); };
/* um código com letras trocadas ou cortado não pode passar por bom */
const conta = b => { let a = 0x811c9dc5; for (const x of b) a = Math.imul(a ^ x, 0x01000193); return (a >>> 0).toString(36); };
export async function fazCodigo() {
  const s = leCaixa(CHAVE); if (!valido(s)) return ''; const o = { s }; for (const k of OUTRAS) { const v = leCaixa(k); if (v !== null && v !== undefined) o[k] = v; }
  const b = await passa(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream('deflate-raw'), 1e7); return `HF1.${conta(b)}.${volta64(b)}`;
}
export async function leCodigo(t) {
  const m = /HF1\.([0-9a-z]+)\.([\w-]+)/.exec(String(t).replace(/\s+/g, '')); if (!m || m[2].length > MAX) return null;
  try { const b = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); if (conta(b) !== m[1]) return null; const o = JSON.parse(new TextDecoder().decode(await passa(b, new DecompressionStream('deflate-raw'), 5e6))); return valido(o.s) ? o : null; } catch (x) { return null; }
}
function usa(o) { const a = leCaixa(CHAVE); if (valido(a)) guardaAntes(a); poeCaixa(CHAVE, o.s); for (const k of OUTRAS) if (o[k] !== undefined) poeCaixa(k, o[k]); }
const copia = async cx => { try { await navigator.clipboard.writeText(cx.value); return true; } catch (x) { cx.focus(); cx.select(); try { return document.execCommand('copy'); } catch (y) { return false; } } };

export async function cartaPassa(volta = () => {}) {
  if (!W3.CompressionStream) { abre({ titulo: 'Mudar de aparelho', corpo: '<p>Este aparelho é antigo de mais para fazer isto.</p>', botoes: [['Voltar', () => { fecha(); volta(); }]] }); return; }
  const cod = await fazCodigo(), bts = []; if (cod) bts.push(['Copiar o código', async () => { const ok = await copia(el('pCod')); el('pDiz').textContent = ok ? 'Já está copiado!' : 'Carrega no código e copia-o.'; Som.toca('chave'); }]);
  bts.push(['Trazer um jogo', () => { fecha(); cartaTraz(volta); }, 'outro meio'], ['Voltar', () => { fecha(); volta(); }, 'outro meio']);
  abre({ titulo: 'Mudar de aparelho', semFoco: true, fixo: true, corpo: cod ? '<p>Este código é o teu jogo. Copia-o e cola-o no outro aparelho.</p><textarea id="pCod" class="cod9" readonly rows="4" spellcheck="false" aria-label="Código"></textarea><p id="pDiz" role="status"></p>' : '<p>Aqui ainda não há nenhum jogo guardado. Podes trazer um de outro aparelho.</p>', botoes: bts }); if (cod) el('pCod').value = cod;
}
function cartaTraz(volta) {
  abre({ titulo: 'Trazer um jogo', semFoco: true, fixo: true, corpo: '<p>Cola aqui o código do outro aparelho.</p><textarea id="pCod" class="cod9" rows="4" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Código"></textarea><p id="pDiz" role="status"></p>', botoes: [['Trazer', async () => {
    const o = await leCodigo(el('pCod').value); if (!o) { el('pDiz').textContent = 'Este código não está certo. Copia-o outra vez, do princípio ao fim.'; Som.toca('nao'); return; }
    usa(o); fecha(); vaiCapa(); Som.toca('evolui'); const nome = String(o.s.nome || '').replace(/[<>&"]/g, '').slice(0, 24); abre({ titulo: 'O jogo já cá está!', corpo: `<p>${nome ? `<b class="ouroT">${nome}</b><br>` : ''}Carrega em Continuar para jogar.</p>`, botoes: [['Boa!', () => fecha()]] });
  }], ['Voltar', () => { fecha(); cartaPassa(volta); }, 'outro']] });
}
W3.PASSA3 = { fazCodigo, leCodigo, cartaPassa };

/* jogar em dois aparelhos só existe dentro do Claude */
{ const c0 = cartaDois; cartaDois = a => { const sem = !(W3.claude && W3.claude.use); document.documentElement.classList.toggle('semsala', sem); if (sem) conf2().onde = 'aqui'; c0(a); }; }

if (!W3.TEXTOS3) W3.TEXTOS3 = []; W3.TEXTOS3.push(...['Mudar de aparelho', 'Este aparelho é antigo de mais para fazer isto.', 'Voltar', 'Copiar o código', 'Já está copiado!', 'Carrega no código e copia-o.', 'Trazer um jogo', 'Este código é o teu jogo. Copia-o e cola-o no outro aparelho.', 'Aqui ainda não há nenhum jogo guardado. Podes trazer um de outro aparelho.', 'Cola aqui o código do outro aparelho.', 'Trazer', 'Este código não está certo. Copia-o outra vez, do princípio ao fim.', 'O jogo já cá está!', 'Carrega em Continuar para jogar.', 'Boa!'].map(t => [t, '']));
