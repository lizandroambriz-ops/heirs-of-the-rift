# Os Herdeiros das Fendas: notas de quem constrói

O jogo 3D é o jogo 2D inteiro, desenhado de outra maneira. As regras, a história, os cartões, as
perguntas e as missões são as do 2D, sem mudar. Só se troca quem desenha.

## Regras desta casa

0. Desde 25-12-2026 à noite, a versão principal é esta. O 2D parou na versão 15 (ver a Etapa I).
1. No jogo 2D (o artefacto e o repositório do GitHub) **só se lê**. Nunca se escreve lá.
2. As regras e os textos do 2D continuam a vir de lá, já feitos. O que é novo faz-se aqui: num módulo de `site/tres/`,
   ou em `remendos.cjs` quando é preciso trocar uma linha do 2D.
3. O link do 3D só muda depois dos testes.

## Quando o 2D muda

A cópia do 2D de que este jogo se faz está em `base2d/` (as partes, as vozes e o gravador, tal como estavam na versão 14 do 2D). O 2D parou. Se um dia mudar,
copiam-se para lá as pastas `src`, `voz` e `gravar` do repositório dele e corre-se `node montar.cjs`.

`montar.cjs` junta as partes do 2D em `site/jogo.js` e aplica
`remendos.cjs`. Se o 2D mudou num
sítio que tem remendo, ele avisa. Depois:

- Sítio novo (`criarLugar('nome')`): faz-se uma ficha em `SITIOS3['nome']` e as cores em `TEMAS`.
- Peça nova (`COISAS['x.y']`): faz-se `PECAS['x.y']`.
- Inimigo novo (`CORPOS`): faz-se `FAZ`, `MEXE`, `ALTO3` e o desenho dos cartões em `estudio3.js`.
- Personagem nova: `GENTE` em `gente.js` ou `bichos2.js`.

## Continuar noutra máquina

Está tudo no GitHub, neste repositório (`heirs-of-the-rifts`). Depois de o clonar: `node servir.cjs` para jogar, `node montar.cjs` para refazer o jogo, e `npm install` só para
os testes e a tradução.

Se o GitHub não estiver à mão, o artefacto também leva uma cópia (faz-se com `node oficina.cjs`, antes de atualizar o link). Leva em `oficina/` tudo o que não faz parte da página (quase tudo dentro de `tudo.json`). Tiram-se os ficheiros do artefacto
para `h3d/site/` e copia-se `site/oficina/oficina.txt` para `h3d/oficina.cjs`; depois, `node oficina.cjs volta`.
**Um artefacto leva no máximo 512 ficheiros.** Por isso a voz inglesa vai em ficheiros maiores (cerca de 700 KB) do que a portuguesa (300 KB).

## Mapa

| Onde | O que é |
|---|---|
| `site/jogo.js` | As partes do 2D, todas seguidas. **Não se mexe aqui**: é refeito pelo `montar.cjs` |
| `pecas/`, `remendos.cjs` | O que se junta e o que se troca no 2D |
| `site/tres/principal.js` | Liga o jogo ao 3D |
| `site/tres/vista.js` | Um quadro do mundo: câmara, avisos, quem está onde |
| `site/tres/mundo3.js`, `chao.js`, `ceu.js`, `pecas.js` | O chão, o céu e o que está parado |
| `site/tres/vivos.js`, `elenco.js`, `bonecos.js`, `gente.js`, `bichos*.js`, `armas3.js` | Quem se mexe |
| `site/tres/aldeia3.js` | A aldeia: casas, muralha, portões, horta, animais, soldados, ataques |
| `site/tres/lugares3.js`, `ultimos3.js` | Academia, Coliseu, ruínas, Abismos, cela, escola velha, cinco portas, Fenda Sem Fim |
| `site/tres/multidao3.js`, `dois3.js`, `palco3.js`, `tropel.js` | A multidão, o jogo a dois e a corrida |
| `site/tres/estudio3.js` | As personagens dos cartões, das conversas e da história |
| `site/tres/nuvem3.js` | A cópia do jogo na conta de quem joga |
| `site/tres/muralha3.js` | A muralha, os portões e a cena em que cresce |
| `site/tres/cena3.js` | O realizador: cenas de cinema dentro do mundo, sempre com «Saltar» |
| `site/tres/cinema3.js`, `cenas3.js` | As cenas da história em 3D (abertura, conversas com fundo, finais) |
| `site/tres/estrada3.js` | A estrada do herói: uma ilha por capítulo |
| `site/tres/jornada3.js` | Espada do pai, chegada a cada fenda, chefes, regresso à aldeia, armadura nova |
| `site/tres/ritmo3.js` | As conversas curtas: balão com o jogo a andar, abertura de 13 segundos, rede contra jogos parados |
| `site/tres/salto3.js` | Saltar, salto duplo, cair com força, pisar inimigos, cogumelos que atiram ao ar |
| `site/tres/acao3.js` | A batalha da chegada e as emboscadas |
| `site/tres/luz3.js` | A luz da espada: o tempo de luta, o tempo que pára, os desafios para continuar, o cartão dos crescidos |
| `site/tres/medida3.js` | À medida: a idade, a escada de cada matéria, a idade de cada pergunta e de cada enigma |
| `site/tres/pergunta3.js` | A pergunta na luta: os botões do escudo, as brechas onde errar não magoa, a peça seguinte que brilha |
| `site/tres/ajuda3.js` | Ninguém fica preso num enigma: volta-se onde se ficou, com ajuda; a frase de quem pede fica em baixo |
| `site/tres/desenhos3.js` | Desenhos que enganavam: o mapa de Angola, «Pistas para Três» |
| `robos/criancas/` | As 20 crianças a fingir: o modelo (`pagina.js`), o robô (`faz.cjs`), o que disseram e a avaliação (`AVALIACAO.md`) |
| `site/tres/dia3.js`, `vida3.js`, `leve3.js` | Dia e noite; pássaros, borboletas, fumo, folhas, trovoada; botões leves (vieram da versão 15 do 2D) |

## O que é diferente do 2D, de propósito

- A câmara roda com o dedo do lado direito. O manche anda para onde se vê.
- O jogo também se guarda na conta (só quem joga o vê). «Outros jogos» na capa mostra os outros.
- O começo dos capítulos 5, 9, 11, 16, 18 e 19 volta a tentar sozinho quando a aldeia está calma. No
  2D, se nesse instante se estiver num treino de multidão, só aparece quando se volta a entrar na aldeia.
- Dois aparelhos: os dois ficam na praça (`praca3.js`), porque nem todas as contas podem abrir salas com
  nome (`room.join`). No 2D, sem salas com nome, o jogo à distância diz «Não deu para ligar».
- Na memória do Malakar, as sombras ficam dentro do anel e atacam. No 2D (versão 13) ficam do lado
  de fora e não fazem nada, porque falta `preso: true` em `nasceSombra`.

## Testes

Os robôs do 2D jogam no 3D sem mudar nada: estão em `robos/teste/`, e `nav.js` abre a página 3D.
`SEM3D=0` desenha mesmo tudo (muito devagar); sem isso faz-se tudo menos mandar para a placa gráfica.

- `cd robos && MAX=2400 node teste/partida20.js .6 p3d/x 1 .4 .5`: a história do princípio ao fim.
- `node teste/tam20.js`: os cartões e enigmas em sete tamanhos de ecrã.
- `node teste/antigos20.js v13_cap1,...`: jogos guardados abrem e continuam.
- `node teste/historia20.js`, `node teste/confusao20.js 120`.
- `node teste/rede.js juntos 30 60 1 rd/j`: dois aparelhos, com uma sala a fingir.
- `cd .. && node teste/conta.cjs`: a gravação na conta.
- `node teste/x.cjs "<código>" nome`: uma fotografia de qualquer sítio.
- `node teste/memoria.cjs 6`: entrar e sair de todos os sítios não gasta cada vez mais memória.
- `node teste/perfil.cjs "<código>"`: o que gasta mais tempo em cada quadro.
- `node teste/dedos.cjs`: andar, rodar a câmara e atacar ao mesmo tempo, com dedos.
- `node teste/lembra.cjs`: o começo de um capítulo nunca se perde.
- `node teste/completo.cjs`: a história toda em sessões separadas, com o jogo aberto por `servir.cjs`. No fim de cada capítulo fecha o navegador, abre-o outra vez, carrega em «Continuar» e confirma que nada se perdeu.
- `node teste/jornada.cjs`: a estrada do herói e as cenas dentro do mundo.
- `node teste/grutas.cjs`: as entradas das ilhas, os túneis, os segredos e a espada dos elementos (Etapa N).
- `node teste/acao.cjs`: saltar, a batalha da chegada, a luz da espada em dez sítios com os três desafios, sair a meio, o cartão
  dos crescidos, as emboscadas, o dia e a noite, as conversas curtas.
