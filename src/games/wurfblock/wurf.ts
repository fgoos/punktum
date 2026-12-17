// Hilfen zum Auswerten eines Wurfs, für alle Würfelblock-Spiele. Rein, ohne Svelte/DOM.

/** Index = Augenzahl (0–9), Wert = wie oft sie im Wurf vorkommt. */
export function haeufigkeiten(wurf: readonly number[]): number[] {
  const anzahl = Array<number>(10).fill(0)
  for (const w of wurf) anzahl[w]++
  return anzahl
}

/** Längste Folge aufeinanderfolgender Augenzahlen (0–9), z. B. 2-3-4-5 → 4. */
export function laengsteFolge(wurf: readonly number[]): number {
  const augen = new Set(wurf)
  let lauf = 0
  let laengste = 0
  for (let a = 0; a <= 9; a++) {
    lauf = augen.has(a) ? lauf + 1 : 0
    laengste = Math.max(laengste, lauf)
  }
  return laengste
}

export const augensumme = (wurf: readonly number[]) => wurf.reduce((a, b) => a + b, 0)

/** Alle Würfe aus Würfeln mit den angegebenen Seiten, z. B. 5 × [1..6]. */
export function alleWuerfe(wuerfel: readonly (readonly number[])[]): number[][] {
  let wuerfe: number[][] = [[]]
  for (const seiten of wuerfel) wuerfe = wuerfe.flatMap((w) => seiten.map((s) => [...w, s]))
  return wuerfe
}

/** Gleiche Würfel kann man nicht unterscheiden: nur aufsteigende Folgen, z. B. 1-1-3, nie 3-1-1. */
function aufsteigend(anzahl: number, seiten: readonly number[], ab = 0): number[][] {
  if (anzahl === 0) return [[]]
  return seiten.slice(ab).flatMap((s, i) => aufsteigend(anzahl - 1, seiten, ab + i).map((rest) => [s, ...rest]))
}

/**
 * Alle verschiedenen Würfe, wenn die Reihenfolge keine Rolle spielt – für die Wertung ist sie
 * egal. Fünf W6 ergeben 252 statt 7776 Würfe; 5 × W6 + 1 × W10 ergeben 2520 statt 77.760.
 * Die Gruppen stehen in fester Reihenfolge im Wurf (z. B. der W10 immer zuletzt).
 */
export function wuerfeOhneReihenfolge(gruppen: readonly { anzahl: number; seiten: readonly number[] }[]): number[][] {
  let wuerfe: number[][] = [[]]
  for (const { anzahl, seiten } of gruppen) {
    const folgen = aufsteigend(anzahl, seiten)
    wuerfe = wuerfe.flatMap((w) => folgen.map((f) => [...w, ...f]))
  }
  return wuerfe
}

/**
 * Erlaubte Werte je Feld: alles, was irgendein Wurf in diesem Feld bringt, plus 0
 * (= gestrichen). Aufsteigend sortiert, je Feld einmal berechnet (beim ersten Bedarf).
 */
export function erlaubteWerteAus<F extends string>(
  wuerfe: () => readonly (readonly number[])[],
  wertung: (feld: F, wurf: readonly number[]) => number,
): (feld: F) => readonly number[] {
  let alle: readonly (readonly number[])[] | undefined
  const cache = new Map<F, readonly number[]>()
  return (feld) => {
    let werte = cache.get(feld)
    if (!werte) {
      alle ??= wuerfe()
      const menge = new Set<number>([0])
      for (const wurf of alle) menge.add(wertung(feld, wurf))
      werte = [...menge].sort((x, y) => x - y)
      cache.set(feld, werte)
    }
    return werte
  }
}
