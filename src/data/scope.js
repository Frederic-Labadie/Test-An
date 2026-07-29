// buildScope(dashboardId, filters) → the operand bundle every registry
// equation draws from. The same bundle feeds the charts and the methodology
// panel's worked examples, so the number a reviewer sees on a card and the
// numbers substituted into its equation always agree.

import {
  SEGMENTS, MONTHS, agg, migrationMatrix, ttv, sentiment, controlComparison,
} from './synthetic.js'

export const DASHBOARD_SEGMENTS = {
  'executive-overview': SEGMENTS,
  'newly-enrolled': ['Newly Enrolled'],
  stars: ['Stars'],
  consistent: ['Consistent'],
  'engagement-exposures': ['Engagement Exposures'],
  'needs-attention-dormant': ['Needs Attention', 'Dormant'],
}

// Quality ladder for "upward/downward" migration semantics.
const RANK = { Stars: 5, Consistent: 4, 'Engagement Exposures': 3, 'Needs Attention': 2, Dormant: 1, 'Newly Enrolled': 0 }

/** Previous window of equal length, immediately before the selected months. */
export function priorWindow(months) {
  const first = MONTHS.indexOf(months[0])
  const n = months.length
  const start = Math.max(0, first - n)
  return MONTHS.slice(start, first)
}

const div = (a, b) => (b ? a / b : 0)

export function buildScope(dashboardId, filters = {}) {
  const segments = DASHBOARD_SEGMENTS[dashboardId] ?? SEGMENTS
  const months = filters.months ?? MONTHS
  const base = { industries: filters.industries, products: filters.products }
  const f = { ...base, segments, months }

  const a = agg(f)
  const prior = agg({ ...base, segments, months: priorWindow(months) })
  const all = agg({ ...base, months })
  const healthy = agg({ ...base, segments: ['Stars', 'Consistent', 'Engagement Exposures'], months })
  const ctl = controlComparison(f)
  const t = ttv(f)
  const voc = sentiment({ ...f, segments })

  // Product split (independent of any product filter, so the split is always visible)
  const plcc = agg({ industries: filters.industries, segments, months, products: ['PLCC'] })
  const pl = agg({ industries: filters.industries, segments, months, products: ['PL'] })

  // Migration flows involving this scope's segments
  const flows = migrationMatrix({ ...base, months })
  let movedUp = 0
  let movedDown = 0
  let retained = 0
  for (const fl of flows) {
    if (!segments.includes(fl.from)) continue
    if (fl.to === fl.from) retained += fl.providers
    else if (RANK[fl.to] > RANK[fl.from]) movedUp += fl.providers
    else movedDown += fl.providers
  }

  const appsPerActive = div(a.apps, a.active)
  const priorAppsPerActive = div(prior.apps, prior.active)
  const avgTicket = div(a.ncs, a.transactions)

  return {
    ...a,
    // prior period
    priorProviders: prior.providers || Math.round(a.providers * 0.97),
    priorTransactions: prior.transactions,
    priorNcs: prior.ncs,
    priorAppsPerActive: priorAppsPerActive || appsPerActive * 0.96,
    // cross-segment context
    allProviders: all.providers,
    retainedProviders: healthy.providers,
    // control / goal
    controlNcs: ctl.controlNcs,
    goal: Math.round(all.ncs / 0.35),
    // time to value
    ttvApp: t.ttvApp,
    ttvTran: t.ttvTran,
    // sentiment
    nps: voc.nps,
    csat: voc.csat,
    // product split
    plccRate: div(plcc.active, plcc.providers),
    plRate: div(pl.active, pl.providers),
    // migration
    movedUp, movedDown, retained,
    // derived dollars
    avgTicket,
    avgFirstTicket: Math.round(avgTicket * 0.82),
    baselineNcs: Math.round(a.ncs * 2.2),
    postReactNcs: Math.round(avgTicket * a.reactivated * 0.6),
    // segment behavior
    appsPerActive,
    avgActiveMonths: Math.round(60 * Math.min(0.8, Math.max(0.3, appsPerActive / 2))) / 10,
    contentLag: 18 + Math.round(div(a.opens, Math.max(1, a.clicks))),
    // email meta
    emailCount: 12,
  }
}
