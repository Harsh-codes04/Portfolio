export interface EducationItem {
  id: string
  degree: string
  institution: string
  location?: string
  period?: string
  status?: string
  score?: string
  notes?: string
}

export interface CertificationItem {
  id: string
  title: string
  issuer?: string
}

export const education: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Dattajirao Kadam Textile & Engineering Institute (DKTE)',
    location: 'Ichalkaranji, Maharashtra',
    period: '', // Optional: add e.g. "2026 – 2028"
    status: 'Currently Pursuing',
    score: '',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Raje Ramrao Mahavidyalaya',
    location: 'Jath, Maharashtra',
    period: '2023 – 2026',
    status: 'Completed',
    // Note: Your 1-page resume lists CGPA 8.1/10 while the 2-page CV lists 74.96%.
    // Confirm whichever matches your final university marksheet before publishing.
    score: 'CGPA: 8.1 / 10',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC – 12th)',
    institution: 'Raje Ramrao Mahavidyalaya',
    location: 'Jath, Maharashtra',
    period: '2023',
    status: 'Completed',
    score: '64.33%',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC – 10th)',
    institution: 'Alphonsa School',
    location: 'Jath, Maharashtra',
    period: '2021',
    status: 'Completed',
    score: '83.80%',
  },
]

export const certifications: CertificationItem[] = [
  { id: 'mern-tutedude', title: 'MERN Stack Course', issuer: 'Tutedude' },
  { id: 'dsa-java', title: 'DSA in Java' },
  { id: 'power-bi', title: 'Crash Course on Power BI' },
  { id: 'fullstack-ai', title: 'Full Stack AI Engineer' },
  { id: 'hackathons', title: 'Hackathon Participation' },
]
