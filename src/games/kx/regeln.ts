// Regeln von Kniffel Extreme als reine Funktionen – ohne Svelte, ohne DOM.
// Quelle: offizielle Anleitung von Schmidt Spiele (Nr. 51296), gelesen 2026-12-17, hier in
// eigenen Worten umgesetzt. Gespielt wird mit fünf normalen Würfeln (1–6) und einem
// 10er-Würfel (0–9), der in jedem Kästchen mitzählt. 22 Kästchen, Bonus 45 ab 73 oben,
// je Spieler 3 Zusatzwurf-Chips (ein Chip = ein vierter Wurf, höchstens einer pro Zug).
// Block, Summen, Bonus und Chips rechnet der gemeinsame Würfelblock (games/wurfblock/).
import { blockLogik, regelwerk } from '../wurfblock/regelwerk'
import { augensumme, erlaubteWerteAus, haeufigkeiten, laengsteFolge, wuerfeOhneReihenfolge } from '../wurfblock/wurf'
import { AUGENZAHL, FELD_INFO, FELDER_OBEN, FELDER_UNTEN, type FeldId } from './felder'

export { AUGENZAHL, FELD_INFO, FELDER, FELDER_OBEN, FELDER_UNTEN } from './felder'
export type { FeldId } from './felder'

export const BONUS_SCHWELLE = 73
export const BONUS_PUNKTE = 45
export const CHIPS_JE_SPIELER = 3
export const PUNKTE = {
  dreiPaare: 35,
  zweiDreier: 45,
  fullHouse: 25,
  grossesFullHouse: 45,
  kleineStrasse: 30,
  grosseStrasse: 40,
  highway: 50,
  kniffel: 50,
  kniffelExtreme: 75,
  zehnOderWeniger: 40,
  dreiunddreissigOderMehr: 40,
} as const

const W6 = [1, 2, 3, 4, 5, 6]
const W10 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
/** Würfel des Spiels; im Wurf stehen die fünf W6 vorn, der W10 zuletzt. */
export const WUERFEL = [
  { anzahl: 5, seiten: W6 },
  { anzahl: 1, seiten: W10 },
] as const

function pruefeWurf(wurf: readonly number[]): void {
  const ganz = (w: number, von: number, bis: number) => Number.isInteger(w) && w >= von && w <= bis
  if (wurf.length !== 6 || !wurf.slice(0, 5).every((w) => ganz(w, 1, 6)) || !ganz(wurf[5], 0, 9)) {
    throw new Error(
      `Ungültiger Wurf: [${wurf.join(', ')}] – erwartet fünf Würfel von 1 bis 6 und zuletzt den 10er-Würfel (0 bis 9)`,
    )
  }
}

/** Punkte, die ein Wurf in einem Kästchen bringt (0 = passt nicht). */
export function wertung(feld: FeldId, wurf: readonly number[]): number {
  pruefeWurf(wurf)
  const summe = augensumme(wurf)
  const anzahl = haeufigkeiten(wurf)
  const meisteGleiche = Math.max(...anzahl)
  /** Wie viele verschiedene Zahlen mindestens n-mal vorkommen. */
  const zahlenMitMindestens = (n: number) => anzahl.filter((k) => k >= n).length
  /** Eine Zahl mindestens a-mal und eine andere mindestens b-mal (Full House und Großes Full House). */
  const undEineAndere = (a: number, b: number) =>
    anzahl.some((k, zahl) => k >= a && anzahl.some((m, andere) => andere !== zahl && m >= b))
  const folge = laengsteFolge(wurf)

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
    case 'zweiPaare':
      // „Zwei unterschiedliche Zahlenpaare": vier gleiche zählen nicht als zwei Paare.
      return zahlenMitMindestens(2) >= 2 ? summe : 0
    case 'dreiPaare':
      return zahlenMitMindestens(2) >= 3 ? PUNKTE.dreiPaare : 0
    case 'zweiDreier':
      return zahlenMitMindestens(3) >= 2 ? PUNKTE.zweiDreier : 0
    case 'fullHouse':
      return undEineAndere(3, 2) ? PUNKTE.fullHouse : 0
    case 'grossesFullHouse':
      return undEineAndere(4, 2) ? PUNKTE.grossesFullHouse : 0
    case 'kleineStrasse':
      return folge >= 4 ? PUNKTE.kleineStrasse : 0
    case 'grosseStrasse':
      return folge >= 5 ? PUNKTE.grosseStrasse : 0
    case 'highway':
      return folge >= 6 ? PUNKTE.highway : 0
    case 'kniffel':
      return meisteGleiche >= 5 ? PUNKTE.kniffel : 0
    case 'kniffelExtreme':
      return meisteGleiche >= 6 ? PUNKTE.kniffelExtreme : 0
    case 'zehnOderWeniger':
      return summe <= 10 ? PUNKTE.zehnOderWeniger : 0
    case 'dreiunddreissigOderMehr':
      return summe >= 33 ? PUNKTE.dreiunddreissigOderMehr : 0
    case 'chance':
      return summe
    case 'superChance':
      return 2 * summe
  }
}

/**
 * Aufsteigend sortiert; 0 bedeutet „gestrichen" und ist in jedem Kästchen erlaubt. Aus allen
 * verschiedenen Würfen berechnet (2520; die Reihenfolge der Würfel ist für die Wertung egal).
 */
export const erlaubteWerte = erlaubteWerteAus<FeldId>(() => wuerfeOhneReihenfolge(WUERFEL), wertung)

export const KNIFFEL_EXTREME = regelwerk<FeldId>({
  felderOben: FELDER_OBEN,
  felderUnten: FELDER_UNTEN,
  info: FELD_INFO,
  augenzahl: AUGENZAHL,
  bonusSchwelle: BONUS_SCHWELLE,
  bonusPunkte: BONUS_PUNKTE,
  chips: CHIPS_JE_SPIELER,
  erlaubteWerte,
})

export const block = blockLogik(KNIFFEL_EXTREME)
