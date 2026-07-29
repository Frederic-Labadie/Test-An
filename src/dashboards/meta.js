// Dashboard shell metadata. Titles use the client-doc naming verbatim (locked).
// The full metric registry (per-KPI definitions, equations, sources) lands in PR2.

export const DASHBOARDS = [
  {
    id: 'executive-overview',
    path: '/',
    title: 'Overall Executive View',
    short: 'Executive View',
    color: 'var(--brand)',
    kpiCount: 17,
    purpose:
      'Journey performance across all LCM journeys — reach, activation, retention, reactivation, NCS impact vs control, and segment movement.',
    modules: ['Executive View'],
  },
  {
    id: 'newly-enrolled',
    path: '/newly-enrolled',
    title: 'Newly Enrolled',
    short: 'Newly Enrolled',
    color: 'var(--seg-newly-enrolled)',
    kpiCount: 43,
    purpose:
      'Executive and funnel view of the onboarding & activation journey — activation, time-to-value, product split, and where providers land in segmentation after the journey.',
    modules: ['Executive / Funnel', 'Activation Deep Dive', 'VOC / Sentiment', 'Journey Optimization'],
  },
  {
    id: 'stars',
    path: '/stars',
    title: 'Stars',
    short: 'Stars',
    color: 'var(--seg-stars)',
    kpiCount: 24,
    purpose:
      'Top performers — retention, sustained Net Credit Sales, and movement out of the segment.',
    modules: ['Executive / Funnel', 'Segment KPIs', 'VOC / Sentiment', 'Journey Optimization'],
  },
  {
    id: 'consistent',
    path: '/consistent',
    title: 'Consistent',
    short: 'Consistent',
    color: 'var(--seg-consistent)',
    kpiCount: 23,
    purpose:
      'Sustained usage — expansion, product mix, and upward migration toward Stars.',
    modules: ['Executive / Funnel', 'Segment KPIs', 'VOC / Sentiment', 'Journey Optimization'],
  },
  {
    id: 'engagement-exposures',
    path: '/engagement-exposures',
    title: 'Engagement Exposures',
    short: 'Engagement Exposures',
    color: 'var(--seg-engagement)',
    kpiCount: 24,
    purpose:
      'Does journey engagement convert to upward migration and transaction activity.',
    modules: ['Executive / Funnel', 'Segment KPIs', 'VOC / Sentiment', 'Journey Optimization'],
  },
  {
    id: 'needs-attention-dormant',
    path: '/needs-attention-dormant',
    title: 'Needs Attention / Dormant',
    short: 'Needs Attention / Dormant',
    color: 'var(--seg-needs-attention)',
    kpiCount: 21,
    purpose:
      'Reactivation — lapsed provider recovery and Net Credit Sales recovery.',
    modules: ['Executive View', 'Segment KPIs', 'Journey Optimization'],
  },
]