- `partida20.js` diz agora em que se passa o tempo (linhas `TEMPO`: fala, aprende, luta, anda, em segundos de jogo).
- As provas que esperam por conversas que param o jogo (`voz20`, `pausa20`) ligam primeiro as «completas»: `RITMO3.mudaRitmo(false)`.

## Estado

Igual à versão 13 do 2D (20 capítulos, três finais e a Fenda Sem Fim). Joga-se num artefacto privado do Claude.

Testado por robôs: a história inteira do princípio ao fim, os três finais, os cartões em sete tamanhos,
carregar em tudo à sorte, só com toques, jogos guardados, dois jogadores no mesmo aparelho e em dois,
a gravação na conta e a memória.

Por testar por pessoas: a velocidade num telemóvel a sério, o som, dois aparelhos a sério, e se a
câmara é fácil para uma criança.

## 25-12-2026: o 2D prendia mais do que o 3D

O que se mediu antes de mudar (`teste/camaras.cjs`, `teste/compara.cjs`), num telemóvel de 390×844: com oito inimigos
à volta, o 2D mostrava os oito e o 3D mostrava quatro; o chão à volta do herói via-se 79 % no 2D e 52 % no 3D; e quem
recomeçava ouvia 83 falas e via uns 45 cartões antes de poder virar dragão, durante 20 s e a 0,7 m do chão.

A família escolheu: voo de dragão, «Já conheço a história», som novo e um mundo mais bonito. **O 2D não se toca.**
A partir daqui o 3D já não é uma cópia exata do 2D: tem o que o 2D tem, e mais isto.

### Etapa A (publicada): voar

- **Voo de dragão** (`site/tres/voo3.js`): botão «Voar» na aldeia (tecla H) para quem já tem o poder do dragão. Missões
  no céu em quatro ondas (monstros num portão, inimigos pelo ar, navios, Dragão das Sombras), «ganha quem tiver o número
  maior», argolas com contas e com perguntas ao nível dele, moedas, 15 estrelas escondidas (com todas, o dragão fica de
  ouro). Cada missão começa com o número igual ao nível. Voar para dentro do rasgão da fenda aberta leva a essa fenda.
  Guarda-se em `J.voo3 = { m: missões, s: [estrelas] }`.
- **Arquipélago** (`ilhas3.js`): cada fenda é uma ilha que se vê da aldeia e a que se chega a voar.
- **Céu e mar novos** (`ceu.js`): sol, nuvens com volume, luas, estrelas, auroras; ondas, água baixa turquesa, espuma.
- **«Já conheço a história»** (`comeco3.js`, `capitulos3.json`): na capa, escolhe-se um dos 20 capítulos e começa-se a voar,
  com um herói forte e já dragão. A história do capítulo começa quando ele aterra. O jogo de antes nunca se perde: fica em
  «Outros jogos» (`guardaAntes` em `nuvem3.js`, em `herdeiros-3d-outros` e na conta).
- **Câmara** (`olho3.js`, `vista.js`): a passear fica baixa e vê-se o céu e o horizonte; roda sozinha quando há uma casa à
  frente; numa luta sobe e afasta-se com o número de inimigos, para se verem todos.
- Corrigido: o quadrado preto em cima do botão de trocar de arma, com teclado (o 2D tem o mesmo erro).

Testes novos: `node teste/voo.cjs` (o voo todo, sem desenhar) e `node teste/custo.cjs` (triângulos por sítio;
`RAIZ=...` compara com outra versão). A aldeia custa mais 9 % em triângulos do que antes; as fendas, o mesmo.

### Etapa B (publicada): som

- `site/tres/som3.js` troca quem toca: o jogo continua a chamar `Som.toca`, `Som.musica`, etc. Se os ficheiros não
  chegarem, toca o som antigo do 2D, feito na hora.
- `site/som/`: `m_*.mp3` são as 19 músicas (a melodia de cada lugar é a do jogo, com uma parte nova e uma orquestra);
  `m_*_l.mp3` são tambores, cordas e metais certos com a música, que só entram quando há inimigos; `a_*.mp3` é o som de cada
  lugar (pássaros, mar, vento, lava, chuva, público); `efeitos.mp3` é uma fita com 95 efeitos (146 variantes) e um sinal no
  começo, para se saber quanto o descodificador atrasou; `som.json` é a tabela.
- As músicas dão a volta sem se notar: cada ficheiro tem um bocadinho a mais antes e depois, e o ponto de volta fica dentro.
- Pausa → «Som e música»: tudo, música (alta, baixinha, desligada) e efeitos.
- Como se fazem: `som/` (Python e C). As amostras são livres (CC0): VSCO-2 CE e VCSL, tiradas do GitHub.
  `python3 banco.py && python3 afina.py && python3 tom.py -corrige`, depois `temas.py`, `efeitos.py`, `ambiente.py` e
  `leva.py`. `ouve.py` diz a força de cada instrumento e se há notas a chocar.
- Teste novo: `node teste/som.cjs` (a música certa em cada sítio, a luta, a volta sem estalos, todos os efeitos, sem ficheiros).
- Ninguém ouviu isto com ouvidos antes de sair: foi tudo medido. Falta dizer o que está alto, baixo ou feio.

### Etapa C (publicada): o aspeto do universo

- **Brilho** (`pos3.js`): o mundo desenha-se primeiro numa imagem à parte. O que dá luz (lava, fogo, janelas, rasgões,
  estrelas, sol, candeeiros) deixa uma marca na transparência (`LUZES.uPos` = 1), que se desfoca em três tamanhos e se soma;
  no fim acertam-se as cores. Se o aparelho não deixar, desenha-se como antes.
- **Travessia** (`tunel3.js`): mudar de mundo é voar por um túnel de cristais com as cores do sítio novo, que se abre a
  partir do meio (1,35 s). Tapa também o soluço de montar o mundo. Não aparece a quem pede menos movimento no aparelho.
- **Erva** (`erva3.js`) que mexe com o vento e se afasta do herói, na aldeia, na Academia, na Fenda das Raízes e no mar.
- **Sombras de nuvens** a passar no chão (`formas.js`, `chao.js`).
- **Capa em 3D** (`capa3.js`): ilha ao pôr do sol, três dragões, o herói montado no vermelho.
- **Lutas com peso** (`peso3.js`, `vivos.js`): estrela no sítio onde a pancada bate, empurrão na câmara, câmara lenta quando
  cai o último de um grupo ou um chefe; os pequenos voam para trás, os chefes tremem, tombam e desfazem-se em pedaços.
  As regras são as mesmas: só mudam o tempo (`avanca` recebe menos `dt`) e o desenho.
- **Dragão nas fendas** voa mais alto (1,15 m) e pica para cada golpe; a câmara afasta-se mais.
- O mar de lava, de nuvens ou de sombra acaba na cor do céu (antes via-se um risco direito ao longe).
- **Aparelhos lentos** (`vigiaRitmo` em `motor3.js`): se a imagem não acompanhar, desliga-se por esta ordem o brilho, metade
  da erva, pontos do ecrã, o resto da erva, mais pontos e, por fim, as sombras.

Custo medido sem placa gráfica: a aldeia demora mais 27 % por imagem do que na etapa B, as fendas entre 5 e 20 %, o voo 17 %.
Num telemóvel a sério ainda não se mediu.

### Etapa D (publicada): a voz que lê, igual à da versão 14 do 2D

- O 3D passou a ser feito da **versão 14 do 2D** (commit a3db434): lê em voz alta conversas, história, cartões, enigmas, perguntas
  das lutas e dicas; «Leio para ti?» pergunta-se uma vez; há um altifalante em cada cartão. Veio também o conserto da pausa
  logo a seguir a uma vitória.
- `montar.cjs` copia `voz/` do 2D e junta-lhe `voz3/`, com as 396 frases que só existem no 3D (voo, argolas, «Já conheço a
  história», som). **Um texto novo do 3D tem de ser gravado:** `node voz3/colhe3.cjs`, `KOKORO=... python3 voz3/grava3.py`,
  `node montar.cjs` e, para confirmar, `node voz3/colhe3.cjs confere`.
