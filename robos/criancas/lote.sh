#!/bin/bash
# lote.sh cond LUZ FALA MAXT EXTRA ids... : várias crianças, duas ao mesmo tempo
C=$1; L=$2; F=$3; M=$4; E=$5; shift 5; cd "$(dirname "$0")/.."
printf '%s\n' "$@" | xargs -P 2 -I{} ./criancas/uma.sh {} $C $L $F $M "$E"
