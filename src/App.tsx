import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { StatusBar, Style } from '@capacitor/status-bar'
import {
  AIRPORT_COUNTRIES,
  AIRPORTS,
  airportsForCountry,
  findAirport,
  type Airport,
} from './data/airports'
import { FlightPanel } from './components/FlightPanel'
import { NavChrome } from './components/NavChrome'

const FocusGlobe = lazy(() =>
  import('./components/FocusGlobe').then((mod) => ({ default: mod.FocusGlobe })),
)
import { useCabinAudio } from './hooks/useCabinAudio'
import { useFlightSession } from './hooks/useFlightSession'
import { useThemePreference } from './hooks/useThemePreference'
import { COPY } from './lib/copy'
import {
  formatFocusMinutes,
  persistFocusDuration,
  readStoredFocusDuration,
  resolveFocusSeconds,
  type FocusDurationId,
} from './lib/focusDuration'
import { estimateBlockSeconds, formatClock, haversineKm } from './lib/geo'
import {
  persistRoutePrefs,
  pushRecentAirport,
  readFavoriteAirportCodes,
  readRecentAirportCodes,
  readRoutePrefs,
  toggleFavoriteAirport,
} from './lib/sessionStore'
import { pushRecentRoute, readRecentRoutes, type RecentRoute } from './lib/recentRoutes'
import './App.css'

const savedRoute = readRoutePrefs()

