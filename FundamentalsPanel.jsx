import { WATCHLIST, COMMODITY_PROXIES } from '../config.js';
import RangeGauge from './RangeGauge.jsx';
import Term from './Term.jsx';

export default function FundamentalsPanel({ ticker, quote, metric, profile }) {
  const entity = [...WATCHLIST, ...COMMODITY_PROXIES].find((e) => e.ticker === ticker);
  if (!entity) return null;

  const m = metric?.metric;
  const q = quote;

  return (
    <section className="fundamentals-panel">
      <div className="fundamentals-header">
        <div>
          <h2 className="section-title">{entity.name}</h2>
          <p className="fundamentals-sub mono">{ticker}{entity.role ? ` · ${entity.role}` : ''}</p>
        </div>
        {q && (
          <div className="fundamentals-price">
            <span className="fundamentals-price-value mono">${q.c?.toFixed(2)}</span>
            <span className={`fundamentals-price-change mono ${q.dp >= 0 ? 'dir-up' : 'dir-down'}`}>
              {q.dp >= 0 ? '+' : ''}{q.dp?.toFixed(2)}%
            </span>
          </div>
        )}
      </div>

      {entity.blurb && <p className="fundamentals-blurb">{entity.blurb}</p>}
      {entity.note && <p className="fundamentals-note">{entity.note}</p>}

      {q && (
        <div className="fundamentals-range">
          <span className="metric-label">52-week range</span>
          <RangeGauge low={m?.['52WeekLow']} high={m?.['52WeekHigh']} current={q.c} ticker={ticker} />
        </div>
      )}

      <div className="fundamentals-grid">
        <Stat label="5-day return" value={m?.priceReturn5D} suffix="%" />
        <Stat label="Month to date" value={m?.priceReturnMTD} suffix="%" />
        <Stat label="13-week return" value={m?.priceReturn13Week} suffix="%" />
        <Stat label="Year to date" value={m?.priceReturnYTD} suffix="%" />
        <Stat label={<Term term="beta">Beta</Term>} value={m?.beta} />
        <Stat label="Market cap" value={profile?.marketCapitalization} suffix="M" prefix="$" raw />
      </div>
    </section>
  );
}

function Stat({ label, value, suffix = '', prefix = '', raw = false }) {
  const display = value == null || Number.isNaN(value) ? '—' : raw ? value.toLocaleString() : value.toFixed(2);
  const direction = !raw && typeof value === 'number' ? (value >= 0 ? 'dir-up' : 'dir-down') : '';
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className={`stat-value mono ${direction}`}>
        {value != null && !Number.isNaN(value) ? `${prefix}${display}${suffix}` : '—'}
      </span>
    </div>
  );
}
