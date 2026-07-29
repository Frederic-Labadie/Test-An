// Overall Executive View — hero NCS trend, KPI grid, activation buckets,
// segment migration. Every block wraps in MetricCard so right-click
// methodology + feedback works on charts exactly like on tiles.

import { useMemo } from 'react'
import { byId } from '../data/registry'
import { series, activationBuckets, migrationMatrix } from '../data/synthetic.js'
import { applyFmt } from '../data/format'
import MetricCard from '../components/MetricCard'
import Scorecard from '../components/Scorecard'
import TrendChart from '../components/TrendChart'
import MigrationMatrix from '../components/MigrationMatrix'
import BucketTable from '../components/BucketTable'

const D = 'executive-overview'
const m = (key) => byId[`${D}.${key}`]

export default function ExecutiveOverview({ scope, priorScope, filter }) {
  const ncsSeries = useMemo(() => series('ncs', filter), [filter])
  const buckets = useMemo(() => activationBuckets(filter, 'exec-act'), [filter])
  const flows = useMemo(
    () => migrationMatrix({ industries: filter.industries, products: filter.products, months: filter.months }),
    [filter],
  )

  const heroDelta = priorScope.ncs ? (scope.ncs - priorScope.ncs) / priorScope.ncs : null

  return (
    <>
      <div className="row-hero">
        <MetricCard metricId={m('ncs').id} className="card chart-card hero-card">
          <div className="chart-head">
            <div>
              <div className="scorecard-name">{m('ncs').name}</div>
              <div className="scorecard-value">{applyFmt('usd', scope.ncs)}</div>
              {heroDelta != null && (
                <div className={`scorecard-delta ${heroDelta >= 0 ? 'up' : 'down'}`}>
                  {heroDelta >= 0 ? '▲' : '▼'} {Math.abs(heroDelta * 100).toFixed(1)}% vs prior period
                </div>
              )}
            </div>
          </div>
          <TrendChart data={ncsSeries} fmtKind="usd" height={300} />
        </MetricCard>
        <div className="hero-side">
          <Scorecard metric={m('ncslift')} scope={scope} priorScope={priorScope} />
          <Scorecard metric={m('goals')} scope={scope} priorScope={priorScope} />
          <Scorecard metric={m('entered')} scope={scope} priorScope={priorScope} />
        </div>
      </div>

      <section className="card">
        <div className="module-title">Journey health</div>
        <div className="metric-grid">
          {['activated', 'actrate', 'retention', 'reactivation', 'activepct', 'appsper', 'transper', 'repeat'].map((k) => (
            <Scorecard key={k} metric={m(k)} scope={scope} priorScope={priorScope} />
          ))}
        </div>
      </section>

      <section className="card">
        <div className="module-title">Demand & email</div>
        <div className="metric-grid">
          {['mql', 'hand', 'or', 'ctor'].map((k) => (
            <Scorecard key={k} metric={m(k)} scope={scope} priorScope={priorScope} />
          ))}
        </div>
      </section>

      <div className="row-split">
        <MetricCard metricId={m('actrate').id} className="card chart-card">
          <div className="module-title">Activation rate by time bucket</div>
          <BucketTable rows={buckets} />
        </MetricCard>
        <MetricCard metricId={m('migration').id} className="card chart-card">
          <div className="module-title">Segment migration — prior period → current</div>
          <MigrationMatrix flows={flows} height={300} />
        </MetricCard>
      </div>
    </>
  )
}
