import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'CraftLands — Minecraft Survival Server' },
      {
        name: 'description',
        content:
          'Join CraftLands, a premium Minecraft survival server featuring custom worlds, player economy, ranked PvP, and weekly events.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous' as const,
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@400;500;600;700;800;900&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: '64px' }}>{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
