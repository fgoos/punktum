<script lang="ts">
  import type { Component, Snippet } from 'svelte'
  import { anleitung } from './anleitung.svelte'
  import AnleitungDialog from './AnleitungDialog.svelte'
  import { zurueckZumStart } from './navigation'

  let {
    titel,
    anleitung: inhalt,
    children,
  }: { titel: string; anleitung?: Component; children: Snippet } = $props()

  // Wer das Spiel verlässt, findet beim nächsten Spiel keine offene Anleitung vor.
  $effect(() => () => anleitung.schliesse())
</script>

<header class="spielkopf">
  <button class="zurueck" onclick={zurueckZumStart}>‹ Spiele</button>
  <h1>{titel}</h1>
  {#if inhalt}
    <button class="frage" aria-label="Anleitung {titel}" onclick={() => anleitung.zeige()}>?</button>
  {/if}
</header>

<main class="seite">
  {@render children()}
</main>

{#if inhalt && anleitung.offen}
  <AnleitungDialog {titel} {inhalt} />
{/if}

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
  .frage {
    justify-self: end;
    width: 2.5rem;
    height: 2.5rem;
    border: 2px solid var(--tisch);
    border-radius: 50%;
    background: none;
    color: var(--tisch);
    font: inherit;
    font-size: 1.15rem;
    font-weight: 800;
    line-height: 1;
  }
</style>
