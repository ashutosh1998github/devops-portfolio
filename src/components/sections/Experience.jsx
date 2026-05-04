import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const EXPERIENCES = [
  {
    year: 'MAR 2025 – PRESENT',
    role: 'DevOps Engineer',
    company: 'HisanLabs Pvt Ltd',
    location: 'Remote',
    desc: 'Provisioned and managed AWS infrastructure (EC2, VPC, IAM, S3, ALB, RDS) following Well-Architected best practices. Automated infra with Terraform — VPC, subnets, IAM roles, EC2 and EKS clusters. Built Jenkins CI/CD pipelines with GitHub webhook integration. Containerised apps on EKS with HPA, ConfigMaps and Secrets. Configured Datadog dashboards, uptime checks and log pipelines.',
    tags: ['AWS', 'Terraform', 'Jenkins', 'Docker', 'EKS', 'Datadog'],
    color: 'var(--neon-blue)',
    icon: '🚀',
  },
  {
    year: 'DEC 2023 – FEB 2025',
    role: 'Software Developer',
    company: 'APLS Web Development',
    location: 'Aurangabad, Maharashtra',
    desc: 'Developed production web applications using React.js, Next.js, Node.js, Express.js and MongoDB across multiple client projects. Integrated REST APIs, implemented JWT authentication, conducted code reviews and collaborated across full feature lifecycles.',
    tags: ['React.js', 'Node.js', 'Next.js', 'MongoDB', 'REST APIs', 'Git'],
    color: 'var(--neon-purple)',
    icon: '💻',
  },
  {
    year: 'MAY 2023 – NOV 2023',
    role: 'Web Developer Intern',
    company: 'APLS Web Development',
    location: 'Aurangabad, Maharashtra',
    desc: 'Built landing pages, dashboards and UI screens using Next.js and TailwindCSS. Assisted in testing, debugging and performance improvements under senior guidance. Practiced version control with Git and GitHub in a team environment.',
    tags: ['Next.js', 'TailwindCSS', 'Git', 'GitHub', 'Debugging'],
    color: 'var(--neon-green)',
    icon: '🌱',
  },
]

const EDUCATION = [
  { degree: 'B.Tech — Computer Science', school: 'Shreeyash Pratishtan College of Engineering & Technology', year: '2019 – 2023', grade: 'CGPA: 8.34' },
  { degree: 'Diploma — Computer Technology', school: 'MIT College of Diploma and Polytechnic', year: '2017 – 2019', grade: '54.8%' },
]

