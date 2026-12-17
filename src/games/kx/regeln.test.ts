import { describe, expect, it } from 'vitest'
import { partieLogik } from '../wurfblock/partie'
import { ausSpeicher, zuSpeicher } from '../wurfblock/speicherformat'
import { ERWARTET_1, ERWARTET_2, SPIELER_1, SPIELER_2, type Zug } from './beispielpartie'
import { block, erlaubteWerte, FELDER, type FeldId, KNIFFEL_EXTREME, wertung } from './regeln'

/** Ganze Zahlen von a bis b (Schritt s). */
const bereich = (a: number, b: number, s = 1) => Array.from({ length: (b - a) / s + 1 }, (_, i) => a + i * s)

describe('Beispiel aus der offiziellen Anleitung: drei Fünfen (eine davon der 10er-Würfel), drei Sechsen', () => {
  const wurf = [5, 5, 6, 6, 6, 5]
  const laut_anleitung: Partial<Record<FeldId, number>> = {
    fuenfer: 15,
    sechser: 18,
    dreierpasch: 33,
    zweiPaare: 33,
    zweiDreier: 45,
    fullHouse: 25,
    dreiunddreissigOderMehr: 40,
    chance: 33,
    superChance: 66,
  }
  it.each(FELDER)('%s', (feld) => {
    expect(wertung(feld, wurf)).toBe(laut_anleitung[feld] ?? 0)
  })
})

describe('Wertung einzelner Würfe (W10 steht zuletzt)', () => {
  const faelle: [FeldId, number[], number, string][] = [
    ['einser', [1, 2, 3, 4, 5, 1], 2, '10er-Würfel zählt oben mit'],
    ['sechser', [6, 6, 6, 6, 6, 6], 36, 'sechs Sechsen'],
    ['sechser', [6, 6, 6, 6, 6, 9], 30, '9 auf dem 10er-Würfel ist keine Sechs'],
    ['viererpasch', [6, 6, 6, 6, 1, 3], 28, 'vier gleiche'],
    ['viererpasch', [6, 6, 6, 1, 1, 3], 0, 'nur drei gleiche'],
    ['zweiPaare', [4, 4, 4, 4, 2, 2], 20, 'Vierling + Paar = zwei verschiedene Paare'],
    ['zweiPaare', [4, 4, 4, 4, 1, 2], 0, 'Vierling allein ist kein Doppelpaar'],
    ['dreiPaare', [1, 1, 2, 2, 3, 3], 35, 'drei Paare'],
    ['dreiPaare', [1, 1, 2, 2, 2, 2], 0, 'nur zwei verschiedene Zahlen'],
    ['zweiDreier', [2, 2, 2, 5, 5, 5], 45, 'zwei Drillinge'],
    ['fullHouse', [3, 3, 3, 5, 5, 1], 25, 'drei und zwei'],
    ['fullHouse', [3, 3, 3, 3, 3, 3], 0, 'sechs gleiche sind kein Full House (andere Zahlen nötig)'],
    ['grossesFullHouse', [3, 3, 3, 3, 5, 5], 45, 'vier und zwei'],
    ['grossesFullHouse', [3, 3, 3, 5, 5, 5], 0, 'drei und drei'],
    ['kleineStrasse', [6, 6, 5, 4, 1, 7], 30, '4-5-6-7 mit dem 10er-Würfel'],
    ['grosseStrasse', [2, 3, 4, 5, 6, 1], 40, 'fünf in Folge (hier sogar sechs)'],
    ['highway', [1, 2, 3, 4, 5, 0], 50, '0 bis 5'],
    ['highway', [2, 3, 4, 5, 6, 7], 50, '2 bis 7'],
    ['highway', [1, 2, 3, 4, 5, 9], 0, 'nur fünf in Folge'],
    ['kniffel', [4, 4, 4, 4, 4, 7], 50, 'fünf gleiche'],
    ['kniffel', [4, 4, 4, 4, 4, 4], 50, 'sechs gleiche enthalten fünf gleiche'],
    ['kniffelExtreme', [4, 4, 4, 4, 4, 4], 75, 'sechs gleiche'],
    ['kniffelExtreme', [4, 4, 4, 4, 4, 7], 0, 'fünf gleiche'],
    ['zehnOderWeniger', [2, 2, 2, 2, 2, 0], 40, 'genau 10'],
    ['zehnOderWeniger', [2, 2, 2, 2, 2, 1], 0, '11'],
    ['dreiunddreissigOderMehr', [6, 6, 6, 6, 6, 3], 40, 'genau 33'],
    ['dreiunddreissigOderMehr', [6, 6, 6, 6, 6, 2], 0, '32'],
    ['superChance', [6, 6, 6, 6, 6, 9], 78, 'Höchstwert'],
  ]
  it.each(faelle)('%s mit %j → %i (%s)', (feld, wurf, erwartet) => {
    expect(wertung(feld, wurf)).toBe(erwartet)
  })

  it('lehnt ungültige Würfe ab', () => {
    expect(() => wertung('chance', [1, 2, 3, 4, 5])).toThrow('Ungültiger Wurf')
    expect(() => wertung('chance', [1, 2, 3, 4, 5, 10])).toThrow('Ungültiger Wurf')
    expect(() => wertung('chance', [0, 2, 3, 4, 5, 6])).toThrow('Ungültiger Wurf')
    expect(() => wertung('chance', [1, 2, 3, 4, 7, 6])).toThrow('Ungültiger Wurf')
  })
})

