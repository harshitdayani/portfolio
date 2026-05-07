import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { EXPERIENCE_GROUPED, type CompanyGroup } from '../data'

function CompanyCard({ group, isOpen, onToggle }: { group: CompanyGroup; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      style={{
        background: 'var(--glass)',
        border: `1px solid ${isOpen ? group.color + '50' : 'var(--border)'}`,
        borderRadius: 20,
        overflow: 'hidden',
        transition: 'border-color .3s',
        marginBottom: 16,
      }}
    >
      {/* Company header */}
      <button
        onClick={onToggle}
        className="interactive"
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '24px 28px', background: 'none', border: 'none', cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `${group.color}18`,
            border: `1px solid ${group.color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: group.color }} />
          </div>
          <div>
            <div style={{ fontFamily: 'Syne,sans-serif', fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 3 }}>
              {group.company}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text3)', letterSpacing: '.04em' }}>
              {group.totalPeriod}
            </div>
          </div>
        </div>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: isOpen ? `${group.color}20` : 'var(--glass2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all .3s', flexShrink: 0,
          border: `1px solid ${isOpen ? group.color + '40' : 'var(--border)'}`,
        }}>
          <svg
            width="14" height="14" fill="none" stroke={isOpen ? group.color : 'var(--text2)'}
            strokeWidth="2" viewBox="0 0 24 24"
            style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .3s' }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </button>

      {/* Roles */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 28px 28px' }}>
              {group.roles.map((role, ri) => (
                <div
                  key={role.role}
                  style={{
                    borderLeft: `2px solid ${group.color}60`,
                    paddingLeft: 20,
                    paddingBottom: ri < group.roles.length - 1 ? 32 : 0,
                    position: 'relative',
                  }}
                >
                  {/* Timeline dot */}
                  <div style={{
                    position: 'absolute', left: -7, top: 4,
                    width: 12, height: 12, borderRadius: '50%',
                    background: group.color,
                    boxShadow: `0 0 10px ${group.color}80`,
                  }} />

                  <div style={{ marginBottom: 4, fontFamily: 'Syne,sans-serif', fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                    {role.role}
                  </div>
                  <div style={{ fontSize: 13, color: group.color, marginBottom: 4, fontWeight: 400 }}>
                    {role.period}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16, letterSpacing: '.04em' }}>
                    {role.type}
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                    {role.achievements.map((ach, ai) => (
                      <li key={ai} style={{ display: 'flex', gap: 10, color: 'var(--text2)', fontSize: 14, lineHeight: 1.7, fontWeight: 300 }}>
                        <span style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 1 }}>→</span>
                        {ach}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {role.chips.map((chip) => (
                      <span
                        key={chip}
                        style={{
                          fontSize: 11,
                          background: `${group.color}12`,
                          border: `1px solid ${group.color}30`,
                          borderRadius: 5,
                          padding: '4px 10px',
                          color: group.color,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Experience() {
  const { ref, inView } = useReveal()
  const [openCompany, setOpenCompany] = useState<string>('Zemoso Technologies')

  return (
    <section id="experience" style={{ padding: 'clamp(80px,10vw,140px) clamp(24px,5vw,80px)', maxWidth: 1200, margin: '0 auto' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: 60 }}
      >
        <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--accent2)', marginBottom: 14, fontWeight: 500 }}>
          Career Journey
        </div>
        <h2 style={{ fontFamily: 'Syne,sans-serif', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 700, letterSpacing: '-.03em', marginBottom: 12 }}>
          Experience <span className="gradient-text">timeline</span>
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 16, fontWeight: 300 }}>
          6+ years across 4 companies — click each to explore the full role history.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{ maxWidth: 820 }}
      >
        {EXPERIENCE_GROUPED.map((group) => (
          <CompanyCard
            key={group.company}
            group={group}
            isOpen={openCompany === group.company}
            onToggle={() => setOpenCompany(openCompany === group.company ? '' : group.company)}
          />
        ))}
      </motion.div>
    </section>
  )
}
