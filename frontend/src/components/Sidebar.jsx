import React from 'react';
import { getBadgeStyle } from '../utils/badges';

/**
 * Sidebar — shows the logo and list of previously analysed events.
 * Clicking an item re-displays that insight in the main panel.
 */
export default function Sidebar({ history, activeIndex, onSelect }) {
  return (
    <aside style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <span style={{ fontSize: 26 }}>⚔️</span>
        <div>
          <div style={styles.logoTitle}>GEOPOLITICAL</div>
          <div style={styles.logoSub}>Trading Intelligence</div>
        </div>
      </div>

      <div style={styles.sectionLabel}>Recent Events</div>

      {/* History list */}
      <div style={styles.list}>
        {history.length === 0 && (
          <div style={styles.empty}>No events analysed yet.</div>
        )}
        {history.map((item, i) => (
          <div
            key={i}
            style={{
              ...styles.item,
              ...(i === activeIndex ? styles.itemActive : {}),
            }}
            onClick={() => onSelect(i)}
          >
            <div style={styles.itemMeta}>
              <span style={styles.itemType}>
                {item.data?.event_type?.replace(/_/g, ' ') || 'event'}
              </span>
              <span style={styles.itemDate}>
                {new Date(item.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <p style={styles.itemText}>
              {item.news.slice(0, 72)}{item.news.length > 72 ? '…' : ''}
            </p>
            <div style={{ marginTop: 6 }}>
              <span style={getBadgeStyle(item.data?.global_impact?.sentiment)}>
                {item.data?.global_impact?.sentiment || 'neutral'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.footer}>
        NSE &amp; BSE · AI-Powered · v1.0<br />
        <span style={{ color: '#2a2a2a' }}>Claude Sonnet 4</span>
      </div>
    </aside>
  );
}

const styles = {
  sidebar:    { width: 255, minHeight: '100vh', background: '#0c0c0c', borderRight: '1px solid #1a1a1a', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  logo:       { padding: '22px 18px', borderBottom: '1px solid #1a1a1a', display: 'flex', alignItems: 'center', gap: 12 },
  logoTitle:  { fontFamily: '"IBM Plex Mono", monospace', fontWeight: 700, fontSize: 13, color: '#f0f0f0', letterSpacing: 1 },
  logoSub:    { fontFamily: '"IBM Plex Mono", monospace', fontWeight: 400, fontSize: 9, color: '#2e2e2e', letterSpacing: 3, textTransform: 'uppercase' },
  sectionLabel:{ padding: '14px 16px 6px', fontSize: 9, color: '#2e2e2e', textTransform: 'uppercase', letterSpacing: 3, fontFamily: '"IBM Plex Mono", monospace' },
  list:       { flex: 1, overflowY: 'auto' },
  empty:      { padding: 16, color: '#2a2a2a', fontSize: 11 },
  item:       { padding: '10px 16px', borderBottom: '1px solid #111', cursor: 'pointer', transition: 'background 0.15s' },
  itemActive: { background: '#00e5a00a', borderLeft: '2px solid #00e5a0' },
  itemMeta:   { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  itemType:   { fontSize: 9, color: '#444', textTransform: 'uppercase', letterSpacing: 2, fontFamily: '"IBM Plex Mono", monospace' },
  itemDate:   { fontSize: 9, color: '#2e2e2e' },
  itemText:   { margin: 0, fontSize: 11, color: '#666', lineHeight: 1.45 },
  footer:     { padding: '12px 16px', borderTop: '1px solid #111', fontSize: 9, color: '#2a2a2a', textAlign: 'center', fontFamily: '"IBM Plex Mono", monospace', lineHeight: 1.8 },
};
