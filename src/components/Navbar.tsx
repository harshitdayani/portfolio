import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { PERSONAL } from '../data'

const NAV_LINKS = ['about', 'skills', 'projects', 'experience', 'certifications', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 transition-all duration-300"
      style={{
        padding: '18px clamp(24px,5vw,80px)',
        background: scrolled ? 'rgba(6,8,18,.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <a href="#" className="flex items-center gap-2">
        <svg width="110" height="28" viewBox="0 0 110 28">
          {/* H left stem */}
          <rect x="0" y="0" width="3.5" height="20" rx="1.75" fill="url(#ng)" />
          <rect x="13" y="0" width="3.5" height="20" rx="1.75" fill="url(#ng)" />
          <rect x="0" y="8.5" width="16.5" height="3" rx="1.5" fill="url(#ng)" />
          {/* Node */}
          <circle cx="23" cy="10" r="3.5" fill="none" stroke="url(#ng)" strokeWidth="1.5" />
          <circle cx="23" cy="10" r="1.5" fill="#2dd4bf" />
          {/* D */}
          <path d="M28 0 L28 20 L36 20 Q48 20 48 10 Q48 0 36 0 Z" fill="none" stroke="url(#ng)" strokeWidth="2" strokeLinejoin="round" />
          <defs>
            <linearGradient id="ng" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a5b4fc" />
              <stop offset="100%" stopColor="#2dd4bf" />
            </linearGradient>
          </defs>
        </svg>
      </a>

      {/* Desktop nav */}
      <ul className="hidden md:flex gap-8 list-none">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <Link
              to={link}
              smooth
              duration={600}
              offset={-80}
              className="interactive"
              style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 14, fontWeight: 400, letterSpacing: '.02em', cursor: 'pointer', transition: 'color .2s', textTransform: 'capitalize' }}
              activeClass="active-nav"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>

      <a
        href={`mailto:${PERSONAL.email}`}
        className="hidden md:inline-flex interactive"
        style={{
          background: 'linear-gradient(135deg, var(--accent), #4f46e5)',
          color: '#fff',
          border: 'none',
          padding: '10px 22px',
          borderRadius: 8,
          fontSize: 13,
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'opacity .2s, transform .2s',
        }}
        onMouseEnter={(e) => {
          ; (e.currentTarget as HTMLElement).style.opacity = '.85'
            ; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'
        }}
        onMouseLeave={(e) => {
          ; (e.currentTarget as HTMLElement).style.opacity = '1'
            ; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
        }}
      >
        Hire Me
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden interactive"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer', padding: 4 }}
        aria-label="Toggle menu"
      >
        <div style={{ width: 24, height: 2, background: 'var(--text)', marginBottom: 6, borderRadius: 2, transition: 'all .2s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
        <div style={{ width: 24, height: 2, background: 'var(--text)', marginBottom: 6, borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: 'all .2s' }} />
        <div style={{ width: 24, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all .2s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 md:hidden flex flex-col gap-4 p-6"
          style={{ background: 'rgba(6,8,18,.97)', borderBottom: '1px solid var(--border)' }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link}
              to={link}
              smooth
              duration={600}
              offset={-80}
              onClick={() => setMenuOpen(false)}
              style={{ color: 'var(--text2)', textDecoration: 'none', fontSize: 16, textTransform: 'capitalize', cursor: 'pointer' }}
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
