import { useRef, useEffect } from 'react'
import { useStore } from '../../store'

export default function HeatmapOverlay() {
  const canvasRef = useRef()
  const points = useStore((s) => s.heatmapPoints)
  const show = useStore((s) => s.showHeatmap)

  useEffect(() => {
    if (!show || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw heat blobs
    points.forEach(({ x, y }) => {
      const px = (x / 100) * canvas.width
      const py = (y / 100) * canvas.height
      const r = 30
      const grad = ctx.createRadialGradient(px, py, 0, px, py, r)
      grad.addColorStop(0, 'rgba(255,0,0,0.08)')
      grad.addColorStop(0.5, 'rgba(255,100,0,0.04)')
      grad.addColorStop(1, 'transparent')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(px, py, r, 0, Math.PI * 2)
      ctx.fill()
    })
  }, [points, show])

  if (!show) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 900, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute', top: 80, left: 24,
        background: 'rgba(2,4,8,0.9)', border: '1px solid rgba(255,107,53,0.4)',
        borderRadius: 8, padding: '12px 16px',
        fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--neon-orange)',
      }}>
        🔥 HEATMAP MODE — {points.length} data points
      </div>
    </div>
  )
}
