import { useEffect, useRef, useState } from 'react'

const HISTORY_LEN = 30

function useMetric(base, variance, interval = 1500) {
  const [value, setValue] = useState(base)
  const [history, setHistory] = useState(() => Array.from({ length: HISTORY_LEN }, () => base + (Math.random() - 0.5) * variance))

  useEffect(() => {
    const t = setInterval(() => {
      const v = Math.max(0, Math.min(100, base + (Math.random() - 0.5) * variance * 2 + Math.sin(Date.now() / 5000) * variance * 0.5))
      setValue(v)
      setHistory(prev => [...prev.slice(1), v])
    }, interval)
    return () => clearInterval(t)
  }, [base, variance, interval])

  return { value, history }
}

function Sparkline({ history, color, height = 50 }) {
  const canvasRef = useRef()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const w = canvas.offsetWidth || 200
    const h = height
    canvas.width = w
    canvas.height = h
    ctx.clearRect(0, 0, w, h)

    const min = Math.min(...history)
    const max = Math.max(...history)
    const range = max - min || 1

    const points = history.map((v, i) => ({
      x: (i / (history.length - 1)) * w,
      y: h - ((v - min) / range) * (h - 8) - 4,
    }))

    // Fill
    ctx.beginPath()
    points.forEach(({ x, y }, i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath()
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, color + '33')
    grad.addColorStop(1, color + '00')
    ctx.fillStyle = grad
    ctx.fill()

    // Line
    ctx.beginPath()
    points.forEach(({ x, y }, i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))
    ctx.strokeStyle = color
    ctx.lineWidth = 1.5
    ctx.stroke()
  }, [history, color, height])

  return <canvas ref={canvasRef} style={{ width: '100%', height }} />
}

export default function DatadogSimulation() {
  const cpu = useMetric(62, 20)
  const mem = useMetric(71, 15)
  const lat = useMetric(112, 40)
  const err = useMetric(0.8, 1.5)

  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    const messages = [
      { text: 'Auto-scaling triggered: +2 pods', level: 'info' },
      { text: 'Latency returned to baseline', level: 'ok' },
      { text: 'Memory usage crossed 75% threshold', level: 'warn' },
      { text: 'Deployment app-service v2.3.4 success', level: 'ok' },
      { text: 'CPU spike detected on node-2', level: 'warn' },
    ]
    const t = setInterval(() => {
      if (Math.random() < 0.3) {
        const msg = messages[Math.floor(Math.random() * messages.length)]
        setAlerts(prev => [{ ...msg, time: new Date().toLocaleTimeString() }, ...prev.slice(0, 4)])
      }
    }, 2000)
    return () => clearInterval(t)
  }, [])

  const alertColor = (l) => l === 'ok' ? 'var(--neon-green)' : l === 'warn' ? 'var(--neon-orange)' : 'var(--text-secondary)'

  const MetricCard = ({ label, value, unit, color, hist, decimals = 0 }) => (
    <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(168,85,247,0.2)', borderRadius: 10, padding: 16 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)', letterSpacing: 1, marginBottom: 8, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color, textShadow: `0 0 10px ${color}`, marginBottom: 10 }}>
        {decimals ? value.toFixed(decimals) : Math.round(value)}{unit}
      </div>
      <Sparkline history={hist} color={color} />
    </div>
  )

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>LIVE METRICS — prod-cluster // Last 30s</span>
        <span style={{ color: 'var(--neon-green)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>● STREAMING</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
        <MetricCard label="CPU Utilization" value={cpu.value} unit="%" color="var(--neon-purple)" hist={cpu.history} />
        <MetricCard label="Memory Usage" value={mem.value} unit="%" color="var(--neon-blue)" hist={mem.history} />
        <MetricCard label="P95 Latency" value={lat.value} unit="ms" color="var(--neon-blue)" hist={lat.history} />
        <MetricCard label="Error Rate" value={err.value} unit="%" color="var(--neon-green)" hist={err.history} decimals={1} />
      </div>

      <div style={{ padding: 12, background: 'rgba(0,0,0,0.3)', borderRadius: 8, border: '1px solid rgba(168,85,247,0.15)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: 1 }}>RECENT ALERTS</div>
        {alerts.length === 0 && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', opacity: 0.5 }}>No alerts yet...</div>}
        {alerts.map((a, i) => (
          <div key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: alertColor(a.level), marginBottom: 4, opacity: 1 - i * 0.15 }}>
            <span style={{ color: 'var(--text-secondary)', marginRight: 8 }}>{a.time}</span>{a.text}
          </div>
        ))}
      </div>
    </div>
  )
}
