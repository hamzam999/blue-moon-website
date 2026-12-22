#!/usr/bin/env bash
# Build the static site and zip it into ./release, ready to upload to shared hosting.
# Usage: scripts/release.sh [https://your-domain.com]
set -euo pipefail
cd "$(dirname "$0")/.."

command -v zip >/dev/null || { echo "zip is not installed (sudo apt install zip)"; exit 1; }
[ -n "${1:-}" ] && export NEXT_PUBLIC_SITE_URL="${1%/}"

echo "==> Building ${NEXT_PUBLIC_SITE_URL:-https://staybluemoon.com (default)}"
rm -rf out
npm run build

[ -f out/index.html ] || { echo "Build failed: out/index.html missing"; exit 1; }
[ -f out/.htaccess ] || { echo "Build problem: out/.htaccess missing"; exit 1; }

STAMP="$(date +%Y%m%d-%H%M)"
ZIP="bluemoon-site-$STAMP.zip"
rm -rf release
mkdir -p release

echo "==> Zipping to release/$ZIP"
(cd out && zip -rq "../release/$ZIP" . -x "*.DS_Store")

# Helper to run ON THE SERVER over SSH (not needed if you extract in cPanel File Manager)
cat > release/unzip-on-server.sh <<SH
#!/usr/bin/env bash
# Run on the server, inside the folder the domain serves (e.g. ~/public_html).
# Usage: bash unzip-on-server.sh $ZIP
set -euo pipefail
ZIP="\${1:-$ZIP}"
[ -f "\$ZIP" ] || { echo "\$ZIP not found in \$(pwd)"; exit 1; }
BACKUP="../site-backup-\$(date +%Y%m%d-%H%M)"
echo "Backing up current files to \$BACKUP (excluding the zip and this script)"
mkdir -p "\$BACKUP"
find . -mindepth 1 -maxdepth 1 ! -name "\$ZIP" ! -name unzip-on-server.sh -exec cp -a {} "\$BACKUP"/ \;
unzip -oq "\$ZIP"
rm -f "\$ZIP" unzip-on-server.sh
echo "Done. Hidden .htaccess present: \$( [ -f .htaccess ] && echo yes || echo NO )"
SH
chmod +x release/unzip-on-server.sh

cat > release/UPLOAD.txt <<TXT
Blue Moon Residency: upload steps
1. Upload $ZIP (and unzip-on-server.sh if you have SSH) to the folder your domain serves, e.g. public_html.
2. cPanel: File Manager > right-click the zip > Extract. Make sure hidden files are shown and .htaccess exists.
   SSH:    bash unzip-on-server.sh $ZIP   (backs up current files first, extracts, cleans up)
3. Test: / , /rooms/ , /contact/ and a missing URL (custom 404).
Back up any existing WordPress files first: extracting overwrites files with the same name.
TXT

echo "==> Done"
ls -lh release
