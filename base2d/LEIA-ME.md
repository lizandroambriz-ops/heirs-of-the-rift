# O jogo das fendas: manual

Isto é uma cópia do manual do jogo 2D. Está aqui só porque o 3D se constrói a partir das partes dele: `src/`, `voz/` e `gravar/`. Os testes e o plano de que fala ficaram no repositório do 2D.

## O que é

Jogo de aventura medieval em 2D, visto de cima, para telemóvel e computador. É para crianças dos 5 aos 12 anos. É feito em família.

- Título: **Os Herdeiros das Fendas**, com "Força e Saber" por baixo (aprovado a 24-12-2026). Até à versão 8 chamava-se Luís e as Fendas.
- O herói tem o nome que quem joga escolher, e a aldeia também.
- Joga-se num artefacto privado do Claude.

## O que nunca se pode perder

1. **Força e cabeça, sempre juntas.** O jogo treina força, lógica, matemática, inglês e cultura geral. Nenhum capítulo se fecha só com a espada.
2. **Os jogos guardados continuam sempre.** A chave é `luis-e-as-fendas-2` no `localStorage`, com `v: 5`. Não mudar a chave, nem se o título mudar. Um campo novo ganha valor em `novoLuis()`; o que é da aldeia passa por `poeVila()`.
3. **Jogam crianças.** Não há conversa com desconhecidos. A dois, só há quatro frases fixas. Nada de sangue nem de violência a sério.
4. **As personagens são nossas.** Desenhadas de raiz, nunca copiadas de outros jogos, filmes ou animes.
5. **A regra da casa:** quem tem mais nível é mais forte; quem vence sobe; um empate resolve-se à Velho Oeste.
6. **O link só muda depois dos testes.** E, no fim, diz-se à família o que foi testado e o que não foi.

## Como se constrói

```
node montar.js
```

Junta as partes de `src/` e faz duas páginas: `index.html` (a que se joga) e `teste.html` (igual, mas com as variáveis à vista, para os robôs). Não há bibliotecas nem servidor. A ordem das partes está em `src/pagina.html`, nas marcas `/*@ficheiro*/`.

Ao lado de `index.html` vai a pasta `voz/`, com as frases gravadas que o jogo lê em voz alta. Sem ela o jogo funciona na mesma, mas calado.

## Mapa do código

