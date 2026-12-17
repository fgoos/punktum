# Punktum

Digitaler Spielblock für Würfelspiele: Gewürfelt wird mit echten Würfeln am Tisch,
die Punkte trägt man in der App ein, und die App rechnet. Läuft als Web-App (PWA)
auf iPhone und Android, auch offline, ohne App Store.

**Stand:** Version 0.1. Kniffel und Kniffel Extreme (mit Zusatzwurf-Chips) sind
spielbar: Block, Rückgängig, Speichern. Qwixx und Anleitungen in der App folgen.

## Installation auf dem Handy
Die App liegt unter **https://fgoos.github.io/punktum/**. Eine Anleitung zum
Installieren auf iPhone und Android folgt.

## Entwickeln
Voraussetzung: Node 24.

```sh
npm install
npm run dev      # lokaler Entwicklungsserver
npm run verify   # Typprüfung, Tests und Build
npm run klicktest  # App in headless Chrome bedienen (braucht Chrome)
```

Aufbau und Regeln für Beiträge: siehe [CLAUDE.md](CLAUDE.md).
