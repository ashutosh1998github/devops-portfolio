import { useRef, useEffect, Suspense, lazy } from 'react'
import { useStore } from './store'
import { useGpuTier } from './hooks/useGpuTier'
import { useAnalytics } from './analytics/useAnalytics'

// UI
import CustomCursor from './components/ui/CustomCursor'
import Nav from './components/ui/Nav'
import ScrollDots from './components/ui/ScrollDots'
import StatusBar from './components/ui/StatusBar'
import HeatmapOverlay from './components/ui/HeatmapOverlay'
import VisitorPanel from './components/ui/VisitorPanel'

// 3D Scene (lazy)
const SpaceScene = lazy(() => import('./scenes/SpaceScene'))

// Sections
import Hero from './components/sections/Hero'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'

export default function App() {
  const sectionsRef = useRef()
  const setActiveSection = useStore((s) => s.setActiveSection)
  const setIsMobile = useStore((s) => s.setIsMobile)

  useGpuTier()
  useAnalytics()

  // Scroll section detection
  useEffect(() => {
    const container = sectionsRef.current
    if (!container) return
    const handler = () => {
      const sections = container.querySelectorAll('.section')
      let current = 0
      sections.forEach((s, i) => {
        const rect = s.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.5) current = i
      })
      setActiveSection(current)
    }
    container.addEventListener('scroll', handler, { passive: true })
    return () => container.removeEventListener('scroll', handler)
  }, [setActiveSection])

  // Responsive
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setIsMobile])

  const navigateTo = (idx) => {
    const secs = sectionsRef.current?.querySelectorAll('.section')
    secs?.[idx]?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100vh',
      background: '#020408', overflow: 'hidden',
    }}>
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Background 3D Space */}
      <Suspense fallback={null}>
        <SpaceScene />
      </Suspense>

      {/* CSS nebula orbs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'rgba(0,212,255,0.04)', filter: 'blur(80px)', top: -100, left: -100, animation: 'float 10s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(168,85,247,0.06)', filter: 'blur(80px)', bottom: -80, right: -80, animation: 'float 8s ease-in-out infinite', animationDelay: '-3s' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(0,255,136,0.04)', filter: 'blur(60px)', top: '40%', left: '60%', animation: 'float 12s ease-in-out infinite', animationDelay: '-6s' }} />
      </div>

      {/* Navigation */}
      <Nav sectionsRef={sectionsRef} />
      <ScrollDots sectionsRef={sectionsRef} />

      {/* Main scrollable sections */}
      <div
        id="sections"
        ref={sectionsRef}
        style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          overflowY: 'scroll', scrollBehavior: 'smooth', scrollSnapType: 'y mandatory',
        }}
      >
        <Hero onNavigate={navigateTo} />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        {/* Padding for status bar */}
        <div style={{ height: 28 }} />
      </div>

      {/* Status bar */}
      <StatusBar />

      {/* Heatmap overlay */}
      <HeatmapOverlay />

      {/* Visitor panel (secret: Ctrl+Shift+V) */}
      <VisitorPanel />

      {/* Keyboard shortcuts */}
      <KeyboardShortcuts />
    </div>
  )
}

function KeyboardShortcuts() {
  const toggleHeatmap = useStore((s) => s.toggleHeatmap)
  useEffect(() => {
    const handler = (e) => {
      if (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.shiftKey && !e.target.matches('input, textarea')) {
        toggleHeatmap()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [toggleHeatmap])
  return null
}
