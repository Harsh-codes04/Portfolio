import { ArrowDownRight, Download, FileText } from 'lucide-react'
import { profile } from '../data/profile'
import { socialLinks } from '../data/socialLinks'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons'

export function Hero() {
  const hasLeetCode = Boolean(socialLinks.leetcodeUrl.trim())

  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(17rem,0.9fr)] lg:gap-12">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[var(--accent)]"
            />
            {profile.availability}
          </p>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="hero-title mt-5 font-bold tracking-tight text-slate-900 outline-none"
          >
            Hi, I&apos;m {profile.shortName}.
          </h1>

          <p className="mt-2 text-lg font-medium text-[var(--accent)] sm:text-xl">
            {profile.tagline}
          </p>

          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-600 sm:text-[1.0625rem]">
            {profile.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Explore My Projects</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>

            {socialLinks.resumeAvailable ? (
              <a
                href={socialLinks.resumeUrl}
                download={socialLinks.resumeFileName}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-label="Download Resume — PDF pending upload"
                title="Add your PDF at public/resume.pdf and set resumeAvailable to true in src/data/socialLinks.ts"
                className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-500"
              >
                <FileText className="size-4" aria-hidden="true" />
                <span>Resume (PDF Pending)</span>
              </button>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
            <a
              href={socialLinks.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-[var(--accent)]"
            >
              <GitHubIcon className="size-4" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="text-slate-300">
              |
            </span>

            <a
              href={socialLinks.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="size-4" />
              <span>LinkedIn</span>
            </a>

            {hasLeetCode && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  |
                </span>
                <a
                  href={socialLinks.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-[var(--accent)]"
                >
                  <LeetCodeIcon className="size-4" />
                  <span>LeetCode</span>
                </a>
              </>
            )}
          </div>
        </div>

        <aside
          aria-label="Quick profile summary"
          className="rounded-lg border border-slate-200 bg-slate-50/70 p-6"
        >
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <span
              aria-hidden="true"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-sm font-bold text-[var(--accent)]"
            >
              {profile.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {profile.name}
              </p>
              <p className="text-xs text-slate-600">{profile.role}</p>
            </div>
          </div>

          <dl className="mt-4 space-y-3 text-sm">
            {profile.atAGlance.map((item) => (
              <div key={item.label} className="grid gap-0.5">
                <dt className="text-xs font-medium text-slate-500">
                  {item.label}
                </dt>
                <dd className="font-medium text-slate-800">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
