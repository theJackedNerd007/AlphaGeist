import React, { useRef } from 'react';

const SAMPLES = [
  'US imposes sweeping new sanctions on Iran, blocking all oil exports from the Persian Gulf. Crude oil futures spike 8% on global markets.',
  'RBI surprises markets with an emergency 50 basis point rate cut amid sharp GDP slowdown and rising unemployment data.',
  'India-China border tensions escalate at LAC in Ladakh. Reports of major troop buildup on both sides. Government issues emergency security advisory.',
  'US Federal Reserve signals aggressive rate hikes of 75bps in next 3 meetings. Dollar index surges to 107. Global risk-off sentiment dominates.',
  'Russia-Ukraine conflict intensifies with major infrastructure attacks. Global wheat prices spike 15%. Natural gas supply disruptions feared across Europe.',
];

/**
 * NewsInput — textarea + sample buttons + analyze trigger.
 * @param {string}   value    - Controlled textarea value
 * @param {Function} onChange - Setter
 * @param {Function} onSubmit - Fires analysis
 * @param {boolean}  loading  - Disables button while loading
 * @param {string}   error    - Error message to display (or empty)
 */
export default function NewsInput({ value, onChange, onSubmit, loading, error }) {
  const ref = useRef();

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.label}>Geopolitical News Input</div>

      <textarea
        ref={ref}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Enter a geopolitical event, headline, or news summary… (Enter to submit, Shift+Enter for new line)"
        style={styles.textarea}
        rows={3}
      />

      {/* Sample event chips */}
      <div style={styles.samples}>
        {SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => onChange(s)}
            style={styles.chip}
            title={s}
          >
            {s.slice(0, 42)}…
          </button>
        ))}
      </div>

      <button
        onClick={onSubmit}
        disabled={loading || !value.trim()}
        style={{ ...styles.btn, opacity: loading || !value.trim() ? 0.45 : 1 }}
      >
        {loading ? '⏳  ANALYZING…' : '⚡  ANALYZE EVENT'}
      </button>

      {error && (
        <div style={styles.error}>
          ⚠️ &nbsp;{error}
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper:  { padding: '20px 28px', borderBottom: '1px solid #1a1a1a', background: '#0c0c0c', flexShrink: 0 },
  label:    { fontSize: 9, color: '#444', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 10, fontFamily: '"IBM Plex Mono", monospace' },
  textarea: { width: '100%', background: '#101010', border: '1px solid #2a2a2a', borderRadius: 6, color: '#c8c8c8', padding: '12px 14px', fontSize: 13, resize: 'vertical', fontFamily: '"Space Grotesk", sans-serif', outline: 'none', lineHeight: 1.6, boxSizing: 'border-box' },
  samples:  { display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  chip:     { background: '#101010', border: '1px solid #1e1e1e', borderRadius: 4, color: '#3a3a3a', fontSize: 10, padding: '4px 10px', cursor: 'pointer', fontFamily: '"IBM Plex Mono", monospace', whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: 230, textOverflow: 'ellipsis', transition: 'all 0.15s' },
  btn:      { marginTop: 14, background: '#00e5a0', color: '#000', border: 'none', borderRadius: 6, padding: '10px 28px', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: '"IBM Plex Mono", monospace', letterSpacing: 1, transition: 'all 0.2s' },
  error:    { marginTop: 10, background: '#ff4d6d11', border: '1px solid #ff4d6d33', borderRadius: 6, padding: '10px 14px', color: '#ff4d6d', fontSize: 12, lineHeight: 1.6 },
};
