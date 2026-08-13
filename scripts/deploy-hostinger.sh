#!/usr/bin/env bash
set -euo pipefail
APP_DIR="${HOSTINGER_APP_DIR:-/var/www/veritas-law-firm}"
cd "$APP_DIR"
if [ ! -f .env ]; then echo "Missing $APP_DIR/.env. Copy .env.example and configure production secrets before deployment." >&2; exit 1; fi
corepack enable
pnpm install --frozen-lockfile
pnpm run check
pnpm run test
pnpm run build
mkdir -p data
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save
