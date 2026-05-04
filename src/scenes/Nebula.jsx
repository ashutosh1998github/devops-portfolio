import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'
import { nebulaVert, nebulaFrag } from '../shaders'

function NebulaMesh({ position, rotation, scale, color1, color2, color3, opacity }) {
  const ref = useRef()
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color(color1) },
    uColor2: { value: new THREE.Color(color2) },
    uColor3: { value: new THREE.Color(color3) },
    uOpacity: { value: opacity },
  }), [color1, color2, color3, opacity])

  useFrame(({ clock }) => {
    if (ref.current) ref.current.material.uniforms.uTime.value = clock.getElapsedTime()
  })

  return (
    <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
      <planeGeometry args={[8, 8, 1, 1]} />
      <shaderMaterial
        vertexShader={nebulaVert}
        fragmentShader={nebulaFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

export default function Nebulae() {
  const gpuTier = useStore((s) => s.gpuTier)
  if (gpuTier === 'low') return null
  return (
    <group>
      <NebulaMesh position={[-8, 2, -20]} rotation={[0.2, 0.3, 0]} scale={[12, 12, 1]}
        color1="#1a0533" color2="#0d1f4a" color3="#4a1572" opacity={0.6} />
      <NebulaMesh position={[10, -3, -25]} rotation={[-0.1, -0.2, 0.1]} scale={[10, 10, 1]}
        color1="#001a33" color2="#002244" color3="#003366" opacity={0.5} />
      <NebulaMesh position={[0, 5, -30]} rotation={[0, 0, 0.3]} scale={[15, 15, 1]}
        color1="#1a1a00" color2="#002233" color3="#220044" opacity={0.4} />
    </group>
  )
}
