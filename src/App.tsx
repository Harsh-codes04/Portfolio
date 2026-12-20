import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Mail, User } from 'lucide-react'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './components/BrandIcons'
import { portfolio } from './data/portfolio'
import { projects } from './data/projects'

const CURRENT_YEAR = new Date().getFullYear()

export default function App() {
  const [copied, setCopied] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const timerRef = useRef<number | null>(null)

  const showPhoto = Boolean(portfolio.photoUrl && !photoFailed)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.links.email)
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Ignore if clipboard permission is unavailable.
    }
  }

  return (
    <>
      <a href="#main-heading" className="skip-link visually-hidden">
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <a
            href="#top"
            className="shrink-0 text-[0.95rem] font-semibold tracking-tight text-slate-900 no-underline"
          >
            {portfolio.name}
          </a>

          <nav aria-label="Primary" className="flex items-center gap-4 text-sm sm:gap-5">
            <a href="#projects" className="nav-link text-slate-600 hover:text-slate-900">
              Projects
            </a>
            <a href="#skills" className="nav-link text-slate-600 hover:text-slate-900">
              Skills
            </a>
            <a href="#experience" className="nav-link text-slate-600 hover:text-slate-900">
              Experience
            </a>
            <a
              href="#contact"
              className="nav-link hidden text-slate-600 hover:text-slate-900 sm:inline"
            >
              Contact
            </a>
            <a
              href={portfolio.links.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-0.5 font-medium text-[var(--accent)] hover:underline sm:inline-flex"
            >
              <span>Resume</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-3xl px-5 sm:px-6">
        {/* Hero */}
        <section id="top" className="pb-12 pt-10 sm:pb-14 sm:pt-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-emerald-600"
                />
                <span>{portfolio.availability}</span>
              </p>

              <h1
                id="main-heading"
                tabIndex={-1}
                className="hero-title mt-3 font-bold tracking-tight text-slate-900 outline-none"
              >
                Hi, I&apos;m {portfolio.name}.
              </h1>

              <p className="mt-1.5 text-base font-medium text-slate-600">
                {portfolio.role} · {portfolio.location}
              </p>

              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-slate-700">
                {portfolio.intro}
              </p>
            </div>

            {/* Profile photo slot — leave photoUrl empty until you place public/photo.jpg */}
            <div className="order-first shrink-0 sm:order-last">
              {showPhoto ? (
                <img
                  src={portfolio.photoUrl}
                  alt={portfolio.name}
                  onError={() => setPhotoFailed(true)}
                  className="size-24 rounded-2xl border border-slate-200 object-cover object-top sm:size-28"
                />
              ) : (
                <div
                  aria-label="Profile photo placeholder"
                  className="flex size-24 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 sm:size-28"
                >
                  <User className="size-9 stroke-[1.5]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <a
              href={portfolio.links.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 font-medium text-white transition-colors hover:bg-[#163a66]"
            >
              <FileText className="size-4" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
            >
              <GitHubIcon className="size-4" />
              <span>GitHub</span>
            </a>

            <a
              href={portfolio.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="size-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={portfolio.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
            >
              <LeetCodeIcon className="size-4" />
              <span>LeetCode</span>
            </a>

            <a
              href={`mailto:${portfolio.links.email}`}
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-slate-200 py-12 sm:py-14">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Projects
            </h2>
            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              <span>All GitHub repos</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <ul role="list" className="mt-6 space-y-4">
            {projects.map((project) => (
              <li
                key={project.id}
                className="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900">
                        {project.title}
                      </h3>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {project.category}
                      </span>
                      {project.status && (
                        <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-[#1d4e89]">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs font-semibold">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1.5 text-white transition-colors hover:bg-[#163a66]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-8 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-slate-800 transition-colors hover:bg-slate-50"
                        >
                          <GitHubIcon className="size-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-slate-700">
                  {project.summary}
                </p>

                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-slate-600">
                  {project.highlight}
                </p>

                <p className="mt-3 text-xs font-medium text-slate-500">
                  {project.tech.join(' · ')}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-200 py-12 sm:py-14">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Skills
          </h2>

          <dl className="mt-6 space-y-3 text-sm sm:text-[0.95rem]">
            {portfolio.skills.map(({ group, items }) => (
              <div
                key={group}
                className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
              >
                <dt className="font-medium text-slate-900">{group}</dt>
                <dd className="text-slate-600">{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="border-t border-slate-200 py-12 sm:py-14">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Experience &amp; Education
          </h2>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
            {portfolio.experience.map((item) => (
              <div key={item.company}>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-semibold text-slate-900">
                    {item.role} · {item.company}
                  </p>
                  <p className="text-xs font-medium text-slate-500">{item.meta}</p>
                </div>
                <p className="mt-1.5 max-w-[65ch]">{item.summary}</p>
              </div>
            ))}

            <div className="border-t border-slate-100 pt-5 space-y-3">
              {portfolio.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-900">{edu.degree}</p>
                    <p className="text-slate-600">{edu.school}</p>
                  </div>
                  <p className="text-xs font-medium text-slate-500">{edu.meta}</p>
                </div>
              ))}
            </div>

            <p className="border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              Certifications: {portfolio.certifications}
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200 py-12 sm:py-14">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Contact
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
            Open to software developer internships, campus placements, and
            interesting projects.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${portfolio.links.email}`}
              className="inline-flex min-h-9 items-center gap-2 font-medium text-[var(--accent)] hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>{portfolio.links.email}</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <span role="status" aria-live="polite" className="visually-hidden">
              {copied ? 'Email copied to clipboard.' : ''}
            </span>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {CURRENT_YEAR} {portfolio.name}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              GitHub
            </a>
            <a
              href={portfolio.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              LinkedIn
            </a>
            <a
              href={portfolio.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              LeetCode
            </a>
            <a href="#top" className="inline-flex items-center gap-1 hover:text-slate-900">
              <ArrowUp className="size-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
