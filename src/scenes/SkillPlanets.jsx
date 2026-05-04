import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { planetVert, planetFrag } from '../shaders'

const SKILLS = [
  { name: 'AWS',       color: '#FF9900', glow: '#cc7700', size: 0.72, orbit: 4.5,  speed: 0.38 },
  { name: 'Terraform', color: '#7B42F6', glow: '#5a2cc7', size: 0.55, orbit: 6.2,  speed: 0.28 },
  { name: 'Jenkins',   color: '#D24939', glow: '#a33020', size: 0.5,  orbit: 7.8,  speed: 0.22 },
  { name: 'Docker',    color: '#2496ED', glow: '#0d72d4', size: 0.48, orbit: 9.3,  speed: 0.18 },
  { name: 'K8s',       color: '#326CE5', glow: '#1a4fc7', size: 0.52, orbit: 10.8, speed: 0.15 },
  { name: 'Datadog',   color: '#7D4AEA', glow: '#5a2fc4', size: 0.42, orbit: 12.2, speed: 0.12 },
]

function Planet({ skill, index }) {
  const meshRef = useRef()
  const groupRef = useRef()
  const offset = (index / SKILLS.length) * Math.PI * 2

  const uniforms = useMemo(() => ({
    uColor: { value: new THREE.Color(skill.color) },
    uGlowColor: { value: new THREE.Color(skill.glow) },
    uTime: { value: 0 },
  }), [skill.color, skill.glow])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      const angle = t * skill.speed + offset
      groupRef.current.position.x = Math.cos(angle) * skill.orbit
      groupRef.current.position.z = Math.sin(angle) * skill.orbit
      groupRef.current.position.y = Math.sin(t * 0.25 + offset) * 0.6
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.006
      meshRef.current.material.uniforms.uTime.value = t
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[skill.size, 32, 32]} />
        <shaderMaterial vertexShader={planetVert} fragmentShader={planetFrag} uniforms={uniforms} transparent />
      </mesh>
      <mesh scale={1.35}>
        <sphereGeometry args={[skill.size, 16, 16]} />
        <meshBasicMaterial color={skill.glow} transparent opacity={0.07} side={THREE.BackSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <Text position={[0, skill.size + 0.32, 0]} fontSize={0.17} color={skill.color} anchorX="center" anchorY="bottom">
        {skill.name}
      </Text>
    </group>
  )
}

function OrbitRing({ radius }) {
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
    }
    return pts
  }, [radius])
  return (
    <line>
      <bufferGeometry setFromPoints={points} />
      <lineBasicMaterial color="#00d4ff" transparent opacity={0.07} />
    </line>
  )
}

export default function SkillPlanets({ visible = true }) {
  if (!visible) return null
  return (
    <group>
      {SKILLS.map((s) => <OrbitRing key={`r-${s.name}`} radius={s.orbit} />)}
      {SKILLS.map((s, i) => <Planet key={s.name} skill={s} index={i} />)}
    </group>
  )
}