function TimelineCard({ exp, idx, isMobile }) {
  const [hovered, setHovered] = useState(false)
  const isRight = !isMobile && idx % 2 !== 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isMobile ? 30 : (idx % 2 === 0 ? -60 : 60) }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'row' : (idx % 2 === 0 ? 'row' : 'row-reverse'),
        alignItems: 'flex-start',
        marginBottom: idx === EXPERIENCES.length - 1 ? 0 : (isMobile ? 24 : 48),
        position: 'relative',
        gap: 0,
      }}
    >
      {/* Timeline dot — desktop only */}
      {!isMobile && (
        <div style={{
          position: 'absolute', left: '50%', top: 28,
          width: 14, height: 14, borderRadius: '50%',
          background: exp.color,
          boxShadow: hovered
            ? `0 0 24px ${exp.color}, 0 0 48px ${exp.color}66`
            : `0 0 12px ${exp.color}, 0 0 24px ${exp.color}44`,
          border: '3px solid #020408',
          transform: 'translateX(-50%)',
          zIndex: 2,
          transition: 'box-shadow 0.4s',
        }} />
      )}

      {/* Mobile dot on left */}
      {isMobile && (
        <div style={{
          width: 12, height: 12, borderRadius: '50%', flexShrink: 0,
          background: exp.color, boxShadow: `0 0 10px ${exp.color}`,
          border: '2px solid #020408', marginTop: 30, marginRight: 14,
        }} />
      )}

      {/* Left spacer — desktop alternating */}
      {!isMobile && <div style={{ flex: 1, minWidth: 0 }} />}
      {!isMobile && <div style={{ width: 60, flexShrink: 0 }} />}

      {/* Card */}
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{
          y: hovered ? -6 : 0,
          boxShadow: hovered
            ? `0 20px 60px ${exp.color}30, 0 0 0 1px ${exp.color}50, inset 0 1px 0 ${exp.color}20`
            : '0 2px 16px rgba(0,0,0,0.4)',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{
          flex: 1, minWidth: 0,
          background: hovered
            ? `linear-gradient(135deg, rgba(5,20,42,0.97), rgba(8,18,38,0.95))`
            : 'rgba(5,15,30,0.88)',
          border: `1px solid ${hovered ? exp.color + '60' : 'rgba(0,212,255,0.12)'}`,
          borderRadius: 14, padding: '22px 26px',
          backdropFilter: 'blur(14px)',
          transition: 'background 0.4s, border-color 0.4s',
          position: 'relative', overflow: 'hidden',
          cursor: 'default',
        }}
      >
        {/* Animated top gradient bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent, ${exp.color}, transparent)`,
          opacity: hovered ? 1 : 0.25,
          transition: 'opacity 0.4s',
        }} />

        {/* Corner glow */}
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 100, height: 100,
          borderRadius: '50%', background: exp.color,
          opacity: hovered ? 0.08 : 0,
          filter: 'blur(25px)',
          transition: 'opacity 0.5s',
          pointerEvents: 'none',
        }} />

        {/* Icon badge */}
        <div style={{
          position: 'absolute', top: 18, right: 18,
          fontSize: 22,
          opacity: hovered ? 1 : 0.4,
          transition: 'opacity 0.4s, transform 0.4s',
          transform: hovered ? 'scale(1.2) rotate(-5deg)' : 'scale(1) rotate(0deg)',
        }}>{exp.icon}</div>

        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 10, letterSpacing: 3, marginBottom: 8 }}>
          {exp.year}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700,
          color: hovered ? exp.color : 'var(--text-primary)',
          marginBottom: 4, letterSpacing: 0.5,
          transition: 'color 0.3s',
        }}>
          {exp.role}
        </div>
        <div style={{ fontSize: 13, color: exp.color, marginBottom: 4, fontWeight: 600, opacity: 0.9 }}>{exp.company}</div>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 14, fontFamily: 'var(--font-mono)', letterSpacing: 1 }}>
          📍 {exp.location}
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16 }}>
          {exp.desc}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {exp.tags.map(tag => (
            <span key={tag} style={{
              padding: '3px 10px', borderRadius: 20, fontSize: 10,
              background: hovered ? `${exp.color}18` : 'rgba(0,212,255,0.05)',
              border: `1px solid ${hovered ? exp.color + '55' : 'rgba(0,212,255,0.15)'}`,
              color: hovered ? exp.color : 'var(--neon-blue)',
              fontFamily: 'var(--font-mono)',
              transition: 'all 0.3s',
            }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', h)
    return () => window.removeEventListener('resize', h)
  }, [])

  return (
    <section className="section" id="experience" style={{
      minHeight: '100vh', padding: isMobile ? '100px 20px 80px' : '100px 48px 80px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 11, letterSpacing: 4, marginBottom: 12 }}>▸ MISSION LOG</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3vw,48px)', fontWeight: 700, color: 'var(--text-primary)' }}>
          SPACE <span style={{ color: 'var(--neon-blue)', textShadow: '0 0 20px var(--neon-blue)' }}>STATIONS</span>
        </h2>
      </div>

      <div style={{ width: '100%', maxWidth: 860, position: 'relative' }}>
        {/* Center vertical line — desktop only, stops before last card bottom */}
        {!isMobile && (
          <div style={{
            position: 'absolute', left: '50%', top: 0,
            height: `calc(100% - 90px)`,
            width: 1,
            background: 'linear-gradient(180deg, var(--neon-blue), var(--neon-purple) 55%, var(--neon-green) 100%)',
            transform: 'translateX(-50%)',
          }} />
        )}

        {/* Mobile: left rail line */}
        {isMobile && (
          <div style={{
            position: 'absolute', left: 5, top: 8,
            height: `calc(100% - 60px)`,
            width: 1,
            background: 'linear-gradient(180deg, var(--neon-blue), var(--neon-purple) 55%, var(--neon-green) 100%)',
          }} />
        )}

        {EXPERIENCES.map((exp, idx) => (
          <TimelineCard key={exp.company + exp.year} exp={exp} idx={idx} isMobile={isMobile} />
        ))}
      </div>

      {/* Education */}
      <div style={{ width: '100%', maxWidth: 860, marginTop: 64 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-green)', fontSize: 11, letterSpacing: 4, marginBottom: 8 }}>▸ TRAINING ACADEMY</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>EDUCATION</h3>
        </div>
        {/* Equal-width grid on desktop, stacked on mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: 16,
        }}>
          {EDUCATION.map((ed, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{
                background: 'rgba(5,15,30,0.85)', border: '1px solid rgba(0,212,255,0.14)',
                borderRadius: 12, padding: '20px 24px', backdropFilter: 'blur(12px)',
                /* ensures both cards match height on desktop */
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>{ed.degree}</div>
                <div style={{ fontSize: 12, color: 'var(--neon-blue)', marginBottom: 12, lineHeight: 1.5 }}>{ed.school}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', flexWrap: 'wrap', gap: 4 }}>
                <span>{ed.year}</span>
                <span style={{ color: 'var(--neon-green)', fontWeight: 700 }}>{ed.grade}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