describe('Erlaubte Werte je Kästchen', () => {
  it.each<[FeldId, number[]]>([
    ['einser', bereich(0, 6)],
    ['sechser', bereich(0, 36, 6)],
    ['dreierpasch', [0, ...bereich(5, 39)]],
    ['chance', [0, ...bereich(5, 39)]],
    ['superChance', [0, ...bereich(10, 78, 2)]],
    ['dreiPaare', [0, 35]],
    ['zweiDreier', [0, 45]],
    ['fullHouse', [0, 25]],
    ['grossesFullHouse', [0, 45]],
    ['kleineStrasse', [0, 30]],
    ['grosseStrasse', [0, 40]],
    ['highway', [0, 50]],
    ['kniffel', [0, 50]],
    ['kniffelExtreme', [0, 75]],
    ['zehnOderWeniger', [0, 40]],
    ['dreiunddreissigOderMehr', [0, 40]],
  ])('%s', (feld, erwartet) => {
    expect(erlaubteWerte(feld)).toEqual(erwartet)
  })
})

describe('Summen und Bonus (45 ab 73)', () => {
  it('Bonus erst ab 73 im oberen Teil', () => {
    expect(block.bonus({ sechser: 36, fuenfer: 30, vierer: 4, zweier: 2 })).toBe(0) // 72
    expect(block.bonus({ sechser: 36, fuenfer: 30, vierer: 4, dreier: 3 })).toBe(45) // 73
  })

  it('„verpasst", sobald er auch mit sechs gleichen in allen leeren Kästchen nicht mehr reicht', () => {
    // Nur die Sechser sind frei (höchstens 36, mit dem 10er-Würfel als sechster Sechs).
    const ohneSechser = { zweier: 4, dreier: 6, vierer: 8, fuenfer: 15 } // 33, dazu Einser
    expect(block.bonusStand({ ...ohneSechser, einser: 3 })).toEqual({ stand: 'verpasst' }) // 36 + 36 = 72
    expect(block.bonusStand({ ...ohneSechser, einser: 4 })).toEqual({ stand: 'offen', fehlt: 36 }) // 37 + 36 = 73
  })
})

describe('Beispielpartie zu zweit, von Hand gerechnet', () => {
  const spiele = (zuege: readonly Zug[]) => zuege.reduce((b, [feld, wert]) => block.eintragen(b, feld, wert), {})

  it('Spieler 1: 77 oben, Bonus 45, 429 unten, 551 gesamt', () => {
    const b = spiele(SPIELER_1)
    expect([block.summeOben(b), block.bonus(b), block.summeUnten(b), block.gesamt(b)]).toEqual(ERWARTET_1)
    expect(block.istFertig(b)).toBe(true)
  })

  it('Spieler 2: 72 oben (einer zu wenig), kein Bonus, 449 unten, 521 gesamt', () => {
    const b = spiele(SPIELER_2)
    expect([block.summeOben(b), block.bonus(b), block.summeUnten(b), block.gesamt(b)]).toEqual(ERWARTET_2)
    expect(block.istFertig(b)).toBe(true)
  })
})

