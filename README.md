# Harsh Chendake — Software Developer Portfolio

A clean, recruiter-friendly single-page portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide React**. All personal details, projects, skills, experience, education, and links are driven from editable TypeScript files under `src/data/`.

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Available Scripts

- `npm run dev` — start the development server
- `npm run build` — run TypeScript checks (`tsc -b`) and create the production build in `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run `oxlint`

## Project Structure

```text
public/
  favicon.svg
  resume.pdf               # Add your final PDF here
  projects/                # Add project screenshots here
src/
  components/
    About.tsx
    BrandIcons.tsx
    CodingProfiles.tsx
    Contact.tsx
    Education.tsx
    Experience.tsx
    Footer.tsx
    Hero.tsx
    Navbar.tsx
    ProjectCard.tsx
    ProjectModal.tsx
    Projects.tsx
    Skills.tsx
  data/
    education.ts           # Academic qualifications & certifications
    experience.ts          # Internships & work experience
    profile.ts             # Name, bio, interests, hero summary
    projects.ts            # Project cards (source of truth)
    skills.ts              # Categorized skills
    socialLinks.ts         # GitHub, LinkedIn, LeetCode, Email, Resume toggle
  App.tsx
  index.css
  main.tsx
```

## How to Customize Your Data

### 1. Add or Edit a Project (`src/data/projects.ts`)

Add a new object to the `projects` array (no changes to `Projects.tsx` or `ProjectCard.tsx` are required):

```ts
{
  id: 'my-new-project',
  title: 'My New Project',
  problemStatement: 'One-sentence problem statement.',
  description: 'What the application does.',
  highlights: [
    'Verified feature 1',
    'Verified feature 2',
  ],
  technologies: ['React', 'Node.js', 'MongoDB'],
  image: '/projects/my-new-project.png', // Optional — clean fallback shows if omitted
  githubUrl: 'https://github.com/harsh-codes04/my-new-project',
  isPrivate: false,                      // Set true to show "Private repository"
  liveUrl: 'https://example.vercel.app', // Leave "" to show "Demo unavailable"
  role: 'Solo Developer',
  status: 'Completed',                   // 'Completed' | 'In Progress' | 'Archived'
  featured: true,
  details: 'Notes about architecture, implementation, or challenges.',
}
```

- Featured projects render first. When there are more than 4 projects and at least one non-featured project, a **Featured / All** filter toggle appears automatically.
- Set `isPrivate: true` if a repository is private so no fake link is exposed.

### 2. Add Your Resume PDF

1. Place your final resume file at `public/resume.pdf`.
2. Open `src/data/socialLinks.ts` and change `resumeAvailable: false` to `resumeAvailable: true`.

Until `resumeAvailable` is `true`, the button stays safely disabled with a pending label so visitors never hit a 404 or download an HTML fallback page.

### 3. Add Project Screenshots

1. Save screenshots in `public/projects/` (e.g., `public/projects/ledgerguard.png`).
2. Uncomment and update the `image` field for that project in `src/data/projects.ts`.

### 4. Add LeetCode URL or Update Email

Edit `src/data/socialLinks.ts`. When `leetcodeUrl` or `email` is `""`, the corresponding links are hidden automatically.

### 5. Confirm Pending Resume Details

- **BCA Score** (`src/data/education.ts`): Your 1-page resume lists `CGPA: 8.1 / 10` while your 2-page CV lists `74.96%`. Confirm whichever matches your official marksheet.
- **Additional Skills** (`src/data/skills.ts`): `TypeScript`, `PHP`, `Python`, `C++`, `Bootstrap`, `PostgreSQL`, `Vite`, `JWT`, `React Native`, and `Supabase` appear in your resumes/projects and are listed in a comment block so you can add any you want to discuss in interviews.
- **Repo & Live URLs** (`src/data/projects.ts`): Paste the exact GitHub and live demo URLs embedded in your 1-page resume PDF.

## Deployment on Vercel

This is a single-page Vite app using hash-anchor navigation (`#projects`, `#skills`, etc.), so no custom `vercel.json` rewrite rule is needed.

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the detected defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
