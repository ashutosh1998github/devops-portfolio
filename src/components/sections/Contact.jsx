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
    { text: 'Status: Actively open to new DevOps opportunities', cls: 'success' },
  ],
  'show projects': [
    { text: '[01] AWS 3-Tier Architecture', cls: 'accent' },
    { text: '     Terraform · EC2 · VPC · ALB · RDS · Auto Scaling', cls: '' },
    { text: '     github.com/ashutosh1998github/aws-3tier-terraform', cls: '' },
    { text: '[02] CI/CD Pipeline (Jenkins)', cls: 'accent' },
    { text: '     Docker · ECR · Trivy · GitHub Actions · Slack', cls: '' },
    { text: '     github.com/ashutosh1998github/cicd-jenkins-pipeline', cls: '' },
    { text: '[03] Kubernetes on AWS EKS', cls: 'accent' },
    { text: '     Helm · Kustomize · HPA · ALB Ingress · Terraform', cls: '' },
    { text: '     github.com/ashutosh1998github/kubernetes-eks-deployment', cls: '' },
    { text: '[04] Full Observability Stack', cls: 'accent' },
    { text: '     Datadog · DaemonSet · Synthetics · Terraform MaC', cls: '' },
    { text: '     github.com/ashutosh1998github/devops-monitoring-datadog', cls: '' },
  ],
  'show skills': [
    { text: 'Cloud: AWS (EC2, VPC, IAM, S3, ALB, RDS, EKS, Lambda, CloudWatch)', cls: 'accent' },
    { text: 'IaC: Terraform (modules, VPC, subnets, SGs, IAM, EC2, EKS clusters)', cls: '' },
    { text: 'CI/CD: Jenkins, GitHub Actions, Webhooks, multi-branch builds', cls: 'accent' },
    { text: 'Containers: Docker, Kubernetes, EKS, Helm, Kustomize, HPA', cls: '' },
    { text: 'Monitoring: Datadog, CloudWatch, DaemonSet, Synthetics, Log Pipelines', cls: 'accent' },
    { text: 'Networking: VPC, NAT, IGW, Security Groups, NACLs, Route Tables', cls: '' },
    { text: 'Dev: React.js, Node.js, Next.js, MongoDB, REST APIs, JWT', cls: 'accent' },
  ],
  'show experience': [
    { text: 'MAR 2025 - PRESENT   DevOps Engineer @ HisanLabs Pvt Ltd (Remote)', cls: 'accent' },
    { text: '  AWS infra, Terraform IaC, Jenkins CI/CD, Docker + K8s, Datadog', cls: '' },
    { text: 'DEC 2023 - FEB 2025  Software Developer @ APLS Web Development', cls: 'accent' },
    { text: '  React.js, Node.js, MongoDB, REST APIs, PR workflows', cls: '' },
    { text: 'MAY 2023 - NOV 2023  Web Developer Intern @ APLS Web Development', cls: 'accent' },
    { text: '  Next.js, TailwindCSS, Git/GitHub team environment', cls: '' },
  ],
  contact: [
    { text: '-------------------------------------------', cls: '' },
    { text: 'Name:      Ashutosh Sanjay Banswal', cls: 'accent' },
    { text: 'Phone:     +91 9637118749', cls: 'accent' },
    { text: 'Email:     ashubanswal1998@gmail.com', cls: 'accent' },
    { text: 'LinkedIn:  linkedin.com/in/ashutosh-banswal', cls: 'accent' },
    { text: 'GitHub:    github.com/ashutosh1998github', cls: 'accent' },
    { text: 'Portfolio: ashutosh-banswal-portfolio.vercel.app', cls: 'accent' },
    { text: 'Location:  Pune / Remote — Open to Relocate', cls: '' },
    { text: '-------------------------------------------', cls: '' },
    { text: 'Actively seeking DevOps / Cloud Engineer roles', cls: 'success' },
  ],
}

