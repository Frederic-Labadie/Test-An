import { createContext, useContext, useMemo, useState } from 'react'
import { MONTHS, INDUSTRIES, PRODUCTS } from '../data/synthetic.js'

const FiltersContext = createContext(null)

export const RANGE_PRESETS = [
  { key: 'l3m', label: 'Last 3 months', months: () => MONTHS.slice(-3) },
  { key: 'l6m', label: 'Last 6 months', months: () => MONTHS.slice(-6) },
  { key: 'l12m', label: 'Last 12 months', months: () => MONTHS.slice(-12) },
  { key: 'ytd', label: 'Year to date', months: () => MONTHS.filter((m) => m.startsWith('2026')) },
  { key: 'all', label: 'All time', months: () => MONTHS },
]

export function FiltersProvider({ children }) {
  const [rangeKey, setRangeKey] = useState('l12m')
  const [industry, setIndustry] = useState('All')
  const [product, setProduct] = useState('All')

  const value = useMemo(() => {
    const preset = RANGE_PRESETS.find((r) => r.key === rangeKey) ?? RANGE_PRESETS[2]
    return {
      rangeKey, setRangeKey, industry, setIndustry, product, setProduct,
      rangeLabel: preset.label,
      months: preset.months(),
      industries: industry === 'All' ? undefined : [industry],
      products: product === 'All' ? undefined : [product],
      INDUSTRIES, PRODUCTS,
    }
  }, [rangeKey, industry, product])

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
}

export function useFilters() {
  const ctx = useContext(FiltersContext)
  if (!ctx) throw new Error('useFilters outside FiltersProvider')
  return ctx
}
