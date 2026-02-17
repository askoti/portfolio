import React from "react"
import { Text } from "@react-three/drei"
import { BaseCard } from "./BaseCard"

export function AboutCard({ visible }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768

  // Font size adjustments for mobile
  const fontSizes = {
    mainTitle: isMobile ? 1.6 : 1.5,
    sectionTitle: isMobile ? 0.85 : 0.7,
    subHeader: isMobile ? 0.65 : 0.6,
    body: isMobile ? 0.55 : 0.5,
    small: isMobile ? 0.5 : 0.47,
    signature: isMobile ? 0.57 : 0.53,
  }

  return (
    <BaseCard visible={visible} targetRot={-Math.PI / 2} accentColor="#000000">

      {/* Main Title */}
      <Text
        position={[0, 6, 0.2]}
        fontSize={fontSizes.mainTitle}
        color="#ffffff"
        fontStyle="bold"
        anchorX="center"
        anchorY="middle"
      >
        ENGINEERING APPROACH
      </Text>

      <Text
        position={[0, 4.3, 0.2]}
        fontSize={fontSizes.body}
        color="#dddddd"
        maxWidth={18}
        textAlign="center"
        lineHeight={1.4}
        anchorX="center"
        anchorY="middle"
      >
        I design and build scalable web systems with strong focus on
        performance, clean structure, and long-term maintainability.
      </Text>

      {/* Architecture Layers */}
      <group position={[0, -1.3, 0]}>
        <Text
          position={[0, 3.8, 0.2]}
          fontSize={fontSizes.sectionTitle}
          color="#ffffff"
          fontStyle="bold"
          anchorX="center"
          anchorY="middle"
        >
          ARCHITECTURE LAYERS
        </Text>

        {/* Left: Frontend */}
        <group position={[-5.5, 0, 0]}>
          <Text
            position={[0, 2.2, 0.2]}
            fontSize={fontSizes.subHeader}
            color="#ffffff"
            fontStyle="bold"
            anchorX="center"
            anchorY="middle"
          >
            Frontend
          </Text>
          <Text
            position={[0, 1.4, 0.2]}
            fontSize={fontSizes.body}
            color="#dddddd"
            anchorX="center"
            anchorY="middle"
          >
            React · Next.js · Tailwind CSS
          </Text>
          <Text
            position={[0, 0.0, 0.2]}
            fontSize={fontSizes.small}
            color="#cccccc"
            maxWidth={9}
            textAlign="center"
            lineHeight={1.35}
            anchorX="center"
            anchorY="middle"
            fontStyle="italic"
          >
            Component-driven UI, optimized rendering,
            responsive design, API integration,
            SEO structure.
          </Text>
        </group>

        {/* Right: Backend */}
        <group position={[5.5, 0, 0]}>
          <Text
            position={[0, 2.2, 0.2]}
            fontSize={fontSizes.subHeader}
            color="#ffffff"
            fontStyle="bold"
            anchorX="center"
            anchorY="middle"
          >
            Backend
          </Text>
          <Text
            position={[0, 1.4, 0.2]}
            fontSize={fontSizes.body}
            color="#dddddd"
            anchorX="center"
            anchorY="middle"
          >
            Node.js · Python · Django
          </Text>
          <Text
            position={[0, 0.0, 0.2]}
            fontSize={fontSizes.small}
            color="#cccccc"
            maxWidth={9}
            textAlign="center"
            lineHeight={1.35}
            anchorX="center"
            anchorY="middle"
            fontStyle="italic"
          >
            REST APIs, authentication,
            structured DB design (SQL & MongoDB),
            scalable logic.
          </Text>
        </group>

        {/* Divider */}
        <mesh position={[0, 0.8, 0]}>
          <planeGeometry args={[0.1, 4.5]} />
          <meshBasicMaterial color="#444444" transparent opacity={0.4} />
        </mesh>
      </group>

      {/* Workflow */}
      <group position={[0, -5.2, 0]}>
        <Text
          position={[0, 1.6, 0.2]}
          fontSize={fontSizes.sectionTitle}
          color="#ffffff"
          fontStyle="bold"
          anchorX="center"
          anchorY="middle"
        >
          WORKFLOW
        </Text>
        <Text
          position={[0, 0.0, 0.2]}
          fontSize={fontSizes.body}
          color="#dddddd"
          maxWidth={16}
          textAlign="center"
          lineHeight={1.4}
          anchorX="center"
          anchorY="middle"
        >
          Git version control · Dockerized environments ·
          structured debugging · performance tuning ·
          automation & modern tooling.
        </Text>

        {/* Signature */}
        <Text
          position={[0, -1.8, 0.2]}
          fontSize={fontSizes.signature}
          color="#cccccc"
          anchorX="center"
          anchorY="middle"
          fontStyle="italic"
        >
          Clean Code · Structured Systems · Reliable Execution
        </Text>
      </group>

    </BaseCard>
  )
}
