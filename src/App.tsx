import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './components/BrandIcons'
import { portfolio } from './data/portfolio'
import { projects } from './data/projects'

const CURRENT_YEAR = new Date().getFullYear()

export default function App() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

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

          <nav aria-label="Primary" className="flex items-center gap-4 text-sm sm:gap-6">
            <a href="#projects" className="nav-link text-slate-600 hover:text-slate-900">
              Projects
            </a>
            <a href="#skills" className="nav-link text-slate-600 hover:text-slate-900">
              Skills
            </a>
            <a href="#about" className="nav-link text-slate-600 hover:text-slate-900">
              About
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
        {/* Intro */}
        <section id="top" className="pb-14 pt-12 sm:pb-16 sm:pt-16">
          <h1
            id="main-heading"
            tabIndex={-1}
            className="hero-title font-bold tracking-tight text-slate-900 outline-none"
          >
            Hi, I&apos;m {portfolio.name}.
          </h1>

          <p className="mt-2 text-base font-medium text-slate-600">
            {portfolio.role} · {portfolio.location}
          </p>

          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-700">
            {portfolio.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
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

            <a
              href={portfolio.links.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              <FileText className="size-4" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="size-3.5 text-slate-500" aria-hidden="true" />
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
              <span>All repos</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <ul role="list" className="mt-6 divide-y divide-slate-200">
            {projects.map((project) => (
              <li key={project.id} className="py-6 first:pt-2 last:pb-0">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="text-base font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    {project.status && (
                      <span className="text-xs font-medium text-slate-500">
                        {project.status}
                      </span>
                    )}
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex shrink-0 flex-wrap items-center gap-4 text-sm font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 items-center gap-0.5 text-[var(--accent)] hover:underline"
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
                          className="inline-flex min-h-7 items-center gap-0.5 text-slate-700 hover:text-[var(--accent)] hover:underline"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                  {project.summary}
                </p>

                <p className="mt-2.5 text-xs font-medium text-slate-500">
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

        {/* About (short internship + education summary) */}
        <section id="about" className="border-t border-slate-200 py-12 sm:py-14">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            About
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
            <div>
              <p className="font-medium text-slate-900">
                {portfolio.experience.role} · {portfolio.experience.company}{' '}
                <span className="font-normal text-slate-500">
                  ({portfolio.experience.meta})
                </span>
              </p>
              <p className="mt-1 max-w-[65ch]">{portfolio.experience.note}</p>
            </div>

            <div className="space-y-1.5">
              {portfolio.education.map((edu) => (
                <p key={edu.degree}>
                  <span className="font-medium text-slate-900">{edu.degree}</span>
                  {' — '}
                  {edu.school}{' '}
                  <span className="text-slate-500">({edu.meta})</span>
                </p>
              ))}
            </div>

            <p className="max-w-[65ch]">{portfolio.learning}</p>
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
          </div>
        </div>
      </footer>
    </>
  )
}
