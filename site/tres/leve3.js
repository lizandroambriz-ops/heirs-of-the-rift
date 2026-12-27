/* =====================================================================
   O ECRÃ LEVE (veio da versão 15 do 2D): sem perigo por perto, os botões
   redondos ficam quase transparentes, para se ver o mundo. Voltam logo com
   um inimigo a chegar, com pouca vida, com uma dica à vista ou com um toque.
   A espada e o salto ficam sempre bem à vista. Quem ainda tem menos de seis
   vitórias vê sempre tudo.
   ===================================================================== */
let toque = -9, sossego = 0; const el = id => document.getElementById(id);
addEventListener('pointerdown', ev => { if (ev.target.closest && ev.target.closest('.acoes')) toque = relogio; }, true); addEventListener('keydown', () => { toque = relogio; }, true);
function perigo() {
  const L = M.luis; if (L.golpe || L.esq || segura) toque = relogio;
  return !J.feitos.treino || J.vitorias < 6 || !!(M.chefe || M.desafio || M.raide || M.peleja || M.anel || M.cela || M.pista || M.parado || M.ataque9 || apresenta) || L.dragao > 0 || L.vida < vidaMax() * 0.6 || dicaT > 0 || (window.LUZ3 && LUZ3.LUZ.f) || relogio - toque < 2.6 || M.monstros.some(m => !m.dorme && Math.hypot(m.x - L.x, m.y - L.y) < 350) || M.tiros.some(b => !b.bem);
}
const p0 = painel; painel = () => { p0(); const h = el('hud').classList; if (!M || estado !== 'jogo') { sossego = 0; h.remove('leve'); return; } sossego = perigo() ? 0 : sossego + 1 / 60; const leve = sossego > 0.9; if (h.contains('leve') !== leve) h.toggle('leve', leve); };
window.LEVE3 = { perigo, get sossego() { return sossego; } };
