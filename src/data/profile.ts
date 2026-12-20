export interface Profile {
  name: string
  shortName: string
  initials: string
  role: string
  tagline: string
  location: string
  heroIntro: string
  aboutParagraphs: string[]
  technicalInterests: string[]
  languagesSpoken: string[]
  availability: string
  atAGlance: { label: string; value: string }[]
}

export const profile: Profile = {
  name: 'Harsh Rajaram Chendake',
  shortName: 'Harsh Chendake',
  initials: 'HC',
  role: 'Aspiring Software Developer | Full Stack Developer',
  tagline: 'Aspiring Software Developer',
  location: 'Kolhapur, Maharashtra, India',
  heroIntro:
    'I enjoy building practical web applications, learning new technologies, and solving programming problems with Java and JavaScript.',
  aboutParagraphs: [
    'I am a Master of Computer Applications (MCA) student at Dattajirao Kadam Textile & Engineering Institute (DKTE), Ichalkaranji, with a completed BCA from Raje Ramrao Mahavidyalaya, Jath. I focus on software development, problem-solving, and building web applications that address practical use cases.',
    'Through my internship and academic projects, I have worked across React, Node.js, Express.js, MongoDB, MySQL, and PHP. Right now, I am continuing development on the LedgerGuard billing engine while strengthening my core Java and Data Structures & Algorithms fundamentals.',
  ],
  technicalInterests: [
    'Java Programming',
    'Data Structures and Algorithms',
    'Full Stack Web Development',
    'MERN Stack Development',
    'Database Management Systems',
  ],
  languagesSpoken: ['English', 'Hindi', 'Marathi'],
  availability: 'Open to Software Developer Internships & Campus Placements',
  atAGlance: [
    { label: 'Current Degree', value: 'MCA — DKTE, Ichalkaranji (Pursuing)' },
    { label: 'Previous Degree', value: 'BCA — Raje Ramrao Mahavidyalaya (2026)' },
    { label: 'Location', value: 'Kolhapur, Maharashtra, India' },
    { label: 'Primary Focus', value: 'Full Stack Web & Java / DSA' },
  ],
}
