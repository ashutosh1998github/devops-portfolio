import { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../../store'

const AWSSimulation     = lazy(() => import('../simulations/AWSSimulation'))
const CICDSimulation    = lazy(() => import('../simulations/CICDSimulation'))
const K8sSimulation     = lazy(() => import('../simulations/K8sSimulation'))
const DatadogSimulation = lazy(() => import('../simulations/DatadogSimulation'))

const PROJECTS = [
  {
    num: '01', tag: 'TERRAFORM · EC2 · VPC · ALB · RDS',
    title: 'AWS 3-Tier Architecture',
    sim: AWSSimulation, color: 'var(--neon-orange)',
    github: 'ashutosh1998github/aws-3tier-terraform',
    desc: 'Modular Terraform provisioning — 3-tier AWS architecture with public/private/isolated subnets across 2 AZs. CPU-based Auto Scaling, ALB, encrypted RDS MySQL, IAM least-privilege, SSM Session Manager (no SSH port 22).',
    highlights: ['Multi-AZ VPC design', 'CPU-based Auto Scaling', 'SSM — no open port 22', 'Encrypted RDS MySQL'],
  },
  {
    num: '02', tag: 'JENKINS · DOCKER · ECR · TRIVY',
    title: 'CI/CD Pipeline — Jenkins',
    sim: CICDSimulation, color: 'var(--neon-blue)',
    github: 'ashutosh1998github/cicd-jenkins-pipeline',
    desc: '10-stage Jenkins pipeline: Checkout → Lint → Test → Docker Build → Trivy Scan → ECR Push → EC2 Deploy → Health Check → Slack Notify. Multi-stage Dockerfile reduced image size by ~60%. Branch-based deploy strategy.',
    highlights: ['10-stage Jenkins pipeline', 'Trivy security scanning', '~60% smaller Docker images', 'Branch deploy strategy'],
  },
  {
    num: '03', tag: 'KUBERNETES · EKS · HELM · KUSTOMIZE',
    title: 'Kubernetes on AWS EKS',
    sim: K8sSimulation, color: 'var(--neon-purple)',
    github: 'ashutosh1998github/kubernetes-eks-deployment',
    desc: 'Production-grade K8s manifests with liveness/readiness/startup probes, Ingress via AWS ALB Controller. HPA auto-scales pods 2→10 on CPU (70%) & memory (80%). Kustomize overlays for dev/prod. EKS via Terraform.',
    highlights: ['HPA: 2→10 pods auto-scale', 'ALB Ingress Controller', 'Kustomize dev/prod overlays', 'Terraform EKS cluster'],
  },
  {
    num: '04', tag: 'DATADOG · TERRAFORM · DAEMONSET',
    title: 'Full Observability Stack',
    sim: DatadogSimulation, color: '#7D4AEA',
    github: 'ashutosh1998github/devops-monitoring-datadog',
    desc: '8 production monitors: CPU, memory, API errors, P95 latency, pod crash loops, EKS node health, RDS connections, disk space. Datadog DaemonSet on EKS — 1 agent/node. All monitors & dashboards as Terraform code.',
    highlights: ['8 production monitors', 'DaemonSet — 1 agent/node', 'Synthetic uptime checks', 'Monitoring as Code (TF)'],
  },
]

/* ── Mobile card — just shows info + highlights, no simulation ── */
function MobileProjectCard({ proj, idx, active, onSelect }) {
  const isActive = active === idx
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.22,1,0.36,1] }}
      onClick={() => onSelect(isActive ? -1 : idx)}
      style={{
        background: isActive ? `${proj.color}10` : 'rgba(5,15,30,0.88)',
        border: `1px solid ${isActive ? proj.color + '60' : 'rgba(0,212,255,0.14)'}`,
        borderRadius: 14, padding: '18px 20px', cursor: 'pointer',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.35s',
        boxShadow: isActive ? `0 8px 32px ${proj.color}25` : 'none',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Top accent */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${proj.color}, transparent)`, opacity: isActive ? 1 : 0.25, transition: 'opacity 0.3s' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', color: isActive ? proj.color : 'var(--neon-green)', fontSize: 9, letterSpacing: 2, marginBottom: 5 }}>
            {proj.num} // {proj.tag.split(' · ')[0]}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: isActive ? proj.color : 'var(--text-primary)', letterSpacing: 0.5 }}>
            {proj.title}
          </div>
        </div>
        <div style={{ color: isActive ? proj.color : 'var(--text-secondary)', fontSize: 16, transition: 'transform 0.3s', transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: 12, marginBottom: 12 }}>{proj.desc}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 12 }}>
              {proj.highlights.map(h => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: proj.color }}>
                  <span style={{ color: 'var(--neon-green)' }}>✓</span>{h}
                </div>
              ))}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 1 }}>
              🔗 github.com/{proj.github}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(0)
  const [mobileExpanded, setMobileExpanded] = useState(0)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900)
  const track = useStore((s) => s.recordEvent)

  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 900)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])

  const ActiveSim = PROJECTS[active].sim
  const proj = PROJECTS[active]

  return (
    <section className="section" id="projects" style={{
      minHeight: '100vh',
      padding: isMobile ? '100px 16px 80px' : '100px 32px 80px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 11, letterSpacing: 4, marginBottom: 12 }}>▸ CONSTELLATIONS</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3vw,48px)', fontWeight: 700, color: 'var(--text-primary)' }}>
          {isMobile ? 'DEVOPS' : 'LIVE'} <span style={{ color: 'var(--neon-blue)', textShadow: '0 0 20px var(--neon-blue)' }}>
            {isMobile ? 'PROJECTS' : 'SIMULATIONS'}
          </span>
        </h2>
        {isMobile && (
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', marginTop: 8, letterSpacing: 1 }}>
            TAP A PROJECT TO EXPAND
          </p>
        )}
      </div>

      {/* ── MOBILE: accordion cards ── */}
      {isMobile && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 480 }}>
          {PROJECTS.map((p, i) => (
            <MobileProjectCard key={p.num} proj={p} idx={i} active={mobileExpanded} onSelect={setMobileExpanded} />
          ))}
        </div>
      )}

      {/* ── DESKTOP: side-nav + live simulation ── */}
      {!isMobile && (
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24, width: '100%', maxWidth: 1200 }}>
          {/* Project nav */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PROJECTS.map((p, i) => (
              <motion.button key={p.num} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}
                onClick={() => { setActive(i); track('sim_view', { project: p.title }) }}
                style={{
                  padding: '14px 18px', textAlign: 'left', borderRadius: 10, cursor: 'pointer',
                  background: active === i ? `${p.color}12` : 'rgba(5,15,30,0.7)',
                  border: `1px solid ${active === i ? p.color + '70' : 'rgba(0,212,255,0.1)'}`,
                  backdropFilter: 'blur(12px)', transition: 'all 0.3s',
                  boxShadow: active === i ? `0 0 20px ${p.color}20` : 'none',
                }}>
                <div style={{ fontFamily: 'var(--font-mono)', color: active === i ? p.color : 'var(--neon-green)', fontSize: 9, letterSpacing: 2, marginBottom: 5 }}>
                  {p.num} // {p.tag.split(' · ')[0]}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700, color: active === i ? p.color : 'var(--text-primary)', letterSpacing: 0.5 }}>
                  {p.title}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Simulation panel */}
          <div style={{ background: 'rgba(5,15,30,0.85)', border: '1px solid rgba(0,212,255,0.15)', borderRadius: 16, backdropFilter: 'blur(12px)', overflow: 'hidden' }}>
            <div style={{ padding: '14px 22px', borderBottom: '1px solid rgba(0,212,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['#ff5f57','#ffbd2e','#28ca41'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
                </div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: proj.color, letterSpacing: 1 }}>{proj.title}</span>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--neon-green)', letterSpacing: 2 }}>● LIVE SIM</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
                <div style={{ padding: '14px 22px 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'start' }}>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{proj.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 190 }}>
                    {proj.highlights.map(h => (
                      <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: proj.color }}>
                        <span style={{ color: 'var(--neon-green)' }}>✓</span> {h}
                      </div>
                    ))}
                    <div style={{ marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 1 }}>
                      🔗 github.com/{proj.github}
                    </div>
                  </div>
                </div>
                <Suspense fallback={<div style={{ padding: 40, textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>Loading simulation...</div>}>
                  <ActiveSim />
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  )
}
