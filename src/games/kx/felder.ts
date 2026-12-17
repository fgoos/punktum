// Kästchen von Kniffel Extreme: IDs, Namen, Kurzregeln (in eigenen Worten), in der Reihenfolge
// der offiziellen Anleitung. Ohne Abhängigkeiten, damit auch der Klicktest sie direkt lesen kann.

export const FELDER_OBEN = ['einser', 'zweier', 'dreier', 'vierer', 'fuenfer', 'sechser'] as const
export const FELDER_UNTEN = [
  'dreierpasch',
  'viererpasch',
  'zweiPaare',
  'dreiPaare',
  'zweiDreier',
  'fullHouse',
  'grossesFullHouse',
  'kleineStrasse',
  'grosseStrasse',
  'highway',
  'kniffel',
  'kniffelExtreme',
  'zehnOderWeniger',
  'dreiunddreissigOderMehr',
  'chance',
  'superChance',
] as const

export type FeldOben = (typeof FELDER_OBEN)[number]
export type FeldUnten = (typeof FELDER_UNTEN)[number]
/** Feld-IDs stecken in gespeicherten Partien: nie umbenennen. */
export type FeldId = FeldOben | FeldUnten

export const FELDER: readonly FeldId[] = [...FELDER_OBEN, ...FELDER_UNTEN]

export const AUGENZAHL: Record<FeldOben, number> = {
  einser: 1,
  zweier: 2,
  dreier: 3,
  vierer: 4,
  fuenfer: 5,
  sechser: 6,
}

const oben = (zahl: string) => ({ name: zahl, hinweis: `Summe aller ${zahl} – der 10er-Würfel zählt mit` })

/** Name und Kurzregel je Kästchen, in eigenen Worten. */
export const FELD_INFO: Record<FeldId, { name: string; hinweis: string }> = {
  einser: oben('Einser'),
  zweier: oben('Zweier'),
  dreier: oben('Dreier'),
  vierer: oben('Vierer'),
  fuenfer: oben('Fünfer'),
  sechser: oben('Sechser'),
  dreierpasch: { name: 'Dreierpasch', hinweis: 'Mindestens drei gleiche: Summe aller sechs Würfel' },
  viererpasch: { name: 'Viererpasch', hinweis: 'Mindestens vier gleiche: Summe aller sechs Würfel' },
  zweiPaare: { name: 'Zwei Paare', hinweis: 'Zwei Paare aus verschiedenen Zahlen: Summe aller sechs Würfel' },
  dreiPaare: { name: 'Drei Paare', hinweis: 'Drei Paare aus verschiedenen Zahlen: 35 Punkte' },
  zweiDreier: { name: 'Zwei Dreier', hinweis: 'Zweimal drei gleiche, verschiedene Zahlen: 45 Punkte' },
  fullHouse: { name: 'Full House', hinweis: 'Drei gleiche und zwei gleiche einer anderen Zahl: 25 Punkte' },
  grossesFullHouse: {
    name: 'Großes Full House',
    hinweis: 'Vier gleiche und zwei gleiche einer anderen Zahl: 45 Punkte',
  },
  kleineStrasse: { name: 'Kleine Straße', hinweis: 'Vier Zahlen in Folge: 30 Punkte' },
  grosseStrasse: { name: 'Große Straße', hinweis: 'Fünf Zahlen in Folge: 40 Punkte' },
  highway: { name: 'Highway', hinweis: 'Sechs Zahlen in Folge (z. B. 0 bis 5): 50 Punkte' },
  kniffel: { name: 'Kniffel', hinweis: 'Fünf gleiche: 50 Punkte' },
  kniffelExtreme: { name: 'Kniffel Extreme', hinweis: 'Sechs gleiche: 75 Punkte' },
  zehnOderWeniger: { name: '10 oder weniger', hinweis: 'Alle Augen zusammen höchstens 10: 40 Punkte' },
  dreiunddreissigOderMehr: { name: '33 oder mehr', hinweis: 'Alle Augen zusammen mindestens 33: 40 Punkte' },
  chance: { name: 'Chance', hinweis: 'Summe aller sechs Würfel' },
  superChance: { name: 'Super-Chance', hinweis: 'Summe aller sechs Würfel, verdoppelt' },
}
