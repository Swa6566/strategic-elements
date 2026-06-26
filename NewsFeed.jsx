function timeAgo(iso) {
  if (!iso) return '';
  const diffMs = Date.now() - new Date(iso).getTime();
  const hrs = Math.round(diffMs / 3.6e6);
  if (hrs < 1) return 'just now';
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export default function NewsFeed({ articles, loading }) {
  return (
    <section className="news-feed">
      <h2 className="section-title">Sector news</h2>
      {loading && <p className="status-line">Loading headlines…</p>}
      {!loading && articles.length === 0 && (
        <p className="status-line">No headlines available right now.</p>
      )}
      <ul className="news-list">
        {articles.map((a, i) => (
          <li key={i} className="news-item">
            <span className={`news-dot sentiment-${a.sentiment}`} aria-hidden="true" />
            <div className="news-item-body">
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="news-title">
                {a.title}
              </a>
              <p className="news-meta mono">
                {a.source}
                {a.publishedAt ? ` · ${timeAgo(a.publishedAt)}` : ''}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
