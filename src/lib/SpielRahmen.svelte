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
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    padding: calc(0.5rem + env(safe-area-inset-top)) 0.75rem 0.5rem;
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
