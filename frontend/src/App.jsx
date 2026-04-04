import React, { useState, useEffect } from 'react';
import Sidebar      from './components/Sidebar';
import NewsInput    from './components/NewsInput';
import InsightPanel from './components/InsightPanel';
import Loader       from './components/Loader';
import EmptyState   from './components/EmptyState';
import { analyzeNews, fetchInsights } from './api';

/**
 * App.jsx — Root component for the Geopolitical Trading Intelligence Dashboard.
 *
 * State:
 *  news        — controlled textarea value
 *  loading     — true while AI service is running
 *  error       — error message string (or empty)
 *  insight     — currently displayed insight object
 *  history     — array of { news, data, ts } objects (session + DB)
 *  activeIdx   — index into history for sidebar highlight
 */
export default function App() {
  const [news,      setNews]      = useState('');
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [insight,   setInsight]   = useState(null);
  const [history,   setHistory]   = useState([]);
  const [activeIdx, setActiveIdx] = useState(-1);

  // Load stored insights from MongoDB on mount
  useEffect(() => {
    fetchInsights(15)
      .then(res => {
        if (res.success && res.data.length) {
          const loaded = res.data.map(d => ({
            news: d.news_input,
            data: d,
            ts:   new Date(d.createdAt || Date.now()).getTime(),
          }));
          setHistory(loaded);
        }
      })
      .catch(() => {}); // silently ignore if backend is offline
  }, []);

  const handleAnalyze = async () => {
    if (!news.trim()) return;
    setLoading(true);
    setError('');
    setInsight(null);

    try {
      const res = await analyzeNews(news);
      const data = res.data;

      const entry = { news, data, ts: Date.now() };
      setHistory(prev => [entry, ...prev]);
      setActiveIdx(0);
      setInsight(data);
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        'Failed to connect. Make sure all services are running.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistory = (idx) => {
    setActiveIdx(idx);
    setInsight(history[idx]?.data || null);
    setError('');
  };

  return (
    <div style={styles.shell}>
      {/* ── Sidebar ──────────────────────────────────────────── */}
      <Sidebar
        history={history}
        activeIndex={activeIdx}
        onSelect={handleSelectHistory}
      />

      {/* ── Main ─────────────────────────────────────────────── */}
      <main style={styles.main}>

        {/* Header */}
        <header style={styles.header}>
          <div>
            <div style={styles.headerTitle}>Market Intelligence Dashboard</div>
            <div style={styles.headerSub}>
              Convert geopolitical events → Indian market insights
            </div>
          </div>
          <div style={styles.liveBadge}>
            <span style={styles.liveDot} />
            <span style={styles.liveText}>AI READY</span>
          </div>
        </header>

        {/* News input */}
        <NewsInput
          value={news}
          onChange={setNews}
          onSubmit={handleAnalyze}
          loading={loading}
          error={error}
        />

        {/* Dynamic content */}
        <div style={styles.content}>
          {loading  && <Loader />}
          {!loading && !insight && <EmptyState />}
          {!loading && insight  && <InsightPanel insight={insight} />}
        </div>
      </main>
    </div>
  );
}

// ── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  shell: {
    display: 'flex',
    minHeight: '100vh',
    background: '#080808',
    fontFamily: '"Space Grotesk", sans-serif',
    color: '#c8c8c8',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    overflow: 'hidden',
  },
  header: {
    padding: '18px 28px',
    borderBottom: '1px solid #1a1a1a',
    background: '#0c0c0c',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexShrink: 0,
  },
  headerTitle: { fontWeight: 700, fontSize: 18, color: '#f0f0f0', letterSpacing: '-0.5px' },
  headerSub:   { color: '#444', fontSize: 12, marginTop: 2 },
  liveBadge:   { display: 'flex', alignItems: 'center', gap: 8 },
  liveDot: {
    width: 7, height: 7, borderRadius: '50%',
    background: '#00e5a0',
    boxShadow: '0 0 10px #00e5a0',
    animation: 'pulse 2s infinite',
    display: 'inline-block',
  },
  liveText: {
    fontSize: 11, color: '#00e5a0',
    fontFamily: '"IBM Plex Mono", monospace',
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
};