| Ficheiros | O que têm |
| --- | --- |
| `0-mapas` | Mapas (Natural Earth, domínio público) e bandeiras (country-flag-icons, MIT) |
| `1-regras`, `1b` a `1e` | Regras e números: fendas, chefes, níveis, aldeia, trabalhadores, ataques. Não desenham nada |
| `1f-capitulos` | Regras dos capítulos 1 a 4: onde vai a história, o Azrakh, o exame, os colegas, o torneio e as categorias |
| `1g-perguntas` | As perguntas dos capítulos 1 a 4. Para juntar perguntas, basta juntar linhas às listas |
| `1h-livro` | O livro dos 20 capítulos: quando está feito cada um (`FEITO_C`), que portas fecha (`ANTES_DE`), até onde esta versão já tem (`PRONTOS`) e a passagem dos jogos antigos (`poeLivro`) |
| `1i-licoes` | As perguntas dos capítulos 5 a 20, por matéria, capítulo e grau (0, 1, 2). Os temas estão em `TEMA_C` |
| `1j-casos` | Mensagens em código, suspeitos, quem mente, e a lista dos sete reinos |
| `1k-adversarios` | Nível, vida e golpes de todos os adversários dos capítulos novos, num sítio só |
| `1l-reinos` | Os seis campeões, os nove países dos dragões e as regras da kiela |
| `1m-ultimos` | Capítulos 17 a 20: dividir pelos quatro portões, as quatro memórias, o mural do tempo, as cinco portas, os três finais (`J.final`, `J.feitos.fim_*`) e os andares da Fenda Sem Fim |
| `2-mundo`, `2b` a `2f` | O mundo em movimento: inimigos, luta, multidão, muralha, povo, modo a dois |
| `2g-academia` | A Academia: recreio, salas, pista do Golias, Boneco de Pau e lutas do torneio |
| `2h-peleja` | Lutas com muita gente: equipas de três contra três e todos contra todos |
| `2i-lugares`, `2j-abismos` | Os sítios novos: Coliseu, ruínas dos Guardiões e esconderijo dos Sete Abismos |
| `2k-ultimos` | A escola velha, a memória do Malakar (`M.mem`, onde não se ganha nem se perde), as cinco portas, a Fenda Sem Fim e a ajuda dos seis campeões na grande batalha |
| `3-personagens`, `3b` a `3h` | Desenhos de pessoas, bichos, armas, casas e muralhas |
| `3i-herdeiros` | Desenhos do Azrakh, do Darian, da Mira, do Boneco de Pau, da Academia, da placa e da capa de campeão |
| `3j-lugares`, `3k-abismos` | Desenhos dos sítios novos, dos Guardiões, do Vigia, do espião, do Malakar e do mapa dos reinos |
| `3l-reinos` | Desenhos dos seis campeões e do Cavaleiro Sem Nome |
| `3m-ultimos` | Desenhos do Malakar e da Aurora em novos, das sombras, da escola velha, do mural, das portas e das correntes do Darian |
| `4-cenario`, `4b` | Chão, árvores, fendas, objetos |
| `5-cenas`, `5b`, `5c` | Cenas ilustradas da história. Em `5c` estão a noite da sombra, o recreio, o barco e o pódio. Em `5d` e `5e`, as dos capítulos 5 a 12, em `5f` as de 13 a 16 e em `5g` as de 17 a 20 e os três finais (`EPILOGOS`) |
| `6-som` | Som e música, feitos na hora |
| `6b-voz` | A voz que lê: passa o que está escrito a palavras ditas (números, contas, horas, inglês no meio do português, o nome de quem joga) e toca as gravações. Tem a sua própria caixa: `luis-e-as-fendas-voz` (1 = lê, 0 = não lê, vazia = ainda não se perguntou) |
| `7-historia`, `7e`, `7f`, `7g` | Todas as conversas. Para mudar um texto, muda-se aqui. Em `7g` estão as dos capítulos 1 a 4, em `7h` as de 5 a 8 em `7k` as de 9 a 12, em `7m` as de 13 a 16 e em `7n` as de 17 a 20 |
| `7b-enigmas`, `7d-jogos` | Os enigmas e os jogos de lógica, matemática, inglês e cultura geral |
| `7i-licoes`, `7j-casos`, `7l-kiela` | As lições no ecrã e os enigmas novos: pôr por ordem, pistas para três, mensagem em código, suspeitos, quem mente, o tabuleiro da kiela e dividir pelos quatro portões |
| `8-jogo`, `8b` a `8i` | O ecrã: comandos, cartões, lojas, mapas, modo a dois |
| `8j-capitulos` | O ecrã dos capítulos 1 a 4: nome da aldeia, visitas, carta, exame, Azrakh e torneio |
| `8k-lugares` | Entrar e sair dos sítios novos, e o ecrã dos capítulos 5 a 8. `CAPS_V[n]` diz o que cada capítulo faz na aldeia |
| `8l-livro` | O livro da história: resumos, capítulos extra dos jogos antigos e aviso de capítulos novos |
| `8m-abismos` | O ecrã dos capítulos 9 a 12 |
| `8n-reinos` | O ecrã dos capítulos 13 a 16 |
| `8o-ultimos` | O ecrã dos capítulos 17 a 20, a escolha do final e a Fenda Sem Fim |
| `8p-voz` | O que se lê em cada ecrã, os altifalantes e o cartão «Leio para ti?» |
| `pagina.html` | A página, o estilo e a ordem das partes |
| `gravar/` | As ferramentas que gravam as frases. Tem o seu próprio `LEIA-ME.md` |
| `voz/` | As frases gravadas. Nunca se mexe à mão: quem a faz é `gravar/grava.py` |

## Regras do código

