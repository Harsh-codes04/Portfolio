export interface ExperienceItem {
  id: string
  organization: string
  role: string
  batch?: string
  duration: string
  period?: string // e.g., "Jan 2026 – Apr 2026" (optional; hidden when empty)
  project?: string
  summary: string
  highlights: string[]
  technologies: string[]
}

/**
 * Add future internships or roles at the top of this array.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'infotact-internship',
    organization: 'Infotact Solutions',
    role: 'Web Development Internship',
    batch: 'Batch 23',
    duration: '3 months',
    period: '',
    project: 'LedgerGuard – Billing Engine',
    summary:
      'Completed a three-month web development internship focused on practical software development and project implementation.',
    highlights: [
      'Worked on the LedgerGuard workspace-based billing engine using React, Node.js, Express.js, MongoDB, JavaScript, and JWT.',
      'Implemented customer, per-unit billing plan, monthly usage record, draft invoice, status tracking, filtering, and CSV export workflows.',
      'Added validation safeguards preventing deletion of customer records that have existing billing history.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT'],
  },
]
