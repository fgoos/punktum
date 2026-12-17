// Von Hand gerechnete Beispielpartie Kniffel Extreme zu zweit – nur für Tests.
// Wird von den Regel-Tests und vom Klicktest im Browser genutzt.
import type { FeldId } from './felder'

export type Zug = readonly [FeldId, number]

// Spieler 1, oben: 3 + 8 + 12 + 16 + 20 + 18 = 77  → über der Schwelle 73 → Bonus 45 → 122
//            unten: 24 + 0 + 21 + 35 + 0 + 25 + 45 + 30 + 40 + 0 + 50 + 0 + 40 + 40 + 27 + 52 = 429
//            gesamt: 122 + 429 = 551
export const SPIELER_1: readonly Zug[] = [
  ['einser', 3], ['zweier', 8], ['dreier', 12], ['vierer', 16], ['fuenfer', 20], ['sechser', 18],
  ['dreierpasch', 24], ['viererpasch', 0], ['zweiPaare', 21], ['dreiPaare', 35], ['zweiDreier', 0],
  ['fullHouse', 25], ['grossesFullHouse', 45], ['kleineStrasse', 30], ['grosseStrasse', 40],
  ['highway', 0], ['kniffel', 50], ['kniffelExtreme', 0], ['zehnOderWeniger', 40],
  ['dreiunddreissigOderMehr', 40], ['chance', 27], ['superChance', 52],
]

// Spieler 2, oben: 2 + 6 + 9 + 12 + 25 + 18 = 72  → einen Punkt unter der Schwelle → kein Bonus
//            unten: 30 + 28 + 0 + 35 + 45 + 25 + 0 + 30 + 0 + 50 + 0 + 75 + 0 + 40 + 31 + 60 = 449
//            gesamt: 72 + 449 = 521
export const SPIELER_2: readonly Zug[] = [
  ['einser', 2], ['zweier', 6], ['dreier', 9], ['vierer', 12], ['fuenfer', 25], ['sechser', 18],
  ['dreierpasch', 30], ['viererpasch', 28], ['zweiPaare', 0], ['dreiPaare', 35], ['zweiDreier', 45],
  ['fullHouse', 25], ['grossesFullHouse', 0], ['kleineStrasse', 30], ['grosseStrasse', 0],
  ['highway', 50], ['kniffel', 0], ['kniffelExtreme', 75], ['zehnOderWeniger', 0],
  ['dreiunddreissigOderMehr', 40], ['chance', 31], ['superChance', 60],
]

/** Endstände laut Handrechnung: [oben, Bonus, unten, gesamt]. */
export const ERWARTET_1 = [77, 45, 429, 551] as const
export const ERWARTET_2 = [72, 0, 449, 521] as const
