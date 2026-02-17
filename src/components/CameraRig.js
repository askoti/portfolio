import { useRef, useState, useEffect, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export function CameraRig({ onIndexChange }) {
  const [targetIndex, setTargetIndex] = useState(0)
  const isTransitioning = useRef(false)
  const touchStart = useRef(0)

  const lerpPos = useRef(new THREE.Vector3(0, 0, 70))
  const lerpLook = useRef(new THREE.Vector3(0, 0, 0))

  const shots = useMemo(() => [
    { pos: [0, 0, 55], look: [0, 0, 0] },      
    { pos: [-55, 0, 0], look: [0, 0, 0] },     
    { pos: [0, 0, -55], look: [0, 0, 0] },     
    { pos: [55, 0, 0], look: [0, 0, 0] },      
    { pos: [0.1, 43, 0.1], look: [0, -10, 0] }
  ], [])

  useEffect(() => {
    const handleWheel = (e) => {
      if (isTransitioning.current) return
      
      let nextIndex = targetIndex
      if (e.deltaY > 0 && targetIndex < shots.length - 1) nextIndex++
      else if (e.deltaY < 0 && targetIndex > 0) nextIndex--

      if (nextIndex !== targetIndex) {
        setTargetIndex(nextIndex)
        if (onIndexChange) onIndexChange(nextIndex)
        isTransitioning.current = true
        setTimeout(() => (isTransitioning.current = false), 2000)
      }
    }

    const handleTouchStart = (e) => (touchStart.current = e.touches[0].clientY)
    const handleTouchMove = (e) => {
      const deltaY = touchStart.current - e.touches[0].clientY
      if (Math.abs(deltaY) > 20) {
        handleWheel({ deltaY })
        touchStart.current = e.touches[0].clientY
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: true })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: true })

    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
    }
  }, [targetIndex, shots.length, onIndexChange])

  useFrame((state) => {
    const targetP = new THREE.Vector3(...shots[targetIndex].pos)
    const targetL = new THREE.Vector3(...shots[targetIndex].look)

    const lerpFactor = window.innerWidth < 768 ? 0.05 : 0.035
    lerpPos.current.lerp(targetP, lerpFactor)
    lerpLook.current.lerp(targetL, lerpFactor)

    state.camera.position.copy(lerpPos.current)
    state.camera.lookAt(lerpLook.current)
  })

  return null
}
