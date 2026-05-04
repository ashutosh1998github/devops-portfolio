import { useState, useRef, useEffect } from 'react'
import { useStore } from '../../store'

const COMMANDS = {
  help: [
    { text: 'Available commands:', cls: 'accent' },
    { text: '  whoami           — About Ashutosh', cls: '' },
    { text: '  show projects    — List all DevOps projects', cls: '' },
    { text: '  show skills      — Full technical skill matrix', cls: '' },
    { text: '  show experience  — Career timeline', cls: '' },
    { text: '  contact          — Contact information', cls: '' },
    { text: '  clear            — Clear terminal', cls: '' },
    { text: '  heatmap          — Toggle recruiter heatmap', cls: '' },
  ],
  whoami: [
    { text: 'Ashutosh Sanjay Banswal — DevOps Engineer', cls: 'accent' },
    { text: 'Location: Pune / Remote — Open to Relocate', cls: '' },
    { text: 'Experience: 2+ years DevOps + 2 years Full-Stack Dev', cls: '' },
    { text: 'Stack: AWS · Terraform · Jenkins · Docker · Kubernetes · Datadog', cls: '' },
    { text: 'Education: B.Tech Computer Science — CGPA 8.34', cls: '' },
    { text: 'Status: ✓ Actively open to new DevOps opportunities', cls: 'success' },
  ],
  'show projects': [
    { text: '[01] AWS 3-Tier Architecture    — Terraform · EC2 · VPC · ALB · RDS · Auto Scaling', cls: 'accent' },
    { text: '     github.com/ashutosh1998github/aws-3tier-terraform', cls: '' },
    { text: '', cls: '' },
    { text: '[02] CI/CD Pipeline (Jenkins)   — Docker · ECR · Trivy · GitHub Actions · Slack', cls: 'accent' },
    { text: '     github.com/ashutosh1998github/cicd-jenkins-pipeline', cls: '' },
    { text: '', cls: '' },
    { text: '[03] Kubernetes on AWS EKS      — Helm · Kustomize · HPA · ALB Ingress · Terraform', cls: 'accent' },
    { text: '     github.com/ashutosh1998github/kubernetes-eks-deployment', cls: '' },
    { text: '', cls: '' },
    { text: '[04] Full Observability Stack   — Datadog · DaemonSet · Synthetics · Terraform MaC', cls: 'accent' },
    { text: '     github.com/ashutosh1998github/devops-monitoring-datadog', cls: '' },
  ],
  'show skills': [
    { text: 'Cloud & Infrastructure:', cls: 'accent' },
    { text: '  AWS (EC2, VPC, IAM, S3, ALB, RDS, EKS, Lambda, CloudWatch)', cls: '' },
    { text: '  Terraform — modules, VPC, subnets, SGs, IAM, EC2, EKS clusters', cls: '' },
    { text: '', cls: '' },
    { text: 'CI/CD & Containers:', cls: 'accent' },
    { text: '  Jenkins, GitHub Actions, Webhooks, multi-branch pipelines', cls: '' },
    { text: '  Docker, Dockerfile, Docker Compose, Kubernetes, Helm, Kustomize', cls: '' },
    { text: '', cls: '' },
    { text: 'Monitoring & Networking:', cls: 'accent' },
    { text: '  Datadog (dashboards, alerts, DaemonSet, synthetics, log pipelines)', cls: '' },
    { text: '  VPC design, NAT, IGW, Security Groups, NACLs, Route Tables', cls: '' },
    { text: '', cls: '' },
    { text: 'Dev Background:', cls: 'accent' },
    { text: '  React.js, Next.js, Node.js, Express.js, MongoDB, REST APIs, JWT', cls: '' },
  ],
  'show experience': [
    { text: 'MAR 2025 – PRESENT   DevOps Engineer @ HisanLabs Pvt Ltd (Remote)', cls: 'accent' },
    { text: '  → AWS infra (EC2, VPC, IAM, S3, ALB, RDS, EKS)', cls: '' },
    { text: '  → Terraform IaC, Jenkins CI/CD, Docker + Kubernetes', cls: '' },
    { text: '  → Datadog full observability stack', cls: '' },
    { text: '', cls: '' },
    { text: 'DEC 2023 – FEB 2025  Software Developer @ APLS Web Development', cls: 'accent' },
    { text: '  → React.js, Node.js, MongoDB production apps', cls: '' },
    { text: '  → REST APIs, JWT auth, PR workflows, code reviews', cls: '' },
    { text: '', cls: '' },
    { text: 'MAY 2023 – NOV 2023  Web Developer Intern @ APLS Web Development', cls: 'accent' },
    { text: '  → Next.js, TailwindCSS, Git/GitHub in team env', cls: '' },
  ],
  contact: [
    { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', cls: '' },
    { text: 'Name:      Ashutosh Sanjay Banswal', cls: 'accent' },
    { text: 'Phone:     +91 9637118749', cls: 'accent' },
    { text: 'Email:     ashubanswal1998@gmail.com', cls: 'accent' },
    { text: 'LinkedIn:  linkedin.com/in/ashutosh-banswal', cls: 'accent' },
    { text: 'GitHub:    github.com/ashutosh1998github', cls: 'accent' },
    { text: 'Location:  Pune / Remote — Open to Relocate', cls: '' },
    { text: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', cls: '' },
    { text: '✓ Actively seeking DevOps / Cloud Engineer roles', cls: 'success' },
  ],
}

const BOOT = [
  { text: 'DevOps Space Terminal v2.3.4', cls: 'accent' },
  { text: 'User: Ashutosh Sanjay Banswal', cls: '' },
  { text: 'Connecting to prod-cluster...', cls: '' },
  { text: "Type 'help' for available commands.", cls: 'success' },
]

const textColor = (cls) =>
  cls === 'accent' ? 'var(--neon-blue)'
  : cls === 'success' ? 'var(--neon-green)'
  : cls === 'warn' ? 'var(--neon-orange)'
  : 'var(--text-secondary)'

export default function Contact() {
  const [lines, setLines] = useState([])
  const bodyRef = useRef()
  const [input, setInput] = useState('')
  const track = useStore((s) => s.recordEvent)
  const toggleHeatmap = useStore((s) => s.toggleHeatmap)

  const scroll = () => setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight }, 30)

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      if (i < BOOT.length) { setLines(prev => [...prev, BOOT[i]]); i++; scroll() }
      else clearInterval(t)
    }, 300)
    return () => clearInterval(t)
  }, [])

  const runCmd = (cmd) => {
    const key = cmd.trim().toLowerCase()
    const cmdLine = { text: `ashutosh@devops ~$ ${cmd}`, cls: 'cmd' }

    if (key === 'clear') { setLines([{ text: 'Terminal cleared.', cls: '' }]); track('terminal', { cmd }); return }
    if (key === 'heatmap') {
      toggleHeatmap()
      setLines(prev => [...prev, cmdLine, { text: 'Heatmap overlay toggled. Press H to hide.', cls: 'accent' }])
      track('terminal', { cmd }); scroll(); return
    }
    const out = COMMANDS[key]
    if (out) setLines(prev => [...prev, cmdLine, ...out])
    else setLines(prev => [...prev, cmdLine, { text: `Command not found: "${cmd}". Type 'help' for list.`, cls: 'warn' }])
    track('terminal', { cmd }); scroll()
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && input.trim()) { runCmd(input.trim()); setInput('') }
  }

  return (
    <section className="section" id="contact" style={{
      minHeight: '100vh', padding: '100px 40px 80px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 11, letterSpacing: 4, marginBottom: 12 }}>▸ COMMAND TERMINAL</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3vw,48px)', fontWeight: 700, color: 'var(--text-primary)' }}>
          MAKE <span style={{ color: 'var(--neon-blue)', textShadow: '0 0 20px var(--neon-blue)' }}>CONTACT</span>
        </h2>
      </div>

      <div style={{
        background: '#010306', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 14,
        width: '100%', maxWidth: 760,
        boxShadow: '0 0 60px rgba(0,212,255,0.08), inset 0 0 40px rgba(0,0,0,0.5)',
        fontFamily: 'var(--font-mono)',
      }}>
        <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(0,212,255,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
          {['#ff5f57','#ffbd2e','#28ca41'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', letterSpacing: 1, marginLeft: 8 }}>ashutosh@devops-space:~</span>
        </div>
        <div ref={bodyRef} style={{ padding: 24, height: 360, overflowY: 'auto', fontSize: 13, lineHeight: 1.9 }}>
          {lines.map((l, i) => (
            <div key={i} style={{ color: l.cls === 'cmd' ? 'var(--text-primary)' : textColor(l.cls), marginBottom: 1 }}>
              {l.text}
            </div>
          ))}
          <span style={{ display: 'inline-block', width: 8, height: 14, background: 'var(--neon-blue)', animation: 'blink 1s infinite', verticalAlign: 'middle' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px 24px', borderTop: '1px solid rgba(0,212,255,0.15)' }}>
          <span style={{ color: 'var(--neon-green)', marginRight: 10, whiteSpace: 'nowrap', fontSize: 13 }}>ashutosh@devops ~$</span>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, caretColor: 'var(--neon-blue)' }}
            placeholder="type 'help' for commands..." autoComplete="off" spellCheck="false" />
        </div>
      </div>

      {/* Contact cards */}
      <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { icon: '📧', label: 'ashubanswal1998@gmail.com' },
          { icon: '📱', label: '+91 9637118749' },
          { icon: '🐙', label: 'github.com/ashutosh1998github' },
          { icon: '💼', label: 'linkedin.com/in/ashutosh-banswal' },
        ].map(({ icon, label }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 18px', background: 'rgba(5,15,30,0.8)',
            border: '1px solid rgba(0,212,255,0.12)', borderRadius: 8,
            fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--neon-blue)',
            backdropFilter: 'blur(10px)',
          }}>
            <span>{icon}</span><span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
