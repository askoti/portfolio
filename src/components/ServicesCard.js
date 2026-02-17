import { Text } from "@react-three/drei"
import { BaseCard } from "./BaseCard"

export function ServicesCard({ visible }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768

  // Font sizes
  const titleSize = isMobile ? 1.2 : 1.5
  const introSize = isMobile ? 0.6 : 0.57
  const numberSize = isMobile ? 0.69 : 0.8
  const serviceTitleSize = isMobile ? 0.64 : 0.7
  const serviceDescSize = isMobile ? 0.5 : 0.5
  const footerSize = isMobile ? 0.48 : 0.5

  // Vertical positions for each service
  const servicePositions = isMobile ? [3.2, 0.7, -1.6] : [3.6, 0.6, -2.6]
  const separatorPositions = isMobile ? [2.0, -0.4] : [2.2, -1.0]

  return (
    <BaseCard visible={visible} targetRot={Math.PI / 2} accentColor="#000000">

      {/* Main Title */}
      <Text
        position={[0, isMobile ? 6.5 : 6.3, 0.2]}
        fontSize={titleSize}
        color="#ffffff"
        fontStyle="bold"
        anchorX="center"
        anchorY="middle"
      >
        EXECUTION STRATEGY
      </Text>

      {/* Intro */}
      <Text
        position={[0, isMobile ? 5.0 : 4.5, 0.2]}
        fontSize={introSize}
        color="#dddddd"
        maxWidth={isMobile ? 14 : 18}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        lineHeight={1.4}
      >
        I build high-performance web products designed for speed,
        scalability, and real-world usability.
      </Text>

      {/* Services */}
      <group position={[0, -1.9, 0]}>
        {[1, 2, 3].map((service, idx) => (
          <group key={service} position={[0, servicePositions[idx], 0]}>
            <Text
              position={[-(isMobile ? 8.8 : 8), 0.8, 0.2]}
              fontSize={numberSize}
              color="#ffffff"
              fontStyle="bold"
              anchorX="left"
              anchorY="middle"
            >
              0{service}
            </Text>
            <Text
              position={[0, 1, 0.2]}
              fontSize={serviceTitleSize}
              color="#ffffff"
              fontStyle="bold"
              anchorX="center"
              anchorY="middle"
            >
              {service === 1 && "PERFORMANCE-FIRST FRONTEND"}
              {service === 2 && "FULL-STACK SYSTEMS"}
              {service === 3 && "E-COMMERCE & DATA APPLICATIONS"}
            </Text>
            <Text
              position={[0, -0.2, 0.2]}
              fontSize={serviceDescSize}
              color="#cccccc"
              maxWidth={isMobile ? 17 : 15}
              textAlign="center"
              anchorX="center"
              anchorY="middle"
              lineHeight={1.35}
            >
              {service === 1 &&
                "Optimized React & Next.js applications with clean component architecture, fast load times, and SEO-conscious structure."}
              {service === 2 &&
                "API-driven platforms, authentication systems, dashboards, SaaS applications, and scalable backend logic."}
              {service === 3 &&
                "Modern storefronts, dynamic dashboards, real-time data interfaces, and automation-driven workflows."}
            </Text>
          </group>
        ))}

        {/* Separator lines */}
        {separatorPositions.map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <planeGeometry args={[isMobile ? 15 : 20, 0.04]} />
            <meshBasicMaterial color="#333333" transparent opacity={0.5} />
          </mesh>
        ))}
      </group>

      {/* Footer */}
      <Text
        position={[0, isMobile ? -6.5 : -6.6, 0.2]}
        fontSize={footerSize}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
      >
        Clean Code · Scalable Systems · Reliable Delivery
      </Text>

    </BaseCard>
  )
}
