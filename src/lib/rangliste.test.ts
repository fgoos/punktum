import { describe, expect, it } from 'vitest'
import { rangliste } from './rangliste'

describe('rangliste', () => {
  it('höchste Punktzahl vorn', () => {
    const r = rangliste([
      { name: 'Spieler 1', punkte: 288 },
      { name: 'Spieler 2', punkte: 189 },
    ])
    expect(r.map((t) => [t.name, t.platz])).toEqual([
      ['Spieler 1', 1],
      ['Spieler 2', 2],
    ])
  })

  it('Gleichstand teilt sich den Platz, der nächste rückt auf Platz 3', () => {
    const r = rangliste([
      { name: 'A', punkte: 100 },
      { name: 'B', punkte: 120 },
      { name: 'C', punkte: 100 },
      { name: 'D', punkte: 50 },
    ])
    expect(r.map((t) => [t.name, t.platz])).toEqual([
      ['B', 1],
      ['A', 2],
      ['C', 2],
      ['D', 4],
    ])
  })

  it('leere Liste bleibt leer', () => {
    expect(rangliste([])).toEqual([])
  })
})
