import { useEffect, useState, useCallback } from 'react';
import Hero from './components/Hero.jsx';
import StatusBanner from './components/StatusBanner.jsx';
import PeriodicStrip from './components/PeriodicStrip.jsx';
import MetricsBar from './components/MetricsBar.jsx';
import SupplyChain from './components/SupplyChain.jsx';
import SectorChart from './components/SectorChart.jsx';
import FundamentalsPanel from './components/FundamentalsPanel.jsx';
import NewsFeed from './components/NewsFeed.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import { ALL_TICKERS, WATCHLIST } from './config.js';
import { getAllQuotes, getAllMetrics, getCompanyProfile, hasFinnhubKey } from './services/finnhub.js';
import { getSectorNews, hasNewsKey } from './services/news.js';

export default function App() {
  const [quotes, setQuotes] = useState({});
  const [metrics, setMetrics] = useState({});
  const [profile, setProfile] = useState(null);
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [activeTicker, setActiveTicker] = useState(WATCHLIST[0].ticker);

  const loadMarketData = useCallback(async () => {
    setRefreshing(true);
    try {
      const [q, m] = await Promise.all([getAllQuotes(ALL_TICKERS), getAllMetrics(ALL_TICKERS)]);
      setQuotes(q);
      setMetrics(m);
      setUpdatedAt(new Date());
    } catch (e) {
      console.error('Market data load failed', e);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadMarketData();
  }, [loadMarketData]);

  useEffect(() => {
    setLoadingNews(true);
    getSectorNews()
      .then(setNews)
      .catch((e) => console.error('News load failed', e))
      .finally(() => setLoadingNews(false));
  }, []);

  useEffect(() => {
    getCompanyProfile(activeTicker).then(setProfile).catch(() => setProfile(null));
  }, [activeTicker]);

  return (
    <>
      <div className="app-top-rule" />
      <StatusBanner hasFinnhub={hasFinnhubKey} hasNews={hasNewsKey} />
      <Hero updatedAt={updatedAt} onRefresh={loadMarketData} refreshing={refreshing} />

      <main>
        <div className="section-wrap">
          <PeriodicStrip quotes={quotes} activeTicker={activeTicker} onSelect={setActiveTicker} />
          <MetricsBar quotes={quotes} />
        </div>

        <div className="section-wrap">
          <FundamentalsPanel
            ticker={activeTicker}
            quote={quotes[activeTicker]}
            metric={metrics[activeTicker]}
            profile={profile}
          />
        </div>

        <div className="section-wrap">
          <SectorChart metrics={metrics} />
        </div>

        <div className="section-wrap">
          <SupplyChain />
        </div>

        <div className="section-wrap lower-grid">
          <NewsFeed articles={news} loading={loadingNews} />
          <About />
        </div>
      </main>

      <Footer />
    </>
  );
}
