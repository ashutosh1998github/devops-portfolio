import { useRef, useMemo, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const MAX_STARS   = 6    // how many shooting stars can exist simultaneously
const TRAIL_SEGS  = 28   // line segments per trail
const SPAWN_RATE  = 0.012 // chance per frame of spawning a new star

function makeStar() {
  // Random starting point near top of scene
  const x = (Math.random() - 0.5) * 200
  const y = 40 + Math.random() * 60
  const z = -20 - Math.random() * 60
  // Direction: mostly diagonal, slightly downward
  const angle = Math.PI * 1.1 + (Math.random() - 0.5) * 0.5
  const speed = 1.8 + Math.random() * 2.2
  return {
    x, y, z,
    vx: Math.cos(angle) * speed,
    vy: -Math.abs(Math.sin(angle)) * speed * 0.55,
    vz: 0,
    life: 0,
    maxLife: 0.6 + Math.random() * 0.7,  // seconds
    length: 6 + Math.random() * 10,
    alpha: 0.6 + Math.random() * 0.4,
    active: true,
  }
}

export default function ShootingStars() {
  const linesRef = useRef([])
  const starsRef = useRef([])
  const groupRef = useRef()

  // Pre-create MAX_STARS line objects
  const lines = useMemo(() => {
    return Array.from({ length: MAX_STARS }, () => {
      const positions = new Float32Array(TRAIL_SEGS * 3)
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#cce8ff'),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      return { geo, mat, mesh: new THREE.Line(geo, mat) }
    })
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    // Possibly spawn a new star
    if (starsRef.current.filter(s => s.active).length < MAX_STARS && Math.random() < SPAWN_RATE) {
      // reuse a slot or push
      const slot = starsRef.current.findIndex(s => !s.active)
      if (slot >= 0) starsRef.current[slot] = makeStar()
      else if (starsRef.current.length < MAX_STARS) starsRef.current.push(makeStar())
    }

    // Update each star
    starsRef.current.forEach((star, i) => {
      if (!star.active) {
        lines[i].mat.opacity = 0
        return
      }
      star.life += dt
      const t = star.life / star.maxLife  // 0 → 1

      if (t >= 1) { star.active = false; lines[i].mat.opacity = 0; return }

      // Head position
      const hx = star.x + star.vx * star.life
      const hy = star.y + star.vy * star.life
      const hz = star.z + star.vz * star.life

      // Build trail: TRAIL_SEGS points from tail to head
      const pos = lines[i].geo.attributes.position.array
      for (let s = 0; s < TRAIL_SEGS; s++) {
        const frac = s / (TRAIL_SEGS - 1)           // 0=tail 1=head
        const trailBack = (1 - frac) * star.length
        pos[s * 3]     = hx - star.vx * (trailBack / (Math.abs(star.vx) + 0.001)) * 0.3
        pos[s * 3 + 1] = hy - star.vy * (trailBack / (Math.abs(star.vy) + 0.001)) * 0.3
        pos[s * 3 + 2] = hz
      }
      lines[i].geo.attributes.position.needsUpdate = true

      // Fade in then out
      const fade = t < 0.15 ? t / 0.15 : t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1
      lines[i].mat.opacity = star.alpha * fade * 0.85
    })
  })

  return (
    <group ref={groupRef}>
      {lines.map((l, i) => (
        <primitive key={i} object={l.mesh} />
      ))}
    </group>
  )
}
