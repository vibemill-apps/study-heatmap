'use client'

import { useState } from 'react'
import { sessions, subjects, locations, focusQualities, computeStats } from '@/lib/data'
import StatCard from '@/lib/components/StatCard'
import ViewToggle from '@/lib/components/ViewToggle'
import SessionTable from '@/lib/components/SessionTable'
import { formatMinutes, timeAgo } from '@/lib/utils'

export default function DashboardPage() {
  const [viewMode, setViewMode] = useState('overview')
  const [subjectFilter, setSubjectFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')
  const [focusFilter, setFocusFilter] = useState('all')

  const filteredSessions = sessions.filter(s => {
    if (subjectFilter !== 'all' && s.subject !== subjectFilter) return false
    if (locationFilter !== 'all' && s.location !== locationFilter) return false
    if (focusFilter !== 'all' && s.focusQuality !== focusFilter) return false
    return true
  })

  const stats = computeStats(filteredSessions)

  const lastSessionDate = sessions.length > 0
    ? sessions.reduce((latest, s) => s.date > latest ? s.date : latest, sessions[0].date)
    : ''

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
      {/* Compact header */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-white/70 dark:bg-gray-850/70 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
              ST
            </div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">StudyTracker</h1>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="hidden sm:inline">Last updated: {timeAgo(lastSessionDate)}</span>
            <span className="hidden sm:inline">{sessions.length} sessions logged</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* View toggle + filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ViewToggle
            options={[
              { key: 'overview', label: 'Overview' },
              { key: 'sessions', label: 'Sessions' },
              { key: 'insights', label: 'Insights' },
            ]}
            defaultKey="overview"
            onChange={setViewMode}
          />
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <select
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={subjectFilter}
              onChange={e => setSubjectFilter(e.target.value)}
            >
              <option value="all">All Subjects</option>
              {subjects.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={locationFilter}
              onChange={e => setLocationFilter(e.target.value)}
            >
              <option value="all">All Locations</option>
              {locations.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <select
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={focusFilter}
              onChange={e => setFocusFilter(e.target.value)}
            >
              <option value="all">All Focus</option>
              {focusQualities.map(q => (
                <option key={q} value={q}>{q.charAt(0).toUpperCase() + q.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Stat grid — the visual anchor */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Study Time"
            value={formatMinutes(stats.totalMinutes)}
            subValue={`${stats.sessionCount} sessions`}
            trend={stats.sessionCount > 12 ? 'up' : 'neutral'}
            accent="indigo"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />
          <StatCard
            label="Current Streak"
            value={`${stats.streakDays} day${stats.streakDays !== 1 ? 's' : ''}`}
            trend={stats.streakDays >= 3 ? 'up' : stats.streakDays === 0 ? 'down' : 'neutral'}
            accent="emerald"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg>}
          />
          <StatCard
            label="Avg Session"
            value={`${stats.avgDuration} min`}
            trend={stats.avgDuration >= 75 ? 'up' : stats.avgDuration >= 50 ? 'neutral' : 'down'}
            accent="blue"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
          />
          <StatCard
            label="Best Subject"
            value={stats.bestSubject}
            subValue={`by total time`}
            trend="neutral"
            accent="amber"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
          />
          <StatCard
            label="Best Location"
            value={stats.bestLocation}
            subValue={`avg energy: ${stats.bestEnergyLevel}/5`}
            trend="neutral"
            accent="rose"
            icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
          />
        </div>

        {/* Secondary sections by view mode */}
        {viewMode === 'sessions' && (
          <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Session Log</h2>
            <SessionTable
              sessions={sessions}
              subjectFilter={subjectFilter}
              locationFilter={locationFilter}
              focusFilter={focusFilter}
            />
          </section>
        )}

        {viewMode === 'insights' && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-white dark:bg-gray-900/60 ring-1 ring-black/10 dark:ring-white/10 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">⏰ Productivity by Time of Day</h3>
              <div className="space-y-2">
                {['Early Morning (6-9)', 'Morning (9-12)', 'Afternoon (12-17)', 'Evening (17-20)', 'Late (20-24)'].map((slot, i) => {
                  // fake data — real app would compute from sessions
                  const bars = [65, 80, 55, 70, 90]
                  const fill = bars[i]
                  return (
                    <div key={slot} className="flex items-center gap-3 text-xs">
                      <span className="w-28 text-gray-600 dark:text-gray-400">{slot}</span>
                      <div className="flex-1 h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-indigo-600"
                          style={{ width: `${fill}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-gray-700 dark:text-gray-300 font-mono">{fill}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-gray-900/60 ring-1 ring-black/10 dark:ring-white/10 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">📍 Location Focus Quality</h3>
              <div className="space-y-3">
                {locations.map(loc => {
                  const locSessions = sessions.filter(s => s.location === loc)
                  const avgEnergy = locSessions.length > 0
                    ? (locSessions.reduce((s, x) => s + x.energyLevel, 0) / locSessions.length).toFixed(1)
                    : 'N/A'
                  const highFocus = locSessions.filter(s => s.focusQuality === 'high').length
                  return (
                    <div key={loc} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {loc} {loc === 'Library' ? '📚' : loc === 'Dorm' ? '🛏️' : '☕'}
                      </span>
                      <div className="flex items-center gap-4">
                        <span className="text-gray-500 dark:text-gray-400">{locSessions.length} sessions</span>
                        <span className="text-gray-500 dark:text-gray-400">⚡ {avgEnergy}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{highFocus} high</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {/* Overview default: show a mini table + streak heatmap */}
        {viewMode === 'overview' && (
          <section className="space-y-6">
            <div className="rounded-xl bg-white dark:bg-gray-900/60 ring-1 ring-black/10 dark:ring-white/10 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">🔥 7-Day Study Streak</h3>
              <div className="flex gap-1.5">
                {Array.from({ length: 7 }, (_, i) => {
                  const d = new Date()
                  d.setDate(d.getDate() - (6 - i))
                  const dateStr = d.toISOString().slice(0, 10)
                  const daySessions = sessions.filter(s => s.date === dateStr)
                  const totalMin = daySessions.reduce((s, x) => s + x.durationMinutes, 0)
                  const intensity = totalMin === 0 ? 0 : totalMin < 60 ? 1 : totalMin < 120 ? 2 : 3
                  const colors = ['bg-gray-100 dark:bg-gray-800', 'bg-indigo-200 dark:bg-indigo-900/40', 'bg-indigo-400 dark:bg-indigo-700', 'bg-indigo-600 dark:bg-indigo-500']
                  const labels = ['No study', 'Light (<1h)', 'Moderate (1-2h)', 'Intense (2h+)']
                  return (
                    <div
                      key={i}
                      className="flex-1 flex flex-col items-center gap-1 group"
                    >
                      <div
                        className={`w-full aspect-square rounded-lg ${colors[intensity]} transition-all group-hover:scale-105 group-hover:shadow-md cursor-default`}
                        title={labels[intensity]}
                      />
                      <span className="text-[10px] text-gray-400 dark:text-gray-500">
                        {d.toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <SessionTable
              sessions={sessions.slice(-5)}
              subjectFilter={subjectFilter}
              locationFilter={locationFilter}
              focusFilter={focusFilter}
            />
          </section>
        )}
      </div>
    </main>
  )
}
// works
