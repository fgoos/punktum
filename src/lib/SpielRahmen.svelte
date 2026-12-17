<script lang="ts">
  import type { Snippet } from 'svelte'
  import { zurueckZumStart } from './navigation'

  let { titel, children }: { titel: string; children: Snippet } = $props()
</script>

<header class="spielkopf">
  <button class="zurueck" onclick={zurueckZumStart}>‹ Spiele</button>
  <h1>{titel}</h1>
</header>

<main class="seite">
  {@render children()}
</main>

<style>
  .spielkopf {
    position: sticky;
    top: 0;
    z-index: 5;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    /* feste Höhe, damit Inhalte (z. B. Spaltenköpfe) genau darunter stehen bleiben können */
    height: var(--kopf-hoehe);
    padding: env(safe-area-inset-top) calc(0.75rem + env(safe-area-inset-right)) 0
      calc(0.75rem + env(safe-area-inset-left));
    background: var(--papier);
    border-bottom: 1px solid var(--linie);
  }
  h1 {
    margin: 0;
    font-size: 1.1rem;
  }
  .zurueck {
    justify-self: start;
    border: 0;
    background: none;
    padding: 0.5rem 0.25rem;
    font: inherit;
    font-weight: 600;
    color: var(--tisch);
  }
</style>
