import type { Route } from './route'

// Merkt sich, ob ein Spiel aus dem Startmenü heraus geöffnet wurde. Dann geht „Zurück"
// einen Schritt im Verlauf zurück; sonst (z. B. Spiel direkt geöffnet) wird ersetzt.
// So entstehen keine doppelten Einträge, und die Android-Zurück-Taste verhält sich normal.
let kamAusStart = false

export function merkeHerkunft(vorher: Route, jetzt: Route): void {
  kamAusStart = vorher.seite === 'start' && jetzt.seite === 'spiel'
}

export function zurueckZumStart(): void {
  if (kamAusStart) history.back()
  else location.replace('#/')
}
