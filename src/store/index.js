import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // Navigation
  activeSection: 0,
  setActiveSection: (idx) => set({ activeSection: idx }),

  // Performance tier
  gpuTier: 'high', // 'high' | 'medium' | 'low'
  setGpuTier: (tier) => set({ gpuTier: tier }),

  fps: 60,
  setFps: (fps) => set({ fps }),

  isMobile: window.innerWidth < 768,
  setIsMobile: (v) => set({ isMobile: v }),

  // Projects
  activeProject: 0,
  setActiveProject: (idx) => set({ activeProject: idx }),

  // Terminal
  terminalHistory: [],
  addTerminalLine: (line) => set((s) => ({
    terminalHistory: [...s.terminalHistory, line]
  })),
  clearTerminal: () => set({ terminalHistory: [] }),

  // Analytics
  analyticsEvents: [],
  recordEvent: (type, data = {}) => set((s) => ({
    analyticsEvents: [...s.analyticsEvents, {
      type,
      data,
      timestamp: Date.now(),
      session: s.sessionId,
    }]
  })),
  sessionId: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,

  // Scroll depth
  scrollDepth: 0,
  setScrollDepth: (d) => set({ scrollDepth: Math.max(get().scrollDepth, d) }),

  // Heatmap
  heatmapPoints: [],
  addHeatmapPoint: (x, y) => set((s) => ({
    heatmapPoints: [...s.heatmapPoints.slice(-500), { x, y, t: Date.now() }]
  })),

  // UI
  showHeatmap: false,
  toggleHeatmap: () => set((s) => ({ showHeatmap: !s.showHeatmap })),

  cursorPos: { x: 0, y: 0 },
  setCursorPos: (x, y) => set({ cursorPos: { x, y } }),
}))
