export const portfolio = {
  name: 'Harsh Chendake',
  role: 'Aspiring Software Developer',
  location: 'Kolhapur, Maharashtra, India',
  intro:
    'I build practical web applications with React, Node.js, JavaScript, and databases. Currently pursuing my MCA at DKTE, Ichalkaranji, and practicing Java and DSA.',
  links: {
    github: 'https://github.com/Harsh-codes04',
    linkedin: 'https://www.linkedin.com/in/harsh-chendake-005859383/',
    leetcode: 'https://leetcode.com/u/harsh_hm_143/',
    email: 'harshchendake143@gmail.com',
    resumeUrl: '/resume.pdf',
  },
  skills: [
    { group: 'Languages', items: 'Java, JavaScript, C' },
    { group: 'Frontend', items: 'HTML, CSS, React.js, Tailwind CSS' },
    { group: 'Backend', items: 'Node.js, Express.js' },
    { group: 'Database', items: 'MongoDB, MySQL, SQL' },
    { group: 'Tools', items: 'Git, GitHub, VS Code, Postman' },
  ],
  // Extra skills from your PDFs you can add above if comfortable for interviews:
  // TypeScript, PHP, Python, C++, Bootstrap, PostgreSQL, Vite, JWT, React Native, Supabase
  experience: {
    company: 'Infotact Solutions',
    role: 'Web Development Intern',
    meta: 'Batch 23 · 3 months',
    note: 'Built workflows for the LedgerGuard Billing Engine using React, Node.js, Express.js, MongoDB, and JWT.',
  },
  education: [
    {
      degree: 'MCA',
      school: 'DKTE, Ichalkaranji',
      meta: 'Pursuing',
    },
    {
      degree: 'BCA',
      school: 'Raje Ramrao Mahavidyalaya, Jath',
      meta: '2023 – 2026',
    },
  ],
  learning:
    'Completed the MERN Stack Course (Tutedude) and DSA in Java. Currently practicing problem solving on LeetCode.',
} as const
