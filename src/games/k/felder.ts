// Kästchen von Kniffel: IDs, Namen, Kurzregeln (in eigenen Worten). Ohne Abhängigkeiten,
// damit auch der Klicktest (scripts/klicktest.mjs) sie direkt lesen kann.

export const FELDER_OBEN = ['einser', 'zweier', 'dreier', 'vierer', 'fuenfer', 'sechser'] as const
export const FELDER_UNTEN = [
  'dreierpasch',
  'viererpasch',
  'fullHouse',
  'kleineStrasse',
  'grosseStrasse',
  'fuenferpasch',
  'chance',
] as const

export type FeldOben = (typeof FELDER_OBEN)[number]
export type FeldUnten = (typeof FELDER_UNTEN)[number]
/** Feld-IDs stecken in gespeicherten Partien: nie umbenennen. */
export type FeldId = FeldOben | FeldUnten

export const FELDER: readonly FeldId[] = [...FELDER_OBEN, ...FELDER_UNTEN]

export const istOben = (feld: FeldId): feld is FeldOben => (FELDER_OBEN as readonly FeldId[]).includes(feld)

/** Name und Kurzregel je Kästchen, in eigenen Worten. */
export const FELD_INFO: Record<FeldId, { name: string; hinweis: string }> = {
  einser: { name: 'Einser', hinweis: 'Summe aller Einser' },
  zweier: { name: 'Zweier', hinweis: 'Summe aller Zweier' },
  dreier: { name: 'Dreier', hinweis: 'Summe aller Dreier' },
  vierer: { name: 'Vierer', hinweis: 'Summe aller Vierer' },
  fuenfer: { name: 'Fünfer', hinweis: 'Summe aller Fünfer' },
  sechser: { name: 'Sechser', hinweis: 'Summe aller Sechser' },
  dreierpasch: { name: 'Dreierpasch', hinweis: 'Mindestens drei gleiche: Summe aller Würfel' },
  viererpasch: { name: 'Viererpasch', hinweis: 'Mindestens vier gleiche: Summe aller Würfel' },
  fullHouse: { name: 'Full House', hinweis: 'Drei gleiche und zwei gleiche: 25 Punkte' },
  kleineStrasse: { name: 'Kleine Straße', hinweis: 'Vier aufeinanderfolgende Zahlen: 30 Punkte' },
  grosseStrasse: { name: 'Große Straße', hinweis: 'Fünf aufeinanderfolgende Zahlen: 40 Punkte' },
  // ID bleibt „fuenferpasch" (steckt in gespeicherten Partien), angezeigt wird „Kniffel".
  fuenferpasch: { name: 'Kniffel', hinweis: 'Fünf gleiche: 50 Punkte' },
  chance: { name: 'Chance', hinweis: 'Summe aller Würfel' },
}

export const AUGENZAHL: Record<FeldOben, number> = {
  einser: 1,
  zweier: 2,
  dreier: 3,
  vierer: 4,
  fuenfer: 5,
  sechser: 6,
}
