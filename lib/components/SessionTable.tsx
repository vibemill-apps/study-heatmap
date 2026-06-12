'use client'

import { useState } from 'react'
import { Session, focusQualities } from '@/lib/data'

interface SessionTableProps {
  sessions: Session[]
  subjectFilter: string
  locationFilter: string
  focusFilter: string
}

export default function SessionTable({ sessions, subjectFilter, locationFilter, focusFilter }: SessionTableProps) {
  const [sortField, setSortField] = useState<'date' | 'durationMinutes' | 'energyLevel'>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const handleSort = (field: typeof sortField) => {
    if (field === sortField) {
      setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir(field === 'date' ? 'desc' : 'asc')
    }
  }

  const filtered = sessions.filter(s => {
    if (subjectFilter !== 'all' && s.subject !== subjectFilter) return false
    if (locationFilter !== 'all' && s.location !== locationFilter) return false
    if (focusFilter !== 'all' && s.focusQuality !== focusFilter) return false
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0
    if (sortField === 'date') cmp = a.date.localeCompare(b.date)
    else if (sortField === 'durationMinutes') cmp = a.durationMinutes - b.durationMinutes
    else if (sortField === 'energyLevel') cmp = a.energyLevel - b.energyLevel
    return sortDir === 'asc' ? cmp : -cmp
  })

  const qualityBadge = (q: string) => {
    const colors: Record<string, string> = {
      low: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
      medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
      high: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    }
    return (
      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[q] || ''}`}>
        {q}
      </span>
    )
  }

  const SortIcon = ({ field }: { field: typeof sortField }) => {
    if (sortField !== field) return <span className="ml-1 text-gray-300 dark:text-gray-600">↕</span>
    return <span className="ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-black/10 dark:ring-white/10">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800/60">
          <tr>
            <th
              className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-white"
              onClick={() => handleSort('date')}
            >
              Date <SortIcon field="date" />
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Subject</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Location</th>
            <th
              className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-white"
              onClick={() => handleSort('durationMinutes')}
            >
              Duration <SortIcon field="durationMinutes" />
            </th>
            <th
              className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-white"
              onClick={() => handleSort('energyLevel')}
            >
              Energy <SortIcon field="energyLevel" />
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-600 dark:text-gray-300">Focus</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {sorted.map(s => (
            <tr
              key={s.id}
              className="bg-white dark:bg-gray-900/40 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
            >
              <td className="px-4 py-3 text-gray-900 dark:text-gray-100 font-medium">
                {new Date(s.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                <span className="text-gray-400 ml-1 text-xs">{s.startTime}</span>
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{s.subject}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-400">
                  {s.location === 'Library' && '📚'}
                  {s.location === 'Dorm' && '🛏️'}
                  {s.location === 'Coffee Shop' && '☕'}
                  {s.location}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300 tabular-nums">{s.durationMinutes} min</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < s.energyLevel ? 'bg-amber-400 dark:bg-amber-500' : 'bg-gray-200 dark:bg-gray-700'
                      }`}
                    />
                  ))}
                </div>
              </td>
              <td className="px-4 py-3">{qualityBadge(s.focusQuality)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {sorted.length === 0 && (
        <p className="text-center py-8 text-gray-400 dark:text-gray-500 text-sm">No sessions match the current filters.</p>
      )}
    </div>
  )
}
