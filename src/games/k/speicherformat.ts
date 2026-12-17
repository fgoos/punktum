// Wie Spiel K gespeichert wird – und die Prüfung beim Laden. Gespeicherte Daten können von
// einer älteren App-Version stammen oder beschädigt sein: Dann lieber neu anfangen als abstürzen.
// Rein, ohne Svelte/DOM; getestet in speicherformat.test.ts.
import { MAX_SPIELER, type Schritt, type SpielstandK } from './partie'
import { FELDER, type FeldId, istErlaubt } from './regeln'

/** Bei jeder inkompatiblen Änderung erhöhen und eine Umwandlung für die alte Version ergänzen. */
export const FORMAT_VERSION = 1

export type DatenK = {
  /** Laufende oder beendete Partie; `null` = keine (Aufstellung wird gezeigt). */
  readonly stand: SpielstandK | null
  /** Zuletzt eingegebene Namen, als Vorschlag für die nächste Partie. */
  readonly letzteNamen: readonly string[]
}

export const LEER_K: DatenK = { stand: null, letzteNamen: [] }

export const zuSpeicher = (daten: DatenK) => ({ version: FORMAT_VERSION, ...daten })

// ---------------------------------------------------------------------------
// Prüfung

const istObjekt = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const istText = (x: unknown): x is string => typeof x === 'string'
const istFeld = (x: unknown): x is FeldId => istText(x) && (FELDER as readonly string[]).includes(x)
const istWertOderLeer = (feld: FeldId, x: unknown) => x === null || (typeof x === 'number' && istErlaubt(feld, x))

function istBlock(x: unknown): boolean {
  return istObjekt(x) && Object.entries(x).every(([feld, wert]) => istFeld(feld) && typeof wert === 'number' && istErlaubt(feld, wert))
}

function istSchritt(x: unknown, spielerzahl: number): x is Schritt {
  return (
    istObjekt(x) &&
    Number.isInteger(x.spieler) &&
    (x.spieler as number) >= 0 &&
    (x.spieler as number) < spielerzahl &&
    istFeld(x.feld) &&
    istWertOderLeer(x.feld, x.vorher) &&
    istWertOderLeer(x.feld, x.nachher)
  )
}

function liesStand(x: unknown): SpielstandK | null {
  if (!istObjekt(x) || !istObjekt(x.partie) || !Array.isArray(x.verlauf)) return null
  const { spieler, bloecke } = x.partie
  if (!Array.isArray(spieler) || spieler.length < 1 || spieler.length > MAX_SPIELER) return null
  if (!spieler.every((name) => istText(name) && name.trim() !== '')) return null
  if (!Array.isArray(bloecke) || bloecke.length !== spieler.length || !bloecke.every(istBlock)) return null
  if (!x.verlauf.every((s) => istSchritt(s, spieler.length))) return null
  return x as SpielstandK
}

/** Prüft gespeicherte Rohdaten. `null` = unbrauchbar (fremde Version, beschädigt). */
export function ausSpeicher(roh: unknown): DatenK | null {
  if (!istObjekt(roh) || roh.version !== FORMAT_VERSION) return null
  const stand = roh.stand === null ? null : liesStand(roh.stand)
  if (stand === null && roh.stand !== null) return null
  const namen = roh.letzteNamen
  const letzteNamen =
    Array.isArray(namen) && namen.length <= MAX_SPIELER && namen.every(istText) ? (namen as string[]) : []
  return { stand, letzteNamen }
}
