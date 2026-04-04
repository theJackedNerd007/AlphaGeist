import React from 'react';
import { getBadgeClass } from '../utils/badges';

/**
 * Displays F&O (Futures & Options) strategy suggestions.
 */
export default function FNOCard({ strategy = [] }) {
  const borderColor = (strat) =>
    strat && strat.includes('CALL') ? '#00e5a0' : '#ff4d6d';

  return (
    <div style={styles.card}>
      <div style={styles.header}>⚡ &nbsp;F&amp;O Strategy</div>
      {strategy.length === 0 && <div style={styles.empty}>No F&O data.</div>}
      {strategy.map((f, i) => (
        <div key={i} style={{ ...styles.row, borderLeft: `3px solid ${borderColor(f.strategy)}` }}>
          <div style={styles.top}>
            <span style={styles.ticker}>{f.ticker || f.stock}</span>
            <span className={`badge ${getBadgeClass(f.strategy?.includes('BUY') ? 'buy' : 'sell')}`}>
              {f.strategy}
            </span>
            {f.direction  && <span style={styles.meta}>DIR: {f.direction}</span>}
            {f.volatility && <span style={styles.meta}>VOL: {f.volatility}</span>}
          </div>
          <p style={styles.reason}>{f.reason}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card:   { background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 16 },
  header: { fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'IBM Plex Mono, monospace' },
  row:    { padding: '10px 0 10px 12px', borderBottom: '1px solid #141414', marginBottom: 2 },
  top:    { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 5 },
  ticker: { fontFamily: 'IBM Plex Mono, monospace', fontWeight: 700, color: '#fff', fontSize: 13 },
  meta:   { fontSize: 11, color: '#f5a623', fontFamily: 'IBM Plex Mono, monospace' },
  reason: { margin: 0, color: '#666', fontSize: 12, lineHeight: 1.6 },
  empty:  { color: '#333', fontSize: 12 },
};
