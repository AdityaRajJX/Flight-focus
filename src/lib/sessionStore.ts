import type { FocusDurationId } from './focusDuration'

export const SESSION_STORAGE_KEY = 'flight-focus-session-v1'
export const ROUTE_PREFS_KEY = 'flight-focus-route-prefs'
export const RECENT_AIRPORTS_KEY = 'flight-focus-recent-airports'
export const FAVORITE_AIRPORTS_KEY = 'flight-focus-favorite-airports'

export type PersistedSession = {
  version: 1
  phase: 'flying'
  isPaused: boolean
  endAt: number
  durationSeconds: number
  remainingSeconds: number
  fromCode: string
  toCode: string
  fromCountry: string
  toCountry: string
  durationId: FocusDurationId
  savedAt: number
}

export type RoutePrefs = {
  fromCountry: string
  toCountry: string
  fromAirportCode: string
  toAirportCode: string
}

const MAX_RECENTS = 8
const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore quota / private mode */
  }
}

export function readRoutePrefs(): RoutePrefs | null {
  const raw = readJson<Partial<RoutePrefs>>(ROUTE_PREFS_KEY)
  if (!raw?.fromCountry || !raw?.toCountry || !raw?.fromAirportCode || !raw?.toAirportCode) {
    return null
  }
  return {
    fromCountry: raw.fromCountry,
    toCountry: raw.toCountry,
    fromAirportCode: raw.fromAirportCode,
    toAirportCode: raw.toAirportCode,
  }
}

export function persistRoutePrefs(prefs: RoutePrefs): void {
  writeJson(ROUTE_PREFS_KEY, prefs)
}

export function readRecentAirportCodes(): string[] {
  const raw = readJson<string[]>(RECENT_AIRPORTS_KEY)
  if (!Array.isArray(raw)) return []
  return raw.filter((code) => typeof code === 'string').slice(0, MAX_RECENTS)
}

export function pushRecentAirport(code: string): string[] {
  const next = [code, ...readRecentAirportCodes().filter((c) => c !== code)].slice(0, MAX_RECENTS)
  writeJson(RECENT_AIRPORTS_KEY, next)
  return next
}

export function readFavoriteAirportCodes(): string[] {
  const raw = readJson<string[]>(FAVORITE_AIRPORTS_KEY)
  if (!Array.isArray(raw)) return []
  return raw.filter((code) => typeof code === 'string')
}

export function toggleFavoriteAirport(code: string): string[] {
  const current = readFavoriteAirportCodes()
  const next = current.includes(code) ? current.filter((c) => c !== code) : [...current, code]
  writeJson(FAVORITE_AIRPORTS_KEY, next)
  return next
}

export function readPersistedSession(): PersistedSession | null {
  const raw = readJson<PersistedSession>(SESSION_STORAGE_KEY)
  if (!raw || raw.version !== 1 || raw.phase !== 'flying') return null
  if (!raw.fromCode || !raw.toCode || !raw.endAt || !raw.durationSeconds) return null
  if (Date.now() - (raw.savedAt || 0) > SESSION_MAX_AGE_MS) {
    clearPersistedSession()
    return null
  }
  return raw
}

export function persistSession(session: PersistedSession): void {
  writeJson(SESSION_STORAGE_KEY, { ...session, savedAt: Date.now() })
}

export function clearPersistedSession(): void {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY)
  } catch {
    /* ignore */
  }
}
