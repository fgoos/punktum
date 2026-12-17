import { describe, expect, it } from 'vitest'
import { BEISPIEL, ERWARTET } from './beispielpartie'
import {
  type Aktion,
  anwenden,
  ausSpeicher,
  beschreibe,
  FORMAT_VERSION,
  istAusgelassen,
  kannKreuzen,
  kreuzZahl,
  leererBlock,
  nachspielen,
  PUNKTE_JE_KREUZE,
  spielende,
  warumNicht,
  wertung,
  ZAHLEN,
  zuSpeicher,
} from './regeln'

const kreuz = (farbe: 'rot' | 'gelb' | 'gruen' | 'blau', ...zahlen: number[]): Aktion[] =>
  zahlen.map((zahl) => ({ art: 'kreuz', farbe, zahl }))

describe('Reihen und Punkte', () => {
  it('Rot und Gelb von 2 bis 12, Grün und Blau von 12 bis 2', () => {
    expect(ZAHLEN.rot).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
    expect(ZAHLEN.gelb).toEqual(ZAHLEN.rot)
    expect(ZAHLEN.gruen).toEqual([12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2])
    expect(ZAHLEN.blau).toEqual(ZAHLEN.gruen)
  })

  it('Punkte je Kreuze: 1, 3, 6, 10 … 78 (jedes weitere Kreuz bringt eins mehr als das vorige)', () => {
    expect(PUNKTE_JE_KREUZE).toEqual(Array.from({ length: 13 }, (_, k) => (k * (k + 1)) / 2))
    expect(PUNKTE_JE_KREUZE[12]).toBe(78)
  })
})

describe('Ankreuzen', () => {
  it('nur rechts vom letzten Kreuz; Ausgelassenes ist verloren', () => {
    const b = nachspielen(kreuz('rot', 3, 7))
    expect(kannKreuzen(b, 'rot', 8)).toBe(true)
    expect(kannKreuzen(b, 'rot', 7)).toBe(false)
    expect(warumNicht(b, 'rot', 5)).toBe('Angekreuzt wird nur rechts vom letzten Kreuz')
    expect(istAusgelassen(b, 'rot', 2)).toBe(true)
    expect(istAusgelassen(b, 'rot', 5)).toBe(true)
    expect(istAusgelassen(b, 'rot', 3)).toBe(false) // angekreuzt
    expect(istAusgelassen(b, 'rot', 9)).toBe(false) // noch frei
  })

  it('Grün und Blau laufen andersherum', () => {
    const b = nachspielen(kreuz('gruen', 10))
    expect(kannKreuzen(b, 'gruen', 9)).toBe(true)
    expect(kannKreuzen(b, 'gruen', 11)).toBe(false)
  })

  it('jede Reihe für sich', () => {
    const b = nachspielen(kreuz('rot', 10))
    expect(kannKreuzen(b, 'gelb', 2)).toBe(true)
  })

  it('Zahlen, die es in der Reihe nicht gibt, werden abgelehnt', () => {
    expect(() => anwenden(leererBlock(), { art: 'kreuz', farbe: 'rot', zahl: 13 })).toThrow('gibt es')
  })
})

describe('Reihe abschließen', () => {
  it('die Zahl ganz rechts erst ab 5 Kreuzen', () => {
    const vier = nachspielen(kreuz('gelb', 2, 3, 4, 5))
    expect(warumNicht(vier, 'gelb', 12)).toBe('Die 12 erst ab 5 Kreuzen in dieser Reihe')
    const fuenf = anwenden(vier, { art: 'kreuz', farbe: 'gelb', zahl: 6 })
    expect(kannKreuzen(fuenf, 'gelb', 12)).toBe(true)
  })

  it('wer selbst abschließt, bekommt das Schloss als zusätzliches Kreuz', () => {
    const b = nachspielen(kreuz('blau', 12, 11, 10, 9, 8, 2))
    expect(b.reihen.blau.geschlossen).toBe('selbst')
    expect(kreuzZahl(b.reihen.blau)).toBe(7) // 6 Zahlen + Schloss
    expect(kannKreuzen(b, 'blau', 2)).toBe(false)
  })

  it('eine volle Reihe mit Schloss: 12 Kreuze = 78 Punkte', () => {
    const b = nachspielen(kreuz('rot', ...ZAHLEN.rot))
    expect(wertung(b).reihen.rot).toEqual({ kreuze: 12, punkte: 78 })
  })

  it('von anderen geschlossen: kein Schloss-Kreuz, danach nichts mehr ankreuzbar', () => {
    let b = nachspielen(kreuz('rot', 2, 3, 4, 5, 6))
    b = anwenden(b, { art: 'geschlossen', farbe: 'rot' })
    expect(b.reihen.rot.geschlossen).toBe('andere')
    expect(kreuzZahl(b.reihen.rot)).toBe(5)
    expect(warumNicht(b, 'rot', 12)).toBe('Die Reihe Rot ist geschlossen')
    expect(() => anwenden(b, { art: 'geschlossen', farbe: 'rot' })).toThrow('schon geschlossen')
  })
})

