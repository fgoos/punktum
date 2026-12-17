// Laufzeit-Zustand von Spiel K. Liegt im Modul, nicht in der Komponente: Wer kurz ins
// Startmenü wechselt (oder auf Android „Zurück" drückt), findet die Partie unverändert vor.
// Gerechnet wird hier nichts – das machen die reinen Funktionen in partie.ts.
// Speichern über das Schließen der App hinaus kommt in AP6.
import { aendere, rueckgaengig, type SpielstandK, starte } from './partie'
import type { FeldId } from './regeln'

class ZustandK {
  /** `null` = keine Partie läuft, die Aufstellung wird gezeigt. */
  stand = $state.raw<SpielstandK | null>(null)
  /** Die zuletzt eingegebenen Namen, als Vorschlag für die nächste Partie. */
  letzteNamen = $state.raw<readonly string[]>([])

  starten(namen: readonly string[]) {
    this.stand = starte(namen)
    this.letzteNamen = namen
  }

  setze(spieler: number, feld: FeldId, wert: number | null) {
    if (this.stand) this.stand = aendere(this.stand, spieler, feld, wert)
  }

  rueckgaengig() {
    if (this.stand) this.stand = rueckgaengig(this.stand)
  }

  beenden() {
    this.stand = null
  }
}

export const spielK = new ZustandK()
