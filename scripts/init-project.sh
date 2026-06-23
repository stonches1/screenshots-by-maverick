#!/bin/bash
# Scaffold a new screenshot-framing project from the bundled Next.js template.
#
# Usage: ./init-project.sh <destination-dir> <skill-template-dir>
#   <destination-dir>     where the project is created (e.g. ./app-screenshots)
#   <skill-template-dir>  the skill's assets/nextjs-template directory
#
# After running: cd <destination-dir>, edit src/app/config.js, drop raw
# screenshots into public/screenshots/<locale>/, then build (see SKILL.md).

set -euo pipefail

DEST="${1:?destination dir required}"
TEMPLATE="${2:?template dir required}"

if [ -d "$DEST" ] && [ -n "$(ls -A "$DEST" 2>/dev/null)" ]; then
  echo "ERROR: $DEST already exists and is not empty."
  exit 1
fi

mkdir -p "$DEST"
cp -R "$TEMPLATE/." "$DEST/"

# Create the raw screenshot input folders for the default locale.
mkdir -p "$DEST/public/screenshots/en" "$DEST/public/screenshots-ipad/en"

echo "Project created at: $DEST"
echo "Next:"
echo "  1. Edit $DEST/src/app/config.js (theme, slides, devices, locales)"
echo "  2. Put raw PNGs in $DEST/public/screenshots/<locale>/NN-key.png"
echo "  3. cd $DEST && npm install && npx playwright install chromium"
echo "  4. npm run dev  (in one shell)"
echo "  5. node scripts/capture-all.mjs  ->  framed PNGs in dist/"