- Todas as partes partilham o mesmo espaço: nomes de topo têm de ser únicos. Confirmar com `node teste/nomes.js` (J, para, gente e e são falsos alarmes).
- As regras (1 e 2) nunca tocam no ecrã. Avisam com `diz(tipo, dados)`, e o ecrã responde em `REACOES` (8), `REACOES_V` (8b, 8c, 8i) e `REACOES_N` (8d).
- `J` é tudo o que se guarda. `M` é o mundo onde se está agora.
- Desenha-se com `F` (forma com contorno), `D` (detalhe), `E` e `e` (elipses), `T` e `linha` (traços), `grupo` e `ator`. `(0,0)` é o chão entre os pés.
- Cartões: `abre({...})`, `loja({...})`, `segue()`, `fecha()`. Conversas: `fala(linhas, depois)`.
- Nos textos, `{N}` é o nome do jogador, `{V}` é o nome da aldeia e `{o|a}` escolhe a palavra para rapaz ou rapariga.
- As habilidades são seis e estão em `HABS`: força, lógica, matemática, inglês, cultura e aldeia. Nunca escrever a lista à mão.
- O que já aconteceu na história guarda-se em `J.feitos`. `J.feitos.porCapitulos` só existe nos jogos novos: é ele que fecha a primeira fenda até ao exame e a segunda até ao torneio. Num jogo antigo, a Academia e o torneio são um extra e não fecham portas.
- Português de Portugal e de Angola, frases curtas, sem gíria.
- **Um texto novo tem de ser gravado**, senão quem ainda não sabe ler não o ouve. Ver `gravar/LEIA-ME.md`.
- Um texto que aparece num sítio novo do ecrã tem de ser lido em `8p-voz`. Os cartões, as conversas, os enigmas (`LE_ENIGMA`) e as dicas já se leem sozinhos.
- Nunca se lê o nome de um desenho num enigma: podia ser a resposta.

Como se junta um capítulo novo:

1. Em `1h-livro`: a condição em `FEITO_C[n]` e, se fechar uma porta, `ANTES_DE`. Subir `PRONTOS`.
2. Em `8k` e seguintes: `CAPS_V[n]` com `novidades()`, `sitio()`, `aSeguir()` e, se alguém da aldeia tiver o sinal amarelo, `sinal(q)` e `fala(q)`.
3. Se fechar uma porta, uma conversa `GUIAO.falta<n>`. Se for o capítulo de uma fenda, `GUIAO.entraCap[n]`.
4. Um sítio novo: `criarLugar(nome, ...)`, `LUGAR[nome]`, `TEMAS[nome]` e `FAZ_LUGAR['nome.ação']`.
5. Um adversário novo: a ficha em `1k`, a altura e as cores em `ALTURA` e `CORES_BICHO` (8-jogo), o corpo em `CORPOS`.
6. Nos testes: a luta em `simula20`, o robô do sítio em `sitios.js`, os cartões em `partida20` e `tam20`, e um ponto de partida em `confusao20`.

Armadilhas que já custaram tempo:

- `m.lado` é o passo lateral dos inimigos; o lado por onde entram na aldeia é `m.porL`.
- `fumo()` com x negativo precisa de `Math.abs`.
- O pedreiro pode reconstruir tudo antes de o cartão das ruínas abrir.
- As pessoas e o vendedor não podem gastar o que já está prometido a uma missão (`guardado()`).
- O relógio da aldeia pára durante os ataques.
- Um `setTimeout` que abre uma conversa pode cair em cima da pausa e prender o jogo. Usar `quandoLivre` ou `quandoDer`.
- Uma lista de perguntas acaba. Quem erra muitas vezes tem de continuar a receber perguntas: usar `tiraQ` ou `novasQ`.
- Uma casa de texto com `{o|a}` só fica certa se passar por `adapta()`.
- Uma chave de `GUIAO` escrita em dois ficheiros: ganha a última e a outra conversa desaparece sem aviso (aconteceu com `semNome`). O mesmo com os nomes do estilo, em `pagina.html`.
- Um inimigo com um campo chamado `bate` deixa de levar golpes: `bate` é a marca das peças dos jogos (cristais, bolhas). A força de um lutador contra os outros chama-se `bateE`.
- Uma lista de um ficheiro posterior não se pode usar enquanto a página carrega, só depois.
- Uma cena da história que espera por outra carta pode nunca chegar a aparecer, e a história pára. `quandoDer(novidades)` já trata disso com `M.novidade`; quem abrir uma carta logo à chegada à aldeia tem de pôr `M.novidade = 1` (ver `cartaRelatorio`).

