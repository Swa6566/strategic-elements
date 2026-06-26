import { WATCHLIST } from '../config.js';

export default function MetricsBar({ quotes }) {
  const changes = WATCHLIST.map((c) => ({ ticker: c.ticker, name: c.name, pct: quotes?.[c.ticker]?.dp }))
    .filter((x) => x.pct != null && !Number.isNaN(x.pct));

  if (changes.length === 0) {
    return (
      <section className="metrics-bar metrics-bar-empty">
        <p className="status-line">Sector averages will appear once live quotes load.</p>
      </section>
    );
  }

  const avg = changes.reduce((sum, x) => sum + x.pct, 0) / changes.length;
  const best = changes.reduce((a, b) => (b.pct > a.pct ? b : a));
  const worst = changes.reduce((a, b) => (b.pct < a.pct ? b : a));
  const advancing = changes.filter((x) => x.pct > 0).length;

  return (
    <section className="metrics-bar">
      <div className="metric">
        <span className="metric-label">Sector average</span>
        <span className={`metric-value mono ${avg >= 0 ? 'dir-up' : 'dir-down'}`}>
          {avg >= 0 ? '+' : ''}
          {avg.toFixed(2)}%
        </span>
      </div>
      <div className="metric">
        <span className="metric-label">Leading today</span>
        <span className="metric-value">{best.name}</span>
        <span className="metric-sub mono dir-up">+{best.pct.toFixed(2)}%</span>
      </div>
      <div className="metric">
        <span className="metric-label">Lagging today</span>
        <span className="metric-value">{worst.name}</span>
        <span className="metric-sub mono dir-down">{worst.pct.toFixed(2)}%</span>
      </div>
      <div className="metric">
        <span className="metric-label">Advancing</span>
        <span className="metric-value mono">
          {advancing} / {changes.length}
        </span>
      </div>
    </section>
  );
}
