import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

type AureonCoreProps = {
  className?: string
  compact?: boolean
}

function createParticleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const context = canvas.getContext('2d')
  if (!context) return null
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 244, 214, 1)')
  gradient.addColorStop(0.18, 'rgba(242, 210, 138, .95)')
  gradient.addColorStop(0.5, 'rgba(217, 179, 91, .35)')
  gradient.addColorStop(1, 'rgba(217, 179, 91, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeParticleCloud(count: number, spread: number, radiusMin: number) {
  const positions = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  for (let index = 0; index < count; index += 1) {
    const t = index / count
    const angle = t * Math.PI * 11.5 + Math.random() * 0.24
    const radius = radiusMin + Math.pow(t, 0.7) * spread
    const thickness = (Math.random() - 0.5) * (0.25 + (1 - t) * 0.7)
    positions[index * 3] = Math.cos(angle) * radius
    positions[index * 3 + 1] = thickness + Math.sin(angle * 1.7) * 0.06
    positions[index * 3 + 2] = Math.sin(angle) * radius * 0.72
    sizes[index] = 0.6 + Math.random() * 1.5
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  return geometry
}

export function AureonCore({ className = '', compact = false }: AureonCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // A static, meaningful brand fallback is preferable to frozen WebGL on first paint.
      setFailed(true)
      return
    }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)
    renderer.domElement.className = 'core-canvas'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 100)
    camera.position.set(0, 0, compact ? 7.8 : 7.1)

    const group = new THREE.Group()
    group.rotation.set(0.9, -0.3, -0.1)
    scene.add(group)

    const particleTexture = createParticleTexture()
    const mainMaterial = new THREE.PointsMaterial({
      color: 0xe7c06d,
      size: compact ? 0.028 : 0.036,
      map: particleTexture ?? undefined,
      transparent: true,
      opacity: 0.94,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const hazeMaterial = new THREE.PointsMaterial({
      color: 0x8d6727,
      size: compact ? 0.065 : 0.085,
      map: particleTexture ?? undefined,
      transparent: true,
      opacity: 0.22,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })

    const mainGeometry = makeParticleCloud(compact ? 2400 : 4600, 2.2, 0.45)
    const hazeGeometry = makeParticleCloud(compact ? 600 : 1100, 2.8, 0.2)
    const mainPoints = new THREE.Points(mainGeometry, mainMaterial)
    const hazePoints = new THREE.Points(hazeGeometry, hazeMaterial)
    group.add(hazePoints, mainPoints)

    const coreGeometry = new THREE.SphereGeometry(compact ? 0.44 : 0.5, 64, 64)
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd7ad57,
      metalness: 1,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      emissive: 0x291900,
      emissiveIntensity: 0.65,
    })
    const core = new THREE.Mesh(coreGeometry, coreMaterial)
    group.add(core)

    const shellGeometry = new THREE.IcosahedronGeometry(compact ? 0.84 : 0.95, 2)
    const shellMaterial = new THREE.MeshBasicMaterial({
      color: 0xf0ca79,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
    })
    const shell = new THREE.Mesh(shellGeometry, shellMaterial)
    group.add(shell)

    const ringGroup = new THREE.Group()
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd9b35b,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
    const ringGeometry = new THREE.TorusGeometry(compact ? 1.9 : 2.25, 0.0035, 3, 240)
    const ringOne = new THREE.Mesh(ringGeometry, ringMaterial)
    const ringTwo = new THREE.Mesh(ringGeometry, ringMaterial.clone())
    const ringThree = new THREE.Mesh(ringGeometry, ringMaterial.clone())
    ringOne.rotation.set(1.2, 0.2, 0.1)
    ringTwo.rotation.set(0.25, 1.1, 0.4)
    ringTwo.scale.setScalar(0.82)
    ringThree.rotation.set(0.8, 0.4, 1.25)
    ringThree.scale.setScalar(1.12)
    ;(ringTwo.material as THREE.MeshBasicMaterial).opacity = 0.16
    ;(ringThree.material as THREE.MeshBasicMaterial).opacity = 0.12
    ringGroup.add(ringOne, ringTwo, ringThree)
    group.add(ringGroup)

    scene.add(new THREE.AmbientLight(0x5b4630, 1.4))
    const keyLight = new THREE.DirectionalLight(0xffe7b0, 3.2)
    keyLight.position.set(4, 3, 4)
    scene.add(keyLight)
    const warmLight = new THREE.PointLight(0xf3bf63, 15, 9, 2)
    warmLight.position.set(2.5, 1.5, 3)
    scene.add(warmLight)
    const coolLight = new THREE.PointLight(0x6b7cff, 6, 8, 2)
    coolLight.position.set(-3, -1, 2)
    scene.add(coolLight)

    let pointerX = 0
    let pointerY = 0
    let targetPointerX = 0
    let targetPointerY = 0
    let frame = 0
    const clock = new THREE.Clock()

    const onPointerMove = (event: PointerEvent) => {
      targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2
      targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const onResize = () => {
      if (!container.clientWidth || !container.clientHeight) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    const animate = () => {
      const elapsed = clock.getElapsedTime()
      pointerX += (targetPointerX - pointerX) * 0.035
      pointerY += (targetPointerY - pointerY) * 0.035
      group.rotation.y = -0.3 + elapsed * 0.045 + pointerX * 0.32
      group.rotation.x = 0.9 + pointerY * 0.14
      shell.rotation.y = -elapsed * 0.08
      shell.rotation.z = elapsed * 0.04
      ringGroup.rotation.z = elapsed * 0.018
      ringOne.rotation.z = 0.1 + elapsed * 0.025
      ringTwo.rotation.x = 1.1 - elapsed * 0.015
      core.scale.setScalar(1 + Math.sin(elapsed * 1.2) * 0.018)
      mainPoints.rotation.y = elapsed * 0.012
      hazePoints.rotation.y = -elapsed * 0.008
      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(container)
    animate()

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) material.forEach((item) => item.dispose())
          else material.dispose()
        }
      })
      particleTexture?.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement)
    }
  }, [compact])

  if (failed) {
    return (
      <div className={`core-fallback ${className}`} aria-hidden="true">
        <span className="core-fallback__halo" />
        <img src="/brand/aureon-mark.png" alt="" />
        <span className="core-fallback__ring core-fallback__ring--one" />
        <span className="core-fallback__ring core-fallback__ring--two" />
      </div>
    )
  }

  return <div ref={containerRef} className={`core-stage ${className}`} aria-hidden="true" />
}
