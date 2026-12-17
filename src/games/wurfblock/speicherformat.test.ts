// Speicherformat des Würfelblocks, geprüft am Regelwerk von Kniffel (Chips: siehe kx/).
import { describe, expect, it } from 'vitest'
import { SPIELER_1, SPIELER_2 } from '../k/beispielpartie'
import { type FeldId, KNIFFEL } from '../k/regeln'
import { partieLogik, type Spielstand } from './partie'
import { ausSpeicher as ausSpeicherMit, FORMAT_VERSION, LEER as LEER_K, zuSpeicher } from './speicherformat'

type SpielstandK = Spielstand<FeldId>
const { aendere, starte } = partieLogik(KNIFFEL)
const ausSpeicher = (roh: unknown) => ausSpeicherMit(KNIFFEL, roh)

/** Wie beim echten Speichern: über JSON, also ohne gemeinsame Objekte. */
const rundreise = (x: unknown) => ausSpeicher(JSON.parse(JSON.stringify(x)))

function halbePartie(): SpielstandK {
  let s = starte(['Rot', 'Blau'])
  for (let i = 0; i < 6; i++) {
    s = aendere(s, 0, ...SPIELER_1[i])
    s = aendere(s, 1, ...SPIELER_2[i])
  }
  return aendere(s, 0, 'chance', null) // ein „Leeren" im Verlauf, ohne Wirkung auf den Block
}

describe('Speichern und Laden', () => {
  it('eine laufende Partie kommt genau so zurück, mit Verlauf', () => {
    const daten = { stand: halbePartie(), letzteNamen: ['Rot', 'Blau'] }
    expect(rundreise(zuSpeicher(daten))).toEqual(daten)
  })

  it('auch „keine Partie" mit gemerkten Namen', () => {
    expect(rundreise(zuSpeicher({ stand: null, letzteNamen: ['Rot', ''] }))).toEqual({
      stand: null,
      letzteNamen: ['Rot', ''],
    })
    expect(rundreise(zuSpeicher(LEER_K))).toEqual(LEER_K)
  })

  it('speichert mit Formatversion', () => {
    expect(zuSpeicher(LEER_K)).toMatchObject({ version: FORMAT_VERSION })
  })
})

describe('Unbrauchbares wird abgelehnt statt übernommen', () => {
  const gut = () => JSON.parse(JSON.stringify(zuSpeicher({ stand: halbePartie(), letzteNamen: ['Rot', 'Blau'] })))

  it.each([
    ['nichts Brauchbares', undefined],
    ['Text statt Objekt', 'hallo'],
    ['Liste statt Objekt', []],
    ['fremde Version', { ...zuSpeicher(LEER_K), version: 99 }],
    ['ohne Version', { stand: null, letzteNamen: [] }],
  ])('%s', (_, roh) => {
    expect(ausSpeicher(roh)).toBeNull()
  })

  it.each<[string, (d: any) => void]>([
    ['unmöglicher Wert im Block', (d) => (d.stand.partie.bloecke[0].fullHouse = 20)],
    ['unbekanntes Feld im Block', (d) => (d.stand.partie.bloecke[1].sieben = 7)],
    ['Wert als Text', (d) => (d.stand.partie.bloecke[0].einser = '3')],
    ['weniger Blöcke als Spieler', (d) => d.stand.partie.bloecke.pop()],
    ['kein Spieler', (d) => ((d.stand.partie.spieler = []), (d.stand.partie.bloecke = []))],
    ['leerer Name', (d) => (d.stand.partie.spieler[0] = ' ')],
    ['Verlauf mit unbekanntem Spieler', (d) => (d.stand.verlauf[0].spieler = 5)],
    ['Verlauf mit unmöglichem Wert', (d) => (d.stand.verlauf[0].nachher = 7)],
    ['Verlauf fehlt', (d) => delete d.stand.verlauf],
  ])('%s', (_, verderben) => {
    const d = gut()
    expect(ausSpeicher(d)).not.toBeNull()
    verderben(d)
    expect(ausSpeicher(d)).toBeNull()
  })

  it('kaputte Namensliste kostet nur den Namensvorschlag, nicht die Partie', () => {
    const d = gut()
    d.letzteNamen = [1, 2]
    expect(ausSpeicher(d)?.letzteNamen).toEqual([])
    expect(ausSpeicher(d)?.stand).not.toBeNull()
  })
})
