import { useState, useEffect } from 'react'
import { useStore } from '../../store'

const SECTION_NAMES = ['ORBIT', 'SYSTEMS', 'MISSIONS', 'STATIONS', 'TERMINAL']

export default function StatusBar() {
  const fps = useStore((s) => s.fps)
  const activeSection = useStore((s) => s.activeSection)
  const gpuTier = useStore((s) => s.gpuTier)
  const events = useStore((s) => s.analyticsEvents.length)
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }))
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])

  const tierColor = gpuTier === 'high' ? 'var(--neon-green)' : gpuTier === 'medium' ? 'var(--neon-orange)' : '#ff4444'

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: 28, zIndex: 500,
      background: 'rgba(2,4,8,0.92)', borderTop: '1px solid rgba(0,212,255,0.12)',
      display: 'flex', alignItems: 'center', padding: '0 20px', gap: 24,
      fontFamily: 'var(--font-mono)', fontSize: 11,
    }}>
      <Item dot="var(--neon-green)" label="SYSTEMS ONLINE" />
      <Item label={`FPS: ${fps}`} valueColor={fps < 30 ? '#ff4444' : fps < 50 ? 'var(--neon-orange)' : 'var(--neon-green)'} />
      <Item label={`GPU: ${gpuTier.toUpperCase()}`} valueColor={tierColor} />
      <Item label={`SECTION: ${SECTION_NAMES[activeSection]}`} />
      <Item label={`ANALYTICS: ${events} EVT`} />
      <div style={{ marginLeft: 'auto', color: 'var(--text-secondary)' }}>{time} IST</div>
    </div>
  )
}

function Item({ dot, label, valueColor }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: dot, animation: 'blink 2s infinite', display: 'inline-block' }} />}
      <span style={{ color: valueColor || 'inherit' }}>{label}</span>
    </div>
  )
}
