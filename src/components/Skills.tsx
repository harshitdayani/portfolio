import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { SKILLS } from '../data'

export default function Skills() {
  const { ref, inView } = useReveal()

  return (
    <section id="skills" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: 60 }}
      >
        <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
          Technical Arsenal
        </div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em' }}>
          What I <span className="gradient-text">build with</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
        {SKILLS.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="interactive"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: '28px 24px',
              transition: 'all .3s',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden',
            }}
            whileHover={{
              y: -4,
              boxShadow: `0 20px 60px rgba(0,0,0,.4), 0 0 30px ${skill.color}18`,
              borderColor: 'var(--border2)',
            }}
          >
            <div style={{ fontSize: 26, marginBottom: 12 }}>{skill.icon}</div>
            <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 17, fontWeight: 700, marginBottom: 6, color: 'var(--text)' }}>
              {skill.name}
            </div>
            <div style={{ height: 3, background: 'var(--border)', borderRadius: 4, overflow: 'hidden', margin: '14px 0 10px' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.07, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  borderRadius: 4,
                  background: skill.gradient
                    ? 'linear-gradient(90deg, var(--pink), var(--accent))'
                    : `linear-gradient(90deg, var(--accent), var(--teal))`,
                }}
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {skill.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    color: 'var(--text3)',
                    background: 'rgba(255,255,255,.04)',
                    borderRadius: 4,
                    padding: '3px 8px',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
