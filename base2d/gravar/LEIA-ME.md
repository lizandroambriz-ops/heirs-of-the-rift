# As gravações da voz

O jogo lê em voz alta o que aparece escrito, para quem ainda não sabe ler. A voz está gravada em ficheiros, na pasta `voz/`, porque o navegador que a app do Claude usa no Android não tem voz própria.

## Quando é preciso gravar

Quando se muda ou se junta um texto. Uma frase que não está gravada não se ouve: monta-se com bocados de outras, se houver, ou fica calada. O jogo continua na mesma.

## Como se faz

```
npm install acorn
pip install onnxruntime piper-tts soxr lameenc numpy
```

A voz é o Kokoro 1.0. Tira-se de `github.com/k2-fsa/sherpa-onnx/releases`, em `tts-models`, com o nome `kokoro-multi-lang-v1_0.tar.bz2`. Abre-se numa pasta, e `KOKORO` diz onde está.

| Passo | O que faz |
| --- | --- |
| 1. `node gravar/colhe.js 60` | Junta todas as frases do jogo em `frases.json`: os textos do código, com quem os diz, e as perguntas, inventadas milhares de vezes |
| 2. `node gravar/ouve.js 4` | Abre muitas vezes todos os enigmas e cartões e escreve em `ouvidas.json` o que o jogo quis dizer e não estava na lista |
| 3. O passo 1 outra vez | Junta o que o passo 2 encontrou. Repetir 1 e 2 até faltarem poucas |
| 4. `KOKORO=/pasta python3 gravar/grava.py` | Grava só o que falta e arruma tudo em `voz/`. Tudo de novo leva umas três horas (dois ao mesmo tempo: `--so 0/2` e `--so 1/2`); dez frases, segundos |
| 5. `node teste/voz20.js` | Confirma que está tudo certo |

O que já foi gravado fica guardado em `CACHE_VOZ` (no princípio, `/tmp/voz/cache`). Se essa pasta se perder, `grava.py` grava tudo outra vez. Para não ter de o fazer, `python3 gravar/grava.py --recupera` volta a pôr lá o que está em `voz/`.

No fim, `grava.py` diz que ficheiros são novos e quais se têm de tirar do link.

## Como funciona

- `src/6b-voz.js` transforma o que está escrito no que se diz: números, contas, horas, inglês no meio do português, e o nome de quem joga (que é inventado, por isso diz «o herói» ou «a heroína»). As mesmas contas correm ao gravar e ao jogar: **quem mudar estas regras tem de voltar a gravar.**
- `src/8p-voz.js` diz o que se lê em cada ecrã.
- `voz/indice.json` diz em que ficheiro está cada frase. Cada ficheiro tem umas cem frases e só se vai buscar quando é preciso.
- Cada pessoa do jogo tem uma voz (`QUEM_V` em `6b`, `ELENCO` em `grava.py`).
- **Uma palavra mal dita** corrige-se em `CERTO`, no `grava.py`: à esquerda como sai, à direita como deve sair. Só se gravam outra vez as frases que a têm. `python3 -c "import sys; sys.path.insert(0, 'gravar'); import grava; print(grava.pt_fonemas('Moxico'))"` mostra como uma palavra sai.
- `VERSAO`, em `grava.py`, sobe quando muda a maneira de cortar o princípio e o fim das frases, a velocidade ou uma voz inteira. Aí grava-se tudo de novo.
- Um programa de ditado ajuda a encontrar palavras mal ditas, mas engana-se muito em palavras soltas e não dá por um princípio cortado. Para isso é preciso ouvir.

## De quem é a voz

Kokoro-82M, de hexgrad, com licença Apache 2.0. O modo de dizer cada palavra em português de Portugal vem do espeak-ng, que só se usa ao gravar e não vai com o jogo.
