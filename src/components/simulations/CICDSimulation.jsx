import { useState, useRef } from 'react'

const STAGES = [
  { id: 'checkout', icon: '📋', name: 'CHECKOUT', logs: ['[git] Fetching from origin/main...', '[git] 3 files changed, +127 −44 lines', '[git] Workspace clean — proceeding...'] },
  { id: 'lint',     icon: '🔍', name: 'LINT',     logs: ['[eslint] Scanning 47 source files...', '[eslint] 0 errors, 2 warnings', '[eslint] ✓ Lint passed in 4.1s'] },
  { id: 'test',     icon: '🧪', name: 'TEST',     logs: ['[jest] Running 142 test suites...', '[jest] 139 passed, 3 skipped', '[jest] Coverage: 87.4% ✓'] },
  { id: 'docker',   icon: '🐳', name: 'DOCKER',   logs: ['[docker] Multi-stage build started...', '[docker] Image size reduced by ~60%', '[docker] Pushed to ECR: sha256:a4f1b2'] },
  { id: 'trivy',    icon: '🛡️', name: 'TRIVY',    logs: ['[trivy] Security scan initiated...', '[trivy] Scanning image layers...', '[trivy] 0 CRITICAL, 2 LOW — ✓ PASS'] },
  { id: 'deploy',   icon: '🚀', name: 'DEPLOY',   logs: ['[k8s] Rolling update initiated...', '[k8s] 3/3 pods updated — health OK', '[slack] ✓ Deployment notified to #devops'] },
]

function sleep(ms) { return new Promise(r => setTimeout(r, ms)) }

