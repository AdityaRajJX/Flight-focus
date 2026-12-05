import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { type Airport, airportLabel, airportShortName } from '../data/airports'
import { orderAirportsForBrowse, rankAirports, rankCountries } from '../lib/airportSearch'

type AirportFieldProps = {
  legend: string
  countries: string[]
  country: string
  airportCode: string
  airports: Airport[]
  disabled?: boolean
  recentCodes?: string[]
  favoriteCodes?: string[]
  onCountryChange: (country: string) => void
  onAirportChange: (code: string) => void
  onToggleFavorite?: (code: string) => void
}

export function AirportField({
  legend,
  countries,
  country,
  airportCode,
  airports,
  disabled = false,
  recentCodes = [],
  favoriteCodes = [],
  onCountryChange,
  onAirportChange,
  onToggleFavorite,
}: AirportFieldProps) {
  const baseId = useId()
  const countryListId = `${baseId}-country-list`
  const airportListId = `${baseId}-airport-list`

  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [countryQuery, setCountryQuery] = useState(country)
  const [countryOpen, setCountryOpen] = useState(false)
  const [countryHighlight, setCountryHighlight] = useState(0)

  const selectedAirport = airports.find((a) => a.code === airportCode)
  const [airportQuery, setAirportQuery] = useState(selectedAirport ? airportLabel(selectedAirport) : '')
  const [airportOpen, setAirportOpen] = useState(false)
  const [airportHighlight, setAirportHighlight] = useState(0)

  const filteredCountries = useMemo(
    () => rankCountries(countries, countryOpen ? countryQuery : ''),
    [countries, countryQuery, countryOpen],
  )

  const filteredAirports = useMemo(() => {
    if (!airportOpen) return airports
    const q = airportQuery.trim()
    if (!q) {
      return orderAirportsForBrowse(airports, { recentCodes, favoriteCodes })
    }
    return rankAirports(airports, q, { recentCodes, favoriteCodes })
  }, [airports, airportQuery, airportOpen, recentCodes, favoriteCodes])

  useEffect(() => {
    setCountryQuery(country)
  }, [country])

  useEffect(() => {
    const next = airports.find((a) => a.code === airportCode)
    if (!airportOpen) {
      setAirportQuery(next ? airportLabel(next) : '')
    }
  }, [airportCode, airports, airportOpen])

  useEffect(() => {
    setCountryHighlight(0)
  }, [countryQuery])

  useEffect(() => {
    setAirportHighlight(0)
  }, [airportQuery, airportOpen])

  useEffect(() => {
    if (!countryOpen) return
    const el = document.getElementById(`${baseId}-country-${countryHighlight}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [baseId, countryOpen, countryHighlight])

  useEffect(() => {
    if (!airportOpen) return
    const el = document.getElementById(`${baseId}-airport-${airportHighlight}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [baseId, airportOpen, airportHighlight])

  useEffect(() => {
    const onDocDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setCountryOpen(false)
        setCountryQuery(country)
        setAirportOpen(false)
        const next = airports.find((a) => a.code === airportCode)
        setAirportQuery(next ? airportLabel(next) : '')
      }
    }
    document.addEventListener('mousedown', onDocDown)
    return () => document.removeEventListener('mousedown', onDocDown)
  }, [country, airportCode, airports])

  const pickCountry = (next: string) => {
    onCountryChange(next)
    setCountryQuery(next)
    setCountryOpen(false)
  }

  const pickAirport = (airport: Airport) => {
    onAirportChange(airport.code)
    setAirportQuery(airportLabel(airport))
    setAirportOpen(false)
  }

  const emptyAirportCopy = airportQuery.trim()
    ? `No airport matches “${airportQuery.trim()}” in ${country || 'this country'}.`
    : airports.length === 0
      ? 'No major airports listed for this country.'
      : 'Start typing a city or ICAO code.'

  return (
    <div className="field" ref={wrapRef}>
      <span className="field-label" id={`${baseId}-legend`}>
        {legend}
      </span>
      <div className="field-row" role="group" aria-labelledby={`${baseId}-legend`}>
        <div className="country-combobox">
          <input
            className="glass-select country-input"
            value={countryQuery}
            disabled={disabled}
            placeholder="Search country"
            aria-label={`${legend} country`}
            aria-autocomplete="list"
            aria-expanded={countryOpen}
            aria-controls={countryListId}
            aria-activedescendant={
              countryOpen && filteredCountries[countryHighlight]
                ? `${baseId}-country-${countryHighlight}`
                : undefined
            }
            role="combobox"
            onChange={(event) => {
              setCountryQuery(event.target.value)
              setCountryOpen(true)
            }}
            onFocus={() => {
              setCountryQuery('')
              setCountryOpen(true)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setCountryOpen(false)
                setCountryQuery(country)
                return
              }
              if (!countryOpen && (event.key === 'ArrowDown' || event.key === 'Enter')) {
                setCountryOpen(true)
                return
              }
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setCountryHighlight((i) => Math.min(Math.max(filteredCountries.length - 1, 0), i + 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setCountryHighlight((i) => Math.max(0, i - 1))
              } else if (event.key === 'Enter' && filteredCountries[countryHighlight]) {
                event.preventDefault()
                pickCountry(filteredCountries[countryHighlight])
              }
            }}
          />
          {countryOpen && !disabled ? (
            <div className="country-menu" role="listbox" id={countryListId}>
              {filteredCountries.length > 0 ? (
                filteredCountries.map((item, index) => (
                  <button
                    type="button"
                    key={item}
                    id={`${baseId}-country-${index}`}
                    role="option"
                    aria-selected={item === country}
                    className={`country-option ${index === countryHighlight || item === country ? 'active' : ''}`}
                    onMouseEnter={() => setCountryHighlight(index)}
                    onClick={() => pickCountry(item)}
                  >
                    {item}
                  </button>
                ))
              ) : (
                <div className="country-empty">
                  <span className="empty-title">No countries match</span>
                  <span className="empty-hint">Try another spelling or a shorter prefix.</span>
                </div>
              )}
            </div>
          ) : null}
        </div>

        <div className="country-combobox airport-combobox">
          <input
            className="glass-select grow"
            value={airportQuery}
            disabled={disabled || airports.length === 0}
            placeholder="City or ICAO"
            aria-label={`${legend} airport`}
            aria-autocomplete="list"
            aria-expanded={airportOpen}
            aria-controls={airportListId}
            aria-activedescendant={
              airportOpen && filteredAirports[airportHighlight]
                ? `${baseId}-airport-${airportHighlight}`
                : undefined
            }
            role="combobox"
            onChange={(event) => {
              setAirportQuery(event.target.value)
              setAirportOpen(true)
            }}
            onFocus={() => {
              setAirportQuery('')
              setAirportOpen(true)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setAirportOpen(false)
                const next = airports.find((a) => a.code === airportCode)
                setAirportQuery(next ? airportLabel(next) : '')
                return
              }
              if (!airportOpen && (event.key === 'ArrowDown' || event.key === 'Enter')) {
                setAirportOpen(true)
                return
              }
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setAirportHighlight((i) => Math.min(Math.max(filteredAirports.length - 1, 0), i + 1))
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setAirportHighlight((i) => Math.max(0, i - 1))
              } else if (event.key === 'Enter' && filteredAirports[airportHighlight]) {
                event.preventDefault()
                pickAirport(filteredAirports[airportHighlight])
              }
            }}
          />
          {airportOpen && !disabled ? (
            <div className="country-menu airport-menu" role="listbox" id={airportListId}>
              {!airportQuery.trim() && (favoriteCodes.length > 0 || recentCodes.length > 0) ? (
                <div className="menu-section-label">Pinned & recent</div>
              ) : null}
              {filteredAirports.length > 0 ? (
                filteredAirports.map((airport, index) => {
                  const isFav = favoriteCodes.includes(airport.code)
                  const isRecent = recentCodes.includes(airport.code)
                  return (
                    <div
                      key={airport.code}
                      className={`airport-option-row ${
                        index === airportHighlight || airport.code === airportCode ? 'active' : ''
                      }`}
                      onMouseEnter={() => setAirportHighlight(index)}
                    >
                      <button
                        type="button"
                        id={`${baseId}-airport-${index}`}
                        role="option"
                        aria-selected={airport.code === airportCode}
                        className="country-option airport-option"
                        onClick={() => pickAirport(airport)}
                      >
                        <span className="airport-option-main">
                          <span className="airport-option-city">{airport.city}</span>
                          <span className="airport-option-code">{airport.code}</span>
                        </span>
                        <span className="airport-option-name">
                          {airportShortName(airport)}
                          {isRecent && !isFav ? <span className="airport-badge">Recent</span> : null}
                          {isFav ? <span className="airport-badge airport-badge--fav">Saved</span> : null}
                        </span>
                      </button>
                      {onToggleFavorite ? (
                        <button
                          type="button"
                          className={`fav-toggle ${isFav ? 'fav-toggle--on' : ''}`}
                          aria-label={isFav ? `Remove ${airport.code} from saved` : `Save ${airport.code}`}
                          title={isFav ? 'Remove saved' : 'Save airport'}
                          onClick={(event) => {
                            event.preventDefault()
                            event.stopPropagation()
                            onToggleFavorite(airport.code)
                          }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                            <path
                              d="M12 3.6 14.4 9l5.8.5-4.4 3.8 1.3 5.6L12 16.2 6.9 18.9l1.3-5.6L3.8 9.5 9.6 9 12 3.6z"
                              fill={isFav ? 'currentColor' : 'none'}
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      ) : null}
                    </div>
                  )
                })
              ) : (
                <div className="country-empty">
                  <span className="empty-title">No airports found</span>
                  <span className="empty-hint">{emptyAirportCopy}</span>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
