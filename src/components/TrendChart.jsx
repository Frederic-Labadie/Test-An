import { useMemo } from 'react'
import EChart, { CHART_TEXT } from './EChart'
import { applyFmt } from '../data/format'

/** Single-series monthly trendline. No legend (one series — the title names it). */
export default function TrendChart({ data, color = '#0e5b4a', fmtKind = 'num', height = 200 }) {
  const option = useMemo(() => ({
    grid: { left: 56, right: 16, top: 14, bottom: 26 },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'line', lineStyle: { color: CHART_TEXT.muted, width: 1, type: 'dashed' } },
      valueFormatter: (v) => applyFmt(fmtKind, v),
      textStyle: { fontFamily: CHART_TEXT.font, fontSize: 12 },
    },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.month),
      axisLine: { lineStyle: { color: CHART_TEXT.hairline } },
      axisTick: { show: false },
      axisLabel: { color: CHART_TEXT.muted, fontFamily: CHART_TEXT.font, fontSize: 10.5 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: CHART_TEXT.hairline } },
      axisLabel: {
        color: CHART_TEXT.muted,
        fontFamily: CHART_TEXT.font,
        fontSize: 10.5,
        formatter: (v) => (fmtKind.startsWith('usd') ? '$' + (v >= 1e6 ? v / 1e6 + 'M' : v / 1e3 + 'K') : v >= 1e3 ? v / 1e3 + 'K' : v),
      },
    },
    series: [
      {
        // Straight segments — matches what a Tableau line mark renders
        type: 'line',
        data: data.map((d) => d.value),
        smooth: false,
        symbol: 'circle',
        symbolSize: 8,
        showSymbol: false,
        lineStyle: { width: 2, color },
        itemStyle: { color },
        areaStyle: { color, opacity: 0.07 },
      },
    ],
  }), [data, color, fmtKind])

  return <EChart option={option} height={height} />
}
