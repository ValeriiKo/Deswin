#!/usr/bin/env bash
# Enable UFW while keeping SSH reachable. Run once on the server.
set -euo pipefail

apt-get install -y ufw
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status verbose
