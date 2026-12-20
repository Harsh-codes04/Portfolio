import { useEffect, useRef } from 'react'
import { ExternalLink, Lock, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { GitHubIcon } from './BrandIcons'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  // Progressive fallback for browsers without native <dialog closedby="any"> (e.g. older Safari).
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const hasLiveUrl = Boolean(project?.liveUrl?.trim())
  const hasGitHubUrl = Boolean(project?.githubUrl?.trim())

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={project ? `dialog-title-${project.id}` : undefined}
      onClose={onClose}
      className="project-dialog m-auto w-[min(92dvw,40rem)] max-h-[88dvh] rounded-lg border border-slate-200 bg-white p-0 text-slate-900 shadow-lg"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <div className="flex flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {project.role} · {project.status}
              </p>
              <h1
                id={`dialog-title-${project.id}`}
                className="mt-1 text-xl font-bold tracking-tight text-slate-900"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              autoFocus
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Problem Statement
              </h2>
              <p className="mt-1.5 text-slate-700">{project.problemStatement}</p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Overview
              </h2>
              <p className="mt-1.5 text-slate-700">{project.description}</p>
            </div>

            {project.highlights.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Implemented Features
                </h2>
                <ul className="mt-2 space-y-1.5">
                  {project.highlights.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.details && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Notes &amp; Context
                </h2>
                <p className="mt-1.5 text-slate-600">{project.details}</p>
              </div>
            )}

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Technologies
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
            <div className="flex flex-wrap items-center gap-2.5">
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
                <span className="inline-flex min-h-9 items-center rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-500">
                  Demo unavailable
                </span>
              )}

              {project.isPrivate ? (
                <span className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-500">
                  <Lock className="size-3.5" aria-hidden="true" />
                  <span>Private repository</span>
                </span>
              ) : hasGitHubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                >
                  <GitHubIcon className="size-3.5" />
                  <span>View Source Code</span>
                </a>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-9 items-center rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
