import React, { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

// Shared geometry - moved outside to prevent re-creation
const glassGeom = new THREE.PlaneGeometry(32, 16)

export function BaseCard({ visible, targetRot, children }) {
  const groupRef = useRef()

  useFrame((state, delta) => {
    if (!groupRef.current) return

    const targetY = visible ? 8 : -45
    const targetScale = visible ? 1 : 0.01
    
    // Fixed the lerpSpeed logic for smoother transitions
    const lerpSpeed = window.innerWidth < 768 ? 4 : 2 
    const t = 1 - Math.exp(-lerpSpeed * delta)

    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, t)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRot, t)
    
    const currentScale = groupRef.current.scale.x
    const newScale = THREE.MathUtils.lerp(currentScale, targetScale, t)
    groupRef.current.scale.setScalar(newScale)
  })

  return (
    <group ref={groupRef} position={[0, visible ? 8 : -45, 0]}>
      {/* MAIN CARD BACKING */}
      <mesh geometry={glassGeom}>
        <meshStandardMaterial
          color="#050505" // Deep black to match your site preference
          transparent
          opacity={0.6}
          metalness={0.8}
          roughness={0.2}
          envMapIntensity={1}
        />
      </mesh>
      
      {/* BORDER / EDGE (Optional but makes it pop on black backgrounds) */}
      <mesh geometry={glassGeom} position={[0, 0, -0.01]}>
        <planeGeometry args={[32.2, 16.2]} />
        <meshBasicMaterial color="#333333" side={THREE.BackSide} />
      </mesh>

      {/* CHILDREN CONTAINER 
          We use a slight offset (0.1) so content sits on top of the glass,
          but we ensure the ProfileCard items are staggered further forward.
      */}
      <group position={[0, 0, 0.1]}>
        {children}
      </group>
    </group>
  )
}