- No voo lê-se a pergunta das argolas («Qual dá mais?») e as respostas da esquerda para a direita; a argola que se está a ler
  fica dourada. Nas lutas, o cristal também.
- A voz toca na mesma mesa do som novo (`Som.fio` e `Som.baixa` em `som3.js`): a música e os efeitos baixam enquanto se lê.
- Capa num telemóvel deitado: com um jogo guardado e o botão novo, o título saía do ecrã. Já cabe tudo, até 568×320.
- Corrigido: quem carregasse em «Voar» enquanto o túnel ainda se abria ficava com o túnel à frente do voo.
- `site/` tem agora mais de 256 ficheiros: publica-se em duas vezes, primeiro `voz/` e depois o resto.
- Testes: `robos/teste/voz20.js` e `pausa20.js` (os do 2D) e `VOZ=1` à frente dos outros robôs, para jogarem com a leitura ligada.

### Etapa E (publicada): a aldeia tem muralha

Pedido: uma aldeia com muralha. Nos capítulos 1 a 5 não havia muralha nenhuma e nos outros era uma cerca baixa atrás das árvores.

- **`tres/muralha3.js`** (novo) faz tudo o que é muralha; saiu de `aldeia3.js`. Alturas em metros: `ALTO_M` (muro) e `TORRE3` (chão das torres).
  0 ruínas da muralha antiga (picos até 2,95), 1 paliçada 2,15, 2 madeira 2,6, 3 pedra 3,0, 4 alta 3,6, 5 fortaleza 4,2. Torres com telhado,
  portões com arco, grade e brasão, passadiço, tochas, estandartes e guardas a fazer a ronda.
- **Ruínas (nível 0):** quem as atravessa salta por cima (`saltoMuro`, ligado em `Vivos.poe` por `PULA`); só os picos e as torres partidas travam (`pedrasMuro`).
- **A muralha cresce à vista:** `SM.v` é o nível que se vê. Quando `J.obras.muralha` sobe, `vigiaMuro` espera que esteja tudo calmo e mostra a cena
  `cenaMuro` (a onda parte do portão, a velha afunda-se e a nova sobe). Num ataque ou a voar muda logo (`pressaMuro`).
- **Primeira paliçada de graça:** nasce quando a aldeia ganha nome (`placaNova`) ou quando se volta a um jogo guardado sem muralha (`novidades`).
  É a única regra diferente do 2D. «Já conheço a história» começa com muralha 2 (cap. 1–4), 3 (5–7), 4 (8–10) ou 5 (11–20).
- **`tres/cena3.js`** (novo), o realizador: planos de câmara, barras pretas, título, legenda, conversas pelo meio e botão «Saltar». Uma cena nunca prende o jogo.
- Num ataque, com o portão fechado, vê-se através dele quem está do outro lado (`uFuro2` em `formas.js`).
- Custo: a aldeia tem mais 9 % de triângulos. Testes: `teste/muros` são as fotografias; `pausa20.js` já conta com a cena nova.

### Etapa F (publicada): as pessoas e os bichos mexem-se a sério

Pedido: melhores animações.

- **`tres/bonecos.js`**: o boneco tem agora 23 ossos (cotovelos, joelhos, pés e uma terceira dobra na capa) e pernas mais compridas. `animaPessoa` faz-se em três
  camadas: a pose que se quer, uma mola em cada junta (passa um pouco e volta: é o que dá peso) e os passos por cima. Os pés ficam no chão pelo comprimento da perna.
  Cada arma tem a sua maneira de ser levada (`LEVA`, `GENERO`) e a sua família de golpes (`golpe9`).
- Gestos novos: `ouve, festa, levanta, ajoelha, aponta, palmas` e `trabalha` (`martelo, enxada, varre, mexe, le, colhe, sentinela`).
- **`tres/manto.js`** (novo): a capa do herói é pano de verdade: cai, enrola com a corrida, abre no salto. Cresce com a armadura e nunca tapa a cabeça.
- **O herói cresce** um pouco com o nível (`ALTO_H`, `LARGO_H` em `gente.js`).
- **Bichos** (`bichos.js`, `camada`): amassam-se ao saltar, encolhem antes de atacar, atiram-se para a frente, inclinam-se nas curvas e torcem-se com a pancada.
- **A aldeia trabalha** (`OFICIOS` em `vivos.js`): o ferreiro bate na bigorna com faíscas, varre-se, cava-se, mexe-se o tacho, lê-se.
- Pó nos passos, nas travagens e ao cair (`pegadas`); festa no fim de uma luta, braço no ar quando se sobe de nível, posição de guarda ao pé dos inimigos.
- A câmara está mais perto: 7,9 m a andar e entre 8,7 e 13,2 m nas lutas (com o telemóvel ao alto).
- Custo: igual ao da etapa E, dentro da margem de medir.

### Etapa G (publicada com a H e a I): a jornada do herói

Pedido: sentir a jornada do herói. A história era contada com cartões pintados; agora vê-se em 3D, e a viagem do rapaz tem uma forma.

- **`tres/cinema3.js` e `tres/cenas3.js`** (novos): as 74 cenas da história são cenas 3D com câmara de cinema (abertura, conversas com fundo, finais).
  Não mudam textos nem ordem: tomam o lugar das funções de pintar do 2D (`paisagem`, `gruta`, `cela`, `ator`, `carimbo`, `rasgo`, `fogueira`...).
  O que cada cena tem de seu está em `DIRETOR` (`h0`–`h4` abertura, `f.<fundo>` conversas, `e*`/`E*`/`x.<final>.<i>` finais). `MOVE` são os movimentos de câmara.
  Regra: quem no 2D está pequeno e com os pés baixos está perto e é pequeno; as pessoas têm sempre tamanho 1; os monstros coroados encolhem (`MENOS`).
- **`tres/estrada3.js`** (novo): a estrada do herói. Vinte ilhas no céu, uma por capítulo, até à grande fenda. No começo de cada capítulo ele anda até à ilha
  nova e ela ganha cor (6 s). No fim da história a câmara volta à primeira ilha (14 s, uma vez só). No livro da história há o botão «Ver a estrada do herói».
  `G.semEstrada = 1` desliga-a.
- **`tres/jornada3.js`** (novo): os momentos dentro do mundo, todos com «Saltar» e feitos com `cena()`:
  - a espada do pai (antes do treino);
  - a chegada a cada fenda, uma vez (`J.feitos['mundo' + i]`): o guardião visto de cima e depois ele, pequenino, à entrada;
  - a apresentação de cada chefe, uma vez por visita, e a câmara à volta dele quando o guardião cai (`camaraFecho`);
  - o regresso à aldeia depois de fechar uma fenda (`J.feitos.festa9`): o povo ao portão sul e a cor a voltar à terra numa onda (`uOnda`, em `formas.js`);
  - a armadura nova nos níveis 7, 15 e 30 (`J.feitos.pat9`; até à cena vê-se a antiga, `PAT9.v`).
- `lado9` escolhe de que lado fica a câmara, para não ter árvores à frente. Quem está a menos de 1,25 m da câmara numa cena não se desenha.
- Nada disto acontece a dois, em rede, em ataques à aldeia ou com um cartão aberto. As regras do jogo são as mesmas do 2D.
- Quem pede menos movimento (`prefers-reduced-motion`) vê planos parados.
- Textos novos em `window.TEXTOS3`, já gravados (`node voz3/colhe3.cjs confere` diz 0).

### Etapa H (publicada): saltar, menos conversa, mais ação

Pedido: saltar, menos diálogo e mais ação.

- **Saltar** (`salto3.js`). Botão verde, ou espaço. Outra vez no ar: salto duplo com cambalhota. No ar, atacar: cai com toda a força e
  empurra quem está à volta. Cair em cima de um inimigo também o magoa. No ar não se apanha de golpes do chão. Há cogumelos que atiram
  ao ar, com moedas por cima. A dois no mesmo aparelho também se salta (um botão para cada um, ou as teclas E e I); em dois aparelhos ainda não.
- **Conversas curtas** (`ritmo3.js`). As 117 conversas passaram de cerca de 5000 para 2400 palavras, e quase todas aparecem num balão com o
  jogo a andar. Só dez momentos grandes param o jogo. A abertura tem 4 imagens e 13 segundos. Na pausa há «Conversas: curtas / completas».
  As falas escolhidas à mão estão em `PICA`; o resto corta-se em `escolhe9`.
