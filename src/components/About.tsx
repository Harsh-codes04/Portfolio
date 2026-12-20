import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="border-t border-slate-200 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:gap-12">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
              About Me
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:border-l lg:border-slate-200 lg:pl-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Technical Interests
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {profile.technicalInterests.map((interest) => (
                  <li key={interest} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Languages Spoken
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {profile.languagesSpoken.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
