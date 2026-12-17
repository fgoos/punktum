import { describe, expect, it } from 'vitest'
import {
  bonus,
  type Eintraege,
  eintragen,
  erlaubteWerte,
  FELDER,
  type FeldId,
  gesamt,
  istErlaubt,
  istFertig,
  summeOben,
  summeUnten,
  wertung,
} from './regeln'

/** Ganze Zahlen von a bis b. */
const bereich = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
/** 0 plus n, 2n … 5n */
const vielfache = (n: number) => [0, n, 2 * n, 3 * n, 4 * n, 5 * n]

describe('Wertung eines Wurfs, je Feld', () => {
  const faelle: [FeldId, number[], number, string][] = [
    ['einser', [1, 1, 1, 1, 1], 5, 'fünf Einser'],
    ['einser', [2, 3, 4, 5, 6], 0, 'kein Einser'],
    ['dreier', [3, 3, 1, 2, 3], 9, 'drei Dreier, Reihenfolge egal'],
    ['sechser', [6, 6, 6, 1, 2], 18, 'drei Sechser'],
    ['dreierpasch', [2, 2, 2, 5, 6], 17, 'drei gleiche'],
    ['dreierpasch', [4, 4, 4, 4, 4], 20, 'fünf gleiche sind auch drei gleiche'],
    ['dreierpasch', [2, 2, 3, 3, 4], 0, 'nur Paare'],
    ['viererpasch', [3, 3, 3, 3, 6], 18, 'vier gleiche'],
    ['viererpasch', [6, 6, 6, 6, 6], 30, 'fünf gleiche sind auch vier gleiche'],
    ['viererpasch', [3, 3, 3, 6, 6], 0, 'nur drei gleiche'],
    ['fullHouse', [2, 2, 3, 3, 3], 25, 'drei + zwei'],
    ['fullHouse', [2, 2, 2, 2, 3], 0, 'vier + eins'],
    ['fullHouse', [5, 5, 5, 5, 5], 0, 'fünf gleiche: streng nicht (Annahme, im Block ohne Bedeutung)'],
    ['kleineStrasse', [1, 2, 3, 4, 6], 30, '1–4'],
    ['kleineStrasse', [3, 4, 5, 6, 6], 30, '3–6 mit doppelter 6'],
    ['kleineStrasse', [2, 3, 4, 4, 5], 30, '2–5 mit doppelter 4'],
    ['kleineStrasse', [1, 2, 3, 4, 5], 30, 'große Straße enthält kleine'],
    ['kleineStrasse', [1, 2, 3, 5, 6], 0, 'Lücke bei 4'],
    ['grosseStrasse', [5, 3, 1, 2, 4], 40, '1–5, Reihenfolge egal'],
    ['grosseStrasse', [2, 3, 4, 5, 6], 40, '2–6'],
    ['grosseStrasse', [1, 2, 3, 4, 6], 0, 'nur vier in Folge'],
    ['fuenferpasch', [4, 4, 4, 4, 4], 50, 'fünf gleiche'],
    ['fuenferpasch', [4, 4, 4, 4, 5], 0, 'vier gleiche'],
    ['chance', [1, 2, 3, 4, 6], 16, 'Summe'],
  ]
  it.each(faelle)('%s mit %j → %i (%s)', (feld, wurf, erwartet) => {
    expect(wertung(feld, wurf)).toBe(erwartet)
  })

  it('lehnt ungültige Würfe ab', () => {
    expect(() => wertung('chance', [1, 2, 3, 4])).toThrow()
    expect(() => wertung('chance', [1, 2, 3, 4, 7])).toThrow()
    expect(() => wertung('chance', [0, 2, 3, 4, 5])).toThrow()
    expect(() => wertung('chance', [1.5, 2, 3, 4, 5])).toThrow()
  })
})

describe('Erlaubte Werte je Feld (aus allen 7776 Würfen berechnet)', () => {
  const erwartet: Record<FeldId, number[]> = {
    einser: vielfache(1),
    zweier: vielfache(2),
    dreier: vielfache(3),
    vierer: vielfache(4),
    fuenfer: vielfache(5),
    sechser: vielfache(6),
    dreierpasch: [0, ...bereich(5, 30)],
    viererpasch: [0, ...bereich(5, 30)],
    fullHouse: [0, 25],
    kleineStrasse: [0, 30],
    grosseStrasse: [0, 40],
    fuenferpasch: [0, 50],
    chance: [0, ...bereich(5, 30)],
  }
  it.each(FELDER)('%s', (feld) => {
    expect(erlaubteWerte(feld)).toEqual(erwartet[feld])
  })

  it('0 (streichen) ist überall erlaubt', () => {
    for (const feld of FELDER) expect(istErlaubt(feld, 0)).toBe(true)
  })

  it('unmögliche Werte sind nicht erlaubt', () => {
    expect(istErlaubt('zweier', 3)).toBe(false)
    expect(istErlaubt('sechser', 36)).toBe(false)
    expect(istErlaubt('dreierpasch', 4)).toBe(false)
    expect(istErlaubt('chance', 31)).toBe(false)
    expect(istErlaubt('fullHouse', 20)).toBe(false)
    expect(istErlaubt('einser', -1)).toBe(false)
  })
})

