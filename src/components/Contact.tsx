import { useState } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { PERSONAL } from '../data'

export default function Contact() {
  const { ref, inView } = useReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/maqvqdgv', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  })
  setSent(true)
}

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,.05)',
    border: '1px solid var(--border2)',
    borderRadius: 10,
    padding: '14px 18px',
    color: 'var(--text)',
    fontFamily: 'DM Sans,sans-serif',
    fontSize: 15,
    outline: 'none',
    transition: 'border-color .2s',
  }

  const socials = [
    {
      label: 'LinkedIn',
      href: PERSONAL.linkedin,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: `mailto:${PERSONAL.email}`,
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M20 7l-8 6-8-6" /><rect x="2" y="5" width="20" height="14" rx="2" />
        </svg>
      ),
    },
    {
      label: 'Call',
      href: `tel:${PERSONAL.phone}`,
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.1 5.18a2 2 0 012-2.18h3a2 2 0 012 1.72 12.5 12.5 0 00.7 2.81 2 2 0 01-.45 2.11L9.91 10a16 16 0 006.29 6.29l.59-.59a2 2 0 012.11-.45 12.5 12.5 0 002.81.7A2 2 0 0122 16.92z" />
        </svg>
      ),
    },
    {
      label: 'Resume PDF',
      href: PERSONAL.resumeUrl,
      icon: (
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
      ),
      download: true,
    },
  ]

  return (
    <section id="contact" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
          Get In Touch
        </div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em', marginBottom: 12 }}>
          Let's build <span className="gradient-text">something</span>
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 'clamp(15px,1.8vw,18px)', fontWeight: 300, margin: '0 auto 48px', maxWidth: 500 }}>
          Open to Senior / Lead roles in full stack, AI engineering, or product-focused teams. Remote-first. Immediate joiner.
        </p>

        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div
            style={{
              background: 'var(--glass)',
              border: '1px solid var(--border)',
              borderRadius: 24,
              padding: 'clamp(32px,5vw,56px)',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg,rgba(99,102,241,.06),rgba(45,212,191,.04))',
              pointerEvents: 'none',
            }} />

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ padding: '40px 20px', textAlign: 'center' }}
              >
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Message sent!</div>
                <div style={{ color: 'var(--text2)', fontSize: 15 }}>Your email client should have opened. Talk soon.</div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
                <div style={{ marginBottom: 20, textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginBottom: 8, letterSpacing: '.04em', textTransform: 'uppercase' }}>
                    Your Name
                  </label>
                  <input
                    style={inputStyle}
                    type="text"
                    placeholder="Jane Smith"
                    value={form.name}
                    required
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--accent2)')}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--border2)')}
                  />
                </div>
                <div style={{ marginBottom: 20, textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginBottom: 8, letterSpacing: '.04em', textTransform: 'uppercase' }}>
                    Email
                  </label>
                  <input
                    style={inputStyle}
                    type="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    required
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--accent2)')}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--border2)')}
                  />
                </div>
                <div style={{ marginBottom: 24, textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginBottom: 8, letterSpacing: '.04em', textTransform: 'uppercase' }}>
                    Message
                  </label>
                  <textarea
                    style={{ ...inputStyle, resize: 'none' }}
                    rows={4}
                    placeholder="Tell me about the opportunity…"
                    value={form.message}
                    required
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--accent2)')}
                    onBlur={(e) => ((e.target as HTMLElement).style.borderColor = 'var(--border2)')}
                  />
                </div>
                <button
                  type="submit"
                  className="interactive"
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, var(--accent), #4f46e5)',
                    color: '#fff', border: 'none',
                    padding: '16px 36px', borderRadius: 10,
                    fontSize: 15, fontWeight: 500,
                    cursor: 'pointer', fontFamily: 'DM Sans,sans-serif',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'all .25s',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(99,102,241,.4)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                    ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                  }}
                >
                  Send Message
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                download={s.download}
                className="interactive"
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--glass2)', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '12px 20px',
                  color: 'var(--text2)', textDecoration: 'none', fontSize: 14,
                  transition: 'all .2s',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--accent2)'
                  el.style.color = 'var(--accent3)'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border)'
                  el.style.color = 'var(--text2)'
                  el.style.transform = 'translateY(0)'
                }}
              >
                {s.icon}
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
