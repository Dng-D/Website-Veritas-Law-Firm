#!/usr/bin/env bash
set -euo pipefail
DOMAIN="${1:?Use: sudo bash scripts/hostinger-bootstrap.sh your-domain.tld [app-dir]}"
APP_DIR="${2:-/var/www/veritas-law-firm}"
APP_USER="veritas"
apt-get update
apt-get install -y ca-certificates curl git build-essential nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
apt-get install -y nodejs
npm install -g pnpm pm2
id -u "$APP_USER" >/dev/null 2>&1 || adduser --disabled-password --gecos "" "$APP_USER"
install -d -o "$APP_USER" -g "$APP_USER" -m 0755 "$APP_DIR"
install -d -o "$APP_USER" -g "$APP_USER" -m 0700 "/home/$APP_USER/.ssh"
cp deploy/nginx/veritas-law-firm.conf "/etc/nginx/sites-available/$DOMAIN"
sed -i "s/__DOMAIN__/$DOMAIN/g" "/etc/nginx/sites-available/$DOMAIN"
ln -sf "/etc/nginx/sites-available/$DOMAIN" "/etc/nginx/sites-enabled/$DOMAIN"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
ufw allow 'Nginx Full' || true
echo "Bootstrap complete. Add the GitHub Actions public deploy key to /home/$APP_USER/.ssh/authorized_keys, create $APP_DIR/.env from .env.example, then configure repository secrets."
