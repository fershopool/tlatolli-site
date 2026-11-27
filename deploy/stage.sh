#!/bin/sh
# Arma el paquete publicable en deploy/out (sin .git, docs ni fuentes) y, con --deploy, lo sube a Pages.
set -eu
cd "$(dirname "$0")/.."
node build.mjs && node tools/check.mjs
mkdir -p deploy/out
mkdir -p deploy/out/frontend/src
rsync -a --delete --exclude .DS_Store dist/ deploy/out/dist/
rsync -a --delete --exclude .DS_Store frontend/src/assets/ deploy/out/frontend/src/assets/
rm -f deploy/out/*.html
rsync -a --exclude index.template.html --exclude .DS_Store ./*.html robots.txt sitemap.xml deploy/_headers deploy/404.html deploy/out/
[ "${1:-}" = "--deploy" ] && npx wrangler pages deploy deploy/out --project-name tlatolli-site --branch main
exit 0
