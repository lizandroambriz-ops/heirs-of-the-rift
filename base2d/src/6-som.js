/* =====================================================================
   6. SOM: tudo feito na hora, sem ficheiros
   ===================================================================== */
const Som = (() => {
  let ac = null, geral, fMus, fEfe, fVoz, baixo = false, ligado = true, tema = null, passoN = 0, prox = 0;
  const DORICO = [0, 2, 3, 5, 7, 9, 10];
  const freq = (raiz, grau) => { const o = Math.floor(grau / 7), i = ((grau % 7) + 7) % 7; return raiz * Math.pow(2, o + DORICO[i] / 12); };
  const _ = null;
  // Melodias originais, em graus da escala dórica
  const TEMAS_SOM = {
    capa: { raiz: 146.8, bpm: 84, comp: 6, bat: 0, mel: [0, _, _, 4, _, 3, 2, _, 1, _, 0, _, -1, _, _, 2, _, 1, 0, _, _, _, _, _, 4, _, _, 6, _, 5, 4, _, 2, _, 3, _, 2, _, 1, -1, _, 1, 0, _, _, _, _, _] },
    vila: { raiz: 174.6, bpm: 100, comp: 6, bat: 0, mel: [4, _, 2, _, 3, 4, 5, _, 4, _, 2, _, 3, _, 1, _, 2, 3, 2, _, 0, _, _, _, 4, _, 2, _, 3, 4, 6, _, 5, _, 4, _, 3, _, 2, _, 1, -1, 0, _, _, _, _, _] },
    raizes: { raiz: 146.8, bpm: 126, comp: 8, bat: 1, mel: [0, _, 2, 3, 4, _, 3, 2, 0, _, -2, _, 0, _, _, _, 4, _, 5, 6, 7, _, 6, 4, 5, 4, 2, _, 3, _, _, _, 7, _, 6, _, 4, _, 5, 4, 2, _, 3, 2, 0, _, _, _, -2, _, 0, 2, 3, _, 2, 0, 1, _, -1, _, 0, _, _, _] },
    gelo: { raiz: 164.8, bpm: 108, comp: 8, bat: 0.6, mel: [7, _, _, 4, _, _, 6, _, _, 3, _, _, 2, _, 4, _, 5, _, _, 2, _, _, 4, _, _, _, 1, _, 0, _, _, _, 7, _, _, 9, _, _, 8, _, _, 6, _, _, 4, _, 5, _, 6, _, _, 4, _, 2, _, _, 3, _, 1, _, 0, _, _, _] },
    fogo: { raiz: 130.8, bpm: 138, comp: 8, bat: 1.2, mel: [0, 0, 3, _, 4, 3, 1, _, 0, 0, 3, _, 5, 4, 3, 1, 0, 0, 3, _, 4, 3, 1, _, -1, _, 1, _, 0, _, _, _, 7, 7, 6, _, 4, 3, 4, _, 5, 5, 4, _, 3, 1, 3, _, 0, 0, 3, _, 4, 3, 1, 3, -1, _, 1, _, 0, _, _, _] },
    final: { raiz: 110, bpm: 116, comp: 8, bat: 1.2, mel: [0, _, _, 1, _, _, 0, _, -1, _, _, 0, _, _, -3, _, 0, _, _, 1, _, 3, _, 1, 0, _, _, _, 7, _, 6, _, 5, _, _, 4, _, _, 5, _, 4, _, _, 3, _, _, 1, _, 0, _, _, 1, _, 3, _, 5, 4, _, 1, _, 0, _, _, _] },
    luta: { raiz: 138.6, bpm: 152, comp: 8, bat: 1.5, mel: [0, _, 0, 3, _, 0, 4, 3, 0, _, 0, 3, _, 5, 4, 3, 0, _, 0, 3, _, 0, 4, 3, 1, _, 1, 3, _, 1, 0, _, 7, _, 7, 6, _, 4, 5, 4, 3, _, 4, 3, _, 1, 0, _, 7, _, 7, 6, _, 4, 5, 7, 8, _, 7, 5, 4, 3, 1, _] },
    mar: { raiz: 155.6, bpm: 112, comp: 6, bat: 0.7, mel: [4, _, 5, 4, _, 2, 0, _, _, 2, _, 4, 5, _, 7, 5, _, 4, 2, _, _, _, _, _, 7, _, 9, 7, _, 5, 4, _, _, 5, _, 7, 6, _, 4, 2, _, 1, 0, _, _, _, _, _] },
    tempestade: { raiz: 123.5, bpm: 142, comp: 8, bat: 1.35, mel: [0, _, 0, 4, _, 3, _, 0, 5, _, 4, _, 3, _, 1, _, 0, _, 0, 4, _, 3, _, 5, 6, _, 5, 4, 3, _, _, _, 7, _, 7, 8, _, 7, _, 4, 5, _, 6, _, 4, _, 3, _, 5, 4, 3, 1, _, 3, _, 4, 0, _, -1, _, 0, _, _, _] },
    coracao: { raiz: 116.5, bpm: 132, comp: 8, bat: 1.4, mel: [0, _, 1, _, 4, _, 3, _, 1, _, 0, _, -1, _, _, _, 0, _, 1, _, 4, _, 6, _, 5, _, 4, _, 3, _, 1, _, 7, _, 8, _, 6, _, 4, _, 5, _, 3, _, 4, _, 1, _, 0, 1, 3, 4, 6, 4, 3, 1, 0, _, -1, _, 0, _, _, _] },
    triste: { raiz: 130.8, bpm: 66, comp: 6, bat: 0, mel: [4, _, _, 3, _, 2, 1, _, _, _, _, _, 2, _, _, 1, _, 0, -1, _, _, _, _, _, 0, _, _, 2, _, 4, 5, _, _, 4, _, 2, 3, _, 1, _, _, -1, 0, _, _, _, _, _] },
    torre: { raiz: 123.5, bpm: 122, comp: 8, bat: 1.1, mel: [0, _, 4, _, 7, _, 6, 4, 5, _, _, 4, 2, _, _, _, 3, _, 5, _, 7, _, 8, 7, 6, _, 4, _, 5, _, _, _, 9, _, 7, _, 8, 7, 6, _, 7, _, 5, _, 4, _, 2, _, 3, 4, 5, _, 4, 2, 1, _, 2, _, -1, _, 0, _, _, _] },
    enigma: { raiz: 196, bpm: 92, comp: 8, bat: 0, mel: [0, _, 4, _, 2, _, 7, _, 6, _, 4, _, 5, _, _, _, 3, _, 5, _, 4, _, 2, _, 1, _, 2, _, 0, _, _, _, 4, _, 7, _, 9, _, 8, _, 7, _, 5, _, 6, _, _, _, 5, _, 4, _, 2, _, 3, _, 1, _, -1, _, 0, _, _, _] },
    multidao: { raiz: 146.8, bpm: 164, comp: 8, bat: 1.7, mel: [0, _, 0, _, 4, _, 3, 4, 0, _, 0, _, 5, 4, 3, 1, 2, _, 2, _, 6, _, 5, 4, 3, _, 4, _, 0, _, _, _, 7, _, 7, 6, 7, _, 9, _, 8, 7, 6, _, 4, _, 6, _, 5, _, 5, 4, 3, _, 5, 4, 2, 3, 1, 2, 0, _, _, _] },
    academia: { raiz: 196, bpm: 112, comp: 8, bat: 0.45, mel: [0, _, 2, 4, _, 4, 5, 4, 2, _, 4, _, 1, _, _, _, 2, _, 4, 6, _, 6, 7, 6, 4, _, 5, _, 2, _, _, _, 7, _, 6, 4, _, 4, 5, 6, 5, _, 4, _, 2, _, _, _, 4, _, 2, 1, _, 1, 2, 4, 0, _, _, 1, 0, _, _, _] },
    torneio: { raiz: 155.6, bpm: 128, comp: 8, bat: 1, mel: [0, _, 0, 0, 4, _, _, _, 2, _, 2, 2, 5, _, _, _, 4, _, 4, 5, 7, _, 6, 4, 5, _, _, _, 4, _, _, _, 7, _, 7, 7, 9, _, 8, 7, 6, _, 4, _, 5, _, _, _, 4, 3, 2, _, 4, 3, 1, _, 0, _, 0, _, 0, _, _, _] },
    festa: { raiz: 174.6, bpm: 136, comp: 6, bat: 0.8, mel: [0, 2, 4, 7, 4, 2, 3, 5, 7, 9, 7, 5, 4, 2, 4, 6, 4, 2, 1, 3, 1, 0, _, _, 7, 6, 7, 9, 7, 4, 5, 4, 5, 7, 5, 3, 4, 2, 0, 1, 2, 3, 2, 1, -1, 0, _, _] },
  };
  function arranca() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (x) { ac = null; return; }
    geral = ac.createGain(); geral.gain.value = ligado ? 0.8 : 0;
    const comp = ac.createDynamicsCompressor(); geral.connect(comp); comp.connect(ac.destination);
    fMus = ac.createGain(); fMus.gain.value = 0.26; fMus.connect(geral);
    fEfe = ac.createGain(); fEfe.gain.value = 0.55; fEfe.connect(geral);
    fVoz = ac.createGain(); fVoz.gain.value = 1; fVoz.connect(comp); if (baixo) poeBaixo();      // a voz que lê não passa pelo botão do som
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    prox = ac.currentTime + 0.1; setInterval(sequencia, 60);
  }
  /* Enquanto se lê em voz alta, a música e os efeitos ficam lá atrás */
  const poeBaixo = () => { if (!ac) return; const t = ac.currentTime; fMus.gain.setTargetAtTime(baixo ? 0.07 : 0.26, t, baixo ? 0.05 : 0.3); fEfe.gain.setTargetAtTime(baixo ? 0.26 : 0.55, t, baixo ? 0.05 : 0.3); };
  function nota(f, q, dura, tipo, vol, para, f2) {
    const o = ac.createOscillator(), v = ac.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, q);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, q + dura);
    v.gain.setValueAtTime(0.0001, q); v.gain.exponentialRampToValueAtTime(vol, q + 0.008); v.gain.exponentialRampToValueAtTime(0.0001, q + dura);
    o.connect(v); v.connect(para || fEfe); o.start(q); o.stop(q + dura + 0.03);
  }
  let bufRuido = null;
  function ruido(q, dura, vol, corte, tipo, para) {
    if (!bufRuido) { bufRuido = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const dd = bufRuido.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = bufRuido; f.type = tipo || 'lowpass'; f.frequency.setValueAtTime(corte, q); if (tipo !== 'highpass') f.frequency.exponentialRampToValueAtTime(Math.max(60, corte * 0.2), q + dura);
    v.gain.setValueAtTime(vol, q); v.gain.exponentialRampToValueAtTime(0.0001, q + dura); s.connect(f); f.connect(v); v.connect(para || fEfe); s.start(q, Math.random() * 0.4); s.stop(q + dura + 0.02);
  }
  function sequencia() {
    if (!ac || ac.state !== 'running') return;
    if (prox < ac.currentTime - 0.3) prox = ac.currentTime + 0.05;
    while (prox < ac.currentTime + 0.2) {
      if (tema) {
        const T1 = TEMAS_SOM[tema], n = passoN % T1.mel.length, gr = T1.mel[n], cp = n % T1.comp, compasso = Math.floor(n / T1.comp);
        if (gr !== _) { const f = freq(T1.raiz * 2, gr); nota(f, prox, 0.55, 'triangle', 0.32, fMus); nota(f * 2.003, prox, 0.22, 'sine', 0.1, fMus); }
        if (cp === 0) { const b = freq(T1.raiz / 2, [0, 0, 4, 0, -1, 4, 0, 0][compasso % 8] || 0); nota(b, prox, 1.1, 'triangle', 0.36, fMus); nota(b * 2, prox, 0.8, 'sine', 0.16, fMus); }
        if (cp === T1.comp / 2) nota(freq(T1.raiz, 4), prox, 0.5, 'triangle', 0.13, fMus);
        if (T1.bat) { if (cp % 4 === 0) nota(120, prox, 0.16, 'sine', 0.5 * T1.bat, fMus, 46); if (cp % 4 === 2) ruido(prox, 0.05, 0.12 * T1.bat, 5200, 'highpass', fMus); }
        prox += 30 / T1.bpm;
      } else prox += 0.2;
      passoN++;
    }
  }
  const EFEITOS = {
    toque: q => nota(520, q, 0.07, 'triangle', 0.25),
    come: (q, k) => { const b = 392 * Math.pow(2, Math.min(k || 0, 9) / 12); [0, 4, 7, 12].forEach((s, i) => nota(b * Math.pow(2, s / 12), q + i * 0.05, 0.16, 'triangle', 0.34)); },
    embate: q => { ruido(q, 0.16, 0.5, 2600); nota(170, q, 0.2, 'sine', 0.6, null, 52); },
    grande: q => { ruido(q, 0.8, 0.75, 1800); nota(110, q, 0.9, 'sine', 0.8, null, 30); [0, 7, 12, 16, 19].forEach((s, i) => nota(261 * Math.pow(2, s / 12), q + 0.18 + i * 0.07, 0.7, 'triangle', 0.3)); },
    perde: q => { [7, 5, 3, 0, -5].forEach((s, i) => nota(330 * Math.pow(2, s / 12), q + i * 0.12, 0.26, 'triangle', 0.36)); ruido(q, 0.3, 0.3, 900); },
    pocao: q => [0, 5, 9].forEach((s, i) => nota(620 * Math.pow(2, s / 12), q + i * 0.07, 0.14, 'sine', 0.3)),
    bebe: q => { for (let i = 0; i < 4; i++) nota(300 + i * 70, q + i * 0.08, 0.1, 'sine', 0.34, null, 420 + i * 120); },
    acaba: q => nota(440, q, 0.3, 'sine', 0.22, null, 220),
    espada: q => { for (const f of [1318, 1976, 2637]) nota(f, q, 0.5, 'triangle', 0.14); ruido(q, 0.22, 0.2, 6000, 'highpass'); },
    guarda: q => { nota(900, q, 0.14, 'triangle', 0.16, null, 420); ruido(q, 0.12, 0.14, 4000, 'highpass'); },
    bau: q => [0, 4, 7, 11, 14].forEach((s, i) => nota(392 * Math.pow(2, s / 12), q + i * 0.08, 0.4, 'triangle', 0.26)),
    nao: q => { nota(170, q, 0.14, 'square', 0.12); nota(140, q + 0.11, 0.18, 'square', 0.12); },
    brecha: q => { ruido(q, 0.6, 0.5, 3000); [0, 7, 12, 19, 24].forEach((s, i) => nota(220 * Math.pow(2, s / 12), q + i * 0.06, 0.6, 'triangle', 0.28)); },
    evolui: q => [0, 3, 7, 10, 12, 15, 19].forEach((s, i) => nota(294 * Math.pow(2, s / 12), q + i * 0.06, 0.3, 'triangle', 0.24)),
    ruge: q => { nota(95, q, 1.1, 'sawtooth', 0.34, null, 48); nota(143, q + 0.03, 1, 'sawtooth', 0.16, null, 61); ruido(q, 1, 0.4, 700); },
    prepara: q => nota(210, q, 0.4, 'sawtooth', 0.1, null, 360),
    aterra: q => { ruido(q, 0.25, 0.5, 700); nota(90, q, 0.24, 'sine', 0.6, null, 40); },
    neve: q => ruido(q, 0.2, 0.3, 3200),
    sino: q => { for (const f of [880, 1320, 1760]) nota(f, q, 0.9, 'triangle', 0.24); },
    golpe: q => { ruido(q, 0.12, 0.5, 7000, 'highpass'); nota(1500, q, 0.16, 'triangle', 0.22, null, 500); },
    fogo: q => ruido(q, 1.4, 0.4, 900),
    corte: (q, k) => { ruido(q, 0.1, k === 2 ? 0.34 : 0.2, 5200 - (k || 0) * 900, 'highpass'); if (k === 2) nota(620, q, 0.14, 'triangle', 0.12, null, 240); },
    bate: (q, k) => { ruido(q, 0.09, 0.42, 2400); nota(k ? 150 : 210, q, 0.12, 'sine', k ? 0.6 : 0.42, null, 60); },
    tlim: q => { for (const f of [1760, 2640]) nota(f, q, 0.16, 'triangle', 0.15); },
    esquiva: q => ruido(q, 0.16, 0.26, 1500),
    dor: q => { nota(240, q, 0.2, 'sawtooth', 0.22, null, 90); ruido(q, 0.12, 0.34, 1200); },
    moeda: (q, k) => { nota(988, q, 0.07, 'triangle', 0.15); nota(1319, q + 0.05, 0.14, 'triangle', 0.15); },
    cura: q => [0, 7, 12].forEach((s, i) => nota(523 * Math.pow(2, s / 12), q + i * 0.05, 0.16, 'sine', 0.2)),
    parte: q => { ruido(q, 0.16, 0.4, 4200, 'highpass'); nota(330, q, 0.08, 'triangle', 0.2, null, 160); },
    alerta: q => nota(740, q, 0.09, 'square', 0.07, null, 990),
    disparo: q => { nota(520, q, 0.12, 'triangle', 0.14, null, 210); },
    bum: q => { ruido(q, 0.42, 0.6, 1500); nota(110, q, 0.36, 'sine', 0.7, null, 36); },
    certo: q => [0, 4, 7, 12].forEach((s, i) => nota(659 * Math.pow(2, s / 12), q + i * 0.06, 0.2, 'triangle', 0.26)),
    pilar: (q, k) => nota([392, 494, 587, 784, 880, 988][k % 6], q, 0.42, 'triangle', 0.34),
    poder: q => { [0, 7, 12, 19].forEach((s, i) => nota(196 * Math.pow(2, s / 12), q + i * 0.05, 0.5, 'triangle', 0.3)); ruido(q, 0.5, 0.36, 2600); },
    trovao: q => { ruido(q, 0.5, 0.7, 5200); nota(80, q, 0.5, 'sawtooth', 0.3, null, 34); },
    gelo: q => { for (const f of [1568, 2093, 2637, 3136]) nota(f, q + Math.random() * 0.12, 0.3, 'sine', 0.1); },
    fala: (q, k) => nota(k || 330, q, 0.05, 'triangle', 0.1),
    obra: q => [0, 0.16, 0.32].forEach(d2 => { ruido(q + d2, 0.05, 0.4, 3000); nota(300, q + d2, 0.07, 'square', 0.1); }),
    pistola: q => { ruido(q, 0.07, 0.36, 5200, 'highpass'); nota(1180, q, 0.09, 'square', 0.1, null, 320); },
    canhao: q => { ruido(q, 0.34, 0.6, 1300); nota(150, q, 0.3, 'sine', 0.7, null, 42); },
    arco: q => { nota(620, q, 0.12, 'triangle', 0.24, null, 1500); ruido(q, 0.12, 0.14, 6200, 'highpass'); },
    bume: q => { for (let i = 0; i < 4; i++) ruido(q + i * 0.09, 0.06, 0.15, 1900 + i * 200); nota(420, q, 0.36, 'triangle', 0.14, null, 640); },
    pesado: q => { ruido(q, 0.26, 0.42, 1500); nota(190, q, 0.24, 'sine', 0.34, null, 70); },
    pisada: q => { ruido(q, 0.16, 0.42, 420); nota(70, q, 0.18, 'sine', 0.6, null, 34); },
    p_escudo: q => [0, 4, 7, 12, 16, 19].forEach((s, i) => nota(523 * Math.pow(2, s / 12), q + i * 0.055, 0.24, 'square', 0.17)),
    p_vento: q => { ruido(q, 1.2, 0.42, 1300, 'bandpass'); nota(240, q, 1, 'sine', 0.2, null, 760); },
    p_clone: q => [0, 0.09, 0.18].forEach((d2, i) => nota(494 * Math.pow(2, i * 5 / 12), q + d2, 0.24, 'triangle', 0.26)),
    p_gigante: q => { nota(98, q, 0.8, 'sawtooth', 0.26, null, 220); [0, 7, 12].forEach((s, i) => nota(147 * Math.pow(2, s / 12), q + 0.1 + i * 0.12, 0.4, 'triangle', 0.3)); },
    p_soma: q => [0, 4, 7, 12, 16].forEach((s, i) => nota(330 * Math.pow(2, s / 12), q + i * 0.1, 0.18, 'triangle', 0.2 + i * 0.03)),
    nham: q => { nota(300, q, 0.07, 'square', 0.12, null, 520); nota(210, q + 0.09, 0.12, 'square', 0.13, null, 130); ruido(q + 0.09, 0.05, 0.2, 1800); },
    apito: q => { nota(2300, q, 0.1, 'square', 0.07); nota(2300, q + 0.14, 0.22, 'square', 0.07, null, 2100); },
    pancada: q => { ruido(q, 0.12, 0.4, 900); nota(140, q, 0.16, 'sine', 0.5, null, 60); },
    p_tempo: q => { for (let i = 0; i < 5; i++) nota(i % 2 ? 880 : 1320, q + i * 0.1, 0.06, 'square', 0.09); nota(660, q + 0.5, 0.7, 'sine', 0.24, null, 165); },
    p_cura: q => [0, 4, 7, 12, 16].forEach((s, i) => nota(440 * Math.pow(2, s / 12), q + i * 0.08, 0.5, 'sine', 0.24)),
    p_meteoro: q => { for (let i = 0; i < 6; i++) nota(1760 - i * 130, q + i * 0.07, 0.22, 'sine', 0.16, null, 700 - i * 40); },
    p_sopro: q => { ruido(q, 1.6, 0.5, 1100); nota(82, q, 1, 'sawtooth', 0.24, null, 55); },
    labareda: q => ruido(q, 0.2, 0.2, 1000),
    estrelaCai: q => { ruido(q, 0.2, 0.36, 2600); nota(880, q, 0.2, 'triangle', 0.2, null, 220); },
    fimPoder: q => nota(660, q, 0.24, 'triangle', 0.16, null, 330),
    portaBoa: q => [0, 4, 7, 12, 16].forEach((s, i) => nota(523 * Math.pow(2, s / 12), q + i * 0.045, 0.26, 'triangle', 0.3)),
    portaMa: q => { [0, -3, -7].forEach((s, i) => nota(330 * Math.pow(2, s / 12), q + i * 0.09, 0.22, 'square', 0.1)); ruido(q, 0.2, 0.24, 900); },
    tiroM: (q, k) => { if (k === 'canhao') { ruido(q, 0.16, 0.26, 1200); nota(140, q, 0.14, 'sine', 0.3, null, 60); } else if (k === 'pistola') nota(980, q, 0.05, 'square', 0.035, null, 420); else ruido(q, 0.08, k === 'machado' ? 0.2 : 0.09, k === 'machado' ? 1500 : 4200, k === 'machado' ? 'lowpass' : 'highpass'); },
    morreM: (q, k) => nota(330 * Math.pow(2, (k % 8) / 12), q, 0.07, 'triangle', 0.13, null, 180),
    gigCai: q => { ruido(q, 0.3, 0.44, 1100); nota(120, q, 0.3, 'sine', 0.6, null, 44); [0, 7, 12].forEach((s, i) => nota(392 * Math.pow(2, s / 12), q + i * 0.05, 0.2, 'triangle', 0.22)); },
    carta: q => { ruido(q, 0.07, 0.24, 3600, 'highpass'); nota(420, q, 0.06, 'triangle', 0.14, null, 620); },
    bolha: q => { nota(520, q, 0.09, 'sine', 0.34, null, 1250); ruido(q + 0.05, 0.05, 0.16, 3800); }, faiscaE: q => { nota(1400, q, 0.07, 'square', 0.1, null, 300); ruido(q, 0.05, 0.14, 4200); },
    encaixa: q => { nota(330, q, 0.06, 'triangle', 0.24, null, 260); ruido(q, 0.03, 0.2, 2600); },
    empurra: q => ruido(q, 0.13, 0.28, 520),
    passoE: q => nota(280 + Math.random() * 40, q, 0.04, 'triangle', 0.12),
    agua: q => { for (let i = 0; i < 3; i++) nota(500 + Math.random() * 300, q + i * 0.05, 0.08, 'sine', 0.13, null, 900); },
    chave: q => [0, 7].forEach((s, i) => nota(1047 * Math.pow(2, s / 12), q + i * 0.08, 0.2, 'triangle', 0.22)),
    coleira: q => { ruido(q, 0.3, 0.5, 5200, 'highpass'); for (const f of [784, 1175, 1568, 2093]) nota(f, q + Math.random() * 0.08, 0.7, 'triangle', 0.16); },
    garra: (q, k) => { ruido(q, 0.11, k === 2 ? 0.44 : 0.3, 3000 - (k || 0) * 500); nota(k === 2 ? 210 : 300, q, 0.12, 'sawtooth', 0.12, null, 90); },
    rugeD: q => { nota(120, q, 1.2, 'sawtooth', 0.4, null, 58); nota(181, q + 0.02, 1.1, 'sawtooth', 0.22, null, 74); nota(62, q, 1, 'sine', 0.5, null, 40); ruido(q, 1.1, 0.5, 900); },
    voo: q => { ruido(q, 0.6, 0.42, 1200, 'bandpass'); nota(260, q, 0.5, 'sine', 0.2, null, 720); },
    forte: q => [0, 7].forEach((s, i) => nota(784 * Math.pow(2, s / 12), q + i * 0.045, 0.1, 'triangle', 0.17)),
    fraco: q => nota(250, q, 0.12, 'triangle', 0.14, null, 180),
    galinha: q => { for (let i = 0; i < 3; i++) nota(720 + i * 60, q + i * 0.09, 0.06, 'square', 0.08, null, 520); nota(900, q + 0.28, 0.14, 'square', 0.09, null, 560); },
    cabra: q => { for (let i = 0; i < 6; i++) nota(430 + (i % 2) * 46, q + i * 0.055, 0.05, 'sawtooth', 0.09); },
    vaca: q => { nota(150, q, 0.7, 'sawtooth', 0.14, null, 118); nota(226, q + 0.02, 0.66, 'sawtooth', 0.06, null, 170); },
    come2: q => { for (let i = 0; i < 3; i++) { ruido(q + i * 0.13, 0.07, 0.3, 2100); nota(240 + i * 40, q + i * 0.13, 0.05, 'triangle', 0.14); } },
    colhe: q => { ruido(q, 0.1, 0.2, 3400); nota(523, q + 0.03, 0.1, 'triangle', 0.2, null, 784); },
    vende: q => { [0, 5, 9, 12].forEach((s, i) => { nota(988 * Math.pow(2, s / 12), q + i * 0.055, 0.1, 'triangle', 0.17); }); },
    coroa: q => [0, 0, 0, 5, 9, 12, 9, 12, 17].forEach((s, i) => nota(392 * Math.pow(2, s / 12), q + [0, 0.13, 0.26, 0.39, 0.6, 0.81, 1.02, 1.15, 1.36][i], i > 7 ? 1.1 : 0.2, 'triangle', 0.34)),
    onda: q => { ruido(q, 0.9, 0.36, 760); ruido(q + 0.3, 0.7, 0.2, 1900); },
    portal: q => { nota(130, q, 0.9, 'sine', 0.4, null, 720); ruido(q, 0.8, 0.22, 2600); },
  };
  return {
    arranca,
    toca(n, k) { if (ac && ligado && ac.state === 'running' && EFEITOS[n]) try { EFEITOS[n](ac.currentTime + 0.005, k); } catch (x) { /* sem som, o jogo continua */ } },
    musica(n) { if (n && !TEMAS_SOM[n]) n = 'vila'; if (n !== tema) { tema = n; passoN = 0; if (ac) prox = Math.max(prox, ac.currentTime + 0.25); } },
    fio: () => (ac ? { ac, voz: fVoz } : null), baixa(v) { if (baixo !== v) { baixo = v; poeBaixo(); } },
    get ligado() { return ligado; },
    liga(v) { ligado = v; if (ac) geral.gain.setTargetAtTime(v ? 0.8 : 0, ac.currentTime, 0.05); },
    dorme(v) { if (ac) (v ? ac.suspend() : ac.resume()).catch(() => {}); },
  };
})();
