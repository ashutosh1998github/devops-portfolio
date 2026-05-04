import { useRef, Suspense } from 'react'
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
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#a855f7" />

      <Starfield />
      <Nebulae />
      <ShootingStars />
      <SkillPlanets visible={activeSection === 1} />

      {gpuTier !== 'low' && (
        <EffectComposer>
          <Bloom intensity={gpuTier === 'high' ? 0.65 : 0.3} luminanceThreshold={0.28} luminanceSmoothing={0.9} />
        </EffectComposer>
      )}
    </>
  )
}

export default function SpaceScene() {
  const gpuTier = useStore((s) => s.gpuTier)
  const dpr = gpuTier === 'high' ? [1, 2] : gpuTier === 'medium' ? [1, 1.5] : 1

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 25], fov: 60 }}
        gl={{ antialias: gpuTier !== 'low', powerPreference: 'high-performance', alpha: true }}
        style={{ background: 'transparent' }}
        frameloop={gpuTier === 'low' ? 'demand' : 'always'}
      >
        <Suspense fallback={null}>
          <Scene gpuTier={gpuTier} />
        </Suspense>
      </Canvas>
    </div>
  )
}
