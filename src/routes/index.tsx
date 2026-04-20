import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const features = [
  {
    title: 'Survival World',
    desc: 'Classic hardcore survival with land claiming, custom enchants, and a deep player-driven economy.',
    color: 'var(--accent-green)',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },
  {
    title: 'PvP Arenas',
    desc: 'Ranked competitive combat in custom-built arenas. Climb the ladder and earn exclusive rewards.',
    color: 'var(--accent-red)',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" /><line x1="13" y1="19" x2="19" y2="13" /><line x1="16" y1="16" x2="20" y2="20" /><line x1="19" y1="21" x2="21" y2="19" />
      </svg>
    ),
  },
  {
    title: 'Player Towns',
    desc: 'Found, manage, and grow entire towns. Govern citizens, levy taxes, declare wars or alliances.',
    color: 'var(--accent-gold)',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <rect x="2" y="7" width="20" height="14" rx="0" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    title: 'Player Economy',
    desc: 'Trade in the central marketplace, run auction houses, flip goods, and become a merchant lord.',
    color: 'var(--accent-sky)',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: 'Weekly Events',
    desc: 'Treasure hunts, build contests, raid nights, and seasonal holiday events with exclusive loot.',
    color: 'var(--accent-purple)',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: 'Custom World',
    desc: 'An 80,000×80,000 block handcrafted world with unique biomes, dungeons, and buried secrets.',
    color: '#fb923c',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
]

const updates = [
  {
    date: 'Dec 14, 2024',
    tag: 'UPDATE',
    tagColor: 'var(--accent-green)',
    title: 'Season 4 — The Nether Awakens',
    desc: 'Brand-new world reset, custom nether biomes, 120+ new quests, and reworked economy. Season 4 is live.',
  },
  {
    date: 'Dec 1, 2024',
    tag: 'EVENT',
    tagColor: 'var(--accent-gold)',
    title: 'Winter Festival 2024 is Running',
    desc: 'Earn the exclusive Snowfox pet and a set of winter cosmetics. Event runs all of December.',
  },
  {
    date: 'Nov 20, 2024',
    tag: 'PATCH',
    tagColor: 'var(--accent-sky)',
    title: 'Economy Rebalance v2.3',
    desc: 'Shop prices adjusted, 43 new craftable items added, and the auction house received significant performance improvements.',
  },
]

function GrassRow() {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex pointer-events-none"
      style={{ opacity: 0.12, overflow: 'hidden' }}
    >
      {Array.from({ length: 32 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          width="48"
          height="48"
          style={{ imageRendering: 'pixelated', flexShrink: 0, marginBottom: `${(i % 3) * -8}px` }}
        >
          <rect y="3" width="16" height="13" fill="#9B6333" />
          <rect width="16" height="3" fill="#5A9E32" />
          <rect x="3" y="3" width="3" height="2" fill="#7DCB45" opacity="0.6" />
          <rect x="10" y="3" width="2" height="2" fill="#7DCB45" opacity="0.6" />
        </svg>
      ))}
    </div>
  )
}

