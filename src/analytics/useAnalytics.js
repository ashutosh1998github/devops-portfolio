import { useEffect, useCallback } from 'react'
import { useStore } from '../store'

export function useAnalytics() {
  const recordEvent = useStore((s) => s.recordEvent)
  const addHeatmapPoint = useStore((s) => s.addHeatmapPoint)
  const setScrollDepth = useStore((s) => s.setScrollDepth)

  const track = useCallback((type, data = {}) => {
    recordEvent(type, data)
    // In production: POST to /api/analytics
    // fetch('/api/analytics', { method: 'POST', body: JSON.stringify({ type, data }) })
  }, [recordEvent])

  useEffect(() => {
    // Mouse heatmap
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      addHeatmapPoint(x, y)
    }
    // Clicks
    const onClick = (e) => track('click', {
      x: (e.clientX / window.innerWidth * 100).toFixed(1),
      y: (e.clientY / window.innerHeight * 100).toFixed(1),
      target: e.target.tagName,
    })
    // Scroll depth
    const onScroll = (e) => {
      const el = e.target
      const depth = Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100)
      setScrollDepth(depth)
      if (depth % 25 === 0) track('scroll_depth', { depth })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('click', onClick)
    document.getElementById('sections')?.addEventListener('scroll', onScroll, { passive: true })

    // Session start
    track('session_start', { ua: navigator.userAgent.slice(0, 80), vw: window.innerWidth })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
    }
  }, [track, addHeatmapPoint, setScrollDepth])

  return { track }
}
