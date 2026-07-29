// "What changed" — shown to reviewers between review rounds so revisions
// driven by their feedback are visible, not silent.

const ENTRIES = [
  {
    version: 'v1.2.1',
    date: 'July 29, 2026',
    items: [
      'Full metric coverage: Newly Enrolled gains Enrollment profile and Volume & channel detail sections, so every metric from the program documents is now clickable and voteable — verified 151 of 151 across all six dashboards.',
    ],
  },
  {
    version: 'v1.2',
    date: 'July 29, 2026',
    items: [
      'Every chart is now something Tableau builds natively. Segment migration switched from a sankey to a highlight table (from × to matrix) on the Executive View, and to destination bars on segment dashboards; trendlines use straight segments like Tableau line marks.',
    ],
  },
  {
    version: 'v1.1',
    date: 'July 29, 2026',
    items: [
      'New on Newly Enrolled: practice-location state map — a concrete rendering of the "practice industry / location / size" KPI’s location cut. Granularity and source are open questions; right-click the map to weigh in.',
      'Tighter, more Tableau-like layout: compact KPI banner, denser tiles and panes, flatter cards with divided worksheet titles.',
    ],
  },
  {
    version: 'v1.0',
    date: 'July 29, 2026',
    items: [
      'Initial review release: all six dashboards (Overall Executive View, Newly Enrolled, Stars, Consistent, Engagement Exposures, Needs Attention / Dormant) with synthetic data.',
      'Right-click (or ⓘ) methodology panel on every metric: plain-language explanation, the equation worked with the live on-screen numbers, definition, and data source.',
      'Per-metric feedback (Approve / Needs change / Question + comment) and a per-dashboard composition question; everything exports to a markdown sign-off matrix.',
      'Filters: date range, industry, product — every number and worked example recomputes.',
    ],
  },
]

export default function Changelog() {
  return (
    <div className="main">
      <div className="topbar">
        <div>
          <h1 className="page-title">What changed</h1>
          <p className="page-purpose">
            Revisions between review rounds, driven by the feedback cataloged in this project.
          </p>
        </div>
      </div>
      <div className="content">
        {ENTRIES.map((e) => (
          <section className="card" key={e.version}>
            <div className="module-title">
              {e.version} — {e.date}
            </div>
            <ul className="changelog-list">
              {e.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