function App() {
  const countries = AIRPORT_COUNTRIES
  const [fromCountry, setFromCountry] = useState(savedRoute?.fromCountry ?? 'United States')
  const [toCountry, setToCountry] = useState(savedRoute?.toCountry ?? 'United Kingdom')
  const [fromAirportCode, setFromAirportCode] = useState(savedRoute?.fromAirportCode ?? 'KIAD')
  const [toAirportCode, setToAirportCode] = useState(savedRoute?.toAirportCode ?? 'EGLL')
  const [durationId, setDurationId] = useState<FocusDurationId>(readStoredFocusDuration)
  const [recentCodes, setRecentCodes] = useState(readRecentAirportCodes)
  const [favoriteCodes, setFavoriteCodes] = useState(readFavoriteAirportCodes)
  const [recentRoutes, setRecentRoutes] = useState(readRecentRoutes)
  const [volumePopoverOpen, setVolumePopoverOpen] = useState(false)
  const volumeWrapRef = useRef<HTMLDivElement | null>(null)
  const theme = useThemePreference()

  const cabin = useCabinAudio()
  const session = useFlightSession({
    onLanded: () => {
      void cabin.playLandedChime()
    },
    onRestoreRoute: (route) => {
      setFromCountry(route.fromCountry)
      setToCountry(route.toCountry)
      setFromAirportCode(route.fromCode)
      setToAirportCode(route.toCode)
      setDurationId(route.durationId)
    },
  })

  const { effectiveTheme, themePreference, themeCycleLabel, cycleTheme } = theme

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return
    const dark = effectiveTheme === 'dark'
    void StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(() => {})
    void StatusBar.setBackgroundColor({ color: dark ? '#0b1118' : '#b8c6d4' }).catch(() => {})
  }, [effectiveTheme])

  const fromOptions = useMemo(() => airportsForCountry(fromCountry), [fromCountry])
  const toOptions = useMemo(() => airportsForCountry(toCountry), [toCountry])

  const fromAirport = findAirport(fromAirportCode) ?? AIRPORTS.find((a) => a.code === fromAirportCode)
  const toAirport = findAirport(toAirportCode) ?? AIRPORTS.find((a) => a.code === toAirportCode)

  const distanceKm = useMemo(() => {
    if (!fromAirport || !toAirport) return 0
    return haversineKm(fromAirport, toAirport)
  }, [fromAirport, toAirport])

  const realFlightSeconds = useMemo(() => {
    if (!fromAirport || !toAirport || fromAirport.code === toAirport.code) return 0
    return estimateBlockSeconds(fromAirport, toAirport)
  }, [fromAirport, toAirport])

  const focusSeconds = useMemo(
    () => resolveFocusSeconds(durationId, realFlightSeconds),
    [durationId, realFlightSeconds],
  )

  const sameAirport = Boolean(fromAirport && toAirport && fromAirport.code === toAirport.code)
  const canFly = Boolean(
    fromAirport && toAirport && !sameAirport && focusSeconds > 0 && session.phase === 'ready',
  )
  const routeLocked = session.isFlying || session.phase === 'landed'

  useEffect(() => {
    const base = 'Flight Focus'
    if (session.phase === 'landed') {
      document.title = `Landed · ${base}`
    } else if (session.isFlying) {
      document.title = `${session.isPaused ? 'Paused ' : ''}${formatClock(session.remainingSeconds)} · ${base}`
    } else {
      document.title = base
    }
  }, [session.phase, session.isFlying, session.isPaused, session.remainingSeconds])

  useEffect(() => {
    persistRoutePrefs({
      fromCountry,
      toCountry,
      fromAirportCode,
      toAirportCode,
    })
  }, [fromCountry, toCountry, fromAirportCode, toAirportCode])

  useEffect(() => {
    if (!volumePopoverOpen) return
    const onDocDown = (event: MouseEvent) => {
      if (volumeWrapRef.current && !volumeWrapRef.current.contains(event.target as Node)) {
        setVolumePopoverOpen(false)
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setVolumePopoverOpen(false)
    }
    document.addEventListener('mousedown', onDocDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [volumePopoverOpen])

  useEffect(() => {
    if (!fromOptions.find((airport) => airport.code === fromAirportCode)) {
      setFromAirportCode(fromOptions[0]?.code ?? '')
    }
  }, [fromCountry, fromOptions, fromAirportCode])

  useEffect(() => {
    if (!toOptions.find((airport) => airport.code === toAirportCode)) {
      setToAirportCode(toOptions[0]?.code ?? '')
    }
  }, [toCountry, toOptions, toAirportCode])

  const flightControlsRef = useRef({
    isPaused: session.isPaused,
    pauseFlight: session.pauseFlight,
    resumeFlight: session.resumeFlight,
  })
  flightControlsRef.current = {
    isPaused: session.isPaused,
    pauseFlight: session.pauseFlight,
    resumeFlight: session.resumeFlight,
  }

  useEffect(() => {
    if (session.phase !== 'flying') return
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return
      }
      if (event.code === 'Space' || event.key === ' ') {
        event.preventDefault()
        const controls = flightControlsRef.current
        if (controls.isPaused) controls.resumeFlight()
        else controls.pauseFlight()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [session.phase])

  const chooseDuration = (id: FocusDurationId) => {
    if (routeLocked) return
    setDurationId(id)
    persistFocusDuration(id)
  }

  const handleAirportPick = (side: 'from' | 'to', code: string) => {
    if (side === 'from') setFromAirportCode(code)
    else setToAirportCode(code)
    setRecentCodes(pushRecentAirport(code))
  }

  const handleGlobalPick = (airport: Airport, side: 'from' | 'to') => {
    if (side === 'from') {
      setFromCountry(airport.country)
      setFromAirportCode(airport.code)
    } else {
      setToCountry(airport.country)
      setToAirportCode(airport.code)
    }
    setRecentCodes(pushRecentAirport(airport.code))
  }

  const handleToggleFavorite = (code: string) => {
    setFavoriteCodes(toggleFavoriteAirport(code))
  }

  const handleApplyRecentRoute = (route: RecentRoute) => {
    setFromCountry(route.fromCountry)
    setToCountry(route.toCountry)
    setFromAirportCode(route.fromCode)
    setToAirportCode(route.toCode)
    setDurationId(route.durationId)
    persistFocusDuration(route.durationId)
  }

  const handleFly = () => {
    if (!canFly || !fromAirport || !toAirport) return
    setRecentCodes(pushRecentAirport(fromAirport.code))
    setRecentCodes(pushRecentAirport(toAirport.code))
    setRecentRoutes(
      pushRecentRoute({
        fromCode: fromAirport.code,
        toCode: toAirport.code,
        fromCountry,
        toCountry,
        durationId,
        label: `${fromAirport.city} → ${toAirport.city}`,
      }),
    )
    session.beginFlight(focusSeconds, {
      fromCode: fromAirport.code,
      toCode: toAirport.code,
      fromCountry,
      toCountry,
      durationId,
    })
  }

  const phaseCopy =
    session.phase === 'landed'
      ? COPY.phaseLanded
      : !session.isFlying
        ? COPY.phaseReady
        : session.isPaused
          ? COPY.phasePaused
          : COPY.phaseFlying

  const statusAnnouncement =
    session.phase === 'landed'
      ? 'Landed. Focus session complete.'
      : session.isFlying
        ? session.isPaused
          ? 'Flight paused.'
          : 'Flight in progress.'
        : ''

  const focusDisplaySeconds =
    session.phase === 'landed'
      ? 0
      : session.isFlying
        ? session.remainingSeconds
        : focusSeconds

  return (
    <div className="app-shell">
      <a className="skip-link" href="#flight-controls">
        {COPY.skipToControls}
      </a>

      <div className="atmosphere" aria-hidden="true">
        <div className="atmosphere-wash" />
        <div className="atmosphere-vignette" />
        <div className="atmosphere-grain" />
      </div>

      <NavChrome
        themePreference={themePreference}
        themeCycleLabel={themeCycleLabel}
        onCycleTheme={cycleTheme}
        isCabinNoiseOn={cabin.isCabinNoiseOn}
        onToggleCabin={cabin.isCabinNoiseOn ? cabin.stopCabinNoise : () => void cabin.startCabinNoise()}
        cabinVolume={cabin.cabinVolume}
        onCabinVolume={cabin.setCabinVolumePersist}
        volumePopoverOpen={volumePopoverOpen}
        onVolumePopoverOpenChange={setVolumePopoverOpen}
        volumeWrapRef={volumeWrapRef}
      />

      <div className="map-layer" aria-hidden="true">
        <Suspense fallback={<div className="globe-fallback" />}>
          <FocusGlobe
            fromAirport={fromAirport}
            toAirport={toAirport}
            planeProgress={session.planeProgress}
            theme={effectiveTheme}
            phase={session.phase}
            isPaused={session.isPaused}
          />
        </Suspense>
      </div>

      <p className="sr-only" aria-live="polite">
        {fromAirport && toAirport && !sameAirport
          ? `Route ${fromAirport.city} ${fromAirport.code} to ${toAirport.city} ${toAirport.code}, ${Math.round(distanceKm).toLocaleString()} kilometers, cruise ${formatClock(realFlightSeconds)}, focus ${formatFocusMinutes(focusSeconds)}.`
          : sameAirport
            ? 'Choose two different airports to chart a route.'
            : 'Select departure and arrival airports.'}
      </p>

      <div
        className={`center-stack ${session.isFlying ? 'center-stack--flight' : ''}`}
        id="flight-controls"
      >
        <FlightPanel
          phase={session.phase}
          isFlying={session.isFlying}
          isPaused={session.isPaused}
          restoredBanner={session.restoredBanner}
          countries={countries}
          fromCountry={fromCountry}
          toCountry={toCountry}
          fromAirportCode={fromAirportCode}
          toAirportCode={toAirportCode}
          fromOptions={fromOptions}
          toOptions={toOptions}
          fromAirport={fromAirport}
          toAirport={toAirport}
          recentCodes={recentCodes}
          favoriteCodes={favoriteCodes}
          recentRoutes={recentRoutes}
          durationId={durationId}
          distanceKm={distanceKm}
          realFlightSeconds={realFlightSeconds}
          focusSeconds={focusSeconds}
          focusDisplaySeconds={focusDisplaySeconds}
          sameAirport={sameAirport}
          canFly={canFly}
          routeLocked={routeLocked}
          phaseCopy={phaseCopy}
          onDismissRestored={session.dismissRestoredBanner}
          onFromCountry={setFromCountry}
          onToCountry={setToCountry}
          onFromAirport={(code) => handleAirportPick('from', code)}
          onToAirport={(code) => handleAirportPick('to', code)}
          onToggleFavorite={handleToggleFavorite}
          onGlobalPick={handleGlobalPick}
          onApplyRecentRoute={handleApplyRecentRoute}
          onSwap={() => {
            setFromCountry(toCountry)
            setToCountry(fromCountry)
            setFromAirportCode(toAirportCode)
            setToAirportCode(fromAirportCode)
          }}
          onChooseDuration={chooseDuration}
          onFly={handleFly}
          onPause={session.pauseFlight}
          onResume={session.resumeFlight}
          onStop={session.stopSession}
          onClearLanded={session.clearLanded}
        />
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {statusAnnouncement}
        </div>
      </div>
    </div>
  )
}

export default App
