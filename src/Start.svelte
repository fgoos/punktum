<script lang="ts">
  import { APP } from './app-info'
  import { SPIELE } from './games'
  import { spielLink } from './lib/route'
  import { versionText } from './lib/version'
</script>

<main class="seite start">
  <header>
    <h1>{APP.name}</h1>
    <p>Gewürfelt wird am Tisch, gerechnet wird hier.</p>
  </header>

  <nav aria-label="Spiele">
    {#each SPIELE as spiel (spiel.id)}
      <a class="kachel" href={spielLink(spiel.id)} style:--akzent={spiel.akzent}>
        <span class="name">{spiel.name}</span>
        <span class="untertitel">{spiel.untertitel}</span>
        {#if spiel.zustand?.status}
          <span class="status">{spiel.zustand.status}</span>
        {/if}
      </a>
    {/each}
  </nav>

  <footer>Version {versionText}</footer>
</main>

<style>
  .start {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    min-height: 100dvh;
  }
  header {
    padding-top: calc(1.5rem + env(safe-area-inset-top));
  }
  h1 {
    margin: 0;
    font-size: 2rem;
    color: var(--tisch);
  }
  header p {
    margin: 0.25rem 0 0;
    color: var(--tinte-leise);
  }
  nav {
    display: grid;
    gap: 0.75rem;
  }
  .kachel {
    position: relative;
    display: grid;
    gap: 0.2rem;
    padding: 1.1rem 1.1rem 1.1rem 1.6rem;
    border: 1px solid var(--linie);
    border-radius: 1rem;
    background: var(--karte);
    color: inherit;
    text-decoration: none;
    overflow: hidden;
  }
  .kachel::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 0.5rem;
    background: var(--akzent);
  }
  .kachel:active {
    transform: scale(0.98);
  }
  .name {
    font-size: 1.25rem;
    font-weight: 700;
  }
  .untertitel {
    color: var(--tinte-leise);
  }
  /* Läuft eine Partie, steht das auf der Kachel; Antippen setzt sie fort. */
  .status {
    margin-top: 0.35rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--tisch);
  }
  .status::before {
    content: '● ';
    color: #3f9a5a;
  }
  footer {
    margin-top: auto;
    padding-bottom: calc(1rem + env(safe-area-inset-bottom));
    font-size: 0.8rem;
    color: var(--tinte-leise);
    text-align: center;
  }
</style>
