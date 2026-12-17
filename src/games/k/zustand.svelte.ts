// Laufende Partie Kniffel (Speicher-Schlüssel „k" – nie ändern).
import { WurfblockZustand } from '../wurfblock/zustand.svelte'
import { KNIFFEL } from './regeln'

export const spielK = new WurfblockZustand('k', KNIFFEL)
