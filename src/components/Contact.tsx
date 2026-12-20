import { useEffect, useRef, useState } from 'react'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { socialLinks } from '../data/socialLinks'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)
  const hasEmail = Boolean(socialLinks.email.trim())

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (!hasEmail) return
    try {
      await navigator.clipboard.writeText(socialLinks.email)
      setCopied(true)
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback silently if clipboard access is blocked.
    }
  }

  return (
    <section id="contact" className="border-t border-slate-200 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            I&apos;m open to discussing software development opportunities,
            internships, and interesting projects.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {hasEmail && (
              <>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{socialLinks.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check
                        className="size-4 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>

          <span role="status" aria-live="polite" className="visually-hidden">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={socialLinks.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-2 font-medium text-slate-700 transition-colors hover:text-[var(--accent)]"
            >
              <LinkedInIcon className="size-4" />
              <span>LinkedIn</span>
              <ExternalLink className="size-3.5 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-2 font-medium text-slate-700 transition-colors hover:text-[var(--accent)]"
            >
              <GitHubIcon className="size-4" />
              <span>GitHub</span>
              <ExternalLink className="size-3.5 text-slate-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