- **Batalha da chegada** (`acao3.js`). O jogo novo começa com a aldeia a ser atacada: três vagas e o Rei Gosma. A luta começa por volta dos
  15 segundos. Ensina a andar, a atacar, a saltar e a cair com força. Nesta batalha ninguém perde.
- **Emboscadas** (`acao3.js`, `ACAO`). Se passar muito tempo sem luta (80 s na aldeia, 36 s numa fenda), abre-se uma fenda pequena com
  duas ou três vagas. Dão metade dos pontos. Quem está a vender, a colher ou a construir não é incomodado.
- As cenas dentro do mundo correm um terço mais depressa e a estrada do herói leva 3,7 s. Tocar em qualquer sítio salta-as.

### Etapa I (publicada): a luz da espada, e o que faltava do 2D

Pedido: trazer tudo o que o 2D tem, animar melhor, equilibrar a aprendizagem e a ação e, talvez, limitar o tempo de luta até se resolver um desafio.

- **A luz da espada** (`luz3.js`). A espada tem luz para 2 minutos de luta (o anel dourado à volta do botão). Quando acaba, o tempo pára, os
  monstros ficam parados e aparece um desafio à volta do herói: três cristais certos, ou a ordem dos pilares, ou pedras por ordem e a soma.
  As perguntas são as de sempre, com a dificuldade dele, e começam pela matéria em que está mais atrás. Errar não magoa: mostra a resposta
  e a pergunta seguinte é mais fácil. No fim a espada acende-se, a luz volta cheia e durante 14 segundos cada golpe atira uma onda de luz.
  - A primeira carga é só de 40 segundos, para o primeiro desafio aparecer logo na primeira fenda. Depois disso, cada resposta certa
    noutro sítio qualquer dá mais 2 segundos. Contra os chefes gasta-se metade.
  - Na aldeia o tempo só pára quando começa uma luta: quem está a vender ou a construir não é interrompido.
  - O tempo nunca pára a meio de um chefe, de um ataque à aldeia, de um torneio, de uma história ou a dois.
  - O anel do desafio nunca fica em cima da muralha, de uma casa ou da fonte (`centro9`). As árvores e as pedras altas que o tapam
    desaparecem durante o desafio e no fim voltam a crescer (`abreClareira`, em `mundo3.js`); a câmara não roda nem se aproxima.
    Uma peça que calhe atrás de um obstáculo escorrega para onde se chegue a pé (`arruma9`). Se passarem 75 s sem nada mudar, o desafio muda de sítio e fica mais fácil (`mudaSitio`).
    O teste `acao.cjs chega` experimenta 374 sítios e mede se se chega a todas as peças.
  - Na pausa: «Tempo de luta» (2, 3, 5 minutos ou sem limite), com as respostas certas por matéria. Para dar mais tempo pede uma conta de
    crescido. Fica em `herdeiros-3d-luz`; a luz que falta fica no jogo guardado (`J.luz3`) e as respostas em `J.sabe3`.
- **O que veio do 2D.** O artefacto do 2D está na versão 14, que já estava toda aqui. A versão 15 estava a acabar de ser testada noutra
  conversa e não chegou ao link nem ao GitHub; o código foi lido nessa conversa e refeito em três dimensões:
  - dia e noite na aldeia e na Academia (`dia3.js`): 7 minutos por dia, 2 de noite, com lua, candeeiros, janelas e pirilampos; no primeiro
    dia é sempre dia;
  - bandos de pássaros, borboletas, fumo nas chaminés, folhas, trovoada, dragões por cima da Torre, peixes no mar (`vida3.js`);
  - os passos soam conforme o chão (`som3.js`, `PES`);
  - botões quase transparentes sem perigo por perto (`leve3.js`); a espada e o salto ficam bem à vista;
  - a pausa com os botões dois a dois, e o «10» que aparecia como 100 na abertura.
  - Já cá estavam: a câmara nos chefes, o último golpe devagar, os sons de cada sítio, a erva ao vento, as pegadas, a neve e a chuva.
  - Não veio o botão «Luz e vento»: aqui o jogo já baixa sozinho a qualidade num telemóvel lento.
- Erros encontrados pelos robôs e corrigidos: um portal ainda fechado repetia o aviso a cada passo e prendia o herói; mudar de sítio no
  mesmo instante de uma conversa curta podia partir o jogo; um herói ou uma aldeia chamados «A» ou «Ana-Lu» cortavam frases da voz;
  repetir a corrida da Academia mostrava «NaN segundos!» (o mesmo erro existe no 2D, que não se mexeu).
- Testado antes de publicar: várias histórias completas pelo robô (1 a 23 quedas em cada, conforme o jeito dele), 135 jogos à sorte sem prender nem dar erro, dois jogadores,
  dois aparelhos, a voz (0 frases por gravar), todos os ecrãs do telemóvel ao computador, e o gasto por imagem (3 % mais do que a etapa F).
  Numa história completa do robô (70 a 95 minutos de jogo) mais de metade é luta, e a primeira luta começa aos 13 segundos.
- Não testado: um telemóvel a sério e ouvir o som.

### Etapa J (publicada): o herói vê-se sempre
No princípio não se via o herói: na abertura a caixa do texto tapava-o, e na primeira luta as gosmas ficavam em cima dele.
- `destaque3.js`: silhueta dourada quando há alguma coisa à frente dele; o nível vai num alfinete azul que aponta para a cabeça (como o do canto
  do ecrã); anel dourado aos pés quando há perigo; «És tu!» na primeira luta; os monstros pequenos dão um passo atrás depois de atacarem.
- A câmara nunca se afasta tanto (`vista.js`), e começa junto ao herói sempre que se entra num sítio (`chegaPerto`).
- Na abertura mede-se onde começa a caixa do texto e a cena sobe (`caixa9`, em `cinema3.js`).
- O boneco do herói é sempre o primeiro a ser feito (`Vivos.de`): num telemóvel lento aparecia depois de toda a gente.
- Medido na primeira luta, parado: antes via-se 79 % dele, com 0,48 % do ecrã; agora 96 %, com 1,04 % do ecrã.

### Etapa K (publicada): do tamanho de quem joga
Pedido: 20 crianças a fingir (robôs, não são crianças a sério), dos 5 aos 12 anos, e um agente que julgasse o que elas disseram e mudasse o jogo. As decisões, com quem disse o
quê e a prova de cada uma, estão em `robos/criancas/AVALIACAO.md`. O que mudou:
- **A idade e a escada** (`medida3.js`). Pergunta-se a idade uma vez (`J.idade3`; não existe = nunca se perguntou, 0 = não quis dizer, 13 = treze
  ou mais). Cada matéria tem o seu alvo (`J.med3`), que começa um ano abaixo: uma resposta certa sobe 0,10 anos e um engano desce 0,46, e
  assim fica parado perto de 82 % de certas. Todas as perguntas e enigmas têm escrita a idade para que servem (tabelas `IDADE_`, `TIPO9`,
  `CURTAS`, `CONTAS`). Se o tema do capítulo é grande ou pequeno de mais, vai-se buscar outro. Em inglês e cultura, depois de um engano a
  mesma pergunta volta com menos respostas; nas contas vem outra mais fácil. Muda-se a idade na pausa, em «Tempo de luta». Lições de 3
  perguntas aos 5 e 6 anos, 4 aos 7 e 8, e 5 daí para cima.
- **Cabeça e luta à vez** (`acao3.js`). Na aldeia e na Academia, a seguir a cada lição ou enigma há uma luta pequena, com a espada acesa 3
  segundos por cada resposta certa. Até aos 9 anos ninguém cai nessas lutas. Não gastam a luz da espada.
- **O escudo dos chefes** (`pergunta3.js`). As respostas são botões grandes no lugar dos botões da luta (teclas 1 a 4), e o tempo pára. Acertar
  atira a luz que parte o escudo; enganar-se mostra a certa e tira uma resposta à seguinte.
- **Errar nas brechas não tira vida**, não atira balas, e a brecha não dispara a quem pensa. Depois de dois enganos nos pilares ou nas pedras, a peça
  seguinte brilha. Os cristais são maiores e a dica já não tapa a pergunta.
- **Ninguém fica preso num enigma** (`ajuda3.js`, `J.meio3`). Ver o cabeçalho do módulo: volta-se onde se ficou, com a peça seguinte a brilhar
  (`q.guia`); depois das três dicas o botão diz «Mostra-me»; o botão da dica bate quando se está parado há muito tempo.
