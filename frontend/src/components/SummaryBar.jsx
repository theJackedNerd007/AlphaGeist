import React from 'react';
import { getBadgeStyle } from '../utils/badges';

/**
 * SummaryBar — full-width card shown at the top of results.
 * Displays event type, sentiment, opportunity, confidence score, and summary text.
 */
export default function SummaryBar({ insight }) {
  const { event_type, global_impact, confidence, opportunity, summary } = insight;

  const confColor =
    confidence > 70 ? '#00e5a0' :
    confidence > 40 ? '#f5a623' :
    '#ff4d6d';

  const oppColor =
    opportunity === 'high'   ? '#00e5a0' :
    opportunity === 'medium' ? '#f5a623' :
    '#ff4d6d';

  return (
    <div style={styles.card}>
      <div style={styles.header}>📋 &nbsp;Analysis Summary</div>
      <div style={styles.body}>
        {/* Left: badges + text */}
        <div style={{ flex: 1 }}>
          <div style={styles.badges}>
            {event_type && (
              <span style={{ ...getBadgeStyle('neutral'), background: '#4d9fff22', color: '#4d9fff', border: '1px solid #4d9fff33' }}>
                {event_type.replace(/_/g, ' ')}
              </span>
            )}
            {global_impact?.sentiment && (
              <span style={getBadgeStyle(global_impact.sentiment)}>
                {global_impact.sentiment}
              </span>
            )}
            <span style={styles.oppText}>
              Opportunity:{' '}
              <span style={{ color: oppColor, fontWeight: 700 }}>
                {opportunity}
              </span>
            </span>
          </div>
          <p style={styles.summary}>{summary}</p>
        </div>

        {/* Right: confidence score */}
        <div style={styles.confBox}>
          <div style={{ ...styles.confNum, color: confColor }}>{confidence}</div>
          <div style={styles.confLabel}>Confidence</div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card:      { background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 16 },
  header:    { fontWeight: 700, fontSize: 11, color: '#fff', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 2, fontFamily: '"IBM Plex Mono", monospace' },
  body:      { display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' },
  badges:    { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 },
  oppText:   { fontSize: 12, color: '#666', fontFamily: '"IBM Plex Mono", monospace' },
  summary:   { margin: 0, color: '#aaa', fontSize: 13, lineHeight: 1.7 },
  confBox:   { textAlign: 'center', minWidth: 80 },
  confNum:   { fontSize: 44, fontWeight: 900, fontFamily: '"IBM Plex Mono", monospace', lineHeight: 1 },
  confLabel: { fontSize: 9, color: '#444', textTransform: 'uppercase', letterSpacing: 2, marginTop: 4, fontFamily: '"IBM Plex Mono", monospace' },
};
