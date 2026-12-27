/* =====================================================================
   GENTE: quem é quem. Só cores, penteados e roupas (o corpo está em bonecos.js)
   ===================================================================== */
import { pessoa, empunha } from './bonecos.js';
import { FORMAS } from './formas.js';
import { TAU } from './base.js';

/* As personagens que se podem escolher. f = 1 para rapariga */
export const HEROIS = [
  { nome: 'Luís', f: 0, pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', brilho: '#55383a', estilo: 'crespo' },
  { nome: 'Nayara', f: 1, pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', brilho: '#4a3034', estilo: 'totos', laco: '#ffd23c' },
  { nome: 'Tiago', f: 0, pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', brilho: '#b5663c', estilo: 'franja' },
  { nome: 'Weza', f: 1, pele: '#7a4428', pele2: '#5f321c', cabelo: '#1a1014', brilho: '#453036', estilo: 'trancas', contas: ['#ff5a8f', '#ffd23c', '#5fd0ff'] },
  { nome: 'Kilu', f: 0, pele: '#6f3f27', pele2: '#55301d', cabelo: '#24161a', brilho: '#4d3338', estilo: 'rastas', fita: '#e2503a' },
  { nome: 'Sofia', f: 1, pele: '#f2c8a6', pele2: '#dba680', cabelo: '#e3a83e', brilho: '#ffd984', cabelo2: '#b97f22', estilo: 'comprido', laco: '#ff5a8f' },
  { nome: 'Dário', f: 0, pele: '#c98a5e', pele2: '#a96f48', cabelo: '#2c1c1a', brilho: '#5a3c34', estilo: 'bone', bone: '#e2333f', bone2: '#a81f2c' },
  { nome: 'Mei', f: 1, pele: '#f0cba0', pele2: '#d8aa78', cabelo: '#1c1a26', brilho: '#4c4866', estilo: 'rabo', laco: '#7fe0d8' },
  { nome: 'Luna', f: 1, pele: '#9c5f3a', pele2: '#7e4a2b', cabelo: '#3a1f1c', brilho: '#6d4238', estilo: 'afro', oculos: '#ffc022' },
  { nome: 'Adelmo', f: 0, pele: '#a8683f', pele2: '#8c5230', cabelo: '#1f1418', brilho: '#4a3034', estilo: 'curto', barba: '#1f1418' },
  { nome: 'Kael', f: 0, pele: '#d8a274', pele2: '#b67f54', cabelo: '#26203a', brilho: '#9a7be8', estilo: 'madeixa', madeixa: '#8f6bea' },
  { nome: 'Mira', f: 1, pele: '#7b472b', pele2: '#5f341f', cabelo: '#17121f', brilho: '#4a4166', estilo: 'afro', goggles: 1 },
];
export const ROUPAS = [
  { nome: 'Azul', roupa: '#2d6fd2', roupa2: '#1f4fa0', capa: '#ffc22e', capa2: '#e39a12', calca: '#c9a27a', bota: '#8a4a28' }, { nome: 'Vermelho', roupa: '#d0304a', roupa2: '#9c1f38', capa: '#fff1dc', capa2: '#d9c3a2', calca: '#8f8494', bota: '#5f3a34' }, { nome: 'Verde', roupa: '#3f9a52', roupa2: '#2c7340', capa: '#ff9a4a', capa2: '#cf6a24', calca: '#d9c08a', bota: '#7a4a2a' },
  { nome: 'Roxo', roupa: '#7a4fc0', roupa2: '#573391', capa: '#ff9acb', capa2: '#d3689e', calca: '#c3b2e0', bota: '#5a3a86' }, { nome: 'Laranja', roupa: '#ef7f2a', roupa2: '#bd5c17', capa: '#35b5ab', capa2: '#23857e', calca: '#5f8a94', bota: '#7a3f22' }, { nome: 'Preto', roupa: '#46405e', roupa2: '#2f2a44', capa: '#e2333f', capa2: '#a81f2c', calca: '#8d86a6', bota: '#8c2a34' },
];
/* nivel 0 a 3: a armadura cresce com o herói */
export const criaHeroi = (p, c, nivel = 0, mais) => pessoa({ ...HEROIS[p], ...ROUPAS[c], nivel, alto: ALTO_H[nivel], largo: LARGO_H[nivel], ...mais });
/* o herói cresce: de miúdo a campeão */
export const ALTO_H = [0.95, 0.99, 1.03, 1.07], LARGO_H = [0.95, 0.99, 1.04, 1.08];

const fato = (m, B) => { for (let i = 0; i < 9; i++) { const a = Math.PI * (0.62 + i / 8 * 0.76), x = Math.sin(a) * 0.3, z = Math.cos(a) * 0.27; m.o(B.capa).cone(x, 0.62, z - 0.02, 0.1, 0.24, i % 2 ? '#3a2f52' : '#2a2038', { r: [Math.PI - 0.15, 0, 0], s: 5 }).o(B.capa2).cone(x * 1.3, 0.33, z * 1.35 - 0.02, 0.13, 0.42, i % 2 ? '#2a2038' : '#1f172c', { r: [Math.PI - 0.12, 0, 0], s: 5 }); } };
export const GENTE = {
  ferreira: { nome: 'Ferreira', f: 1, pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', estilo: 'coque', faixa: '#e39a12', roupa: '#7c3b46', roupa2: '#5e2a35', avental: '#c9a27a', nua: 1, punho: '#5a3426', voz: 360 },
  guarda: { nome: 'Guarda', pele: '#e0a67c', pele2: '#c48a62', cabelo: '#d9d3cc', barba: '#d9d3cc', estilo: 'elmo', roupa: '#5b7488', roupa2: '#43586a', arma: 'lanca', voz: 200 },
  menina: { nome: 'Bia', f: 1, pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2020', estilo: 'tapa', roupa: '#e8607e', roupa2: '#c0425f', saia: 1, alto: 0.78, voz: 520 },
  mestra: { nome: 'Mestra Aurora', f: 1, pele: '#e6bb95', pele2: '#c99a72', cabelo: '#e6e9ee', cabelo2: '#c2c8d2', sobr: '#c2c8d2', estilo: 'coque', roupa: '#8166b8', roupa2: '#5f4a92', cinto: '#ffffff', saia: 1, voz: 390 },
  avo: { nome: 'Avó Kiesse', f: 1, pele: '#7a4a30', pele2: '#5f3824', cabelo: '#e6e1da', estilo: 'turbante', lenco: '#ff9a3c', lenco2: '#2fa89a', roupa: '#e2434a', roupa2: '#b52c3a', avental: '#ffd23c', saia: 1, voz: 330 },
  padeiro: { nome: 'Tomás, o padeiro', pele: '#e3ad84', pele2: '#c98f66', cabelo: '#5a3426', bigode: '#5a3426', estilo: 'cozinheiro', roupa: '#f4efe6', roupa2: '#d3c9b8', avental: '#e8b45a', largo: 1.12, voz: 210 },
  mae: { nome: 'Mãe', f: 1, pele: '#b9774c', pele2: '#9c5f3a', cabelo: '#2a1a1c', estilo: 'coque', roupa: '#c2506a', roupa2: '#973a52', saia: 1, avental: '#f3e2c4', voz: 400 },
  pai: { nome: 'Pai', pele: '#a8683f', pele2: '#8c5230', cabelo: '#1f1418', estilo: 'curto', barba: '#1f1418', roupa: '#3f8a66', roupa2: '#2c6a4c', largo: 1.08, alto: 1.06, voz: 170 },
  ines: { nome: 'Inês', f: 1, pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', cabelo2: '#6b3119', estilo: 'comprido', roupa: '#46ad84', roupa2: '#2f8462', cinto: '#ffd23c', saia: 1, laco: '#ffd23c', voz: 440 },
  princesa: { nome: 'Princesa Inês', f: 1, pele: '#ecb992', pele2: '#d2966c', cabelo: '#8a4425', cabelo2: '#6b3119', estilo: 'comprido', roupa: '#f083ac', roupa2: '#cc5c88', cinto: '#ffffff', saia: 1, coroa: 1, voz: 440 },
  nzinga: { nome: 'Professora Nzinga', f: 1, pele: '#7a4428', pele2: '#5f321c', cabelo: '#1f1418', estilo: 'afro', oculos: '#1c1320', roupa: '#2f7fe0', roupa2: '#1f5fb0', cinto: '#ffd23c', saia: 1, voz: 380 },
  kiala: { nome: 'Senhor Kiala', pele: '#6b3f28', pele2: '#52301e', cabelo: '#e6e1da', barba: '#e6e1da', estilo: 'chapeu', chapeu: '#e8c07a', chapeu2: '#c99a4a', roupa: '#4f8a5a', roupa2: '#396843', arma: 'cajado', voz: 160 },
  cacador: { nome: 'Nuno, o caçador', pele: '#c98a5e', pele2: '#a96f48', cabelo: '#3a2a20', estilo: 'chapeu', chapeu: '#4f7a3a', chapeu2: '#38592a', roupa: '#6b8a4a', roupa2: '#4d6833', armaE: 'arco', voz: 220 },
  marinheira: { nome: 'Rosa, a marinheira', f: 1, pele: '#8a5234', pele2: '#6f3f27', cabelo: '#1f1418', estilo: 'lenco', lenco: '#d0304a', roupa: '#eef3f7', roupa2: '#c6d2dc', riscas: '#2d6fd2', arma: 'espada', voz: 370 },
  gigante: { nome: 'Golias', pele: '#d9a27a', pele2: '#bd845c', cabelo: '#a8552a', estilo: 'careca', barba: '#c2652e', roupa: '#7a5a45', roupa2: '#5b4232', largo: 1.5, alto: 1.55, nua: 1, voz: 105 },
  darian: { nome: 'Darian', pele: '#e6ab80', pele2: '#c98a5c', cabelo: '#bf5226', brilho: '#ec8b4c', estilo: 'crespo', sardas: '#8c3517', roupa: '#2f7a54', roupa2: '#1f573b', ombro: '#d59a3e', punho: '#e9dcc6', cinto: '#d59a3e', nua: 1, largo: 1.16, alto: 1.1, arma: 'martelo', voz: 250 },
  mira: { nome: 'Mira', f: 1, pele: '#7b472b', pele2: '#5f341f', cabelo: '#17121f', brilho: '#4a4166', estilo: 'afro', goggles: 1, roupa: '#22a79c', roupa2: '#157a75', cinto: '#ff8f3c', bota: '#8a4a28', arma: 'remo', voz: 480 },
  faca: { nome: 'Bandido', estilo: 'corvo', roupa: '#4a4166', roupa2: '#2f2a44', pele: '#2f2a44', lenco: '#d0304a', arma: 'faca', voz: 180 },
  arqueiro: { nome: 'Arqueira do Corvo', estilo: 'corvo', roupa: '#2f5a5a', roupa2: '#1f4042', pele: '#1f4042', lenco: '#d0304a', arma: 'arco', voz: 190 },
  bombista: { nome: 'Bombista do Corvo', estilo: 'corvo', roupa: '#6b4a35', roupa2: '#4a3224', pele: '#4a3224', lenco: '#d0304a', arma: 'bomba', voz: 175 },
  machadao: { nome: 'Machadão', estilo: 'corvo', orelhas: 1, roupa: '#5a4668', roupa2: '#3a2c48', pele: '#a4663a', luva: '#a4663a', nua: 1, lenco: '#d0304a', largo: 1.42, alto: 1.55, arma: 'machado', cinto: '#ffc22e', voz: 120 },
  flecha: { nome: 'Flecha Fria', f: 1, estilo: 'capuz', cara: 1, pele: '#ecd9d0', pele2: '#cbb5b0', cabelo: '#ffffff', roupa: '#7fc8f0', roupa2: '#4a94c8', capa: '#dff3fb', capa2: '#a8d4ec', iris: '#2f7fe0', barba: '#23405f', alto: 1.18, arma: 'arco', voz: 400 },
  polvora: { nome: 'Pólvora', pele: '#d99a6c', pele2: '#b87a4c', cabelo: '#ff7a1f', brilho: '#ffb52e', estilo: 'crespo', oculos: '#ffc22e', barba: '#ff7a1f', roupa: '#c9682e', roupa2: '#8a4420', cinto: '#2c2436', largo: 1.2, alto: 1.28, arma: 'canhao', voz: 260 },
  barao: { nome: 'Barão Corvo', estilo: 'corvo', coroa: 1, roupa: '#3a2f52', roupa2: '#241a34', pele: '#241a34', luva: '#8c2038', cinto: '#ffc22e', lenco: '#8c2038', capa: '#2a2038', semCapa: 1, extra: fato, largo: 1.12, alto: 1.5, arma: 'espada', lam: 4, voz: 140 },
  espelho: { nome: 'Cavaleiro-Espelho', estilo: 'crespo', pele: '#dfe7ee', pele2: '#c3ccd6', cabelo: '#9aa7b6', brilho: '#ffffff', roupa: '#cfd8e2', roupa2: '#a9b6c4', calca: '#8896a6', bota: '#6d7a8a', capa: '#ffffff', capa2: '#d5dde6', arma: 'espada', voz: 300 },
  mascarado: { nome: 'O Mascarado', pele: '#c08a68', pele2: '#a06f50', cabelo: '#2b2430', estilo: 'lenco', lenco: '#d0304a', faixa: '#ffc22e', roupa: '#2b2430', roupa2: '#1c1320', capa: '#d0304a', capa2: '#9c1f38', arma: 'espada', lam: 1, voz: 240 },
  cavaleiro: { nome: 'Cavaleiro Vazio', estilo: 'fechado', roupa: '#8fa0b8', roupa2: '#5f6f88', pele: '#5f6f88', calca: '#4a5468', bota: '#3a4254', luva: '#5f6f88', ombro: '#c5d0de', pluma: '#ff4f93', capa: '#8c2050', capa2: '#6b1640', largo: 1.15, alto: 1.2, arma: 'espada', armaE: 'escudo', voz: 150 },
  malakar: { nome: '???', estilo: 'corvo', roupa: '#3a2166', roupa2: '#1f1038', pele: '#1f1038', lenco: '#1f1038', alto: 1.35, capa: '#2c1c46', capa2: '#1c1030', voz: 90 },
};
/* Faz uma pessoa da história, já com a arma na mão */
export function criaGente(q, mais) { const c = { ...GENTE[q], ...mais }, b = pessoa(c, { tinta: c.alto > 1.3 ? 0.022 : 0.026 }); if (c.arma) empunha(b, c.arma, c.lam || 0, c.arma === 'arco' ? 'maoE' : 'maoD'); if (c.armaE) empunha(b, c.armaE, 0, 'maoE'); b.quem = q; b.nome = c.nome; return b; }
