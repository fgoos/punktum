<!-- Ein Würfelblock-Spiel (Kniffel, Kniffel Extreme): erst die Aufstellung, dann der Block. -->
<script lang="ts">
  import Aufstellung from './Aufstellung.svelte'
  import Block from './Block.svelte'
  import type { WurfblockZustand } from './zustand.svelte'

  let {
    zustand,
    akzent,
    akzentHell,
  }: {
    zustand: WurfblockZustand
    /** Akzentfarbe des Spiels, wie seine Kachel im Startmenü */
    akzent: string
    /** dieselbe Farbe, durchscheinend (Hintergrund der Spalte am Zug) */
    akzentHell: string
  } = $props()
</script>

<div class="spiel" style:--akzent={akzent} style:--akzent-hell={akzentHell}>
  {#if zustand.speichertNicht}
    <p class="warnung" role="status">
      Dieser Browser speichert die Partie gerade nicht. Schließt du die App, geht sie verloren.
    </p>
  {/if}

  <!-- Bis der Speicher gelesen ist (meist wenige Millisekunden), nichts zeigen statt kurz die Aufstellung. -->
  {#if zustand.geladen}
    {#if zustand.stand}
      <Block {zustand} stand={zustand.stand} />
    {:else}
      <Aufstellung {zustand} />
    {/if}
  {/if}
</div>

<style>
  .warnung {
    margin: 0.75rem 0 0;
    padding: 0.6rem 0.8rem;
    border-radius: 0.75rem;
    background: #fff3cd;
    color: #5c4400;
    font-size: 0.9rem;
  }
</style>
