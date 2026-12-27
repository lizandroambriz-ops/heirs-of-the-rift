#!/bin/bash
# Faz a aplicação de Android. Em Ubuntu 24.04:
#   sudo apt-get install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
#   CHAVE=pasta/chave.p12 SENHA=... android/faz.sh [número da versão]
# A chave tem de ser sempre a mesma: com outra, o tablet não aceita a atualização. Nunca se guarda neste repositório.
set -euo pipefail
unset JAVA_TOOL_OPTIONS || true
A=$(cd "$(dirname "$0")" && pwd); N=${1:-1}; T=$(mktemp -d); JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}; S=$A/saida; mkdir -p "$S" "$T/assets" "$T/c" "$T/d"
: "${CHAVE:?falta CHAVE}" "${SENHA:?falta SENHA}"
cp -r "$A/../site" "$T/assets/site"; rm -rf "$T/assets/site/oficina"
javac -nowarn -source 8 -target 8 -encoding utf-8 -bootclasspath "$JAR" -sourcepath "$A/src:$A/stubs" -d "$T/c" "$A"/src/pt/herdeiros/fendas/*.java 2>&1 | grep -v "^warning\|^[0-9]* warning\|^Note" || true
rm -rf "$T/c/android"; dalvik-exchange --dex --min-sdk-version=24 --output="$T/d/classes.dex" "$T/c"
aapt package -f -M "$A/AndroidManifest.xml" -S "$A/res" -A "$T/assets" -I "$JAR" -0 arsc -0 woff2 -0 mp3 --min-sdk-version 24 --target-sdk-version 34 --version-code "$N" --version-name "1.$N" -F "$T/a.apk"
(cd "$T/d" && aapt add "$T/a.apk" classes.dex > /dev/null)
zipalign -f -p 4 "$T/a.apk" "$T/b.apk"; F="$S/Herdeiros-das-Fendas-1.$N.apk"
apksigner sign --ks "$CHAVE" --ks-pass env:SENHA --min-sdk-version 24 --out "$F" "$T/b.apk"; rm -f "$F.idsig"; rm -rf "$T"
apksigner verify --min-sdk-version 24 "$F" && echo "feito: $F ($(du -m "$F" | cut -f1) MB)"