// Boot lines — NO empty strings, they cause undefined.cls crash
const BOOT = [
  { text: 'DevOps Space Terminal v2.3.4', cls: 'accent' },
  { text: 'User: Ashutosh Sanjay Banswal', cls: '' },
  { text: 'Connecting to prod-cluster...', cls: '' },
  { text: "Type 'help' for available commands.", cls: 'success' },
]

const textColor = (cls) =>
  cls === 'accent'  ? '#00d4ff'  :
  cls === 'success' ? '#00ff88'  :
  cls === 'warn'    ? '#ff6b35'  :
  cls === 'cmd'     ? '#e0f4ff'  :
  '#7eb8d4'

export default function Contact() {
  const [lines, setLines]   = useState([])
  const [input, setInput]   = useState('')
  const bodyRef             = useRef()
  const track               = useStore((s) => s.recordEvent)
  const toggleHeatmap       = useStore((s) => s.toggleHeatmap)

  const scroll = () =>
    setTimeout(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight }, 30)

  // Boot sequence — only push objects with defined cls
  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      if (i < BOOT.length) {
        const line = BOOT[i]
        if (line && typeof line.cls !== 'undefined') {
          setLines(prev => [...prev, line])
          scroll()
        }
        i++
      } else {
        clearInterval(t)
      }
    }, 300)
    return () => clearInterval(t)
  }, [])

  const runCmd = (cmd) => {
    const key = cmd.trim().toLowerCase()
    const cmdLine = { text: `ashutosh@devops ~$ ${cmd}`, cls: 'cmd' }

    if (key === 'clear') {
      setLines([{ text: 'Terminal cleared.', cls: '' }])
      track('terminal', { cmd })
      return
    }
    if (key === 'heatmap') {
      toggleHeatmap()
      setLines(prev => [...prev, cmdLine, { text: 'Heatmap overlay toggled.', cls: 'accent' }])
      track('terminal', { cmd })
      scroll()
      return
    }

    const out = COMMANDS[key]
    if (out) {
      // Filter out any undefined/malformed entries just in case
      const safeOut = out.filter(l => l && typeof l.cls !== 'undefined')
      setLines(prev => [...prev, cmdLine, ...safeOut])
    } else {
      setLines(prev => [...prev, cmdLine, {
        text: `Command not found: "${cmd}". Type 'help' for list.`,
        cls: 'warn',
      }])
    }
    track('terminal', { cmd })
    scroll()
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && input.trim()) {
      runCmd(input.trim())
      setInput('')
    }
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
        boxShadow: '0 0 60px rgba(0,212,255,0.08)',
        fontFamily: 'var(--font-mono)',
      }}>
        {/* Title bar */}
        <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(0,212,255,0.15)', display: 'flex', alignItems: 'center', gap: 8 }}>
          {['#ff5f57','#ffbd2e','#28ca41'].map(c => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
          ))}
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', letterSpacing: 1, marginLeft: 8 }}>
            ashutosh@devops-space:~
          </span>
        </div>

        {/* Output body */}
        <div ref={bodyRef} style={{ padding: 24, height: 360, overflowY: 'auto', fontSize: 13, lineHeight: 1.9 }}>
          {lines.map((l, i) => {
            // Guard: skip any line that somehow doesn't have cls
            if (!l || typeof l.cls === 'undefined') return null
            return (
              <div key={i} style={{ color: textColor(l.cls), marginBottom: 1 }}>
                {l.text}
              </div>
            )
          })}
          <span style={{
            display: 'inline-block', width: 8, height: 14,
            background: 'var(--neon-blue)', animation: 'blink 1s infinite', verticalAlign: 'middle',
          }} />
        </div>

        {/* Input row */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px 24px', borderTop: '1px solid rgba(0,212,255,0.15)' }}>
          <span style={{ color: 'var(--neon-green)', marginRight: 10, whiteSpace: 'nowrap', fontSize: 13 }}>
            ashutosh@devops ~$
          </span>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: 13,
              caretColor: 'var(--neon-blue)',
            }}
            placeholder="type 'help' for commands..."
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>

      {/* Contact cards */}
      <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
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