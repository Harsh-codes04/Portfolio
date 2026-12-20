export interface Project {
  id: string
  title: string
  category: string
  summary: string
  highlight: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  status?: 'In progress'
}

/**
 * Edit this array to add, remove, or update projects.
 * Only links you provide here are rendered on the page.
 */
export const projects: Project[] = [
  {
    id: 'ledgerguard',
    title: 'LedgerGuard – Billing Engine',
    category: 'Full Stack',
    summary:
      'Workspace-based billing application built during my ongoing Infotact Solutions internship to manage customers, per-unit billing plans, and monthly usage records.',
    highlight:
      'Includes draft/sent/paid invoice tracking, filtering, CSV export, and safeguards preventing deletion of customers with billing history.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT'],
    liveUrl: 'https://ledgerguard-billing-engine.vercel.app/login',
    githubUrl: 'https://github.com/Harsh-codes04/ledgerguard-billing-engine',
    status: 'In progress',
  },
  {
    id: 'syncdoc',
    title: 'SyncDoc – Collaborative Editor',
    category: 'Full Stack',
    summary:
      'Real-time collaborative block-based document editor powered by an AST document engine and Yjs CRDT synchronization over Socket.IO.',
    highlight:
      'Features a document dashboard, block locking, Markdown and export utilities, and security/sanitization with DOMPurify and Helmet.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Yjs', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Harsh-codes04/syncdoc-collaborative-editor',
    status: 'In progress',
  },
  {
    id: 'kalasetu',
    title: 'KalaSetu – Provenance Demo',
    category: 'Web App',
    summary:
      'Client-side artisan product verification demo helping buyers check authenticity using a SHA-256 hash chain built with the Web Crypto API.',
    highlight:
      'Supports product-passport creation, custom QR generation, and an interactive tamper simulation right in the browser.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Crypto API'],
    liveUrl: 'https://kalasetu-artisan-provenance.vercel.app/',
  },
  {
    id: 'hm-fashion-point',
    title: 'H&M Fashion Point',
    category: 'Full Stack',
    summary:
      'Fashion retail e-commerce website featuring customer sign-in, a shopping cart, and an admin dashboard for store management.',
    highlight:
      'Added input validation and PHP session management across the login and registration flow.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://hm-fashionpoint.infinityfree.io/index.php',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    category: 'Frontend',
    summary:
      'Responsive browser-based Tic Tac Toe game supporting both Player vs Player and Player vs AI gameplay.',
    highlight:
      'Includes sound effects, subtle animations, and a mobile-friendly touch layout.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://harsh-codes04.github.io/tic-tac-toe/',
    githubUrl: 'https://github.com/Harsh-codes04/tic-tac-toe',
  },
  {
    id: 'abhis-hair-salon',
    title: "Abhi's Hair Salon",
    category: 'Mobile',
    summary:
      'Salon management application focused on customer appointment booking, barber schedules, and membership plans.',
    highlight:
      'Designed around streamlined booking workflows backed by Supabase.',
    tech: ['React Native', 'Supabase'],
    status: 'In progress',
  },
]
