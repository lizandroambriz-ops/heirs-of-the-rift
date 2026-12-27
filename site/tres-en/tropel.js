/* =====================================================================
   TROPEL: muita gente de uma vez. Fotografa-se um boneco a andar, em
   quatro posições; cada fotografia é uma peça parada, que se repete as
   vezes que for preciso quase sem custo para o telemóvel.
   ===================================================================== */
import { T, TAU } from './base.js';
import { COR_MUNDO, materialTinta } from './formas.js';

const _v = new T.Vector3();
/* Junta numa só malha o boneco tal como está agora, com o que tiver nas mãos */
export function fotografa(b) {
  const pai = b.parent, p0 = b.position.clone(), r0 = b.rotation.clone(); b.removeFromParent(); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); b.updateMatrixWorld(true); const pos = [], nor = [], sua = [], cor = [], luz = [], idx = [];
  b.traverse(q => {
    if (!q.isMesh || !q.visible || !q.material.isMeshToonMaterial) return; const g = q.geometry, A = g.attributes, n = A.position.count, b0 = pos.length / 3, esq = q.isSkinnedMesh ? q.skeleton : null; if (!A.sua || !A.luz) return;
    const mats = esq ? esq.bones.map((o, i) => new T.Matrix4().multiplyMatrices(o.matrixWorld, esq.boneInverses[i]).multiply(q.bindMatrix)) : [q.matrixWorld.clone()], ns = mats.map(m => new T.Matrix3().getNormalMatrix(m));
    for (let i = 0; i < n; i++) { const k = esq ? A.skinIndex.getX(i) : 0; _v.fromBufferAttribute(A.position, i).applyMatrix4(mats[k]); pos.push(_v.x, _v.y, _v.z); _v.fromBufferAttribute(A.normal, i).applyMatrix3(ns[k]).normalize(); nor.push(_v.x, _v.y, _v.z); _v.fromBufferAttribute(A.sua, i); const l = _v.length(); if (l > 0.01) _v.applyMatrix3(ns[k]).normalize(); sua.push(_v.x, _v.y, _v.z); cor.push(A.color.getX(i), A.color.getY(i), A.color.getZ(i)); luz.push(A.luz.getX(i)); }
    for (const i of g.index.array) idx.push(b0 + i);
  });
  const g = new T.BufferGeometry(), P = (n, l, k) => g.setAttribute(n, new T.Float32BufferAttribute(l, k)); P('position', pos, 3); P('normal', nor, 3); P('sua', sua, 3); P('color', cor, 3); P('luz', luz, 1); g.setIndex(idx); g.userData.fica = true; b.position.copy(p0); b.rotation.copy(r0); if (pai) pai.add(b); return g;
}
/* As quatro fotografias de quem anda. pede() faz o boneco, mexe(b, f) põe-no a meio do passo */
const ALBUM = new Map();
export function album(chave, pede, mexe, n = 4) { let l = ALBUM.get(chave); if (!l) { const b = pede(); l = []; for (let k = 0; k < n; k++) { mexe(b, k / n * TAU, k); l.push(fotografa(b)); } l.boneco = b; ALBUM.set(chave, l); } return l; }
export const temAlbum = chave => ALBUM.has(chave);

/* Põe-se tudo de novo a cada quadro: poe(chave, geometria, x, y, z, ry, e, cor). cor = [r, g, b] a multiplicar (mais de 1 clareia) */
export class Tropel {
  constructor(pai) { this.g = new T.Group(); pai.add(this.g); this.t = new Map(); }
  comeca() { for (const l of this.t.values()) l.n = 0; }
  poe(chave, geo, x, y, z, ry = 0, e = 1, cor = null, op = null) {
    let l = this.t.get(chave); if (!l) this.t.set(chave, l = { g: typeof geo === 'function' ? geo() : geo, n: 0, cap: 16, max: 0, M: new Float32Array(256), C: new Float32Array(48), op: op || {} });
    if (l.n >= l.cap) { l.cap *= 2; const M = new Float32Array(l.cap * 16), C = new Float32Array(l.cap * 3); M.set(l.M); C.set(l.C); l.M = M; l.C = C; }
    const i = l.n++ * 16, j = i / 16 * 3, M = l.M, c = Math.cos(ry), s = Math.sin(ry), n = typeof e === 'number', ex = n ? e : e[0], ey = n ? e : e[1], ez = n ? e : e[2]; M[i] = c * ex; M[i + 1] = 0; M[i + 2] = -s * ex; M[i + 3] = 0; M[i + 4] = 0; M[i + 5] = ey; M[i + 6] = 0; M[i + 7] = 0; M[i + 8] = s * ez; M[i + 9] = 0; M[i + 10] = c * ez; M[i + 11] = 0; M[i + 12] = x; M[i + 13] = y; M[i + 14] = z; M[i + 15] = 1; if (cor) { l.C[j] = cor[0]; l.C[j + 1] = cor[1]; l.C[j + 2] = cor[2]; } else l.C[j] = l.C[j + 1] = l.C[j + 2] = 1;
  }
  acaba() {
    for (const l of this.t.values()) {
      if (l.n > l.max) { this.tira(l); l.max = l.cap; const op = l.op, faz = mat => { const m = new T.InstancedMesh(l.g, mat, l.max); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(l.max * 3).fill(1), 3); m.frustumCulled = false; this.g.add(m); return m; }; l.m = faz(op.mat || COR_MUNDO); l.m.castShadow = !!op.sombra; l.m.receiveShadow = false; if (op.tinta !== 0) { l.c = new T.InstancedMesh(l.g, materialTinta(op.tinta || 0.035), l.max); l.c.frustumCulled = false; this.g.add(l.c); } }
      if (!l.m) continue; l.m.visible = l.n > 0; if (l.c) l.c.visible = l.n > 0; if (!l.n) continue; const u = l.n * 16; l.m.instanceMatrix.array.set(l.M.subarray(0, u)); l.m.instanceMatrix.needsUpdate = true; l.m.instanceColor.array.set(l.C.subarray(0, l.n * 3)); l.m.instanceColor.needsUpdate = true; l.m.count = l.n; if (l.c) { l.c.instanceMatrix.array.set(l.M.subarray(0, u)); l.c.instanceMatrix.needsUpdate = true; l.c.count = l.n; }
    }
  }
  tira(l) { for (const k of ['m', 'c']) if (l[k]) { l[k].removeFromParent(); l[k].dispose(); l[k] = null; } }
  larga() { for (const l of this.t.values()) this.tira(l); this.t.clear(); }
}
