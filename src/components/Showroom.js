"use client"

import React, { Suspense, useState, useRef, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Html, useProgress, Sphere } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"

import { CameraRig } from "./CameraRig"
import { SceneEnvironment } from "./SceneEnvironment"
import { FloatingPlatform } from "./FloatingPlatform"
import { TechWall } from "./TechWall"

// Fancy animated loader overlay
function LoaderOverlay() {
  const { progress } = useProgress()
  const sphereRef = useRef()

  // Rotate sphere for visual effect
  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.5
      sphereRef.current.rotation.y += delta * 0.7
    }
  })

  return (
    <Html center>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontFamily: "sans-serif",
          textAlign: "center",
        }}
      >
        {/* 3D spinning sphere */}
        <Canvas
          style={{ width: 100, height: 100 }}
          camera={{ fov: 40, near: 0.1, far: 10 }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Sphere ref={sphereRef} args={[1.5, 32, 32]}>
            <meshStandardMaterial
              color="#EDEDED"
              roughness={0.2}
              metalness={0.8}
              emissive="#EDEDED"
              emissiveIntensity={0.3}
            />
          </Sphere>
        </Canvas>

        {/* Loading text */}
        <div style={{ marginTop: 12, fontSize: "1.3rem" }}>
          Loading {Math.round(progress)}%
        </div>

        {/* Progress bar */}
        <div
          style={{
            marginTop: 8,
            width: 150,
            height: 8,
            background: "#222",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "#00ffff",
              borderRadius: 4,
              transition: "width 0.2s ease-out",
            }}
          />
        </div>
      </div>
    </Html>
  )
}

export default function Showroom() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const indexRef = useRef(0)
  const [canvasHeight, setCanvasHeight] = useState(0)

  useEffect(() => {
    const updateHeight = () => setCanvasHeight(window.innerHeight)
    updateHeight()
    window.addEventListener("resize", updateHeight)
    return () => window.removeEventListener("resize", updateHeight)
  }, [])

  const handleIndexChange = (index) => {
    if (indexRef.current !== index) {
      indexRef.current = index
      setTimeout(() => setCurrentIndex(index), 50)
    }
  }

  if (canvasHeight === 0) return null

  return (
    <div style={{ width: "100%", height: canvasHeight, position: "relative" }}>
      <Canvas
        shadows
        camera={{ fov: 40, near: 0.5, far: 2100 }}
        dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.5)}
      >
        <color attach="background" args={["#000000"]} />

        <Suspense fallback={<LoaderOverlay />}>
          <CameraRig onIndexChange={handleIndexChange} />
          <SceneEnvironment />
          <FloatingPlatform activeIndex={currentIndex} />
          <TechWall />
          <Environment preset="night" />
        </Suspense>

        <EffectComposer>
          <Bloom
            intensity={typeof window !== "undefined" && window.innerWidth < 768 ? 0.5 : 1.5}
            luminanceThreshold={0.15}
            radius={0.85}
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
