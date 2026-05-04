import { useState, useEffect, useRef } from 'react'

const INITIAL_PODS = { n1: [true, true, true], n2: [true, true], n3: [true, true, true] }

export default function K8sSimulation() {
  const [pods, setPods] = useState(INITIAL_PODS)
  const [cpuLoad, setCpuLoad] = useState(45)
  const [event, setEvent] = useState('')
  const timerRef = useRef()

  const totalPods = pods.n1.length + pods.n2.length + pods.n3.length

  // Auto fluctuate CPU
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCpuLoad(prev => {
        const delta = (Math.random() - 0.5) * 8
        return Math.max(10, Math.min(95, prev + delta))
      })
    }, 2000)
    return () => clearInterval(timerRef.current)
  }, [])

  const scaleUp = () => {
    setPods(prev => ({
      n1: prev.n1.length < 5 ? [...prev.n1, false] : prev.n1,
      n2: prev.n2.length < 5 ? [...prev.n2, false] : prev.n2,
      n3: prev.n3,
    }))
    setCpuLoad(p => Math.min(95, p + 15))
    setEvent('⬆ HPA scaling up — adding pods...')
    setTimeout(() => {
      setPods(prev => ({ n1: prev.n1.map(() => true), n2: prev.n2.map(() => true), n3: prev.n3 }))
      setEvent('✓ Scale up complete')
      setTimeout(() => setEvent(''), 2000)
    }, 1200)
  }

  const scaleDown = () => {
    setPods(prev => ({
      n1: prev.n1.length > 1 ? prev.n1.slice(0, -1) : prev.n1,
      n2: prev.n2.length > 1 ? prev.n2.slice(0, -1) : prev.n2,
      n3: prev.n3,
    }))
    setCpuLoad(p => Math.max(10, p - 20))
    setEvent('⬇ HPA scaling down — terminating pods...')
    setTimeout(() => { setEvent('✓ Scale down complete'); setTimeout(() => setEvent(''), 2000) }, 1000)
  }

  const cpuColor = cpuLoad > 75 ? 'var(--neon-orange)' : cpuLoad > 50 ? 'var(--neon-blue)' : 'var(--neon-green)'

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--neon-blue)', letterSpacing: 1 }}>
          prod-cluster // EKS
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={scaleUp} style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid var(--neon-green)', color: 'var(--neon-green)', background: 'transparent', fontFamily: 'var(--font-mono)', fontSize: 11, cursor: 'pointer' }}>↑ SCALE UP</button>
          <button onClick={scaleDown} style={{ padding: '6px 14px', borderRadius: 6, border: '1px solid var(--neon-orange)', color: 'var(--neon-orange)', background: 'transparent', fontFamily: 'var(--font-mono)', fontSize: 11, cursor: 'pointer' }}>↓ SCALE DOWN</button>
        </div>
      </div>

      {/* Nodes */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        {Object.entries(pods).map(([nodeId, nodePods], ni) => (
          <div key={nodeId} style={{ background: 'rgba(0,212,255,0.03)', border: '1px solid rgba(0,212,255,0.12)', borderRadius: 8, padding: 12 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)', marginBottom: 8 }}>
              NODE-{ni + 1} // t3.large
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {nodePods.map((running, pi) => (
                <div key={pi} style={{
                  width: 18, height: 18, borderRadius: 4,
                  background: running ? 'rgba(0,255,136,0.2)' : 'rgba(255,107,53,0.2)',
                  border: `1px solid ${running ? 'var(--neon-green)' : 'var(--neon-orange)'}`,
                  animation: !running ? 'blink 1s infinite' : 'none',
                  transition: 'all 0.4s',
                }} title={`pod-${nodeId}-${pi}`} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* HPA meter */}
      <div style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.12)', borderRadius: 8, padding: 14, marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 10 }}>
          <span>HPA — HORIZONTAL POD AUTOSCALER</span>
          <span style={{ color: 'var(--neon-blue)' }}>Total Pods: <strong style={{ color: 'var(--text-primary)' }}>{totalPods}</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', minWidth: 80 }}>CPU: {Math.round(cpuLoad)}%</span>
          <div style={{ flex: 1, height: 8, background: 'rgba(0,212,255,0.08)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ width: `${cpuLoad}%`, height: '100%', borderRadius: 4, background: `linear-gradient(90deg, var(--neon-green), ${cpuColor})`, transition: 'width 1s ease, background 0.5s' }} />
          </div>
        </div>
      </div>

      {/* Event log */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ padding: 12, background: 'rgba(0,255,136,0.04)', border: '1px solid rgba(0,255,136,0.12)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 11 }}>
          <div style={{ color: 'var(--neon-green)', marginBottom: 4 }}>● HEALTHY</div>
          <div style={{ color: 'var(--text-secondary)' }}>{event || 'All pods passing health checks'}</div>
        </div>
        <div style={{ padding: 12, background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.12)', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 11 }}>
          <div style={{ color: 'var(--neon-blue)', marginBottom: 4 }}>▸ NAMESPACE: production</div>
          <div style={{ color: 'var(--text-secondary)' }}>Deployment: app-service v2.3.4</div>
        </div>
      </div>
    </div>
  )
}