describe('Fehlwürfe und Spielende', () => {
  it('je Fehlwurf 5 Punkte Abzug, höchstens 4', () => {
    const vier = nachspielen(Array<Aktion>(4).fill({ art: 'fehlwurf' }))
    expect(wertung(vier)).toMatchObject({ fehlwuerfe: 4, abzug: 20, gesamt: -20 })
    expect(() => anwenden(vier, { art: 'fehlwurf' })).toThrow('Mehr als 4')
  })

  it('Spielende beim vierten Fehlwurf', () => {
    expect(spielende(nachspielen(Array<Aktion>(3).fill({ art: 'fehlwurf' })))).toBeNull()
    expect(spielende(nachspielen(Array<Aktion>(4).fill({ art: 'fehlwurf' })))).toBe('vier Fehlwürfe')
  })

  it('Spielende, sobald zwei Reihen geschlossen sind – egal von wem', () => {
    const eine = nachspielen([{ art: 'geschlossen', farbe: 'gelb' }])
    expect(spielende(eine)).toBeNull()
    const zwei = nachspielen([...kreuz('blau', 12, 11, 10, 9, 8, 2), { art: 'geschlossen', farbe: 'gelb' }])
    expect(spielende(zwei)).toBe('zwei Reihen')
  })
})

describe('Rechenbeispiel aus der offiziellen Regel', () => {
  it('Rot 10 + Gelb 6 + Grün 28 + Blau 36 − 10 = 70', () => {
    const w = wertung(nachspielen(BEISPIEL))
    expect([w.reihen.rot.punkte, w.reihen.gelb.punkte, w.reihen.gruen.punkte, w.reihen.blau.punkte]).toEqual([
      ERWARTET.rot,
      ERWARTET.gelb,
      ERWARTET.gruen,
      ERWARTET.blau,
    ])
    expect([w.abzug, w.gesamt]).toEqual([ERWARTET.abzug, ERWARTET.gesamt])
  })
})

describe('Speichern und Laden', () => {
  const rundreise = (x: unknown) => ausSpeicher(JSON.parse(JSON.stringify(x)))

  it('die Aktionen kommen genau so zurück', () => {
    expect(rundreise(zuSpeicher({ aktionen: BEISPIEL }))).toEqual({ aktionen: BEISPIEL })
    expect(rundreise(zuSpeicher({ aktionen: [] }))).toEqual({ aktionen: [] })
  })

  it.each<[string, unknown]>([
    ['fremde Version', { version: FORMAT_VERSION + 1, aktionen: [] }],
    ['keine Liste', { version: FORMAT_VERSION, aktionen: 'x' }],
    ['unbekannte Aktion', { version: FORMAT_VERSION, aktionen: [{ art: 'joker' }] }],
    ['unbekannte Farbe', { version: FORMAT_VERSION, aktionen: [{ art: 'kreuz', farbe: 'lila', zahl: 3 }] }],
    ['gegen die Regeln (links vom letzten Kreuz)', zuSpeicher({ aktionen: kreuz('rot', 7, 5) })],
    ['gegen die Regeln (abschließen mit 2 Kreuzen)', zuSpeicher({ aktionen: kreuz('rot', 2, 3, 12) })],
    ['fünf Fehlwürfe', zuSpeicher({ aktionen: Array<Aktion>(5).fill({ art: 'fehlwurf' }) })],
  ])('lehnt ab: %s', (_, roh) => {
    expect(rundreise(roh)).toBeNull()
  })

  it('Beschreibung für „Rückgängig"', () => {
    expect(beschreibe({ art: 'kreuz', farbe: 'gruen', zahl: 7 })).toBe('Grün 7')
    expect(beschreibe({ art: 'fehlwurf' })).toBe('Fehlwurf')
    expect(beschreibe({ art: 'geschlossen', farbe: 'blau' })).toBe('Blau von anderen geschlossen')
  })
})
