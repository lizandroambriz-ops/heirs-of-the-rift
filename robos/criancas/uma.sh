#!/bin/bash
# ERRA=0: quem decide os enganos é o modelo da criança (pagina.js). Sem isto, o robô somava 12 % de enganos à sorte em todas as lições.
# uma.sh id cond LUZ FALA MAXT [EXTRA] : uma criança joga uma vez; o resultado vai para /tmp/cri/<id>_<cond>.json
cd "$(dirname "$0")/.."
P=$(node -e "const p=require('./criancas/perfis.json').find(q=>q.id==$1); p.voz = p.idade<=7 || p.ler<-0.45 ? 1 : 0; console.log(JSON.stringify(p))")
JE=$(node -e "const p=JSON.parse(process.argv[1]); console.log(Math.max(.08,Math.min(.85,(0.1+(p.idade-5)*0.085+p.mao*0.1))).toFixed(2))" "$P")
GE=$(node -e "const p=JSON.parse(process.argv[1]); console.log({acao:'.12 .5',impaciente:'.08 .4',curiosa:'.4 .9',pensa:'.6 .7',historias:'.25 .95',cuidadosa:'.4 .8',competitivo:'.35 .7'}[p.jeito])" "$P")   # vontade de subir à torre dos enigmas e de aceitar missões
ERRA=0 PERFIL="$P" COND="$2" LUZ="$3" FALA="$4" MAXT="${5:-1500}" EXTRA="$6" SAI="/tmp/cri/$1_$2.json" SO_CRI=1 MAX=${REAL:-420} NOME=$(node -e "console.log(JSON.parse(process.argv[1]).nome)" "$P") HEROI=${HEROI9:-} RAIZ=${RAIZ:-../site} timeout -k 2 ${REAL2:-460} node teste/crianca20.js $JE cri$1 0 $GE 2>&1 | grep "CRIANCA\|rror\|PRESO" | head -6 | cut -c1-300
