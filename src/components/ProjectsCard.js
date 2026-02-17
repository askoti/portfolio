import { Text } from "@react-three/drei"
import * as THREE from "three"
import { BaseCard } from "./BaseCard"

export function ProjectsCard({ visible }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768

  // Grid positions
  const gridX = isMobile ? [-5, 5] : [-6.5, 6.5]
  const gridY = isMobile ? [2.2, -2.2] : [3.2, -3.2]

  // Font sizes
  const titleSize = isMobile ? 1.2 : 1.5
  const projectTitleSize = isMobile ? 0.55 : 0.65
  const stackSize = isMobile ? 0.36 : 0.42
  const descSize = isMobile ? 0.30 : 0.36
  const footerSize = isMobile ? 0.48 : 0.48

  return (
    <BaseCard visible={visible} targetRot={Math.PI} accentColor="#000000">
      {/* Main Title */}
      <Text
        position={[0, isMobile ? 6.0 : 6.8, 0.2]}
        fontSize={titleSize}
        color="#ffffff"
        fontStyle="bold"
        anchorX="center"
        anchorY="middle"
      >
        FIELD OPERATIONS
      </Text>

      {/* 2x2 Project Grid */}
      <group position={[0, isMobile ? -0.3 : -0.5, 0]}>
        {[0, 1, 2, 3].map((i) => {
          const x = gridX[i % 2]
          const y = gridY[i < 2 ? 0 : 1]

          return (
            <group key={i} position={[x, y, 0]}>
              {/* Subtle card background */}
              <mesh position={[0, 0, -0.05]}>
                <planeGeometry args={[isMobile ? 8 : 11.5, isMobile ? 3.8 : 5.2]} />
                <meshBasicMaterial 
                  color="#111111" 
                  transparent 
                  opacity={0.25} 
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Thin wireframe border */}
              <mesh position={[0, 0, 0]}>
                <planeGeometry args={[isMobile ? 8.05 : 11.6, isMobile ? 3.85 : 5.3]} />
                <meshBasicMaterial 
                  color="#444444" 
                  transparent 
                  opacity={0.15} 
                  wireframe={true}
                />
              </mesh>

              {/* Project Title */}
              <Text
                position={[0, isMobile ? 0.9 : 1.2, 0.2]}
                fontSize={projectTitleSize}
                color="#ffffff"
                fontStyle="bold"
                anchorX="center"
                anchorY="middle"
              >
                PROJECT {i + 1}
              </Text>

              {/* Tech Stack */}
              <Text
                position={[0, isMobile ? 0.2 : 0.1, 0.2]}
                fontSize={stackSize}
                color="#dddddd"
                anchorX="center"
                anchorY="middle"
              >
                {i === 0 && "React · Three.js · Blender"}
                {i === 1 && "Next.js · Node.js · PostgreSQL"}
                {i === 2 && "Django · Python · Pandas"}
                {i === 3 && "TypeScript · Tailwind · Docker"}
              </Text>

              {/* Short Description */}
              <Text
                position={[0, isMobile ? -0.6 : -1.0, 0.2]}
                fontSize={descSize}
                color="#cccccc"
                maxWidth={isMobile ? 7 : 10}
                textAlign="center"
                anchorX="center"
                anchorY="middle"
                lineHeight={1.3}
              >
                Interactive 3D experience / E-commerce frontend / Data dashboard / Full-stack SaaS
              </Text>

              {/* === PLACEHOLDER for IMAGE & BACKLINK === */}
              <group position={[0, isMobile ? -1.5 : -2.0, 0]}>
                {/* Add image mesh or textured plane here */}
                {/* Add clickable link / button here */}
              </group>
            </group>
          )
        })}
      </group>

      {/* Footer Tagline */}
      <Text
        position={[0, isMobile ? -6.2 : -7.2, 0.2]}
        fontSize={footerSize}
        color="#aaaaaa"
        anchorX="center"
        anchorY="middle"
      >
        Selected Works · 2023–2026
      </Text>
    </BaseCard>
  )
}
