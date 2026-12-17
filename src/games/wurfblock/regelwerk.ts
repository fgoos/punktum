// Gemeinsame Grundlage für Würfelspiele mit Block (Kniffel, Kniffel Extreme): ein Kästchen je
// Kombination, eine Spalte je Spieler, oben Augenzahlen mit Bonus, unten Sonderwürfe.
// Jedes Spiel beschreibt sich als Regelwerk; gerechnet wird hier – rein, ohne Svelte/DOM.

export type FeldInfo = { readonly name: string; readonly hinweis: string }

export type Regelwerk<F extends string = string> = {
  /** Kästchen oben (Augenzahlen) und unten, in Block-Reihenfolge. IDs nie umbenennen. */
  readonly felderOben: readonly F[]
  readonly felderUnten: readonly F[]
  /** oben + unten */
  readonly felder: readonly F[]
  readonly info: Readonly<Record<F, FeldInfo>>
  /** Augenzahl der oberen Kästchen, für die „3×"-Hilfe in der Auswahl. */
  readonly augenzahl: Readonly<Partial<Record<F, number>>>
  readonly bonusSchwelle: number
  readonly bonusPunkte: number
  /** Zusatzwurf-Chips je Spieler; 0 = gibt es in diesem Spiel nicht. */
  readonly chips: number
  /** Aufsteigend sortiert, mit 0 (= gestrichen). */
  erlaubteWerte(feld: F): readonly number[]
}

/** Block eines Spielers: fehlendes Kästchen = noch leer, 0 = gestrichen. */
export type Eintraege<F extends string = string> = Partial<Record<F, number>>

export type BonusStand = { stand: 'erreicht' } | { stand: 'verpasst' } | { stand: 'offen'; fehlt: number }

export function regelwerk<F extends string>(teile: Omit<Regelwerk<F>, 'felder'>): Regelwerk<F> {
  const felder = [...teile.felderOben, ...teile.felderUnten]
  if (new Set(felder).size !== felder.length) throw new Error('Doppelte Feld-ID im Regelwerk')
  return { ...teile, felder, erlaubteWerte: teile.erlaubteWerte }
}

/** Die Rechnung auf dem Block, für ein bestimmtes Regelwerk. */
export function blockLogik<F extends string>(rw: Regelwerk<F>) {
  const istOben = (feld: F) => rw.felderOben.includes(feld)
  const istErlaubt = (feld: F, wert: number) => rw.erlaubteWerte(feld).includes(wert)

  /** Trägt einen Wert ein und gibt einen neuen Block zurück (der alte bleibt, gut für „Rückgängig"). */
  function eintragen(eintraege: Eintraege<F>, feld: F, wert: number): Eintraege<F> {
    if (eintraege[feld] !== undefined) throw new Error(`${rw.info[feld].name} ist schon belegt`)
    if (!istErlaubt(feld, wert)) throw new Error(`${wert} ist bei ${rw.info[feld].name} nicht möglich`)
    return { ...eintraege, [feld]: wert }
  }

  const summe = (e: Eintraege<F>, felder: readonly F[]) => felder.reduce((s, feld) => s + (e[feld] ?? 0), 0)
  const summeOben = (e: Eintraege<F>) => summe(e, rw.felderOben)
  const bonus = (e: Eintraege<F>) => (summeOben(e) >= rw.bonusSchwelle ? rw.bonusPunkte : 0)
  const summeUnten = (e: Eintraege<F>) => summe(e, rw.felderUnten)
  const gesamt = (e: Eintraege<F>) => summeOben(e) + bonus(e) + summeUnten(e)
  const belegt = (e: Eintraege<F>) => rw.felder.filter((feld) => e[feld] !== undefined).length
  const istFertig = (e: Eintraege<F>) => belegt(e) === rw.felder.length

  /**
   * Wie es um den Bonus steht. „Verpasst" gilt schon, sobald er selbst mit dem Höchstwert
   * in allen noch leeren oberen Kästchen nicht mehr zu schaffen ist.
   */
  function bonusStand(e: Eintraege<F>): BonusStand {
    const oben = summeOben(e)
    if (oben >= rw.bonusSchwelle) return { stand: 'erreicht' }
    const nochMoeglich = rw.felderOben.reduce(
      (s, feld) => s + (e[feld] === undefined ? Math.max(...rw.erlaubteWerte(feld)) : 0),
      0,
    )
    if (oben + nochMoeglich < rw.bonusSchwelle) return { stand: 'verpasst' }
    return { stand: 'offen', fehlt: rw.bonusSchwelle - oben }
  }

  return { istOben, istErlaubt, eintragen, summeOben, bonus, summeUnten, gesamt, belegt, istFertig, bonusStand }
}
