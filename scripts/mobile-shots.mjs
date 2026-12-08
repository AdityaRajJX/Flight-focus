/**
 * Phone viewport screenshots. Requires a one-off:
 *   npm i -D playwright && npx playwright install chromium
 * Then: npm run shots:mobile
 */
import { createServer } from 'node:http'
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
let chromium
try {
  ;({ chromium } = require('playwright'))
} catch {
  console.error('Install playwright first: npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const dist = path.join(root, 'dist')
const outDir =
  process.env.SHOT_OUT ||
  path.join(
    process.env.USERPROFILE || '',
    'AppData/Local/Cursor/AgentStores/cursor_agent_stores/bc-c049e1ae-6ec5-4caa-bc73-99013b166b78/files/media',
  )

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.ico': 'image/x-icon',
}

function serveDist(port = 4177) {
  const server = createServer((req, res) => {
    const url = new URL(req.url || '/', `http://127.0.0.1:${port}`)
    let rel = decodeURIComponent(url.pathname)
    if (rel === '/') rel = '/index.html'
    const file = path.join(dist, rel)
    if (!file.startsWith(dist) || !existsSync(file) || statSync(file).isDirectory()) {
      res.writeHead(404)
      res.end('missing')
      return
    }
    const type = mime[path.extname(file)] || 'application/octet-stream'
    res.writeHead(200, { 'Content-Type': type })
    createReadStream(file).pipe(res)
  })
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve({ server, port }))
  })
}

async function shot(page, name) {
  mkdirSync(outDir, { recursive: true })
  const file = path.join(outDir, name)
  await page.screenshot({ path: file, fullPage: false })
  console.log('wrote', file)
}

async function main() {
  if (!existsSync(path.join(dist, 'index.html'))) {
    throw new Error('dist/ missing — run npm run build first')
  }
  const { server, port } = await serveDist()
  const browser = await chromium.launch()
  try {
    const phone = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      colorScheme: 'dark',
    })
    await phone.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle', timeout: 60000 })
    await phone.waitForTimeout(2500)
    await shot(phone, 'flight-focus-mobile-390-ready.png')

    const fly = phone.locator('button.fly-btn')
    if (await fly.count()) {
      await fly.first().click()
      await phone.waitForTimeout(2000)
      await shot(phone, 'flight-focus-mobile-390-flying.png')
    }

    const compact = await browser.newPage({
      viewport: { width: 360, height: 740 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      colorScheme: 'light',
    })
    await compact.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle', timeout: 60000 })
    await compact.waitForTimeout(2200)
    await shot(compact, 'flight-focus-mobile-360-ready.png')

    const landscape = await browser.newPage({
      viewport: { width: 740, height: 360 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      colorScheme: 'dark',
    })
    await landscape.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle', timeout: 60000 })
    await landscape.waitForTimeout(2200)
    await shot(landscape, 'flight-focus-mobile-landscape.png')

    // Wide phone
    const wide = await browser.newPage({
      viewport: { width: 430, height: 932 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      colorScheme: 'dark',
    })
    await wide.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle', timeout: 60000 })
    await wide.waitForTimeout(2200)
    await shot(wide, 'flight-focus-mobile-430-ready.png')
  } finally {
    await browser.close()
    server.close()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
