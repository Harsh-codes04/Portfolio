import { ExternalLink } from 'lucide-react'
import { socialLinks } from '../data/socialLinks'
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons'

export function CodingProfiles() {
  const profiles = [
    {
      id: 'github',
      name: 'GitHub',
      handle: `@${socialLinks.githubUsername}`,
      description:
        'Source code repositories, coursework projects, and ongoing full-stack development work.',
      href: socialLinks.githubUrl,
      actionLabel: 'Visit GitHub',
      Icon: GitHubIcon,
    },
    ...(socialLinks.leetcodeUrl.trim()
      ? [
          {
            id: 'leetcode',
            name: 'LeetCode',
            handle: 'Problem-Solving Profile',
            description:
              'Java and Data Structures & Algorithms practice focused on core interview topics.',
            href: socialLinks.leetcodeUrl,
            actionLabel: 'Visit LeetCode',
            Icon: LeetCodeIcon,
          },
        ]
      : []),
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'Harsh Chendake',
      description:
        'Academic background, internship updates, and professional networking.',
      href: socialLinks.linkedinUrl,
      actionLabel: 'Visit LinkedIn',
      Icon: LinkedInIcon,
    },
  ]

  return (
    <section
      id="profiles"
      className="border-t border-slate-200 bg-slate-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Coding Profiles
        </h2>
        <p className="mt-2 max-w-[60ch] text-base text-slate-600">
          Direct links to inspect my repositories and professional profile.
        </p>

        <div
          className={`mt-10 grid gap-5 ${
            profiles.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {profiles.map(({ id, name, handle, description, href, actionLabel, Icon }) => (
            <article
              key={id}
              className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-800"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {name}
                  </h3>
                  <p className="text-xs text-slate-500">{handle}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {description}
              </p>

              <div className="mt-auto pt-5">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  <span>{actionLabel}</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
