// Bate com todas as armas e constrói tudo o que o anel sabe fazer. node teste/arsenal.cjs     FOTOS=pasta
const abre = require('../robos/teste/nav.js'), fs = require('fs'), path = require('path'), FO = process.env.FOTOS;
(async () => {
  const { p, erros, fim } = await abre({ w: 844, h: 560, dpr: 1 }); const base = JSON.parse(fs.readFileSync(path.join(__dirname, '../site/tres/capitulos3.json'), 'utf8'))[19]; let mal = 0;
  await p.evaluate(base => { window.requestAnimationFrame = () => 0; if (window.ECRA3) ECRA3.lentos = -1e9; window.BASE9 = base; }, base); const l = await p.evaluate(() => Object.keys(ARMAS).concat(ARSENAL3.FAZ_ANEL.map((q, i) => 'anel' + i)));
  for (const q of l) {
    const r = await p.evaluate(q0 => { const an = /^anel\d$/.test(q0) ? +q0[4] : -1, q = an < 0 ? 'escudo' : 'anel';
      J = carrega(JSON.parse(JSON.stringify(BASE9))); J.livro = 20; J.idade3 = 8; J.nome = 'Weza'; J.heroi = J.heroi || { p: 0, c: 0, f: '' }; J.vila.nome = 'Kimbo'; J.novos = []; SAGA3.poeNaSaga(21); if (an < 0) { if (!J.armas.includes(q0)) J.armas.push(q0); usaArma(q0); } if (!J.poderes.includes(q)) recebePoder(q); J.equip = [q, 'cura', null, null, null]; if (!J.poderes.includes('escudo')) recebePoder('escudo'); J.voo3 = { m: 0, s: [], n: [] };
      conversa = null; enigma = null; fecha(); SAGA3.criarCampo(); mostraLugar(); estado = 'jogo'; comecaPeleja({ lugar: SAGA3.SA.arena, nossos: [], deles: ['espectro', 'cavaleiro', 'diabrete'].map(e => ({ esp: e, nome: '', nivel: 5, vida: 999, murro: 0.01, golpes: [], perto: 60, r: CORPOS[e].r })), max: 3, vence() {}, perde() {} }); M.parado = null; for (let i = 0; i < 100; i++) avanca(1 / 60);
      const L = M.luis; L.x = 0; L.y = 20; L.dx = 0; L.dy = -1; const m = M.monstros.filter(b => !b.aliado); m.forEach((b, i) => { b.x = -70 + i * 70; b.y = -70; b.casa = { x: b.x, y: b.y }; b.vida = b.vidaMax = 99999; b.nasce = 0; }); window.VIDA9 = m.map(b => b.vida); let ok = true; if (an >= 0) { ok = usaPoder(0) && ARSENAL3.ANEL.ate > 5; avanca(1 / 60); desenhaMundo(1 / 60); painel(); ok = ok && document.getElementById('bP4').getAttribute('aria-label') === 'Canhão' && !document.getElementById('bP4').hidden; ok = usaPoder(an) && ok && ARSENAL3.ANEL.cds[an] > 0; } window.INI9 = m; return { ok, n: m.length };
    }, q);
    await p.evaluate(q => { window.BATE9 = !/^anel/.test(q); for (let i = 0; i < 16; i++) { if (BATE9) ataque(true); avanca(1 / 60); } desenhaMundo(1 / 60); }, q); if (FO) { fs.mkdirSync(FO, { recursive: true }); await p.screenshot({ path: `${FO}/${q}.png` }).catch(() => {}); }
    const f = await p.evaluate(() => { for (let i = 0; i < 344; i++) { if (BATE9) ataque(i % 8 < 4); avanca(1 / 60); if (i % 20 === 0) desenhaMundo(1 / 60); } if (BATE9) ataque(false); const b = INI9[0], v = b.vida; fereBicho(b, 1, { dx: 1, dy: 0 }); return { dano: Math.round(INI9.reduce((a, b, i) => a + VIDA9[i] - b.vida, 0)), golpe: v - b.vida, vivo: M.luis.vida > 0, invul: +M.luis.invul.toFixed(1) }; });
    const bom = r.ok && f.dano > 0 && f.vivo; if (!bom) mal++; console.log(bom ? ' ok' : 'MAL', q, JSON.stringify([r, f]), `${(f.dano / f.golpe / 6).toFixed(1)} golpes por segundo`);
  }
  console.log(erros.slice(0, 4).join(' | ').slice(0, 900)); console.log(mal || erros.length ? 'FALHOU' : 'ARSENAL: tudo bem'); await fim(); process.exit(mal || erros.length ? 1 : 0);
})();
