import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/rules')({
  component: RulesPage,
})

interface RuleCategory {
  id: string
  title: string
  color: string
  icon: React.ReactNode
  rules: { id: string; title: string; detail: string; severity: 'warn' | 'temp' | 'perm' }[]
}

const categories: RuleCategory[] = [
  {
    id: 'conduct',
    title: 'Player Conduct',
    color: 'var(--accent-sky)',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    rules: [
      {
        id: 'C1',
        title: 'No harassment or personal attacks',
        detail:
          'Targeting, insulting, threatening, or degrading another player based on any personal characteristic — in chat, signs, or books — is not permitted.',
        severity: 'temp',
      },
      {
        id: 'C2',
        title: 'No hate speech or slurs',
        detail:
          'Slurs, hate symbols, discriminatory language, or content that demeans groups of people will result in an immediate permanent ban.',
        severity: 'perm',
      },
      {
        id: 'C3',
        title: 'Keep chat appropriate',
        detail:
          'Excessive caps, spam, flooding with repeated messages, or excessive profanity are all prohibited. English in global chat; other languages are welcome in private/town channels.',
        severity: 'warn',
      },
      {
        id: 'C4',
        title: 'No advertising other servers',
        detail: 'Sharing IPs or links to other Minecraft servers in any chat channel is not allowed.',
        severity: 'perm',
      },
    ],
  },
  {
    id: 'gameplay',
    title: 'Fair Play',
    color: 'var(--accent-green)',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
        <line x1="13" y1="19" x2="19" y2="13" />
        <line x1="16" y1="16" x2="20" y2="20" />
        <line x1="19" y1="21" x2="21" y2="19" />
      </svg>
    ),
    rules: [
      {
        id: 'G1',
        title: 'No hacked clients or exploit mods',
        detail:
          'Using clients, mods, or macros that provide unfair advantages — including fly hacks, x-ray, kill aura, or auto-clickers — is strictly forbidden.',
        severity: 'perm',
      },
      {
        id: 'G2',
        title: 'No exploiting game or plugin bugs',
        detail:
          'If you discover a duplication glitch, an economy exploit, or any bug that gives an unfair advantage, report it immediately. Abusing it will result in a ban and rollback.',
        severity: 'perm',
      },
      {
        id: 'G3',
        title: 'No AFK farming machines',
        detail:
          'Automated AFK farming setups that generate resources without active play — including AFK fish farms and auto-smelting loops — are not allowed in survival.',
        severity: 'warn',
      },
      {
        id: 'G4',
        title: 'PvP consent in the overworld',
        detail:
          'PvP is only allowed in designated arenas and in unclaimed land. Killing players at their own claims, spawn, or shops is not permitted. The Nether and End are open PvP.',
        severity: 'temp',
      },
    ],
  },
  {
    id: 'building',
    title: 'Building & Griefing',
    color: 'var(--accent-gold)',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
    rules: [
      {
        id: 'B1',
        title: 'No griefing claimed land',
        detail:
          'Destroying, stealing from, or modifying another player\'s claimed land without permission is considered griefing and will result in a ban and full restoration.',
        severity: 'perm',
      },
      {
        id: 'B2',
        title: 'No inappropriate builds',
        detail:
          'Builds that are sexually explicit, contain hate symbols, or are deliberately offensive will be removed without warning.',
        severity: 'perm',
      },
      {
        id: 'B3',
        title: 'No claim blocking',
        detail:
          'You may not surround another player\'s claim with your own claims to trap them or prevent them from expanding.',
        severity: 'warn',
      },
      {
        id: 'B4',
        title: 'Keep wilderness presentable',
        detail:
          'Leaving large holes, floating trees, or unsightly temporary structures in the shared wilderness is against our community standards. Clean up after yourself.',
        severity: 'warn',
      },
    ],
  },
  {
    id: 'economy',
    title: 'Economy & Trading',
    color: '#fb923c',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    rules: [
      {
        id: 'E1',
        title: 'No scamming',
        detail:
          'Intentionally misleading players about item quality, quantity, enchantments, or price during a trade is considered scamming and will result in a ban and forced compensation.',
        severity: 'perm',
      },
      {
        id: 'E2',
        title: 'No real-world trading',
        detail:
          'Exchanging in-game items, currency, or ranks for real money outside of our official shop is not allowed.',
        severity: 'perm',
      },
      {
        id: 'E3',
        title: 'No market manipulation',
        detail:
          'Deliberately buying out an entire category of goods to inflate prices, or coordinated price fixing, is prohibited.',
        severity: 'temp',
      },
    ],
  },
]