export default function CICDSimulation() {
  const [stageStates, setStageStates] = useState(STAGES.map(() => 'pending'))
  const [logs, setLogs] = useState([{ text: 'Pipeline ready. Click RUN to execute.', cls: 'info' }])
  const [running, setRunning] = useState(false)
  const logsRef = useRef()

  const scrollLogs = () => setTimeout(() => {
    if (logsRef.current) logsRef.current.scrollTop = logsRef.current.scrollHeight
  }, 30)

  const run = async () => {
    if (running) return
    setRunning(true)
    setLogs([{ text: '▸ Pipeline #12 triggered — main → production', cls: 'accent' }])
    setStageStates(STAGES.map(() => 'pending'))

    for (let i = 0; i < STAGES.length; i++) {
      setStageStates(prev => prev.map((s, j) => j === i ? 'running' : s))
      for (const line of STAGES[i].logs) {
        setLogs(prev => [...prev, { text: line, cls: 'running' }])
        scrollLogs()
        await sleep(380)
      }
      setStageStates(prev => prev.map((s, j) => j === i ? 'success' : s))
      await sleep(150)
    }
    setLogs(prev => [...prev, { text: '✓ ALL STAGES PASSED — Deployment live on production', cls: 'success' }])
    scrollLogs()
    setRunning(false)
  }

  const stageColor  = (s) => s === 'success' ? '#00ff88' : s === 'running' ? '#ff6b35' : 'rgba(0,212,255,0.2)'
  const stageBorder = (s) => s === 'success' ? 'rgba(0,255,136,0.5)' : s === 'running' ? 'rgba(255,107,53,0.7)' : 'rgba(0,212,255,0.15)'
  const stageBg     = (s) => s === 'success' ? 'rgba(0,255,136,0.07)' : s === 'running' ? 'rgba(255,107,53,0.1)' : 'rgba(0,212,255,0.02)'
  const logColor    = (cls) => cls === 'success' ? '#00ff88' : cls === 'running' ? '#ff6b35' : cls === 'accent' ? '#00d4ff' : 'var(--text-secondary)'

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>
          10-STAGE JENKINS PIPELINE — main → production
        </span>
        <button onClick={run} disabled={running} style={{
          padding: '6px 20px', borderRadius: 6,
          border: `1px solid ${running ? 'rgba(0,212,255,0.3)' : 'var(--neon-blue)'}`,
          color: running ? 'var(--text-secondary)' : 'var(--neon-blue)',
          background: running ? 'rgba(0,212,255,0.05)' : 'transparent',
          fontFamily: 'var(--font-mono)', fontSize: 11,
          cursor: running ? 'not-allowed' : 'pointer', transition: 'all 0.3s',
        }}>
          {running ? '⏳ RUNNING...' : '▸ RUN PIPELINE'}
        </button>
      </div>

      {/* Pipeline stages — fully flex-centered */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20, gap: 0, flexWrap: 'nowrap', overflowX: 'auto',
        padding: '4px 0 8px',
      }}>
        {STAGES.map((stage, i) => (
          <div key={stage.id} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {/* Stage box */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center',
              width: 78, padding: '10px 4px 8px', borderRadius: 10,
              border: `1px solid ${stageBorder(stageStates[i])}`,
              background: stageBg(stageStates[i]),
              transition: 'all 0.45s ease',
              boxShadow: stageStates[i] === 'running'
                ? `0 0 18px rgba(255,107,53,0.35), inset 0 0 12px rgba(255,107,53,0.1)`
                : stageStates[i] === 'success'
                ? `0 0 10px rgba(0,255,136,0.2)`
                : 'none',
              position: 'relative', flexShrink: 0,
            }}>
              {/* Running pulse ring */}
              {stageStates[i] === 'running' && (
                <div style={{
                  position: 'absolute', inset: -3, borderRadius: 12,
                  border: '1px solid rgba(255,107,53,0.5)',
                  animation: 'blink 1s infinite',
                  pointerEvents: 'none',
                }} />
              )}
              <span style={{ fontSize: 20, lineHeight: 1 }}>{stage.icon}</span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: 0.8,
                color: stageStates[i] === 'success' ? '#00ff88' : stageStates[i] === 'running' ? '#ff6b35' : 'var(--text-secondary)',
                marginTop: 5, transition: 'color 0.3s', textAlign: 'center',
              }}>
                {stage.name}
              </span>
              {/* Status dot */}
              <div style={{
                width: 6, height: 6, borderRadius: '50%', marginTop: 5,
                background: stageColor(stageStates[i]),
                boxShadow: stageStates[i] !== 'pending' ? `0 0 6px ${stageColor(stageStates[i])}` : 'none',
                animation: stageStates[i] === 'running' ? 'blink 0.8s infinite' : 'none',
                transition: 'background 0.3s, box-shadow 0.3s',
              }} />
            </div>

            {/* Connector line + arrow — vertically centred using flex */}
            {i < STAGES.length - 1 && (
              <div style={{
                display: 'flex', alignItems: 'center',
                width: 24, flexShrink: 0, position: 'relative',
              }}>
                {/* Horizontal line */}
                <div style={{
                  flex: 1, height: 1.5,
                  background: stageStates[i] === 'success'
                    ? 'linear-gradient(90deg, #00ff88, rgba(0,212,255,0.6))'
                    : 'rgba(0,212,255,0.2)',
                  transition: 'background 0.5s',
                }} />
                {/* Arrow head — absolutely centred on the line */}
                <div style={{
                  position: 'absolute', right: -1,
                  width: 0, height: 0,
                  borderTop: '4px solid transparent',
                  borderBottom: '4px solid transparent',
                  borderLeft: `6px solid ${stageStates[i] === 'success' ? 'rgba(0,212,255,0.7)' : 'rgba(0,212,255,0.25)'}`,
                  transition: 'border-left-color 0.5s',
                }} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Log terminal */}
      <div ref={logsRef} style={{
        background: '#010306', border: '1px solid rgba(0,212,255,0.1)', borderRadius: 8,
        padding: '12px 14px', height: 148, overflowY: 'auto',
        fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: 1.7,
      }}>
        {logs.map((l, i) => (
          <div key={i} style={{ color: logColor(l.cls), marginBottom: 1 }}>{l.text}</div>
        ))}
      </div>
    </div>
  )
}
