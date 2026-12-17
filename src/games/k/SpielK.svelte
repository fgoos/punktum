<!-- Kniffel: der gemeinsame Würfelblock mit dem Regelwerk von Kniffel. -->
<script lang="ts">
  import Spiel from '../wurfblock/Spiel.svelte'
  import { spielK } from './zustand.svelte'
</script>

<!-- Akzentfarbe wie die Kachel im Startmenü (games/index.ts) -->
<Spiel zustand={spielK} akzent="#c8553d" akzentHell="rgb(200 85 61 / 0.12)" />
