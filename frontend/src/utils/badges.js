/**
 * badges.js — Maps impact/action values to CSS class names.
 * Used across all card components for consistent colour coding.
 */

/**
 * Returns a Tailwind-compatible badge class name based on sentiment value.
 * @param {string} val - e.g. "bullish", "sell", "risk-off", "up"
 * @returns {string} CSS class name
 */
export const getBadgeClass = (val) => {
  if (!val) return 'badge-muted';
  const v = val.toLowerCase().trim();

  const green = ['bullish', 'up', 'buy', 'risk-on', 'high', 'call'];
  const red   = ['bearish', 'down', 'sell', 'risk-off'];
  const amber = ['neutral', 'watch', 'medium', 'partial'];
  const blue  = ['low', 'put'];

  if (green.some(k => v.includes(k))) return 'badge-green';
  if (red.some(k   => v.includes(k))) return 'badge-red';
  if (amber.some(k => v.includes(k))) return 'badge-amber';
  if (blue.some(k  => v.includes(k))) return 'badge-blue';
  return 'badge-muted';
};

/**
 * Returns inline style object (for cases where className isn't enough).
 */
export const getBadgeStyle = (val) => {
  const cls = getBadgeClass(val);
  const map = {
    'badge-green': { background: '#00e5a022', color: '#00e5a0', border: '1px solid #00e5a033' },
    'badge-red':   { background: '#ff4d6d22', color: '#ff4d6d', border: '1px solid #ff4d6d33' },
    'badge-amber': { background: '#f5a62322', color: '#f5a623', border: '1px solid #f5a62333' },
    'badge-blue':  { background: '#4d9fff22', color: '#4d9fff', border: '1px solid #4d9fff33' },
    'badge-muted': { background: '#22222290', color: '#555',    border: '1px solid #2a2a2a'   },
  };
  return {
    ...map[cls],
    borderRadius: 3,
    padding: '2px 8px',
    fontSize: 10,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: '"IBM Plex Mono", monospace',
    display: 'inline-block',
  };
};
