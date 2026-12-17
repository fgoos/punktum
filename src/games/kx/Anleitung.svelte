<!-- Anleitung Kniffel Extreme – in eigenen Worten, nicht aus der Verlagsanleitung übernommen. -->
<script lang="ts">
  import Kaestchenliste from '../wurfblock/Kaestchenliste.svelte'
  import { BONUS_PUNKTE, BONUS_SCHWELLE, CHIPS_JE_SPIELER, KNIFFEL_EXTREME } from './regeln'
</script>

<h3>Worum geht es?</h3>
<p>
  Wie Kniffel, nur größer: sechs Würfel, 22 Kästchen und für jeden {CHIPS_JE_SPIELER}
  Zusatzwurf-Chips. In jeder Runde füllt jeder genau ein Kästchen. Sind alle Blöcke voll, gewinnt,
  wer die meisten Punkte hat.
</p>

<h3>Die Würfel</h3>
<p>
  Fünf normale Würfel und ein 10er-Würfel. Der 10er-Würfel zeigt 0 bis 9 und zählt überall mit:
  Zeigt er eine 4, ist das eine Vier wie jede andere. Eine 0 oder eine 7, 8, 9 hilft bei Straßen
  und Summen, aber bei keinem oberen Kästchen.
</p>

<h3>So läuft ein Zug</h3>
<ol>
  <li>Du würfelst mit allen sechs Würfeln.</li>
  <li>
    Du darfst noch zweimal würfeln. Würfel, die du behalten willst, legst du zur Seite und
    würfelst nur den Rest. Zur Seite gelegte Würfel darfst du später auch wieder mitwürfeln.
  </li>
  <li>
    Mit einem Zusatzwurf-Chip darfst du ein viertes Mal würfeln (siehe unten).
  </li>
  <li>
    Dann trägst du das Ergebnis in ein freies Kästchen ein. Passt es nirgends, musst du ein
    Kästchen streichen: Es zählt dann 0 Punkte.
  </li>
</ol>

<h3>Zusatzwurf-Chips</h3>
<ul>
  <li>Jeder bekommt zu Beginn {CHIPS_JE_SPIELER} Chips.</li>
  <li>Ein Chip erlaubt einen vierten Wurf. Pro Zug darfst du höchstens einen Chip einsetzen.</li>
  <li>Eingesetzte Chips sind weg. Übrige Chips bringen am Ende keine Punkte.</li>
</ul>

<h3>Die Kästchen</h3>
<p>
  Oben zählen nur die passenden Würfel, der 10er-Würfel eingeschlossen. Unten zählt bei
  „Summe aller sechs Würfel" die Augenzahl aller Würfel. „Verschiedene Zahlen" heißt: Vier
  gleiche sind kein Doppelpaar.
</p>
<Kaestchenliste regelwerk={KNIFFEL_EXTREME} />

<h3>Bonus und Wertung</h3>
<p>
  Kommst du oben auf mindestens {BONUS_SCHWELLE} Punkte, bekommst du {BONUS_PUNKTE} Punkte dazu.
  Die Gesamtpunkte sind: oben + Bonus + unten. Für einen weiteren Kniffel oder Kniffel Extreme
  gibt es keine Extrapunkte.
</p>

<h3>So hilft dir die App</h3>
<ul>
  <li>Ein Handy für alle reicht: einfach herumreichen. Die farbige Spalte zeigt, wer dran ist.</li>
  <li>
    Unter jedem Namen stehen die übrigen Chips (● = noch da). Wer dran ist, tippt vor dem vierten
    Wurf auf „Zusatzwurf-Chip einsetzen". Pro Zug geht das nur einmal.
  </li>
  <li>
    Kästchen antippen: Die App bietet nur Werte an, die mit diesen sechs Würfeln möglich sind.
    „Streichen" trägt 0 ein, im Block steht dann „–".
  </li>
  <li>
    Vertippt? „Rückgängig" nimmt den letzten Schritt zurück, auch einen Chip. Oder das Kästchen
    noch mal antippen und den Wert ändern oder leeren.
  </li>
  <li>Summen und Bonus rechnet die App. Die Partie wird laufend gespeichert, auch offline.</li>
</ul>
