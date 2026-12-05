import type { Airport } from '../data/airports'

export type RankedAirport = Airport & { rankScore: number; matchKind?: string }

function normalize(value: string): string {
  return value.trim().toLowerCase()
}

/** Rank airports for a query: exact ICAO > code prefix > city prefix > name/city contains. */
export function rankAirports(
  airports: Airport[],
  query: string,
  options?: { recentCodes?: string[]; favoriteCodes?: string[] },
): RankedAirport[] {
  const q = normalize(query)
  const recent = new Set(options?.recentCodes ?? [])
  const favorites = new Set(options?.favoriteCodes ?? [])

  const scored = airports.map((airport) => {
    let score = 0
    let matchKind: string | undefined

    if (!q) {
      score = 10
    } else {
      const code = airport.code.toLowerCase()
      const city = airport.city.toLowerCase()
      const name = airport.name.toLowerCase()
      const country = airport.country.toLowerCase()

      if (code === q) {
        score = 1000
        matchKind = 'icao'
      } else if (code.startsWith(q)) {
        score = 850
        matchKind = 'icao'
      } else if (city === q) {
        score = 750
        matchKind = 'city'
      } else if (city.startsWith(q)) {
        score = 650
        matchKind = 'city'
      } else if (name.startsWith(q)) {
        score = 520
        matchKind = 'name'
      } else if (city.includes(q)) {
        score = 420
        matchKind = 'city'
      } else if (name.includes(q)) {
        score = 360
        matchKind = 'name'
      } else if (country.startsWith(q)) {
        score = 300
        matchKind = 'country'
      } else if (country.includes(q) || `${city} ${code}`.includes(q)) {
        score = 200
        matchKind = 'mixed'
      } else {
        score = -1
      }
    }

    if (score >= 0) {
      if (favorites.has(airport.code)) score += 40
      if (recent.has(airport.code)) score += 25
      if (airport.kind === 'hub') score += 5
    }

    return { ...airport, rankScore: score, matchKind }
  })

  return scored
    .filter((a) => a.rankScore >= 0)
    .sort((a, b) => {
      if (b.rankScore !== a.rankScore) return b.rankScore - a.rankScore
      return a.city.localeCompare(b.city)
    })
}

export function rankCountries(countries: string[], query: string): string[] {
  const q = normalize(query)
  if (!q) return [...countries]

  return countries
    .map((country) => {
      const c = country.toLowerCase()
      let score = -1
      if (c === q) score = 100
      else if (c.startsWith(q)) score = 80
      else if (c.includes(q)) score = 40
      return { country, score }
    })
    .filter((row) => row.score >= 0)
    .sort((a, b) => b.score - a.score || a.country.localeCompare(b.country))
    .map((row) => row.country)
}

/** When the query is empty, surface favorites/recents first within the country list. */
export function orderAirportsForBrowse(
  airports: Airport[],
  options?: { recentCodes?: string[]; favoriteCodes?: string[] },
): Airport[] {
  const recent = options?.recentCodes ?? []
  const favorites = options?.favoriteCodes ?? []
  const byCode = new Map(airports.map((a) => [a.code, a]))

  const pinned: Airport[] = []
  const seen = new Set<string>()

  for (const code of [...favorites, ...recent]) {
    const airport = byCode.get(code)
    if (airport && !seen.has(code)) {
      pinned.push(airport)
      seen.add(code)
    }
  }

  const rest = airports
    .filter((a) => !seen.has(a.code))
    .sort((a, b) => a.city.localeCompare(b.city))

  return [...pinned, ...rest]
}
