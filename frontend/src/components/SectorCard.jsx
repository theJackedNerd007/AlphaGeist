import React from 'react';
import { getBadgeClass } from '../utils/badges';

function StrengthDots({ strength }) {
  const n = strength === 'high' ? 3 : strength === 'medium' ? 2 : 1;
  return (
    <span style={{ display: 'flex', gap: 3, marginRight: 10 }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          style={{
            width: 7, height: 7, borderRadius: '50%',
            background: i < n ? '#f5a623' : '#2a2a2a',
            display: 'inline-block',
          }}
        />
      ))}
    </span>
  );
}

/**
 * Displays NSE/BSE sector impact with strength indicators.
 */
export default function SectorCard({ sectors = [] }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>📊 &nbsp;Sector Impact</div>
      {sectors.length === 0 && <div style={styles.empty}>No sector data.</div>}
      {sectors.map((s, i) => (
        <div key={i} style={styles.row}>
          <span style={styles.name}>{s.sector}</span>
          <StrengthDots strength={s.strength} />
          <span className={`badge ${getBadgeClass(s.impact)}`}>{s.impact}</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card:  { background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 16 },
  header:{ fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2, fontFamily: 'IBM Plex Mono, monospace' },
  row:   { display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #141414' },
  name:  { flex: 1, fontSize: 13, color: '#ccc', fontWeight: 500 },
  empty: { color: '#333', fontSize: 12 },
};
