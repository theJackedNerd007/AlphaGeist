import React from 'react';
import { getBadgeClass } from '../utils/badges';

/**
 * Displays global macro impact: Oil, Gold, USD, Equities, Sentiment
 */
export default function GlobalMacroCard({ data = {} }) {
  const ICONS = { oil: '🛢', gold: '🥇', usd: '💵', equities: '📉', sentiment: '🎭' };

  return (
    <div style={styles.card}>
      <div style={styles.header}>🌐 &nbsp;Global Macro Impact</div>
      <div style={styles.grid}>
        {Object.entries(data).map(([key, val]) => (
          <div key={key} style={styles.item}>
            <span style={styles.key}>{ICONS[key] || '▸'} &nbsp;{key}</span>
            <span className={`badge ${getBadgeClass(val)}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card:   { background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 16 },
  header: { fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'IBM Plex Mono, monospace' },
  grid:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  item:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 10px', background: '#111', borderRadius: 4 },
  key:    { fontSize: 11, color: '#666', textTransform: 'uppercase', letterSpacing: 1, fontFamily: 'IBM Plex Mono, monospace' },
};
