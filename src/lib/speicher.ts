// Lokaler Speicher für alle Spiele: ein einfacher Schlüssel-Wert-Speicher auf IndexedDB.
// Eine Datenbank je App, benannt mit dem App-Präfix: Alle Seiten unter fgoos.github.io
// teilen sich den Browser-Speicher (siehe CLAUDE.md).
// Ohne Pakete; iOS-Eigenheiten sind abgefangen (Verbindung kann im Hintergrund wegbrechen,
// Öffnen kann hängen).
import { APP } from '../app-info'

export const DATENBANK = `${APP.speicherPraefix}daten`
const ABLAGE = 'eintraege'
const ZEITLIMIT_MS = 3000

let verbindung: Promise<IDBDatabase> | undefined

function oeffne(): Promise<IDBDatabase> {
  verbindung ??= new Promise<IDBDatabase>((ok, fehler) => {
    if (typeof indexedDB === 'undefined') return fehler(new Error('IndexedDB gibt es hier nicht'))
    const zeitlimit = setTimeout(() => fehler(new Error('IndexedDB antwortet nicht')), ZEITLIMIT_MS)
    const anfrage = indexedDB.open(DATENBANK, 1)
    anfrage.onupgradeneeded = () => anfrage.result.createObjectStore(ABLAGE)
    anfrage.onsuccess = () => {
      clearTimeout(zeitlimit)
      const db = anfrage.result
      // Schließt das System die Verbindung (iOS im Hintergrund) oder will eine neuere
      // App-Version die Datenbank umbauen: beim nächsten Zugriff neu öffnen.
      db.onclose = () => (verbindung = undefined)
      db.onversionchange = () => {
        db.close()
        verbindung = undefined
      }
      ok(db)
    }
    anfrage.onerror = () => {
      clearTimeout(zeitlimit)
      fehler(anfrage.error ?? new Error('IndexedDB ließ sich nicht öffnen'))
    }
  })
  verbindung.catch(() => (verbindung = undefined))
  return verbindung
}

/** Eine Transaktion; erfüllt erst, wenn sie abgeschlossen (geschrieben) ist. */
async function transaktion<T>(modus: IDBTransactionMode, aktion: (ablage: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await oeffne()
  return new Promise<T>((ok, fehler) => {
    const tx = db.transaction(ABLAGE, modus)
    const anfrage = aktion(tx.objectStore(ABLAGE))
    tx.oncomplete = () => ok(anfrage.result)
    tx.onerror = tx.onabort = () => fehler(tx.error ?? anfrage.error ?? new Error('Transaktion abgebrochen'))
  })
}

/** Ein Fehlschlag wird einmal mit frischer Verbindung wiederholt (iOS trennt sie gelegentlich). */
async function mitWiederholung<T>(versuch: () => Promise<T>): Promise<T> {
  try {
    return await versuch()
  } catch {
    verbindung = undefined
    return await versuch()
  }
}

/** Liest einen Wert; `undefined`, wenn es nichts gibt. */
export const lies = (schluessel: string) =>
  mitWiederholung(() => transaktion<unknown>('readonly', (ablage) => ablage.get(schluessel)))

/** Schreibt einen Wert; erfüllt, sobald er sicher gespeichert ist. */
export const schreibe = (schluessel: string, wert: unknown) =>
  mitWiederholung(() => transaktion('readwrite', (ablage) => ablage.put(wert, schluessel))).then(() => undefined)

let dauerhaftAngefragt = false
/**
 * Bittet den Browser, die Daten nicht bei Platzmangel zu löschen. Chrome entscheidet still
 * (bei installierten Apps meist ja), Safari ebenso; ein Fehlschlag ist harmlos.
 */
export function bitteUmDauerhaftenSpeicher() {
  if (dauerhaftAngefragt) return
  dauerhaftAngefragt = true
  navigator.storage?.persist?.().catch(() => {})
}
