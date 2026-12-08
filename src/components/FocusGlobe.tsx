import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import type { Airport } from '../data/airports'
import type { FlightPhase } from '../hooks/useFlightSession'
import {
  GLOBE_RADIUS,
  airportToVector3,
  greatCircleVectors,
  latLonToVector3,
  routeFrame,
} from '../lib/globeMath'
import { interpolateGreatCircle } from '../lib/geo'

/** Served from Vite `public/` — custom airliner for the globe hop. */
const PLANE_MODEL_URL = '/models/plane.glb'
/**
 * Local length after fit (matches procedural fuselage ~4.7u).
 * `placePlane` then multiplies by ~1.2, so the craft reads clearly on a R=100 globe.
 */
const PLANE_MODEL_TARGET_LENGTH = 4.7
/**
 * GLB nose is +Z, wings ±X, Y-up. Procedural basis uses local +X as forward —
 * rotate +90° about Y so +Z → +X.
 */
const PLANE_MODEL_YAW = Math.PI / 2

type FocusGlobeProps = {
  fromAirport: Airport | undefined
  toAirport: Airport | undefined
  planeProgress: number
  theme: 'light' | 'dark'
  phase?: FlightPhase
  isPaused?: boolean
}

const EARTH_TEXTURE_URL =
  'https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-blue-marble.jpg'
const EARTH_BUMP_URL =
  'https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-topology.png'
/** NASA Black Marble–style night lights (three-globe sample; free CDN). Dark theme only. */
const EARTH_NIGHT_URL =
  'https://cdn.jsdelivr.net/npm/three-globe@2.31.1/example/img/earth-night.jpg'

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isCoarsePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
}

/** Phones / low RAM / few cores — lighter globe so the UI stays smooth. */
function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const cores = navigator.hardwareConcurrency ?? 8
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData
  if (saveData) return true
  if (typeof mem === 'number' && mem <= 4) return true
  if (isCoarsePointer() && cores <= 4) return true
  return false
}

function maxPixelRatio(coarse: boolean, lowEnd: boolean): number {
  const dpr = window.devicePixelRatio || 1
  if (lowEnd) return Math.min(dpr, 1.25)
  if (coarse) return Math.min(dpr, 1.5)
  return Math.min(dpr, 2)
}

function createProceduralEarthTexture(dark: boolean): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const ocean = dark ? '#0c2a3a' : '#1a5f7a'
  const land = dark ? '#2f5a48' : '#3d7a5c'
  ctx.fillStyle = ocean
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = land
  for (let i = 0; i < 48; i += 1) {
    const x = (Math.sin(i * 12.1) * 0.5 + 0.5) * size
    const y = (Math.cos(i * 7.7) * 0.5 + 0.5) * size
    const r = 18 + (i % 7) * 6
    ctx.beginPath()
    ctx.ellipse(x, y, r * 1.6, r, i, 0, Math.PI * 2)
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/** Sparse warm pinpricks — offline fallback when the night lights CDN fails. */
function createProceduralNightLights(): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#000000'
  ctx.fillRect(0, 0, size, size)
  for (let i = 0; i < 220; i += 1) {
    const x = (Math.sin(i * 19.3) * 0.5 + 0.5) * size
    // Bias toward mid-latitudes where cities cluster in the real Black Marble map.
    const y = (0.18 + (Math.cos(i * 11.7) * 0.5 + 0.5) * 0.64) * size
    const r = 0.6 + (i % 5) * 0.35
    const a = 0.35 + (i % 7) * 0.08
    ctx.fillStyle = `rgba(255, ${210 + (i % 40)}, ${140 + (i % 50)}, ${a})`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createPlaneMesh(accent: string): THREE.Group {
  const group = new THREE.Group()
  const bodyMat = new THREE.MeshStandardMaterial({
    color: accent,
    metalness: 0.48,
    roughness: 0.32,
    emissive: accent,
    emissiveIntensity: 0.12,
  })
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#f4f7fa',
    metalness: 0.28,
    roughness: 0.36,
  })

  const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 2.8, 6, 12), bodyMat)
  fuselage.rotation.z = Math.PI / 2
  group.add(fuselage)

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 12), bodyMat)
  nose.rotation.z = -Math.PI / 2
  nose.position.x = 2.1
  group.add(nose)

  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 4.4), accentMat)
  wing.position.set(0.1, 0, 0)
  group.add(wing)

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 1.6), accentMat)
  tail.position.set(-1.5, 0.15, 0)
  group.add(tail)

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.1), bodyMat)
  fin.position.set(-1.55, 0.7, 0)
  group.add(fin)

  // Soft shadow disc under the plane for altitude read.
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.8, 24),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.18, depthWrite: false }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = -1.2
  group.add(shadow)

  group.scale.setScalar(1.2)
  return group
}