## Como se testa

Precisa de Node, Playwright e Chrome. Antes de atualizar o link, correm todos estes:

| Teste | O que confirma |
| --- | --- |
| `node teste/nomes.js` | Não há nomes repetidos |
| `node teste/simula9.js 3 .6` | A história acaba e os níveis pedidos são possíveis |
| `node teste/simula9.js luta 30` | O Boneco de Pau e os três rivais do torneio são justos para quem joga mal e para quem joga bem |
| `NR=2 node teste/raides9.js 6 .3 2` | Os ataques não são fáceis nem difíceis de mais |
| `MAX=900 node teste/partida9.js .6 s9 1 .4 .95` | Um robô joga a história inteira na página verdadeira (`ATE=cap4` para parar no fim do torneio) |
| `node teste/tam9.js` | Todos os cartões e perguntas cabem em sete tamanhos de ecrã |
| `node teste/antigos9.js` | 45 jogos guardados antigos (versões 2 a 8) continuam a abrir, com o mesmo nível |
| `node teste/confusao9.js 90`, `node teste/confusao8.js 90` e `node teste/confusao7.js 80` | Carregar em tudo à sorte não parte nada nem prende o jogo |
| `node teste/alarme8.js 3 1 1 .5` | Aviso, ataque e fim, na aldeia |
| `node teste/simulaD.js juntos 20 .6 .6` e `node teste/pubD.js` | O modo a dois |
| `node teste/pub9.js` e `node teste/pub8.js` | A página final, só com toques: um jogo novo e um jogo já começado |
| `node teste/licoes.js 200` | As perguntas dos capítulos 5 a 20 têm sempre uma, e uma só, resposta certa |
| `node teste/simula20.js 24` | As lutas dos capítulos novos são justas, com quatro jeitos de jogar (`POBRE=1` para um herói fraco, `SO=vigia,oito` para escolher). Com `REAL=1` usa os heróis verdadeiros de `guardados13.json` (ou, com `REAL=/tmp/x`, os que `partida20` guardou com `GUARDA9=/tmp/x`): é o teste que conta, porque quem está mais bem preparado encontra inimigos mais fortes |
| `node teste/golpe20.js` | Em cada luta nova, cada arma fere mesmo o adversário |
| `MAX=2400 ATE=cap12 node teste/partida20.js .6 w11 1 .4 .5` | Um robô joga do princípio até ao fim do capítulo 12, na página verdadeira (`DE=v11_torre` para começar na Torre dos Dragões; sem `ATE` vai até ao fim da história; `FINAL=Libertar` escolhe o final; `GUARDA9=/tmp/x` guarda um jogo no princípio de cada capítulo) |
| `node teste/historia20.js` | Um ataque à aldeia nunca tapa uma cena da história |
| `node teste/chega20.js` | Nos sítios novos chega-se a pé a tudo o que se tem de tocar |
| `node teste/tam20.js` | Os cartões, os sítios e os enigmas dos capítulos novos cabem em sete tamanhos de ecrã |
| `node teste/antigos20.js` | 118 jogos guardados (versões 2 a 13) continuam a abrir, com o mesmo nível |
| `node teste/confusao20.js 260` | Carregar em tudo à sorte, nos capítulos novos, não parte nada nem prende o jogo |
| `node teste/pausa20.js` | Quem faz uma pausa mesmo a seguir a uma vitória não perde a história nem fica com o jogo parado |
| `node teste/voz20.js` | A leitura em voz alta: os números e o inglês dizem-se bem, as gravações existem todas e tocam, cada ecrã lê o que mostra, nada dá a resposta, o altifalante cabe em todos os tamanhos, e sem gravações o jogo fica como era |
| `VOZ=1 node teste/tam20.js`, `tam9.js`, `confusao20.js 160`, `partida20.js ...` | Os mesmos testes com a leitura ligada. As frases que faltam gravar ficam em `OUVIDAS=/tmp/x.jsonl`; veem-se com `node teste/voz20.js falta /tmp/x.jsonl` |

