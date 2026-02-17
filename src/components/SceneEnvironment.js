import { Grid, ContactShadows, Environment } from "@react-three/drei"
import { useEffect, useState } from "react"

export function SceneEnvironment() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return (
    <>
      {/* Background */}
      <color attach="background" args={["#111111"]} />

      {/* Floor */}
      <mesh position={[0, -8.5, 0]} receiveShadow>
        <boxGeometry args={[400, 1, 400]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 40, -100]}>
        <planeGeometry args={[400, 200]} />
        <meshStandardMaterial color="#151515" roughness={1} />
      </mesh>

      {/* Side Walls */}
      <mesh position={[-100, 40, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[400, 200]} />
        <meshStandardMaterial color="#151515" />
      </mesh>
      <mesh position={[100, 40, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[400, 200]} />
        <meshStandardMaterial color="#151515" />
      </mesh>

      {/* Lights */}
      <ambientLight intensity={0.05} />
      <spotLight
        position={[0, 60, 20]}
        angle={0.4}
        penumbra={0.5}
        intensity={10}
        castShadow
        shadow-mapSize={isMobile ? 512 : 2048} // smaller on mobile
      />
      <pointLight position={[0, 20, -80]} intensity={0.5} color="#444444" />

      {/* Grid */}
      <Grid
        position={[0, -7.95, 0]}
        args={[150, 150]}
        sectionColor="#333333"
        cellColor="#222222"
        sectionThickness={isMobile ? 1 : 1.5} // thinner on mobile
        infiniteGrid
        fadeDistance={isMobile ? 50 : 150} // smaller fade on mobile
      />

      {/* Contact Shadows */}
      <ContactShadows
        position={[0, -7.9, 0]}
        opacity={isMobile ? 0.5 : 0.8} // lighter on mobile
        scale={40}
        blur={isMobile ? 0.5 : 1.5} // lower blur on mobile
        far={15}
        color="#000000"
      />

      {/* Environment */}
      <Environment preset="night" />
    </>
  )
}
