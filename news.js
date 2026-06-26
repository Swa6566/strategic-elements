import { FREENEWS_BASE, NEWS_KEYWORDS, SENTIMENT_POSITIVE, SENTIMENT_NEGATIVE } from '../config.js';

const KEY = import.meta.env.VITE_FREENEWS_API_KEY;

function tagSentiment(text) {
  const lower = text.toLowerCase();
  const hasPositive = SENTIMENT_POSITIVE.some((w) => lower.includes(w));
  const hasNegative = SENTIMENT_NEGATIVE.some((w) => lower.includes(w));
  if (hasPositive && !hasNegative) return 'positive';
  if (hasNegative && !hasPositive) return 'negative';
  return 'neutral';
}

export async function getSectorNews(limit = 12) {
  if (!KEY) return [];
  const query = encodeURIComponent(NEWS_KEYWORDS.slice(0, 4).join(' OR '));
  const res = await fetch(`${FREENEWS_BASE}/search?q=${query}&pageSize=${limit}&token=${KEY}`);
  if (!res.ok) throw new Error(`FreeNewsApi ${res.status}`);
  const data = await res.json();
  const articles = data.articles || data.results || [];
  return articles.map((a) => ({
    title: a.title,
    source: a.source?.name || a.source || 'Unknown source',
    url: a.url,
    publishedAt: a.publishedAt || a.published_at,
    sentiment: tagSentiment(a.title || ''),
  }));
}

export const hasNewsKey = Boolean(KEY);