/** Fit custom GLB so nose follows route heading (+X local) at procedural visual weight. */
function prepareGltfPlane(root: THREE.Object3D): THREE.Group {
  const holder = new THREE.Group()
  const model = root
  model.rotation.y = PLANE_MODEL_YAW
  model.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(model)
  const size = box.getSize(new THREE.Vector3())
  const longest = Math.max(size.x, size.y, size.z, 1e-6)
  model.scale.setScalar(PLANE_MODEL_TARGET_LENGTH / longest)
  // Recenter after scale so altitude/heading pivots stay on the craft.
  model.updateMatrixWorld(true)
  box.setFromObject(model)
  const center = box.getCenter(new THREE.Vector3())
  model.position.sub(center)
  holder.add(model)
  // Authored silver/dark paints disappear on night Earth — force a bright airliner read.
  holder.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return
    obj.castShadow = false
    obj.receiveShadow = false
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
    for (const mat of mats) {
      if (!mat) continue
      if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
        mat.color.set('#f4f7fa')
        mat.map = null
        mat.emissiveMap = null
        mat.emissive.set('#e8eef4')
        mat.emissiveIntensity = 0.55
        mat.metalness = 0.18
        mat.roughness = 0.42
        mat.envMapIntensity = 1.1
        mat.needsUpdate = true
      } else if (mat instanceof THREE.MeshBasicMaterial || mat instanceof THREE.MeshLambertMaterial || mat instanceof THREE.MeshPhongMaterial) {
        mat.color.set('#f4f7fa')
        if ('map' in mat) mat.map = null
        if ('emissive' in mat && mat.emissive) {
          mat.emissive.set('#e8eef4')
        }
        mat.needsUpdate = true
      }
    }
  })
  return holder
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose?.()
      const mat = obj.material
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
      else mat?.dispose?.()
    }
  })
}

function createContrail(accent: string): THREE.Line {
  const maxPoints = 28
  const positions = new Float32Array(maxPoints * 3)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setDrawRange(0, 0)
  const material = new THREE.LineBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  })
  const line = new THREE.Line(geometry, material)
  line.frustumCulled = false
  line.visible = false
  line.userData = { maxPoints, points: [] as THREE.Vector3[] }
  return line
}

/** Deep-space backdrop colors — no sky-blue wash behind the globe. */
function spaceBackdrop(dark: boolean): { bg: string; fogDensity: number } {
  return dark
    ? { bg: '#05070c', fogDensity: 0.0009 }
    : { bg: '#0a1018', fogDensity: 0.001 }
}

/** Lightweight star Points — vertex colors, no sprites / particle systems. */
function createStarfield(dark: boolean, coarse: boolean): THREE.Points {
  const count = coarse ? (dark ? 640 : 480) : dark ? 1100 : 820
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const dir = new THREE.Vector3()
  for (let i = 0; i < count; i += 1) {
    dir.randomDirection().multiplyScalar(560 + Math.random() * 460)
    positions[i * 3] = dir.x
    positions[i * 3 + 1] = dir.y
    positions[i * 3 + 2] = dir.z
    const bright = 0.72 + Math.random() * 0.28
    // Mostly cool-white; a few faint blue-white pinpricks for depth.
    const cool = Math.random() > 0.82
    colors[i * 3] = bright * (cool ? 0.82 : 1)
    colors[i * 3 + 1] = bright * (cool ? 0.9 : 0.98)
    colors[i * 3 + 2] = bright
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const material = new THREE.PointsMaterial({
    size: dark ? 1.25 : 1.05,
    sizeAttenuation: true,
    transparent: true,
    opacity: dark ? 0.88 : 0.72,
    vertexColors: true,
    depthWrite: false,
  })
  const stars = new THREE.Points(geometry, material)
  stars.frustumCulled = false
  return stars
}

function markerMesh(color: string): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.SphereGeometry(0.9, 18, 18),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.32,
      roughness: 0.4,
      metalness: 0.1,
    }),
  )
}