Antes de mudar o jogo, guardam-se jogos da versão que está no link, para o teste dos jogos antigos: ver `teste/guardados8.js` e `teste/velho8.html`.

Os robôs não substituem pessoas. Ainda por testar por pessoas: se as perguntas são fáceis ou difíceis de mais para cada idade, se a final com o Darian é justa, a voz que lê (o sotaque, a velocidade e o volume só se avaliam com ouvidos), dois aparelhos com a sala verdadeira e o ritmo dos ataques à aldeia.

## Como se atualiza o link

1. `node montar.js` e todos os testes.
2. Fazer um commit da versão nova e enviá-lo para o GitHub.
3. Ver a versão que está no artefacto e enviar por cima dela `index.html` e, se os textos mudaram, `voz/indice.json` e os ficheiros novos de `voz/`. Os ficheiros de `voz/` que já não existem tiram-se do link (`grava.py` diz quais são). As capacidades são `{ui: {claims: "all"}, room: {}}`.
4. Escrever em `PLANO3.md` o que mudou.

## História das versões

| Versão | Data | O que trouxe |
| --- | --- | --- |
| v1 | 22-12-2026 | O primeiro jogo: vila, quatro fendas, níveis |
| v2 | 23-12 | Luta a sério, desafios, história, armas e a vila para fortalecer |
| v3 | 23-12 | Pais presos pelos dragões, Torre dos Enigmas, armas e poderes à escolha, multidão com contas |
| v4a e v4b | 23-12 | Dificuldade que cresce, transformação em dragão, elementos, jogos novos, aldeia com horta e mercado |
| v5 | 23-12 | Segunda parte: nove dragões, mar, tempestade, grande batalha e a Besta |
| v6 | 23-12 | Níveis 1, 2, 3, cinco habilidades, escolher nome e personagem |
| v7 | 23-12 | Jogar a dois, no mesmo aparelho ou em dois |
| v8 | 24-12 | Fortaleza à volta da aldeia, habitantes, trabalhadores, ataques e reconstrução |
| v9 | 24-12 | Nome novo, barra da Matemática, nome da aldeia à escolha e capítulos 1 a 4: a sombra do Azrakh, a Academia com o Darian e a Mira, e o Torneio dos Aprendizes |
| v11 | 24-12 | Capítulos 5 a 12: os quatro portões, o Coliseu, as ruínas dos Guardiões, os Sete Abismos, a traição do Darian e o livro dos 20 capítulos (inclui a v10, que não chegou ao link) |
| v12 | 24-12 | Capítulos 13 a 16: os nove países dos dragões, as asas do Azrakh, o Torneio dos Sete Reinos com seis campeões, o jogo da kiela e o Cavaleiro Sem Nome |
| v13 | 24-12 | Capítulos 17 a 20: a grande batalha com os seis campeões, a escola velha e a memória do Malakar, as cinco portas, o Darian de volta, três finais e a Fenda Sem Fim |
| v14 | 25-12 | A leitura em voz alta, em português e em inglês, para quem ainda não sabe ler: conversas, história, cartões, enigmas, perguntas das lutas e dicas |

Cada versão é um commit no repositório do 2D (privado), com o seu `index.html` e o seu `src/`. Para ver todas: `git log --oneline`.

## Onde estamos e o que vem a seguir

O estado mais recente está no fim de `PLANO3.md`.

- Os 20 capítulos estão divididos em cinco categorias: Aprendiz, Guerreiro, Elite, Campeão e Lendário. Quatro capítulos em cada uma.
- Os 20 capítulos estão completos, com número, título, história, luta e cabeça. A história tem três finais: Vencer, Libertar (precisa do nome que se descobre no capítulo 18) e Guardar (abre a Fenda Sem Fim, no mapa). Depois do fim, veem-se os outros no livro, no capítulo 20.
- Quem já ia mais à frente encontra os capítulos novos no livro da história, dentro do mapa. Jogam-se quando se quiser e não fecham nada.
- O que ainda não foi feito da proposta: o menu com cinco portas (Mundo, História, Combate, Personagens, Online) e torneios que se repetem com adversários mais fortes.
