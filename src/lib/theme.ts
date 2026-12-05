export const THEME_STORAGE_KEY = 'flight-focus-theme'
export const CABIN_VOLUME_KEY = 'flight-focus-cabin-volume'
export const MAX_CABIN_GAIN = 0.18

export type ThemePreference = 'system' | 'light' | 'dark'

export const THEME_CYCLE_ORDER: ThemePreference[] = ['system', 'light', 'dark']

export function readStoredCabinVolume(): number {
  try {
    const raw = localStorage.getItem(CABIN_VOLUME_KEY)
    if (raw === null) return 70
    const n = Number.parseInt(raw, 10)
    if (Number.isFinite(n) && n >= 0 && n <= 100) return n
  } catch {
    /* ignore */
  }
  return 70
}

export function readStoredThemePreference(): ThemePreference {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY)
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw
  } catch {
    /* ignore */
  }
  return 'system'
}
