# Veritas Law Firm — Node.js deployment

This standalone Node.js project preserves the bilingual public website, legal-guide management, consultation storage, optional email notifications, and password-protected administration.

## Local use

Create production values from `deployment.env.template`, then run `pnpm install` and `pnpm dev`. Generate an administrator password hash with `pnpm hash-password "your-long-password"`.

## Hostinger VPS

Use GitHub Actions over SSH. On the VPS, run `sudo bash scripts/hostinger-bootstrap.sh your-domain.tld`, create `/var/www/veritas-law-firm/.env` from `deployment.env.template`, add the deploy public key to `/home/veritas/.ssh/authorized_keys`, then configure `HOSTINGER_HOST`, `HOSTINGER_PORT`, `HOSTINGER_USERNAME`, `HOSTINGER_APP_DIR`, and `HOSTINGER_SSH_KEY` as GitHub repository secrets. After DNS points to the VPS, issue TLS with `sudo certbot --nginx -d your-domain.tld`.
