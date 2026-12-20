import { skillCategories } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="border-t border-slate-200 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Technical Skills
        </h2>
        <p className="mt-2 max-w-[60ch] text-base text-slate-600">
          Core languages, frameworks, databases, and tools I actively work with
          and can discuss in technical interviews.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {category.title}
              </h3>
              <ul role="list" className="mt-3 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm text-slate-700"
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
  )
}
