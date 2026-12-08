/** Focus session length — presets stay short; route option uses real block time. */

export const FOCUS_DURATION_KEY = 'flight-focus-duration'

export type FocusDurationId = '25' | '50' | '90' | 'route'

export type FocusDurationOption = {
  id: FocusDurationId
  label: string
  hint: string
}

export const FOCUS_DURATION_OPTIONS: FocusDurationOption[] = [
  { id: '25', label: '25m', hint: 'Short hop' },
  { id: '50', label: '50m', hint: 'Standard' },
  { id: '90', label: '90m', hint: 'Long haul' },
  { id: 'route', label: 'Route', hint: 'Actual flight time' },
]

const PRESET_SECONDS: Record<Exclude<FocusDurationId, 'route'>, number> = {
  '25': 25 * 60,
  '50': 50 * 60,
  '90': 90 * 60,
}

/** Route option runs the full estimated block time (no 20–90m focus clamp). */
export function routeActualFocusSeconds(realFlightSeconds: number): number {
  if (!realFlightSeconds || realFlightSeconds <= 0) return 0
  return Math.max(0, Math.round(realFlightSeconds))
}

export function resolveFocusSeconds(
  durationId: FocusDurationId,
  realFlightSeconds: number,
): number {
  if (durationId === 'route') return routeActualFocusSeconds(realFlightSeconds)
  return PRESET_SECONDS[durationId]
}

export function readStoredFocusDuration(): FocusDurationId {
  try {
    const raw = localStorage.getItem(FOCUS_DURATION_KEY)
    if (raw === '25' || raw === '50' || raw === '90' || raw === 'route') return raw
  } catch {
    /* ignore */
  }
  return '50'
}

export function persistFocusDuration(id: FocusDurationId): void {
  try {
    localStorage.setItem(FOCUS_DURATION_KEY, id)
  } catch {
    /* ignore */
  }
}

/** Format a duration as `25m` or `7h 30m` for chips and summaries. */
export function formatFocusMinutes(totalSeconds: number): string {
  const mins = Math.max(0, Math.round(totalSeconds / 60))
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m ? `${h}h ${m}m` : `${h}h`
}
