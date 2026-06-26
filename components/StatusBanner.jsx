export default function StatusBanner({ hasFinnhub, hasNews }) {
  if (hasFinnhub && hasNews) return null;

  const missing = [];
  if (!hasFinnhub) missing.push('VITE_FINNHUB_API_KEY');
  if (!hasNews) missing.push('VITE_FREENEWS_API_KEY');

  return (
    <div className="status-banner" role="status">
      <span className="status-banner-dot" aria-hidden="true" />
      <p>
        Running without {missing.join(' and ')}. Live data for that section won't load until
        it's set as an environment variable and the site is rebuilt.
      </p>
    </div>
  );
}
