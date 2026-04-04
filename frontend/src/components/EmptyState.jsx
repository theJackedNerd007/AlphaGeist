import React from 'react';

/**
 * EmptyState — shown in the main panel before any event is analysed.
 */
export default function EmptyState() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.icon}>🌐</div>
      <div style={styles.title}>Enter a geopolitical event above</div>
      <div style={styles.sub}>
        AI will map it to NSE &amp; BSE trading insights — sectors, stocks, and F&amp;O strategies.
      </div>
      <div style={styles.tags}>
        {['War / Conflict', 'Sanctions', 'Central Bank', 'Trade Policy', 'Political Crisis', 'Economic Data'].map(t => (
          <span key={t} style={styles.tag}>{t}</span>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: 60, textAlign: 'center' },
  icon:    { fontSize: 64, marginBottom: 20, opacity: 0.2 },
  title:   { fontSize: 16, color: '#444', fontWeight: 600, marginBottom: 8 },
  sub:     { fontSize: 13, color: '#2e2e2e', lineHeight: 1.7, maxWidth: 420 },
  tags:    { display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 28 },
  tag:     { background: '#101010', border: '1px solid #1e1e1e', borderRadius: 20, padding: '4px 14px', fontSize: 11, color: '#2e2e2e', fontFamily: '"IBM Plex Mono", monospace' },
};
