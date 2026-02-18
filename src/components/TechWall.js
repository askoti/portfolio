import { useMemo } from "react"
import { Text, useTexture, Environment, Float } from "@react-three/drei"
import * as THREE from "three"

/* =========================
   BRAND COLORS
========================= */

const techColors = {
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  Javascript: "#F7DF1E",
  NEXT: "#fff",
  REACT: "#61DAFB",
  TAILWIND: "#38BDF8",
  NODE: "#339933",
  PYTHON: "#3776AB",
  DJANGO: "#092E20",
  GIT: "#F05032",
  DOCKER: "#2496ED",
  PostgreSQL: "#336791",
  MONGO: "#47A248",
  SQL: "#CC2927",
  PANDAS: "#150458",
  NUMPY: "#013243",
  GITHUB: "#fff",
  N8N: "#EA4B71",
  Three: "#fff",
  Blender: "#F5792A"
}

/* =========================
   PANEL COMPONENT
========================= */

function Panel({ position, rotation, name, iconTexture, slabMaterial, color }) {
  const boxGeom = useMemo(() => new THREE.BoxGeometry(8, 12, 0.5), [])
  const sideGeom = useMemo(() => new THREE.BoxGeometry(0.1, 12, 0.6), [])
  const iconGeom = useMemo(() => new THREE.PlaneGeometry(3.5, 3.5), [])

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        {/* Glass Slab */}
        <mesh geometry={boxGeom} material={slabMaterial} />

        {/* Side Accent */}
        <mesh position={[4.1, 0, 0]} geometry={sideGeom}>
          <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Content */}
        <group position={[0, 0, 0.3]}>
          {/* Icon */}
          <mesh position={[0, 1.8, 0.1]} geometry={iconGeom}>
            <meshStandardMaterial
              map={iconTexture}
              transparent
              emissive={color}
              emissiveIntensity={0.35}
              color={color}
            />
          </mesh>

          {/* Title */}
          <Text
            position={[0, -2.5, 0.1]}
            fontSize={0.8}
            color={color}
            anchorX="center"
            anchorY="middle"
          >
            {name.toUpperCase()}
          </Text>
        </group>
      </group>
    </Float>
  )
}

/* =========================
   TECH WALL
========================= */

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

  const textures = useTexture(
    useMemo(
      () => allIcons.map((name) => `/icons/${name.toLowerCase()}.svg`),
      [allIcons]
    )
  )

  /* =========================
     GLASS MATERIAL
  ========================= */

  const slabMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        transmission: 1,
        opacity: 0.25,
        transparent: true,
        roughness: 0.05,
        metalness: 0,
        thickness: 1,
        clearcoat: 1,
        clearcoatRoughness: 0,
        envMapIntensity: 1.5
      }),
    []
  )

  const positions = [-45, -22, 0, 22, 45]
  const dist = 70

  return (
    <>
      {/* Environment for glass reflections */}
      <Environment preset="city" />

      <group position={[0, 5, 0]}>
        {tech.back.map((name, i) => (
          <Panel
            key={`back-${i}`}
            position={[positions[i], 0, -dist]}
            name={name}
            iconTexture={textures[i]}
            slabMaterial={slabMaterial}
            color={techColors[name]}
          />
        ))}

        {tech.left.map((name, i) => (
          <Panel
            key={`left-${i}`}
            position={[-dist, 0, positions[i]]}
            rotation={[0, Math.PI / 2, 0]}
            name={name}
            iconTexture={textures[i + 5]}
            slabMaterial={slabMaterial}
            color={techColors[name]}
          />
        ))}

        {tech.right.map((name, i) => (
          <Panel
            key={`right-${i}`}
            position={[dist, 0, positions[i]]}
            rotation={[0, -Math.PI / 2, 0]}
            name={name}
            iconTexture={textures[i + 10]}
            slabMaterial={slabMaterial}
            color={techColors[name]}
          />
        ))}

        {tech.front.map((name, i) => (
          <Panel
            key={`front-${i}`}
            position={[positions[i], 0, dist]}
            rotation={[0, Math.PI, 0]}
            name={name}
            iconTexture={textures[i + 15]}
            slabMaterial={slabMaterial}
            color={techColors[name]}
          />
        ))}
      </group>
    </>
  )
}
