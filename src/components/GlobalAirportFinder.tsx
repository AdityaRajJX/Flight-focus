import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { AIRPORTS, airportLabel, airportShortName, type Airport } from '../data/airports'
import { rankAirports } from '../lib/airportSearch'
import { COPY } from '../lib/copy'

type GlobalAirportFinderProps = {
  disabled?: boolean
  recentCodes?: string[]
  favoriteCodes?: string[]
  onPick: (airport: Airport, side: 'from' | 'to') => void
}

const MAX_RESULTS = 12

export function GlobalAirportFinder({
  disabled = false,
  recentCodes = [],
  favoriteCodes = [],
  onPick,
}: GlobalAirportFinderProps) {
  const baseId = useId()
  const listId = `${baseId}-global-list`
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const [side, setSide] = useState<'from' | 'to'>('from')

  const results = useMemo(() => {
    if (!open) return [] as Airport[]
    const q = query.trim()
    if (q.length < 2) return []
    return rankAirports(AIRPORTS, q, { recentCodes, favoriteCodes }).slice(0, MAX_RESULTS)
  }, [query, open, recentCodes, favoriteCodes])

  useEffect(() => {
    setHighlight(0)
  }, [query, side])

  useEffect(() => {
    if (!open) return
    const el = document.getElementById(`${baseId}-global-${highlight}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [baseId, open, highlight])

  useEffect(() => {
    const onDocDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocDown)
    return () => document.removeEventListener('mousedown', onDocDown)
  }, [])

  const pick = (airport: Airport) => {
    onPick(airport, side)
    setQuery('')
    setOpen(false)
  }

  return (
    <div className="global-finder" ref={wrapRef}>
      <div className="global-finder-head">
        <span className="field-label" id={`${baseId}-label`}>
          {COPY.findAirport}
        </span>
        <div className="global-side-toggle" role="group" aria-label="Apply find result to">
          <button
            type="button"
            className={`global-side-btn ${side === 'from' ? 'global-side-btn--active' : ''}`}
            disabled={disabled}
            aria-pressed={side === 'from'}
            onClick={() => setSide('from')}
          >
            From
          </button>
          <button
            type="button"
            className={`global-side-btn ${side === 'to' ? 'global-side-btn--active' : ''}`}
            disabled={disabled}
            aria-pressed={side === 'to'}
            onClick={() => setSide('to')}
          >
            To
          </button>
        </div>
      </div>
      <div className="country-combobox">
        <input
          className="glass-select grow"
          value={query}
          disabled={disabled}
          placeholder="Type ICAO, city, or country…"
          aria-labelledby={`${baseId}-label`}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={
            open && results[highlight] ? `${baseId}-global-${highlight}` : undefined
          }
          role="combobox"
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false)
              return
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setOpen(true)
              setHighlight((i) => Math.min(Math.max(results.length - 1, 0), i + 1))
            } else if (event.key === 'ArrowUp') {
              event.preventDefault()
              setHighlight((i) => Math.max(0, i - 1))
            } else if (event.key === 'Enter' && results[highlight]) {
              event.preventDefault()
              pick(results[highlight])
            }
          }}
        />
        {open && !disabled ? (
          <div className="country-menu airport-menu global-menu" role="listbox" id={listId}>
            {query.trim().length < 2 ? (
              <div className="country-empty">
                <span className="empty-title">Search worldwide</span>
                <span className="empty-hint">Enter at least 2 characters — ICAO codes rank first.</span>
              </div>
            ) : results.length > 0 ? (
              results.map((airport, index) => (
                <button
                  type="button"
                  key={airport.code}
                  id={`${baseId}-global-${index}`}
                  role="option"
                  aria-selected={index === highlight}
                  className={`country-option airport-option ${index === highlight ? 'active' : ''}`}
                  onMouseEnter={() => setHighlight(index)}
                  onClick={() => pick(airport)}
                >
                  <span className="airport-option-main">
                    <span className="airport-option-city">
                      {airport.city}
                      <span className="airport-option-country"> · {airport.country}</span>
                    </span>
                    <span className="airport-option-code">{airport.code}</span>
                  </span>
                  <span className="airport-option-name">
                    {airportShortName(airport)}
                    <span className="sr-only"> — {airportLabel(airport)}</span>
                  </span>
                </button>
              ))
            ) : (
              <div className="country-empty">
                <span className="empty-title">No matches</span>
                <span className="empty-hint">Try another ICAO, city, or country spelling.</span>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}
