import { PERSONAL } from '../data'

export default function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '40px clamp(24px,5vw,80px)',
        borderTop: '1px solid var(--border)',
        color: 'var(--text3)',
        fontSize: 14,
      }}
    >
      <p>
        Crafted with obsession by{' '}
        <span style={{ color: 'var(--accent3)' }}>{PERSONAL.name}</span> ·
        Senior Software Engineer · AI &amp; MCP Specialist
      </p>
      <p style={{ marginTop: 8, fontSize: 12 }}>
        {PERSONAL.email} · {PERSONAL.phone}
      </p>
    </footer>
  )
}
