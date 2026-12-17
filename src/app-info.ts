// Zentrale App-Angaben – die einzige Stelle für Name und Farben.
// „Punkteblock" ist ein Arbeitstitel. Umbenennen: siehe CLAUDE.md, Abschnitt „Umbenennen".
export const APP = {
  name: 'Punkteblock',
  kurzname: 'Punkteblock',
  beschreibung: 'Digitaler Spielblock für Würfelspiele mit echten Würfeln',
  // Präfix für alles, was lokal gespeichert wird (gemeinsamer Origin fgoos.github.io).
  speicherPraefix: 'punkteblock:',
  farben: {
    thema: '#f7f3ea', // Statusleiste/Browser-UI
    hintergrund: '#f7f3ea', // Startbildschirm beim Öffnen
    icon: '#2f5d50', // Hintergrund der App-Icons
  },
} as const
