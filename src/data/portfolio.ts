export const portfolio = {
  name: 'Harsh Chendake',
  initials: 'HC',
  role: 'Aspiring Software Developer',
  location: 'Kolhapur, Maharashtra, India',
  photoUrl: '/photo.jpg',
  intro:
    'I build practical web applications with React, Node.js, JavaScript, and databases. Currently pursuing my MCA at DKTE, Ichalkaranji, while strengthening Java and DSA.',
  links: {
    github: 'https://github.com/Harsh-codes04',
    linkedin: 'https://www.linkedin.com/in/harsh-chendake-005859383/',
    leetcode: 'https://leetcode.com/u/harsh_hm_143/',
    takeuforward: 'https://takeuforward.org/practice/dsa',
    email: 'harshchendake143@gmail.com',
    resumeUrl: '/resume.pdf',
  },
  skills: [
    { group: 'Languages', items: ['Java', 'JavaScript', 'C'] },
    { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express.js'] },
    { group: 'Database', items: ['MongoDB', 'MySQL', 'SQL'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
  ],
  // Extra skills from your resume PDFs you can move above anytime:
  // TypeScript, PHP, Python, C++, Bootstrap, PostgreSQL, Vite, JWT, React Native, Supabase, Socket.IO, Yjs
  experience: [
    {
      company: 'Infotact Solutions',
      role: 'Web Development Intern',
      meta: 'Ongoing',
      summary:
        'Currently developing workflows for the LedgerGuard Billing Engine using React, Node.js, Express.js, MongoDB, and JWT.',
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'DKTE, Ichalkaranji',
      meta: 'Currently pursuing',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      school: 'Raje Ramrao Mahavidyalaya, Jath',
      meta: '2023 – 2026',
    },
  ],
  certifications: [
    'MERN Stack Course (Tutedude)',
    'DSA in Java',
    'GenAI Full Stack Development',
  ],
} as const
