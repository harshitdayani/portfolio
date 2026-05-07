import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const TAGS = ['Full Stack', 'AI Engineering', 'MCP Certified', 'Immediate Joiner', 'Remote-First']

export default function About() {
  const { ref, inView } = useReveal()

  return (
    <section id="about" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto' }}>
      <div
        ref={ref}
        className="grid gap-16 items-center"
        style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))' }}
      >
        {/* Visual card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div
            className="interactive"
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              borderRadius: 20,
              padding: '36px 32px',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden',
              maxWidth: 320,
              width: '100%',
            }}
          >
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg,rgba(99,102,241,.08),rgba(45,212,191,.04))',
              pointerEvents: 'none',
            }} />
            <div style={{
              width: 100, height: 100, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent), var(--teal))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Syne,sans-serif', fontSize: 32, fontWeight: 800, color: '#fff',
              margin: '0 auto 24px',
              boxShadow: '0 0 0 3px var(--bg), 0 0 0 5px var(--accent)',
            }}>
              HD
            </div>
            <div style={{ textAlign: 'center', fontFamily: 'Syne,sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
              Harshit Dayani
            </div>
            <div style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 14, marginBottom: 24 }}>
              Senior Software Engineer III
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {TAGS.map((t) => (
                <span
                  key={t}
                  style={{
                    background: 'var(--glass2)',
                    border: '1px solid var(--border)',
                    borderRadius: 100,
                    padding: '6px 14px',
                    fontSize: 12,
                    color: 'var(--accent3)',
                    fontWeight: 500,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Location', value: 'India' },
                { label: 'Experience', value: '6+ Years' },
                { label: 'Education', value: 'B.Tech CS · JECRC University' },
                { label: 'Availability', value: 'Immediate Joiner' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                  <span style={{ color: 'var(--text3)' }}>{item.label}</span>
                  <span style={{ color: 'var(--text2)', fontWeight: 400 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
            Who I Am
          </div>
          <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em', lineHeight: 1.05, marginBottom: 16 }}>
            Built for <span className="gradient-text">impact</span>,<br />obsessed with craft
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p
              style={{
                color: 'var(--text)',
                fontSize: 'clamp(16px,2vw,18px)',
                lineHeight: 1.75,
                fontWeight: 400,
                borderLeft: '3px solid var(--accent)',
                paddingLeft: 20,
              }}
            >
              I started as a Full Stack Developer and evolved into someone who bridges the gap between complex engineering and real business value — from refinery automation to now building AI-native systems.
            </p>
            <p style={{ color: 'var(--text2)', fontSize: 'clamp(14px,1.6vw,16px)', lineHeight: 1.8, fontWeight: 300 }}>
              My edge? I <strong style={{ color: 'var(--text)', fontWeight: 500 }}>don't just write code</strong> — I lead features end-to-end, communicate directly with clients, and take ownership at every stage. I've upgraded legacy systems, resolved critical security vulnerabilities, and driven zero-downtime migrations.
            </p>
            <p style={{ color: 'var(--text2)', fontSize: 'clamp(14px,1.6vw,16px)', lineHeight: 1.8, fontWeight: 300 }}>
              Right now I'm deep in the AI frontier — implementing <strong style={{ color: 'var(--text)', fontWeight: 500 }}>Model Context Protocol (MCP)</strong>, designing RAG-based agentic workflows, and building systems where LLMs are first-class architectural components. I hold <strong style={{ color: 'var(--text)', fontWeight: 500 }}>5 Anthropic certifications</strong>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
