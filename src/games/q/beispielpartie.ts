// Das Rechenbeispiel aus der offiziellen Qwixx-Regel als Block – nur für Tests (Regel-Tests
// und Klicktest). Laut Regel: Rot 4 Kreuze = 10, Gelb 3 = 6, Grün 7 = 28, Blau 8 = 36,
// 2 Fehlwürfe = −10, zusammen 70. Welche Zahlen genau angekreuzt sind, ist hier frei gewählt.
import type { Aktion } from './regeln'

export const BEISPIEL: readonly Aktion[] = [
  // Rot (2 → 12): 2, 3, 6, 9 → 4 Kreuze
  { art: 'kreuz', farbe: 'rot', zahl: 2 },
  { art: 'kreuz', farbe: 'rot', zahl: 3 },
  { art: 'kreuz', farbe: 'rot', zahl: 6 },
  { art: 'kreuz', farbe: 'rot', zahl: 9 },
  // Gelb (2 → 12): 4, 8, 10 → 3 Kreuze
  { art: 'kreuz', farbe: 'gelb', zahl: 4 },
  { art: 'kreuz', farbe: 'gelb', zahl: 8 },
  { art: 'kreuz', farbe: 'gelb', zahl: 10 },
  // Grün (12 → 2): 12, 11, 10, 8, 7, 5, 4 → 7 Kreuze
  { art: 'kreuz', farbe: 'gruen', zahl: 12 },
  { art: 'kreuz', farbe: 'gruen', zahl: 11 },
  { art: 'kreuz', farbe: 'gruen', zahl: 10 },
  { art: 'kreuz', farbe: 'gruen', zahl: 8 },
  { art: 'kreuz', farbe: 'gruen', zahl: 7 },
  { art: 'kreuz', farbe: 'gruen', zahl: 5 },
  { art: 'kreuz', farbe: 'gruen', zahl: 4 },
  // Blau (12 → 2): 11, 10, 9, 8, 7, 3 und dann die 2 (vorher 6 Kreuze ≥ 5) → mit Schloss 8 Kreuze
  { art: 'kreuz', farbe: 'blau', zahl: 11 },
  { art: 'kreuz', farbe: 'blau', zahl: 10 },
  { art: 'kreuz', farbe: 'blau', zahl: 9 },
  { art: 'kreuz', farbe: 'blau', zahl: 8 },
  { art: 'kreuz', farbe: 'blau', zahl: 7 },
  { art: 'kreuz', farbe: 'blau', zahl: 3 },
  { art: 'kreuz', farbe: 'blau', zahl: 2 },
  // 2 Fehlwürfe
  { art: 'fehlwurf' },
  { art: 'fehlwurf' },
]

export const ERWARTET = { rot: 10, gelb: 6, gruen: 28, blau: 36, abzug: 10, gesamt: 70 } as const
