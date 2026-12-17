// Regeln von Kniffel als reine Funktionen – ohne Svelte, ohne DOM.
// Die App würfelt nicht: Gespielt wird mit echten Würfeln, eingetragen wird von Hand.
// Deshalb bietet der Block pro Feld nur Werte an, die mit fünf Würfeln überhaupt möglich sind.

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
/** Feld-IDs stecken später in gespeicherten Partien: nie umbenennen. */
export type FeldId = FeldOben | FeldUnten

export const FELDER: readonly FeldId[] = [...FELDER_OBEN, ...FELDER_UNTEN]

export const istOben = (feld: FeldId): feld is FeldOben => (FELDER_OBEN as readonly FeldId[]).includes(feld)

/** Name und Kurzregel je Feld, in eigenen Worten. */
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

export const BONUS_SCHWELLE = 63
export const BONUS_PUNKTE = 35
export const PUNKTE = { fullHouse: 25, kleineStrasse: 30, grosseStrasse: 40, fuenferpasch: 50 } as const

export const AUGENZAHL: Record<FeldOben, number> = {
  einser: 1,
  zweier: 2,
  dreier: 3,
  vierer: 4,
  fuenfer: 5,
  sechser: 6,
}

// ---------------------------------------------------------------------------
// Wertung eines Wurfs (Grundlage für die erlaubten Werte; später auch für „Würfel in der App")

function pruefeWurf(wurf: readonly number[]): void {
  if (wurf.length !== 5 || !wurf.every((w) => Number.isInteger(w) && w >= 1 && w <= 6)) {
    throw new Error(`Ungültiger Wurf: [${wurf.join(', ')}] – erwartet fünf Würfel von 1 bis 6`)
  }
}

/** Index 1–6: wie oft die Augenzahl im Wurf vorkommt. */
function haeufigkeiten(wurf: readonly number[]): number[] {
  const anzahl = [0, 0, 0, 0, 0, 0, 0]
  for (const w of wurf) anzahl[w]++
  return anzahl
}

function laengsteFolge(wurf: readonly number[]): number {
  const augen = new Set(wurf)
  let lauf = 0
  let laengste = 0
  for (let a = 1; a <= 6; a++) {
    lauf = augen.has(a) ? lauf + 1 : 0
    laengste = Math.max(laengste, lauf)
  }
  return laengste
}

/** Punkte, die ein Wurf in einem Feld bringt (0 = passt nicht). */
export function wertung(feld: FeldId, wurf: readonly number[]): number {
  pruefeWurf(wurf)
  const summe = wurf.reduce((a, b) => a + b, 0)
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

// ---------------------------------------------------------------------------
// Erlaubte Werte je Feld: aus allen 6^5 = 7776 möglichen Würfen abgeleitet, plus 0 (gestrichen)

let alleWuerfeCache: number[][] | undefined
function alleWuerfe(): number[][] {
  if (!alleWuerfeCache) {
    alleWuerfeCache = []
    for (let a = 1; a <= 6; a++)
      for (let b = 1; b <= 6; b++)
        for (let c = 1; c <= 6; c++)
          for (let d = 1; d <= 6; d++)
            for (let e = 1; e <= 6; e++) alleWuerfeCache.push([a, b, c, d, e])
  }
  return alleWuerfeCache
}

const erlaubtCache = new Map<FeldId, readonly number[]>()

/** Aufsteigend sortiert; 0 bedeutet „gestrichen" und ist in jedem Feld erlaubt. */
export function erlaubteWerte(feld: FeldId): readonly number[] {
  let werte = erlaubtCache.get(feld)
  if (!werte) {
    const menge = new Set<number>([0])
    for (const wurf of alleWuerfe()) menge.add(wertung(feld, wurf))
    werte = [...menge].sort((x, y) => x - y)
    erlaubtCache.set(feld, werte)
  }
  return werte
}

export function istErlaubt(feld: FeldId, wert: number): boolean {
  return erlaubteWerte(feld).includes(wert)
}

// ---------------------------------------------------------------------------
// Block eines Spielers: fehlendes Feld = noch leer, 0 = gestrichen

export type Eintraege = Partial<Record<FeldId, number>>

/** Trägt einen Wert ein und gibt einen neuen Block zurück (der alte bleibt unverändert, gut für „Rückgängig"). */
export function eintragen(eintraege: Eintraege, feld: FeldId, wert: number): Eintraege {
  if (eintraege[feld] !== undefined) {
    throw new Error(`${FELD_INFO[feld].name} ist schon belegt`)
  }
  if (!istErlaubt(feld, wert)) {
    throw new Error(`${wert} ist bei ${FELD_INFO[feld].name} nicht möglich`)
  }
  return { ...eintraege, [feld]: wert }
}

const summe = (eintraege: Eintraege, felder: readonly FeldId[]) =>
  felder.reduce((s, feld) => s + (eintraege[feld] ?? 0), 0)

export const summeOben = (e: Eintraege) => summe(e, FELDER_OBEN)
export const bonus = (e: Eintraege) => (summeOben(e) >= BONUS_SCHWELLE ? BONUS_PUNKTE : 0)
export const summeUnten = (e: Eintraege) => summe(e, FELDER_UNTEN)
export const gesamt = (e: Eintraege) => summeOben(e) + bonus(e) + summeUnten(e)
export const istFertig = (e: Eintraege) => FELDER.every((feld) => e[feld] !== undefined)

export type BonusStand = { stand: 'erreicht' } | { stand: 'verpasst' } | { stand: 'offen'; fehlt: number }

/**
 * Wie es um den Bonus steht. „Verpasst" gilt schon, sobald er selbst mit fünf gleichen
 * Würfeln in allen noch leeren oberen Feldern nicht mehr zu schaffen ist.
 */
export function bonusStand(e: Eintraege): BonusStand {
  const oben = summeOben(e)
  if (oben >= BONUS_SCHWELLE) return { stand: 'erreicht' }
  const nochMoeglich = FELDER_OBEN.reduce((s, feld) => s + (e[feld] === undefined ? 5 * AUGENZAHL[feld] : 0), 0)
  if (oben + nochMoeglich < BONUS_SCHWELLE) return { stand: 'verpasst' }
  return { stand: 'offen', fehlt: BONUS_SCHWELLE - oben }
}
