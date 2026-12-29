#!/bin/sh
# Sichert den gemeinsamen Stand nach ~/flyer-sicherungen und holt danach die neueste Fassung der App.
set -e
cd "$(dirname "$0")"
Z="$HOME/flyer-sicherungen"; F="stand-$(date +%Y%m%d-%H%M%S).tgz"
mkdir -p "$Z"
docker compose stop mosquitto
trap 'docker compose start mosquitto' EXIT
docker run --rm -v flyer_stand:/d:ro -v "$Z":/b --entrypoint tar eclipse-mosquitto:2 czf "/b/$F" -C /d .
tar tzf "$Z/$F" | grep -q mosquitto.db
trap - EXIT
docker compose start mosquitto
git pull --ff-only
docker compose up -d --force-recreate --no-deps caddy
echo "Fertig. Sicherung: $Z/$F"
