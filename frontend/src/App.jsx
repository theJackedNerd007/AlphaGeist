import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

// ─── API base (Node backend) ─────────────────────────────────────────────────
const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000' });

// ─── Colour helpers ───────────────────────────────────────────────────────────
const impactColor = (v) =>
  v === 'bullish' || v === 'up' || v === 'buy' ? '#00e5a0' :
  v === 'bearish' || v === 'down' || v === 'sell' ? '#ff4d6d' :
  '#f5a623';

const badge = (val) => {
  const color = impactColor(val);
  return { background: `${color}22`, color, border: `1px solid ${color}44`, borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 };
};

const strengthDots = (s) => {
  const n = s === 'high' ? 3 : s === 'medium' ? 2 : 1;
  return Array.from({ length: 3 }, (_, i) => (
    <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: i < n ? '#f5a623' : '#333', display: 'inline-block', marginRight: 2 }} />
  ));
};

// ─── Sub-components ───────────────────────────────────────────────────────────

const GlobalMacroCard = ({ data }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>🌐 Global Macro Impact</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {Object.entries(data).map(([k, v]) => (
        <div key={k} style={styles.macroItem}>
          <span style={{ color: '#888', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1 }}>{k}</span>
          <span style={badge(v)}>{v}</span>
        </div>
      ))}
    </div>
  </div>
);

const SectorCard = ({ sectors }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>📊 Sector Impact</div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {sectors.map((s, i) => (
        <div key={i} style={styles.sectorRow}>
          <span style={{ color: '#ccc', fontWeight: 600, fontSize: 13, flex: 1 }}>{s.sector}</span>
          <span style={{ marginRight: 8 }}>{strengthDots(s.strength)}</span>
          <span style={badge(s.impact)}>{s.impact}</span>
        </div>
      ))}
    </div>
  </div>
);

const StocksCard = ({ stocks }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>📈 Stock Recommendations</div>
    {stocks.map((s, i) => (
      <div key={i} style={styles.stockRow}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#fff', fontSize: 13 }}>{s.ticker || s.name}</span>
          <span style={badge(s.action)}>{s.action}</span>
        </div>
        <p style={{ margin: 0, color: '#888', fontSize: 12, lineHeight: 1.5 }}>{s.reason}</p>
      </div>
    ))}
  </div>
);

const FNOCard = ({ strategy }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>⚡ F&O Strategy</div>
    {strategy.map((f, i) => (
      <div key={i} style={{ ...styles.stockRow, borderLeft: `3px solid ${f.strategy?.includes('CALL') ? '#00e5a0' : '#ff4d6d'}` }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 4 }}>
          <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#fff', fontSize: 13 }}>{f.ticker || f.stock}</span>
          <span style={{ ...badge(f.strategy?.includes('BUY') ? 'buy' : 'sell'), fontSize: 10 }}>{f.strategy}</span>
          <span style={{ fontSize: 11, color: '#f5a623' }}>VOL: {f.volatility}</span>
        </div>
        <p style={{ margin: 0, color: '#888', fontSize: 12, lineHeight: 1.5 }}>{f.reason}</p>
      </div>
    ))}
  </div>
);

