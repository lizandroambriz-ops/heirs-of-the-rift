// Compressor suave + limitador com antecipação, em anel (duas voltas). limita ent.f32 L sai.f32 ganho anel
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
int main(int c, char **v) { long L = atol(v[2]); int anel = atoi(v[5]); float G = atof(v[4]); float *x = malloc(L * 8), *y = malloc(L * 8); FILE *f = fopen(v[1], "rb"); if (fread(x, 8, L, f) != (size_t)L) return 2; fclose(f); const int A = 220; double e = 0, g = 1; float teto = 0.84; float *m = malloc(L * 4);
  for (long i = 0; i < L; i++) { float a = fabsf(x[i * 2]) * G, b = fabsf(x[i * 2 + 1]) * G; m[i] = a > b ? a : b; }
  /* o máximo das próximas A amostras */ float *mx = malloc(L * 4); for (long i = 0; i < L; i++) mx[i] = m[i]; for (int d = 1; d < A; d <<= 1) { float *t = malloc(L * 4); for (long i = 0; i < L; i++) { long j = i + d; float q = anel ? mx[j % L] : j < L ? mx[j] : 0; t[i] = mx[i] > q ? mx[i] : q; } free(mx); mx = t; }
  for (int volta = 0; volta < (anel ? 2 : 1); volta++) for (long i = 0; i < L; i++) { double s = (double)x[i * 2] * x[i * 2] + (double)x[i * 2 + 1] * x[i * 2 + 1]; s *= G * G * 0.5; e += (s - e) * (s > e ? 0.0012 : 0.00012); double r = sqrt(e) + 1e-9, k = r > 0.2 ? pow(r / 0.2, -0.33) : 1; double al = mx[i] * k > teto ? teto / (mx[i]) : k; g += (al - g) * (al < g ? 0.028 : 0.00016); double h = g; if (m[i] * h > teto) h = teto / m[i]; y[i * 2] = x[i * 2] * G * h; y[i * 2 + 1] = x[i * 2 + 1] * G * h; }
  f = fopen(v[3], "wb"); fwrite(y, 8, L, f); fclose(f); return 0; }
