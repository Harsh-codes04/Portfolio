export interface Project {
  id: string
  title: string
  summary: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  status?: 'In progress'
}

/**
 * Edit this array to add, remove, or update projects.
 * Only links you provide here are shown on the page.
 */
export const projects: Project[] = [
  {
    id: 'ledgerguard',
    title: 'LedgerGuard – Billing Engine',
    summary:
      'Workspace-based billing app built during my Infotact Solutions internship to manage customers, per-unit plans, monthly usage, draft/paid invoices, filtering, CSV export, and delete safeguards.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT'],
    githubUrl: 'https://github.com/Harsh-codes04/ledgerguard-billing-engine',
    status: 'In progress',
  },
  {
    id: 'kalasetu',
    title: 'KalaSetu – Provenance Demo',
    summary:
      'Client-side artisan product verification demo using a SHA-256 hash chain, product-passport creation, custom QR generation, and tamper simulation with the Web Crypto API.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Crypto API'],
    liveUrl: 'https://kalasetu-artisan-provenance.vercel.app/',
  },
  {
    id: 'hm-fashion-point',
    title: 'H&M Fashion Point',
    summary:
      'E-commerce website with validated login and registration, PHP session handling, a shopping cart, and an admin dashboard.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://hm-fashionpoint.infinityfree.io/index.php',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    summary:
      'Responsive browser game with Player vs Player and Player vs AI modes, sound effects, and simple animations.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Harsh-codes04/tic-tac-toe',
  },
  {
    id: 'abhis-hair-salon',
    title: "Abhi's Hair Salon",
    summary:
      'Mobile salon management app focused on customer bookings, barber schedules, and membership plans.',
    tech: ['React Native', 'Supabase'],
    status: 'In progress',
  },
]
