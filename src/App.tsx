import { useEffect, useRef, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  User,
} from 'lucide-react'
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
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight text-slate-900 no-underline"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-8 items-center justify-center rounded-lg bg-[var(--accent)] text-xs font-bold tracking-tight text-white shadow-xs"
            >
              {portfolio.initials}
            </span>
            <span>{portfolio.name}</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-4 text-sm sm:gap-6">
            <a href="#projects" className="nav-link text-slate-600 hover:text-slate-900">
              Projects
            </a>
            <a href="#skills" className="nav-link text-slate-600 hover:text-slate-900">
              Skills
            </a>
            <a
              href="#experience"
              className="nav-link hidden text-slate-600 hover:text-slate-900 sm:inline"
            >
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

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
            <div className="min-w-0 flex-1">
              <h1
                id="main-heading"
                tabIndex={-1}
                className="hero-title font-bold tracking-tight text-slate-900 outline-none"
              >
                Hi, I&apos;m {portfolio.name}.
              </h1>

              <p className="mt-2 text-base font-medium text-slate-600 sm:text-lg">
                {portfolio.role} · {portfolio.location}
              </p>

              <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-700">
                {portfolio.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                <a
                  href={portfolio.links.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 font-medium text-white transition-colors hover:bg-[#163a66]"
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
                  href={portfolio.links.takeuforward}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
                >
                  <Code2 className="size-4" aria-hidden="true" />
                  <span>takeUforward</span>
                </a>

                <a
                  href={`mailto:${portfolio.links.email}`}
                  className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-800 hover:text-[var(--accent)]"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            <div className="order-first shrink-0 sm:order-last">
              {showPhoto ? (
                <img
                  src={portfolio.photoUrl}
                  alt={portfolio.name}
                  onError={() => setPhotoFailed(true)}
                  className="size-28 rounded-2xl border border-slate-200 object-cover object-top shadow-xs sm:size-36"
                />
              ) : (
                <div
                  aria-label="Profile photo placeholder"
                  className="flex size-28 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 sm:size-36"
                >
                  <User className="size-10 stroke-[1.5]" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="border-t border-slate-200 bg-slate-50/60 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Projects
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Live applications and source repositories I have built.
                </p>
              </div>
              <a
                href={portfolio.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
              >
                <span>All GitHub repos</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <ul role="list" className="mt-8 grid gap-5 md:grid-cols-2">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {project.category}
                    </span>
                    {project.status && (
                      <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-[#1d4e89]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.summary}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.highlight}
                  </p>

                  <div className="mt-auto pt-5">
                    <p className="text-xs font-medium text-slate-500">
                      {project.tech.join(' · ')}
                    </p>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 text-xs font-semibold">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-9 items-center gap-1 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-white transition-colors hover:bg-[#163a66]"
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
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-slate-800 transition-colors hover:bg-slate-50"
                          >
                            <GitHubIcon className="size-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="border-t border-slate-200 py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Skills
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.skills.map(({ group, items }) => (
                <div
                  key={group}
                  className="rounded-lg border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-slate-900">{group}</h3>
                  <ul role="list" className="mt-3 flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section
          id="experience"
          className="border-t border-slate-200 bg-slate-50/60 py-14 sm:py-16"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Experience &amp; Education
            </h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                {portfolio.experience.map((item) => (
                  <article
                    key={item.company}
                    className="rounded-lg border border-slate-200 bg-white p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[var(--accent)]"
                        >
                          <Briefcase className="size-4" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900">
                            {item.role}
                          </h3>
                          <p className="text-sm text-slate-600">{item.company}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-medium text-[#1d4e89]">
                        {item.meta}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </article>
                ))}

                <div className="rounded-lg border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Award
                      className="size-4 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-slate-900">
                      Certifications
                    </h3>
                  </div>
                  <ul role="list" className="mt-3 space-y-2 text-sm text-slate-700">
                    {portfolio.certifications.map((cert) => (
                      <li key={cert} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                {portfolio.education.map((edu) => (
                  <article
                    key={edu.degree}
                    className="rounded-lg border border-slate-200 bg-white p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[var(--accent)]"
                        >
                          <GraduationCap className="size-4" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-slate-900">
                            {edu.degree}
                          </h3>
                          <p className="mt-0.5 text-sm text-slate-600">
                            {edu.school}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                        {edu.meta}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-slate-200 py-14 sm:py-16">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Contact
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                Open to software developer internships, campus placements, and
                interesting projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <a
                href={`mailto:${portfolio.links.email}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 font-medium text-white transition-colors hover:bg-[#163a66]"
              >
                <Mail className="size-4" aria-hidden="true" />
                <span>{portfolio.links.email}</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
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
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-50/60">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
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
            <a
              href={portfolio.links.takeuforward}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              takeUforward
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