const severityMeta = {
  warn: { label: 'Warning', color: 'var(--accent-gold)' },
  temp: { label: 'Temp Ban', color: 'var(--accent-sky)' },
  perm: { label: 'Perm Ban', color: 'var(--accent-red)' },
}

function RulesPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <section
        style={{
          padding: '72px 24px 56px',
          textAlign: 'center',
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(74,222,128,0.06) 0%, transparent 60%)',
          borderBottom: '1px solid var(--border-dim)',
        }}
      >
        <div
          className="font-pixel mb-3 inline-block"
          style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
        >
          COMMUNITY STANDARDS
        </div>
        <h1
          className="font-pixel text-white mb-4"
          style={{ fontSize: 'clamp(20px, 4vw, 36px)' }}
        >
          Server Rules
        </h1>
        <p
          className="mx-auto text-sm"
          style={{ color: 'var(--text-muted)', maxWidth: '480px', lineHeight: 1.75 }}
        >
          These rules exist to ensure CraftLands remains a safe, fair, and enjoyable place for
          everyone. Ignorance of the rules is not accepted as an excuse.
        </p>

        {/* Severity legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          {Object.entries(severityMeta).map(([key, { label, color }]) => (
            <div key={key} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: color }}
              />
              <span className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Rules */}
      <section style={{ padding: '64px 24px' }}>
        <div className="max-w-5xl mx-auto space-y-10">
          {categories.map((cat) => (
            <div key={cat.id}>
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${cat.color}18`,
                    border: `1px solid ${cat.color}40`,
                    color: cat.color,
                  }}
                >
                  {cat.icon}
                </div>
                <h2
                  className="font-pixel"
                  style={{ color: cat.color, fontSize: 'clamp(10px, 1.8vw, 14px)' }}
                >
                  {cat.title}
                </h2>
              </div>

              {/* Rules list */}
              <div className="space-y-3">
                {cat.rules.map((rule) => {
                  const sev = severityMeta[rule.severity]
                  return (
                    <div
                      key={rule.id}
                      style={{
                        background: 'var(--bg-stone)',
                        border: '1px solid var(--border-dim)',
                        padding: '20px 24px',
                        display: 'grid',
                        gridTemplateColumns: 'auto 1fr auto',
                        gap: '16px',
                        alignItems: 'start',
                      }}
                    >
                      {/* Rule number */}
                      <div
                        className="font-pixel w-9 h-9 flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-dim)',
                          color: 'var(--text-muted)',
                          fontSize: '8px',
                        }}
                      >
                        {rule.id}
                      </div>

                      {/* Content */}
                      <div>
                        <div className="font-bold text-white text-sm mb-1.5">{rule.title}</div>
                        <div
                          style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.65 }}
                        >
                          {rule.detail}
                        </div>
                      </div>

                      {/* Severity badge */}
                      <div
                        className="font-pixel px-2 py-1 whitespace-nowrap self-start"
                        style={{
                          background: `${sev.color}14`,
                          color: sev.color,
                          border: `1px solid ${sev.color}30`,
                          fontSize: '7px',
                        }}
                      >
                        {sev.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Appeal note */}
      <section
        style={{
          padding: '48px 24px',
          background: 'var(--bg-stone)',
          borderTop: '1px solid var(--border-dim)',
        }}
      >
        <div
          className="max-w-3xl mx-auto text-center"
          style={{
            background: 'var(--bg-void)',
            border: '1px solid var(--border-bright)',
            padding: '36px',
          }}
        >
          <h3
            className="font-pixel text-white mb-3"
            style={{ fontSize: 'clamp(10px, 1.8vw, 14px)' }}
          >
            Think You Were Banned Unfairly?
          </h3>
          <p
            className="text-sm mb-6 mx-auto"
            style={{ color: 'var(--text-muted)', lineHeight: 1.75, maxWidth: '440px' }}
          >
            Every player has the right to appeal a ban. Open a support ticket in our Discord and a
            senior staff member will review your case within 72 hours.
          </p>
          <a
            href="https://discord.gg/craftlands"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ fontSize: '9px' }}
          >
            OPEN BAN APPEAL
          </a>
        </div>
      </section>
    </div>
  )
}
