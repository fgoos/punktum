<!-- Der Block: eine Spalte pro Spieler. Feld antippen → Wert wählen. Gerechnet wird in regeln.ts/partie.ts. -->
<script lang="ts">
  import Endstand from './Endstand.svelte'
  import { amZug, istPartieFertig, type SpielstandK } from './partie'
  import {
    BONUS_PUNKTE,
    BONUS_SCHWELLE,
    bonusStand,
    type Eintraege,
    FELD_INFO,
    FELDER_OBEN,
    FELDER_UNTEN,
    type FeldId,
    gesamt,
    summeOben,
    summeUnten,
  } from './regeln'
  import WertAuswahl from './WertAuswahl.svelte'
  import { spielK } from './zustand.svelte'

  let { stand }: { stand: SpielstandK } = $props()

  const partie = $derived(stand.partie)
  const dran = $derived(amZug(partie))
  const fertig = $derived(istPartieFertig(partie))
  const letzter = $derived(stand.verlauf.at(-1))
  /** Ab 7 Spielern passt der Block nicht mehr auf ein Handy: dann seitlich wischen. */
  const breit = $derived(partie.spieler.length > 6)

  let auswahl = $state<{ spieler: number; feld: FeldId } | null>(null)

  function anzeige(wert: number | undefined) {
    return wert === undefined ? '' : wert === 0 ? '–' : String(wert)
  }

  function beschreibung(spieler: number, feld: FeldId, wert: number | undefined) {
    const was = wert === undefined ? 'leer' : wert === 0 ? 'gestrichen' : `${wert} Punkte`
    return `${partie.spieler[spieler]}, ${FELD_INFO[feld].name}: ${was}`
  }

  function partieBeenden() {
    if (confirm('Partie wirklich beenden? Die Punkte dieser Partie gehen verloren.')) spielK.beenden()
  }
</script>

