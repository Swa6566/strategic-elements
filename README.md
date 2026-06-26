# Strategic Elements — Critical Minerals & Rare Earth Tracker

A research dashboard tracking the companies building a Western alternative to
China's rare-earth and battery-metal supply chain: MP Materials, Lynas Rare
Earths, Energy Fuels, Albemarle, and Lithium Americas, plus two sector ETFs
(REMX, SETM).

This version is a palette refresh only — same structure, same data sources,
same env var names as before. The old ore-dark theme is replaced with a warm
cream paper base, a terracotta clay accent, and a single dusty-violet accent
used for emphasis (the top rule, active states, the refresh button).

## Stack

- React + Vite, no backend — everything fetches client-side
- [Finnhub](https://finnhub.io) (free tier) for live quotes and fundamentals
- [FreeNewsApi.io](https://www.freenewsapi.io) (free tier) for sector news
- Recharts for the returns-by-window chart
- Deployed as a static site (Netlify)

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in your two free API keys
npm run dev
```

## Environment variables

| Key | Where to get it |
|---|---|
| `VITE_FINNHUB_API_KEY` | finnhub.io/register — free tier |
| `VITE_FREENEWS_API_KEY` | freenewsapi.io — free tier, 5,000 req/day |

These are the **same variable names** your live Netlify site already has set
(under Site settings → Environment variables), so you don't need to touch
that part — just deploy the new build and it'll pick up the existing keys.

## Updating your existing Netlify site (no git needed)

1. Go to your site on [app.netlify.com](https://app.netlify.com)
2. Open the **Deploys** tab
3. Drag the `dist/` folder from `strategic-elements-live-site.zip` onto the
   deploy area (the box that says "Drag and drop your site output folder
   here")
4. Wait ~10 seconds — your existing URL updates in place, same address, new
   look

## Updating via GitHub (if you've set that up)

Replace your repo's contents with the `strategic-elements-source-code.zip`
contents, commit, and push. Netlify's existing build hook (or the included
`netlify.toml`) handles the rest.

## What changed from the previous version

- Colour tokens in `src/styles/tokens.css` — that's the whole redesign.
  Everything else (components, data fetching, env vars) is unchanged so your
  live API keys keep working without any reconfiguration.
- Text contrast was checked against WCAG AA for the new palette so the
  lighter accent colours stay readable on the cream background.
