import { useState } from 'react'
import { Archive, CheckCircle2, Clock, ExternalLink, Info, Lock } from 'lucide-react'
import type { Project, ProjectStatus } from '../data/projects'
import { GitHubIcon } from './BrandIcons'

interface ProjectCardProps {
  project: Project
  index: number
  onOpenDetails: (project: Project) => void
}

const STATUS_META: Record<
  ProjectStatus,
  { label: string; className: string; Icon: typeof CheckCircle2 }
> = {
  Completed: {
    label: 'Completed',
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    Icon: CheckCircle2,
  },
  'In Progress': {
    label: 'In Progress',
    className: 'border-sky-200 bg-sky-50 text-[#1d4e89]',
    Icon: Clock,
  },
  Archived: {
    label: 'Archived',
    className: 'border-slate-300 bg-slate-100 text-slate-700',
    Icon: Archive,
  },
}

export function ProjectCard({ project, index, onOpenDetails }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasImage = Boolean(project.image && !imageFailed)
  const hasLiveUrl = Boolean(project.liveUrl?.trim())
  const hasGitHubUrl = Boolean(project.githubUrl?.trim())
  const statusInfo = STATUS_META[project.status]
  const StatusIcon = statusInfo.Icon
  const displayIndex = String(index + 1).padStart(2, '0')

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-slate-300">
      <div
        className={
          hasImage
            ? 'aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-50'
            : 'border-b border-slate-200 bg-slate-50/80 px-6 py-4'
        }
      >
        {hasImage ? (
          <img
            src={project.image}
            alt={`Preview screenshot of ${project.title}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex items-center justify-between gap-3 text-xs font-medium text-slate-500">
            <span className="font-mono text-slate-600">
              Project {displayIndex}
            </span>
            <span className="truncate">
              {project.technologies.slice(0, 3).join(' · ')}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-600">
            {project.role}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium ${statusInfo.className}`}
          >
            <StatusIcon className="size-3" aria-hidden="true" />
            <span>{statusInfo.label}</span>
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          <span className="font-medium text-slate-900">Problem: </span>
          {project.problemStatement}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 rounded-full bg-slate-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <ul
          role="list"
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`Technologies used in ${project.title}`}
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>View Live Project</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-9 items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
              Demo unavailable
            </span>
          )}

          {project.isPrivate ? (
            <span className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
              <Lock className="size-3.5" aria-hidden="true" />
              <span>Private repository</span>
            </span>
          ) : hasGitHubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <GitHubIcon className="size-3.5" />
              <span>View Source Code</span>
            </a>
          ) : null}

          {project.details && (
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              aria-label={`View details for ${project.title}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-slate-100"
            >
              <Info className="size-3.5" aria-hidden="true" />
              <span>Details</span>
            </button>
          )}
          </div>
        </div>
      </div>
    </article>
  )
}
