import { useEffect, useState } from 'react'
import type { Airport } from '../data/airports'
import type { FocusDurationId } from '../lib/focusDuration'
import { FOCUS_DURATION_OPTIONS, formatFocusMinutes, resolveFocusSeconds } from '../lib/focusDuration'
import { COPY } from '../lib/copy'
import { formatClock } from '../lib/geo'
import type { RecentRoute } from '../lib/recentRoutes'
import type { FlightPhase } from '../hooks/useFlightSession'
import { AirportField } from './AirportField'
import { GlobalAirportFinder } from './GlobalAirportFinder'

type FlightPanelProps = {
  phase: FlightPhase
  isFlying: boolean
  isPaused: boolean
  restoredBanner: boolean
  countries: string[]
  fromCountry: string
  toCountry: string
  fromAirportCode: string
  toAirportCode: string
  fromOptions: Airport[]
  toOptions: Airport[]
  fromAirport: Airport | undefined
  toAirport: Airport | undefined
  recentCodes: string[]
  favoriteCodes: string[]
  recentRoutes: RecentRoute[]
  durationId: FocusDurationId
  distanceKm: number
  realFlightSeconds: number
  focusSeconds: number
  focusDisplaySeconds: number
  sameAirport: boolean
  canFly: boolean
  routeLocked: boolean
  phaseCopy: string
  onDismissRestored: () => void
  onFromCountry: (country: string) => void
  onToCountry: (country: string) => void
  onFromAirport: (code: string) => void
  onToAirport: (code: string) => void
  onToggleFavorite: (code: string) => void
  onGlobalPick: (airport: Airport, side: 'from' | 'to') => void
  onApplyRecentRoute: (route: RecentRoute) => void
  onSwap: () => void
  onChooseDuration: (id: FocusDurationId) => void
  onFly: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
  onClearLanded: () => void
}

