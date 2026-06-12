export interface Session {
  id: string
  date: string // YYYY-MM-DD
  startTime: string // HH:mm
  durationMinutes: number
  subject: string
  location: string
  distractions: string
  energyLevel: 1 | 2 | 3 | 4 | 5
  focusQuality: 'low' | 'medium' | 'high'
  notes?: string
}

export const sessions: Session[] = [
  {
    id: 's1',
    date: '2025-04-07',
    startTime: '10:00',
    durationMinutes: 120,
    subject: 'Calculus II',
    location: 'Library',
    distractions: 'none',
    energyLevel: 4,
    focusQuality: 'high',
    notes: 'Good flow, no interruptions',
  },
  {
    id: 's2',
    date: '2025-04-07',
    startTime: '14:30',
    durationMinutes: 90,
    subject: 'Organic Chemistry',
    location: 'Dorm',
    distractions: 'phone',
    energyLevel: 3,
    focusQuality: 'medium',
  },
  {
    id: 's3',
    date: '2025-04-08',
    startTime: '23:00',
    durationMinutes: 75,
    subject: 'CS Algorithms',
    location: 'Dorm',
    distractions: 'none',
    energyLevel: 5,
    focusQuality: 'high',
    notes: 'Midnight coding session — surprisingly focused',
  },
  {
    id: 's4',
    date: '2025-04-08',
    startTime: '09:00',
    durationMinutes: 60,
    subject: 'Calculus II',
    location: 'Library',
    distractions: 'people',
    energyLevel: 2,
    focusQuality: 'low',
  },
  {
    id: 's5',
    date: '2025-04-09',
    startTime: '18:00',
    durationMinutes: 110,
    subject: 'Physics I',
    location: 'Coffee Shop',
    distractions: 'noise',
    energyLevel: 3,
    focusQuality: 'medium',
  },
  {
    id: 's6',
    date: '2025-04-09',
    startTime: '20:30',
    durationMinutes: 45,
    subject: 'Organic Chemistry',
    location: 'Dorm',
    distractions: 'phone',
    energyLevel: 2,
    focusQuality: 'low',
  },
  {
    id: 's7',
    date: '2025-04-10',
    startTime: '07:00',
    durationMinutes: 90,
    subject: 'CS Algorithms',
    location: 'Library',
    distractions: 'none',
    energyLevel: 5,
    focusQuality: 'high',
    notes: 'Morning deep work — optimal',
  },
  {
    id: 's8',
    date: '2025-04-10',
    startTime: '13:00',
    durationMinutes: 60,
    subject: 'Statistics',
    location: 'Coffee Shop',
    distractions: 'none',
    energyLevel: 4,
    focusQuality: 'high',
  },
  {
    id: 's9',
    date: '2025-04-11',
    startTime: '22:00',
    durationMinutes: 80,
    subject: 'Calculus II',
    location: 'Dorm',
    distractions: 'phone',
    energyLevel: 3,
    focusQuality: 'medium',
  },
  {
    id: 's10',
    date: '2025-04-11',
    startTime: '16:00',
    durationMinutes: 30,
    subject: 'Physics I',
    location: 'Library',
    distractions: 'people',
    energyLevel: 2,
    focusQuality: 'low',
  },
  {
    id: 's11',
    date: '2025-04-12',
    startTime: '11:00',
    durationMinutes: 95,
    subject: 'CS Algorithms',
    location: 'Library',
    distractions: 'none',
    energyLevel: 4,
    focusQuality: 'high',
  },
  {
    id: 's12',
    date: '2025-04-12',
    startTime: '15:00',
    durationMinutes: 70,
    subject: 'Organic Chemistry',
    location: 'Coffee Shop',
    distractions: 'noise',
    energyLevel: 3,
    focusQuality: 'medium',
  },
  {
    id: 's13',
    date: '2025-04-13',
    startTime: '08:30',
    durationMinutes: 85,
    subject: 'Statistics',
    location: 'Library',
    distractions: 'none',
    energyLevel: 4,
    focusQuality: 'high',
    notes: 'Stats review — good session',
  },
  {
    id: 's14',
    date: '2025-04-13',
    startTime: '21:00',
    durationMinutes: 40,
    subject: 'Physics I',
    location: 'Dorm',
    distractions: 'none',
    energyLevel: 3,
    focusQuality: 'medium',
  },
]

export const subjects = ['Calculus II', 'Organic Chemistry', 'CS Algorithms', 'Physics I', 'Statistics']
export const locations = ['Library', 'Dorm', 'Coffee Shop']
export const focusQualities = ['low', 'medium', 'high'] as const

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Derived stats helpers
export interface DashboardStats {
  totalMinutes: number
  sessionCount: number
  streakDays: number
  avgDuration: number
  bestSubject: string
  bestLocation: string
  bestEnergyLevel: number
}

export function computeStats(sessionsToUse: Session[]): DashboardStats {
  const totalMinutes = sessionsToUse.reduce((s, x) => s + x.durationMinutes, 0)
  const sessionCount = sessionsToUse.length
  const avgDuration = sessionCount > 0 ? Math.round(totalMinutes / sessionCount) : 0

  // Streak: count consecutive days ending at most recent session date
  const uniqueDates = [...new Set(sessionsToUse.map(s => s.date))].sort()
  let streakDays = 0
  if (uniqueDates.length > 0) {
    const today = new Date()
    const lastDate = new Date(uniqueDates[uniqueDates.length - 1] + 'T00:00:00')
    const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays <= 1) {
      streakDays = 1
      for (let i = uniqueDates.length - 2; i >= 0; i--) {
        const curr = new Date(uniqueDates[i] + 'T00:00:00')
        const next = new Date(uniqueDates[i + 1] + 'T00:00:00')
        const gap = Math.floor((next.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24))
        if (gap === 1) streakDays++
        else break
      }
    }
  }

  // Best subject: most total minutes
  const subjectMinutes: Record<string, number> = {}
  const locationFocus: Record<string, { sum: number; count: number }> = {}
  const energySum: Record<number, { sum: number; count: number }> = {}

  for (const s of sessionsToUse) {
    subjectMinutes[s.subject] = (subjectMinutes[s.subject] || 0) + s.durationMinutes
    if (!locationFocus[s.location]) locationFocus[s.location] = { sum: 0, count: 0 }
    locationFocus[s.location].sum += s.energyLevel
    locationFocus[s.location].count += 1
    if (!energySum[s.energyLevel]) energySum[s.energyLevel] = { sum: 0, count: 0 }
    energySum[s.energyLevel].sum += s.durationMinutes
    energySum[s.energyLevel].count += 1
  }

  const bestSubject = Object.entries(subjectMinutes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'N/A'
  const bestLocation = Object.entries(locationFocus).sort((a, b) => (b[1].sum / b[1].count) - (a[1].sum / a[1].count))[0]?.[0] ?? 'N/A'
  const bestEnergyLevel = Number(Object.entries(energySum).sort((a, b) => ((b[1].sum / b[1].count) / b[1].count) - ((a[1].sum / a[1].count) / a[1].count))[0]?.[0]) || 0

  return {
    totalMinutes,
    sessionCount,
    streakDays,
    avgDuration,
    bestSubject,
    bestLocation,
    bestEnergyLevel,
  }
}
// hmm
// trying
