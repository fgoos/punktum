// Von Hand gerechnete Beispielpartie zu zweit – nur für Tests (DoD-Kriterium 6).
// Wird von den Regel-Tests, den Partie-Tests und dem Klicktest im Browser genutzt.
import type { FeldId } from './regeln'

export type Zug = readonly [FeldId, number]

// Spieler 1, oben: 3 + 6 + 9 + 12 + 15 + 18 = 63  → genau Bonusschwelle → +35 = 98
//            unten: 22 + 0 + 25 + 30 + 40 + 50 + 23 = 190
//            gesamt: 98 + 190 = 288
export const SPIELER_1: readonly Zug[] = [
  ['einser', 3], ['zweier', 6], ['dreier', 9], ['vierer', 12], ['fuenfer', 15], ['sechser', 18],
  ['dreierpasch', 22], ['viererpasch', 0], ['fullHouse', 25], ['kleineStrasse', 30],
  ['grosseStrasse', 40], ['fuenferpasch', 50], ['chance', 23],
]

// Spieler 2, oben: 2 + 8 + 6 + 16 + 10 + 18 = 60  → knapp unter der Schwelle → kein Bonus
//            unten: 17 + 26 + 25 + 0 + 40 + 0 + 21 = 129
//            gesamt: 60 + 129 = 189
export const SPIELER_2: readonly Zug[] = [
  ['einser', 2], ['zweier', 8], ['dreier', 6], ['vierer', 16], ['fuenfer', 10], ['sechser', 18],
  ['dreierpasch', 17], ['viererpasch', 26], ['fullHouse', 25], ['kleineStrasse', 0],
  ['grosseStrasse', 40], ['fuenferpasch', 0], ['chance', 21],
]

/** Endstände laut Handrechnung: [oben, Bonus, unten, gesamt]. */
export const ERWARTET_1 = [63, 35, 190, 288] as const
export const ERWARTET_2 = [60, 0, 129, 189] as const
