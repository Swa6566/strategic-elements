import { FINNHUB_BASE } from '../config.js';

const KEY = import.meta.env.VITE_FINNHUB_API_KEY;

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Finnhub ${res.status}`);
  return res.json();
}

// Real-time-ish quote: current, change, % change, high/low/open, prev close.
export async function getQuote(ticker) {
  if (!KEY) return null;
  return getJSON(`${FINNHUB_BASE}/quote?symbol=${ticker}&token=${KEY}`);
}

// Pre-computed return windows + 52w range + beta + market cap.
// Free-tier-safe: Finnhub moved /stock/candle behind a paid plan,
// so this app never calls it and never derives RSI/MACD/Bollinger
// from raw history.
export async function getMetrics(ticker) {
  if (!KEY) return null;
  return getJSON(`${FINNHUB_BASE}/stock/metric?symbol=${ticker}&metric=all&token=${KEY}`);
}

export async function getCompanyProfile(ticker) {
  if (!KEY) return null;
  return getJSON(`${FINNHUB_BASE}/stock/profile2?symbol=${ticker}&token=${KEY}`);
}

export async function getAllQuotes(tickers) {
  const results = await Promise.allSettled(tickers.map((t) => getQuote(t)));
  const map = {};
  tickers.forEach((t, i) => {
    map[t] = results[i].status === 'fulfilled' ? results[i].value : null;
  });
  return map;
}

export async function getAllMetrics(tickers) {
  const results = await Promise.allSettled(tickers.map((t) => getMetrics(t)));
  const map = {};
  tickers.forEach((t, i) => {
    map[t] = results[i].status === 'fulfilled' ? results[i].value : null;
  });
  return map;
}

export const hasFinnhubKey = Boolean(KEY);
