// Needs Attention / Dormant — reactivation: recovery vs pre-lapse baseline,
// reactivation rates, and post-reactivation performance. The inactivity
// definition is an open item the client asked analytics to recommend.

import { useMemo } from 'react'
import { byId } from '../data/registry'
import { migrationMatrix } from '../data/synthetic.js'
import { applyFmt } from '../data/format'
import MetricCard from '../components/MetricCard'
import Scorecard from '../components/Scorecard'
import MigrationMatrix from '../components/MigrationMatrix'
import JourneyOptimization from '../components/JourneyOptimization'

const D = 'needs-attention-dormant'
const m = (k) => byId[`${D}.${k}`]

function RecoveryComparison({ scope }) {
  const pct = scope.baselineNcs ? scope.ncs / scope.baselineNcs : 0
  return (
    <div className="funnel" style={{ marginTop: 4 }}>
      <div className="funnel-stage">
        <div className="funnel-meta">
          <span className="funnel-label">Pre-lapse baseline NCS</span>
          <span className="funnel-value">{applyFmt('usd', scope.baselineNcs)}</span>
        </div>
        <div className="funnel-track">
          <div className="funnel-bar" style={{ width: '100%', background: 'var(--hairline-strong)' }} />
        </div>
      </div>
      <div className="funnel-stage">
        <div className="funnel-meta">
          <span className="funnel-label">Current-period NCS</span>
          <span className="funnel-value">{applyFmt('usd', scope.ncs)}</span>
          <span className="funnel-conv">{applyFmt('pct', pct)} of what these providers used to produce</span>
        </div>
        <div className="funnel-track">
          <div className="funnel-bar" style={{ width: `${Math.max(2, pct * 100)}%`, background: 'var(--seg-needs-attention)' }} />
        </div>
      </div>
    </div>
  )
}

export default function NeedsAttentionDormant({ scope, priorScope, filter }) {
  const flows = useMemo(
    () =>
      migrationMatrix({ industries: filter.industries, products: filter.products, months: filter.months })
        .filter((f) => f.from === 'Needs Attention' || f.from === 'Dormant'),
    [filter],
  )

  return (
    <>
      <div className="row-hero">
        <MetricCard metricId={m('recovery').id} className="card chart-card hero-card">
          <div className="chart-head">
            <div>
              <div className="scorecard-name">{m('recovery').name}</div>
              <div className="scorecard-value">{applyFmt('usd', scope.ncs)}</div>
              <div className="scorecard-plain">{m('recovery').plain}</div>
            </div>
          </div>
          <RecoveryComparison scope={scope} />
        </MetricCard>
        <div className="hero-side">
          <Scorecard metric={m('reactrate')} scope={scope} priorScope={priorScope} />
          <Scorecard metric={m('inactivity')} scope={scope} priorScope={priorScope} />
          <Scorecard metric={m('avgtrans')} scope={scope} priorScope={priorScope} />
        </div>
      </div>

      <section className="card">
        <div className="module-title">Executive View</div>
        <div className="metric-grid">
          {['subs', 'ncs', 'ncslift', 'appsper', 'repeat', 'mql', 'hand', 'product'].map((k) => (
            <Scorecard key={k} metric={m(k)} scope={scope} priorScope={priorScope} />
          ))}
        </div>
      </section>

      <div className="row-split">
        <section className="card">
          <div className="module-title">Reactivation KPIs</div>
          <div className="metric-grid" style={{ gridTemplateColumns: '1fr' }}>
            <Scorecard metric={m('react90')} scope={scope} priorScope={priorScope} />
            <Scorecard metric={m('postreact')} scope={scope} priorScope={priorScope} />
            <Scorecard metric={m('migration')} scope={scope} priorScope={priorScope} />
          </div>
        </section>
        <MetricCard metricId={m('migration').id} className="card chart-card">
          <div className="module-title">Segment migration — recovery paths</div>
          <MigrationMatrix flows={flows} height={300} />
        </MetricCard>
      </div>

      <JourneyOptimization
        dashId={D}
        scope={scope}
        priorScope={priorScope}
        filter={filter}
        segments={['Needs Attention', 'Dormant']}
      />
    </>
  )
}
