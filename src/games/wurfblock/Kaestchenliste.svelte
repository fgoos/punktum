<!--
  Alle Kästchen eines Würfelblock-Spiels mit Kurzregel, direkt aus dem Regelwerk – so laufen
  Anleitung und Wertung nie auseinander. Jede Zeile ist Sprungziel für „Mehr zur Regel".
-->
<script lang="ts">
  import { regelAnker } from '../../lib/anleitung.svelte'
  import type { Regelwerk } from './regelwerk'

  let { regelwerk: rw }: { regelwerk: Regelwerk } = $props()
</script>

<table>
  <caption class="sr-only">Kästchen oben</caption>
  <thead>
    <tr><th>Oben</th><th>Was zählt</th></tr>
  </thead>
  <tbody>
    {#each rw.felderOben as feld (feld)}
      <tr id={regelAnker(feld)}>
        <th scope="row">{rw.info[feld].name}</th>
        <td>{rw.info[feld].hinweis}</td>
      </tr>
    {/each}
    <tr>
      <th scope="row">Bonus</th>
      <td>Ab {rw.bonusSchwelle} Punkten oben gibt es {rw.bonusPunkte} Punkte dazu.</td>
    </tr>
  </tbody>
</table>

<table>
  <caption class="sr-only">Kästchen unten</caption>
  <thead>
    <tr><th>Unten</th><th>Bedingung und Punkte</th></tr>
  </thead>
  <tbody>
    {#each rw.felderUnten as feld (feld)}
      <tr id={regelAnker(feld)}>
        <th scope="row">{rw.info[feld].name}</th>
        <td>{rw.info[feld].hinweis}</td>
      </tr>
    {/each}
  </tbody>
</table>
