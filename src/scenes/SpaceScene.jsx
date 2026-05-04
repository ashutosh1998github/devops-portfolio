import { useRef, Suspense, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import Starfield from './Starfield'
import Nebulae from './Nebula'
import SkillPlanets from './SkillPlanets'
import ShootingStars from './ShootingStars'
import { useStore } from '../store'

const SECTION_CAMERAS = [
  { pos: [0, 0, 25],  fov: 60 },
  { pos: [0, 2, 18],  fov: 65 },
  { pos: [8, -1, 20], fov: 60 },
  { pos: [-5, 1, 22], fov: 62 },
  { pos: [0, -2, 24], fov: 58 },
]

function CameraController() {
  const { camera } = useThree()
  const activeSection = useStore((s) => s.activeSection)
  const targetPos = useRef(new THREE.Vector3(0, 0, 25))

  useFrame((_, delta) => {
    const cfg = SECTION_CAMERAS[activeSection] || SECTION_CAMERAS[0]
    targetPos.current.set(...cfg.pos)
    camera.position.lerp(targetPos.current, delta * 1.2)
  })
  return null
}

function Scene({ gpuTier }) {
  const activeSection = useStore((s) => s.activeSection)

  return (
    <>
      <CameraController />
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.4} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.2} color="#a855f7" />

      <Starfield />
      {/* Nebulae — shown on all tiers, safe now with default powerPreference */}
      <Nebulae />
      <ShootingStars />
      <SkillPlanets visible={activeSection === 1} />

      {/* Post-processing — only high tier, lighter settings to avoid context loss */}
      {gpuTier === 'high' && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.5} luminanceThreshold={0.3} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      )}
    </>
  )
}

// CSS fallback background shown when WebGL crashes
function FallbackBg() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse at 20% 20%, rgba(0,212,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(168,85,247,0.1) 0%, transparent 60%), #020408',
      overflow: 'hidden',
    }}>
      {/* Simple CSS animated stars as fallback */}
      {Array.from({ length: 80 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: Math.random() > 0.7 ? 2 : 1,
          height: Math.random() > 0.7 ? 2 : 1,
          borderRadius: '50%',
          background: 'white',
          opacity: Math.random() * 0.7 + 0.2,
          animation: `blink ${2 + Math.random() * 3}s infinite ${Math.random() * 3}s`,
        }} />
      ))}
    </div>
  )
}

export default function SpaceScene() {
  const gpuTier = useStore((s) => s.gpuTier)
  const setGpuTier = useStore((s) => s.setGpuTier)
  const [contextLost, setContextLost] = useState(false)
  const [canvasKey, setCanvasKey] = useState(0)

  // Detect if device is low-power mobile
  const isMobile = window.innerWidth < 768
  const effectiveTier = isMobile ? 'low' : gpuTier

  // DPR — cap at 1.5 to prevent VRAM overflow
  const dpr = effectiveTier === 'high' ? [1, 1.5] : 1

  const handleContextLost = () => {
    console.warn('WebGL context lost — switching to CSS fallback')
    setContextLost(true)
    setGpuTier('low')
  }

  const handleContextRestored = () => {
    setContextLost(false)
    setCanvasKey(k => k + 1) // remount canvas
  }

  if (contextLost) {
    return <FallbackBg />
  }

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas
        key={canvasKey}
        dpr={dpr}
        camera={{ position: [0, 0, 25], fov: 60 }}
        gl={{
          antialias: effectiveTier === 'high',
          powerPreference: 'default',   // 'high-performance' was triggering context loss on some GPUs
          alpha: true,
          preserveDrawingBuffer: false,
          failIfMajorPerformanceCaveat: false,
        }}
        style={{ background: 'transparent' }}
        frameloop={effectiveTier === 'low' ? 'demand' : 'always'}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', handleContextLost)
          gl.domElement.addEventListener('webglcontextrestored', handleContextRestored)
        }}
      >
        <Suspense fallback={null}>
          <Scene gpuTier={effectiveTier} />
        </Suspense>
      </Canvas>
    </div>
  )
}