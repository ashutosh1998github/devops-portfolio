import { useEffect, useRef } from 'react'
import { useStore } from '../store'

export function useGpuTier() {
  const setGpuTier = useStore((s) => s.setGpuTier)
  const setFps = useStore((s) => s.setFps)
  const fpsRef = useRef([])
  const frameRef = useRef(null)
  const lastRef = useRef(performance.now())

  useEffect(() => {
    // Detect GPU tier via canvas benchmark
    const detectTier = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      if (!gl) { setGpuTier('low'); return }
      const ext = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''
      const r = renderer.toLowerCase()
      if (r.includes('nvidia') || r.includes('amd') || r.includes('radeon') ||
          r.includes('geforce') || r.includes('apple m')) {
        setGpuTier('high')
      } else if (r.includes('intel') || r.includes('mali') || r.includes('adreno')) {
        setGpuTier('medium')
      } else {
        setGpuTier('low')
      }
    }

    detectTier()

    // FPS monitoring
    let frameCount = 0
    let lastCheck = performance.now()

    const measureFps = (now) => {
      frameCount++
      if (now - lastCheck >= 1000) {
        const fps = Math.round((frameCount * 1000) / (now - lastCheck))
        setFps(fps)
        fpsRef.current.push(fps)
        if (fpsRef.current.length > 5) {
          const avg = fpsRef.current.reduce((a, b) => a + b, 0) / fpsRef.current.length
          if (avg < 30) setGpuTier('low')
          else if (avg < 50) setGpuTier('medium')
          fpsRef.current = []
        }
        frameCount = 0
        lastCheck = now
      }
      frameRef.current = requestAnimationFrame(measureFps)
    }

    frameRef.current = requestAnimationFrame(measureFps)
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current) }
  }, [setGpuTier, setFps])
}
