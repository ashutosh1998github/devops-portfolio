import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'
import { starfieldVert, starfieldFrag } from '../shaders'

export default function Starfield() {
  const ref = useRef()
  const gpuTier = useStore((s) => s.gpuTier)
  const count = gpuTier === 'high' ? 3000 : gpuTier === 'medium' ? 1500 : 600

  const { positions, scales, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 50 + Math.random() * 150
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      scales[i] = Math.random() * 2 + 0.5
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, scales, phases }
  }, [count])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSize: { value: 150 },
  }), [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.uniforms.uTime.value = clock.getElapsedTime()
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={starfieldVert}
        fragmentShader={starfieldFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
