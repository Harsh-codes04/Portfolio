export interface SkillCategory {
  id: string
  title: string
  items: string[]
}

/**
 * Only list technologies you can genuinely explain in an interview.
 *
 * Additional technologies mentioned across your resume PDFs (uncomment any
 * you are comfortable defending in technical interviews):
 * - Languages: 'TypeScript', 'PHP', 'Python', 'C++'
 * - Frontend: 'Bootstrap', 'Vite', 'React Native'
 * - Backend / Auth: 'PHP', 'JWT', 'Supabase', 'Web Crypto API'
 * - Database: 'PostgreSQL'
 * - Core CS: 'Data Structures & Algorithms'
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['Java', 'JavaScript', 'C'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'Database',
    items: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
]
