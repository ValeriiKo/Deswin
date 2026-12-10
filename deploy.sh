#!/usr/bin/env bash
# Deploy the DESWIN site and contact API on a fresh Ubuntu VDS.
# Usage: ./deploy.sh [site-repo-url] [api-repo-url] [ref]
#   ref is used for BOTH repositories (they share the deploy branch name).
set -euo pipefail

SITE_REPO="${1:-https://github.com/ValeriiKo/Deswin.git}"
API_REPO="${2:-https://github.com/ValeriiKo/Deswin-api.git}"
SITE_REF="${3:-deploy/rc-1}"
ROOT_DIR="/opt/deswin"
SITE_DIR="$ROOT_DIR/Deswin-site"
API_DIR="$ROOT_DIR/Deswin-api"

echo "== Installing Docker if missing =="
if ! command -v docker >/dev/null 2>&1; then
  apt-get update -y
  apt-get install -y ca-certificates curl git
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc

  # Docker publishes packages for released Ubuntu codenames only.
  # Fall back to the latest known-good suite when this OS is newer than that list
  # (e.g. Ubuntu 26.04 "resolute" is not in the Docker repository).
  CODENAME="$(. /etc/os-release && echo "${VERSION_CODENAME:-}")"
  case "$CODENAME" in
    noble|oracular|plucky) SUITE="$CODENAME" ;;
    *) SUITE="noble" ;;
  esac

  cat >/etc/apt/sources.list.d/docker.sources <<DOCKER_SRC
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $SUITE
Components: stable
Architectures: amd64
Signed-By: /etc/apt/keyrings/docker.asc
DOCKER_SRC

  # Prefer Docker's own packages; if the pinned suite does not satisfy
  # dependencies on this release, fall back to the distribution packages.
  if ! { apt-get update -y &&
         apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin; }; then
    echo "!! Docker CE packages are unavailable for this release; using Ubuntu's docker.io."
    rm -f /etc/apt/sources.list.d/docker.sources
    apt-get update -y
    apt-get install -y docker.io
    # The Compose v2 plugin is packaged separately on Ubuntu.
    apt-get install -y docker-compose-v2 || apt-get install -y docker-compose-plugin || true
  fi

  systemctl enable --now docker
fi

# `docker compose` (v2 syntax) is required by this script.
if ! docker compose version >/dev/null 2>&1; then
  echo "ERROR: the 'docker compose' plugin is not available." >&2
  echo "Install it manually, then rerun: apt-get install -y docker-compose-v2" >&2
  exit 1
fi

sync_repo() {
  local repo="$1" dir="$2" ref="$3"
  if [ ! -d "$dir/.git" ]; then
    git clone "$repo" "$dir"
  fi
  git -C "$dir" fetch --all --prune --tags
  # Branch names may contain slashes (deploy/rc-1), so always resolve through origin/.
  git -C "$dir" checkout -B "$ref" "origin/$ref"
  git -C "$dir" reset --hard "origin/$ref"
  echo "   $(basename "$dir"): $(git -C "$dir" log -1 --pretty='%h %s')"
}

# 2 GB RAM is enough for these images only if builds run one at a time.
export COMPOSE_PARALLEL_LIMIT=1

echo "== Preparing sources in $ROOT_DIR =="
mkdir -p "$ROOT_DIR"
sync_repo "$SITE_REPO" "$SITE_DIR" "$SITE_REF"
sync_repo "$API_REPO" "$API_DIR" "$SITE_REF"

cd "$SITE_DIR"

if [ ! -f ./api.env ]; then
  cp ./api.env.example ./api.env
  echo
  echo "!! Created api.env from the example (SMTP values are empty)."
  echo "!! The site works right away: submissions are queued on disk until SMTP is configured."
  echo "!! When the mailbox is ready: nano $SITE_DIR/api.env && docker compose up -d contact-api"
  echo
fi

echo "== Building and starting containers (serial build to fit 2 GB RAM) =="
docker compose build --no-cache
docker compose up -d

echo "== Health checks =="
sleep 5
docker compose ps
curl -fsS http://127.0.0.1/health || echo "WARNING: /health failed"
echo
curl -fsSI http://127.0.0.1/ | head -n 1 || echo "WARNING: site home page failed"
echo
echo "Deployment finished. Enable the firewall next: ./deploy-firewall.sh"
