import React from 'react';

const STEPS = [
  'Classifying geopolitical event…',
  'Mapping global macro impact…',
  'Translating to Indian sectors…',
  'Identifying NSE/BSE stocks…',
  'Generating F&O strategy…',
];

/**
 * Loader — full-panel animated loading indicator shown while the AI runs.
 */
export default function Loader() {
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setStep(s => (s + 1) % STEPS.length);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={styles.wrapper}>
      <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
      <div style={styles.bar}>
        <div style={styles.fill} />
      </div>
      <div style={styles.step}>{STEPS[step]}</div>
      <div style={styles.sub}>AI analysis in progress · NSE &amp; BSE</div>

      <style>{`
        @keyframes loader {
          0%   { width: 0%;   margin-left: 0; }
          50%  { width: 80%;  margin-left: 10%; }
          100% { width: 0%;   margin-left: 100%; }
        }
        .loader-fill-anim {
          animation: loader 1.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: 60, gap: 14 },
  bar:     { width: 220, height: 2, background: '#1e1e1e', borderRadius: 2, overflow: 'hidden', position: 'relative' },
  fill:    { height: '100%', background: '#00e5a0', borderRadius: 2, animation: 'loader 1.6s ease-in-out infinite' },
  step:    { fontFamily: '"IBM Plex Mono", monospace', fontSize: 12, color: '#555', letterSpacing: 1 },
  sub:     { fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, color: '#2e2e2e', letterSpacing: 2 },
};
