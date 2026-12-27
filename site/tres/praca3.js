/* =====================================================================
   PRAÇA: dois aparelhos a jogar um com o outro. O 2D abre uma sala com
   nome para cada par; nem todas as contas as podem abrir. Aqui os dois
   ficam na praça onde se encontraram, e cada par só ouve o que tem o seu
   código. Para o resto do jogo é uma sala como as outras.
   ===================================================================== */
export function praca(rm, sal) {
  let meu = {}, foi = false; const larga = new Set(), de = p => p.presence && p.presence.jg && p.presence.jg.s === sal && p.presence.jg.d && typeof p.presence.jg.d === 'object' ? p.presence.jg.d : null;
  const peers = () => (foi ? [] : rm.peers().map(p => (p.sameTab ? { ...p, presence: meu } : de(p) && { ...p, presence: de(p) })).filter(Boolean)), sala = {
    name: sal, connected: () => !foi && rm.connected(), peers, onPeers(f, erro) { const l = rm.onPeers(() => { if (!foi) f({ peers: peers(), joined: [], left: [], updated: [] }); }, erro), q = () => { larga.delete(q); l(); }; larga.add(q); return q; },
    async presence(p) { if (foi) return undefined; const n = { ...meu }; for (const k in p) if (p[k] === null) delete n[k]; else n[k] = p[k]; const antes = meu; meu = n; try { return await rm.presence({ jg: { s: sal, d: n } }); } catch (x) { if (meu === n) meu = antes; throw x; } },
    async leave() { if (foi) return; foi = true; for (const q of [...larga]) q(); await rm.presence({ jg: null }); },
  }; return sala;
}
window.PRACA3 = praca;
