export type ProjectStatus = 'Completed' | 'In Progress' | 'Archived'

export interface Project {
  id: string
  title: string
  problemStatement: string
  description: string
  highlights: string[]
  technologies: string[]
  image?: string
  githubUrl?: string
  isPrivate?: boolean
  liveUrl?: string
  role: string
  status: ProjectStatus
  featured: boolean
  details?: string
}

/**
 * All project cards on the portfolio are generated dynamically from this array.
 *
 * To add a new project, copy the template below (uncomment it and fill in real details):
 *
 * {
 *   id: 'my-project-id',
 *   title: 'Project Name',
 *   problemStatement: 'Short 1-sentence problem statement.',
 *   description: 'Concise description of what the application does.',
 *   highlights: [
 *     'Implemented feature 1',
 *     'Implemented feature 2',
 *   ],
 *   technologies: ['React', 'Node.js', 'MongoDB'],
 *   image: '/projects/my-project.png', // Optional — clean fallback renders when omitted
 *   githubUrl: 'https://github.com/harsh-codes04/my-repo',
 *   isPrivate: false,
 *   liveUrl: 'https://my-project.vercel.app',
 *   role: 'Solo Developer',
 *   status: 'Completed', // 'Completed' | 'In Progress' | 'Archived'
 *   featured: true,
 *   details: 'Architecture choices, key challenges solved, or learnings.',
 * },
 */
export const projects: Project[] = [
  {
    id: 'ledgerguard-billing-engine',
    title: 'LedgerGuard – Billing Engine',
    problemStatement:
      'Small service workspaces need a structured way to track customers, per-unit billing plans, usage records, and invoice lifecycles without manual spreadsheet errors.',
    description:
      'A workspace-based MERN billing application developed during my Infotact Web Development Internship to manage customers, usage records, and invoices.',
    highlights: [
      'Workspace-based management for customers, per-unit billing plans, and monthly usage records.',
      'Draft invoice creation with sent/paid status tracking, invoice filtering, and CSV export.',
      'Safeguard preventing deletion of customer records that already have billing history.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT'],
    // Add screenshot at public/projects/ledgerguard.png and uncomment:
    // image: '/projects/ledgerguard.png',
    // Paste the exact repository URL from your resume PDF link:
    githubUrl: '',
    // liveUrl: '',
    role: 'Web Development Intern (Infotact – Batch 23)',
    status: 'In Progress',
    featured: true,
    details:
      'Built as part of the three-month Infotact Web Development Internship (Batch 23). Currently continuing refinement of the billing engine workflow, focusing on reliable invoice status transitions, workspace-scoped data access, and relational safeguards for billing history.',
  },
  {
    id: 'kalasetu-provenance-demo',
    title: 'KalaSetu – Provenance Demo',
    problemStatement:
      'Buyers purchasing handcrafted artisan goods often lack a quick, tamper-evident way to verify product origin and authenticity.',
    description:
      'A client-side artisan product authentication and provenance demo using a SHA-256 hash chain for tamper-evident verification.',
    highlights: [
      'Client-side SHA-256 hash chain built with the Web Crypto API for tamper-evident checks.',
      'Product-passport creation flow and custom QR code generation for each artisan item.',
      'Built-in tamper simulation allowing users to see how modified records invalidate verification.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Web Crypto API'],
    // image: '/projects/kalasetu.png',
    // Paste exact GitHub & live demo URLs when ready:
    githubUrl: '',
    liveUrl: '',
    role: 'Solo Developer',
    status: 'Completed',
    featured: true,
    details:
      'Implemented as a client-side provenance demonstration using the browser Web Crypto API to chain SHA-256 hashes locally, allowing instant verification and tamper testing without requiring a production backend server.',
  },
  {
    id: 'hm-fashion-point',
    title: 'H&M Fashion Point',
    problemStatement:
      'Local fashion retailers need a straightforward online storefront with user authentication, cart handling, and administrative inventory oversight.',
    description:
      'A PHP and MySQL fashion retail e-commerce website featuring customer sign-in, shopping cart workflows, and an admin dashboard.',
    highlights: [
      'User sign-in and registration flow with input validation and PHP session management.',
      'Shopping cart functionality supporting product browsing and order preparation.',
      'Admin dashboard for managing storefront operations.',
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    // image: '/projects/hm-fashion-point.png',
    githubUrl: '',
    // Previously tested on InfinityFree — add exact URL here once confirmed live:
    liveUrl: '',
    role: 'Developer',
    status: 'Completed',
    featured: true,
    details:
      'Built using classic PHP, MySQL, HTML, CSS, and JavaScript, focusing on server-side session handling, form validation, and CRUD operations across storefront and admin views. Previously deployed on InfinityFree for testing.',
  },
  {
    id: 'abhis-hair-salon',
    title: "Abhi's Hair Salon",
    problemStatement:
      'Local salons coordinating appointments, barber availability, and membership perks manually face scheduling friction and record gaps.',
    description:
      'A salon management application built with React Native and Supabase focused on customer bookings, barber management, and membership features.',
    highlights: [
      'Customer appointment booking workflow.',
      'Barber management records backed by Supabase.',
      'Membership feature support for returning customers.',
    ],
    technologies: ['React Native', 'Supabase'],
    // image: '/projects/abhis-hair-salon.png',
    githubUrl: '',
    liveUrl: '',
    role: 'Developer',
    status: 'In Progress',
    featured: true,
    details:
      'A mobile-focused salon management application designed around customer appointment booking, barber schedules, and membership features using React Native and Supabase.',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    problemStatement:
      'A focused frontend exercise for implementing turn-based game logic, responsive layout, and a playable AI opponent in vanilla web technologies.',
    description:
      'A responsive browser-based Tic Tac Toe game supporting both player-versus-player and player-versus-AI modes.',
    highlights: [
      'Supports both Player vs Player and Player vs AI gameplay modes.',
      'Interactive animations paired with optional sound effects.',
      'Responsive interface usable across mobile and desktop viewports.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    // image: '/projects/tic-tac-toe.png',
    githubUrl: '',
    liveUrl: '',
    role: 'Solo Developer',
    status: 'Completed',
    featured: false,
    details:
      'Lightweight vanilla HTML, CSS, and JavaScript project demonstrating DOM state handling, responsive UI layout, and game-state win/draw detection.',
  },
]
