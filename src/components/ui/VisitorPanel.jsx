import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── CONFIG ──────────────────────────────────────
// Press Ctrl+Shift+V to open the visitor panel (only you know this)
const SECRET_KEY = 'v'

// We store visits in localStorage. Each page load = 1 visit entry.
// Also tries to detect LinkedIn referrer (works if user clicks your
// LinkedIn profile link that has ?ref=linkedin appended).
// ─────────────────────────────────────────────────

function getStoredVisits() {
  try {
    const raw = localStorage.getItem('ab_portfolio_visits')
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function recordVisit() {
  const visits = getStoredVisits()
  const ref = document.referrer || ''
  const search = window.location.search || ''
  const isLinkedIn = ref.includes('linkedin') || search.includes('linkedin') || search.includes('ref=li')
  const ua = navigator.userAgent.slice(0, 80)
  const entry = {
    time: new Date().toISOString(),
    referrer: ref || (search.includes('ref=li') ? 'linkedin (direct link)' : 'direct'),
    isLinkedIn,
    ua,
    path: window.location.pathname,
  }
  visits.push(entry)
  // Keep last 200 entries
  const trimmed = visits.slice(-200)
  try { localStorage.setItem('ab_portfolio_visits', JSON.stringify(trimmed)) } catch {}
  return trimmed
}

export default function VisitorPanel() {
  const [open, setOpen] = useState(false)
  const [visits, setVisits] = useState([])
  const [tab, setTab] = useState('overview') // 'overview' | 'log'

  // Record this visit once
  useEffect(() => {
    const all = recordVisit()
    setVisits(all)
  }, [])

  // Secret keyboard shortcut: Ctrl + Shift + V
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === SECRET_KEY) {
        setOpen(o => !o)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const total = visits.length
  const linkedin = visits.filter(v => v.isLinkedIn).length
  const direct = total - linkedin
  const today = visits.filter(v => new Date(v.time).toDateString() === new Date().toDateString()).length

  const clearVisits = () => {
    localStorage.removeItem('ab_portfolio_visits')
    setVisits([])
  }

  const statBox = (label, value, color = 'var(--neon-blue)') => (
    <div style={{
      background: 'rgba(0,0,0,0.4)', border: `1px solid ${color}30`,
      borderRadius: 10, padding: '14px 18px', textAlign: 'center',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color, textShadow: `0 0 12px ${color}` }}>
        {value}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 4 }}>
        {label}
      </div>
    </div>
  )

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed', bottom: 48, right: 24, zIndex: 900,
            width: 360, background: 'rgba(3,10,22,0.97)',
            border: '1px solid rgba(0,212,255,0.3)', borderRadius: 16,
            backdropFilter: 'blur(24px)',
            boxShadow: '0 0 60px rgba(0,212,255,0.12)',
            fontFamily: 'var(--font-mono)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '12px 18px', borderBottom: '1px solid rgba(0,212,255,0.12)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--neon-blue)', letterSpacing: 2, fontWeight: 700 }}>📊 VISITOR ANALYTICS</div>
              <div style={{ fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 1, marginTop: 2 }}>PRIVATE — Ctrl+Shift+V to hide</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: 16, cursor: 'pointer' }}>✕</button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,212,255,0.1)' }}>
            {['overview','log'].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: '9px', border: 'none',
                background: tab === t ? 'rgba(0,212,255,0.08)' : 'transparent',
                color: tab === t ? 'var(--neon-blue)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 2,
                textTransform: 'uppercase', cursor: 'pointer',
                borderBottom: tab === t ? '2px solid var(--neon-blue)' : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
                {t}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{ padding: 16, maxHeight: 340, overflowY: 'auto' }}>
            {tab === 'overview' && (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
                  {statBox('Total Visits', total)}
                  {statBox('Today', today, 'var(--neon-green)')}
                  {statBox('From LinkedIn', linkedin, '#0077b5')}
                  {statBox('Direct / Other', direct, 'var(--neon-purple)')}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-secondary)', lineHeight: 1.7, padding: '10px 14px', background: 'rgba(0,212,255,0.04)', borderRadius: 8, border: '1px solid rgba(0,212,255,0.1)' }}>
                  <div style={{ color: 'var(--neon-blue)', marginBottom: 6, letterSpacing: 1 }}>HOW TO TRACK LINKEDIN</div>
                  Add <span style={{ color: 'var(--neon-green)' }}>?ref=li</span> to your portfolio URL when posting on LinkedIn.<br/>
                  e.g. <span style={{ color: 'var(--neon-green)' }}>yoursite.com?ref=li</span><br/>
                  Visitors via that link will be counted as LinkedIn.
                </div>
                <button onClick={clearVisits} style={{
                  marginTop: 12, width: '100%', padding: '8px',
                  background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.3)',
                  borderRadius: 8, color: 'var(--neon-orange)', fontSize: 10,
                  fontFamily: 'var(--font-mono)', cursor: 'pointer', letterSpacing: 1,
                }}>
                  CLEAR ALL VISIT DATA
                </button>
              </div>
            )}

            {tab === 'log' && (
              <div>
                {visits.length === 0 && (
                  <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 11, padding: 20 }}>No visits recorded yet.</div>
                )}
                {[...visits].reverse().map((v, i) => (
                  <div key={i} style={{
                    padding: '8px 10px', marginBottom: 6,
                    background: 'rgba(0,0,0,0.3)', borderRadius: 6,
                    border: `1px solid ${v.isLinkedIn ? 'rgba(0,119,181,0.3)' : 'rgba(0,212,255,0.08)'}`,
                    fontSize: 10,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ color: v.isLinkedIn ? '#0096d6' : 'var(--neon-green)' }}>
                        {v.isLinkedIn ? '💼 LinkedIn' : '🌐 Direct'}
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {new Date(v.time).toLocaleDateString()} {new Date(v.time).toLocaleTimeString()}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      ref: {v.referrer || 'direct'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer note */}
          <div style={{ padding: '8px 16px', borderTop: '1px solid rgba(0,212,255,0.08)', fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 1 }}>
            ⚠ Data stored in this browser only — clears if browser data cleared
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
