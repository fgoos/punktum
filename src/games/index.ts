// Die Spieleliste. Ein neues Spiel = eigener Ordner unter src/games/<id>/ + ein Eintrag hier
// (Anleitung: CLAUDE.md, „So kommt ein neues Spiel dazu").
import type { Component } from 'svelte'
import AnleitungK from './k/Anleitung.svelte'
import SpielK from './k/SpielK.svelte'
import { spielK } from './k/zustand.svelte'
import AnleitungKX from './kx/Anleitung.svelte'
import SpielKX from './kx/SpielKX.svelte'
import { spielKX } from './kx/zustand.svelte'
import AnleitungQ from './q/Anleitung.svelte'
import SpielQ from './q/SpielQ.svelte'
import { spielQ } from './q/zustand.svelte'

export type SpielEintrag = {
  /** Teil der Adresse und Schlüssel für gespeicherte Partien: nie mehr ändern. Nur a–z, 0–9, "-". */
  id: string
  /** Anzeigename, jederzeit änderbar. */
  name: string
  untertitel: string
  /** CSS-Farbe oder -Verlauf für den Streifen auf der Kachel. */
  akzent: string
  komponente: Component
  /** Anleitung in eigenen Worten; öffnet sich über „?" in der Kopfzeile. */
  anleitung?: Component
  /** Gespeicherte Partie: wird beim App-Start geladen; `status` erscheint auf der Kachel. */
  zustand?: SpielZustand
}

export type SpielZustand = {
  laden(): Promise<void>
  /** z. B. „Runde 7 von 13 · Blau ist dran"; `null`, wenn keine Partie läuft. */
  readonly status: string | null
}

export const SPIELE: readonly SpielEintrag[] = [
  {
    id: 'k',
    name: 'Kniffel',
    untertitel: 'Fünf Würfel, 13 Kästchen',
    akzent: '#c8553d',
    komponente: SpielK,
    anleitung: AnleitungK,
    zustand: spielK,
  },
  {
    id: 'kx',
    name: 'Kniffel Extreme',
    untertitel: 'Sechs Würfel, 22 Kästchen, Zusatzwurf-Chips',
    akzent: '#8a3c7d',
    komponente: SpielKX,
    anleitung: AnleitungKX,
    zustand: spielKX,
  },
  {
    id: 'q',
    name: 'Qwixx',
    untertitel: 'Vier Farbreihen zum Ankreuzen',
    akzent: 'linear-gradient(#d84a4a 0 25%, #e3b62f 25% 50%, #3f9a5a 50% 75%, #3a72c4 75%)',
    komponente: SpielQ,
    anleitung: AnleitungQ,
    zustand: spielQ,
  },
]

export const findeSpiel = (id: string) => SPIELE.find((spiel) => spiel.id === id)
