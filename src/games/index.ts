// Die Spieleliste. Ein neues Spiel = eigener Ordner unter src/games/<id>/ + ein Eintrag hier
// (Anleitung: CLAUDE.md, „So kommt ein neues Spiel dazu").
import type { Component } from 'svelte'
import SpielK from './k/SpielK.svelte'
import SpielQ from './q/SpielQ.svelte'

export type SpielEintrag = {
  /** Teil der Adresse und Schlüssel für gespeicherte Partien: nie mehr ändern. Nur a–z, 0–9, "-". */
  id: string
  /** Anzeigename, jederzeit änderbar. */
  name: string
  untertitel: string
  /** CSS-Farbe oder -Verlauf für den Streifen auf der Kachel. */
  akzent: string
  komponente: Component
}

export const SPIELE: readonly SpielEintrag[] = [
  {
    id: 'k',
    name: 'Spiel K',
    untertitel: 'Fünf Würfel, dreizehn Felder',
    akzent: '#c8553d',
    komponente: SpielK,
  },
  {
    id: 'q',
    name: 'Spiel Q',
    untertitel: 'Vier Farbreihen zum Ankreuzen',
    akzent: 'linear-gradient(#d84a4a 0 25%, #e3b62f 25% 50%, #3f9a5a 50% 75%, #3a72c4 75%)',
    komponente: SpielQ,
  },
]

export const findeSpiel = (id: string) => SPIELE.find((spiel) => spiel.id === id)
