import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const csvPath =
  process.argv[2] ||
  path.resolve(
    'c:/Users/adiga/AppData/Roaming/Cursor/User/globalStorage/anysphere.cursor-agent-worker/worker-data/cursor-agent-worker-f51ad7ddff/projects/c-AdiWoops-Codes-2025CODING-flight-focus/agent-tools/4012eb9a-b9a2-4dba-a93a-3b1233cae5bf.txt',
  )

function parseCSV(text) {
  const rows = []
  let row = []
  let field = ''
  let inQ = false
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i]
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          inQ = false
        }
      } else {
        field += c
      }
    } else if (c === '"') {
      inQ = true
    } else if (c === ',') {
      row.push(field)
      field = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i += 1
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += c
    }
  }
  if (field.length || row.length) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

const rows = parseCSV(fs.readFileSync(csvPath, 'utf8'))
const header = rows[0]
const idx = Object.fromEntries(header.map((h, i) => [h, i]))

const types = {}
const allByCountry = new Map()

for (let i = 1; i < rows.length; i += 1) {
  const r = rows[i]
  if (!r || r.length < header.length) continue
  if (r[idx.scheduled_service] !== 'true') continue
  const type = r[idx.type]
  types[type] = (types[type] || 0) + 1
  const country = r[idx.country_name]?.trim()
  if (!country) continue
  const icao = (r[idx.icao] || '').trim()
  const iata = (r[idx.iata] || '').trim()
  if (!icao && !iata) continue
  const connections = Number(r[idx.connections] || 0)
  const rank = Number(r[idx.connection_rank] || 99999)
  const airport = {
    code: icao || iata,
    iata: iata || undefined,
    name: (r[idx.name] || '').trim(),
    country,
    city: (r[idx.city] || '').replace(/\s*\([^)]*\)\s*/g, ' ').trim() || country,
    lat: Number(r[idx.latitude]),
    lon: Number(r[idx.longitude]),
    type,
    connections,
    rank,
  }
  if (!Number.isFinite(airport.lat) || !Number.isFinite(airport.lon)) continue
  if (!allByCountry.has(country)) allByCountry.set(country, [])
  allByCountry.get(country).push(airport)
}