- **Consertado**: «Os Suspeitos» não se podia resolver em 3D (todos roxos e de lanterna, `estudio3.js`); bater depressa duas vezes no mesmo pilar
  contava como engano; uma conta do capítulo 20 dava «−2 moedas» (o mesmo erro existe no 2D, que não se mexeu).
- **Mais fácil de ver**: mapa de Angola maior, com nomes que se leem; respostas longe da pirâmide; arbustos que parecem arbustos; «Toca aqui!» onde
  estava «...»; o dragão amigo em baixo; «Responde para a acenderes!» quando a espada se apaga.
- **Um bom sítio para parar** (`ritmo3.js`, `SESSAO`): quando começa um capítulo e já se joga há muito tempo (10 minutos aos 5 anos, 27 aos 12), uma
  frase diz que está tudo guardado. Uma vez por sessão, sem parar nada.
- **Números** (as mesmas 20 crianças, 25 minutos, a mesma bancada; antes → agora): certas 77 → 85 % (aos 5-6 anos 52 → 80, aos 11-12 98 → 90);
  a lutar 15 → 27 % (nos primeiros 10 minutos 11 → 27); ficam até ao fim 75 → 90 %; perguntas úteis 21 → 33; aprende 24,9 → 31,4; enigmas
  abandonados 7 → 0. O tempo de luta ficou nos 2 minutos: com 1 e com 5 deu o mesmo.
- **Números da versão no ar** (depois da segunda volta, a mesma bancada): certas 77 → 87 %; ficam até ao fim 75 → 100 %; perguntas úteis 21 → 31; a lutar
  16 → 26 % (nos primeiros 10 minutos 11 → 27); aprende 24,9 → 30,3. As idades uma a uma estão em `AVALIACAO.md`.
- **A bancada mudou** (`robos/criancas/pagina.js`, `faz.cjs`, `uma.sh`), por isso o jogo de antes foi corrido outra vez (`base2`): `ERRA=0` (o robô
  somava 12 % de enganos à sorte), a idade de cada pergunta lida do texto, e a criança volta a pensar depois de se enganar. `teste/robo.js`
  responde aos botões do escudo; `partida20.js` luta na Academia; `voz20.js` escolhe a idade; `tam20.js` mede o rodapé inteiro.
- Testado: `acao.cjs`, `jornada.cjs`, uma história completa (51 minutos, 4 quedas, 0 erros), 98 jogos à sorte sem prender, jogos guardados antigos,
  dois jogadores, dois aparelhos (`rede.js`), a voz (0 frases por gravar, 77 novas), todos os ecrãs, e 114 enigmas de todos os graus resolvidos a tocar só no que brilha.
- **Segunda volta.** Três das crianças (5, 8 e 12 anos) jogaram outra vez, já no jogo mudado. A de 5 caiu três vezes seguidas; a de 8 já não ficou
  presa. Por causa delas: os golpes são 40 % mais leves aos 5 e 6 anos, 10 % aos 7 e 8, e mais leves para quem acabou de cair (`leve9` em
  `acao3.js`; quedas aos 5-6 anos: 2,0 → 0,2 em 25 minutos); a frase de quem pede o enigma entra antes das peças, para não ficar por baixo
  delas (e com o telemóvel deitado, se não couber, só se ouve); «O Intruso» usa só figuras para quem ainda não lê; o balão e a dica não tapam o
  botão «Voar»; duas perguntas que só se percebiam na sua lição («destes nove países», «essa Convenção») dizem agora tudo; Luanda lê-se no mapa.
- **A voz depois de um engano** lê a pergunta e depois a resposta certa, cada uma com a sua gravação (juntas, havia respostas sem som).
- Testes novos: `teste/frase.cjs` (a frase nunca fica debaixo das peças, 40 enigmas em 8 ecrãs) e `teste/certas.cjs` (as perguntas curtas de
  todas as idades e as suas respostas têm gravação). `voo.cjs` e `historia20.js` já respondem ao cartão da idade.
- Não testado: crianças a sério, um telemóvel a sério, ouvir a voz nova.

### Etapa L (publicada): entrada limpa, definições e câmara mais longe
Pedido: um primeiro ecrã com menos coisas, um menu de definições, e a câmara mais longe, para se ver mais do mundo.
- **O ecrã inicial** (`tres/opcoes3.js`, `remendos.cjs`, fim de `pecas/estilo3d.css`) só tem o nome do jogo, um botão («Jogar» ou «Continuar») e a roda
  dentada. Os botões antigos continuam na página, escondidos em `#capaV`, porque o código do 2D lhes muda o texto e os testes carregam neles.
- **Definições** (`DEFS3(volta)`): língua, câmara, música, sons, ler em voz alta e conversas, cada uma numa linha. No ecrã inicial também tem jogar a
  dois, escolher capítulo, começar de novo, outros jogos e como se joga; no jogo tem a idade e o tempo de luta. Abre-se na pausa e no voo.
  A pausa ficou só com o que se usa muito.
- **Câmara** (`CAM.longe`, em `motor3.js`): 1 = perto (como era), 1,5 = média (a que vem de origem), 2 = longe. Nas lutas afasta-se 70 % disso e a voar 60 %.
  Guarda-se em `herdeiros-3d-camara`; no computador também se muda com a roda do rato. O que fica entre a câmara e o herói desfaz-se mais cedo quando ela está longe (`formas.js`).
- Teste novo: `teste/longe.cjs` (fotografias e tamanho do herói a várias distâncias). `acao.cjs`, `voz20.js` e `rede.js` já sabem do menu novo.
- Testado: a bateria toda (história completa de 51 minutos, 45 jogos à sorte, dois jogadores, dois aparelhos, jogos antigos, todos os ecrãs, a voz).

### Etapa M (publicada): o jogo em inglês
Pedido: escolher a língua logo no início e poder mudá-la no menu e durante o jogo.
- **Escolher:** na primeira visita, o ecrã inicial mostra só o nome do jogo, «Português», «English» e a roda dentada. Depois muda-se nas Definições (no início, na
  pausa e a voar). Guarda-se em `herdeiros-3d-lingua`; quem já tinha um jogo guardado abre em português, os outros abrem na língua do aparelho.
- **Como está feito:** cada língua é um jogo inteiro, já traduzido. O português é o que se escreve (2D + `site/tres/`); o inglês (`site/jogo.en.js` e `site/tres-en/`)
  é feito por `idioma/traduz.cjs`, que o `montar.cjs` chama. **Nunca se mexe nos ficheiros ingleses à mão.** `pecas/pe.html` vê qual é a língua e carrega só essa.
  Mudar de língua guarda o jogo, abre a página outra vez e continua-se na aldeia. O jogo guardado é o mesmo nas duas (o nome da espada passa de uma para a outra: `ESPADAS9`).
- **O espelho:** em inglês, a matéria «Inglês» passa a ser «Português». A Mira fala português, e as palavras e frases trocam de lado. Na voz, `en=1` quer dizer
  «a língua que se está a aprender».
- **Mudar ou acrescentar um texto:** escreve-se em português, como sempre. Depois `VER_EN=1 node montar.cjs` diz o que não tem tradução; junta-se a linha
  «português TAB inglês» no fim de `idioma/en/22.txt` (depois de `@ficheiro.js`, para valer só aí) e corre-se `node idioma/dic.cjs junta`. Frases que não se traduzem à letra
  (plurais, «um/uma», contas, trava-línguas) estão em `idioma/remendos_en.cjs`. Não voltar a fazer `idioma/textos.json`: os números dos ficheiros `01` a `21` são dele.
- **A voz inglesa** (`idioma/voz_en.cjs`: como se dizem números, contas e horas). As gravações: `node voz3/colhe_en.cjs` junta as frases, `voz3/grava_en.py` grava-as em
  `voz3/en/` (vozes inglesas para cada personagem, em `ELENCO`; os nomes angolanos e portugueses dizem-se como está em `voz3/nomes_en.json`) e o `montar.cjs` copia-as para
  `site/voz-en/`. O que não estiver gravado é lido pela voz do aparelho.
- **Testar em inglês:** `RAIZ=<cópia de site/> node robos/teste/en.js <robô> ...` corre qualquer robô na versão inglesa: passa os textos da página outra vez para português, para o robô
  encontrar os botões (`CRU=1` deixa-os em inglês). Com `ESPIA=ficheiro` guarda tudo o que apareceu escrito, e `node idioma/espia.cjs ficheiro` mostra o que ficou em português.
  `node idioma/perguntas.cjs 60` e `node idioma/curtas.cjs 5000` fazem milhares de perguntas das lições e das lutas e veem se estão bem.
