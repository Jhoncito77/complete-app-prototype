#!/usr/bin/env bash
# Healthcheck de PetCare: verifica que el sitio publicado (o un build servido en local)
# responda y que el HTML y los assets principales estén sanos.
#
# Uso: scripts/healthcheck.sh <url-base> [intentos] [segundos-entre-intentos]
# Ej.: scripts/healthcheck.sh https://jhoncito77.github.io/complete-app-prototype/
set -uo pipefail

BASE="${1:?Falta la URL base. Uso: $0 <url-base> [intentos] [segundos]}"
ATTEMPTS="${2:-5}"
DELAY="${3:-10}"
BASE="${BASE%/}/"

fail() { echo "✗ $*" >&2; }
ok() { echo "✓ $*"; }

check() {
  local status css_path css_url css_status
  local page
  page=$(mktemp)
  trap 'rm -f "$page"' RETURN

  # 1. La página principal responde 200
  status=$(curl -sS -o "$page" -w "%{http_code}" --max-time 20 "$BASE") || { fail "No se pudo conectar a $BASE"; return 1; }
  [ "$status" = "200" ] || { fail "$BASE respondió HTTP $status (se esperaba 200)"; return 1; }
  ok "HTTP 200 en $BASE"

  # 2. El HTML es la app (no una página de error del hosting)
  grep -aq "PetCare" "$page" || { fail "El HTML no contiene 'PetCare'"; return 1; }
  ok "El HTML contiene la app PetCare"

  # 3. Está el script de tema (evita regresiones del modo oscuro sin parpadeo)
  grep -aq "petcare-theme" "$page" || { fail "Falta el script de tema en <head>"; return 1; }
  ok "Script de tema presente"

  # 4. La hoja de estilos referenciada se descarga
  css_path=$(grep -aoE 'href="[^"]*assets/styles-[^"]*\.css"' "$page" | head -1 | sed -E 's/^href="//; s/"$//')
  [ -n "$css_path" ] || { fail "El HTML no referencia una hoja de estilos"; return 1; }
  case "$css_path" in
    http*) css_url="$css_path" ;;
    /*) css_url="$(sed -E 's#^(https?://[^/]+).*#\1#' <<<"$BASE")$css_path" ;;
    *) css_url="$BASE$css_path" ;;
  esac
  css_status=$(curl -sS -o /dev/null -w "%{http_code}" --max-time 20 "$css_url") || { fail "No se pudo descargar $css_url"; return 1; }
  [ "$css_status" = "200" ] || { fail "$css_url respondió HTTP $css_status"; return 1; }
  ok "Hoja de estilos disponible ($css_path)"
}

for i in $(seq 1 "$ATTEMPTS"); do
  echo "— Intento $i de $ATTEMPTS"
  if check; then
    echo "Healthcheck OK"
    exit 0
  fi
  [ "$i" -lt "$ATTEMPTS" ] && sleep "$DELAY"
done

echo "Healthcheck FALLÓ tras $ATTEMPTS intentos" >&2
exit 1
