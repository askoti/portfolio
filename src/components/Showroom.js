"use client"

import { useState, useEffect, Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"

import { CameraRig } from "./CameraRig"
import { SceneEnvironment } from "./SceneEnvironment"
import { FloatingPlatform } from "./FloatingPlatform"
import { TechWall } from "./TechWall"

export default function Showroom() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [bootStep, setBootStep] = useState(0)

  // FIX: Lock the viewport height and prevent mobile bounce
  useEffect(() => {
    setMounted(true)

    const handleVisualViewportResize = () => {
      // Use the VisualViewport API if available, otherwise fallback to innerHeight
      const vv = window.visualViewport
      const height = vv ? vv.height : window.innerHeight
      document.documentElement.style.setProperty("--vh", `${height * 0.01}px`)
    }

    handleVisualViewportResize()
    
    window.addEventListener("resize", handleVisualViewportResize)
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", handleVisualViewportResize)
    }

    // Prevent pulling the page down (overscroll) which shows black bars
    document.body.style.overflow = "hidden"
    document.body.style.overscrollBehavior = "none"

    return () => {
      window.removeEventListener("resize", handleVisualViewportResize)
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", handleVisualViewportResize)
      }
    }
  }, [])

  // Cinematic boot sequence
  useEffect(() => {
    const steps = [400, 800, 1200, 1600, 2000]
    steps.forEach((time, i) => {
      setTimeout(() => setBootStep(i + 1), time)
    })
    const finish = setTimeout(() => setIntroDone(true), 2400)
    return () => clearTimeout(finish)
  }, [])

  if (!mounted)
    return <div style={{ background: "#000", width: "100vw", height: "100vh" }} />

  return (
    <div 
      style={{ 
        width: "100vw", 
        // FIX: Use the dynamic variable to kill black bars
        height: "calc(var(--vh, 1vh) * 100)", 
        position: "fixed", 
        top: 0,
        left: 0,
        background: "#000",
        overflow: "hidden",
        touchAction: "none" // Prevents browser scroll interference
      }}
    >
      {/* ===== INTRO OVERLAY ===== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "8%",
          color: "#00ffff",
          fontFamily: "monospace",
          letterSpacing: "0.15em",
          zIndex: 20,
          opacity: introDone ? 0 : 1,
          transition: "opacity 1s ease",
          pointerEvents: introDone ? "none" : "auto"
        }}
      >
        <div style={{ fontSize: "0.9rem", color: "#666", marginBottom: 20 }}>
          SYSTEM BOOT v3.4.2
        </div>
        {bootStep >= 1 && <div>INITIALIZING CORE...</div>}
        {bootStep >= 2 && <div>LOADING ENVIRONMENT...</div>}
        {bootStep >= 3 && <div>MOUNTING 3D MODULES...</div>}
        {bootStep >= 4 && <div>ACTIVATING INTERFACE...</div>}
        {bootStep >= 5 && (
          <div style={{ color: "#ffffff", marginTop: 10 }}>
            SYSTEM ONLINE
          </div>
        )}
      </div>

      {/* ===== 3D SCENE ===== */}
      <Canvas
        shadows
        camera={{ fov: 45, near: 0.5, far: 2100, position: [0, 15, 120] }}
        dpr={[1, 1.5]}
        // Optimized for mobile performance
        gl={{ 
          powerPreference: "high-performance",
          antialias: false,
          stencil: false,
          depth: true
        }}
      >
        <color attach="background" args={["#000000"]} />

        <Suspense fallback={null}>
          <CameraRig onIndexChange={setCurrentIndex} />
          <SceneEnvironment />
          <FloatingPlatform activeIndex={currentIndex} />
          <TechWall />
          <Environment preset="night" />
        </Suspense>

        <EffectComposer disableNormalPass>
          <Bloom intensity={1.2} luminanceThreshold={0.2} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  )
}