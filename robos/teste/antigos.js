// Jogos guardados na versão 2 têm de continuar na versão nova
const abre = require('./nav.js');
const base = { v: 2, nivel: 41250, espada: { nome: 'Espada de Gelo', nivel: 420, passo: 10 }, pocoes: 3, moedas: 88, dif: 1, poder: 'agua', poderes: ['terra', 'agua'], etapa: 0, obras: { casa: 2, forja: 1, botica: 1, muralha: 1 }, brechas: { 0: [1, 1, 1, 1], 1: [1, 1, 1, 1] }, tenentes: { 0: 1, 1: 1 }, baus: { 0: 1, 1: 1 }, fechadas: 2, raides: 1, arena: 3, ines: 1, feitos: { chegada: 1, treino: 1, regresso1: 1, arena: 1, falou: 1 }, vitorias: 120, derrotas: 2, contas: 22, tempo: 640, fim: false, dicas: { golpe: 1 } };
const casos = {
  meio: base,
  inicio: { ...base, nivel: 60, espada: { nome: 'Espada do Pai', nivel: 6, passo: 1 }, poder: null, poderes: [], brechas: { 0: [0, 0, 0, 0] }, tenentes: {}, baus: {}, fechadas: 0, raides: 0, arena: 0, ines: 0, feitos: { chegada: 1, treino: 1 }, obras: { casa: 0, forja: 0, botica: 0, muralha: 0 } },
  semTreino: { ...base, nivel: 11, poder: null, poderes: [], brechas: {}, tenentes: {}, baus: {}, fechadas: 0, raides: 0, arena: 0, ines: 0, feitos: { chegada: 1 }, obras: { casa: 0, forja: 0, botica: 0, muralha: 0 } },
  castelo: { ...base, nivel: 420000, poderes: ['terra', 'agua', 'sol', 'raio'], poder: 'raio', fechadas: 3, brechas: { 0: [1, 1, 1, 1], 1: [1, 1, 1, 1], 2: [1, 1, 1, 1], 3: [1, 1, 0, 0] }, tenentes: { 0: 1, 1: 1, 2: 1 }, ines: 2, feitos: { ...base.feitos, noite: 1, rapto: 1, regresso3: 1 } },
  acabado: { ...base, nivel: 1910000, espada: { nome: 'Espada do Rei', nivel: 41000, passo: 1000 }, poderes: ['terra', 'agua', 'sol', 'raio'], poder: 'sol', fechadas: 4, brechas: { 0: [1, 1, 1, 1], 1: [1, 1, 1, 1], 2: [1, 1, 1, 1], 3: [1, 1, 1, 1] }, tenentes: { 0: 1, 1: 1, 2: 1, 3: 1 }, ines: 3, arena: 6, fim: true, feitos: { ...base.feitos, noite: 1, rapto: 1, regresso3: 1, salva: 1 } },
};
(async () => {
  for (const n in casos) {
    const { p, erros, fim } = await abre({ dpr: 1 }); await p.evaluate(s => { localStorage.setItem('herdeiros-3d-2', JSON.stringify(s)); }, casos[n]); await p.reload(); await p.waitForTimeout(500);
    const bt = await p.textContent('#bComeca'); await p.click('#bComeca'); await p.waitForTimeout(300); const passos = []; await p.evaluate(() => { window.requestAnimationFrame = () => 0; });
    for (let k = 0; k < 60; k++) { const s = await p.evaluate(() => { for (let i = 0; i < 20; i++) avanca(1 / 60); pinta1(1 / 60); return { c: conversa && conversa.linhas[conversa.k][0] + ': ' + conversa.linhas[conversa.k][1].replace(/\u2060/g, '').slice(0, 70), t: !$('fundo').hidden && $('cTitulo').textContent.replace(/\u2060/g, ''), e: enigma && enigma.tipo, i: M && M.i, d: $('dica').classList.contains('ve') && $('dica').textContent }; });
      if (s.c) { passos.push(s.c); if (k === 0) await p.screenshot({ path: `/tmp/ant_${n}.png` }); await p.evaluate(() => { conversa.n = 999; proximaFala(); }); } else if (s.t === 'Escolhe um poder!') { passos.push('[' + s.t + ']'); await p.click('.cartasP button'); } else if (s.t === 'Mochila') { passos.push('[Mochila]'); await p.screenshot({ path: `/tmp/ant_${n}_m.png` }); await p.click('#cartao .botoes .bt'); } else if (s.t) { passos.push('[' + s.t + ']'); break; } else { passos.push('livre: ' + s.d); break; } }
    const j = await p.evaluate(() => ({ v: J.v, n: J.nivel, armas: J.armas, eq: J.equip, pod: J.poderes, esc: J.escolhas, f: J.fechadas, fim: J.fim, ines: J.ines, portais: M.portais && M.portais.length, brechas: J.brechas, g: JSON.parse(localStorage.getItem('herdeiros-3d-2')).v })); await p.screenshot({ path: `/tmp/ant_${n}_f.png` });
    console.log(`\n== ${n} | botão: ${bt} | erros ${erros.length ? erros : 0}\n   ${passos.join('\n   ')}\n   ${JSON.stringify(j)}`); await fim();
  }
})();
