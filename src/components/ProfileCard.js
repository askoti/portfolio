import React, { Suspense, useMemo } from "react"
import { Text, useTexture } from "@react-three/drei"
import * as THREE from "three"
import { BaseCard } from "./BaseCard"

// 1. PRELOAD: Moves loading logic outside the render cycle.
// This fixes the "LoaderOverlay" state conflict.
useTexture.preload("/k.jpg")

function ProfilePhoto({ url, size, posX }) {
  const texture = useTexture(url)
  
  // 2. USEMEMO: Ensures texture settings only apply once.
  // This prevents the GPU from being hammered during Fast Refresh.
  useMemo(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace
      texture.needsUpdate = true
    }
  }, [texture])

  return (
    <mesh position={[posX, 0, 0.8]}>
      <circleGeometry args={[size, 64]} />
      <meshBasicMaterial 
        map={texture} 
        transparent={true} 
        side={THREE.DoubleSide}
        toneMapped={false} // Keeps the photo colors true on a black background
      />
    </mesh>
  )
}

export function ProfileCard({ visible }) {
  // Mobile detection for responsive positioning
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768
  
  // Layout Constants
  const photoSize = isMobile ? 4.7 : 5.5
  const photoPosX = isMobile ? -6.2 : -10
  const textGroupX = isMobile ? 4.2 : 5

  // Vertical offsets for text
  const positions = {
    role: isMobile ? 6 : 5.0,
    name: isMobile ? 4 : 3.2,
    skills: isMobile ? 1.6 : 1.4,
    quote: isMobile ? -1.6 : -1.0,
    tagline: isMobile ? -4.8 : -3.8,
  }

  return (
    <BaseCard visible={visible} targetRot={0}>
      {/* 3. SUSPENSE: Required for useTexture to avoid crashing the render */}
      <Suspense fallback={null}>
        <ProfilePhoto url="/k.jpg" size={photoSize} posX={photoPosX} />
      </Suspense>

      {/* TEXT CONTENT GROUP */}
      <group position={[textGroupX, 0, 0.2]}>
        {/* Role */}
        <Text
          position={[0, positions.role, 0.1]}
          fontSize={isMobile ? 0.6 : 0.55}
          color="#ffffff"
          maxWidth={isMobile ? 16 : 16}
          textAlign="center"
        >
          FRONTEND SPECIALIST · FULL-STACK ENGINEER
        </Text>

        {/* Name */}
        <Text
          position={[0, positions.name, 0.1]}
          fontSize={isMobile ? 1.5 : 2.5}
          color="#ffffff"
          fontStyle="bold"
          letterSpacing={-0.02}
          maxWidth={isMobile ? 12 : 18}
          textAlign="center"
        >
          KASTRIOT ALIU
        </Text>

        {/* Skills */}
        <Text
          position={[0, positions.skills, 0.1]}
          fontSize={isMobile ? 0.55 : 0.53}
          color="#aaaaaa"
          maxWidth={isMobile ? 10 : 16}
          textAlign="center"
        >
          React · Next.js · Node.js · Python · Three.js
        </Text>

        {/* Quote */}
        <Text
          position={[0, positions.quote, 0.1]}
          fontSize={isMobile ? 0.65 : 0.67}
          color="#ffffff"
          maxWidth={isMobile ? 10 : 16}
          textAlign="center"
          lineHeight={1.2}
        >
          "I BUILD FAST, SCALABLE WEB APPLICATIONS WITH CLEAN ARCHITECTURE AND REAL-WORLD PERFORMANCE."
        </Text>

        {/* Tagline */}
        <Text
          position={[0, positions.tagline, 0.1]}
          fontSize={isMobile ? 0.55 : 0.50}
          color="#666666"
          maxWidth={isMobile ? 12 : 16}
          textAlign="center"
        >
          Performance-First Engineering · API-Driven Systems · Clean Code
        </Text>
      </group>
    </BaseCard>
  )
}