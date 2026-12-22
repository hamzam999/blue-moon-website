#!/usr/bin/env bash
# Zip the project SOURCE for a Node.js host (e.g. Hostinger "Node.js Web App" upload).
# The host runs `npm install`, `npm run build` and `npm start`. Usage: scripts/release.sh
set -euo pipefail
cd "$(dirname "$0")/.."
command -v zip >/dev/null || { echo "zip is not installed (sudo apt install zip)"; exit 1; }

echo "==> Checking the build locally"
npm run build

STAMP="$(date +%Y%m%d-%H%M)"
ZIP="release/bluemoon-source-$STAMP.zip"
rm -rf release && mkdir -p release
echo "==> Zipping source to $ZIP"
zip -rq "$ZIP" . \
  -x "node_modules/*" ".next/*" "out/*" "release/*" "screenshots/*" ".git/*" ".claude/*" \
     "images/_raw/*" "images/_culled/*" "images/keep/*" "video/*" ".env*" "*.DS_Store" "*.tsbuildinfo" "next-env.d.ts"
ls -lh release
echo "Upload the zip, then on the host: install = npm install, build = npm run build, start = npm start"
