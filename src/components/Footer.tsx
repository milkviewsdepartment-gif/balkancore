import { Link } from '@tanstack/react-router'

function CreeperIcon() {
  return (
    <svg viewBox="0 0 16 16" width="26" height="26" style={{ imageRendering: 'pixelated' }}>
      <rect width="16" height="16" fill="#4ade80" />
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

export function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-stone)',
        borderTop: '1px solid var(--border-dim)',
        marginTop: '80px',
        paddingTop: '56px',
        paddingBottom: '40px',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <CreeperIcon />
              <span
                className="font-pixel text-white"
                style={{ fontSize: '11px' }}
              >
                Craft<span style={{ color: 'var(--accent-green)' }}>Lands</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: 'var(--text-muted)', maxWidth: '280px' }}
            >
              A premium Minecraft survival server. Build, explore, and thrive with thousands of
              players worldwide. Running since 2019.
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-2 rounded"
              style={{
                background: 'rgba(74, 222, 128, 0.06)',
                border: '1px solid rgba(74, 222, 128, 0.15)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--accent-green)', display: 'inline-block' }}
              />
              <span style={{ color: 'var(--accent-green)', fontSize: '12px', fontWeight: 700 }}>
                play.craftlands.net
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="font-pixel mb-4"
              style={{ fontSize: '9px', color: 'var(--accent-green)' }}
            >
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {(
                [
                  ['/', 'Home'],
                  ['/about', 'About Us'],
                  ['/shop', 'Rank Shop'],
                  ['/rules', 'Server Rules'],
                  ['/contact', 'Contact'],
                ] as const
              ).map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm no-underline transition-colors"
                    style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3
              className="font-pixel mb-4"
              style={{ fontSize: '9px', color: 'var(--accent-green)' }}
            >
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span style={{ color: 'var(--text-muted)' }}>Java Edition</span>
                <div style={{ color: 'var(--text-primary)', fontWeight: 700 }}>1.20 – 1.21.4</div>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)' }}>Discord</span>
                <div>
                  <a
                    href="https://discord.gg/craftlands"
                    style={{ color: 'var(--accent-sky)', textDecoration: 'none', fontWeight: 700 }}
                  >
                    discord.gg/craftlands
                  </a>
                </div>
              </li>
              <li>
                <span style={{ color: 'var(--text-muted)' }}>Email</span>
                <div>
                  <a
                    href="mailto:admin@craftlands.net"
                    style={{ color: 'var(--accent-sky)', textDecoration: 'none', fontWeight: 700 }}
                  >
                    admin@craftlands.net
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pixel-divider mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-2">
          <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
            &copy; 2024 CraftLands. Not affiliated with Mojang Studios or Microsoft.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
            Made with care for the community.
          </p>
        </div>
      </div>
    </footer>
  )
}
