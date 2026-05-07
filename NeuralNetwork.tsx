import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Particles() {
  const meshRef = useRef<THREE.Points>(null)
  const lineRef = useRef<THREE.LineSegments>(null)
  const mouseRef = useRef([0, 0])

  const count = 200
  const connectionDist = 8

  const { positions, colors, basePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const base: { x: number; y: number; z: number }[] = []
    const colors = [new THREE.Color('#ff2d95'), new THREE.Color('#b300ff'), new THREE.Color('#00f0ff')]

    for (let i = 0; i < count; i++) {
      const r = 12 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z
      base.push({ x, y, z })

      const c = colors[Math.floor(Math.random() * colors.length)].clone().lerp(
        new THREE.Color().setHSL(Math.random() * 0.8, 0.8, 0.6),
        0.3,
      )
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }

    return { positions: pos, colors: col, basePositions: base }
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = [(e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1]
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame(({ clock }) => {
    if (!meshRef.current || !lineRef.current) return

    const pos = meshRef.current.geometry.attributes.position.array as Float32Array
    const time = clock.getElapsedTime() * 0.05

    // Update positions with rotation + mouse interaction
    for (let i = 0; i < count; i++) {
      let x = pos[i * 3]
      let y = pos[i * 3 + 1]
      let z = pos[i * 3 + 2]

      const cos = Math.cos(time)
      const sin = Math.sin(time)
      let nx = x * cos - z * sin
      let nz = x * sin + z * cos
      let ny = y

      const mx = mouseRef.current[0] * 30
      const my = mouseRef.current[1] * 30
      const dx = mx - nx
      const dy = my - ny
      const dz = -nz
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
      const influence = 2

      if (dist < influence && dist > 0.01) {
        const force = (1 - dist / influence) * 0.5
        nx -= (dx / dist) * force
        ny -= (dy / dist) * force
        nz -= (dz / dist) * force
      }

      const spring = 0.01
      nx += (basePositions[i].x - nx) * spring
      ny += (basePositions[i].y - ny) * spring
      nz += (basePositions[i].z - nz) * spring

      pos[i * 3] = nx
      pos[i * 3 + 1] = ny
      pos[i * 3 + 2] = nz
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true

    // Build lines between close particles
    const linePositions: number[] = []
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3]
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1]
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2]
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (d < connectionDist) {
          linePositions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])
          linePositions.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2])
        }
      }
    }

    lineRef.current.geometry.dispose()
    lineRef.current.geometry = new THREE.BufferGeometry()
    lineRef.current.geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(linePositions), 3),
    )
  })

  return (
    <group>
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.3}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#b300ff" transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  )
}

function Scene() {
  const { camera } = useThree()
  useEffect(() => {
    camera.position.z = 25
  }, [camera])

  return <Particles />
}

export default function NeuralNetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 25], fov: 60 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ alpha: true, antialias: true }}
    >
      <Scene />
    </Canvas>
  )
}
