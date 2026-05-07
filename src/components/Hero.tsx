import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { PERSONAL, STATS } from '../data'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ padding: '0 clamp(24px,5vw,80px)' }}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: 700, height: 700,
            background: 'radial-gradient(circle, var(--accent), transparent 70%)',
            filter: 'blur(100px)', opacity: .16,
            top: '-20%', left: '-10%',
            animation: 'orbDrift 12s ease-in-out infinite alternate',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 500, height: 500,
            background: 'radial-gradient(circle, var(--teal), transparent 70%)',
            filter: 'blur(100px)', opacity: .16,
            bottom: '-10%', right: '-5%',
            animation: 'orbDrift 16s ease-in-out infinite alternate-reverse',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 350, height: 350,
            background: 'radial-gradient(circle, var(--pink), transparent 70%)',
            filter: 'blur(100px)', opacity: .12,
            top: '40%', right: '20%',
            animation: 'orbDrift 20s ease-in-out infinite alternate',
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%,black,transparent)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-3xl" style={{ paddingTop: 100 }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-7"
          style={{
            background: 'var(--glass2)',
            border: '1px solid var(--border2)',
            borderRadius: 100,
            padding: '8px 18px',
            fontSize: 13,
            color: 'var(--accent3)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span
            style={{
              width: 7, height: 7,
              background: 'var(--teal)',
              borderRadius: '50%',
              animation: 'pulseDot 2s ease-in-out infinite',
              display: 'inline-block',
            }}
          />
          Available for new opportunities · Remote / Hybrid / Onsite
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: 'Syne,sans-serif',
            fontSize: 'clamp(52px,8vw,96px)',
            fontWeight: 800,
            lineHeight: .95,
            letterSpacing: '-.04em',
            marginBottom: 14,
          }}
        >
          <span style={{ display: 'block', color: 'var(--text)' }}>Harshit</span>
          <span className="gradient-text-full" style={{ display: 'block' }}>Dayani</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ fontSize: 'clamp(17px,2.5vw,22px)', color: 'var(--text2)', marginBottom: 20, fontWeight: 300, letterSpacing: '.02em' }}
        >
          {PERSONAL.role} · {PERSONAL.tagline}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ fontSize: 'clamp(15px,1.8vw,18px)', color: 'var(--text2)', lineHeight: 1.75, marginBottom: 44, maxWidth: 560, fontWeight: 300 }}
        >
          I don't just ship features — I <strong style={{ color: 'var(--text)', fontWeight: 500 }}>own outcomes</strong>. 6+ years building production systems across 5 industries, and now{' '}
          <strong style={{ color: 'var(--text)', fontWeight: 500 }}>pioneering AI-native architectures</strong> with Anthropic Claude, MCP, and RAG at their core.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex gap-4 flex-wrap"
        >
          <a
            href={`mailto:${PERSONAL.email}`}
            className="interactive btn-primary"
            style={{
              background: 'linear-gradient(135deg, var(--accent), #4f46e5)',
              color: '#fff', border: 'none',
              padding: '16px 36px', borderRadius: 10,
              fontSize: 15, fontWeight: 500,
              cursor: 'pointer', fontFamily: 'DM Sans,sans-serif',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'all .25s',
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(99,102,241,.4)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
            }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 7l-8 6-8-6" /><rect x="2" y="5" width="20" height="14" rx="2" />
            </svg>
            Hire Me
          </a>
          <Link
            to="projects"
            smooth
            duration={700}
            offset={-80}
            className="interactive"
            style={{
              background: 'transparent', color: 'var(--text)',
              border: '1px solid var(--border2)',
              padding: '16px 36px', borderRadius: 10,
              fontSize: 15, fontWeight: 400,
              cursor: 'pointer', fontFamily: 'DM Sans,sans-serif',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              backdropFilter: 'blur(10px)', transition: 'all .25s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'var(--glass2)'
              el.style.borderColor = 'var(--accent2)'
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = 'transparent'
              el.style.borderColor = 'var(--border2)'
              el.style.transform = 'translateY(0)'
            }}
          >
            View Projects
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap gap-10 mt-16 pt-10"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: 'Syne,sans-serif',
                  fontSize: 'clamp(28px,4vw,40px)',
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, var(--text), var(--accent3))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.num}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 4, letterSpacing: '.04em', textTransform: 'uppercase' }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes orbDrift {
          0%   { transform: translate(0,0) scale(1); }
          100% { transform: translate(40px,30px) scale(1.05); }
        }
        @keyframes pulseDot {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: .5; transform: scale(.8); }
        }
      `}</style>
    </section>
  )
}
