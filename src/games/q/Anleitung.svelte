<!-- Anleitung Qwixx – in eigenen Worten, nicht aus der Verlagsanleitung übernommen. -->
<script lang="ts">
  import { FEHLWURF_PUNKTE, KREUZE_ZUM_SCHLIESSEN, MAX_FEHLWUERFE, PUNKTE_JE_KREUZE } from './regeln'

  const tabelle = PUNKTE_JE_KREUZE.slice(1).map((punkte, i) => ({ kreuze: i + 1, punkte }))
</script>

<h3>Worum geht es?</h3>
<p>
  Jeder hat einen eigenen Block mit vier Farbreihen und kreuzt darin Zahlen an. Je mehr Kreuze
  in einer Reihe, desto mehr Punkte bringt sie. Gespielt wird mit sechs Würfeln: zwei weißen
  und je einem roten, gelben, grünen und blauen.
</p>

<h3>So läuft ein Wurf</h3>
<p>Wer dran ist, würfelt mit allen sechs Würfeln. Dann gibt es zwei Schritte, nacheinander:</p>
<ol>
  <li>
    <strong>Für alle:</strong> Die beiden weißen Würfel werden zusammengezählt. Jeder darf diese
    Summe in einer beliebigen Farbreihe ankreuzen, muss aber nicht.
  </li>
  <li>
    <strong>Nur wer dran ist:</strong> Er darf einen weißen Würfel mit einem farbigen
    zusammenzählen und die Summe in der Reihe dieser Farbe ankreuzen.
  </li>
</ol>
<p>Danach würfelt der Nächste im Uhrzeigersinn.</p>

<h3>Ankreuzen</h3>
<ul>
  <li>Rot und Gelb laufen von 2 bis 12, Grün und Blau von 12 bis 2.</li>
  <li>
    In jeder Reihe wird nur rechts vom letzten Kreuz angekreuzt (in der App: weiter unten).
    Übersprungene Zahlen sind verloren und dürfen später nicht mehr angekreuzt werden.
  </li>
</ul>

<h3>Eine Reihe abschließen</h3>
<ul>
  <li>
    Die letzte Zahl einer Reihe (12 bei Rot und Gelb, 2 bei Grün und Blau) darfst du erst
    ankreuzen, wenn du dort schon mindestens {KREUZE_ZUM_SCHLIESSEN} Kreuze hast.
  </li>
  <li>
    Dann kreuzt du auch das Schloss an. Es zählt als zusätzliches Kreuz, und die Reihe ist für
    alle geschlossen: Niemand darf dort mehr ankreuzen. Der Würfel dieser Farbe kommt aus dem
    Spiel.
  </li>
  <li>
    Passiert das im ersten Schritt (weiße Würfel), dürfen andere im selben Wurf ebenfalls
    abschließen, wenn sie dort mindestens {KREUZE_ZUM_SCHLIESSEN} Kreuze haben.
  </li>
</ul>

<h3>Fehlwürfe</h3>
<p>
  Kreuzt der Spieler, der dran ist, in keinem der beiden Schritte etwas an, bekommt er einen
  Fehlwurf: {FEHLWURF_PUNKTE} Punkte Abzug. Wer nicht dran ist, bekommt nie einen Fehlwurf.
</p>

<h3>Spielende</h3>
<p>Das Spiel endet sofort, wenn</p>
<ul>
  <li>jemand seinen {MAX_FEHLWUERFE}. Fehlwurf bekommt, oder</li>
  <li>zwei Reihen geschlossen sind, egal von wem.</li>
</ul>

<h3>Punkte</h3>
<p>
  Jede Reihe bringt Punkte nach Anzahl ihrer Kreuze (das Schloss mitgezählt). Davon gehen
  {FEHLWURF_PUNKTE} Punkte je Fehlwurf ab. Wer die meisten Punkte hat, gewinnt.
</p>
<table>
  <caption class="sr-only">Punkte je Reihe</caption>
  <thead>
    <tr><th class="zahl">Kreuze</th><th class="zahl">Punkte</th></tr>
  </thead>
  <tbody>
    {#each tabelle as { kreuze, punkte } (kreuze)}
      <tr><td class="zahl">{kreuze}</td><td class="zahl">{punkte}</td></tr>
    {/each}
  </tbody>
</table>

<h3>So hilft dir die App</h3>
<ul>
  <li>Jeder nutzt sein eigenes Handy. Die Farbreihen stehen als Spalten von oben nach unten.</li>
  <li>
    Zahl antippen = ankreuzen. Was nicht mehr geht, ist durchgestrichen. Die letzte Zahl ist bis
    zum {KREUZE_ZUM_SCHLIESSEN}. Kreuz gesperrt.
  </li>
  <li>
    Hat jemand anderes eine Reihe abgeschlossen, tippst du bei dir auf das Schloss dieser Reihe.
    Schließt du selbst ab, tippst du einfach die letzte Zahl an.
  </li>
  <li>„Fehlwurf" trägt einen Fehlwurf ein. Punkte und Abzüge rechnet die App laufend.</li>
  <li>Vertippt? „Rückgängig" nimmt den letzten Schritt zurück. Die Partie wird laufend gespeichert.</li>
</ul>
