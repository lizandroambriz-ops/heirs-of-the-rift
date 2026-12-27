// Amostrador: lê acontecimentos e mistura-os num anel (o fim liga ao começo). gcc -O3 -march=native -ffast-math toca.c -o toca -lm
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <stdint.h>
typedef struct { int64_t pos; int32_t n; int32_t laco; double passo, ini, dura; float gl, gr, envio, ata, sol, brilho, larg; int32_t pad; } Ev;
int main(int c, char **v) {      // toca banco.f32 ev.bin L saida.f32 [anel=1]
  int fd = open(v[1], O_RDONLY); struct stat s; fstat(fd, &s); const float *B = mmap(0, s.st_size, PROT_READ, MAP_PRIVATE, fd, 0); FILE *f = fopen(v[2], "rb"); fseek(f, 0, SEEK_END); long ne = ftell(f) / sizeof(Ev); rewind(f); Ev *E = malloc(ne * sizeof(Ev)); if (fread(E, sizeof(Ev), ne, f) != (size_t)ne) return 2; fclose(f);
  long L = atol(v[3]); int anel = c > 5 ? atoi(v[5]) : 1; float *O = calloc(L * 4, sizeof(float));
  for (long i = 0; i < ne; i++) { Ev *e = &E[i]; const float *a = B + e->pos * 2; double N = e->n - 3; double fim = e->dura + e->sol, ls = N * 0.42, le = N - 0.06 * 44100, xf = 0.22 * 44100; if (xf > (le - ls) * 0.45) xf = (le - ls) * 0.45; int laco = e->laco && le - ls > 9000; long n0 = (long)ceil(e->ini); double p = (n0 - e->ini) * e->passo; float zl = 0, zr = 0, k = e->brilho; 
    for (long t = 0; t < (long)fim; t++, p += e->passo) { double q = p; float x = 0; if (laco) { while (q > le) q -= (le - ls); if (q > le - xf && p > ls) x = (q - (le - xf)) / xf; } else if (q >= N) break;
      long j = (long)q; float u = q - j; if (j < 1) j = 1; float l, r;
      #define H4(o, ch) ({ const float *w = a + (o) * 2 + ch; float y0 = w[-2], y1 = w[0], y2 = w[2], y3 = w[4]; float c1 = 0.5f * (y2 - y0), c2 = y0 - 2.5f * y1 + 2 * y2 - 0.5f * y3, c3 = 0.5f * (y3 - y0) + 1.5f * (y1 - y2); ((c3 * u + c2) * u + c1) * u + y1; })
      l = H4(j, 0); r = H4(j, 1); if (x > 0) { double q2 = q - (le - ls); long j0 = j; float u0 = u; j = (long)q2; if (j < 1) j = 1; u = q2 - (long)q2; float l2 = H4(j, 0), r2 = H4(j, 1), g1 = cosf(x * 1.5708f), g2 = sinf(x * 1.5708f); l = l * g1 + l2 * g2; r = r * g1 + r2 * g2; j = j0; u = u0; }
      float g = 1; if (t < e->ata) g = t / e->ata; if (t > e->dura) { float y = 1 - (t - e->dura) / e->sol; g *= y * y; } if (k > 0) { zl += (l - zl) * k; zr += (r - zr) * k; l = zl; r = zr; } float m = (l + r) * 0.5f, d = (l - r) * 0.5f * e->larg; l = (m + d) * g * e->gl; r = (m - d) * g * e->gr; long w = n0 + t; if (anel) { w %= L; if (w < 0) w += L; } else if (w < 0 || w >= L) continue; float *o = O + w * 4; o[0] += l; o[1] += r; o[2] += l * e->envio; o[3] += r * e->envio; } }
  f = fopen(v[4], "wb"); fwrite(O, sizeof(float), L * 4, f); fclose(f); return 0; }
