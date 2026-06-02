'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  Environment,
  MeshTransmissionMaterial,
  Float,
} from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useGLTF } from '@react-three/drei'

function Dragon() {
  const { scene } = useGLTF('/dragon.glb')
  const groupRef = useRef<THREE.Group>(null!)
  const meshRef = useRef<THREE.Mesh>(null!)

  const { viewport, mouse } = useThree()

  const [screenWidth, setScreenWidth] = useState(0)

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }

    handleResize()

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isMobile = screenWidth < 640
  const isTablet = screenWidth >= 640 && screenWidth < 1024
  const isLaptop = screenWidth >= 1024 && screenWidth < 1440

  const [hovered, setHovered] = useState(false)
  const [dragonMesh, setDragonMesh] = useState<THREE.Mesh | null>(null)

  const materialRef = useRef(
    new THREE.MeshPhysicalMaterial({
      roughness: 0.05,
      metalness: 0,
      transmission: 1,
      thickness: 1.5,
      ior: 1.5,
      reflectivity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0,
      envMapIntensity: 2.5,
    }),
  )

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh

        // ONLY keep dragon mesh
        if (mesh.name.toLowerCase().includes('dragon')) {
          mesh.material = materialRef.current
          meshRef.current = mesh
          setDragonMesh(mesh)
        }
      }
    })
  }, [scene])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    // -----------------------------
    // Mouse rotation
    // -----------------------------
    const targetX = 0.2 + mouse.y * 0.15
    const targetY = -0.8 + mouse.x * 0.3

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 2,
    )

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 2,
    )

    // -----------------------------
    // Floating
    // -----------------------------
    const baseY = isMobile ? -0.3 : 0.2

    groupRef.current.position.y =
      baseY + Math.sin(state.clock.elapsedTime) * 0.1

    // -----------------------------
    // Crystallize hover effect
    // -----------------------------
    materialRef.current.roughness = THREE.MathUtils.lerp(
      materialRef.current.roughness,
      hovered ? 0 : 0.08,
      delta * 3,
    )

    materialRef.current.thickness = THREE.MathUtils.lerp(
      materialRef.current.thickness,
      hovered ? 4 : 1.5,
      delta * 3,
    )

    materialRef.current.envMapIntensity = THREE.MathUtils.lerp(
      materialRef.current.envMapIntensity,
      hovered ? 3 : 1.5,
      delta * 3,
    )
  })

  const dragonConfig = useMemo<{
    position: [number, number, number]
    scale: number
  }>(() => {
    if (isMobile) {
      return {
        position: [0, 3, 3],
        scale: 0.32,
      }
    }

    if (isTablet) {
      return {
        position: [0.2, 8, 0.5],
        scale: 0.55,
      }
    }

    if (isLaptop) {
      return {
        position: [2, 0.7, 0],
        scale: 0.72,
      }
    }

    return {
      position: [2.6, 0.4, 0],
      scale: 0.82,
    }
  }, [isMobile, isTablet, isLaptop])

  return (
    <group
      ref={groupRef}
      position={dragonConfig.position}
      scale={dragonConfig.scale}
      rotation={[0.2, -0.8, 0.05]}
    >
      {dragonMesh && (
        <primitive
          object={dragonMesh}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        />
      )}
    </group>
  )
}

function FloatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null!)

  useFrame((_, delta) => {
    meshRef.current.rotation.x += delta * 1
    meshRef.current.rotation.y += delta * 1
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshTransmissionMaterial
          toneMapped={false}
          transmission={1}
          roughness={0}
          thickness={1}
          ior={1.5}
          chromaticAberration={0.03}
          anisotropy={0.1}
          distortion={0.1}
          distortionScale={0.2}
          temporalDistortion={0.1}
        />
      </mesh>
    </Float>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 7],
        fov: 40,
      }}
      dpr={[1, 2]}
    >
      <EffectComposer>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.8}
          luminanceSmoothing={0.9}
        />
      </EffectComposer>
      <spotLight
        position={[10, 10, 5]}
        angle={0.3}
        penumbra={1}
        intensity={5}
      />

      <spotLight
        position={[-10, -5, 5]}
        angle={0.4}
        penumbra={1}
        intensity={2}
      />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[-5, -5, -5]} intensity={1} />
      <Environment files="/warehouse.hdr" />

      <Dragon />
    </Canvas>
  )
}
