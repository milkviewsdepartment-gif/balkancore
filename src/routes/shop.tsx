import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/shop')({
  component: ShopPage,
})

interface Rank {
  id: string
  name: string
  price: number
  color: string
  borderColor: string
  glowColor: string
  tagline: string
  popular?: boolean
  perks: string[]
}

const ranks: Rank[] = [
  {
    id: 'stone',
    name: 'Stone',
    price: 4.99,
    color: '#9ca3af',
    borderColor: '#374151',
    glowColor: 'rgba(156, 163, 175, 0.1)',
    tagline: 'Begin your journey',
    perks: [
      'Gray name color in chat',
      '2 /home locations',
      '/fly within your claim',
      '5,000 extra claim blocks',
      '[Stone] chat prefix',
      'Access to /workbench',
    ],
  },
  {
    id: 'iron',
    name: 'Iron',
    price: 9.99,
    color: '#e2e8f0',
    borderColor: '#475569',
    glowColor: 'rgba(226, 232, 240, 0.08)',
    tagline: 'Forge your legacy',
    perks: [
      'All Stone perks',
      'Silver name color in chat',
      '5 /home locations',
      '15,000 extra claim blocks',
      '[Iron] chat prefix',
      'Access to /hat command',
      'Priority queue entry',
    ],
  },
  {
    id: 'diamond',
    name: 'Diamond',
    price: 24.99,
    color: '#38bdf8',
    borderColor: '#0ea5e9',
    glowColor: 'rgba(56, 189, 248, 0.12)',
    tagline: 'Shine brighter than the rest',
    popular: true,
    perks: [
      'All Iron perks',
      'Aqua name color in chat',
      '10 /home locations',
      '40,000 extra claim blocks',
      '[Diamond] chat prefix',
      'Access to /condense',
      'Custom join/leave messages',
      'Access to /nick (nickname)',
      'VIP Discord role',
    ],
  },
  {
    id: 'netherite',
    name: 'Netherite',
    price: 49.99,
    color: '#c084fc',
    borderColor: '#7c3aed',
    glowColor: 'rgba(192, 132, 252, 0.1)',
    tagline: 'Forged in the Nether',
    perks: [
      'All Diamond perks',
      'Purple name color in chat',
      '20 /home locations',
      '100,000 extra claim blocks',
      '[Netherite] chat prefix',
      'Access to /disguise',
      'Double claim block accrual rate',
      'Exclusive cosmetic trails',
      'Private Discord channel access',
    ],
  },
  {
    id: 'bedrock',
    name: 'Bedrock',
    price: 99.99,
    color: '#f87171',
    borderColor: '#dc2626',
    glowColor: 'rgba(248, 113, 113, 0.12)',
    tagline: 'Unbreakable. Unstoppable.',
    perks: [
      'All Netherite perks',
      'Custom RGB name color',
      'Unlimited /home locations',
      'Unlimited claim blocks',
      '[Bedrock] chat prefix',
      'Full cosmetics library',
      'Monthly exclusive in-game item',
      'Staff Discord channel access',
      'Name listed in /donators',
      'Early access to new features',
    ],
  },
]

const bundles = [
  {
    name: 'Starter Bundle',
    desc: 'Perfect for new players. Includes Stone rank + 3 months of double XP.',
    price: 7.49,
    saving: '33% OFF',
    color: '#9ca3af',
  },
  {
    name: 'Champion Bundle',
    desc: 'Diamond rank + 64 God-tier keys + exclusive Champion cosmetic set.',
    price: 34.99,
    saving: '30% OFF',
    color: '#38bdf8',
  },
  {
    name: 'Legend Bundle',
    desc: 'Bedrock rank + 128 God-tier keys + Legend title + all current season cosmetics.',
    price: 129.99,
    saving: '25% OFF',
    color: '#f87171',
  },
]

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      style={{ imageRendering: 'pixelated', flexShrink: 0 }}
    >
      <rect x="0" y="8" width="2" height="2" fill={color} />
      <rect x="2" y="10" width="2" height="2" fill={color} />
      <rect x="4" y="12" width="2" height="2" fill={color} />
      <rect x="6" y="10" width="2" height="2" fill={color} />
      <rect x="8" y="8" width="2" height="2" fill={color} />
      <rect x="10" y="6" width="2" height="2" fill={color} />
      <rect x="12" y="4" width="2" height="2" fill={color} />
      <rect x="14" y="2" width="2" height="2" fill={color} />
    </svg>
  )
}

