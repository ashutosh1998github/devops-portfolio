import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const SKILLS = [
  { icon: '☁️', name: 'AWS Cloud', level: 90,
    tags: ['EC2', 'VPC', 'IAM', 'S3', 'ALB', 'RDS', 'EKS', 'Lambda', 'CloudWatch', 'Route53'],
    color: '#FF9900', desc: 'End-to-end AWS infra provisioning following Well-Architected best practices' },
  { icon: '🏗️', name: 'Terraform / IaC', level: 88,
    tags: ['Modules', 'VPC', 'EKS Clusters', 'IAM', 'Subnets', 'SGs'],
    color: 'var(--neon-purple)', desc: 'Modular Terraform for complete infra provisioning & lifecycle management' },
  { icon: '⚙️', name: 'CI / CD', level: 87,
    tags: ['Jenkins', 'GitHub Actions', 'Webhooks', 'Multi-branch', 'ECR Push'],
    color: 'var(--neon-blue)', desc: '10-stage Jenkins pipelines with Trivy scans, ECR push & Slack notify' },
  { icon: '🐳', name: 'Containers & K8s', level: 85,
    tags: ['Docker', 'Kubernetes', 'EKS', 'Helm', 'Kustomize', 'HPA'],
    color: '#2496ED', desc: 'Production-grade K8s manifests, HPA, probes, Kustomize overlays per environment' },
  { icon: '📊', name: 'Monitoring', level: 83,
    tags: ['Datadog', 'CloudWatch', 'DaemonSet', 'Synthetics', 'Log Pipelines'],
    color: '#7D4AEA', desc: '8 production monitors, Datadog DaemonSet on EKS, Monitoring as Code via Terraform' },
  { icon: '🐧', name: 'Linux & Scripting', level: 82,
    tags: ['Bash', 'User Mgmt', 'Process Mgmt', 'Networking', 'Cron'],
    color: 'var(--neon-green)', desc: 'Bash scripting for automation, permissions, package mgmt & diagnostics' },
  { icon: '🌐', name: 'Networking', level: 85,
    tags: ['VPC Design', 'NAT', 'IGW', 'Security Groups', 'NACLs'],
    color: 'var(--neon-orange)', desc: 'Multi-AZ VPC design with public/private subnets, NAT gateways & routing' },
  { icon: '💻', name: 'Dev Background', level: 78,
    tags: ['React.js', 'Node.js', 'Next.js', 'MongoDB', 'REST APIs'],
    color: '#00ff88', desc: '2+ yrs full-stack dev — deep understanding of app lifecycle & build workflows' },
]

function SkillCard({ skill, idx }) {
  const barRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const cardRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.15 })
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (visible && barRef.current) {
      setTimeout(() => { if (barRef.current) barRef.current.style.width = skill.level + '%' }, idx * 80 + 200)
    }
  }, [visible, skill.level, idx])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `linear-gradient(135deg, rgba(5,20,42,0.97), rgba(8,18,40,0.95))`
          : 'rgba(5,15,30,0.85)',
        border: `1px solid ${hovered ? skill.color + '70' : 'rgba(0,212,255,0.12)'}`,
        borderRadius: 16, padding: '22px 20px',
        backdropFilter: 'blur(14px)',
        position: 'relative', overflow: 'hidden', cursor: 'default',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        transform: hovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? `0 20px 60px ${skill.color}20, 0 0 0 1px ${skill.color}30`
          : '0 2px 12px rgba(0,0,0,0.4)',
      }}
    >
      {/* Top accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)`,
        opacity: hovered ? 1 : 0.25, transition: 'opacity 0.4s',
      }} />
      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: -40, right: -40, width: 120, height: 120,
        borderRadius: '50%', background: skill.color,
        opacity: hovered ? 0.07 : 0, filter: 'blur(30px)',
        transition: 'opacity 0.5s', pointerEvents: 'none',
      }} />

      <motion.div
        animate={{ rotate: hovered ? [0, -8, 8, 0] : 0, scale: hovered ? 1.18 : 1 }}
        transition={{ duration: 0.45 }}
        style={{ fontSize: 32, marginBottom: 12, display: 'inline-block' }}>
        {skill.icon}
      </motion.div>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
        color: hovered ? skill.color : 'var(--text-primary)',
        marginBottom: 6, letterSpacing: 1, transition: 'color 0.3s',
      }}>
        {skill.name}
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 14, minHeight: 32 }}>
        {skill.desc}
      </div>

      {/* Bar */}
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-secondary)', letterSpacing: 2 }}>PROFICIENCY</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: skill.color }}>{skill.level}%</span>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 4, height: 4, overflow: 'hidden' }}>
          <div ref={barRef} style={{
            width: 0, height: '100%', borderRadius: 4,
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
            boxShadow: `0 0 10px ${skill.color}66`,
            transition: 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: '-100%', width: '60%', height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
              animation: visible ? 'shimmer 2.2s ease-in-out infinite 1.6s' : 'none',
            }} />
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {skill.tags.slice(0, 5).map((tag, ti) => (
          <motion.span key={tag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={visible ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: idx * 0.07 + ti * 0.04 + 0.4 }}
            style={{
              padding: '3px 9px', borderRadius: 20, fontSize: 10,
              background: hovered ? `${skill.color}14` : 'rgba(0,212,255,0.05)',
              border: `1px solid ${hovered ? skill.color + '45' : 'rgba(0,212,255,0.14)'}`,
              color: hovered ? skill.color : 'var(--neon-blue)',
              fontFamily: 'var(--font-mono)', transition: 'all 0.3s',
            }}>
            {tag}
          </motion.span>
        ))}
        {skill.tags.length > 5 && (
          <span style={{ padding: '3px 9px', borderRadius: 20, fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            +{skill.tags.length - 5}
          </span>
        )}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])

  return (
    <section className="section" id="skills" style={{
      minHeight: '100vh',
      padding: isMobile ? '100px 16px 80px' : '100px 48px 80px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <style>{`
        @keyframes shimmer {
          0%   { left: -100%; }
          100% { left: 200%; }
        }
      `}</style>

      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 11, letterSpacing: 4, marginBottom: 12 }}>▸ ORBITING SYSTEMS</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3vw,48px)', fontWeight: 700, color: 'var(--text-primary)' }}>
          TECHNICAL <span style={{ color: 'var(--neon-blue)', textShadow: '0 0 20px var(--neon-blue)' }}>ARSENAL</span>
        </h2>
        <p style={{ marginTop: 12, color: 'var(--text-secondary)', fontSize: 14, maxWidth: 500, margin: '12px auto 0' }}>
          Skilled in designing secure, scalable environments — from cloud infra to containers and observability
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: isMobile ? 12 : 18,
        width: '100%', maxWidth: 1200,
      }}>
        {SKILLS.map((skill, idx) => <SkillCard key={skill.name} skill={skill} idx={idx} />)}
      </div>
    </section>
  )
}
