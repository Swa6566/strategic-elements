export default function About() {
  return (
    <section className="about-section">
      <h2 className="section-title">About this tracker</h2>
      <div className="about-grid">
        <div>
          <h3 className="about-subhead">Why these five companies</h3>
          <p>
            Each one sits at a different point in the chain the US and its allies are trying to
            rebuild outside China: extraction, refining, or magnet and battery-chemical
            production. Two ETFs (REMX, SETM) are included as a sector-wide benchmark.
          </p>
        </div>
        <div>
          <h3 className="about-subhead">Where the numbers come from</h3>
          <p>
            Quotes and return windows come from Finnhub's free tier. Historical daily candles
            moved behind Finnhub's paid plan, so this tracker uses pre-computed return windows
            (5-day, 13-week, year-to-date) and 52-week range instead of charting raw price
            history.
          </p>
        </div>
        <div>
          <h3 className="about-subhead">News &amp; sentiment</h3>
          <p>
            Headlines come from FreeNewsApi, filtered to sector keywords. The sentiment dot is
            simple keyword matching — a research shortcut, not a model — meant to help you scan
            faster, not replace reading the headline.
          </p>
        </div>
      </div>
      <p className="about-disclaimer">
        Built as a portfolio project to demonstrate a data pipeline end to end — sourcing,
        processing, and insight delivery. This is not investment advice.
      </p>
    </section>
  );
}
