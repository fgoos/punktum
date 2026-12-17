// Ob die Anleitung des aktuellen Spiels offen ist – und wohin sie springen soll.
// Öffnen können sie der „?"-Knopf in der Kopfzeile und „Mehr zur Regel" in der Wertauswahl.

class AnleitungZustand {
  offen = $state(false)
  /** id eines Elements in der Anleitung, z. B. „regel-fullHouse"; `null` = von oben. */
  anker = $state<string | null>(null)

  zeige(anker: string | null = null) {
    this.anker = anker
    this.offen = true
  }

  schliesse() {
    this.offen = false
    this.anker = null
  }
}

export const anleitung = new AnleitungZustand()

/** Sprungziel für die Regel eines Kästchens (Kniffel, Kniffel Extreme). */
export const regelAnker = (feld: string) => `regel-${feld}`
