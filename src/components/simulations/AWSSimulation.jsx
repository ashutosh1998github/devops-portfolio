import { useEffect, useRef, useState } from 'react'

export default function AWSSimulation() {
  const [rps, setRps] = useState(0)
  const [activeServer, setActiveServer] = useState(null)
  const intervalRef = useRef()

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const r = Math.floor(Math.random() * 500 + 200)
      setRps(r)
      setActiveServer(Math.floor(Math.random() * 3) + 1)
      setTimeout(() => setActiveServer(null), 600)
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [])

  const box = (content, color, borderColor) => ({
    padding: '12px 16px', borderRadius: 8, border: `1px solid ${borderColor}`,
    background: `${color}11`, color, fontFamily: 'var(--font-mono)', fontSize: 12,
    flex: 1, textAlign: 'center', minWidth: 100,
  })

  return (
    <div style={{ padding: 24 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 20, letterSpacing: 1 }}>
        AWS 3-TIER ARCHITECTURE // LIVE TRAFFIC SIMULATION
      </div>

      {/* Layer: ALB */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--neon-green)', letterSpacing: 2, marginBottom: 8, textTransform: 'uppercase' }}>
          ▸ Internet Gateway + ALB
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ ...box('ALB • Application Load Balancer • HTTPS :443', '#FF9900', '#FF9900'), flex: 1, lineHeight: 1.5 }}>
            <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>ALB</div>
            <div style={{ fontWeight: 700 }}>Application Load Balancer</div>
            <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>HTTPS :443 • Multi-AZ</div>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <div style={{ textAlign: 'center', color: 'var(--neon-blue)', fontSize: 20, margin: '4px 0', opacity: 0.6 }}>↓ ↓ ↓</div>

      {/* Layer: EC2 */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--neon-green)', letterSpacing: 2, marginBottom: 8, textTransform: 'uppercase' }}>
          ▸ Private Subnet — EC2 Auto Scaling Group
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{
              ...box(``, '#00d4ff', '#00d4ff'), flex: 1,
              boxShadow: activeServer === n ? '0 0 20px rgba(0,212,255,0.5)' : 'none',
              transition: 'box-shadow 0.3s',
            }}>
              <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>EC2 t3.medium</div>
              <div style={{ fontWeight: 700 }}>App Server {n}</div>
              <div style={{ fontSize: 10, marginTop: 6, color: activeServer === n ? 'var(--neon-orange)' : 'var(--neon-green)', transition: 'color 0.3s' }}>
                ● {activeServer === n ? 'PROCESSING' : 'IDLE'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div style={{ textAlign: 'center', color: 'var(--neon-purple)', fontSize: 20, margin: '4px 0', opacity: 0.6 }}>↓ ↓ ↓</div>

      {/* Layer: DB */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--neon-green)', letterSpacing: 2, marginBottom: 8, textTransform: 'uppercase' }}>
          ▸ Database Subnet
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ ...box('', '#a855f7', '#a855f7'), flex: 2 }}>
            <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>RDS Multi-AZ</div>
            <div style={{ fontWeight: 700 }}>PostgreSQL Primary</div>
            <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>port: 5432</div>
          </div>
          <div style={{ ...box('', '#a855f7', '#a855f7'), flex: 2, opacity: 0.5 }}>
            <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>RDS Multi-AZ</div>
            <div style={{ fontWeight: 700 }}>PostgreSQL Replica</div>
            <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>Standby</div>
          </div>
          <div style={{ ...box('', '#00ff88', '#00ff88'), flex: 2 }}>
            <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>S3 + CloudFront</div>
            <div style={{ fontWeight: 700 }}>Static Assets</div>
            <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>CDN Edge</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        padding: '12px 16px', background: 'rgba(0,212,255,0.04)',
        border: '1px solid rgba(0,212,255,0.1)', borderRadius: 8,
        fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span>▸ Live simulation: Requests flowing ALB → EC2 → RDS</span>
        <span style={{ color: 'var(--neon-blue)' }}>RPS: {rps}</span>
      </div>
    </div>
  )
}
