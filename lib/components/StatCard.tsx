'use client'

import { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  subValue?: string
  trend?: 'up' | 'down' | 'neutral'
  accent?: 'emerald' | 'blue' | 'indigo' | 'amber' | 'rose'
  icon?: ReactNode
}

const accentMap: Record<string, { bg: string; ring: string; text: string }> = {
  emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', ring: 'ring-emerald-400', text: 'text-emerald-700 dark:text-emerald-300' },
  blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', ring: 'ring-blue-400', text: 'text-blue-700 dark:text-blue-300' },
  indigo: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', ring: 'ring-indigo-400', text: 'text-indigo-700 dark:text-indigo-300' },
  amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', ring: 'ring-amber-400', text: 'text-amber-700 dark:text-amber-300' },
  rose: { bg: 'bg-rose-50 dark:bg-rose-900/20', ring: 'ring-rose-400', text: 'text-rose-700 dark:text-rose-300' },
}

export default function StatCard({ label, value, subValue, trend, accent = 'blue', icon }: StatCardProps) {
  const a = accentMap[accent] || accentMap.blue
  const trendIcon =
    trend === 'up' ? '↑' : trend === 'down' ? '↓' : '–'
  const trendColor =
    trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-gray-400'

  return (
    <div
      className={`relative rounded-xl p-5 ring-1 ring-black/5 dark:ring-white/10 backdrop-blur-sm transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-default ${a.bg}`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            {label}
          </p>
          <p className={`text-3xl font-bold ${a.text}`}>{value}</p>
          {subValue && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{subValue}</p>
          )}
        </div>
        {icon && <div className={`p-2 rounded-lg ${a.bg} ${a.text}`}>{icon}</div>}
      </div>
      {trend && (
        <span className={`inline-flex items-center gap-1 mt-2 text-xs font-medium ${trendColor}`}>
          {trendIcon} {trend === 'up' ? 'Up' : trend === 'down' ? 'Down' : 'Flat'}
        </span>
      )}
    </div>
  )
}
