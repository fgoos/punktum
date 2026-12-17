// Sichtbare Versionsnummer (DoD-Kriterium 4: Kommt ein Update an?).
// Version aus package.json, dazu der Commit, aus dem gebaut wurde.
export const VERSION = __APP_VERSION__
export const COMMIT = __APP_COMMIT__
export const versionText = `${VERSION} (${COMMIT})`
