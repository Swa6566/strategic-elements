export default function Hero({ updatedAt, onRefresh, refreshing }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <p className="eyebrow">Critical minerals &amp; rare earth tracker</p>
        <h1 className="hero-title">
          The West is trying to build a supply chain China spent thirty years building.
        </h1>
        <p className="hero-thesis">
          Five companies are mining, refining, and processing the lithium and rare earths that
          batteries and magnets depend on — outside China's control. This tracks how they're
          actually doing, against two sector ETFs, with the news that's moving the story.
        </p>
        <div className="hero-meta">
          <span className="hero-updated mono">
            {updatedAt ? `Updated ${updatedAt.toLocaleTimeString()}` : 'Loading data…'}
          </span>
          <button className="refresh-btn" onClick={onRefresh} disabled={refreshing}>
            {refreshing ? 'Refreshing…' : 'Refresh data'}
          </button>
        </div>
      </div>
    </header>
  );
}
