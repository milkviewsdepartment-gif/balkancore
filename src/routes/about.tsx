import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const staff = [
  {
    name: 'StoneBlade_RX',
    role: 'Server Owner',
    since: '2019',
    color: '#f87171',
    desc: 'Founded CraftLands in 2019 from a small LAN server. Oversees all server operations and long-term direction.',
    initial: 'S',
  },
  {
    name: 'AzureCreeper',
    role: 'Head Admin',
    since: '2020',
    color: '#38bdf8',
    desc: 'Manages staff hiring, player disputes, and plugin development. Responsible for the custom economy system.',
    initial: 'A',
  },
  {
    name: 'OreDigger92',
    role: 'Administrator',
    since: '2021',
    color: '#f59e0b',
    desc: 'Handles anti-cheat enforcement, ban appeals, and security monitoring 24/7.',
    initial: 'O',
  },
  {
    name: 'FernValley',
    role: 'Builder Lead',
    since: '2021',
    color: '#4ade80',
    desc: 'Leads the build team responsible for all custom structures, event maps, and spawn designs.',
    initial: 'F',
  },
  {
    name: 'RedstoneWitch',
    role: 'Developer',
    since: '2022',
    color: '#c084fc',
    desc: 'Writes all custom plugins in-house. Authored the PvP ranking system and the custom dungeon framework.',
    initial: 'R',
  },
  {
    name: 'MarbleCliff',
    role: 'Moderator',
    since: '2023',
    color: '#94a3b8',
    desc: 'First point of contact for player support, chat moderation, and in-game rule enforcement.',
    initial: 'M',
  },
]

const milestones = [
  { year: '2019', label: 'Founded', desc: 'CraftLands launched with a single vanilla survival world.' },
  { year: '2020', label: '10,000 Players', desc: 'Custom economy and the first PvP arenas were introduced.' },
  { year: '2021', label: 'Season System', desc: 'Moved to seasonal resets with carry-over ranks and cosmetics.' },
  { year: '2022', label: '50,000 Registered', desc: 'Launched the custom dungeons system and town governance plugin.' },
  { year: '2023', label: 'Bedrock Support', desc: 'Added cross-play allowing Bedrock Edition players to join.' },
  { year: '2024', label: 'Season 4 Live', desc: 'Custom nether biomes, 120+ quests, and a reworked economy.' },
]

function AboutPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <section
        style={{
          padding: '72px 24px 64px',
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
          OUR STORY
        </div>
        <h1
          className="font-pixel text-white mb-5"
          style={{ fontSize: 'clamp(20px, 4vw, 36px)' }}
        >
          About CraftLands
        </h1>
        <p
          className="mx-auto"
          style={{
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            fontSize: '16px',
            lineHeight: 1.75,
          }}
        >
          What started as a tiny LAN server between friends in 2019 has grown into one of the
          most-loved Minecraft communities on the internet — 124,000 registered players and
          counting.
        </p>
      </section>

      {/* Story */}
      <section style={{ padding: '80px 24px' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2
                className="font-pixel text-white mb-6"
                style={{ fontSize: 'clamp(13px, 2.2vw, 20px)' }}
              >
                How We Started
              </h2>
              <div className="space-y-4" style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.8 }}>
                <p>
                  CraftLands was born out of a group of five high school friends who wanted a survival
                  server that felt alive. The original world ran on an old gaming PC under a desk,
                  and the first fifty players were recruited from a single Reddit post.
                </p>
                <p>
                  Within six months, the server outgrew its hardware twice. Custom plugins were written
                  to add features the community kept requesting — land claiming, an auction house, player
                  towns. Each feature was built in direct response to feedback, not a roadmap.
                </p>
                <p>
                  By 2021 we introduced the seasonal reset system, which remains the heart of
                  CraftLands today. Every season brings a fresh world while preserving what you've
                  earned — your rank, cosmetics, and standing in the community.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-4">
              {[
                {
                  title: 'Community First',
                  desc: 'Every major change goes through community discussion. Players vote on season themes, rule changes, and new features.',
                  color: 'var(--accent-green)',
                },
                {
                  title: 'Anti-Pay-to-Win',
                  desc: 'All rank perks are quality-of-life and cosmetic. No rank gives a combat, loot, or economy advantage over free players.',
                  color: 'var(--accent-sky)',
                },
                {
                  title: 'Transparent Moderation',
                  desc: 'Ban appeals are public. Rule changes are announced 48 hours in advance. Staff decisions can be escalated.',
                  color: 'var(--accent-gold)',
                },
              ].map((val) => (
                <div
                  key={val.title}
                  style={{
                    background: 'var(--bg-stone)',
                    border: '1px solid var(--border-dim)',
                    borderLeft: `3px solid ${val.color}`,
                    padding: '20px 22px',
                  }}
                >
                  <div className="font-bold text-white mb-1.5">{val.title}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '13.5px', lineHeight: 1.65 }}>
                    {val.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        style={{
          padding: '72px 24px',
          background: 'var(--bg-stone)',
          borderTop: '1px solid var(--border-dim)',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-pixel mb-3"
              style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
            >
              HISTORY
            </div>
            <h2
              className="font-pixel text-white"
              style={{ fontSize: 'clamp(13px, 2.2vw, 20px)' }}
            >
              Our Timeline
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 hidden md:block"
              style={{
                width: '1px',
                background: 'var(--border-dim)',
                transform: 'translateX(-50%)',
              }}
            />

            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div
                    className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'}`}
                  >
                    <div
                      className="font-bold text-white text-sm mb-1"
                      style={{ fontFamily: "'Nunito', sans-serif" }}
                    >
                      {m.label}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{m.desc}</div>
                  </div>

                  {/* Year marker */}
                  <div
                    className="md:mx-auto flex-shrink-0 w-20 flex items-center justify-center relative z-10"
                  >
                    <div
                      className="font-pixel px-3 py-2"
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-bright)',
                        color: 'var(--accent-green)',
                        fontSize: '8px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {m.year}
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Staff Team */}
      <section style={{ padding: '72px 24px' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-pixel mb-3"
              style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
            >
              THE TEAM
            </div>
            <h2
              className="font-pixel text-white"
              style={{ fontSize: 'clamp(13px, 2.2vw, 20px)' }}
            >
              Meet the Staff
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {staff.map((member) => (
              <div
                key={member.name}
                style={{
                  background: 'var(--bg-stone)',
                  border: '1px solid var(--border-dim)',
                  padding: '28px',
                }}
              >
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 flex items-center justify-center font-pixel flex-shrink-0"
                    style={{
                      background: `${member.color}18`,
                      border: `2px solid ${member.color}40`,
                      color: member.color,
                      fontSize: '16px',
                    }}
                  >
                    {member.initial}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{member.name}</div>
                    <div
                      className="font-pixel"
                      style={{ color: member.color, fontSize: '7px', marginTop: '2px' }}
                    >
                      {member.role}
                    </div>
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: 1.65 }}>
                  {member.desc}
                </p>
                <div
                  className="mt-3 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Staff since {member.since}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Server Specs */}
      <section
        style={{
          padding: '64px 24px',
          background: 'var(--bg-stone)',
          borderTop: '1px solid var(--border-dim)',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div
              className="font-pixel mb-3"
              style={{ color: 'var(--accent-green)', fontSize: '8px', letterSpacing: '0.12em' }}
            >
              TECHNICAL
            </div>
            <h2
              className="font-pixel text-white"
              style={{ fontSize: 'clamp(13px, 2.2vw, 20px)' }}
            >
              Server Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Server Software', value: 'Paper 1.21.4' },
              { label: 'Dedicated RAM', value: '128 GB DDR5' },
              { label: 'World Size', value: '80K × 80K blocks' },
              { label: 'Network', value: '10 Gbps uplink' },
              { label: 'Backup Frequency', value: 'Every 6 hours' },
              { label: 'DDoS Protection', value: 'Always-on' },
              { label: 'Data Center', value: 'Frankfurt, EU' },
              { label: 'Avg TPS', value: '19.94 / 20' },
            ].map((spec) => (
              <div
                key={spec.label}
                style={{
                  background: 'var(--bg-void)',
                  border: '1px solid var(--border-dim)',
                  padding: '18px',
                  textAlign: 'center',
                }}
              >
                <div
                  className="font-bold mb-1"
                  style={{ color: 'var(--text-primary)', fontSize: '13px' }}
                >
                  {spec.value}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{spec.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
