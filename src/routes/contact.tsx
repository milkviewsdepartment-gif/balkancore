import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function ContactForm() {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...fields }),
      })
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try Discord instead.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div
        style={{
          background: 'var(--bg-stone)',
          border: '1px solid rgba(74,222,128,0.3)',
          padding: '48px 32px',
          textAlign: 'center',
        }}
      >
        <div
          className="w-16 h-16 flex items-center justify-center mx-auto mb-5"
          style={{
            background: 'rgba(74,222,128,0.1)',
            border: '2px solid rgba(74,222,128,0.3)',
          }}
        >
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="none"
            stroke="var(--accent-green)"
            strokeWidth="2.5"
            strokeLinecap="square"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-pixel text-white mb-3" style={{ fontSize: '13px' }}>
          Message Sent!
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.7 }}>
          Thanks for reaching out. We'll get back to you within 24–48 hours. For urgent matters,
          join our Discord for a faster response.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot */}
      <input
        type="text"
        name="bot-field"
        style={{ position: 'absolute', left: '-9999px' }}
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
      />

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-bold mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Your Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={fields.name}
              onChange={handleChange}
              required
              placeholder="PixelHero_42"
              className="mc-input"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-bold mb-2"
              style={{ color: 'var(--text-secondary)' }}
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="mc-input"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-bold mb-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={fields.subject}
            onChange={handleChange}
            required
            className="mc-input"
            style={{
              appearance: 'none',
              background: 'var(--bg-stone)',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%234a5470' strokeWidth='2' fill='none'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 16px center',
            }}
          >
            <option value="">Select a topic...</option>
            <option value="rank-support">Rank / Purchase Support</option>
            <option value="ban-appeal">Ban Appeal</option>
            <option value="bug-report">Bug Report</option>
            <option value="staff-application">Staff Application</option>
            <option value="partnership">Partnership / Media</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-bold mb-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={fields.message}
            onChange={handleChange}
            required
            placeholder="Describe your issue or question in detail..."
            rows={6}
            className="mc-input"
            style={{ resize: 'vertical', minHeight: '140px' }}
          />
        </div>

        {error && (
          <div
            style={{
              background: 'rgba(248,113,113,0.1)',
              border: '1px solid rgba(248,113,113,0.3)',
              color: 'var(--accent-red)',
              padding: '12px 16px',
              fontSize: '13px',
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={loading}
          style={{ textAlign: 'center', opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'SENDING...' : 'SEND MESSAGE'}
        </button>
      </div>
    </form>
  )
}

function ContactPage() {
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
          GET IN TOUCH
        </div>
        <h1
          className="font-pixel text-white mb-4"
          style={{ fontSize: 'clamp(20px, 4vw, 36px)' }}
        >
          Contact Us
        </h1>
        <p
          className="mx-auto text-sm"
          style={{ color: 'var(--text-muted)', maxWidth: '440px', lineHeight: 1.75 }}
        >
          Need help with a rank, want to report a bug, or applying for staff? Reach out and we'll
          respond within 24–48 hours.
        </p>
      </section>

      {/* Main content */}
      <section style={{ padding: '64px 24px' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact cards */}
          <div className="lg:col-span-2 space-y-4">
            {/* Discord — preferred */}
            <div
              style={{
                background: 'var(--bg-stone)',
                border: '1px solid rgba(88, 101, 242, 0.4)',
                padding: '24px',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.3)' }}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path
                      d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.055a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"
                      fill="#5865F2"
                    />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Discord</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>Fastest response</div>
                </div>
              </div>
              <a
                href="https://discord.gg/craftlands"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary block text-center"
                style={{ borderColor: 'rgba(88,101,242,0.5)', color: '#5865F2', fontSize: '9px' }}
              >
                JOIN DISCORD
              </a>
            </div>

            {/* Email */}
            <div
              style={{
                background: 'var(--bg-stone)',
                border: '1px solid var(--border-dim)',
                padding: '24px',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(74,222,128,0.1)',
                    border: '1px solid rgba(74,222,128,0.2)',
                    color: 'var(--accent-green)',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Email</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>24–48 hr response</div>
                </div>
              </div>
              <a
                href="mailto:admin@craftlands.net"
                style={{
                  color: 'var(--accent-green)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                admin@craftlands.net
              </a>
            </div>

            {/* Server IP */}
            <div
              style={{
                background: 'var(--bg-stone)',
                border: '1px solid var(--border-dim)',
                padding: '24px',
              }}
            >
              <div className="font-bold text-white text-sm mb-3">Server Information</div>
              <ul className="space-y-2 text-sm">
                {[
                  ['Server IP', 'play.craftlands.net'],
                  ['Java Edition', '1.20 – 1.21.4'],
                  ['Bedrock Port', '19132'],
                  ['Status', '— Online'],
                ].map(([label, value]) => (
                  <li key={label} className="flex justify-between items-center">
                    <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                    <span
                      className="font-bold"
                      style={{
                        color: label === 'Status' ? 'var(--accent-green)' : 'var(--text-secondary)',
                      }}
                    >
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div
              style={{
                background: 'var(--bg-stone)',
                border: '1px solid var(--border-dim)',
                padding: '36px',
              }}
            >
              <h2
                className="font-pixel text-white mb-6"
                style={{ fontSize: 'clamp(11px, 1.8vw, 15px)' }}
              >
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
