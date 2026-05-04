import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store'

const NAV_ITEMS = [
  { label: 'ORBIT',    idx: 0 },
  { label: 'SYSTEMS',  idx: 1 },
  { label: 'MISSIONS', idx: 2 },
  { label: 'STATIONS', idx: 3 },
  { label: 'TERMINAL', idx: 4 },
]

function LogoMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <defs>
        <radialGradient id="nbg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d1f3c"/>
          <stop offset="100%" stopColor="#020408"/>
        </radialGradient>
        <radialGradient id="nglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
        </radialGradient>
        <filter id="nblur"><feGaussianBlur stdDeviation="1.5"/></filter>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#nbg)" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.5"/>
      <circle cx="32" cy="32" r="18" fill="url(#nglow)" filter="url(#nblur)"/>
      {/* Orbit ellipse */}
      <ellipse cx="32" cy="32" rx="24" ry="9" fill="none" stroke="#00d4ff" strokeWidth="0.9" strokeOpacity="0.55" strokeDasharray="3,2"/>
      {/* Planet */}
      <circle cx="32" cy="32" r="9" fill="#0a2040"/>
      <circle cx="32" cy="32" r="9" fill="none" stroke="#00d4ff" strokeWidth="1.5"/>
      <circle cx="32" cy="32" r="5" fill="#00d4ff" opacity="0.9"/>
      {/* Orbiting moon */}
      <circle cx="56" cy="32" r="3" fill="#a855f7"/>
      {/* Stars */}
      <circle cx="9" cy="11" r="1" fill="white" opacity="0.7"/>
      <circle cx="53" cy="9" r="0.8" fill="white" opacity="0.6"/>
      <circle cx="7" cy="51" r="0.7" fill="white" opacity="0.5"/>
      <circle cx="56" cy="53" r="1" fill="white" opacity="0.7"/>
      <circle cx="19" cy="6" r="0.7" fill="#00d4ff" opacity="0.9"/>
      <circle cx="47" cy="57" r="0.7" fill="#a855f7" opacity="0.9"/>
    </svg>
  )
}

export default function Nav({ sectionsRef }) {
  const activeSection = useStore((s) => s.activeSection)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  const go = (idx) => {
    sectionsRef.current?.querySelectorAll('.section')?.[idx]?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: isMobile ? '14px 20px' : '16px 48px',
          background: 'linear-gradient(rgba(2,4,8,0.92), transparent)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Logo mark + name */}
        <div
          onClick={() => go(0)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
        >
          <LogoMark />
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: isMobile ? 13 : 15, fontWeight: 900,
              color: 'var(--neon-blue)', letterSpacing: 1.5,
              textShadow: '0 0 16px var(--neon-blue)',
              lineHeight: 1.1,
            }}>
              ASHUTOSH
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: isMobile ? 8 : 9,
              color: 'var(--text-secondary)', letterSpacing: 3, textTransform: 'uppercase',
            }}>
              DevOps Engineer
            </div>
          </div>
        </div>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: 28 }}>
            {NAV_ITEMS.map(({ label, idx }) => (
              <button key={label} onClick={() => go(idx)} style={{
                background: 'none', border: 'none', padding: '4px 0',
                fontFamily: 'var(--font-mono)', fontSize: 11,
                color: activeSection === idx ? 'var(--neon-blue)' : 'var(--text-secondary)',
                letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer',
                textShadow: activeSection === idx ? '0 0 10px var(--neon-blue)' : 'none',
                transition: 'all 0.3s',
                borderBottom: activeSection === idx ? '1px solid var(--neon-blue)' : '1px solid transparent',
              }}>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop status / Mobile hamburger */}
        {!isMobile ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--neon-green)', display: 'inline-block', animation: 'blink 2s infinite' }} />
            ONLINE
          </div>
        ) : (
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{
              background: 'none', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 6,
              padding: '6px 10px', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', gap: 4,
            }}
          >
            {[0,1,2].map(i => (
              <div key={i} style={{
                width: 18, height: 1.5, background: 'var(--neon-blue)',
                transform: menuOpen && i === 0 ? 'rotate(45deg) translate(4px, 4px)' : menuOpen && i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
                transition: 'all 0.3s',
                transformOrigin: 'center',
              }} />
            ))}
          </button>
        )}
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', top: 72, left: 16, right: 16, zIndex: 499,
              background: 'rgba(5,15,30,0.97)', border: '1px solid rgba(0,212,255,0.2)',
              borderRadius: 12, backdropFilter: 'blur(20px)',
              padding: '8px 0', overflow: 'hidden',
            }}
          >
            {NAV_ITEMS.map(({ label, idx }) => (
              <button key={label} onClick={() => go(idx)} style={{
                display: 'block', width: '100%', padding: '14px 24px',
                background: activeSection === idx ? 'rgba(0,212,255,0.08)' : 'none',
                border: 'none', textAlign: 'left',
                fontFamily: 'var(--font-mono)', fontSize: 13,
                color: activeSection === idx ? 'var(--neon-blue)' : 'var(--text-secondary)',
                letterSpacing: 3, textTransform: 'uppercase', cursor: 'pointer',
                borderLeft: activeSection === idx ? '2px solid var(--neon-blue)' : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