describe('Eintragen', () => {
  it('trägt ein, ohne den alten Block zu verändern', () => {
    const vorher: Eintraege = { einser: 3 }
    const nachher = eintragen(vorher, 'chance', 22)
    expect(nachher).toEqual({ einser: 3, chance: 22 })
    expect(vorher).toEqual({ einser: 3 })
  })

  it('lehnt belegte Felder ab, auch wenn sie gestrichen (0) sind', () => {
    expect(() => eintragen({ fullHouse: 0 }, 'fullHouse', 25)).toThrow('schon belegt')
  })

  it('lehnt unmögliche Werte ab', () => {
    expect(() => eintragen({}, 'zweier', 3)).toThrow('nicht möglich')
  })
})

describe('Summen und Bonus', () => {
  it('leerer Block: alles 0, nicht fertig', () => {
    expect(gesamt({})).toBe(0)
    expect(istFertig({})).toBe(false)
  })

  it('Bonus erst ab 63 im oberen Teil', () => {
    expect(bonus({ sechser: 30, fuenfer: 25, vierer: 4, dreier: 3 })).toBe(0) // 62
    expect(bonus({ sechser: 30, fuenfer: 25, vierer: 8 })).toBe(35) // 63
    expect(bonus({ sechser: 30, fuenfer: 25, vierer: 12 })).toBe(35) // 67
  })

  it('Bonus zählt schon im halbvollen Block', () => {
    const e: Eintraege = { sechser: 30, fuenfer: 25, vierer: 12, chance: 20 }
    expect(gesamt(e)).toBe(67 + 35 + 20)
  })
})

describe('Beispielpartie zu zweit, von Hand gerechnet', () => {
  // Spieler 1, oben: 3 + 6 + 9 + 12 + 15 + 18 = 63  → genau Bonusschwelle → +35 = 98
  //            unten: 22 + 0 + 25 + 30 + 40 + 50 + 23 = 190
  //            gesamt: 98 + 190 = 288
  const spieler1: [FeldId, number][] = [
    ['einser', 3], ['zweier', 6], ['dreier', 9], ['vierer', 12], ['fuenfer', 15], ['sechser', 18],
    ['dreierpasch', 22], ['viererpasch', 0], ['fullHouse', 25], ['kleineStrasse', 30],
    ['grosseStrasse', 40], ['fuenferpasch', 50], ['chance', 23],
  ]
  // Spieler 2, oben: 2 + 8 + 6 + 16 + 10 + 18 = 60  → knapp unter der Schwelle → kein Bonus
  //            unten: 17 + 26 + 25 + 0 + 40 + 0 + 21 = 129
  //            gesamt: 60 + 129 = 189
  const spieler2: [FeldId, number][] = [
    ['einser', 2], ['zweier', 8], ['dreier', 6], ['vierer', 16], ['fuenfer', 10], ['sechser', 18],
    ['dreierpasch', 17], ['viererpasch', 26], ['fullHouse', 25], ['kleineStrasse', 0],
    ['grosseStrasse', 40], ['fuenferpasch', 0], ['chance', 21],
  ]
  // Wie am Tisch: Feld für Feld über eintragen(), damit jede Eingabe geprüft wird.
  const spiele = (zuege: [FeldId, number][]) =>
    zuege.reduce<Eintraege>((block, [feld, wert]) => eintragen(block, feld, wert), {})

  it('Spieler 1: 63 oben, Bonus 35, 190 unten, 288 gesamt', () => {
    const b = spiele(spieler1)
    expect([summeOben(b), bonus(b), summeUnten(b), gesamt(b)]).toEqual([63, 35, 190, 288])
    expect(istFertig(b)).toBe(true)
  })

  it('Spieler 2: 60 oben, kein Bonus, 129 unten, 189 gesamt', () => {
    const b = spiele(spieler2)
    expect([summeOben(b), bonus(b), summeUnten(b), gesamt(b)]).toEqual([60, 0, 129, 189])
    expect(istFertig(b)).toBe(true)
  })
})
