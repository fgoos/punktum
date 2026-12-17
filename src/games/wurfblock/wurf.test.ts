// Die erlaubten Werte werden nur aus den verschiedenen Würfen berechnet (Reihenfolge egal).
// Hier der Gegenbeweis mit allen Würfen in jeder Reihenfolge: Es muss genau dasselbe herauskommen.
import { describe, expect, it } from 'vitest'
import * as kniffel from '../k/regeln'
import * as extreme from '../kx/regeln'
import { alleWuerfe, laengsteFolge, wuerfeOhneReihenfolge } from './wurf'

const W6 = [1, 2, 3, 4, 5, 6]
const W10 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

function erlaubtAusAllen<F extends string>(wuerfe: number[][], wertung: (f: F, w: readonly number[]) => number, feld: F) {
  const menge = new Set<number>([0])
  for (const wurf of wuerfe) menge.add(wertung(feld, wurf))
  return [...menge].sort((a, b) => a - b)
}

describe('Würfe ohne Reihenfolge', () => {
  it('zählt richtig: 252 für fünf W6, 2520 mit zusätzlichem W10', () => {
    expect(wuerfeOhneReihenfolge(kniffel.WUERFEL)).toHaveLength(252)
    expect(wuerfeOhneReihenfolge(extreme.WUERFEL)).toHaveLength(2520)
  })

  it('Kniffel: dieselben erlaubten Werte wie aus allen 7776 Würfen', () => {
    const alle = alleWuerfe([W6, W6, W6, W6, W6])
    expect(alle).toHaveLength(7776)
    for (const feld of kniffel.FELDER) {
      expect(kniffel.erlaubteWerte(feld), feld).toEqual(erlaubtAusAllen(alle, kniffel.wertung, feld))
    }
  })

  it('Kniffel Extreme: dieselben erlaubten Werte wie aus allen 77.760 Würfen', () => {
    const alle = alleWuerfe([W6, W6, W6, W6, W6, W10])
    expect(alle).toHaveLength(77760)
    for (const feld of extreme.FELDER) {
      expect(extreme.erlaubteWerte(feld), feld).toEqual(erlaubtAusAllen(alle, extreme.wertung, feld))
    }
  })

  it('längste Folge zählt auch 0 und Zahlen über 6', () => {
    expect(laengsteFolge([0, 1, 2, 3, 4, 5])).toBe(6)
    expect(laengsteFolge([6, 6, 5, 4, 1, 7])).toBe(4)
  })
})
