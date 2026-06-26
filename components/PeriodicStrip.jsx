import { WATCHLIST } from '../config.js';

const FAMILY_LABEL = {
  lanthanide: 'Lanthanide',
  actinide: 'Actinide',
  alkali: 'Alkali metal',
};

function formatChange(pct) {
  if (pct == null || Number.isNaN(pct)) return '—';
  const sign = pct > 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

export default function PeriodicStrip({ quotes, activeTicker, onSelect }) {
  return (
    <section className="periodic-strip" aria-label="Watchlist, shown as periodic table tiles">
      {WATCHLIST.map((c) => {
        const q = quotes?.[c.ticker];
        const pct = q?.dp;
        const direction = pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat';
        const isActive = activeTicker === c.ticker;
        return (
          <button
            key={c.ticker}
            className={`element-tile family-${c.element.family} ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelect(c.ticker)}
            aria-pressed={isActive}
            title={`${c.name} (${c.ticker}) — ${c.blurb}`}
          >
            <span className="element-tile-symbol">{c.element.symbol}</span>
            <span className="element-tile-name">{c.element.name}</span>
            <span className={`element-tile-change mono dir-${direction}`}>
              {q ? formatChange(pct) : '···'}
            </span>
            <span className="element-tile-ticker mono">{c.ticker}</span>
          </button>
        );
      })}
    </section>
  );
}

export { FAMILY_LABEL };
