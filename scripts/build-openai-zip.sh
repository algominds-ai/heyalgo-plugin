#!/usr/bin/env bash
set -euo pipefail

# Builds a clean, OpenAI ChatGPT & Codex Plugin Directory submission ZIP
# conforming to https://developers.openai.com/plugins/deploy/submission.
# Includes only .codex-plugin/plugin.json, .mcp.json, skills/, and assets/
# so the ZIP stays free of non-OpenAI root manifests or hooks.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(node -e "console.log(JSON.parse(require('fs').readFileSync('$ROOT_DIR/.codex-plugin/plugin.json','utf8')).version)")"
OUT_PATH="${1:-$ROOT_DIR/dist/heyalgo-openai-plugin-v${VERSION}.zip}"

mkdir -p "$(dirname "$OUT_PATH")"
rm -f "$OUT_PATH"

STAGE_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGE_DIR"' EXIT

cp -R "$ROOT_DIR/.codex-plugin" "$STAGE_DIR/.codex-plugin"
cp "$ROOT_DIR/.mcp.json" "$STAGE_DIR/.mcp.json"
cp -R "$ROOT_DIR/skills" "$STAGE_DIR/skills"
cp -R "$ROOT_DIR/assets" "$STAGE_DIR/assets"

# Remove any macOS Finder metadata or __pycache__
find "$STAGE_DIR" -name '.DS_Store' -o -name '__pycache__' -exec rm -rf {} + 2>/dev/null || true

(cd "$STAGE_DIR" && zip -qr "$OUT_PATH" .codex-plugin .mcp.json skills assets)
echo "Built $OUT_PATH"
