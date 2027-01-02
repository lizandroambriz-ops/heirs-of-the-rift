// Traz as regras, a história e os cartões do jogo 2D (só leitura) e junta-lhes o mundo 3D.
//   node montar.cjs [pasta do 2D; no princípio, base2d/]     -> site/index.html, site/estilo.css, site/jogo.js (as partes todas, pela ordem do 2D)
// O que é do 3D está em site/tres/ e em pecas/. O 2D nunca é alterado: os remendos são feitos na cópia.
const fs = require('fs'), path = require('path'); const AQUI = __dirname, DE = process.argv[2] || path.join(AQUI, 'base2d'), le = f => fs.readFileSync(path.join(DE, 'src', f), 'utf8');
const pagina = le('pagina.html'), partes = [...pagina.matchAll(/\/\*@([\w.-]+)\*\//g)].map(m => m[1]);
const REM = require('./remendos.cjs'); let faltas = 0;
const aplica = (nome, s) => { for (const [de, para, vezes] of REM.js[nome] || []) { const n = typeof de === 'string' ? s.split(de).length - 1 : (s.match(de) || []).length; if (n !== (vezes || 1)) { console.log('REMENDO FALHOU em', nome, '(' + n + 'x):', String(de).slice(0, 90)); faltas++; continue; } s = s.split(de).join(para); } return s; };
fs.rmSync(path.join(AQUI, 'site/jogo'), { recursive: true, force: true }); fs.writeFileSync(path.join(AQUI, 'site/jogo.js'), partes.map(p => `/* ===== ${p} ===== */\n` + aplica(p, le(p)).trimEnd()).join('\n\n') + '\n');
// estilo: tudo o que está em <style>, pela mesma ordem, e no fim o do 3D
const estilos = [...pagina.matchAll(/<style>\n?([\s\S]*?)<\/style>/g)].map(m => m[1].trimEnd()); fs.writeFileSync(path.join(AQUI, 'site/estilo.css'), estilos.join('\n') + '\n\n/* ---------- 3D ---------- */\n' + fs.readFileSync(path.join(AQUI, 'pecas/estilo3d.css'), 'utf8'));
// corpo: o que está entre <body> e os scripts, sem os estilos
let corpo = pagina.slice(pagina.indexOf('<body>') + 6, pagina.search(/<script>\s*\/\*@/)).replace(/<style>[\s\S]*?<\/style>\n?/g, ''); for (const [de, para] of REM.corpo) { if (!corpo.includes(de)) { console.log('REMENDO DO CORPO FALHOU:', de.slice(0, 90)); faltas++; } corpo = corpo.replace(de, para); }
// as línguas: a portuguesa é a que está no código; a inglesa faz-se a partir dela (idioma/traduz.cjs). A página escolhe qual vai buscar
let linguas = ['pt']; if (fs.existsSync(path.join(AQUI, 'idioma/en.json')) && !process.env.SO_PT) { const r = require('./idioma/traduz.cjs').faz(process.env.VER_EN); linguas.push('en'); faltas += r.remendos; }
// os módulos pedem-se todos ao mesmo tempo, em vez de um chamar o outro
const mods = fs.readdirSync(path.join(AQUI, 'site/tres')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).join(' ');
const escolhe = `<script>
/* A língua: a que já se escolheu; quem já jogava continua em português; quem chega de novo começa na do aparelho, e escolhe no primeiro ecrã */
{
  let l = null; try { const v = JSON.parse(localStorage.getItem('herdeiros-3d-lingua')); l = v === 'pt' || v === 'en' ? v : localStorage.getItem('herdeiros-3d-2') ? 'pt' : null; } catch (x) { /* sem caixa */ }
  window.LINGUAS9 = ${JSON.stringify(linguas)}; if (!l) l = /^pt/i.test((navigator.languages || [])[0] || navigator.language || 'pt') ? 'pt' : 'en'; if (!LINGUAS9.includes(l)) l = 'pt'; window.LINGUA9 = l; document.documentElement.lang = l;
  window.PASTA9 = l === 'en' ? 'tres-en/' : 'tres/'; window.JOGO9 = l === 'en' ? 'jogo.en.js' : 'jogo.js';
  const pede = (rel, h) => { const k = document.createElement('link'); k.rel = rel; if (rel === 'preload') k.as = 'script'; k.href = h; document.head.append(k); }; pede('preload', JOGO9); for (const f of '${mods}'.split(' ')) pede('modulepreload', PASTA9 + f + '.js');
}
</script>`;
const pagEn = JSON.stringify(JSON.parse(fs.readFileSync(path.join(AQUI, 'idioma/pagina_en.json'), 'utf8')));
const cab = fs.readFileSync(path.join(AQUI, 'pecas/cabeca.html'), 'utf8').replace('</head>', () => escolhe + '\n</head>'), pe = fs.readFileSync(path.join(AQUI, 'pecas/pe.html'), 'utf8').replace('/*PAGINA_EN*/', () => pagEn);
fs.writeFileSync(path.join(AQUI, 'site/index.html'), cab + '\n<body>\n' + corpo.trim() + '\n' + pe);
/* os textos da página têm de estar todos no dicionário dela */
{ const D = JSON.parse(pagEn), limpo = corpo.replace(/<svg[\s\S]*?<\/svg>/g, ''); for (const m of limpo.matchAll(/>([^<>]*[A-Za-zÀ-ú]{2}[^<>]*)</g)) if (!D.t[m[1].trim()]) { console.log('SEM INGLÊS na página:', m[1].trim()); faltas++; } for (const m of corpo.matchAll(/(?:aria-label|data-t)="([^"]*[A-Za-zÀ-ú]{2}[^"]*)"/g)) if (!D.a[m[1]] && m[1] !== 'Shift') { console.log('SEM INGLÊS na página (etiqueta):', m[1]); faltas++; } }
/* as vozes gravadas: as do 2D (voz/) e, em voz3/, as frases que só existem no 3D. Na lista ficam as duas juntas.
   O link leva no máximo 512 ficheiros: os pequenos (cerca de 300 KB) vão três a três num só. Junta-se pelo número que o ficheiro tem no nome,
   e não pelo tamanho, para que gravar uma frase nova só mude um ficheiro do link. Nas pastas de onde vêm fica tudo como estava */
{
  const V2 = path.join(DE, 'voz'), V3 = path.join(AQUI, 'voz3'), PARA = path.join(AQUI, 'site/voz'); if (fs.existsSync(V2 + '/indice.json')) {
    fs.mkdirSync(PARA, { recursive: true }); const I = JSON.parse(fs.readFileSync(V2 + '/indice.json', 'utf8')), ha3 = fs.existsSync(V3 + '/indice.json') ? JSON.parse(fs.readFileSync(V3 + '/indice.json', 'utf8')).f : [], grupos = new Map();
    for (const x of I.f) { const k = Math.floor(parseInt(x[0], 10) / 3); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(x); }
    const sha = d => require('crypto').createHash('sha1').update(d).digest('hex').slice(0, 6), quer = new Map(), lista = [];
    for (const [k, l] of [...grupos].sort((a, b) => a[0] - b[0])) { const d = Buffer.concat(l.map(x => fs.readFileSync(V2 + '/' + x[0]))), nome = `pt-${String(k).padStart(3, '0')}-${sha(d)}.mp3`; quer.set(nome, d); lista.push([nome, l.map(x => x[1]).join(''), l.flatMap(x => x[2])]); }
    for (const x of ha3) { quer.set(x[0], fs.readFileSync(V3 + '/' + x[0])); lista.push(x); }
    for (const f of fs.readdirSync(PARA)) if (f !== 'indice.json' && !quer.has(f)) fs.rmSync(PARA + '/' + f); for (const [f, d] of quer) { const p = PARA + '/' + f; if (!fs.existsSync(p) || !d.equals(fs.readFileSync(p))) fs.writeFileSync(p, d); }
    const nova = JSON.stringify({ v: 1, f: lista }), ja = PARA + '/indice.json'; if (!fs.existsSync(ja) || fs.readFileSync(ja, 'utf8') !== nova) fs.writeFileSync(ja, nova); console.log(quer.size + ' ficheiros de voz, ' + ha3.length + ' só do 3D');
  }
}
/* as da versão inglesa, feitas por voz3/grava_en.py */
{
  const V = path.join(AQUI, 'voz3/en'), PARA = path.join(AQUI, 'site/voz-en'); if (fs.existsSync(V + '/indice.json')) {
    fs.mkdirSync(PARA, { recursive: true }); const L = JSON.parse(fs.readFileSync(V + '/indice.json', 'utf8')).f.map(x => x[0]), quer = new Set([...L, 'indice.json']); for (const f of fs.readdirSync(PARA)) if (!quer.has(f)) fs.rmSync(PARA + '/' + f);
    for (const f of quer) { const d = fs.readFileSync(V + '/' + f), p = PARA + '/' + f; if (!fs.existsSync(p) || !d.equals(fs.readFileSync(p))) fs.writeFileSync(p, d); } console.log(L.length + ' ficheiros de voz em inglês');
  }
}
{ let n = 0; const conta = p => { for (const e of fs.readdirSync(p, { withFileTypes: true })) if (e.isDirectory()) { if (e.name !== 'oficina') conta(path.join(p, e.name)); } else n++; }; conta(path.join(AQUI, 'site')); console.log(n + ' ficheiros em site/ (o link leva 512)'); if (n > 500) { console.log('FICHEIROS A MAIS'); faltas++; } }
console.log(partes.length + ' partes do 2D,', faltas ? faltas + ' remendos falhados' : 'remendos todos aplicados'); process.exitCode = faltas ? 1 : 0;
