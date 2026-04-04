import React from 'react';
import SummaryBar      from './SummaryBar';
import GlobalMacroCard from './GlobalMacroCard';
import SectorCard      from './SectorCard';
import StocksCard      from './StocksCard';
import FNOCard         from './FNOCard';

/**
 * InsightPanel — renders the full 2-column grid of analysis cards.
 * @param {object} insight - Full insight object from the API
 */
export default function InsightPanel({ insight }) {
  if (!insight) return null;

  return (
    <div style={styles.grid}>
      {/* Row 1: full-width summary */}
      <div style={styles.fullWidth}>
        <SummaryBar insight={insight} />
      </div>

      {/* Row 2: macro + sectors */}
      <GlobalMacroCard data={insight.global_impact || {}} />
      <SectorCard      sectors={insight.india_impact?.sectors || []} />

      {/* Row 3: stocks + F&O */}
      <StocksCard stocks={insight.stocks || []} />
      <FNOCard    strategy={insight.fno_strategy || []} />
    </div>
  );
}

const styles = {
  grid:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 24 },
  fullWidth: { gridColumn: '1 / -1' },
};
