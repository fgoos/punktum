<!-- Spiel K (Kniffel-artig): erst die Aufstellung, dann der Block. -->
<script lang="ts">
  import Aufstellung from './Aufstellung.svelte'
  import BlockK from './BlockK.svelte'
  import { spielK } from './zustand.svelte'
</script>

<div class="spiel-k">
  {#if spielK.stand}
    <BlockK stand={spielK.stand} />
  {:else}
    <Aufstellung />
  {/if}
</div>

<style>
  .spiel-k {
    /* Akzentfarbe von Spiel K, wie die Kachel im Startmenü (games/index.ts) */
    --akzent: #c8553d;
    --akzent-hell: rgb(200 85 61 / 0.12);
  }
</style>
