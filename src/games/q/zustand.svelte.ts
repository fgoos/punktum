// Laufende Partie Qwixx (Speicher-Schlüssel „q" – nie ändern). Ein Block pro Handy (E12).
// Gespeichert wird die Liste der Aktionen; der Block entsteht durch Nachspielen (regeln.ts).
import { Gespeichert } from '../../lib/gespeichert.svelte'
import { bitteUmDauerhaftenSpeicher } from '../../lib/speicher'
import { type Aktion, anwenden, ausSpeicher, type DatenQ, LEER_Q, nachspielen, spielende, wertung, zuSpeicher } from './regeln'

class ZustandQ {
  #daten = new Gespeichert<DatenQ>('q', LEER_Q, ausSpeicher, zuSpeicher)
  /** Der Block nach allen Aktionen. */
  block = $derived(nachspielen(this.#daten.wert.aktionen))

  get geladen() {
    return this.#daten.geladen
  }
  get speichertNicht() {
    return this.#daten.speichertNicht
  }
  get aktionen() {
    return this.#daten.wert.aktionen
  }
  /** Für die Kachel im Startmenü; `null`, solange nichts angekreuzt ist. */
  get status() {
    if (this.aktionen.length === 0) return null
    const punkte = wertung(this.block).gesamt
    return spielende(this.block) ? `Spielende · ${punkte} Punkte` : `Partie läuft · ${punkte} Punkte`
  }

  laden() {
    return this.#daten.laden()
  }

  /** Führt eine Aktion aus; wirft, wenn sie gegen die Regeln verstößt (die Oberfläche bietet nur Erlaubtes an). */
  tue(aktion: Aktion) {
    anwenden(this.block, aktion)
    this.#daten.setzen({ aktionen: [...this.aktionen, aktion] })
    bitteUmDauerhaftenSpeicher()
  }

  rueckgaengig() {
    if (this.aktionen.length > 0) this.#daten.setzen({ aktionen: this.aktionen.slice(0, -1) })
  }

  neuePartie() {
    this.#daten.setzen({ aktionen: [] })
  }
}

export const spielQ = new ZustandQ()