/** Always keep these ICAOs when present (capital-area / iconic hubs). */
const FORCE_INCLUDE = new Set([
  'KIAD', // Washington Dulles
  'KSEA',
  'KSFO',
  'KBOS',
  'KPHX',
  'KEWR',
  'CYOW', // Ottawa
  'YSSY',
  'ZBAA',
  'ZSPD',
  'VIDP',
  'VABB',
  'RJTT',
  'RJAA',
  'EDDB',
  'LFPG',
  'EGLL',
  'KJFK',
  'SBBR',
  'UUEE',
  'FAOR',
  'OMDB',
  'OMAA',
  'VTBS',
  'WSSS',
  'RKSI',
  'LEMD',
  'LIRF',
  'EHAM',
  'LOWW',
  'LSZH',
  'EKCH',
  'ENGM',
  'EFHK',
  'EPWA',
  'LHBP',
  'LKPR',
  'LROP',
  'LBSF',
  'LDZA',
  'LJLJ',
  'LYBE',
  'LWSK',
  'LATI',
  'BKPR',
  'UKBB',
  'UMMS',
  'EYVI',
  'EVRA',
  'EETN',
  'BIKF',
  'ELLX',
  'LMML',
  'LCLK',
  'LGAV',
  'LTAC',
  'LTFM',
  'OJAI',
  'LLBG',
  'OLBA',
  'ORBI',
  'OKBK',
  'OTHH',
  'OERK',
  'OEJN',
  'HECA',
  'HLLT',
  'DTTA',
  'GMMN',
  'DAAG',
  'GOOY',
  'DGAA',
  'DNMM',
  'DFFD',
  'DIAP',
  'DBBB',
  'GUCY',
  'GFLL',
  'GLRB',
  'SPIM',
  'SCEL',
  'SKBO',
  'SEQM',
  'SVMI',
  'SGAS',
  'SUMU',
  'SLVR',
  'SLLP',
  'MPTO',
  'MROC',
  'MSLP',
  'MGGT',
  'MHTG',
  'MNNO',
  'MHLM',
  'MKJP',
  'MDPC',
  'TNCM',
  'TBPB',
  'TVSA',
  'TLPC',
  'TFFF',
  'SOCA',
  'SYCJ',
  'SMJP',
  'FCBB',
  'FZAA',
  'FNLU',
  'FYWH',
  'FBSK',
  'FQMA',
  'FLLS',
  'FVHA',
  'FWMG',
  'FMME',
  'FIMP',
  'FSIA',
  'FMCH',
  'HAAB',
  'HKJK',
  'HTDA',
  'HUEN',
  'HRYR',
  'HBBA',
  'HSSJ',
  'HSSS',
  'HLLB',
  'DRRN',
  'DXXX',
  'DNAA',
  'VGHS',
  'VGEG',
  'VRMM',
  'VNKT',
  'VCBI',
  'OPKC',
  'OPIS',
  'OAKB',
  'OIII',
  'UTTT',
  'UCFM',
  'UTDD',
  'UTAK',
  'UAAA',
  'UACC',
  'ZMUB',
  'ZWWW',
  'ZYTX',
  'ZPPP',
  'ZGGG',
  'ZUUU',
  'ZHHH',
  'ZGSZ',
  'VHHH',
  'RCTP',
  'RPLL',
  'RPLC',
  'WIII',
  'WADD',
  'WMKK',
  'WBKK',
  'VVNB',
  'VVTS',
  'VLVT',
  'VDPP',
  'VYYY',
  'AYPY',
  'NFFN',
  'NSFA',
  'NFTF',
  'NCRG',
  'NVVV',
  'PLCH',
  'PGUM',
  'PTRO',
  'PKMJ',
  'PTKK',
  'PWAK',
  'YPAD',
  'YBBN',
  'YPPH',
  'YMML',
  'NZAA',
  'NZWN',
  'NZCH',
])

/** Cap major hubs per country; always keep at least one primary. */
function pickMajors(list, country) {
  const sorted = [...list].sort((a, b) => {
    const typeScore = (t) => (t === 'large_airport' ? 0 : t === 'medium_airport' ? 1 : 2)
    const ts = typeScore(a.type) - typeScore(b.type)
    if (ts !== 0) return ts
    return a.rank - b.rank || b.connections - a.connections
  })

  const large = sorted.filter((a) => a.type === 'large_airport')
  const medium = sorted.filter((a) => a.type === 'medium_airport')

  const bigNations = new Set([
    'United States',
    'China',
    'India',
    'Russia',
    'Brazil',
    'Canada',
    'Australia',
    'Japan',
    'Mexico',
    'Indonesia',
    'Germany',
    'France',
    'United Kingdom',
    'Italy',
    'Spain',
  ])
  const cap = bigNations.has(country) ? 12 : large.length >= 6 ? 6 : large.length >= 3 ? 4 : 3

  let picked
  if (large.length >= 1) {
    picked = large.slice(0, cap)
    if (picked.length < 2 && medium.length) {
      picked.push(...medium.slice(0, 2 - picked.length))
    }
  } else if (medium.length) {
    picked = medium.slice(0, Math.min(3, medium.length))
  } else {
    picked = sorted.slice(0, 1)
  }

  // Force-include iconic / capital hubs when they exist in the raw country list.
  for (const a of list) {
    if (FORCE_INCLUDE.has(a.code) && !picked.some((p) => p.code === a.code)) {
      picked.push(a)
    }
  }

  // Soft cap after force-includes
  if (picked.length > cap + 4) {
    const forced = picked.filter((a) => FORCE_INCLUDE.has(a.code))
    const rest = picked
      .filter((a) => !FORCE_INCLUDE.has(a.code))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, Math.max(0, cap - forced.length))
    picked = [...forced, ...rest]
  }

  // Dedupe by city (keep best-ranked / forced)
  const byCity = new Map()
  for (const a of picked) {
    const key = a.city.toLowerCase()
    const existing = byCity.get(key)
    if (!existing) {
      byCity.set(key, a)
      continue
    }
    const preferNew =
      (FORCE_INCLUDE.has(a.code) && !FORCE_INCLUDE.has(existing.code)) ||
      (!FORCE_INCLUDE.has(existing.code) && a.rank < existing.rank)
    if (preferNew) byCity.set(key, a)
  }
  return [...byCity.values()].sort((a, b) => a.city.localeCompare(b.city))
}