const HistoryItem = ({ item, onClick }) => (
  <div style={styles.historyItem} onClick={() => onClick(item)}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
      <span style={{ fontSize: 10, color: '#555', textTransform: 'uppercase', letterSpacing: 1 }}>{item.event_type}</span>
      <span style={{ fontSize: 10, color: '#444' }}>{new Date(item.created_at || Date.now()).toLocaleDateString()}</span>
    </div>
    <p style={{ margin: 0, color: '#aaa', fontSize: 12, lineHeight: 1.4 }}>{item.news_input?.slice(0, 80)}…</p>
    <div style={{ marginTop: 6 }}>
      <span style={badge(item.global_impact?.sentiment || 'neutral')}>{item.global_impact?.sentiment}</span>
    </div>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [news, setNews] = useState('');
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const textRef = useRef();

  const fetchHistory = async () => {
    try {
      const { data } = await API.get('/insights?limit=15');
      if (data.success) setHistory(data.data);
    } catch (_) {}
  };

  useEffect(() => { fetchHistory(); }, []);

  const analyze = async () => {
    if (!news.trim()) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await API.post('/analyze', { news });
      setInsight(data.data);
      fetchHistory();
    } catch (e) {
      setError(e?.response?.data?.error || 'Failed to connect to backend. Make sure all services are running.');
    } finally {
      setLoading(false);
    }
  };

  const SAMPLES = [
    'US imposes new sanctions on Iran, blocking oil exports from Persian Gulf',
    'RBI surprises market with 50bps rate cut amid slowing GDP growth',
    'India-China border tensions escalate at LAC, troops mobilised in Ladakh',
    'US Fed signals aggressive rate hikes; dollar index surges to 107',
    'Russia-Ukraine war intensifies; global wheat and energy prices spike',
  ];

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <span style={{ fontSize: 22 }}>⚔️</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#fff', letterSpacing: 1 }}>GEOPOLITICAL</div>
            <div style={{ fontWeight: 400, fontSize: 10, color: '#555', letterSpacing: 3, textTransform: 'uppercase' }}>Trading Intelligence</div>
          </div>
        </div>
        <div style={{ padding: '8px 12px', color: '#444', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2 }}>Recent Events</div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          {history.length === 0 && <div style={{ color: '#333', fontSize: 12, padding: '12px' }}>No history yet.</div>}
          {history.map((h, i) => <HistoryItem key={i} item={h} onClick={(item) => setInsight(item)} />)}
        </div>
        <div style={{ padding: 12, borderTop: '1px solid #1a1a1a', fontSize: 10, color: '#333', textAlign: 'center' }}>
          NSE & BSE · AI-Powered · v1.0
        </div>
      </aside>

      {/* Main */}
      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 20, color: '#fff' }}>Market Intelligence Dashboard</div>
            <div style={{ color: '#444', fontSize: 12, marginTop: 2 }}>Convert geopolitical events → Indian market insights</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00e5a0', boxShadow: '0 0 8px #00e5a0' }} />
            <span style={{ fontSize: 11, color: '#00e5a0' }}>LIVE</span>
          </div>
        </header>

        {/* Input */}
        <div style={styles.inputSection}>
          <div style={{ color: '#666', fontSize: 11, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 2 }}>Geopolitical News Input</div>
          <textarea
            ref={textRef}
            value={news}
            onChange={e => setNews(e.target.value)}
            placeholder="Enter a geopolitical event, headline, or news summary..."
            style={styles.textarea}
            rows={3}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
            {SAMPLES.map((s, i) => (
              <button key={i} onClick={() => setNews(s)} style={styles.chipBtn}>
                {s.slice(0, 40)}…
              </button>
            ))}
          </div>
          <button onClick={analyze} disabled={loading || !news.trim()} style={{ ...styles.analyzeBtn, opacity: loading || !news.trim() ? 0.5 : 1 }}>
            {loading ? '⏳ Analyzing...' : '⚡ Analyze Event'}
          </button>
          {error && <div style={{ color: '#ff4d6d', fontSize: 12, marginTop: 8, background: '#ff4d6d11', padding: 10, borderRadius: 6 }}>⚠️ {error}</div>}
        </div>

        {/* Results */}
        {insight && (
          <div style={styles.resultsGrid}>
            {/* Summary bar */}
            <div style={{ ...styles.card, gridColumn: '1 / -1', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                  <span style={badge(insight.event_type)}>{insight.event_type}</span>
                  <span style={badge(insight.global_impact?.sentiment)}>{insight.global_impact?.sentiment}</span>
                  <span style={{ fontSize: 12, color: '#888' }}>Opportunity: <span style={{ color: insight.opportunity === 'high' ? '#00e5a0' : insight.opportunity === 'medium' ? '#f5a623' : '#ff4d6d' }}>{insight.opportunity}</span></span>
                </div>
                <p style={{ margin: 0, color: '#bbb', fontSize: 13, lineHeight: 1.6 }}>{insight.summary}</p>
              </div>
              <div style={{ textAlign: 'center', minWidth: 80 }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: insight.confidence > 70 ? '#00e5a0' : insight.confidence > 40 ? '#f5a623' : '#ff4d6d', fontFamily: 'monospace' }}>
                  {insight.confidence}
                </div>
                <div style={{ fontSize: 10, color: '#555', textTransform: 'uppercase', letterSpacing: 2 }}>Confidence</div>
              </div>
            </div>

            <GlobalMacroCard data={insight.global_impact} />
            <SectorCard sectors={insight.india_impact?.sectors || []} />
            <StocksCard stocks={insight.stocks || []} />
            <FNOCard strategy={insight.fno_strategy || []} />
          </div>
        )}

        {!insight && !loading && (
          <div style={{ textAlign: 'center', marginTop: 60, color: '#2a2a2a' }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🌐</div>
            <div style={{ fontSize: 16, color: '#444', fontWeight: 600 }}>Enter a geopolitical event above</div>
            <div style={{ fontSize: 13, color: '#333', marginTop: 8 }}>AI will map it to NSE & BSE trading insights</div>
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  root: { display: 'flex', minHeight: '100vh', background: '#0a0a0a', fontFamily: '"IBM Plex Mono", "Courier New", monospace', color: '#ccc' },
  sidebar: { width: 240, minHeight: '100vh', background: '#0d0d0d', borderRight: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column' },
  logo: { padding: '20px 16px', borderBottom: '1px solid #1a1a1a', display: 'flex', gap: 10, alignItems: 'center' },
  historyItem: { padding: '10px 12px', borderBottom: '1px solid #111', cursor: 'pointer', transition: 'background 0.15s', ':hover': { background: '#111' } },
  main: { flex: 1, display: 'flex', flexDirection: 'column' },
  header: { padding: '20px 24px', borderBottom: '1px solid #1a1a1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  inputSection: { padding: '20px 24px', borderBottom: '1px solid #1a1a1a' },
  textarea: { width: '100%', background: '#111', border: '1px solid #222', borderRadius: 6, color: '#ccc', padding: 12, fontSize: 13, resize: 'vertical', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' },
  chipBtn: { background: '#111', border: '1px solid #222', borderRadius: 4, color: '#555', fontSize: 10, padding: '4px 8px', cursor: 'pointer', fontFamily: 'inherit' },
  analyzeBtn: { marginTop: 12, background: '#00e5a0', color: '#000', border: 'none', borderRadius: 6, padding: '10px 24px', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit', letterSpacing: 1 },
  resultsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 24, overflowY: 'auto', flex: 1 },
  card: { background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: 8, padding: 16 },
  cardHeader: { fontWeight: 700, fontSize: 13, color: '#fff', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 },
  macroItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #111' },
  sectorRow: { display: 'flex', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #111' },
  stockRow: { padding: '10px 0', borderBottom: '1px solid #111', paddingLeft: 8 },
};
