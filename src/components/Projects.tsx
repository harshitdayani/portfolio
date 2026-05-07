import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { PROJECTS } from '../data'

export default function Projects() {
  const { ref, inView } = useReveal()

  return (
    <section id="projects" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: 60 }}
      >
        <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
          Selected Work
        </div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em' }}>
          Projects that <span className="gradient-text">ship</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 24 }}>
        {PROJECTS.map((proj, i) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="interactive"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              borderRadius: 20,
              padding: 32,
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all .3s',
            }}
            whileHover={{
              y: -5,
              boxShadow: `0 24px 80px rgba(0,0,0,.5)`,
              borderColor: 'var(--border2)',
            }}
          >
            {/* Hover tint overlay */}
            <motion.div
              style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg, ${proj.accentColor}12, transparent 50%)`,
                pointerEvents: 'none',
                borderRadius: 20,
              }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />

            <div
              style={{
                fontSize: 12, textTransform: 'uppercase', letterSpacing: '.1em',
                color: proj.domainColor, marginBottom: 16, fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              <span style={{ width: 20, height: 1, background: proj.domainColor, display: 'inline-block', borderRadius: 2 }} />
              {proj.domain}
            </div>

            <h3 style={{ fontFamily: 'Syne,sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 12, lineHeight: 1.2, letterSpacing: '-.02em', color: 'var(--text)' }}>
              {proj.title}
            </h3>

            <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.7, marginBottom: 18, fontWeight: 300 }}>
              {proj.description}
            </p>

            <div
              style={{
                background: 'rgba(45,212,191,.07)',
                border: '1px solid rgba(45,212,191,.15)',
                borderRadius: 8,
                padding: '12px 16px',
                fontSize: 13,
                color: '#5eead4',
                marginBottom: 20,
                lineHeight: 1.6,
              }}
            >
              ⚡ {proj.impact}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
              {proj.stack.map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: 11,
                    background: 'var(--glass2)',
                    border: '1px solid var(--border)',
                    borderRadius: 5,
                    padding: '4px 10px',
                    color: 'var(--text2)',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            {(proj.github || proj.demo) && (
              <div style={{ display: 'flex', gap: 14 }}>
                {proj.demo && (
                  <a href={proj.demo} style={{ fontSize: 13, color: 'var(--accent3)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5, transition: 'color .2s' }}>
                    ↗ Live Demo
                  </a>
                )}
                {proj.github && (
                  <a href={proj.github} style={{ fontSize: 13, color: 'var(--accent3)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
                    ⌥ GitHub
                  </a>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
