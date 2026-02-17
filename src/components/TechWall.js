import { useMemo } from "react"
import { Text, useTexture } from "@react-three/drei"
import * as THREE from "three"

function Panel({ position, rotation, name, iconTexture, slabMaterial }) {
  const boxGeom = useMemo(() => new THREE.BoxGeometry(8, 12, 0.5), [])
  const sideGeom = useMemo(() => new THREE.BoxGeometry(0.1, 12, 0.6), [])
  const iconGeom = useMemo(() => new THREE.PlaneGeometry(3.5, 3.5), [])

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={boxGeom} material={slabMaterial} />
      <mesh position={[4.1, 0, 0]} geometry={sideGeom}>
        <meshBasicMaterial color="#222222" />
      </mesh>
      <group position={[0, 0, 0.3]}>
        <mesh position={[0, 1.8, 0.1]} geometry={iconGeom}>
          <meshBasicMaterial map={iconTexture} transparent opacity={0.9} />
        </mesh>
        <Text position={[0, -2.5, 0.1]} fontSize={0.8} color="#111111">
          {name.toUpperCase()}
        </Text>
      </group>
    </group>
  )
}

export function TechWall() {
  const tech = {
    back: ["HTML5", "CSS3", "Javascript", "NEXT", "REACT"],
    left: ["TAILWIND", "NODE", "PYTHON", "DJANGO", "GIT"],
    right: ["DOCKER", "PostgreSQL", "MONGO", "SQL", "PANDAS"],
    front: ["NUMPY", "GITHUB", "N8N", "Three", "Blender"]
  }

  const allIcons = useMemo(
    () => [...tech.back, ...tech.left, ...tech.right, ...tech.front],
    []
  )

  // ✅ Safe: called at top level
  const textures = useTexture(
    useMemo(() => allIcons.map((name) => `/icons/${name.toLowerCase()}.svg`), [allIcons])
  )

  // Shared material
  const slabMaterial = useMemo(
    () => new THREE.MeshLambertMaterial({ color: "#ffffff", roughness: 0.5, metalness: 0.1 }),
    []
  )

  const positions = [-45, -22, 0, 22, 45]
  const dist = 70

  // Map panels safely
  const backPanels = tech.back.map((name, i) => (
    <Panel
      key={`back-${i}`}
      position={[positions[i], 0, -dist]}
      name={name}
      iconTexture={textures[i]}
      slabMaterial={slabMaterial}
    />
  ))

  const leftPanels = tech.left.map((name, i) => (
    <Panel
      key={`left-${i}`}
      position={[-dist, 0, positions[i]]}
      rotation={[0, Math.PI / 2, 0]}
      name={name}
      iconTexture={textures[i + 5]}
      slabMaterial={slabMaterial}
    />
  ))

  const rightPanels = tech.right.map((name, i) => (
    <Panel
      key={`right-${i}`}
      position={[dist, 0, positions[i]]}
      rotation={[0, -Math.PI / 2, 0]}
      name={name}
      iconTexture={textures[i + 10]}
      slabMaterial={slabMaterial}
    />
  ))

  const frontPanels = tech.front.map((name, i) => (
    <Panel
      key={`front-${i}`}
      position={[positions[i], 0, dist]}
      rotation={[0, Math.PI, 0]}
      name={name}
      iconTexture={textures[i + 15]}
      slabMaterial={slabMaterial}
    />
  ))

  return (
    <group position={[0, 5, 0]}>
      {backPanels}
      {leftPanels}
      {rightPanels}
      {frontPanels}
    </group>
  )
}
