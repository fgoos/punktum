<!-- Anleitung Kniffel – in eigenen Worten, nicht aus der Verlagsanleitung übernommen. -->
<script lang="ts">
  import Kaestchenliste from '../wurfblock/Kaestchenliste.svelte'
  import { BONUS_PUNKTE, BONUS_SCHWELLE, KNIFFEL } from './regeln'
</script>

<h3>Worum geht es?</h3>
<p>
  Gespielt wird mit fünf Würfeln. Jeder hat einen Block mit 13 Kästchen. In jeder Runde füllt
  jeder genau ein Kästchen. Nach 13 Runden sind alle Blöcke voll. Wer dann die meisten Punkte
  hat, gewinnt.
</p>

<h3>So läuft ein Zug</h3>
<ol>
  <li>Du würfelst mit allen fünf Würfeln.</li>
  <li>
    Du darfst noch zweimal würfeln. Würfel, die du behalten willst, legst du zur Seite und
    würfelst nur den Rest. Zur Seite gelegte Würfel darfst du später auch wieder mitwürfeln.
  </li>
  <li>
    Spätestens nach dem dritten Wurf trägst du das Ergebnis in ein freies Kästchen ein. Passt
    es nirgends, musst du ein Kästchen streichen: Es zählt dann 0 Punkte.
  </li>
  <li>Danach ist der Nächste im Uhrzeigersinn dran.</li>
</ol>

<h3>Die Kästchen</h3>
<p>
  Oben zählen nur die passenden Würfel: Drei Vierer im Kästchen „Vierer" bringen 12 Punkte.
  Unten zählt bei „Summe aller Würfel" die Augenzahl aller fünf Würfel.
</p>
<Kaestchenliste regelwerk={KNIFFEL} />

<h3>Bonus und Wertung</h3>
<p>
  Kommst du oben auf mindestens {BONUS_SCHWELLE} Punkte, bekommst du {BONUS_PUNKTE} Punkte dazu.
  {BONUS_SCHWELLE} schafft man zum Beispiel mit je drei gleichen Würfeln in allen sechs oberen
  Kästchen. Die Gesamtpunkte sind: oben + Bonus + unten. Für einen zweiten Kniffel gibt es keine
  Extrapunkte.
</p>

<h3>So hilft dir die App</h3>
<ul>
  <li>Ein Handy für alle reicht: einfach herumreichen. Die farbige Spalte zeigt, wer dran ist.</li>
  <li>
    Kästchen antippen: Die App bietet nur Werte an, die mit fünf Würfeln möglich sind.
    „Streichen" trägt 0 ein, im Block steht dann „–".
  </li>
  <li>
    Vertippt? „Rückgängig" unten nimmt den letzten Eintrag zurück. Oder das Kästchen noch mal
    antippen und den Wert ändern oder leeren.
  </li>
  <li>Summen und Bonus rechnet die App. Die Partie wird laufend gespeichert, auch offline.</li>
</ul>
