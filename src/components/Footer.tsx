import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { socialLinks } from '../data/socialLinks'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const hasLeetCode = Boolean(socialLinks.leetcodeUrl.trim())

  return (
    <footer className="border-t border-slate-200 bg-slate-50/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {CURRENT_YEAR} {profile.shortName}. Built with React, TypeScript &amp;
          Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={socialLinks.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex size-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <GitHubIcon className="size-4" />
          </a>

          <a
            href={socialLinks.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex size-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <LinkedInIcon className="size-4" />
          </a>

          {hasLeetCode && (
            <a
              href={socialLinks.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex size-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
            >
              <LeetCodeIcon className="size-4" />
            </a>
          )}

          <a
            href="#top"
            className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