const CITY_OVERRIDES = {
  KIAD: 'Washington',
  KEWR: 'Newark',
  RJAA: 'Tokyo',
  RJTT: 'Tokyo',
  LFPG: 'Paris',
  EGKK: 'London',
  EGLL: 'London',
  ZBAA: 'Beijing',
  ZSPD: 'Shanghai',
  VIDP: 'Delhi',
  VABB: 'Mumbai',
  EDDB: 'Berlin',
  EDDF: 'Frankfurt',
  KORD: 'Chicago',
  KATL: 'Atlanta',
  OMDB: 'Dubai',
  OMAA: 'Abu Dhabi',
  RCTP: 'Taipei',
  VHHH: 'Hong Kong',
}

const selected = []
const countryStats = []
for (const [country, list] of [...allByCountry.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  const majors = pickMajors(list, country)
  countryStats.push({ country, count: majors.length })
  for (const a of majors) {
    selected.push({
      code: a.code,
      name: a.name,
      country: a.country,
      city: CITY_OVERRIDES[a.code] || a.city,
      lat: Math.round(a.lat * 10000) / 10000,
      lon: Math.round(a.lon * 10000) / 10000,
      kind: a.type === 'large_airport' ? 'hub' : 'primary',
    })
  }
}

// Prefer ICAO uniqueness
const byCode = new Map()
for (const a of selected) {
  if (!byCode.has(a.code)) byCode.set(a.code, a)
}
const unique = [...byCode.values()].sort(
  (a, b) => a.country.localeCompare(b.country) || a.city.localeCompare(b.city),
)

const outDir = path.resolve(__dirname, '../src/data')
fs.mkdirSync(outDir, { recursive: true })

const headerComment = `/**
 * Major airports catalog for Flight Focus.
 *
 * Scope: practical major hubs / international / primary city airports —
 * not every airstrip. Built from a scheduled-service airport export
 * (flycodes / OurAirports-style fields: large + medium with connections),
 * capped per country (up to ~5–8 for large nations, 1–3 for smaller ones).
 *
 * Regenerated via: node scripts/build-airports.mjs [path-to-csv]
 * Countries: ${countryStats.length} · Airports: ${unique.length}
 */
`

const body = `export type AirportKind = 'hub' | 'primary'

export type Airport = {
  code: string
  name: string
  country: string
  city: string
  lat: number
  lon: number
  kind: AirportKind
}

export const AIRPORTS: Airport[] = ${JSON.stringify(unique, null, 2)}

export const AIRPORT_COUNTRIES: string[] = [
  ...new Set(AIRPORTS.map((a) => a.country)),
].sort((a, b) => a.localeCompare(b))

export function airportsForCountry(country: string): Airport[] {
  return AIRPORTS.filter((a) => a.country === country).sort((a, b) =>
    a.city.localeCompare(b.city),
  )
}

export function findAirport(code: string): Airport | undefined {
  return AIRPORTS.find((a) => a.code === code)
}

export function airportLabel(airport: Airport): string {
  return \`\${airport.city} (\${airport.code})\`
}
`

fs.writeFileSync(path.join(outDir, 'airports.ts'), headerComment + body)

console.log(
  JSON.stringify(
    {
      countries: countryStats.length,
      airports: unique.length,
      types,
      sample: countryStats.slice(0, 8),
      largest: [...countryStats].sort((a, b) => b.count - a.count).slice(0, 10),
    },
    null,
    2,
  ),
)
