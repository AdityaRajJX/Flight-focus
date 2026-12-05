import { useCallback, useEffect, useRef, useState } from 'react'
import type { FocusDurationId } from '../lib/focusDuration'
import {
  clearPersistedSession,
  persistSession,
  readPersistedSession,
  type PersistedSession,
} from '../lib/sessionStore'

export type FlightPhase = 'ready' | 'flying' | 'landed'

export type FlightRouteSnapshot = {
  fromCode: string
  toCode: string
  fromCountry: string
  toCountry: string
  durationId: FocusDurationId
}

type UseFlightSessionArgs = {
  onLanded?: () => void
  /** Called when a persisted flying session is restored on mount. */
  onRestoreRoute?: (route: FlightRouteSnapshot) => void
}

function computeProgress(endAt: number, durationSeconds: number, now = Date.now()): {
  remaining: number
  progress: number
} {
  const remaining = Math.max(0, Math.ceil((endAt - now) / 1000))
  const progress = Math.min(1, 1 - remaining / Math.max(1, durationSeconds))
  return { remaining, progress }
}

export function useFlightSession({ onLanded, onRestoreRoute }: UseFlightSessionArgs = {}) {
  const [phase, setPhase] = useState<FlightPhase>('ready')
  const [isPaused, setIsPaused] = useState(false)
  const [remainingSeconds, setRemainingSeconds] = useState(0)
  const [planeProgress, setPlaneProgress] = useState(0)
  const [restoredBanner, setRestoredBanner] = useState(false)

  const timerRef = useRef<number | null>(null)
  const endAtRef = useRef(0)
  const durationRef = useRef(1)
  const routeRef = useRef<FlightRouteSnapshot | null>(null)
  const onLandedRef = useRef(onLanded)
  const onRestoreRouteRef = useRef(onRestoreRoute)
  onLandedRef.current = onLanded
  onRestoreRouteRef.current = onRestoreRoute

  const isFlying = phase === 'flying'

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const syncFromClock = useCallback(() => {
    if (phase !== 'flying' || isPaused) return
    const { remaining, progress } = computeProgress(endAtRef.current, durationRef.current)
    setRemainingSeconds(remaining)
    setPlaneProgress(progress)
    if (remaining <= 0) {
      clearTimer()
      clearPersistedSession()
      setIsPaused(false)
      setPlaneProgress(1)
      setPhase('landed')
      onLandedRef.current?.()
    }
  }, [phase, isPaused])

  const persistCurrent = useCallback(() => {
    if (phase !== 'flying' || !routeRef.current) {
      clearPersistedSession()
      return
    }
    const { remaining } = computeProgress(endAtRef.current, durationRef.current)
    const payload: PersistedSession = {
      version: 1,
      phase: 'flying',
      isPaused,
      endAt: isPaused ? Date.now() + remainingSeconds * 1000 : endAtRef.current,
      durationSeconds: durationRef.current,
      remainingSeconds: isPaused ? remainingSeconds : remaining,
      fromCode: routeRef.current.fromCode,
      toCode: routeRef.current.toCode,
      fromCountry: routeRef.current.fromCountry,
      toCountry: routeRef.current.toCountry,
      durationId: routeRef.current.durationId,
      savedAt: Date.now(),
    }
    persistSession(payload)
  }, [phase, isPaused, remainingSeconds])

  // Restore soft session once on mount.
  useEffect(() => {
    const saved = readPersistedSession()
    if (!saved) return
    if (saved.fromCode === saved.toCode || saved.durationSeconds <= 0) {
      clearPersistedSession()
      return
    }

    routeRef.current = {
      fromCode: saved.fromCode,
      toCode: saved.toCode,
      fromCountry: saved.fromCountry,
      toCountry: saved.toCountry,
      durationId: saved.durationId,
    }
    onRestoreRouteRef.current?.(routeRef.current)

    durationRef.current = saved.durationSeconds

    if (saved.isPaused) {
      const remaining = Math.max(0, saved.remainingSeconds)
      if (remaining <= 0) {
        clearPersistedSession()
        setPlaneProgress(1)
        setRemainingSeconds(0)
        setPhase('landed')
        setRestoredBanner(true)
        onLandedRef.current?.()
        return
      }
      endAtRef.current = Date.now() + remaining * 1000
      setRemainingSeconds(remaining)
      setPlaneProgress(Math.min(1, 1 - remaining / Math.max(1, saved.durationSeconds)))
      setIsPaused(true)
      setPhase('flying')
      setRestoredBanner(true)
      return
    }

    const { remaining, progress } = computeProgress(saved.endAt, saved.durationSeconds)
    endAtRef.current = saved.endAt
    if (remaining <= 0) {
      clearPersistedSession()
      setPlaneProgress(1)
      setRemainingSeconds(0)
      setPhase('landed')
      setRestoredBanner(true)
      onLandedRef.current?.()
      return
    }

    setRemainingSeconds(remaining)
    setPlaneProgress(progress)
    setIsPaused(false)
    setPhase('flying')
    setRestoredBanner(true)
  }, [])

  useEffect(() => {
    if (!isFlying || isPaused) return

    clearTimer()
    syncFromClock()
    timerRef.current = window.setInterval(() => {
      syncFromClock()
    }, 250)

    return clearTimer
  }, [isFlying, isPaused, syncFromClock])

  // Persist while flying; clear otherwise.
  useEffect(() => {
    if (phase === 'flying') {
      persistCurrent()
      return
    }
    if (phase === 'ready' || phase === 'landed') {
      clearPersistedSession()
    }
  }, [phase, isPaused, remainingSeconds, persistCurrent])

  useEffect(() => {
    if (phase !== 'flying') return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      persistCurrent()
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [phase, persistCurrent])

  // Tab visibility: re-sync wall clock when returning (handles background throttling).
  useEffect(() => {
    if (phase !== 'flying') return
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        if (isPaused) {
          // Keep paused remaining stable; refresh endAt baseline for a clean resume later.
          endAtRef.current = Date.now() + remainingSeconds * 1000
        } else {
          syncFromClock()
        }
      } else {
        persistCurrent()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [phase, isPaused, remainingSeconds, syncFromClock, persistCurrent])

  const beginFlight = (focusSeconds: number, route: FlightRouteSnapshot) => {
    if (focusSeconds <= 0) return
    routeRef.current = route
    durationRef.current = focusSeconds
    endAtRef.current = Date.now() + focusSeconds * 1000
    setRemainingSeconds(focusSeconds)
    setPlaneProgress(0)
    setIsPaused(false)
    setRestoredBanner(false)
    setPhase('flying')
  }

  const pauseFlight = () => {
    if (phase !== 'flying' || isPaused) return
    const { remaining, progress } = computeProgress(endAtRef.current, durationRef.current)
    if (remaining <= 0) {
      clearTimer()
      clearPersistedSession()
      setRemainingSeconds(0)
      setPlaneProgress(1)
      setIsPaused(false)
      setPhase('landed')
      onLandedRef.current?.()
      return
    }
    setRemainingSeconds(remaining)
    setPlaneProgress(progress)
    setIsPaused(true)
  }

  const resumeFlight = () => {
    if (phase !== 'flying' || !isPaused) return
    if (remainingSeconds <= 0) {
      clearPersistedSession()
      setPlaneProgress(1)
      setIsPaused(false)
      setPhase('landed')
      onLandedRef.current?.()
      return
    }
    endAtRef.current = Date.now() + remainingSeconds * 1000
    setIsPaused(false)
  }

  const stopSession = () => {
    clearTimer()
    clearPersistedSession()
    routeRef.current = null
    setPhase('ready')
    setIsPaused(false)
    setPlaneProgress(0)
    setRemainingSeconds(0)
    setRestoredBanner(false)
  }

  const clearLanded = () => {
    clearPersistedSession()
    setPhase('ready')
    setIsPaused(false)
    setPlaneProgress(0)
    setRemainingSeconds(0)
    setRestoredBanner(false)
  }

  const dismissRestoredBanner = () => setRestoredBanner(false)

  return {
    phase,
    isFlying,
    isPaused,
    remainingSeconds,
    planeProgress,
    restoredBanner,
    beginFlight,
    pauseFlight,
    resumeFlight,
    stopSession,
    clearLanded,
    dismissRestoredBanner,
  }
}
