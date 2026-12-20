import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/education'

export function Education() {
  return (
    <section id="education" className="border-t border-slate-200 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Education
        </h2>
        <p className="mt-2 max-w-[60ch] text-base text-slate-600">
          Academic background and coursework supporting my foundation in
          computer science and software development.
        </p>

        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <li
              key={item.id}
              className="flex flex-col rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-[var(--accent)]"
                  >
                    <GraduationCap className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-slate-900">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">
                      {item.institution}
                    </p>
                    {item.location && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.location}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {(item.status || item.period || item.score) && (
                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-700">
                    {item.status && (
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5">
                        {item.status}
                      </span>
                    )}
                    {item.period && (
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5">
                        {item.period}
                      </span>
                    )}
                    {item.score && (
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[var(--accent)]">
                        {item.score}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>

        {certifications.length > 0 && (
          <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50/70 p-6">
            <div className="flex items-center gap-2">
              <Award
                className="size-4 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-slate-900">
                Certifications &amp; Activities
              </h3>
            </div>
            <ul
              role="list"
              className="mt-4 grid gap-2.5 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3"
            >
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-start gap-2 rounded-md border border-slate-200 bg-white px-3.5 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>
                    <span className="font-medium text-slate-800">
                      {cert.title}
                    </span>
                    {cert.issuer && (
                      <span className="text-slate-500"> · {cert.issuer}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