export function FocusGlobe({
  fromAirport,
  toAirport,
  planeProgress,
  theme,
  phase = 'ready',
  isPaused = false,
}: FocusGlobeProps) {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef(planeProgress)
  const displayProgressRef = useRef(planeProgress)
  const themeRef = useRef(theme)
  const phaseRef = useRef(phase)
  const pausedRef = useRef(isPaused)
  const fromRef = useRef(fromAirport)
  const toRef = useRef(toAirport)
  progressRef.current = planeProgress
  themeRef.current = theme
  phaseRef.current = phase
  pausedRef.current = isPaused
  fromRef.current = fromAirport
  toRef.current = toAirport

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduced = prefersReducedMotion()
    const coarse = isCoarsePointer()
    const lowEnd = isLowEndDevice()
    const lite = coarse || lowEnd
    let dark = themeRef.current === 'dark'
    let accent = dark ? '#E8A35A' : '#C4783A'
    let pageVisible = document.visibilityState !== 'hidden'

    const scene = new THREE.Scene()
    const space = spaceBackdrop(dark)
    scene.background = new THREE.Color(space.bg)
    scene.fog = new THREE.FogExp2(space.bg, space.fogDensity)

    const camera = new THREE.PerspectiveCamera(lite ? 46 : 40, 1, 0.1, 2000)
    camera.position.set(0, 36, 270)

    const renderer = new THREE.WebGLRenderer({
      antialias: !lite,
      alpha: false,
      powerPreference: lowEnd ? 'low-power' : 'high-performance',
    })
    renderer.setPixelRatio(maxPixelRatio(coarse, lowEnd))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = dark ? 1.1 : 1.14
    mount.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(
      dark ? 0x141a24 : 0x1a2230,
      dark ? 0.14 : 0.24,
    )
    scene.add(ambient)
    const hemi = new THREE.HemisphereLight(dark ? 0x8aa0bc : 0xa8b8cc, dark ? 0x0c1218 : 0x101820, dark ? 0.42 : 0.5)
    scene.add(hemi)
    const sun = new THREE.DirectionalLight(0xfff1dc, dark ? 1.28 : 1.72)
    sun.position.set(160, 130, 70)
    scene.add(sun)
    const fill = new THREE.DirectionalLight(0x6a90c8, dark ? 0.28 : 0.2)
    fill.position.set(-140, -20, -120)
    scene.add(fill)
    const rim = new THREE.DirectionalLight(0xc8d8ee, dark ? 0.38 : 0.28)
    rim.position.set(-40, 80, -160)
    scene.add(rim)
    if (dark) renderer.toneMappingExposure = 1.02

    const stars = createStarfield(dark, lite)
    scene.add(stars)

    const earthGroup = new THREE.Group()
    scene.add(earthGroup)

    const earthMat = new THREE.MeshStandardMaterial({
      color: dark ? '#1a3344' : '#2a6f86',
      roughness: 0.78,
      metalness: 0.08,
      emissive: '#000000',
      emissiveIntensity: 0,
    })
    const sphereSegs = lowEnd ? 36 : lite ? 48 : 72
    const earth = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_RADIUS, sphereSegs, sphereSegs), earthMat)
    earthGroup.add(earth)

    let nightLightsTex: THREE.Texture | null = null
    /** City lights are the dark-theme product look; light theme clears emissive. */
    const applyCityLights = (enabled: boolean) => {
      if (!enabled || !nightLightsTex) {
        earthMat.emissiveMap = null
        earthMat.emissive.set('#000000')
        earthMat.emissiveIntensity = 0
        earthMat.needsUpdate = true
        return
      }
      earthMat.emissiveMap = nightLightsTex
      earthMat.emissive.set('#ffffff')
      // Warm city glow without washing the Blue Marble albedo.
      earthMat.emissiveIntensity = lite ? 1.35 : 1.55
      earthMat.needsUpdate = true
    }

    const atmoSegs = lowEnd ? 24 : lite ? 32 : 48
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS * 1.045, atmoSegs, atmoSegs),
      new THREE.MeshBasicMaterial({
        color: dark ? '#5b8fb8' : '#7eb0d0',
        transparent: true,
        opacity: dark ? 0.16 : 0.14,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    )
    earthGroup.add(atmosphere)

    // Soft limb glow — reads as atmosphere edge without a second shader pass.
    // Skip on low-end — atmosphere shell already reads as limb.
    let limb: THREE.Mesh | null = null
    if (!lowEnd) {
      limb = new THREE.Mesh(
        new THREE.SphereGeometry(GLOBE_RADIUS * 1.018, atmoSegs, atmoSegs),
        new THREE.MeshBasicMaterial({
          color: dark ? '#8eb8d8' : '#a8cce4',
          transparent: true,
          opacity: dark ? 0.08 : 0.09,
          depthWrite: false,
        }),
      )
      earthGroup.add(limb)
    }

    renderer.domElement.style.opacity = '0'
    renderer.domElement.style.transition = reduced ? 'none' : 'opacity 0.7s ease'

    const revealGlobe = () => {
      renderer.domElement.style.opacity = '1'
    }

    const loader = new THREE.TextureLoader()
    loader.load(
      EARTH_TEXTURE_URL,
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace
        texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8)
        earthMat.map = texture
        earthMat.color.set('#ffffff')
        earthMat.needsUpdate = true
        revealGlobe()
      },
      undefined,
      () => {
        earthMat.map = createProceduralEarthTexture(dark)
        earthMat.color.set('#ffffff')
        earthMat.needsUpdate = true
        revealGlobe()
      },
    )
    if (!lowEnd) {
      loader.load(
        EARTH_BUMP_URL,
        (bump) => {
          earthMat.bumpMap = bump
          earthMat.bumpScale = dark ? 1.7 : 1.45
          earthMat.needsUpdate = true
        },
        undefined,
        () => {
          /* optional */
        },
      )
    }
    const bindNight = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8)
      nightLightsTex = tex
      applyCityLights(dark)
    }
    loader.load(
      EARTH_NIGHT_URL,
      bindNight,
      undefined,
      () => {
        bindNight(createProceduralNightLights())
      },
    )
    // Reveal even if texture load hangs (offline / blocked CDN).
    window.setTimeout(revealGlobe, 1800)

    const routeGroup = new THREE.Group()
    earthGroup.add(routeGroup)

    let routeTube: THREE.Mesh | null = null
    let routeGlow: THREE.Mesh | null = null
    let fromMarker: THREE.Mesh | null = null
    let toMarker: THREE.Mesh | null = null
    let running = true
    let plane: THREE.Object3D = createPlaneMesh(accent)
    let usingGltfPlane = false
    plane.visible = false
    // Plane stays in world space so earth drift doesn't shear orientation mid-frame.
    scene.add(plane)
    const contrail = createContrail(accent)
    scene.add(contrail)

    const swapPlaneVisual = (next: THREE.Object3D) => {
      next.position.copy(plane.position)
      next.quaternion.copy(plane.quaternion)
      next.scale.copy(plane.scale)
      next.visible = plane.visible
      scene.remove(plane)
      disposeObject3D(plane)
      plane = next
      scene.add(plane)
    }

    // Prefer custom GLB; keep procedural mesh if load fails or unmount races.
    const gltfLoader = new GLTFLoader()
    gltfLoader.load(
      PLANE_MODEL_URL,
      (gltf) => {
        if (!running || usingGltfPlane) return
        try {
          const fitted = prepareGltfPlane(gltf.scene)
          swapPlaneVisual(fitted)
          usingGltfPlane = true
        } catch {
          /* keep procedural */
        }
      },
      undefined,
      () => {
        /* keep procedural fallback */
      },
    )

    const resetContrail = () => {
      contrail.userData.points = []
      contrail.geometry.setDrawRange(0, 0)
      contrail.visible = false
    }

    const pushContrail = (pos: THREE.Vector3) => {
      if (reduced) return
      const maxPoints = contrail.userData.maxPoints as number
      const points = contrail.userData.points as THREE.Vector3[]
      points.push(pos.clone())
      if (points.length > maxPoints) points.shift()
      const attr = contrail.geometry.getAttribute('position') as THREE.BufferAttribute
      for (let i = 0; i < points.length; i += 1) {
        attr.setXYZ(i, points[i].x, points[i].y, points[i].z)
      }
      attr.needsUpdate = true
      contrail.geometry.setDrawRange(0, points.length)
      contrail.visible = phaseRef.current === 'flying' && points.length > 1
    }

    const cameraTarget = new THREE.Vector3()
    const desiredCam = new THREE.Vector3(0, 36, 270)
    const spherical = new THREE.Spherical(270, 1.15, 0.2)
    let userOrbiting = false
    let orbitResumeAt = 0
    let pointerId: number | null = null
    let lastX = 0
    let lastY = 0

    const applyTheme = (next: 'light' | 'dark') => {
      dark = next === 'dark'
      accent = dark ? '#E8A35A' : '#C4783A'
      const nextSpace = spaceBackdrop(dark)
      scene.background = new THREE.Color(nextSpace.bg)
      scene.fog = new THREE.FogExp2(nextSpace.bg, nextSpace.fogDensity)
      // Cooler exposure in dark so emissive city lights read clearly.
      renderer.toneMappingExposure = dark ? 1.02 : 1.14
      hemi.intensity = dark ? 0.42 : 0.5
      sun.intensity = dark ? 1.28 : 1.72
      fill.intensity = dark ? 0.28 : 0.2
      rim.intensity = dark ? 0.38 : 0.28
      ambient.intensity = dark ? 0.14 : 0.24
      const starMat = stars.material as THREE.PointsMaterial
      starMat.opacity = dark ? 0.88 : 0.72
      starMat.size = dark ? 1.25 : 1.05
      ;(atmosphere.material as THREE.MeshBasicMaterial).color.set(dark ? '#5b8fb8' : '#7eb0d0')
      ;(atmosphere.material as THREE.MeshBasicMaterial).opacity = dark ? 0.16 : 0.14
      if (limb) {
        ;(limb.material as THREE.MeshBasicMaterial).color.set(dark ? '#8eb8d8' : '#a8cce4')
        ;(limb.material as THREE.MeshBasicMaterial).opacity = dark ? 0.08 : 0.09
      }
      if (earthMat.bumpMap) earthMat.bumpScale = dark ? 1.7 : 1.45
      applyCityLights(dark)
      // Procedural plane follows theme accent; custom GLB keeps authored materials.
      if (!usingGltfPlane) {
        plane.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
            if (obj.material.emissive && obj.material.color.getHexString() !== 'f4f7fa') {
              obj.material.color.set(accent)
              obj.material.emissive.set(accent)
            }
          }
        })
      }
      if (routeTube?.material instanceof THREE.MeshBasicMaterial) routeTube.material.color.set(accent)
      if (routeGlow?.material instanceof THREE.MeshBasicMaterial) routeGlow.material.color.set(accent)
      if (contrail.material instanceof THREE.LineBasicMaterial) contrail.material.color.set(accent)
    }

    const frameRoute = (from: Airport, to: Airport, instant = false) => {
      const { mid, angularSpan } = routeFrame(from, to)
      const distance = GLOBE_RADIUS + (lite ? 135 : 118) + angularSpan * (lite ? 100 : 88)
      const camPos = mid.clone().normalize().multiplyScalar(distance)
      camPos.y += 16 + angularSpan * 14
      desiredCam.copy(camPos)
      cameraTarget.copy(mid.clone().multiplyScalar(0.12))
      spherical.setFromVector3(camPos)
      if (instant || reduced) {
        camera.position.copy(desiredCam)
        camera.lookAt(cameraTarget)
      }
    }

    const clearRoute = () => {
      while (routeGroup.children.length) {
        const child = routeGroup.children.pop()!
        routeGroup.remove(child)
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          ;(child.material as THREE.Material).dispose()
        }
      }
      routeTube = null
      routeGlow = null
      fromMarker = null
      toMarker = null
    }

    const setRoute = (from?: Airport, to?: Airport) => {
      clearRoute()
      resetContrail()
      // Keep route + plane in the same unrotated frame while a hop is charted.
      earthGroup.rotation.set(0, 0, 0)
      if (!from || !to || from.code === to.code) {
        plane.visible = false
        return
      }

      const points = greatCircleVectors(from, to, lowEnd ? 64 : lite ? 96 : 160, 1.7)
      const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.15)
      const tubeRadial = lowEnd ? 5 : 8
      routeGlow = new THREE.Mesh(
        new THREE.TubeGeometry(curve, points.length, 0.55, tubeRadial, false),
        new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.18 }),
      )
      routeTube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, points.length, 0.22, tubeRadial, false),
        new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.95 }),
      )
      routeGroup.add(routeGlow)
      routeGroup.add(routeTube)

      fromMarker = markerMesh('#2F8F6B')
      fromMarker.position.copy(airportToVector3(from, 2))
      toMarker = markerMesh('#C45C4A')
      toMarker.position.copy(airportToVector3(to, 2))
      routeGroup.add(fromMarker)
      routeGroup.add(toMarker)
      plane.visible = true
      frameRoute(from, to, true)
    }

    let lastContrailAt = 0
    const placePlane = (from: Airport, to: Airport, t: number, nowMs: number) => {
      const here = interpolateGreatCircle(from, to, t)
      const ahead = interpolateGreatCircle(from, to, Math.min(1, t + 0.0035))
      const pos = latLonToVector3(here.lat, here.lon, GLOBE_RADIUS, 2.6)
      const next = latLonToVector3(ahead.lat, ahead.lon, GLOBE_RADIUS, 2.6)
      plane.position.copy(pos)
      const baseScale = lite ? 1.45 : 1.2
      // Landed: slightly larger plane; paused: hold steady scale.
      const phaseBoost = phaseRef.current === 'landed' ? 1.12 : 1
      plane.scale.setScalar(baseScale * phaseBoost)

      const up = pos.clone().normalize()
      const forward = next.clone().sub(pos).normalize()
      if (forward.lengthSq() < 1e-8) return
      const right = new THREE.Vector3().crossVectors(forward, up).normalize()
      const trueUp = new THREE.Vector3().crossVectors(right, forward).normalize()
      const basis = new THREE.Matrix4().makeBasis(forward, trueUp, right)
      plane.quaternion.setFromRotationMatrix(basis)

      if (phaseRef.current === 'flying' && nowMs - lastContrailAt > (lite ? 90 : 55)) {
        lastContrailAt = nowMs
        pushContrail(pos)
      } else if (phaseRef.current !== 'flying') {
        contrail.visible = false
      }
    }

    setRoute(fromRef.current, toRef.current)
    if (fromRef.current && toRef.current && fromRef.current.code !== toRef.current.code) {
      placePlane(fromRef.current, toRef.current, displayProgressRef.current, performance.now())
    }

    let routeKey = `${fromRef.current?.code ?? ''}:${toRef.current?.code ?? ''}`
    let themeKey = themeRef.current
    let raf = 0
    let lastFrame = performance.now()

    const resize = () => {
      const w = mount.clientWidth || window.innerWidth
      const h = mount.clientHeight || window.innerHeight
      camera.aspect = w / Math.max(h, 1)
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
      renderer.setPixelRatio(maxPixelRatio(isCoarsePointer(), isLowEndDevice()))
    }
    resize()
    window.addEventListener('resize', resize)
    // Mobile URL bar show/hide changes visual viewport without always firing window resize.
    const vv = window.visualViewport
    vv?.addEventListener('resize', resize)

    const onPointerDown = (event: PointerEvent) => {
      pointerId = event.pointerId
      lastX = event.clientX
      lastY = event.clientY
      userOrbiting = true
      mount.setPointerCapture(event.pointerId)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      lastX = event.clientX
      lastY = event.clientY
      const sens = coarse ? 0.0075 : 0.005
      // Match OrbitControls: finger/mouse direction pulls the globe (natural grab).
      spherical.theta -= dx * sens
      spherical.phi = Math.min(Math.PI - 0.2, Math.max(0.25, spherical.phi - dy * sens))
      desiredCam.setFromSpherical(spherical)
      orbitResumeAt = performance.now() + 2200
    }
    const onPointerUp = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      pointerId = null
      userOrbiting = false
      orbitResumeAt = performance.now() + 1800
      try {
        mount.releasePointerCapture(event.pointerId)
      } catch {
        /* ignore */
      }
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      spherical.radius = Math.min(420, Math.max(170, spherical.radius + event.deltaY * 0.08))
      desiredCam.setFromSpherical(spherical)
      orbitResumeAt = performance.now() + 1600
    }

    mount.addEventListener('pointerdown', onPointerDown)
    mount.addEventListener('pointermove', onPointerMove)
    mount.addEventListener('pointerup', onPointerUp)
    mount.addEventListener('pointercancel', onPointerUp)
    mount.addEventListener('wheel', onWheel, { passive: false })

    const scheduleTick = () => {
      if (!running || !pageVisible) return
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      pageVisible = document.visibilityState !== 'hidden'
      if (pageVisible) {
        lastFrame = performance.now()
        scheduleTick()
      } else {
        cancelAnimationFrame(raf)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    const tick = (now: number) => {
      if (!running || !pageVisible) return
      const dt = Math.min(0.05, (now - lastFrame) / 1000)
      lastFrame = now

      if (themeRef.current !== themeKey) {
        themeKey = themeRef.current
        applyTheme(themeKey)
      }

      const from = fromRef.current
      const to = toRef.current
      const nextKey = `${from?.code ?? ''}:${to?.code ?? ''}`
      if (nextKey !== routeKey) {
        routeKey = nextKey
        setRoute(from, to)
      }

      const target = progressRef.current
      let display = displayProgressRef.current
      const phase = phaseRef.current
      const flying = phase === 'flying'
      // Slower ease while flying = cruise feel between timer ticks; snap on ready/landed.
      if (reduced || !flying) {
        display = flying ? display + (target - display) * 0.12 : target
      } else {
        display += (target - display) * Math.min(1, 0.026 + dt * 0.85)
      }
      if (Math.abs(target - display) < 0.00015) display = target
      displayProgressRef.current = display

      if (from && to && from.code !== to.code) {
        placePlane(from, to, display, now)

        // Soft marker pulse when landed — celebration without chrome clutter.
        if (fromMarker && toMarker && phase === 'landed' && !reduced) {
          const pulse = 1 + Math.sin(now * 0.004) * 0.12
          fromMarker.scale.setScalar(pulse)
          toMarker.scale.setScalar(pulse)
        } else if (fromMarker && toMarker) {
          fromMarker.scale.setScalar(1)
          toMarker.scale.setScalar(1)
        }

        if (!reduced) {
          const autoOk = !userOrbiting && now > orbitResumeAt && !pausedRef.current
          if (autoOk) {
            // Softly re-frame the hop; while flying, bias camera toward the plane.
            if (flying) {
              const here = interpolateGreatCircle(from, to, display)
              const planeFocus = latLonToVector3(here.lat, here.lon, GLOBE_RADIUS)
              const { mid, angularSpan } = routeFrame(from, to)
              const blend = mid.clone().lerp(planeFocus, 0.58)
              const distance = GLOBE_RADIUS + (lite ? 140 : 122) + angularSpan * 85
              const camPos = blend.clone().normalize().multiplyScalar(distance)
              camPos.y += 20
              desiredCam.lerp(camPos, 0.025)
              cameraTarget.lerp(blend.multiplyScalar(0.14), 0.045)
              spherical.setFromVector3(desiredCam)
              // Very slight azimuthal drift — route stays fixed on the globe.
              spherical.theta += 0.00012 * (dt / 0.016)
              desiredCam.setFromSpherical(spherical)
            } else {
              frameRoute(from, to, false)
            }
          }
          camera.position.lerp(desiredCam, userOrbiting ? 0.22 : 0.05)
          camera.lookAt(cameraTarget)
        } else {
          // Reduced motion: keep a stable framed view, no drift.
          camera.position.copy(desiredCam)
          camera.lookAt(cameraTarget)
        }
      } else if (!reduced) {
        if (!userOrbiting && now > orbitResumeAt) {
          earthGroup.rotation.y += 0.00075 * (dt / 0.016)
          desiredCam.set(0, 36, 270)
        }
        camera.position.lerp(desiredCam, 0.03)
        camera.lookAt(0, 0, 0)
      }

      renderer.render(scene, camera)
      scheduleTick()
    }
    scheduleTick()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      vv?.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      mount.removeEventListener('pointerdown', onPointerDown)
      mount.removeEventListener('pointermove', onPointerMove)
      mount.removeEventListener('pointerup', onPointerUp)
      mount.removeEventListener('pointercancel', onPointerUp)
      mount.removeEventListener('wheel', onWheel)
      clearRoute()
      renderer.dispose()
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement)
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
          obj.geometry?.dispose?.()
          const mat = obj.material
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
          else mat?.dispose?.()
        }
      })
    }
  }, [])

  // Snap on phase changes (e.g. Fly → 0); never every timer tick while cruising (that kills easing).
  const prevPhaseRef = useRef(phase)
  useEffect(() => {
    if (phase !== 'flying' || prevPhaseRef.current !== phase) {
      displayProgressRef.current = planeProgress
    }
    prevPhaseRef.current = phase
  }, [phase, planeProgress])

  useEffect(() => {
    fromRef.current = fromAirport
    toRef.current = toAirport
  }, [fromAirport, toAirport])

  return (
    <div
      ref={mountRef}
      className="focus-globe"
      aria-hidden="true"
      title="Drag to orbit · scroll to zoom"
    />
  )
}
