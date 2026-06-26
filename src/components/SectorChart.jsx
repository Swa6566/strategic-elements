import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { WATCHLIST, COMMODITY_PROXIES } from '../config.js';

const WINDOWS = [
  { key: '5D', label: '5 day' },
  { key: '13W', label: '13 week' },
  { key: 'YTD', label: 'Year to date' },
];

const METRIC_KEYS = {
  '5D': 'priceReturn5D',
  '13W': 'priceReturn13Week',
  YTD: 'priceReturnYTD',
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-title">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="chart-tooltip-row mono">
          <span style={{ color: p.color }}>●</span> {p.name}: {p.value?.toFixed?.(2) ?? '—'}%
        </p>
      ))}
    </div>
  );
}

export default function SectorChart({ metrics }) {
  const entities = [...WATCHLIST, ...COMMODITY_PROXIES];

  const data = WINDOWS.map((w) => {
    const row = { window: w.label };
    entities.forEach((e) => {
      const m = metrics?.[e.ticker]?.metric;
      const val = m?.[METRIC_KEYS[w.key]];
      row[e.ticker] = typeof val === 'number' ? val : null;
    });
    return row;
  });

  const hasAnyData = data.some((row) => entities.some((e) => row[e.ticker] != null));

  if (!hasAnyData) {
    return (
      <section className="sector-chart">
        <h2 className="section-title">Returns by window</h2>
        <p className="status-line">Chart will populate once fundamentals data loads.</p>
      </section>
    );
  }

  const colors = ['#a8704a', '#6f4f9e', '#c68f64', '#9b7ec7', '#8a5638', '#54397c', '#aa4f37'];

  return (
    <section className="sector-chart">
      <h2 className="section-title">Returns by window</h2>
      <p className="section-sub">Price return across the watchlist and the two sector ETFs, side by side.</p>
      <div className="chart-frame">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 5" stroke="var(--paper-line)" vertical={false} />
            <XAxis dataKey="window" tick={{ fill: 'var(--ink-dim)', fontSize: 12 }} axisLine={{ stroke: 'var(--paper-line-strong)' }} tickLine={false} />
            <YAxis tick={{ fill: 'var(--ink-dim)', fontSize: 12 }} axisLine={false} tickLine={false} unit="%" width={42} />
            <ReferenceLine y={0} stroke="var(--paper-line-strong)" />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--clay-wash)' }} />
            <Legend wrapperStyle={{ fontSize: 12, color: 'var(--ink-dim)' }} />
            {entities.map((e, i) => (
              <Bar key={e.ticker} dataKey={e.ticker} name={e.ticker} fill={colors[i % colors.length]} radius={[4, 4, 0, 0]} maxBarSize={28} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
