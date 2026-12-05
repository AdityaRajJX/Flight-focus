import { useEffect, useMemo, useState } from 'react'
import {
  THEME_CYCLE_ORDER,
  THEME_STORAGE_KEY,
  type ThemePreference,
  readStoredThemePreference,
} from '../lib/theme'

export function useThemePreference() {
  const [themePreference, setThemePreference] = useState<ThemePreference>(readStoredThemePreference)
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )

  const effectiveTheme = useMemo<'light' | 'dark'>(() => {
    if (themePreference === 'system') return systemPrefersDark ? 'dark' : 'light'
    return themePreference
  }, [themePreference, systemPrefersDark])

  useEffect(() => {
    document.documentElement.dataset.theme = effectiveTheme
    document.documentElement.style.colorScheme = effectiveTheme
  }, [effectiveTheme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setSystemPrefersDark(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const setThemePreferencePersist = (next: ThemePreference) => {
    setThemePreference(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }

  const cycleTheme = () => {
    const i = THEME_CYCLE_ORDER.indexOf(themePreference)
    const next = THEME_CYCLE_ORDER[(i + 1) % THEME_CYCLE_ORDER.length]
    setThemePreferencePersist(next)
  }

  const themeCycleLabel =
    themePreference === 'system'
      ? 'Appearance: Auto (follow system)'
      : themePreference === 'light'
        ? 'Appearance: Light'
        : 'Appearance: Dark'

  return {
    themePreference,
    effectiveTheme,
    themeCycleLabel,
    cycleTheme,
  }
}
