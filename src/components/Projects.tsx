import { useMemo, useState } from 'react'
import { projects, type Project } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

type FilterMode = 'featured' | 'all'

export function Projects() {
  const [filter, setFilter] = useState<FilterMode>('featured')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const sortedProjects = useMemo(
    () =>
      [...projects].sort((a, b) => Number(b.featured) - Number(a.featured)),
    [],
  )

  const featuredCount = useMemo(
    () => sortedProjects.filter((p) => p.featured).length,
    [sortedProjects],
  )

  const showToggle = sortedProjects.length > 4 && featuredCount > 0 && featuredCount < sortedProjects.length

  const visibleProjects = useMemo(() => {
    if (showToggle && filter === 'featured') {
      return sortedProjects.filter((p) => p.featured)
    }
    return sortedProjects
  }, [filter, showToggle, sortedProjects])

  return (
    <section
      id="projects"
      className="border-t border-slate-200 bg-slate-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-[60ch] text-base text-slate-600">
              Selected applications and coursework built with practical workflows
              and verified feature descriptions.
            </p>
          </div>

          {showToggle && (
            <div
              className="inline-flex self-start rounded-md border border-slate-200 bg-white p-1"
              role="group"
              aria-label="Filter projects"
            >
              <button
                type="button"
                aria-pressed={filter === 'featured'}
                onClick={() => setFilter('featured')}
                className={`min-h-8 rounded px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === 'featured'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Featured ({featuredCount})
              </button>
              <button
                type="button"
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
                className={`min-h-8 rounded px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === 'all'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({sortedProjects.length})
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
