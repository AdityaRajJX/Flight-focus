import type { Airport } from '../data/airports'

/**
 * Block-time estimate constants (route “Actual flight time” option).
 * - BLOCK_CRUISE_SPEED_KMH: typical long-haul jet cruise (~Mach 0.78–0.85).
 * - BLOCK_OVERHEAD_MINUTES: taxi + climb + descent outside pure cruise.
 * - MIN_BLOCK_MINUTES: floor so very short hops still get a sensible sector.
 * - Rounding: nearest 5 minutes after overhead.
 */
export const BLOCK_CRUISE_SPEED_KMH = 830
export const BLOCK_OVERHEAD_MINUTES = 30
export const MIN_BLOCK_MINUTES = 45

export const haversineKm = (a: Airport, b: Airport): number => {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

/**
 * Typical scheduled block times (minutes) for well-known pairs.
 * Keys are order-independent ICAO pairs (`AAA|BBB` sorted; codes from airports.ts).
 * Values are eastbound/westbound averages rounded to a practical published sector time.
 */
const TYPICAL_BLOCK_MINUTES: Record<string, number> = {
  // Transatlantic
  'EGLL|KJFK': 450, // LHR–JFK ~7h30
  'EGLL|KIAD': 450, // LHR–IAD ~7h30
  'EGLL|KBOS': 420, // LHR–BOS ~7h
  'EGLL|KORD': 480, // LHR–ORD ~8h
  'EGLL|KATL': 510, // LHR–ATL ~8h30
  'EGLL|CYYZ': 465, // LHR–YYZ ~7h45
  'EDDF|KJFK': 465, // FRA–JFK ~7h45
  'EHAM|KJFK': 465, // AMS–JFK ~7h45
  'KJFK|LFPG': 450, // JFK–CDG ~7h30
  'KJFK|LEMD': 450, // JFK–MAD ~7h30
  'KJFK|LIRF': 510, // JFK–FCO ~8h30
  // US coasts
  'KJFK|KLAX': 345, // JFK–LAX ~5h45 avg
  'KJFK|KSFO': 360, // JFK–SFO ~6h
  'KDEN|KJFK': 210, // DEN–JFK ~3h30
  'KLAX|KORD': 240, // LAX–ORD ~4h
  // Europe short / medium
  'EGLL|EHAM': 75, // LHR–AMS ~1h15
  'EGLL|EDDF': 90, // LHR–FRA ~1h30
  'EGLL|LFPG': 80, // LHR–CDG ~1h20
  'EGLL|LEMD': 150, // LHR–MAD ~2h30
  'EGLL|LIRF': 150, // LHR–FCO ~2h30
  // UK / Middle East / South Asia
  'EGLL|OMDB': 420, // LHR–DXB ~7h
  'EGLL|OTHH': 405, // LHR–DOH ~6h45
  'EGLL|VIDP': 510, // LHR–DEL ~8h30
  'OMDB|VIDP': 210, // DXB–DEL ~3h30
  'KJFK|OMDB': 750, // JFK–DXB ~12h30
  'KLAX|OMDB': 960, // LAX–DXB ~16h
  'OMDB|WSSS': 450, // DXB–SIN ~7h30
  // Long Pacific / Asia
  'EGLL|KLAX': 660, // LHR–LAX ~11h
  'EGLL|KSFO': 630, // LHR–SFO ~10h30
  'EGLL|KSEA': 600, // LHR–SEA ~10h
  'EGLL|RJAA': 720, // LHR–NRT ~12h
  'EGLL|RJTT': 720, // LHR–HND ~12h
  'EGLL|VHHH': 720, // LHR–HKG ~12h
  'EGLL|WSSS': 780, // LHR–SIN ~13h
  'EGLL|VTBS': 690, // LHR–BKK ~11h30
  'EGLL|WMKK': 780, // LHR–KUL ~13h
  'EGLL|YSSY': 1290, // LHR–SYD nonstop ~21h30
  'KJFK|RJAA': 840, // JFK–NRT ~14h
  'KJFK|ZBAA': 810, // JFK–PEK ~13h30
  'KJFK|ZSPD': 870, // JFK–PVG ~14h30
  'KLAX|RJAA': 660, // LAX–NRT ~11h
  'KLAX|RJTT': 660, // LAX–HND ~11h
  'KLAX|RKSI': 660, // LAX–ICN ~11h
  'KLAX|YSSY': 885, // LAX–SYD ~14h45
  'KLAX|NZAA': 750, // LAX–AKL ~12h30
  'KSFO|RJAA': 630, // SFO–NRT ~10h30
  'KSFO|VHHH': 840, // SFO–HKG ~14h
  'KSFO|YSSY': 870, // SFO–SYD ~14h30
  'RJTT|VHHH': 225, // HND–HKG ~3h45
  'RJTT|WSSS': 390, // HND–SIN ~6h30
  'VHHH|WSSS': 225, // HKG–SIN ~3h45
  'VHHH|ZBAA': 195, // HKG–PEK ~3h15
  'WSSS|YSSY': 465, // SIN–SYD ~7h45
  'NZAA|YSSY': 180, // AKL–SYD ~3h
  // Southern / Latin corridors
  'EGLL|FAOR': 660, // LHR–JNB ~11h
  'KJFK|SBGR': 585, // JFK–GRU ~9h45
  'LFPG|SBGR': 660, // CDG–GRU ~11h
  'KJFK|MMMX': 300, // JFK–MEX ~5h
  'KJFK|SAEZ': 660, // JFK–EZE ~11h
  'LEMD|SCEL': 780, // MAD–SCL ~13h
}

const pairKey = (a: string, b: string): string => [a, b].sort().join('|')

/** Look up a typical block time (seconds) if the pair is in the table. */
export const typicalBlockSeconds = (fromCode: string, toCode: string): number | null => {
  const minutes = TYPICAL_BLOCK_MINUTES[pairKey(fromCode, toCode)]
  return minutes == null ? null : minutes * 60
}

/**
 * Real-world-ish block time for a city pair (seconds).
 * Uses the typical table when present; otherwise
 * distance / BLOCK_CRUISE_SPEED_KMH + BLOCK_OVERHEAD_MINUTES, floored and rounded.
 */
export const estimateBlockSeconds = (from: Airport, to: Airport): number => {
  if (from.code === to.code) return 0
  const known = typicalBlockSeconds(from.code, to.code)
  if (known != null) return known

  const distanceKm = haversineKm(from, to)
  const cruiseMinutes = (distanceKm / BLOCK_CRUISE_SPEED_KMH) * 60
  const raw = cruiseMinutes + BLOCK_OVERHEAD_MINUTES
  const rounded = Math.round(raw / 5) * 5
  const minutes = Math.max(MIN_BLOCK_MINUTES, rounded)
  return minutes * 60
}

/** Great-circle interpolation (fraction 0..1) for map plane motion. */
export const interpolateGreatCircle = (
  a: Airport,
  b: Airport,
  fraction: number,
): { lat: number; lon: number } => {
  const t = Math.min(1, Math.max(0, fraction))
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const toDeg = (rad: number) => (rad * 180) / Math.PI

  const lat1 = toRad(a.lat)
  const lon1 = toRad(a.lon)
  const lat2 = toRad(b.lat)
  const lon2 = toRad(b.lon)

  const d =
    2 *
    Math.asin(
      Math.sqrt(
        Math.sin((lat2 - lat1) / 2) ** 2 +
          Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2,
      ),
    )

  if (d < 1e-9) return { lat: a.lat, lon: a.lon }

  const A = Math.sin((1 - t) * d) / Math.sin(d)
  const B = Math.sin(t * d) / Math.sin(d)
  const x = A * Math.cos(lat1) * Math.cos(lon1) + B * Math.cos(lat2) * Math.cos(lon2)
  const y = A * Math.cos(lat1) * Math.sin(lon1) + B * Math.cos(lat2) * Math.sin(lon2)
  const z = A * Math.sin(lat1) + B * Math.sin(lat2)

  return {
    lat: toDeg(Math.atan2(z, Math.sqrt(x * x + y * y))),
    lon: toDeg(Math.atan2(y, x)),
  }
}

/** Initial bearing (degrees clockwise from north) along the great circle. */
export const initialBearingDeg = (a: Airport, b: Airport): number => {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const toDeg = (rad: number) => (rad * 180) / Math.PI
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const dLon = toRad(b.lon - a.lon)
  const y = Math.sin(dLon) * Math.cos(lat2)
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon)
  return (toDeg(Math.atan2(y, x)) + 360) % 360
}

