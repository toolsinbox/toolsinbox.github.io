#!/usr/bin/env bash
set -euo pipefail

APP_NAME="SnagMedia.app"
DEST_APP="/Applications/${APP_NAME}"
TMP_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

echo "최신 SnagMedia 릴리스 정보를 확인하는 중..."
ZIP_URL="$(curl -fsSL "https://api.github.com/repos/toolsinbox/toolsinbox.github.io/releases?per_page=10" 2>/dev/null | grep -o '"browser_download_url": *"[^"]*SnagMedia-[^"]*-mac\.zip"' | head -n 1 | cut -d'"' -f4 || true)"

if [[ -z "$ZIP_URL" ]]; then
  ZIP_URL="$(curl -fsSL "https://api.github.com/repos/imredcat/SnagMedia/releases/latest" 2>/dev/null | grep -o '"browser_download_url": *"[^"]*-mac\.zip"' | head -n 1 | cut -d'"' -f4 || true)"
fi

if [[ -z "$ZIP_URL" ]]; then
  echo "macOS 설치 패키지를 찾지 못했습니다." >&2
  exit 1
fi

echo "다운로드 중: $ZIP_URL"
curl -fL --progress-bar "$ZIP_URL" -o "${TMP_DIR}/snagmedia.zip"

echo "압축 해제 및 설치 중..."
ditto -xk "${TMP_DIR}/snagmedia.zip" "${TMP_DIR}/extracted"

SRC_APP="$(find "${TMP_DIR}/extracted" -maxdepth 2 -name "${APP_NAME}" -type d | head -n 1)"
if [[ -z "$SRC_APP" ]]; then
  echo "${APP_NAME}을 찾지 못했습니다." >&2
  exit 1
fi

rm -rf "$DEST_APP"
cp -R "$SRC_APP" "$DEST_APP"
xattr -cr "$DEST_APP"

echo "설치 완료: ${DEST_APP}"
open "$DEST_APP"
