#!/bin/bash
# comeca.sh <id> <dia 1|2> [LUZ] [EXTRA] : põe uma criança a jogar, à espera dos olhos dela.
#   dia 1 = o princípio do jogo (10 minutos de jogo); dia 2 = um capítulo mais à frente (8 minutos de jogo)
cd "$(dirname "$0")/.."; D=/tmp/olhos/$1_$2; rm -rf $D; mkdir -p $D
P=$(node -e "const p=require('./criancas/perfis.json').find(q=>q.id==$1); p.voz = p.idade<=7 || p.ler<-0.45 ? 1 : 0; console.log(JSON.stringify(p))")
JE=$(node -e "const p=JSON.parse(process.argv[1]); console.log(Math.max(.08,Math.min(.85,(0.1+(p.idade-5)*0.085+p.mao*0.1))).toFixed(2))" "$P")
CAPS=(0 3 4 3 5 4 5 6 7 6 8 9 10 8 11 12 9 14 13 16 18); if [ "$2" = 2 ]; then export DE=v13_cap${CAPS[$1]} MAXT=${MAXT:-480} MAXOL=${MAXOL:-13} CADA=${CADA:-50}; else export MAXT=${MAXT:-600} MAXOL=${MAXOL:-15} CADA=${CADA:-70}; fi
GE=$(node -e "const p=JSON.parse(process.argv[1]); console.log({acao:'.12 .5',impaciente:'.08 .4',curiosa:'.4 .9',pensa:'.6 .7',historias:'.25 .95',cuidadosa:'.4 .8',competitivo:'.35 .7'}[p.jeito])" "$P")   # vontade de subir à torre dos enigmas e de aceitar missões
if [ -n "$DE" ]; then node -e "const [,d,p,f]=process.argv, P=JSON.parse(p), G=require('./teste/guardados13.json')[d]; G.nome=P.nome; G.heroi={...(G.heroi||{}),p:P.f?[1,3,5,8][P.id%4]:[0,2,4,6][P.id%4]}; require('fs').writeFileSync(f,JSON.stringify(G))" "$DE" "$P" $D/jogo.json; export DE=$D/jogo.json; fi   # o jogo guardado fica com o nome da criança
export HEROI=$(node -e "const p=JSON.parse(process.argv[1]); console.log(p.f?[1,3,5,8][p.id%4]:[0,2,4,6][p.id%4])" "$P")
export ERRA=0 PERFIL="$P" COND="olhos$2" LUZ="${3:-2}" FALA=curtas EXTRA="$4" SAI="/tmp/cri/$1_olhos$2.json" SO_CRI=1 MAX=5400 OLHOS=$D RAIZ=${RAIZ:-/tmp/site_foto} NOME=$(node -e "console.log(JSON.parse(process.argv[1]).nome)" "$P") W=390 H=760 DPR=1
(setsid bash -c "timeout -k 2 5600 node teste/crianca20.js $JE olho$1_$2 0 $GE > $D/saida.txt 2>&1; echo fim > $D/FIM" > /dev/null 2>&1 &)
echo "a criança $1 está a começar (dia $2${DE:+, $DE})"
