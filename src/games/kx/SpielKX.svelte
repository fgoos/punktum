<!-- Kniffel Extreme: der gemeinsame Würfelblock mit 22 Kästchen und Zusatzwurf-Chips. -->
<script lang="ts">
  import Spiel from '../wurfblock/Spiel.svelte'
  import { spielKX } from './zustand.svelte'
</script>

<!-- Akzentfarbe wie die Kachel im Startmenü (games/index.ts) -->
<Spiel zustand={spielKX} akzent="#8a3c7d" akzentHell="rgb(138 60 125 / 0.12)" />