function RankCard({ rank }: { rank: Rank }) {
  return (
    <div
      className="rank-card relative flex flex-col"
      style={{
        background: 'var(--bg-stone)',
        border: `1px solid ${rank.popular ? rank.borderColor : 'var(--border-dim)'}`,
        boxShadow: rank.popular ? `0 0 40px ${rank.glowColor}` : undefined,
        overflow: 'hidden',
      }}
    >
      {/* Popular badge */}
      {rank.popular && (
        <div
          className="font-pixel text-center py-2"
          style={{
            background: rank.color,
            color: '#020d18',
            fontSize: '8px',
            letterSpacing: '0.1em',
          }}
        >
          MOST POPULAR
        </div>
      )}

      {/* Header */}
      <div
        style={{
          padding: '28px 28px 20px',
          borderBottom: '1px solid var(--border-dim)',
          background: rank.popular ? `${rank.glowColor}` : undefined,
        }}
      >
        {/* Rank icon — pixel diamond/block */}
        <div
          className="w-12 h-12 mb-4 flex items-center justify-center"
          style={{
            background: `${rank.color}15`,
            border: `2px solid ${rank.color}40`,
          }}
        >
          <svg
            viewBox="0 0 16 16"
            width="28"
            height="28"
            style={{ imageRendering: 'pixelated' }}
          >
            <rect width="16" height="16" fill={`${rank.color}22`} />
            <rect x="3" y="3" width="10" height="10" fill={rank.color} opacity="0.85" />
            <rect x="1" y="1" width="2" height="2" fill={rank.color} opacity="0.4" />
            <rect x="13" y="1" width="2" height="2" fill={rank.color} opacity="0.4" />
            <rect x="1" y="13" width="2" height="2" fill={rank.color} opacity="0.4" />
            <rect x="13" y="13" width="2" height="2" fill={rank.color} opacity="0.4" />
            <rect x="5" y="5" width="6" height="6" fill="white" opacity="0.15" />
            <rect x="5" y="5" width="2" height="2" fill="white" opacity="0.3" />
          </svg>
        </div>

        <div
          className="font-pixel mb-1"
          style={{ color: rank.color, fontSize: '13px' }}
        >
          {rank.name}
        </div>
        <div
          className="text-xs mb-4"
          style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}
        >
          {rank.tagline}
        </div>

        <div className="flex items-baseline gap-1">
          <span
            className="font-black"
            style={{ color: 'var(--text-primary)', fontSize: '32px', lineHeight: 1 }}
          >
            ${rank.price}
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>one-time</span>
        </div>
      </div>

      {/* Perks list */}
      <div style={{ padding: '24px 28px', flex: 1 }}>
        <ul className="space-y-2.5">
          {rank.perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-sm">
              <span className="mt-0.5">
                <CheckIcon color={rank.color} />
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>{perk}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Buy button */}
      <div style={{ padding: '0 28px 28px' }}>
        <button
          className="w-full py-3 font-pixel transition-all duration-150"
          style={{
            background: rank.popular ? rank.color : 'transparent',
            color: rank.popular ? '#020d18' : rank.color,
            border: `2px solid ${rank.color}`,
            fontSize: '9px',
            letterSpacing: '0.08em',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            if (!rank.popular) {
              ;(e.currentTarget as HTMLButtonElement).style.background = rank.color
              ;(e.currentTarget as HTMLButtonElement).style.color = '#020d18'
            }
          }}
          onMouseLeave={(e) => {
            if (!rank.popular) {
              ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
              ;(e.currentTarget as HTMLButtonElement).style.color = rank.color
            }
          }}
        >
          PURCHASE {rank.name.toUpperCase()}
        </button>
      </div>
    </div>
  )
}

function ShopPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Header */}
      <section
        style={{
          padding: '72px 24px 56px',
          textAlign: 'center',
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(74,222,128,0.07) 0%, transparent 60%)',
          borderBottom: '1px solid var(--border-dim)',
        }}
      >
        <div
          className="font-pixel mb-3 inline-block"
          style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
        >
          RANK SHOP
        </div>
        <h1
          className="font-pixel text-white mb-4"
          style={{ fontSize: 'clamp(20px, 4vw, 36px)' }}
        >
          Support the Server
        </h1>
        <p
          className="mx-auto text-sm"
          style={{ color: 'var(--text-muted)', maxWidth: '480px', lineHeight: 1.7 }}
        >
          All rank purchases directly fund server costs, keeping CraftLands running for everyone.
          Ranks are permanent and carry over between seasons.
        </p>
      </section>

      {/* Ranks */}
      <section style={{ padding: '64px 24px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {ranks.map((rank) => (
              <RankCard key={rank.id} rank={rank} />
            ))}
          </div>
        </div>
      </section>

      {/* Bundles */}
      <section
        style={{
          padding: '64px 24px',
          background: 'var(--bg-stone)',
          borderTop: '1px solid var(--border-dim)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div
              className="font-pixel mb-3"
              style={{ color: 'var(--accent-gold)', fontSize: '8px', letterSpacing: '0.12em' }}
            >
              LIMITED TIME
            </div>
            <h2
              className="font-pixel text-white"
              style={{ fontSize: 'clamp(14px, 2.5vw, 22px)' }}
            >
              Bundle Deals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className="rank-card"
                style={{
                  background: 'var(--bg-void)',
                  border: '1px solid var(--border-dim)',
                  padding: '28px',
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-bold text-white text-base">{bundle.name}</h3>
                  <span
                    className="font-pixel px-2 py-1"
                    style={{
                      background: `${bundle.color}18`,
                      color: bundle.color,
                      fontSize: '7px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {bundle.saving}
                  </span>
                </div>
                <p
                  className="text-sm mb-5"
                  style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}
                >
                  {bundle.desc}
                </p>
                <div className="flex items-baseline gap-2 mb-5">
                  <span
                    className="font-black"
                    style={{ color: 'var(--text-primary)', fontSize: '26px' }}
                  >
                    ${bundle.price}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>one-time</span>
                </div>
                <button
                  className="w-full py-3 font-pixel transition-all"
                  style={{
                    background: 'transparent',
                    color: bundle.color,
                    border: `2px solid ${bundle.color}50`,
                    fontSize: '8px',
                    cursor: 'pointer',
                    letterSpacing: '0.08em',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLButtonElement).style.background = `${bundle.color}18`
                    ;(e.currentTarget as HTMLButtonElement).style.borderColor = bundle.color
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                    ;(e.currentTarget as HTMLButtonElement).style.borderColor = `${bundle.color}50`
                  }}
                >
                  GET BUNDLE
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / Notice */}
      <section style={{ padding: '64px 24px' }}>
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-pixel text-white mb-8 text-center"
            style={{ fontSize: 'clamp(13px, 2vw, 18px)' }}
          >
            Frequently Asked
          </h2>

          <div className="space-y-3">
            {[
              {
                q: 'Do ranks carry over after a season reset?',
                a: 'Yes. All purchased ranks are permanent and carry over to every new season. You keep your prefix, perks, and cosmetics forever.',
              },
              {
                q: 'How quickly is my rank applied?',
                a: 'Ranks are applied automatically within 1–5 minutes of a successful payment. If it takes longer, open a support ticket on Discord.',
              },
              {
                q: 'Can I upgrade from one rank to another?',
                a: 'Yes. You only pay the price difference when upgrading. Contact an admin on Discord to arrange an upgrade.',
              },
              {
                q: 'Are refunds available?',
                a: 'Due to the digital nature of game items, all sales are final. We do not offer refunds except in cases of verified technical failure.',
              },
            ].map(({ q, a }) => (
              <div
                key={q}
                style={{
                  background: 'var(--bg-stone)',
                  border: '1px solid var(--border-dim)',
                  padding: '20px 24px',
                }}
              >
                <div className="font-bold text-white text-sm mb-2">{q}</div>
                <div className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  {a}
                </div>
              </div>
            ))}
          </div>

          <p
            className="text-center text-xs mt-8"
            style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}
          >
            CraftLands is not affiliated with Mojang Studios or Microsoft. Minecraft is a trademark
            of Mojang AB. All purchases are voluntary donations. Game perks are subject to change
            with notice.
          </p>
        </div>
      </section>
    </div>
  )
}
