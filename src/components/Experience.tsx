import { Briefcase } from 'lucide-react'
import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200 bg-slate-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Experience
        </h2>
        <p className="mt-2 max-w-[60ch] text-base text-slate-600">
          Hands-on internship experience building real software workflows.
        </p>

        <div className="mt-10 space-y-6">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[var(--accent)]"
                  >
                    <Briefcase className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                      {item.organization} — {item.role}
                    </h3>
                    {item.project && (
                      <p className="mt-1 text-sm text-slate-600">
                        Project:{' '}
                        <span className="font-medium text-slate-800">
                          {item.project}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:justify-end">
                  {item.batch && (
                    <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1">
                      {item.batch}
                    </span>
                  )}
                  <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1">
                    Duration: {item.duration}
                  </span>
                  {item.period && (
                    <span className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1">
                      {item.period}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-slate-600">
                {item.summary}
              </p>

              {item.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.technologies.length > 0 && (
                <ul
                  role="list"
                  aria-label={`Technologies used at ${item.organization}`}
                  className="mt-5 flex flex-wrap gap-1.5"
                >
                  {item.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
