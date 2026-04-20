# CraftLands — Minecraft Server Website

A full-featured website for a Minecraft survival server. Includes a homepage, shop, about, rules, and contact page, all built with a dark fantasy aesthetic inspired by Minecraft's visual language.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (SSR) |
| Router | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Fonts | Press Start 2P (pixel headings), Nunito (body) |
| Forms | Netlify Forms (with static HTML detection skeleton) |
| Deployment | Netlify |
| Language | TypeScript 5.7 (strict) |

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, stats, features, news feed |
| `/shop` | Rank shop — 5 tiers (Stone → Bedrock) + bundle deals |
| `/about` | Server story, staff team, timeline, infrastructure specs |
| `/rules` | Categorized server rules with severity indicators |
| `/contact` | Contact form (Netlify Forms), Discord link, server info |

## Running Locally

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Build for production
npm run build
```

### Environment Variables

No environment variables are required to run the site locally. To enable AI features if extending with chat assistants:

```
ANTHROPIC_API_KEY=your_key_here
```

## Deployment

Deployed automatically on Netlify. The `netlify.toml` configures:

- **Build command**: `vite build`
- **Publish directory**: `dist/client`
- **Dev command**: `netlify dev` on port 8888

> **Note**: Netlify Forms only work on deployed instances. Contact form submissions will not be processed in local development.

## Design System

The site uses CSS custom properties for all theme tokens (`--bg-void`, `--accent-green`, etc.) defined in `src/styles.css`. Typography pairs **Press Start 2P** for pixel-art headings with **Nunito** for readable body text. The color palette is dominated by deep obsidian blacks with emerald green and amber gold accents.
