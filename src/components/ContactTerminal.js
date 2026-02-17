import React, { useRef } from "react"
import { Text } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export function ContactTerminal({ visible }) {
  const groupRef = useRef()

  // Detect mobile
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768
  const labelFont = isMobile ? 1.1 : 1.0
  const descFont = isMobile ? 0.48 : 0.38

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.visible = visible
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, visible ? 1 : 0, 0.1)
    )
  })

  return (
    <group
      ref={groupRef}
      position={[0, 1.2, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      {/* Dark glass base */}
      <mesh>
        <circleGeometry args={[6.2, 64]} />
        <meshPhysicalMaterial
          color="#0a0a0a"
          transmission={0.85}
          thickness={1.8}
          roughness={0.15}
          metalness={0.05}
          transparent
          opacity={0.4}
          clearcoat={0.3}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Central subtle core ring */}
      <mesh>
        <circleGeometry args={[2.8, 64]} />
        <meshBasicMaterial color="#222222" wireframe linewidth={1} />
      </mesh>

      {/* Contact labels */}
      <group position={[0, 0, 0.9]}>
        {/* GitHub - Top */}
        <group position={[0, 5, 0]}>
          <Text
            position={[0, 0, 0.1]}
            fontSize={labelFont}
            color="#ffffff"
            fontStyle="bold"
            anchorX="center"
            anchorY="middle"
            // onClick={() => window.open('https://github.com/yourusername', '_blank')}
          >
            GITHUB
          </Text>
          <Text
            position={[0, -1, 0.1]}
            fontSize={descFont}
            color="#cccccc"
            anchorX="center"
            anchorY="middle"
          >
            View repositories & source code
          </Text>
        </group>

        {/* Email - Left */}
        <group position={[-5.2, 0, 0]}>
          <Text
            position={[0, 0, 0.1]}
            fontSize={labelFont}
            color="#ffffff"
            fontStyle="bold"
            rotation={[0, 0, Math.PI / 2]}
            anchorX="center"
            anchorY="middle"
            // onClick={() => navigator.clipboard.writeText('your@email.com')}
          >
            EMAIL
          </Text>
          <Text
            position={[1, 0, 0.1]}
            fontSize={descFont}
            color="#cccccc"
            rotation={[0, 0, Math.PI / 2]}
            anchorX="center"
            anchorY="middle"
          >
            Get in touch directly
          </Text>
        </group>

        {/* Fiverr - Right */}
        <group position={[5.2, 0, 0]}>
          <Text
            position={[0, 0, 0.1]}
            fontSize={labelFont}
            color="#ffffff"
            fontStyle="bold"
            rotation={[0, 0, -Math.PI / -2]}
            anchorX="center"
            anchorY="middle"
            // onClick={() => window.open('https://www.fiverr.com/yourusername', '_blank')}
          >
            FIVERR
          </Text>
          <Text
            position={[1, 0, 0.1]}
            fontSize={descFont}
            color="#cccccc"
            rotation={[0, 0, -Math.PI / -2]}
            anchorX="center"
            anchorY="middle"
          >
            Hire for freelance projects
          </Text>
        </group>

        {/* Upwork - Bottom */}
        <group position={[0, -4.8, 0]}>
          <Text
            position={[0, 0, 0.1]}
            fontSize={labelFont}
            color="#ffffff"
            fontStyle="bold"
            anchorX="center"
            anchorY="middle"
            // onClick={() => window.open('https://www.upwork.com/freelancers/~yourid', '_blank')}
          >
            UPWORK
          </Text>
          <Text
            position={[0, 1, 0.1]}
            fontSize={descFont}
            color="#cccccc"
            anchorX="center"
            anchorY="middle"
          >
            Professional freelance services
          </Text>
        </group>
      </group>
    </group>
  )
}
