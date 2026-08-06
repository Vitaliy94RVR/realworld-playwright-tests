#!/usr/bin/env bash
# Скачивает allurectl (если его ещё нет локально) и загружает allure-results в Allure TestOps.
# Использует переменные ALLURE_ENDPOINT, ALLURE_PROJECT_ID, ALLURE_TOKEN из .env.
set -euo pipefail

cd "$(dirname "$0")/.."

# Подгружаем переменные окружения из .env, если файл существует.
if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

if [ -z "${ALLURE_ENDPOINT:-}" ] || [ -z "${ALLURE_PROJECT_ID:-}" ] || [ -z "${ALLURE_TOKEN:-}" ]; then
  echo "Ошибка: не заданы ALLURE_ENDPOINT / ALLURE_PROJECT_ID / ALLURE_TOKEN (проверьте .env)." >&2
  exit 1
fi

BINARY=./allurectl

if [ ! -f "$BINARY" ]; then
  OS=$(uname -s | tr '[:upper:]' '[:lower:]')
  ARCH_RAW=$(uname -m)
  case "$ARCH_RAW" in
    x86_64) ARCH=amd64 ;;
    arm64|aarch64) ARCH=arm64 ;;
    *) ARCH="$ARCH_RAW" ;;
  esac

  URL="https://github.com/allure-framework/allurectl/releases/latest/download/allurectl_${OS}_${ARCH}"
  echo "Скачиваю allurectl: $URL"
  curl -fsSL "$URL" -o "$BINARY"
  chmod +x "$BINARY"
fi

echo "Загружаю allure-results в Allure TestOps ($ALLURE_ENDPOINT, проект $ALLURE_PROJECT_ID)..."
"$BINARY" upload allure-results
