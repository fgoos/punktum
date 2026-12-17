// Eine Partie Kniffel: mehrere Spieler, je ein Block, dazu der Verlauf für „Rückgängig".
// Reine Funktionen ohne Svelte/DOM; jede Änderung liefert einen neuen Stand zurück.
import { rangliste } from '../../lib/rangliste'
import { type Eintraege, eintragen, FELDER, type FeldId, gesamt, istFertig } from './regeln'

export const MAX_SPIELER = 8
export const MAX_NAME = 20

export type PartieK = {
  /** Anzeigenamen in Spielreihenfolge. */
  readonly spieler: readonly string[]
  /** Ein Block je Spieler, gleiche Reihenfolge wie `spieler`. */
  readonly bloecke: readonly Eintraege[]
}

/** Eine Änderung an einem Feld; `null` = Feld war bzw. ist leer. */
export type Schritt = {
  readonly spieler: number
  readonly feld: FeldId
  readonly vorher: number | null
  readonly nachher: number | null
}

/** Alles, was eine laufende Partie ausmacht (so wird sie in AP6 auch gespeichert). */
export type SpielstandK = {
  readonly partie: PartieK
  readonly verlauf: readonly Schritt[]
}

export const standardName = (index: number) => `Spieler ${index + 1}`

/** Leere Namen werden zu „Spieler n", Leerzeichen zusammengefasst, zu lange Namen gekürzt. */
export function bereinigeName(name: string, index: number): string {
  const kurz = Array.from(name.trim().replace(/\s+/g, ' ')).slice(0, MAX_NAME).join('').trim()
  return kurz || standardName(index)
}

export function neuePartie(namen: readonly string[]): PartieK {
  if (namen.length < 1 || namen.length > MAX_SPIELER) {
    throw new Error(`Eine Partie braucht 1 bis ${MAX_SPIELER} Spieler, nicht ${namen.length}`)
  }
  const spieler = namen.map(bereinigeName)
  return { spieler, bloecke: spieler.map(() => ({})) }
}

/**
 * Setzt, ändert oder leert (`wert = null`) ein Feld. Ungültige Werte werfen einen Fehler,
 * denselben wie beim ersten Eintragen.
 */
export function setzeWert(p: PartieK, spieler: number, feld: FeldId, wert: number | null): PartieK {
  const block = p.bloecke[spieler]
  if (block === undefined) throw new Error(`Spieler ${spieler} gibt es in dieser Partie nicht`)
  const ohne: Eintraege = { ...block }
  delete ohne[feld]
  const neu = wert === null ? ohne : eintragen(ohne, feld, wert)
  return { ...p, bloecke: p.bloecke.map((b, i) => (i === spieler ? neu : b)) }
}

const belegt = (e: Eintraege) => FELDER.filter((feld) => e[feld] !== undefined).length

export const istPartieFertig = (p: PartieK) => p.bloecke.every(istFertig)

/**
 * Wer dran ist: der Spieler mit den wenigsten belegten Feldern, bei Gleichstand der
 * vorderste. Ergibt sich aus dem Block selbst, muss also nicht mitgeführt werden.
 * `null`, wenn alle fertig sind.
 */
export function amZug(p: PartieK): number | null {
  if (istPartieFertig(p)) return null
  let wer = 0
  p.bloecke.forEach((block, i) => {
    if (belegt(block) < belegt(p.bloecke[wer])) wer = i
  })
  return wer
}

/** Für die Kachel im Startmenü, z. B. „Runde 7 von 13 · Blau ist dran". */
export function kurzstatus(p: PartieK): string {
  const wer = amZug(p)
  if (wer === null) return 'Partie beendet · Endstand ansehen'
  const runde = Math.min(...p.bloecke.map(belegt)) + 1
  const dran = p.spieler.length > 1 ? ` · ${p.spieler[wer]} ist dran` : ''
  return `Runde ${runde} von ${FELDER.length}${dran}`
}

/** Rangliste nach Gesamtpunkten; bei Gleichstand teilen sich Spieler den Platz. */
export function endstand(p: PartieK) {
  return rangliste(p.spieler.map((name, spieler) => ({ name, spieler, punkte: gesamt(p.bloecke[spieler]) })))
}

// ---------------------------------------------------------------------------
// Spielstand mit Verlauf

export const starte = (namen: readonly string[]): SpielstandK => ({ partie: neuePartie(namen), verlauf: [] })

/** Trägt ein, ändert oder leert ein Feld und merkt sich die Änderung für „Rückgängig". */
export function aendere(s: SpielstandK, spieler: number, feld: FeldId, wert: number | null): SpielstandK {
  const vorher = s.partie.bloecke[spieler]?.[feld] ?? null
  const partie = setzeWert(s.partie, spieler, feld, wert)
  if (vorher === wert) return s
  return { partie, verlauf: [...s.verlauf, { spieler, feld, vorher, nachher: wert }] }
}

/** Nimmt die letzte Änderung zurück. Ohne Verlauf bleibt alles, wie es ist. */
export function rueckgaengig(s: SpielstandK): SpielstandK {
  const letzter = s.verlauf.at(-1)
  if (!letzter) return s
  return {
    partie: setzeWert(s.partie, letzter.spieler, letzter.feld, letzter.vorher),
    verlauf: s.verlauf.slice(0, -1),
  }
}
