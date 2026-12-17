// Laufzeit-Zustand von Spiel K. Liegt im Modul, nicht in der Komponente: Wer kurz ins
// Startmenü wechselt (oder auf Android „Zurück" drückt), findet die Partie unverändert vor.
// Jede Änderung wird sofort gespeichert (IndexedDB), damit die Partie auch das Schließen
// der App übersteht. Gerechnet und geprüft wird hier nichts – das machen partie.ts und
// speicherformat.ts.
import { bitteUmDauerhaftenSpeicher } from '../../lib/speicher'
import { Gespeichert } from '../../lib/gespeichert.svelte'
import { aendere, kurzstatus, rueckgaengig, starte } from './partie'
import type { FeldId } from './regeln'
import { ausSpeicher, type DatenK, LEER_K, zuSpeicher } from './speicherformat'

class ZustandK {
  #daten = new Gespeichert<DatenK>('k', LEER_K, ausSpeicher, zuSpeicher)

  /** Erst danach wird etwas angezeigt. */
  get geladen() {
    return this.#daten.geladen
  }
  /** true = dieser Browser speichert nicht (oder das letzte Speichern scheiterte). */
  get speichertNicht() {
    return this.#daten.speichertNicht
  }
  /** `null` = keine Partie, die Aufstellung wird gezeigt. */
  get stand() {
    return this.#daten.wert.stand
  }
  /** Die zuletzt eingegebenen Namen, als Vorschlag für die nächste Partie. */
  get letzteNamen() {
    return this.#daten.wert.letzteNamen
  }
  /** Für die Kachel im Startmenü; `null`, wenn keine Partie läuft. */
  get status() {
    return this.stand ? kurzstatus(this.stand.partie) : null
  }

  laden() {
    return this.#daten.laden()
  }

  starten(namen: readonly string[]) {
    this.#daten.setzen({ stand: starte(namen), letzteNamen: [...namen] })
    bitteUmDauerhaftenSpeicher()
  }

  setze(spieler: number, feld: FeldId, wert: number | null) {
    const stand = this.stand
    if (!stand) return
    const neu = aendere(stand, spieler, feld, wert)
    if (neu !== stand) this.#daten.setzen({ ...this.#daten.wert, stand: neu })
  }

  rueckgaengig() {
    const stand = this.stand
    if (!stand || stand.verlauf.length === 0) return
    this.#daten.setzen({ ...this.#daten.wert, stand: rueckgaengig(stand) })
  }

  beenden() {
    this.#daten.setzen({ ...this.#daten.wert, stand: null })
  }
}

export const spielK = new ZustandK()
