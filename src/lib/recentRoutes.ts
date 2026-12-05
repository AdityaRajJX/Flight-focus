import type { FocusDurationId } from './focusDuration'

export const RECENT_ROUTES_KEY = 'flight-focus-recent-routes'

export type RecentRoute = {
  fromCode: string
  toCode: string
  fromCountry: string
  toCountry: string
  durationId: FocusDurationId
  label: string
  savedAt: number
}

const MAX_ROUTES = 6

function readRaw(): RecentRoute[] {
  try {
    const raw = localStorage.getItem(RECENT_ROUTES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as RecentRoute[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (row) =>
        row &&
        typeof row.fromCode === 'string' &&
        typeof row.toCode === 'string' &&
        row.fromCode !== row.toCode,
    )
  } catch {
    return []
  }
}

export function readRecentRoutes(): RecentRoute[] {
  return readRaw().slice(0, MAX_ROUTES)
}

export function pushRecentRoute(route: Omit<RecentRoute, 'savedAt'>): RecentRoute[] {
  const next: RecentRoute[] = [
    { ...route, savedAt: Date.now() },
    ...readRaw().filter(
      (row) => !(row.fromCode === route.fromCode && row.toCode === route.toCode),
    ),
  ].slice(0, MAX_ROUTES)
  try {
    localStorage.setItem(RECENT_ROUTES_KEY, JSON.stringify(next))
  } catch {
    /* ignore */
  }
  return next
}