{#if fertig}
  <Endstand {partie} />
{:else if partie.spieler.length > 1 && dran !== null}
  <p class="dran-zeile">Am Zug: <strong>{partie.spieler[dran]}</strong></p>
{/if}

<div
  class="block"
  class:breit
  style:--spalten={partie.spieler.length}
  style:--feldspalte={partie.spieler.length > 4 ? '6.5rem' : '7.5rem'}
>
  <table>
    <caption class="sr-only">Spielblock</caption>
    <thead>
      <tr>
        <th scope="col" class="ecke"><span class="sr-only">Feld</span></th>
        {#each partie.spieler as name, i (i)}
          <th scope="col" class="name" class:dran={i === dran} title={name}><span>{name}</span></th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each FELDER_OBEN as feld (feld)}
        {@render feldZeile(feld)}
      {/each}
      {@render summenZeile('Summe oben', summeOben)}
      <tr class="summe">
        <th scope="row">Bonus <small>ab {BONUS_SCHWELLE}</small></th>
        {#each partie.bloecke as block, i (i)}
          {@const b = bonusStand(block)}
          <td class:dran={i === dran}>
            {#if b.stand === 'erreicht'}
              {BONUS_PUNKTE}
            {:else if b.stand === 'verpasst'}
              0
            {:else}
              <small class="fehlt">noch {b.fehlt}</small>
            {/if}
          </td>
        {/each}
      </tr>
    </tbody>
    <tbody>
      {#each FELDER_UNTEN as feld (feld)}
        {@render feldZeile(feld)}
      {/each}
      {@render summenZeile('Summe unten', summeUnten)}
      {@render summenZeile('Gesamt', gesamt, true)}
    </tbody>
  </table>
</div>

<div class="aktionen">
  <button class="rueckgaengig" disabled={!letzter} onclick={() => spielK.rueckgaengig()}>
    Rückgängig
    {#if letzter}
      <small>{partie.spieler[letzter.spieler]} · {FELD_INFO[letzter.feld].name}</small>
    {/if}
  </button>
  {#if !fertig}
    <button class="beenden" onclick={partieBeenden}>Beenden</button>
  {/if}
</div>

{#if auswahl}
  {@const a = auswahl}
  <WertAuswahl
    spielerName={partie.spieler[a.spieler]}
    feld={a.feld}
    aktuell={partie.bloecke[a.spieler][a.feld]}
    onwahl={(wert) => spielK.setze(a.spieler, a.feld, wert)}
    onschliessen={() => (auswahl = null)}
  />
{/if}

{#snippet feldZeile(feld: FeldId)}
  <tr>
    <th scope="row">{FELD_INFO[feld].name}</th>
    {#each partie.bloecke as block, i (i)}
      <td class:dran={i === dran}>
        <button
          class="zelle"
          class:gestrichen={block[feld] === 0}
          aria-label={beschreibung(i, feld, block[feld])}
          onclick={() => (auswahl = { spieler: i, feld })}>{anzeige(block[feld])}</button
        >
      </td>
    {/each}
  </tr>
{/snippet}

{#snippet summenZeile(titel: string, rechne: (e: Eintraege) => number, gross = false)}
  <tr class="summe" class:gesamt={gross}>
    <th scope="row">{titel}</th>
    {#each partie.bloecke as block, i (i)}
      <td class:dran={i === dran}>{rechne(block)}</td>
    {/each}
  </tr>
{/snippet}

<style>
  .dran-zeile {
    margin: 0.75rem 0 0.5rem;
    font-size: 1.05rem;
  }
  .dran-zeile strong {
    color: var(--akzent);
  }

  .block {
    margin: 0.5rem 0 0;
  }
  /* Bis 6 Spieler teilen sich die Spalten die Breite (auch auf 360-px-Handys ohne Wischen).
     Ab 7 wird der Block seitlich gewischt; die Feldnamen bleiben links stehen. */
  .block.breit {
    overflow-x: auto;
  }

  table {
    width: 100%;
    table-layout: fixed;
    border-collapse: separate;
    border-spacing: 0;
    background: var(--karte);
    font-variant-numeric: tabular-nums;
  }
  th,
  td {
    padding: 0;
    border-bottom: 1px solid var(--linie);
    text-align: center;
  }
  td {
    border-left: 1px solid var(--linie);
  }

  /* Spaltenköpfe bleiben unter der Kopfzeile stehen (bis 6 Spieler, solange nichts seitlich scrollt). */
  thead th {
    position: sticky;
    top: var(--kopf-hoehe);
    z-index: 2;
    height: 2.75rem;
    padding: 0 0.2rem;
    background: var(--papier);
    border-bottom: 2px solid var(--tinte);
    font-size: 0.85rem;
  }
  /* Namen höchstens zweizeilig, notfalls mitten im Wort umbrochen */
  thead th.name span {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    line-height: 1.15;
  }
  thead th.ecke {
    width: var(--feldspalte);
    left: 0;
    z-index: 3;
  }
  .breit table {
    min-width: calc(var(--feldspalte) + var(--spalten) * 3.5rem);
  }
  /* Im wischbaren Block ist der Rahmen selbst der Scroll-Bereich: dort nicht nach unten versetzen. */
  .breit thead th {
    top: 0;
  }
  thead th.dran {
    background: var(--akzent);
    color: #fff;
    border-radius: 0.5rem 0.5rem 0 0;
  }

  /* Feldnamen links; beim seitlichen Wischen bleiben sie stehen. */
  tbody th {
    position: sticky;
    left: 0;
    z-index: 1;
    padding: 0 0.5rem;
    background: var(--karte);
    font-size: 0.9rem;
    font-weight: 600;
    line-height: 1.15;
    text-align: left;
  }
  tbody th small {
    font-weight: 400;
    color: var(--tinte-leise);
  }

  td.dran {
    background: var(--akzent-hell);
  }

  .zelle {
    display: block;
    width: 100%;
    height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 1.1rem;
    font-weight: 600;
  }
  .zelle:active {
    background: var(--akzent-hell);
  }
  .zelle.gestrichen {
    color: var(--tinte-leise);
  }

  .summe th,
  .summe td {
    height: 2.25rem;
    background: var(--papier);
    font-weight: 700;
  }
  .summe td.dran {
    background: linear-gradient(var(--akzent-hell), var(--akzent-hell)), var(--papier);
  }
  .fehlt {
    display: block;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.1;
    color: var(--tinte-leise);
  }
  .gesamt th,
  .gesamt td {
    height: 2.75rem;
    border-top: 3px double var(--tinte);
    border-bottom: 0;
    font-size: 1.15rem;
    font-weight: 800;
  }

  /* Rückgängig bleibt unten im Griff, egal wo man gerade im Block ist. */
  .aktionen {
    position: sticky;
    bottom: 0;
    z-index: 4;
    display: flex;
    gap: 0.5rem;
    margin-top: 0.75rem;
    padding: 0.5rem 0 calc(0.5rem + env(safe-area-inset-bottom));
    background: var(--papier);
    border-top: 1px solid var(--linie);
  }
  .aktionen button {
    min-height: 3rem;
    border: 1px solid var(--linie);
    border-radius: 0.8rem;
    background: var(--karte);
    font: inherit;
    font-weight: 700;
    color: inherit;
  }
  .rueckgaengig {
    flex: 1;
    display: grid;
    align-content: center;
    min-width: 0;
    line-height: 1.2;
  }
  .rueckgaengig small {
    font-weight: 400;
    color: var(--tinte-leise);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .rueckgaengig:disabled {
    opacity: 0.45;
  }
  .beenden {
    padding: 0 1rem;
    color: var(--tinte-leise);
  }
</style>
