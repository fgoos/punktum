<!-- Spiel K (Kniffel-artig): erst die Aufstellung, dann der Block. -->
<script lang="ts">
  import Aufstellung from './Aufstellung.svelte'
  import BlockK from './BlockK.svelte'
  import { spielK } from './zustand.svelte'
</script>

<div class="spiel-k">
  {#if spielK.speichertNicht}
    <p class="warnung" role="status">
      Dieser Browser speichert die Partie gerade nicht. Schließt du die App, geht sie verloren.
    </p>
  {/if}

  <!-- Bis der Speicher gelesen ist (meist wenige Millisekunden), nichts zeigen statt kurz die Aufstellung. -->
  {#if spielK.geladen}
    {#if spielK.stand}
      <BlockK stand={spielK.stand} />
    {:else}
      <Aufstellung />
    {/if}
  {/if}
</div>

<style>
  .spiel-k {
    /* Akzentfarbe von Spiel K, wie die Kachel im Startmenü (games/index.ts) */
    --akzent: #c8553d;
    --akzent-hell: rgb(200 85 61 / 0.12);
  }
  .warnung {
    margin: 0.75rem 0 0;
    padding: 0.6rem 0.8rem;
    border-radius: 0.75rem;
    background: #fff3cd;
    color: #5c4400;
    font-size: 0.9rem;
  }
</style>
