import * as THREE from 'three'
import type { Airport } from '../data/airports'
import { interpolateGreatCircle } from './geo'

export const GLOBE_RADIUS = 100

/** Convert geographic lat/lon to Three.js coords on a Y-up sphere. */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius = GLOBE_RADIUS,
  altitude = 0,
): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180
  const theta = ((lon + 180) * Math.PI) / 180
  const r = radius + altitude
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  )
}

export function airportToVector3(airport: Airport, altitude = 0): THREE.Vector3 {
  return latLonToVector3(airport.lat, airport.lon, GLOBE_RADIUS, altitude)
}

/** Sample great-circle points as Vector3s above the surface. */
export function greatCircleVectors(
  from: Airport,
  to: Airport,
  steps = 128,
  altitude = 1.4,
): THREE.Vector3[] {
  const points: THREE.Vector3[] = []
  for (let i = 0; i <= steps; i += 1) {
    const p = interpolateGreatCircle(from, to, i / steps)
    points.push(latLonToVector3(p.lat, p.lon, GLOBE_RADIUS, altitude))
  }
  return points
}

/** Midpoint + span helpers for framing the route. */
export function routeFrame(from: Airport, to: Airport): {
  mid: THREE.Vector3
  fromV: THREE.Vector3
  toV: THREE.Vector3
  angularSpan: number
} {
  const fromV = airportToVector3(from)
  const toV = airportToVector3(to)
  const midGeo = interpolateGreatCircle(from, to, 0.5)
  const mid = latLonToVector3(midGeo.lat, midGeo.lon, GLOBE_RADIUS)
  const angularSpan = fromV.angleTo(toV)
  return { mid, fromV, toV, angularSpan }
}
