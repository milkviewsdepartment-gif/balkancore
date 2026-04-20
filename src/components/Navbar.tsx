import { Link } from '@tanstack/react-router'
import { useState } from 'react'

const navLinks = [
  { to: '/' as const, label: 'Home' },
  { to: '/about' as const, label: 'About' },
  { to: '/shop' as const, label: 'Shop' },
  { to: '/rules' as const, label: 'Rules' },
  { to: '/contact' as const, label: 'Contact' },
]

function CreeperIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="30"
      height="30"
      style={{ imageRendering: 'pixelated', flexShrink: 0 }}
    >
      <rect width="16" height="16" fill="#4ade80" />
      <rect x="1" y="1" width="14" height="1" fill="#86efac" opacity="0.35" />
      <rect x="2" y="4" width="3" height="3" fill="#030d05" />
      <rect x="11" y="4" width="3" height="3" fill="#030d05" />
      <rect x="5" y="8" width="2" height="2" fill="#030d05" />
      <rect x="9" y="8" width="2" height="2" fill="#030d05" />
      <rect x="5" y="10" width="6" height="2" fill="#030d05" />
      <rect x="3" y="12" width="2" height="2" fill="#030d05" />
      <rect x="11" y="12" width="2" height="2" fill="#030d05" />
    </svg>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50" style={{ height: '64px' }}>
      <div
        className="max-w-6xl mx-auto px-5 flex items-center justify-between"
        style={{ height: '64px' }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 no-underline"
          style={{ textDecoration: 'none' }}
        >
          <CreeperIcon />
          <span
            className="font-pixel text-white hidden sm:block"
            style={{ fontSize: '11px', letterSpacing: '0.04em' }}
          >
            Craft<span style={{ color: 'var(--accent-green)' }}>Lands</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-4 py-2 text-sm font-bold no-underline transition-colors duration-200"
              style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
              activeProps={{
                style: { color: 'var(--accent-green)', textDecoration: 'none' },
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA button */}
        <div className="hidden md:flex items-center gap-3">
          <div
            className="flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(74, 222, 128, 0.08)',
              border: '1px solid rgba(74, 222, 128, 0.2)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: 'var(--accent-green)', animation: 'pulse 2s infinite' }}
            />
            <span style={{ color: 'var(--accent-green)', fontSize: '11px', fontWeight: 700 }}>
              847 Online
            </span>
          </div>
          <Link to="/shop" className="btn-primary" style={{ padding: '10px 18px', fontSize: '9px' }}>
            Get Rank
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          style={{ color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
          >
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden"
          style={{ background: 'var(--bg-stone)', borderTop: '1px solid var(--border-dim)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="block px-6 py-4 text-sm font-bold no-underline"
              style={{
                color: 'var(--text-secondary)',
                borderBottom: '1px solid var(--border-dim)',
                textDecoration: 'none',
              }}
              activeProps={{ style: { color: 'var(--accent-green)', textDecoration: 'none', borderBottom: '1px solid var(--border-dim)' } }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="px-6 py-4">
            <Link to="/shop" className="btn-primary block text-center" style={{ fontSize: '9px' }}>
              Get a Rank
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