function HomePage() {
  const [copied, setCopied] = useState(false)
  const serverIP = 'play.craftlands.net'

  const copyIP = () => {
    navigator.clipboard.writeText(serverIP).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    })
  }

  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="hero-bg relative flex flex-col items-center justify-center overflow-hidden"
        style={{ minHeight: 'calc(100vh - 64px)', padding: '80px 24px 120px' }}
      >
        {/* Floating particles */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {Array.from({ length: 22 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${(i * 17 + 5) % 100}%`,
                bottom: '-10px',
                width: `${2 + (i % 3)}px`,
                height: `${2 + (i % 3)}px`,
                background: i % 6 === 0 ? 'var(--accent-gold)' : 'var(--accent-green)',
                animationDuration: `${9 + (i * 2.3) % 11}s`,
                animationDelay: `${(i * 1.7) % 9}s`,
                opacity: 0.25 + (i % 5) * 0.07,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
          {/* Online badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: 'rgba(74,222,128,0.07)',
              border: '1px solid rgba(74,222,128,0.22)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ background: 'var(--accent-green)', animation: 'pulse 2s infinite' }}
            />
            <span
              className="font-semibold"
              style={{ color: 'var(--accent-green)', fontSize: '13px' }}
            >
              847 players online right now
            </span>
          </div>

          {/* Title */}
          <h1
            className="font-pixel text-white leading-loose mb-5"
            style={{ fontSize: 'clamp(26px, 5.5vw, 58px)' }}
          >
            CRAFT<span style={{ color: 'var(--accent-green)' }}>LANDS</span>
          </h1>

          <p
            className="font-bold mb-2"
            style={{
              color: 'var(--text-secondary)',
              fontSize: 'clamp(15px, 2.5vw, 19px)',
              maxWidth: '560px',
              margin: '0 auto 8px',
            }}
          >
            The most immersive Minecraft survival experience.
          </p>
          <p
            className="mb-10"
            style={{
              color: 'var(--text-muted)',
              fontSize: '14px',
              maxWidth: '440px',
              margin: '0 auto 40px',
            }}
          >
            Custom worlds, player economy, ranked PvP, and weekly events — built by players, for
            players. Since 2019.
          </p>

          {/* Server IP copy */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <div
              className="flex items-center gap-3 px-5 py-3"
              style={{
                background: 'var(--bg-stone)',
                border: '1px solid var(--border-bright)',
              }}
            >
              <span
                className="font-pixel"
                style={{ color: 'var(--text-muted)', fontSize: '8px' }}
              >
                SERVER IP
              </span>
              <span className="font-bold tracking-wide" style={{ fontSize: '15px' }}>
                {serverIP}
              </span>
            </div>
            <button onClick={copyIP} className="btn-primary whitespace-nowrap">
              {copied ? 'COPIED!' : 'COPY IP'}
            </button>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/shop" className="btn-primary" style={{ fontSize: '11px', padding: '16px 30px' }}>
              Browse Ranks
            </Link>
            <Link to="/about" className="btn-secondary">
              Our Story
            </Link>
          </div>
        </div>

        <GrassRow />

        {/* Scroll hint */}
        <div
          className="absolute bottom-6 left-1/2 font-pixel text-center"
          style={{
            transform: 'translateX(-50%)',
            color: 'var(--text-muted)',
            fontSize: '7px',
          }}
        >
          <div className="mb-1.5">SCROLL DOWN</div>
          <div
            style={{
              width: '1px',
              height: '28px',
              background: 'var(--border-dim)',
              margin: '0 auto',
              animation: 'pulse 1.8s ease-in-out infinite',
            }}
          />
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section
        style={{
          background: 'var(--bg-stone)',
          borderTop: '1px solid var(--border-dim)',
          borderBottom: '1px solid var(--border-dim)',
          padding: '28px 24px',
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Players Online', value: '847', sub: 'right now' },
            { label: 'Total Registered', value: '124,391', sub: 'all time' },
            { label: 'Uptime This Month', value: '99.8%', sub: 'no downtime' },
            { label: 'Current Season', value: 'Season 4', sub: 'since Dec 14' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-black mb-0.5"
                style={{ color: 'var(--accent-green)', fontSize: 'clamp(20px, 3vw, 28px)' }}
              >
                {stat.value}
              </div>
              <div className="font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>
                {stat.label}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: '96px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-pixel mb-3 inline-block"
              style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
            >
              WHAT WE OFFER
            </div>
            <h2
              className="font-pixel text-white mb-4"
              style={{ fontSize: 'clamp(16px, 3vw, 26px)' }}
            >
              Server Features
            </h2>
            <p
              className="text-sm mx-auto"
              style={{ color: 'var(--text-muted)', maxWidth: '420px' }}
            >
              Everything you need for the ultimate Minecraft experience, packed into a single server.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feat) => (
              <div
                key={feat.title}
                style={{
                  background: 'var(--bg-stone)',
                  border: '1px solid var(--border-dim)',
                  padding: '28px',
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                className="group hover:border-[--border-bright]"
              >
                <div
                  className="flex items-center justify-center w-12 h-12 mb-5"
                  style={{
                    background: `${feat.color}15`,
                    color: feat.color,
                    border: `1px solid ${feat.color}30`,
                  }}
                >
                  {feat.icon}
                </div>
                <h3
                  className="font-bold text-white text-base mb-2"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                >
                  {feat.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', lineHeight: 1.65 }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest Updates ── */}
      <section style={{ background: 'var(--bg-stone)', padding: '80px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div
                className="font-pixel mb-2"
                style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
              >
                LATEST
              </div>
              <h2
                className="font-pixel text-white"
                style={{ fontSize: 'clamp(14px, 2.5vw, 22px)' }}
              >
                Server News
              </h2>
            </div>
          </div>
          <div className="space-y-3">
            {updates.map((u) => (
              <div
                key={u.title}
                style={{
                  background: 'var(--bg-void)',
                  border: '1px solid var(--border-dim)',
                  padding: '24px 28px',
                  display: 'flex',
                  gap: '24px',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ minWidth: '100px' }}>
                  <span
                    className="font-pixel inline-block px-2 py-1 mb-1.5"
                    style={{
                      background: `${u.tagColor}18`,
                      color: u.tagColor,
                      fontSize: '7px',
                    }}
                  >
                    {u.tag}
                  </span>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{u.date}</div>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-base mb-1">{u.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '13.5px' }}>{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section
        style={{
          padding: '100px 24px',
          textAlign: 'center',
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(74,222,128,0.055) 0%, transparent 70%)',
        }}
      >
        <div className="max-w-xl mx-auto">
          <h2
            className="font-pixel text-white mb-5"
            style={{ fontSize: 'clamp(16px, 3vw, 26px)' }}
          >
            Ready to Play?
          </h2>
          <p className="text-sm mb-8 mx-auto" style={{ color: 'var(--text-muted)', maxWidth: '380px' }}>
            Open Minecraft, add our server IP, and jump straight into the adventure. It only takes
            thirty seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/shop" className="btn-primary" style={{ fontSize: '11px' }}>
              Get a Rank
            </Link>
            <Link to="/contact" className="btn-secondary">
              Join Discord
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
