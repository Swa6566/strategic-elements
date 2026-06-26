// Core watchlist: companies building a Western alternative to
// China's rare-earth and battery-metal supply chain.
export const WATCHLIST = [
  {
    ticker: 'MP',
    name: 'MP Materials',
    role: 'Mining & refining',
    element: { symbol: 'Nd', name: 'Neodymium', family: 'lanthanide' },
    blurb: 'Owns Mountain Pass, the only integrated rare-earth mine-to-magnet site in the US.',
  },
  {
    ticker: 'LYC.AX',
    name: 'Lynas Rare Earths',
    role: 'Mining & refining',
    element: { symbol: 'Dy', name: 'Dysprosium', family: 'lanthanide' },
    blurb: "Largest rare-earth producer outside China, with processing in Malaysia and a new Texas plant.",
    note: 'ASX-listed — Finnhub free tier has limited coverage for this ticker.',
  },
  {
    ticker: 'UUUU',
    name: 'Energy Fuels',
    role: 'Mining & processing',
    element: { symbol: 'U', name: 'Uranium', family: 'actinide' },
    blurb: 'Uranium producer pivoting processing capacity toward rare earths at White Mesa Mill.',
  },
  {
    ticker: 'ALB',
    name: 'Albemarle',
    role: 'Refining & chemicals',
    element: { symbol: 'Li', name: 'Lithium', family: 'alkali' },
    blurb: "World's largest lithium chemicals producer for batteries and energy storage.",
  },
  {
    ticker: 'LAC',
    name: 'Lithium Americas',
    role: 'Mining (development)',
    element: { symbol: 'Li', name: 'Lithium', family: 'alkali' },
    blurb: 'Developing Thacker Pass, one of the largest known lithium deposits in the US.',
  },
];

// Sector ETFs used as broad commodity/sector proxies.
export const COMMODITY_PROXIES = [
  { ticker: 'REMX', name: 'VanEck Rare Earth & Strategic Metals ETF' },
  { ticker: 'SETM', name: 'Sprott Energy Transition Materials ETF' },
];

export const ALL_TICKERS = [
  ...WATCHLIST.map((c) => c.ticker),
  ...COMMODITY_PROXIES.map((c) => c.ticker),
];

export const FINNHUB_BASE = 'https://finnhub.io/api/v1';
export const FREENEWS_BASE = 'https://api.freenewsapi.io/v1';

export const NEWS_KEYWORDS = [
  'rare earth',
  'lithium',
  'critical minerals',
  'MP Materials',
  'Lynas',
  'Albemarle',
  'battery metals',
  'China export',
];

// Lightweight keyword sentiment tagging — not a real NLP model,
// just enough signal to colour-code headlines at a glance.
export const SENTIMENT_POSITIVE = ['surge', 'record', 'approve', 'expand', 'win', 'rises', 'boost', 'agreement'];
export const SENTIMENT_NEGATIVE = ['ban', 'restrict', 'fall', 'cut', 'delay', 'lawsuit', 'shortage', 'tariff', 'plunge'];
