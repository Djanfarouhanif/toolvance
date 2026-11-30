#!/bin/sh
# Pull the latest code and (re)start the stack. Run on the server from the repo root.
set -eu
cd "$(dirname "$0")/.."

git pull --ff-only
docker compose build --pull
docker compose up -d --remove-orphans
docker image prune -f >/dev/null

echo "Waiting for the services..."
sleep 10
docker compose ps
for url in https://toolvance.tech/en https://api.toolvance.tech/api/v1/health/ https://admin.toolvance.tech/; do
  printf '%-45s %s\n' "$url" "$(curl -s -o /dev/null -w '%{http_code}' "$url")"
done
