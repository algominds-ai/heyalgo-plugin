#!/usr/bin/env bash
set -euo pipefail

# Builds a clean, OpenAI ChatGPT & Codex Plugin Directory submission ZIP
# conforming to https://developers.openai.com/plugins/deploy/submission.
# Stages ONLY:
#   - .codex-plugin/plugin.json (pointing onboardingSkill to ./skills/heyalgo/SKILL.md)
#   - .mcp.json (pointing strictly to the 52-tool non-commerce /api/mcp/openai endpoint)
#   - skills/heyalgo/SKILL.md (scoped strictly to /api/mcp/openai)
#   - assets/

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="$(node -e "console.log(JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')).version)" "$ROOT_DIR/.codex-plugin/plugin.json")"
RAW_OUT_PATH="${1:-$ROOT_DIR/dist/heyalgo-openai-plugin-v${VERSION}.zip}"

# Resolve OUT_PATH to an absolute path before changing into STAGE_DIR so
# relative paths (e.g. ./bundle.zip) are never written inside STAGE_DIR and deleted on EXIT.
OUT_DIR="$(dirname "$RAW_OUT_PATH")"
mkdir -p "$OUT_DIR"
OUT_PATH="$(cd "$OUT_DIR" && pwd)/$(basename "$RAW_OUT_PATH")"
rm -f "$OUT_PATH"

STAGE_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGE_DIR"' EXIT

mkdir -p "$STAGE_DIR/.codex-plugin" "$STAGE_DIR/skills/heyalgo"

# Stage .codex-plugin/plugin.json with onboardingSkill aligned to the single OpenAI skill
node -e '
const fs = require("fs");
const [src, dst] = process.argv.slice(1);
const manifest = JSON.parse(fs.readFileSync(src, "utf8"));
if (manifest.extensions && manifest.extensions["com.openai"]) {
  manifest.extensions["com.openai"].onboardingSkill = "./skills/heyalgo/SKILL.md";
}
fs.writeFileSync(dst, JSON.stringify(manifest, null, 2) + "\n");
' "$ROOT_DIR/.codex-plugin/plugin.json" "$STAGE_DIR/.codex-plugin/plugin.json"

cp "$ROOT_DIR/templates/openai/.mcp.json" "$STAGE_DIR/.mcp.json"
cp "$ROOT_DIR/templates/openai/SKILL.md" "$STAGE_DIR/skills/heyalgo/SKILL.md"
cp -R "$ROOT_DIR/assets" "$STAGE_DIR/assets"

# Remove any macOS Finder metadata or __pycache__
find "$STAGE_DIR" \( -name '.DS_Store' -o -name '__pycache__' \) -exec rm -rf {} + 2>/dev/null || true

(cd "$STAGE_DIR" && zip -qr "$OUT_PATH" .codex-plugin .mcp.json skills assets)
echo "Built $OUT_PATH"
