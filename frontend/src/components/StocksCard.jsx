import React from 'react';
import { getBadgeClass } from '../utils/badges';

/**
 * Displays stock buy/sell/watch recommendations.
 */
export default function StocksCard({ stocks = [] }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>📈 &nbsp;Stock Recommendations</div>
      {stocks.length === 0 && <div style={styles.empty}>No stock data.</div>}
      {stocks.map((s, i) => (
        <div key={i} style={styles.row}>
          <div style={styles.top}>
            <span style={styles.ticker}>{s.ticker || s.name}</span>
            <span style={{ fontSize: 11, color: '#444', marginRight: 8 }}>{s.name}</span>
            <span className={`badge ${getBadgeClass(s.action)}`}>{s.action}</span>
          </div>
          <p style={styles.reason}>{s.reason}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card:   { background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 16 },
  header: { fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'IBM Plex Mono, monospace' },
  row:    { padding: '10px 0 10px 10px', borderBottom: '1px solid #141414', borderLeft: '2px solid #1e1e1e' },
  top:    { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 5 },
  ticker: { fontFamily: 'IBM Plex Mono, monospace', fontWeight: 700, color: '#fff', fontSize: 13 },
  reason: { margin: 0, color: '#666', fontSize: 12, lineHeight: 1.6 },
  empty:  { color: '#333', fontSize: 12 },
};
