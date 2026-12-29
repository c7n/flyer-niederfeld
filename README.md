# Flyer Niederfeld

Web-App zum Flyer-Verteilen: Karte mit Gebieten, Standort, Weg mitverfolgen, Straßen abhaken, Route, gemeinsamer Stand.

- `index.html` ist die ganze App, ohne Build und ohne eigenen Server.
- Der gemeinsame Stand läuft Ende-zu-Ende-verschlüsselt (AES-GCM) über den öffentlichen MQTT-Dienst broker.hivemq.com. Der Schlüssel steckt nur im Einladungslink hinter `#r-`. Den Link deshalb nie hier eintragen.
- Eigener Server statt HiveMQ: siehe [homelab](homelab/README.md).

Kartendaten: © OpenStreetMap-Mitwirkende (ODbL), Overture Maps Foundation.

Luftbild unter `luftbild/`: Digitale Orthophotos 20 cm, Aufnahme Juli 2026, LGL-BW (2026), www.lgl-bw.de, [Datenlizenz Deutschland, Namensnennung 2.0](https://www.govdata.de/dl-de/by-2-0), zugeschnitten, umgerechnet und verkleinert.
