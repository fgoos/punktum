// Adressen innerhalb der App (Hash-Routing: funktioniert auf GitHub Pages ohne Server-Regeln
// und lässt die Android-Zurück-Taste zum Startmenü statt aus der App führen).

export type Route = { seite: 'start' } | { seite: 'spiel'; spielId: string }

/** "#/k" → Spiel k. Alles andere → Startmenü. */
export function leseRoute(hash: string): Route {
  const treffer = /^#\/([a-z0-9-]+)\/?$/.exec(hash)
  return treffer ? { seite: 'spiel', spielId: treffer[1] } : { seite: 'start' }
}

export const spielLink = (id: string) => `#/${id}`
