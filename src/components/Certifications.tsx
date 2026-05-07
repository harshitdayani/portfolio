import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { CERTIFICATIONS } from '../data'

export default function Certifications() {
  const { ref, inView } = useReveal()

  return (
    <section id="certifications" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: 60 }}
      >
        <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
          Credentials
        </div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em' }}>
          Anthropic <span className="gradient-text">Certified</span>
        </h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 20, textAlign: 'left' }}>
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="interactive"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              borderRadius: 16,
              padding: 28,
              position: 'relative',
              overflow: 'hidden',
              transition: 'all .3s',
            }}
            whileHover={{
              borderColor: 'rgba(99,102,241,.4)',
              y: -3,
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--accent), var(--teal))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, marginBottom: 16,
            }}>
              {cert.icon}
            </div>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6, lineHeight: 1.4, color: 'var(--text)' }}>
              {cert.name}
            </div>
            <div style={{ fontSize: 12, color: 'var(--accent3)', marginBottom: 4, fontWeight: 500 }}>
              {cert.issuer}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>
              {cert.date}{cert.id ? ` · ID: ${cert.id}` : ''}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