describe('Zusatzwurf-Chips: 3 je Spieler, höchstens einer pro Zug', () => {
  const logik = partieLogik(KNIFFEL_EXTREME)

  it('jeder startet mit 3 Chips; nur wer am Zug ist, kann einen einsetzen', () => {
    const s = logik.starte(['Rot', 'Blau'])
    expect([logik.chipsUebrig(s.partie, 0), logik.chipsUebrig(s.partie, 1)]).toEqual([3, 3])
    expect(logik.kannChipEinsetzen(s.partie, 0)).toBe(true)
    expect(logik.kannChipEinsetzen(s.partie, 1)).toBe(false)
    expect(() => logik.setzeChip(s, 1)).toThrow('nicht möglich')
  })

  it('ein Chip pro Zug; im nächsten Zug wieder', () => {
    let s = logik.starte(['Rot', 'Blau'])
    s = logik.setzeChip(s, 0)
    expect(logik.chipsUebrig(s.partie, 0)).toBe(2)
    expect(logik.chipImZug(s.partie, 0)).toBe(true)
    expect(logik.kannChipEinsetzen(s.partie, 0)).toBe(false)
    s = logik.aendere(s, 0, 'chance', 20) // Rots Zug endet
    expect(logik.kannChipEinsetzen(s.partie, 0)).toBe(false) // jetzt ist Blau dran
    expect(logik.kannChipEinsetzen(s.partie, 1)).toBe(true)
    s = logik.aendere(s, 1, 'chance', 20)
    expect(logik.kannChipEinsetzen(s.partie, 0)).toBe(true) // neuer Zug für Rot
  })

  it('nach drei Chips ist Schluss', () => {
    let s = logik.starte(['Allein'])
    for (const feld of ['einser', 'zweier', 'dreier'] as const) {
      s = logik.setzeChip(s, 0)
      s = logik.aendere(s, 0, feld, 0)
    }
    expect(logik.chipsUebrig(s.partie, 0)).toBe(0)
    expect(logik.kannChipEinsetzen(s.partie, 0)).toBe(false)
  })

  it('Rückgängig nimmt Chips und Einträge in der richtigen Reihenfolge zurück', () => {
    const s0 = logik.starte(['Rot', 'Blau'])
    const s1 = logik.setzeChip(s0, 0)
    const s2 = logik.aendere(s1, 0, 'chance', 20)
    expect(logik.rueckgaengig(s2)).toEqual(s1) // Eintrag weg, Chip bleibt, Rot wieder im selben Zug
    expect(logik.chipImZug(logik.rueckgaengig(s2).partie, 0)).toBe(true)
    expect(logik.rueckgaengig(logik.rueckgaengig(s2))).toEqual(s0)
  })

  it('Chips werden mitgespeichert und beim Laden geprüft', () => {
    let s = logik.starte(['Rot', 'Blau'])
    s = logik.setzeChip(s, 0)
    s = logik.aendere(s, 0, 'chance', 20)
    const daten = { stand: s, letzteNamen: ['Rot', 'Blau'] }
    const roh = () => JSON.parse(JSON.stringify(zuSpeicher(daten)))
    expect(ausSpeicher(KNIFFEL_EXTREME, roh())).toEqual(daten)

    const zuViele = roh()
    zuViele.stand.partie.chips[0] = [0, 1, 2, 3]
    expect(ausSpeicher(KNIFFEL_EXTREME, zuViele)).toBeNull()
    const falscherSpieler = roh()
    falscherSpieler.stand.verlauf[0].spieler = 7
    expect(ausSpeicher(KNIFFEL_EXTREME, falscherSpieler)).toBeNull()
  })
})
