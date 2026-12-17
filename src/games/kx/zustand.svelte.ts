// Laufende Partie Kniffel Extreme (Speicher-Schlüssel „kx" – nie ändern).
import { WurfblockZustand } from '../wurfblock/zustand.svelte'
import { KNIFFEL_EXTREME } from './regeln'

export const spielKX = new WurfblockZustand('kx', KNIFFEL_EXTREME)
