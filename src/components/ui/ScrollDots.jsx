import { useStore } from '../../store'

export default function ScrollDots({ sectionsRef }) {
  const activeSection = useStore((s) => s.activeSection)

  const go = (idx) => {
    sectionsRef.current?.querySelectorAll('.section')?.[idx]?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id="scroll-dots" style={{
      position: 'fixed', right: 20, top: '50%', transform: 'translateY(-50%)',
      display: 'flex', flexDirection: 'column', gap: 10, zIndex: 500,
    }}>
      {Array.from({ length: 5 }, (_, i) => (
        <button
          key={i}
          onClick={() => go(i)}
          title={['Orbit','Systems','Missions','Stations','Terminal'][i]}
          style={{
            width: activeSection === i ? 10 : 7,
            height: activeSection === i ? 10 : 7,
            borderRadius: '50%', border: 'none',
            background: activeSection === i ? 'var(--neon-blue)' : 'rgba(0,212,255,0.25)',
            boxShadow: activeSection === i ? '0 0 10px var(--neon-blue)' : 'none',
            cursor: 'pointer',
            transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
            padding: 0,
          }}
        />
      ))}
    </div>
  )
}
