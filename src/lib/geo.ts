import type { Airport } from '../data/airports'

export const CRUISE_SPEED_KMH = 860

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
