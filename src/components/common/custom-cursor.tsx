"use client"

import { useEffect, useState } from "react"

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [circlePosition, setCirclePosition] = useState({ x: 0, y: 0 })
  const [isHoveringButton, setIsHoveringButton] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })

      const target = e.target as HTMLElement
      const isButton =
        target.tagName === "BUTTON" || target.closest("button") !== null || target.getAttribute("role") === "button"
      setIsHoveringButton(isButton)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  useEffect(() => {
    const animate = () => {
      setCirclePosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.04,
        y: prev.y + (mousePosition.y - prev.y) * 0.04,
      }))
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [mousePosition, circlePosition])

  return (
    <>
      {/* Ponto principal do cursor */}
      <div
        className="pointer-events-none fixed z-999 h-2 w-2 rounded-full bg-white mix-blend-difference"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Círculo que segue com atraso */}
      <div
        className="pointer-events-none fixed z-999 h-14 w-14 rounded-full border border-white transition-transform duration-300 mix-blend-difference"
        style={{
          left: `${circlePosition.x}px`,
          top: `${circlePosition.y}px`,
          transform: `translate(-50%, -50%) scale(${isHoveringButton ? 0.5 : 1})`,
        }}
      />
    </>
  )
}
