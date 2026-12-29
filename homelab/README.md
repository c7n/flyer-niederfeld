# Flyer-App auf dem eigenen Server

Zwei kleine Container: Caddy liefert die App aus, Mosquitto gleicht den Stand ab und speichert ihn. Von außen ist nur ein Port nötig. Die App hat keine Anmeldung: Wer den Server erreicht, sieht und ändert den Stand. Also nur im Heimnetz oder per VPN erreichbar machen.

## Starten

```sh
git clone https://github.com/c7n/flyer-niederfeld.git
cd flyer-niederfeld/homelab
docker compose up -d
```

## Mit vorhandenem Reverse Proxy, zum Beispiel Nginx Proxy Manager

Neuer Proxy Host:

- Domain: ein Name, für den dein Zertifikat gilt, zum Beispiel `flyer.example.org`
- Scheme `http`, Forward auf die IP des Docker-Hosts, Port `8099`
- **Websockets Support: an**, Cache Assets: aus
- SSL: dein Zertifikat, Force SSL an

Der Name muss im VPN auf den Proxy zeigen. HTTPS ist Pflicht, sonst gibt das iPhone den Standort nicht frei.

## Ohne Reverse Proxy

`.env.example` als `.env` kopieren und die drei Zeilen einschalten. Danach auf jedem iPhone einmal:

1. `http://DEIN-NAME/zertifikat.crt` in Safari öffnen und das Profil laden.
2. Einstellungen, Allgemein, VPN und Geräteverwaltung: Profil installieren.
3. Einstellungen, Allgemein, Info, Zertifikatsvertrauenseinstellungen: Zertifikat einschalten.

## Aktualisieren und sichern

```sh
git pull && docker compose up -d --force-recreate
```

Sicherung nach `flyer-stand.tgz`:

```sh
docker compose stop mosquitto
docker run --rm -v flyer_stand:/d -v "$PWD":/b alpine tar czf /b/flyer-stand.tgz -C /d .
docker compose start mosquitto
```

`docker compose down` behält die Daten. `docker compose down -v` löscht sie.
