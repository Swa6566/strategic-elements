export default function RangeGauge({ low, high, current, ticker }) {
  if (low == null || high == null || current == null || high === low) {
    return <p className="status-line mono">{ticker}: range unavailable</p>;
  }
  const pct = Math.min(100, Math.max(0, ((current - low) / (high - low)) * 100));

  return (
    <div className="range-gauge">
      <div className="range-gauge-track">
        <div className="range-gauge-fill" style={{ width: `${pct}%` }} />
        <div className="range-gauge-marker" style={{ left: `${pct}%` }} />
      </div>
      <div className="range-gauge-labels mono">
        <span>${low.toFixed(2)}</span>
        <span className="range-gauge-current">${current.toFixed(2)}</span>
        <span>${high.toFixed(2)}</span>
      </div>
    </div>
  );
}