- **Testado em inglês:** a história toda do princípio ao fim (51 minutos de jogo, «The end!», sem erros), 18 jogos à sorte, 54 jogos antigos (em português, abertos em inglês), os sete
  tamanhos de ecrã, a pausa, dois jogadores no mesmo aparelho e em dois, a voz, e tudo o que apareceu escrito foi lido à procura de português esquecido. Em português: ação, percurso,
  história, voz, voo, pausa, um tamanho de ecrã, jogos à sorte e 37 jogos antigos.
- **Não testado:** um telemóvel a sério; alguém que fale inglês a jogar; ouvir as vozes inglesas (só foram ouvidas pelo computador, que as percebeu).
- **A voz inglesa está toda gravada:** 12 054 frases, 314 minutos, em 85 ficheiros. Quem lê os textos das lições (`LINGUA=en node teste/licoes_voz.cjs`) e das lutas (`certas.cjs`) não
  encontra faltas; frases novas juntam-se em `voz3/ouvidas_en.json`. `grava_en.py` só grava o que mudou (as gravações ficam na pasta de `CACHE_EN`; sem essa pasta, grava tudo outra vez, cerca de 3 horas).

### Etapa N (publicada): voar à vontade, as entradas das ilhas, os segredos e a espada dos elementos
Pedido (27-12): voar livremente, em vez de só ganhar pontos; em vez de um portal gigante em cima, cada ilha ter a sua entrada (o buraco do vulcão, com um desafio de lava lá
dentro) e ir logo para a fenda; buracos secretos com mistérios no polo e na montanha de neve; e uma espada que ganha o elemento que se escolhe antes de cada fenda.
- **Voo livre** (`voo3.js`): acabaram-se as missões e as argolas que apareciam sozinhas. A missão é um botão, para quem quiser; as argolas só aparecem dentro das missões. Em cima lê-se
  «Segredos» e «Estrelas». Carreiros de moedas levam às entradas. Ao pé de uma entrada aberta, ou de um buraco por descobrir, o jogo di-lo em voz alta (uma vez por voo).
- **Entradas** (`ENTRADAS`, em `ilhas3.js`): toca da árvore, gruta de gelo, cratera, portão do castelo, porta da torre, remoinho, olho da tempestade, racha do coração. `est(i)` diz se está
  aberta (brilha e tem um raio de luz), curada (dourada) ou fechada (tapada com cristais). Os buracos virados para cima puxam quem lhes passa por cima. `historiaDeixa(i)` repete as
  regras do portal: se a história ainda não deixa entrar, aterra-se ao pé do portal e a aldeia explica porquê, como antes.
- **Grutas** (`grutas3.js`): um túnel num palco à parte (`palco3.js`), sempre para +z, com `s` (quanto já se andou), `u` (direita) e `h` (cima). `TG` = as cores e as pedras de cada uma;
  `FIG` = figuras de obstáculos, cada uma com o seu sítio seguro; `LISTA` = que figuras calham em cada gruta. As moedas mostram sempre um caminho por onde se passa sem bater. O que
  mexe depende da distância e não do relógio, para se poder ver e pensar. Paredes fracas abrem-se com fogo (ou sozinhas, ao fim de 6 segundos). Portas com três buracos: o dragão abranda,
  a pergunta é lida, e quem não mexe espera à porta. Falhar fecha esse buraco, diz porquê e volta-se atrás; nunca se perde. Ficar sem vida é voltar à última porta.
  A velocidade, o dano e a distância entre obstáculos dependem da idade (`DIF`).
- **Fendas pelo ar:** uma pergunta de Matemática, Inglês ou Cultura a meio e, no fim, «Qual é o maior inimigo do gelo?» com três elementos. Depois entra-se logo na fenda (`chegaFenda`). A torre e
  o Coração abrem primeiro o cartão das fechaduras. Quem já atravessou o túnel e volta à mesma fenda entra logo. Uma fenda curada dá um desafio escondido (etapa P).
- **Segredos** (`SECRETAS` e `SEG`): polo (mamute bebé), montanha de neve (Iéti), cascata (mapa: setas douradas para as estrelas), rocha do trovão, poço das ruínas (zimbo, o dinheiro do Reino
  do Kongo) e gruta do mar (a Kianda). Três pistas, uma pergunta e uma sala com quem lá mora. Cada um dá 60 moedas e um rasto para o dragão; os seis dão um arco-íris. O rasto escolhe-se na pausa do
  voo. Guarda-se em `J.voo3`: `e` entradas atravessadas, `g` segredos, `r` rasto.
- **Espada dos elementos** (`espada3.js`): `J.espE`. O cartão «Pensa bem!» (à porta das fendas, na aldeia) e a última porta das grutas fazem a mesma pergunta. Errar diz porquê e deixa tentar outra
  vez. A espada muda de forma e deita chamas, pingos, neve, folhas, faíscas ou estrelas. Fechar uma fenda dá mais um nível (até 5, +10 % por nível). Os elementos ganhos trocam-se na mochila.
  O gelo passou a vencer o fogo.
- **Testes:** `node teste/grutas.cjs [parte do nome]` atravessa todos os túneis e segredos, a acertar e a falhar, parado, ao calhas, com pausa, saída, voz e memória. `teste/voo.cjs` foi mudado para o voo livre.
- **Tradução:** `idioma/tira.cjs` escreve agora em `textos_agora.json`; o `textos.json` antigo não se pode refazer, porque os números de `idioma/en/*.txt` são dele. Os textos das partes 3D põem-se depois de
  `@tres/ficheiro.js`. Uma palavra que também é código (`'fogo'`) não se traduz: muda-se o código para não haver confusão.
- **Testado:** as 8 entradas e os 6 segredos do princípio ao fim, a acertar e a falhar; 600 túneis à sorte em que o caminho das moedas nunca bate em nada; a história toda (54 minutos de jogo, até ao
  «Fim!», sem erros); 118 aberturas de jogos antigos; ação, percurso, som, voz, sete tamanhos de ecrã e jogos à sorte. Em inglês: os segredos, a pausa, a voz e jogos à sorte.
- **Não testado:** um telemóvel a sério, e crianças a atravessar as grutas. A velocidade e a dificuldade (`DIF`, `vb`, `vl` e `passo` em `comecaGruta`) são um palpite: perguntar a quem joga.

## No GitHub (27-12-2026)

- O jogo 3D tem o seu próprio repositório, público: `heirs-of-the-rifts`. O do 2D é outro, privado, e não foi mexido.
- **Regra da casa:** como é público, aqui não se escrevem nomes, idades nem frases da família, nem ligações privadas.
- **O que mudou:** os caminhos das ferramentas funcionam em qualquer computador, há uma cópia do 2D em `base2d/`, e o herói de quem nunca escolheu nome chama-se só «Luís», que é uma das
  personagens do jogo. O resto do jogo está igual ao que está no link.
- **Não está cá:** as fotografias dos testes, o modelo da voz (Kokoro) e os instrumentos gravados (VSCO 2 CE e VCSL). Só fazem falta para gravar vozes ou música nova.

- **Título:** saiu o «3D» do título da página, das notas e do nome do repositório (`heirs-of-the-rifts`; o nome no GitHub muda-se nas definições dele).
- **Teste novo:** `teste/completo.cjs`. Joga com as gravações a sério, o que nenhum robô da história fazia. O relógio do robô deixou de tocar temporizadores já cancelados.

## Etapa O (27-12-2026): a aplicação para o tablet

Pedido: uma aplicação de Android para um tablet, sem internet e sem depender do Claude.
- **O jogo já não vai buscar nada fora:** o three.js e as letras estão em `site/lib/`.
- **A aplicação** (`android/`): uma página (WebView) com o `site/` todo lá dentro, no endereço `appassets.androidplatform.net`. **Não mudar esse endereço nem o nome `pt.herdeiros.fendas`**: os jogos guardados
  pertencem-lhes. Não pede permissão nenhuma, nem a da internet. Voltar faz pausa; sair guarda. Faz-se com `android/faz.sh <versão>`, com um número maior de cada vez e sempre com a mesma chave, que está
  com a família e nunca aqui.
