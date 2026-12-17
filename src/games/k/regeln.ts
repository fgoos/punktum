// Regeln von Kniffel als reine Funktionen – ohne Svelte, ohne DOM.
// Die App würfelt nicht: Gespielt wird mit echten Würfeln, eingetragen wird von Hand.
// Deshalb bietet der Block pro Kästchen nur Werte an, die mit fünf Würfeln überhaupt möglich sind.
// Block, Summen und Bonus rechnet der gemeinsame Würfelblock (games/wurfblock/).
import { blockLogik, type BonusStand, regelwerk } from '../wurfblock/regelwerk'
import { augensumme, erlaubteWerteAus, haeufigkeiten, laengsteFolge, wuerfeOhneReihenfolge } from '../wurfblock/wurf'
import { AUGENZAHL, FELD_INFO, FELDER_OBEN, FELDER_UNTEN, type FeldId } from './felder'

export { AUGENZAHL, FELD_INFO, FELDER, FELDER_OBEN, FELDER_UNTEN, istOben } from './felder'
export type { FeldId, FeldOben, FeldUnten } from './felder'

export const BONUS_SCHWELLE = 63
export const BONUS_PUNKTE = 35
export const PUNKTE = { fullHouse: 25, kleineStrasse: 30, grosseStrasse: 40, fuenferpasch: 50 } as const

// ---------------------------------------------------------------------------
// Wertung eines Wurfs (Grundlage für die erlaubten Werte; später auch für „Würfel in der App")

const W6 = [1, 2, 3, 4, 5, 6]

function pruefeWurf(wurf: readonly number[]): void {
  if (wurf.length !== 5 || !wurf.every((w) => Number.isInteger(w) && w >= 1 && w <= 6)) {
    throw new Error(`Ungültiger Wurf: [${wurf.join(', ')}] – erwartet fünf Würfel von 1 bis 6`)
  }
}

/** Punkte, die ein Wurf in einem Kästchen bringt (0 = passt nicht). */
export function wertung(feld: FeldId, wurf: readonly number[]): number {
  pruefeWurf(wurf)
  const summe = augensumme(wurf)
  const anzahl = haeufigkeiten(wurf)
  const meisteGleiche = Math.max(...anzahl)

  switch (feld) {
    case 'einser':
    case 'zweier':
    case 'dreier':
    case 'vierer':
    case 'fuenfer':
    case 'sechser': {
      const augen = AUGENZAHL[feld]
      return augen * anzahl[augen]
    }
    case 'dreierpasch':
      return meisteGleiche >= 3 ? summe : 0
    case 'viererpasch':
      return meisteGleiche >= 4 ? summe : 0
    case 'fullHouse':
      // Streng: genau drei von einer und zwei von einer anderen Zahl. Für den Block ohne
      // Bedeutung (angeboten werden ohnehin nur 0 und 25), relevant erst für „Würfel in der App".
      return anzahl.includes(3) && anzahl.includes(2) ? PUNKTE.fullHouse : 0
    case 'kleineStrasse':
      return laengsteFolge(wurf) >= 4 ? PUNKTE.kleineStrasse : 0
    case 'grosseStrasse':
      return laengsteFolge(wurf) === 5 ? PUNKTE.grosseStrasse : 0
    case 'fuenferpasch':
      return meisteGleiche === 5 ? PUNKTE.fuenferpasch : 0
    case 'chance':
      return summe
  }
}

/** Würfel des Spiels: fünf W6. */
export const WUERFEL = [{ anzahl: 5, seiten: W6 }] as const

/**
 * Aufsteigend sortiert; 0 bedeutet „gestrichen" und ist in jedem Kästchen erlaubt. Aus allen
 * verschiedenen Würfen berechnet (252; die Reihenfolge der Würfel ist für die Wertung egal).
 */
export const erlaubteWerte = erlaubteWerteAus<FeldId>(() => wuerfeOhneReihenfolge(WUERFEL), wertung)

// ---------------------------------------------------------------------------
// Das Regelwerk für den gemeinsamen Würfelblock

export const KNIFFEL = regelwerk<FeldId>({
  felderOben: FELDER_OBEN,
  felderUnten: FELDER_UNTEN,
  info: FELD_INFO,
  augenzahl: AUGENZAHL,
  bonusSchwelle: BONUS_SCHWELLE,
  bonusPunkte: BONUS_PUNKTE,
  chips: 0,
  erlaubteWerte,
})

// Block-Rechnung, auf Kniffel festgelegt (so nutzen sie Tests und Beispielpartie).
export type Eintraege = Partial<Record<FeldId, number>>
export type { BonusStand }
export const { istErlaubt, eintragen, summeOben, bonus, summeUnten, gesamt, istFertig, bonusStand } =
  blockLogik(KNIFFEL)
