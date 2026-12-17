// Ein Wert, der im Speicher landet, sobald er sich ändert – Grundlage für „Partie speichern"
// in jedem Spiel. Das Spiel liefert nur, wie es seine Daten prüft und schreibt.
import { lies, schreibe } from './speicher'

export class Gespeichert<T> {
  /** Aktueller Wert; vor dem Laden der Leerwert. */
  wert = $state.raw<T>(undefined as T)
  /** Erst danach zeigt das Spiel etwas an (kein Aufblitzen eines leeren Blocks). */
  geladen = $state(false)
  /** true, wenn dieser Browser nicht speichern kann oder das letzte Speichern scheiterte. */
  speichertNicht = $state(false)

  #schluessel: string
  #lesen: (roh: unknown) => T | null
  #schreiben: (wert: T) => unknown
  #geaendert = false

  /**
   * @param schluessel Speicher-Schlüssel, in der Regel die Spiel-ID.
   * @param leer Wert, wenn noch nichts (oder nur Unbrauchbares) gespeichert ist.
   * @param lesen prüft gespeicherte Rohdaten; `null` = unbrauchbar, dann gilt `leer`.
   * @param schreiben macht aus dem Wert das, was gespeichert wird (z. B. mit Formatversion).
   */
  constructor(schluessel: string, leer: T, lesen: (roh: unknown) => T | null, schreiben: (wert: T) => unknown) {
    this.wert = leer
    this.#schluessel = schluessel
    this.#lesen = lesen
    this.#schreiben = schreiben
  }

  async laden(): Promise<void> {
    try {
      const roh = await lies(this.#schluessel)
      const gelesen = roh === undefined ? null : this.#lesen(roh)
      // Hat jemand schon vor Ende des Ladens etwas geändert, gewinnt die Änderung.
      if (gelesen !== null && !this.#geaendert) this.wert = gelesen
    } catch {
      this.speichertNicht = true
    } finally {
      this.geladen = true
    }
  }

  /**
   * Übernimmt den neuen Wert sofort und speichert ihn im Hintergrund. Schreibvorgänge laufen
   * nacheinander, damit nie ein älterer Stand einen neueren überschreibt.
   */
  setzen(neu: T): Promise<void> {
    this.wert = neu
    this.#geaendert = true
    const daten = this.#schreiben($state.snapshot(neu) as T)
    this.#kette = this.#kette
      .then(() => schreibe(this.#schluessel, daten))
      .then(
        () => void (this.speichertNicht = false),
        () => void (this.speichertNicht = true),
      )
    return this.#kette
  }

  #kette: Promise<void> = Promise.resolve()
}
