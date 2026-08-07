#!/usr/bin/env bash
# Instala (ou atualiza) a skill mobile-design no Claude Code.
#   curl -fsSL https://raw.githubusercontent.com/JohnGabie/skill-design-mobile/main/install.sh | bash
set -euo pipefail

REPO="https://github.com/JohnGabie/skill-design-mobile.git"
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}/mobile-design"

command -v git >/dev/null 2>&1 || { echo "git nao encontrado. Instale o git e rode de novo." >&2; exit 1; }

if [ -d "$DEST/.git" ]; then
  echo "Atualizando $DEST"
  git -C "$DEST" pull --ff-only
elif [ -e "$DEST" ]; then
  echo "$DEST ja existe e nao e um clone deste repo." >&2
  echo "Mova ou apague a pasta e rode de novo." >&2
  exit 1
else
  echo "Instalando em $DEST"
  mkdir -p "$(dirname "$DEST")"
  git clone --depth 1 "$REPO" "$DEST"
fi

echo
echo "Pronto. Reinicie o Claude Code e rode /mobile-design para confirmar."