export function FlightPanel({
  phase,
  isFlying,
  isPaused,
  restoredBanner,
  countries,
  fromCountry,
  toCountry,
  fromAirportCode,
  toAirportCode,
  fromOptions,
  toOptions,
  fromAirport,
  toAirport,
  recentCodes,
  favoriteCodes,
  recentRoutes,
  durationId,
  distanceKm,
  realFlightSeconds,
  focusSeconds,
  focusDisplaySeconds,
  sameAirport,
  canFly,
  routeLocked,
  phaseCopy,
  onDismissRestored,
  onFromCountry,
  onToCountry,
  onFromAirport,
  onToAirport,
  onToggleFavorite,
  onGlobalPick,
  onApplyRecentRoute,
  onSwap,
  onChooseDuration,
  onFly,
  onPause,
  onResume,
  onStop,
  onClearLanded,
}: FlightPanelProps) {
  // Flying defaults to a minimised chrome so the globe journey stays primary.
  const [flightExpanded, setFlightExpanded] = useState(false)

  useEffect(() => {
    if (isFlying) setFlightExpanded(false)
  }, [isFlying])

  useEffect(() => {
    if (!isFlying || !flightExpanded) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFlightExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isFlying, flightExpanded])

  const routeLabel =
    fromAirport && toAirport ? `${fromAirport.city} → ${toAirport.city}` : 'In flight'

  if (phase === 'landed') {
    return (
      <section className="control-panel glass-enter control-panel--landed" aria-label="Flight focus controls">
        <div className="sheet-handle" aria-hidden="true" />
        {restoredBanner ? (
          <div className="session-banner" role="status">
            <span>{COPY.restoredLanded}</span>
            <button type="button" className="session-banner-dismiss" onClick={onDismissRestored}>
              {COPY.dismiss}
            </button>
          </div>
        ) : null}
        <div className="landed-beat" role="status">
          <p className="landed-kicker">{COPY.arrived}</p>
          <p className="landed-summary">{routeLabel === 'In flight' ? 'Focus session complete' : routeLabel}</p>
          <p className="landed-meta">
            {Math.round(distanceKm).toLocaleString()} km · cruise {formatClock(realFlightSeconds)} ·
            focused {formatFocusMinutes(focusSeconds)}
          </p>
          <button className="fly-btn" type="button" onClick={onClearLanded} autoFocus>
            {COPY.newFlight}
          </button>
        </div>
      </section>
    )
  }

  if (isFlying) {
    return (
      <section
        className={`control-panel glass-enter control-panel--flight ${
          flightExpanded ? 'control-panel--flight-expanded' : 'control-panel--flight-minimised'
        } ${isPaused ? 'control-panel--paused' : ''}`}
        aria-label="Flight focus controls"
      >
        <div className="sheet-handle" aria-hidden="true" />
        {restoredBanner ? (
          <div className="session-banner" role="status">
            <span>{isPaused ? COPY.restoredPaused : COPY.restoredActive}</span>
            <button type="button" className="session-banner-dismiss" onClick={onDismissRestored}>
              {COPY.dismiss}
            </button>
          </div>
        ) : null}

        <div className="flight-mini" role="group" aria-label={`${routeLabel}, ${formatClock(focusDisplaySeconds)} remaining`}>
          <div className="flight-mini-copy">
            <p className="flight-mini-kicker">{isPaused ? 'Holding' : 'In flight'}</p>
            <p className="flight-mini-route">{routeLabel}</p>
          </div>
          <div className="flight-mini-timer" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Focus remaining </span>
            {formatClock(focusDisplaySeconds)}
          </div>
          <div className="flight-mini-actions">
            <button
              className="secondary-btn secondary-btn--compact"
              type="button"
              onClick={isPaused ? onResume : onPause}
              aria-keyshortcuts="Space"
              title="Space"
            >
              {isPaused ? COPY.resume : COPY.pause}
            </button>
            <button className="stop-btn stop-btn--compact" type="button" onClick={onStop}>
              {COPY.stop}
            </button>
            <button
              type="button"
              className="flight-expand-btn"
              aria-expanded={flightExpanded}
              aria-controls="flight-expanded-body"
              onClick={() => setFlightExpanded((open) => !open)}
            >
              {flightExpanded ? COPY.collapseControls : COPY.expandControls}
            </button>
          </div>
          <div
            className={`flight-progress ${isPaused ? 'flight-progress--paused' : ''}`}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={
              focusSeconds > 0
                ? Math.round(((focusSeconds - focusDisplaySeconds) / focusSeconds) * 100)
                : 0
            }
            aria-label="Focus session progress"
          >
            <div
              className="flight-progress-fill"
              style={{
                width: `${
                  focusSeconds > 0
                    ? Math.min(100, Math.max(0, ((focusSeconds - focusDisplaySeconds) / focusSeconds) * 100))
                    : 0
                }%`,
              }}
            />
          </div>
        </div>

        {flightExpanded ? (
          <div className="flight-expanded-body" id="flight-expanded-body">
            <div
              className={`stats stats--active ${isPaused ? 'stats--paused' : ''}`}
            >
              <div className="stat">
                <span className="stat-label">{COPY.distance}</span>
                <span className="stat-value">{Math.round(distanceKm).toLocaleString()} km</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat">
                <span className="stat-label">{COPY.cruise}</span>
                <span className="stat-value">{formatClock(realFlightSeconds)}</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat stat-timer">
                <span className="stat-label">{COPY.focus}</span>
                <span className="stat-value timer-digits">{formatClock(focusDisplaySeconds)}</span>
              </div>
            </div>
            <p className="phase-line">{phaseCopy}</p>
          </div>
        ) : (
          <p className="flight-mini-hint">
            {isPaused ? COPY.phasePaused : COPY.phaseFlyingShort}
          </p>
        )}
      </section>
    )
  }

  return (
    <section className="control-panel glass-enter" aria-label="Flight focus controls">
      <div className="sheet-handle" aria-hidden="true" />
      {restoredBanner ? (
        <div className="session-banner" role="status">
          <span>{COPY.restoredActive}</span>
          <button type="button" className="session-banner-dismiss" onClick={onDismissRestored}>
            {COPY.dismiss}
          </button>
        </div>
      ) : null}

      <header className="panel-intro">
        <h1 className="panel-title">{COPY.panelTitle}</h1>
        <p className="panel-lede">{COPY.panelLede}</p>
      </header>

      <GlobalAirportFinder
        disabled={routeLocked}
        recentCodes={recentCodes}
        favoriteCodes={favoriteCodes}
        onPick={onGlobalPick}
      />

      {recentRoutes.length > 0 ? (
        <div className="recent-routes" aria-label={COPY.recentRoutes}>
          <span className="field-label">{COPY.recentRoutes}</span>
          <div className="recent-routes-list">
            {recentRoutes.map((route) => (
              <button
                key={`${route.fromCode}-${route.toCode}-${route.savedAt}`}
                type="button"
                className="recent-route-chip"
                onClick={() => onApplyRecentRoute(route)}
              >
                <span className="recent-route-label">{route.label}</span>
                <span className="recent-route-use">{COPY.useRoute}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="route-grid">
        <AirportField
          legend="From"
          countries={countries}
          country={fromCountry}
          airportCode={fromAirportCode}
          airports={fromOptions}
          disabled={routeLocked}
          recentCodes={recentCodes}
          favoriteCodes={favoriteCodes}
          onCountryChange={onFromCountry}
          onAirportChange={onFromAirport}
          onToggleFavorite={onToggleFavorite}
        />
        <div className="route-swap-row">
          <button
            type="button"
            className="route-swap-btn"
            disabled={routeLocked}
            aria-label="Swap departure and arrival"
            title="Swap airports"
            onClick={onSwap}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M7 7h11M18 7l-3-3M18 7l-3 3M17 17H6M6 17l3-3M6 17l3 3"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="route-swap-label">Swap</span>
          </button>
        </div>
        <AirportField
          legend="To"
          countries={countries}
          country={toCountry}
          airportCode={toAirportCode}
          airports={toOptions}
          disabled={routeLocked}
          recentCodes={recentCodes}
          favoriteCodes={favoriteCodes}
          onCountryChange={onToCountry}
          onAirportChange={onToAirport}
          onToggleFavorite={onToggleFavorite}
        />
      </div>

      <div className="duration-block">
        <span className="field-label" id="focus-duration-label">
          {COPY.focusLength}
        </span>
        <div
          className="duration-presets"
          role="radiogroup"
          aria-labelledby="focus-duration-label"
          onKeyDown={(event) => {
            if (routeLocked) return
            const ids = FOCUS_DURATION_OPTIONS.map((o) => o.id)
            const index = ids.indexOf(durationId)
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault()
              onChooseDuration(ids[(index + 1) % ids.length])
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault()
              onChooseDuration(ids[(index - 1 + ids.length) % ids.length])
            } else if (event.key === 'Home') {
              event.preventDefault()
              onChooseDuration(ids[0])
            } else if (event.key === 'End') {
              event.preventDefault()
              onChooseDuration(ids[ids.length - 1])
            }
          }}
        >
          {FOCUS_DURATION_OPTIONS.map((option) => {
            const selected = durationId === option.id
            const preview =
              option.id === 'route'
                ? formatFocusMinutes(resolveFocusSeconds('route', realFlightSeconds))
                : option.label
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                className={`duration-chip ${selected ? 'duration-chip--active' : ''}`}
                disabled={routeLocked}
                title={option.hint}
                onClick={() => onChooseDuration(option.id)}
              >
                <span className="duration-chip-label">{preview}</span>
                <span className="duration-chip-hint">{option.hint}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flight-actions">
        <button className="fly-btn" type="button" onClick={onFly} disabled={!canFly}>
          {COPY.fly}
        </button>
      </div>
      {sameAirport ? (
        <p className="route-hint" role="alert">
          {COPY.sameAirport}
        </p>
      ) : null}

      <div className="stats">
        <div className="stat">
          <span className="stat-label">{COPY.distance}</span>
          <span className="stat-value">{Math.round(distanceKm).toLocaleString()} km</span>
        </div>
        <div className="stat-divider" aria-hidden="true" />
        <div className="stat">
          <span className="stat-label">{COPY.cruise}</span>
          <span className="stat-value">{formatClock(realFlightSeconds)}</span>
        </div>
        <div className="stat-divider" aria-hidden="true" />
        <div className="stat stat-timer">
          <span className="stat-label">{COPY.focus}</span>
          <span className="stat-value timer-digits" aria-live="polite">
            {formatClock(focusDisplaySeconds)}
          </span>
        </div>
      </div>
      <p className="phase-line" id="flight-phase-copy">
        {phaseCopy}
      </p>
    </section>
  )
}