- **Mudar de aparelho** (`passa3.js`, nas Definições do início): o jogo guardado vira um código (`HF1.…`) que se copia e se cola no outro aparelho. O jogo que lá estava vai para «Outros jogos».
- Sem o Claude, «Cada um no seu» não aparece. A dois joga-se no mesmo aparelho.
- **Testado:** `teste/app.cjs` (os ficheiros tirados do .apk, sem internet, num ecrã de tablet), a história toda, voo, grutas de fogo, som, vozes, sete tamanhos de ecrã.
- **Não testado:** um Android a sério. Aqui não há emulador: a casca em Java foi construída e assinada, mas nunca correu. Ver primeiro se abre, se o som toca e se a imagem é fluida.

## Etapa P (30-12-2026): cinco poderes, chaves, corridas e desafios escondidos

- **Cinco poderes** em vez de três (`remendos.cjs`: `bP3` e `bP4`, teclas 1 a 5). Os jogos antigos ganham os lugares novos já cheios com poderes que têm. Em dragão continuam a ser três.
- **O dragão tem sempre a mesma cor**, no ar e na terra. O ouro das 15 estrelas já não se põe sozinho: é uma das cores que se escolhem na mochila (`CORES` em `ceu3.js`, escolha em `J.voo3.c`).
  Trocar o elemento do dragão volta à cor do elemento.
- **Três chaves** à volta de cada ilha com uma fenda ainda aberta (`chavesDe`, `J.voo3.k`). Sem elas a entrada está trancada. A segunda chave chama três guardas a voar. Só na primeira vez.
- **Quatro corridas** de argolas contra o tempo no céu (`corridas`, `J.voo3.p`). Cada uma dá uma cor.
- **Os segredos têm três lugares** (`ROTA`): monstros, uma porta com pergunta, um guardião com vida (`t:'guarda'`) e a sala do fim. Quem já os tinha pode fazê-los outra vez na versão grande
  (`J.voo3.x`). O túnel da primeira entrada numa fenda também tem guardião.
- **Desafios escondidos** (`ROTA_D`, `J.voo3.d`): voar para dentro de uma fenda, do castelo, da torre ou do coração já vencidos abre um desafio com monstros e um guardião com o nível à vista:
  30 na primeira fenda, 100 no Coração. Sobe 10 de cada vez que se vence. Já não se passeia na fenda a partir do céu; o portal da aldeia continua a dar o passeio.
- **O Coliseu do céu tem entrada** (`ARENA` em `ilhas3.js`), no altar do meio, sempre aberta: três campeões, o último de nível 100.
- **Testado:** todas as entradas, segredos, chaves, corridas, desafios e o Coliseu do princípio ao fim, a acertar, a falhar e ao calhas (`teste/grutas.cjs`); a história toda (`completo`), voo, som, ação, percurso,
  vozes e ecrãs nas duas línguas, e 118 aberturas de jogos antigos.
- **Vozes em inglês:** as frases das horas são sorteadas; estão agora todas em `ouvidas_en.json`. Não correr `colhe_en.cjs` depois de gravar, porque a lista muda e as gravações não.
  Com `LINGUA=en`, o `voz20.js` dá sempre 4 avisos que são do próprio teste (procura botões em português); só conta «frases sem gravação».
- **Não testado:** um tablet a sério (fluidez) e crianças. A vida e os tiros dos guardiões (`guarda`, `passoGuarda`) e o tempo das corridas são um palpite.

## Etapa Q (30-12-2026): o Livro II, capítulos 21 a 30

Pedido: mais 20 a 30 capítulos. O irmão do Barão Corvo quer vingança, a princesa é levada, há que fechar, proteger e reconstruir, e ganhar poderes novos. Fazem-se por livros de dez: o II está
pronto, o III e o IV estão só planeados (em baixo).
- **`site/tres/saga3.js`**: cada capítulo é uma lista de passos (falar, lutar, chefe, lição, enigma, voar até uma ilha, corrida no céu, defender a aldeia, poder novo). Juntar um capítulo é juntar uma
  ficha a `LIVRO2`, a tradução e as vozes. O que já se fez guarda-se em `J.saga`, passo a passo: quem fecha o jogo a meio continua no mesmo passo.
- **Quando começa:** quando acaba o capítulo 20, com qualquer dos três finais. Por isso as falas não contam com o Azrakh nem com o Malakar. Quem já tinha acabado a história encontra o 21 na aldeia.
- **Novo:** o Conde Corvo, dois sítios de luta (Campo das Penas e Ninho do Conde), a ilha do ninho no céu (abre no fim do 27), a cópia do herói, e dois poderes: Chuva de Penas (cap. 25) e Força
  da Aldeia (cap. 30). A Inês luta ao lado do herói.
- **«Já conheço a história»** deixa começar em qualquer capítulo do 21 ao 30 (`poeNaSaga`).
- **Teste novo:** `node teste/saga.cjs [primeiro] [último]`, com `JEITO`, `IDADE` e `FOTOS`. Fecha e abre o jogo a meio de cada capítulo.
- **Testado:** os dez capítulos do princípio ao fim, com um robô que joga mal (cai 4 vezes no Conde e passa) e com um que joga bem, em português e em inglês; a história toda, voo, grutas, som, ação, percurso,
  vozes, ecrãs e 118 jogos antigos.
- **Não testado:** crianças, e um tablet a sério. A força dos inimigos (`inimigo`, `n` e `vida` em cada passo) é um palpite.

### Os livros que faltam (só ideias, para quem joga escolher)

- **Livro III, A Rainha do Espelho (31 a 40):** uma rainha sem cara rouba as cores do mundo, uma ilha de cada vez, e tudo fica cinzento. Dentro do espelho há uma aldeia ao contrário, com uma cópia de
  cada pessoa. Cada cor que se recupera dá uma pedra e um poder. No fim, ela mostra a cara: foi esquecida por todos, e só queria que alguém se lembrasse dela.
- **Livro IV, A Primeira Fenda (41 a 50):** quem abriu a primeira fenda, há mil anos? Viaja-se ao tempo dos primeiros Guardiões, os inimigos de antes lutam ao lado do herói, e o herói ensina um aluno
  novo. A última batalha é de nível 200, com a aldeia inteira.

### O que falta

- Saber por quem joga se as grutas são fáceis ou difíceis de mais, e que outros segredos gostava de encontrar.
- Saber por quem joga se a velocidade é boa num telemóvel a sério e o que está alto ou feio no som.
- Saltar quando se joga em dois aparelhos.
- Ver com quem joga se 2 minutos de luta entre desafios é muito ou pouco (muda-se na pausa).
- Ver com quem joga se as perguntas estão do tamanho certo: na pausa, «Tempo de luta» mostra quantas acertou em cada matéria. O bom é perto de 8 em cada 10.
- Dos 9 aos 12 anos quase ninguém cai nos primeiros capítulos. Ver com quem joga se as lutas do princípio parecem fáceis de mais (`leve9` e `DIFS`).
- Ficou para depois (razões em `AVALIACAO.md`): nomes por baixo dos poderes, menos letras nos cartões do mercado e do quartel.
- Se quiserem mais: mais monstros grandes no céu, um dragão para o segundo jogador.

## Etapa R: setas em todo o lado, magias das ilhas e o Reino do Mar

**O que mudou**
- **Há sempre uma seta.** No ar, `setasCeu` só mostrava o que estava perto e nada quando tudo estava feito. Agora: o passo da história (também o da corrida, com a mais perto que falta ganhar) e, senão, `MAGIAS3.setaLivre`: a magia mais perto por ganhar → um segredo → uma corrida → o Coliseu. Nas lutas do campo e do ninho, a seta mostra o inimigo mais perto e, no fim, a saída.
- **O livro mostra logo os 30 capítulos.** A «estrada do herói» (`estrada3.js`) continua a ter só 20 ilhas.
- **Quinze magias novas** (`site/tres/magias3.js`), uma por ilha: ganham-se na primeira vitória do desafio escondido dessa ilha. Quem já o tinha vencido recebe-as ao abrir o jogo. Na mochila, as que faltam dizem em que ilha se ganham. Continuam a ser cinco poderes de cada vez.
- **Reino do Mar** (`reino`) e quatro **ninhos de dragão** a voar à volta (`ninhoF/G/T/A`), em `ilhas3.js`; cada um com o seu desafio (`ROTA_D`), nível (`nivelD`) e magia. O céu ficou maior (`LIMITE` 290).

**Juntar uma magia:** uma ficha em `MAGIAS` (com `ilha`), a tradução em `idioma/en/`, e as vozes.

**Testes novos:** `teste/setas.cjs` (há seta no chão e no ar em cada passo), `teste/magias.cjs` (todos os poderes fazem qualquer coisa numa luta), `teste/cartas.cjs` (cartões, jogos antigos, pistas da mochila). O `grutas.cjs` prova também o reino e os ninhos.

