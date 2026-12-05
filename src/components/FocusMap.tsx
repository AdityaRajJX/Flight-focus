import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Airport } from '../data/airports'
import { airportLabel } from '../data/airports'
import {
  bearingAlongRoute,
  greatCircleLatLngs,
  greatCircleStepsForDistance,
  haversineKm,
  interpolateGreatCircle,
} from '../lib/geo'

/** Official OSM raster CDN — free, HTTPS, no API key. */
const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

export type FocusMapPhase = 'ready' | 'flying' | 'landed'

type FocusMapProps = {
  fromAirport: Airport | undefined
  toAirport: Airport | undefined
  planeProgress: number
  theme: 'light' | 'dark'
  /** Session phase — landed uses a solid route and “Arrived” plane tip. */
  phase?: FocusMapPhase
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function planeTip(progress: number, phase: FocusMapPhase): string {
  if (phase === 'landed' || progress >= 1) return 'Arrived'
  if (progress <= 0.02) return 'Departing'
  if (progress >= 0.92) return 'On approach'
  return 'In flight'
}

function planeIcon(bearing: number, color: string, landed: boolean): L.DivIcon {
  const size = landed ? 28 : 24
  return L.divIcon({
    className: 'ff-plane-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div class="ff-plane-wrap" style="--ff-bearing:${bearing.toFixed(1)}deg;--ff-plane:${color};width:${size}px;height:${size}px">
      <svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">
        <path fill="var(--ff-plane)" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"
          d="M12 2.2 14.2 10h6.2l-1.4 2.2H14l1.1 5.2 2.4 1.4v1.4L12 18.4l-5.5 1.8v-1.4l2.4-1.4L10 12.2H5l-1.4-2.2h6.2L12 2.2z"/>
      </svg>
    </div>`,
  })
}

export function FocusMap({
  fromAirport,
  toAirport,
  planeProgress,
  theme,
  phase = 'ready',
}: FocusMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const tileLayerRef = useRef<L.TileLayer | null>(null)
  const routeLayerRef = useRef<L.LayerGroup | null>(null)
  const planeMarkerRef = useRef<L.Marker | null>(null)
  const routeLineRef = useRef<L.Polyline | null>(null)
  const routeGlowRef = useRef<L.Polyline | null>(null)
  const routeKeyRef = useRef<string>('')
  const progressRef = useRef(planeProgress)
  const displayProgressRef = useRef(planeProgress)
  const themeRef = useRef(theme)
  const phaseRef = useRef(phase)
  const fromRef = useRef(fromAirport)
  const toRef = useRef(toAirport)
  const rafRef = useRef<number | null>(null)
  const [mapEpoch, setMapEpoch] = useState(0)
  progressRef.current = planeProgress
  themeRef.current = theme
  phaseRef.current = phase
  fromRef.current = fromAirport
  toRef.current = toAirport

  const sameAirport = Boolean(fromAirport && toAirport && fromAirport.code === toAirport.code)
  const hasRoute = Boolean(fromAirport && toAirport && !sameAirport)

  // Create / destroy map + basemap together (StrictMode-safe: tiles remount with the map).
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const map = L.map(el, {
      zoomControl: false,
      worldCopyJump: false,
      maxBounds: [
        [-85, -180],
        [85, 180],
      ],
      maxBoundsViscosity: 1,
      attributionControl: true,
    }).setView([20, 0], 2)

    L.control
      .zoom({
        position: 'bottomleft',
        zoomInTitle: 'Zoom in',
        zoomOutTitle: 'Zoom out',
      })
      .addTo(map)

    // Attach OSM tiles in the same effect as map creation so React 18 StrictMode
    // remounts never leave a live map without a basemap (theme-only effect would skip).
    const tiles = L.tileLayer(OSM_TILE_URL, {
      attribution: OSM_ATTRIBUTION,
      maxZoom: 19,
      maxNativeZoom: 19,
      noWrap: true,
      bounds: [
        [-85, -180],
        [85, 180],
      ],
      crossOrigin: true,
      updateWhenIdle: true,
      keepBuffer: 2,
    }).addTo(map)

    map.getContainer().dataset.mapTheme = themeRef.current
    mapRef.current = map
    tileLayerRef.current = tiles
    routeLayerRef.current = L.layerGroup().addTo(map)
    setMapEpoch((n) => n + 1)

    const onResize = () => map.invalidateSize()
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        requestAnimationFrame(() => map.invalidateSize())
      }
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    requestAnimationFrame(() => map.invalidateSize())
    const t = window.setTimeout(() => map.invalidateSize(), 320)

    return () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearTimeout(t)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      planeMarkerRef.current = null
      routeLineRef.current = null
      routeGlowRef.current = null
      routeLayerRef.current = null
      tileLayerRef.current = null
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Dark/light: OSM has one raster style; invert the tile pane only (routes stay on overlayPane).
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.getContainer().dataset.mapTheme = theme
    requestAnimationFrame(() => map.invalidateSize())
  }, [theme, mapEpoch])

  // Static route + endpoints — rebuild when airports/theme/phase change or map remounts.
  useEffect(() => {
    const map = mapRef.current
    const layer = routeLayerRef.current
    if (!map || !layer) return

    if (!hasRoute || !fromAirport || !toAirport) {
      layer.clearLayers()
      planeMarkerRef.current = null
      routeLineRef.current = null
      routeGlowRef.current = null
      routeKeyRef.current = `empty:${mapEpoch}`
      return
    }

    const routeComplete = phase === 'landed' || progressRef.current >= 1
    const boundsKey = `${fromAirport.code}:${toAirport.code}:${mapEpoch}`
    const shouldFit = routeKeyRef.current !== boundsKey
    routeKeyRef.current = boundsKey

    layer.clearLayers()
    planeMarkerRef.current = null
    routeLineRef.current = null
    routeGlowRef.current = null

    const routeColor = theme === 'dark' ? '#E8A35A' : '#C4783A'
    const path = greatCircleLatLngs(
      fromAirport,
      toAirport,
      greatCircleStepsForDistance(haversineKm(fromAirport, toAirport)),
    )

    const glow = L.polyline(path, {
      color: routeColor,
      weight: routeComplete ? 8 : 7,
      opacity: theme === 'dark' ? 0.22 : 0.16,
      lineCap: 'round',
      interactive: false,
    })
    glow.addTo(layer)
    routeGlowRef.current = glow

    const line = L.polyline(path, {
      color: routeColor,
      weight: routeComplete ? 3.25 : 2.6,
      dashArray: routeComplete ? undefined : '8,12',
      opacity: routeComplete ? 0.96 : 0.92,
      lineCap: 'round',
    })
    line.addTo(layer)
    routeLineRef.current = line

    L.circleMarker([fromAirport.lat, fromAirport.lon], {
      radius: 6,
      color: '#ffffff',
      weight: 2,
      fillColor: '#2F8F6B',
      fillOpacity: 1,
    })
      .bindTooltip(airportLabel(fromAirport), { direction: 'top', opacity: 0.95 })
      .addTo(layer)

    L.circleMarker([toAirport.lat, toAirport.lon], {
      radius: 6,
      color: '#ffffff',
      weight: 2,
      fillColor: '#C45C4A',
      fillOpacity: 1,
    })
      .bindTooltip(airportLabel(toAirport), { direction: 'top', opacity: 0.95 })
      .addTo(layer)

    const progress = displayProgressRef.current = progressRef.current
    const planePos = interpolateGreatCircle(fromAirport, toAirport, progress)
    const bearing = bearingAlongRoute(fromAirport, toAirport, progress)
    planeMarkerRef.current = L.marker([planePos.lat, planePos.lon], {
      icon: planeIcon(bearing, routeColor, routeComplete),
      interactive: true,
      keyboard: false,
      zIndexOffset: 600,
    })
      .bindTooltip(planeTip(progress, phase), { direction: 'top', opacity: 0.95 })
      .addTo(layer)

    if (shouldFit) {
      map.fitBounds(L.latLngBounds(path).pad(0.42), {
        animate: !prefersReducedMotion(),
        duration: 0.55,
      })
    }
  }, [fromAirport, toAirport, theme, mapEpoch, hasRoute, phase])

  // Smooth plane motion between timer ticks (no fitBounds / route rebuild).
  useEffect(() => {
    if (!hasRoute) return
    const reduced = prefersReducedMotion()
    let running = true

    const applyPose = (display: number) => {
      const from = fromRef.current
      const to = toRef.current
      const plane = planeMarkerRef.current
      if (!from || !to || !plane) return
      const pos = interpolateGreatCircle(from, to, display)
      const bearing = bearingAlongRoute(from, to, display)
      plane.setLatLng([pos.lat, pos.lon])
      const wrap = plane.getElement()?.querySelector('.ff-plane-wrap') as HTMLElement | null
      if (wrap) wrap.style.setProperty('--ff-bearing', `${bearing.toFixed(1)}deg`)
      plane.setTooltipContent(planeTip(display, phaseRef.current))
    }

    const tick = () => {
      if (!running) return
      const target = progressRef.current
      let display = displayProgressRef.current
      const flying = phaseRef.current === 'flying'
      if (reduced || !flying) {
        display = target
      } else {
        display += (target - display) * 0.18
        if (Math.abs(target - display) < 0.0004) display = target
      }
      displayProgressRef.current = display
      applyPose(display)

      // Keep animating only while easing toward the target during flight.
      if (flying && !reduced && Math.abs(target - display) >= 0.0004) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      running = false
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [hasRoute, mapEpoch, planeProgress, phase])

  return <div ref={containerRef} id="focus-map" className="focus-map" />
}