/** Bearing at a fraction along the path (sample ahead slightly for stable heading). */
export const bearingAlongRoute = (a: Airport, b: Airport, fraction: number): number => {
  const t = Math.min(1, Math.max(0, fraction))
  const here = interpolateGreatCircle(a, b, t)
  const ahead = interpolateGreatCircle(a, b, Math.min(1, t + 0.002))
  if (Math.abs(here.lat - ahead.lat) < 1e-9 && Math.abs(here.lon - ahead.lon) < 1e-9) {
    return initialBearingDeg(a, b)
  }
  return initialBearingDeg(
    { ...a, lat: here.lat, lon: here.lon },
    { ...b, lat: ahead.lat, lon: ahead.lon },
  )
}

/** Choose polyline density from route length (short hops stay light). */
export const greatCircleStepsForDistance = (distanceKm: number): number => {
  if (distanceKm < 800) return 32
  if (distanceKm < 3500) return 64
  if (distanceKm < 9000) return 96
  return 128
}

/** Sample great-circle polyline for Leaflet (handles antimeridian jumps). */
export const greatCircleLatLngs = (
  a: Airport,
  b: Airport,
  steps = 64,
): [number, number][] => {
  const points: [number, number][] = []
  let prevLon: number | null = null
  for (let i = 0; i <= steps; i += 1) {
    const p = interpolateGreatCircle(a, b, i / steps)
    let lon = p.lon
    if (prevLon !== null) {
      while (lon - prevLon > 180) lon -= 360
      while (lon - prevLon < -180) lon += 360
    }
    prevLon = lon
    points.push([p.lat, lon])
  }
  return points
}

export const formatClock = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const h = String(Math.floor(safe / 3600)).padStart(2, '0')
  const m = String(Math.floor((safe % 3600) / 60)).padStart(2, '0')
  const s = String(safe % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}
