import { useEffect, useRef } from 'react'
import { useStore } from '../../store'

export default function CustomCursor() {
  const dotRef = useRef()
  const ringRef = useRef()
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      useStore.getState().setCursorPos(e.clientX, e.clientY)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }
    window.addEventListener('mousemove', move, { passive: true })

    let raf
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: -4, left: -4, width: 8, height: 8,
        borderRadius: '50%', background: 'var(--neon-blue)',
        pointerEvents: 'none', zIndex: 9999, mixBlendMode: 'screen',
        boxShadow: '0 0 8px var(--neon-blue)',
        willChange: 'transform',
      }} />
      <div ref={ringRef} style={{
        position: 'fixed', top: -20, left: -20, width: 40, height: 40,
        borderRadius: '50%', border: '1px solid rgba(0,212,255,0.6)',
        pointerEvents: 'none', zIndex: 9998,
        transition: 'border-color 0.2s',
        willChange: 'transform',
      }} />
    </>
  )
}
