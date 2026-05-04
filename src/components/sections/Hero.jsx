import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../../store'

const STATS = [
  { num: '2+',    label: 'Years DevOps' },
  { num: '4',     label: 'Live Projects' },
  { num: '99.9%', label: 'Uptime SLA' },
  { num: '10+',   label: 'AWS Services' },
]

export default function Hero({ onNavigate }) {
  const track = useStore((s) => s.recordEvent)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])

  return (
    <section className="section" id="hero" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      padding: isMobile ? '90px 20px 60px' : '100px 40px 60px',
      position: 'relative',
    }}>
      {/* Scanline */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,212,255,0.008) 2px, rgba(0,212,255,0.008) 4px)',
      }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: isMobile ? 9 : 12, letterSpacing: isMobile ? 2 : 4, marginBottom: 20 }}>
        ▸ DEVOPS ENGINEER · AWS · KUBERNETES · TERRAFORM
      </motion.div>

      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          fontFamily: 'var(--font-display)', fontWeight: 900,
          fontSize: isMobile ? 'clamp(38px, 12vw, 58px)' : 'clamp(48px, 6.5vw, 88px)',
          lineHeight: 1.05, marginBottom: 16,
          color: 'var(--text-primary)', letterSpacing: -1,
        }}>
        ASHUTOSH<br />
        <span style={{ color: 'var(--neon-blue)', textShadow: '0 0 40px var(--neon-blue), 0 0 80px rgba(0,212,255,0.3)' }}>
          BANSWAL
        </span>
      </motion.h1>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        style={{ fontSize: isMobile ? 14 : 17, color: 'var(--text-secondary)', maxWidth: 540, lineHeight: 1.75, marginBottom: 10 }}>
        DevOps Engineer with hands-on expertise in AWS cloud infrastructure, CI/CD automation, container orchestration, and Infrastructure as Code.
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
        style={{ fontSize: isMobile ? 11 : 13, color: 'var(--neon-green)', fontFamily: 'var(--font-mono)', marginBottom: isMobile ? 28 : 40, letterSpacing: 1 }}>
        📍 Pune / Remote — Open to Relocate
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        style={{ display: 'flex', gap: 12, marginBottom: isMobile ? 40 : 64, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => { onNavigate(3); track('cta_click', { btn: 'view_projects' }) }}
          style={{
            padding: isMobile ? '12px 24px' : '14px 36px', borderRadius: 6, border: 'none',
            background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
            color: '#fff', fontFamily: 'var(--font-display)', fontSize: isMobile ? 11 : 13,
            fontWeight: 700, letterSpacing: 2, cursor: 'pointer',
            boxShadow: '0 0 24px rgba(0,212,255,0.3)', transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,212,255,0.5)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(0,212,255,0.3)' }}>
          VIEW PROJECTS
        </button>
        <button
          onClick={() => { onNavigate(4); track('cta_click', { btn: 'terminal' }) }}
          style={{
            padding: isMobile ? '12px 24px' : '14px 36px', borderRadius: 6, cursor: 'pointer',
            background: 'transparent', border: '1px solid var(--neon-blue)',
            color: 'var(--neon-blue)', fontFamily: 'var(--font-display)', fontSize: isMobile ? 11 : 13,
            fontWeight: 700, letterSpacing: 2, transition: 'all 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,212,255,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)' }}>
          OPEN TERMINAL
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.3 }}
        style={{ display: 'flex', gap: isMobile ? 24 : 56, justifyContent: 'center', flexWrap: 'wrap' }}>
        {STATS.map(({ num, label }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: isMobile ? 22 : 32, fontWeight: 700,
              color: 'var(--neon-blue)', textShadow: '0 0 20px var(--neon-blue)',
            }}>{num}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: isMobile ? 8 : 10, color: 'var(--text-secondary)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll hint */}
      {!isMobile && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 2, duration: 1 }}
          style={{
            position: 'absolute', bottom: 44, left: '50%', transform: 'translateX(-50%)',
            fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)',
            letterSpacing: 3, textTransform: 'uppercase',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
          <span>SCROLL TO EXPLORE</span>
          <div style={{ width: 1, height: 36, background: 'linear-gradient(var(--neon-blue), transparent)', animation: 'float 2s ease-in-out infinite' }} />
        </motion.div>
      )}
    </section>
  )
}
