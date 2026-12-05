import { type CSSProperties, type RefObject } from 'react'
import { COPY } from '../lib/copy'
import type { ThemePreference } from '../lib/theme'
import { IconMoon, IconSun, IconVolume } from './Icons'

type NavChromeProps = {
  themePreference: ThemePreference
  themeCycleLabel: string
  onCycleTheme: () => void
  isCabinNoiseOn: boolean
  onToggleCabin: () => void
  cabinVolume: number
  onCabinVolume: (value: number) => void
  volumePopoverOpen: boolean
  onVolumePopoverOpenChange: (open: boolean) => void
  volumeWrapRef: RefObject<HTMLDivElement>
}

export function NavChrome({
  themePreference,
  themeCycleLabel,
  onCycleTheme,
  isCabinNoiseOn,
  onToggleCabin,
  cabinVolume,
  onCabinVolume,
  volumePopoverOpen,
  onVolumePopoverOpenChange,
  volumeWrapRef,
}: NavChromeProps) {
  return (
    <nav className="navbar nav-enter" aria-label="Primary">
      <div className="brand-block">
        <span className="brand">Flight Focus</span>
          <span className="brand-tag">{COPY.brandTag}</span>
      </div>
      <div className="nav-actions">
        <button
          type="button"
          className={`theme-cycle-btn ${themePreference === 'system' ? 'theme-cycle-btn--auto' : ''}`}
          onClick={onCycleTheme}
          title={themeCycleLabel}
          aria-label={themeCycleLabel}
        >
          {themePreference === 'system' ? <span className="theme-cycle-label">Auto</span> : null}
          {themePreference === 'light' ? <IconSun /> : null}
          {themePreference === 'dark' ? <IconMoon /> : null}
        </button>
        <div className="nav-audio">
          <button
            className="pill-btn"
            type="button"
            onClick={onToggleCabin}
            aria-pressed={isCabinNoiseOn}
          >
            {isCabinNoiseOn ? COPY.soundOn : COPY.soundOff}
          </button>
          <div className="volume-wrap" ref={volumeWrapRef}>
            <button
              type="button"
              className={`pill-btn pill-btn--icon ${volumePopoverOpen ? 'pill-btn--open' : ''}`}
              onClick={() => onVolumePopoverOpenChange(!volumePopoverOpen)}
              aria-expanded={volumePopoverOpen}
              aria-controls="cabin-volume-popover"
              title="Cabin volume"
              aria-label="Cabin volume"
            >
              <IconVolume />
            </button>
            {volumePopoverOpen ? (
              <div
                id="cabin-volume-popover"
                className="volume-popover"
                role="dialog"
                aria-label="Cabin noise volume"
                onMouseDown={(event) => event.stopPropagation()}
              >
                <div className="volume-popover-header">
                  <span className="volume-popover-title">Cabin noise</span>
                  <span className="volume-popover-value">{cabinVolume}%</span>
                </div>
                <input
                  type="range"
                  className="volume-slider"
                  min={0}
                  max={100}
                  value={cabinVolume}
                  onChange={(event) => onCabinVolume(Number(event.target.value))}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={cabinVolume}
                  style={{ '--volume-pct': `${cabinVolume}%` } as CSSProperties}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  )
}