**Falta:** experimentar num tablet verdadeiro e afinar a força das magias com quem joga; a estrada do herói até ao 30; os capítulos 31 a 40.

**Feito:** todos os testes passaram (também os 118 jogos antigos e a aplicação 1.4); o jogo no link e a aplicação têm os mesmos ficheiros.

## Etapa S: sessenta poderes, o anel, armas novas e doze fendas perdidas

**O que mudou**
- **Vinte e oito poderes novos** (`site/tres/arsenal3.js`): com o dragão, são 61. As magias das ilhas batem com mais força (`FORTE` em `magias3.js`).
- **O Anel do Imbondeiro** é um poder que abre uma barra própria, como a do dragão: martelão, arco, armadura, espadas e canhão (`FAZ_ANEL`). Dura uns 15 segundos (`ANEL.ate`).
- **Catorze armas novas**, desenhadas por nós (`NOVAS_A`): regras, desenho para os botões, modelo para a mão, bala e efeito especial. O Lança-Cipós puxa o inimigo e acaba num pontapé.
- **Doze fendas perdidas** a voar (`FENDAS_P` e `ILHAS_F` em `ilhas3.js`), cada uma com desafio, nível (`NIVEL_F` em `voo3.js`), um poder e uma arma. O Laboratório do Doutor Frasquinho dá as poções de veneno e dos gigantes.
- **Prémio na segunda vitória** (`vez: 2`): as ilhas antigas dão outro poder a quem as vence outra vez. `MAGIAS3.PREM` diz o que há em cada uma.
- A magia do reino chama-se agora `lancas3`: tinha o mesmo nome do tridente da loja, e um tapava o outro. Os jogos guardados passam sozinhos.
- O céu ficou maior (`LIMITE` 322).

**Cuidado:** não se copiam armas nem heróis de filmes ou livros. As ideias de quem joga entram com desenho, nome e poder inventados por nós.

**Testes novos:** `teste/arsenal.cjs` (bate com todas as armas e constrói tudo com o anel). O `grutas.cjs` voa pelas doze fendas.

**Falta:** experimentar num tablet verdadeiro e afinar a força; a estrada do herói até ao 30; os capítulos 31 a 40.
- **Ficheiros:** o `site` tem agora 512, que é o máximo do link. Antes de juntar mais, aumentar o tamanho de cada ficheiro de voz em `voz3/grava3.py` e `voz3/grava_en.py`.

**Feito:** todos os testes passaram (também os 118 jogos antigos e a aplicação 1.5); o jogo no link e a aplicação têm os mesmos ficheiros.

## Etapa 0 (2-1-2027): as imagens certas, falas que dão tempo de ler, e o capítulo 27 em inglês

**O que mudou**
- **As cenas de palco voltam a mostrar a sua imagem** (`palco9`, em `ritmo3.js`). Nas conversas curtas, cada frase fica com o número que tinha na conversa inteira, e é por esse número que a cena sabe o que mostrar. Onze de 43 cenas nunca mostravam a imagem principal. `volta19` e `chegada` ficam de fora, de propósito.
- **Um cartão ou um enigma que se abre enquanto alguém fala espera, escondido, até a frase acabar** (`RAD.espera` e a classe `falaprimeiro9`). As frases em espera já não se deitam fora. Um toque em qualquer sítio passa a frase, e esse toque nunca carrega no cartão que aparece. Se o som do aparelho parar a meio, o cartão abre-se na mesma ao fim de algum tempo.
- **Em inglês, o capítulo 27 rebentava e não se podia acabar.** O passo `corrida` tinha sido traduzido para `race` dentro do código. Chama-se agora `argolasS`. Uma palavra que é código nunca pode ser igual a uma do dicionário.

**Testes novos:** `teste/espera.cjs`. Os robôs que carregam em cartões (`partida20`, `antigos20`) esperam pela fala no relógio do jogo. Correr sempre `node robos/teste/en.js saga.cjs 21 30`: foi o que apanhou o erro do capítulo 27.

**Testado:** a lista toda: a história do princípio ao fim nas duas línguas, os capítulos 21 a 30 (robô médio, robô fraco de 6 anos, e em inglês), voo, grutas, ação, percurso, som, vozes, ecrãs, jogos à sorte, dois aparelhos e os 118 jogos antigos. O `voz20.js` em inglês dá os mesmos 4 avisos de antes, que são do próprio teste.
**Não testado:** um tablet a sério e crianças.

## Etapa 2, primeira parte (2-1-2027): cinco cenas que antes só se diziam, e pequenos consertos

**O que mudou**
- **Cinco cenas novas** (`LIVRO9`, em `jornada3.js`), com as frases que já existiam e já estavam gravadas: o Barão cai na própria fenda e o Conde vê (10), o Conde leva a Inês e ela pisca o olho (23), a Cópia parte-se em penas (26; é a criança que lhe toca), os dois irmãos tiram as máscaras e abraçam-se (30), e a rainha acende-se no espelho (30).
  - Num passo de `LIVRO2`, `faz.cena` diz que cena se vê depois da luta e `faz.usa` que frases de `depois` se ouvem nela. O resto diz-se na aldeia. `ultima` é a cena da última frase. Quem fecha o jogo a meio ouve tudo na aldeia, como dantes. A dois não há cenas.
  - `filme9` faz os planos: `d` são segundos a sério, e `q9()` é o tempo da história, que pára à espera da voz. `ator()` traz quem não está no mundo. Gesto novo: `abraca`, em `bonecos.js`.
- **Um toque mostra o plano seguinte** (`planoSeguinte`, em `cena3.js`). Antes, um toque sem querer acabava a cena toda. Um plano com `toca` mostra um botão grande; sem toque, a história continua na mesma.
- **Depois do capítulo 30 a aldeia continua acordada:** os ataques voltam, e o mapa diz o que ainda há para fazer em vez de mandar para o capítulo 20.
- **Textos que não batiam certo:** durante um ataque ninguém diz que a vila está bonita; quem luta sozinho já não lê «A tua equipa venceu!»; em inglês, mil escreve-se 1,000.

**Teste novo:** `teste/livro.cjs` (também com `LINGUA=en`).

**Falta desta etapa:** a muralha do capítulo 22; quem perde ajoelhar-se em vez de rebentar; lições que pertencem à história.
**Falta da etapa 1:** juntar as vozes em menos ficheiros; 20 dos 21 erros das lições, porque quase todos precisam de voz nova; o começo mais leve e o ecrã mais limpo. Os golpes mais justos ficaram para a etapa 3: só saem com as primeiras coisas novas para ver nas lutas.

**Testado:** a lista toda outra vez, nas duas línguas, com os 118 jogos antigos e dois aparelhos, e as cenas vistas em fotografias (telemóvel e tablet). O `confusao20.js` pode dizer «preso» quando o último toque foi mudar de língua: o robô não deixa a página abrir outra vez. Num navegador a sério abre bem.
**Não testado:** um tablet a sério e crianças. Mostrar as cenas sem som e perguntar «o que aconteceu?» diz logo se se percebem.

## Etapa 1, o resto (2-1-2027): menos ficheiros, lições certas, começo mais leve

**O que mudou**
- **As vozes portuguesas vão três a três** (`montar.cjs`, `voz3/indice.json`): o link passou de 512 ficheiros (o máximo) para 385. Há lugar para vozes novas. `teste/vozes_juntas.cjs` confirma que cada frase continua no seu sítio.
- **Os enganos das lições estão corrigidos nas duas línguas.** As argolas do céu, o relógio do chão e o caminho às escuras seguem agora a idade de quem joga.
- **O começo é mais leve:** escolhem-se três provas do exame, em vez de cinco.
- **Uma só seta na aldeia**, sempre acima dos botões.

**Testado:** a lista toda, com a história do princípio ao fim por um robô fraco, um médio e um forte, em inglês, e com a leitura em voz alta; dois aparelhos (`rede.js`); os 118 jogos antigos.
**Três provas não servem aqui:** `app.cjs` precisa da aplicação assinada; `camaras.cjs` precisa do projeto 2D; `dois.js` procura um botão do 2D que já não existe (também falha no jogo que estava no link).
O `voz20.js` em inglês dá avisos do próprio teste, que procura textos em português. São os mesmos antes e depois desta etapa. Só contam «frases sem gravação»: zero.
**Não testado:** um tablet a sério e crianças.
