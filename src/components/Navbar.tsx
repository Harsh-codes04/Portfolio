import { useEffect, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { profile } from '../data/profile'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
] as const

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const [isWide, setIsWide] = useState(true)
  const [activeId, setActiveId] = useState<string>('')
  const prevWidthRef = useRef<number>(0)

  // Measure whether the full inline row fits; collapse to native popover only when needed.
  useEffect(() => {
    const header = headerRef.current
    const inner = innerRef.current
    const menu = menuRef.current
    if (!header || !inner || !menu) return

    let frame = 0

    const syncLayout = () => {
      const wasOpen = menu.matches(':popover-open')
      header.classList.add('is-measuring')
      header.classList.add('is-wide')
      menu.removeAttribute('popover')

      const fits = inner.scrollWidth <= inner.clientWidth

      if (fits) {
        setIsWide(true)
      } else {
        header.classList.remove('is-wide')
        menu.setAttribute('popover', 'auto')
        setIsWide(false)
        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover()
          } catch {
            // Ignore if browser state blocks re-opening during resize.
          }
        }
      }

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    syncLayout()

    const observer = new ResizeObserver(() => {
      const nextWidth = header.clientWidth
      const currentlyWide = header.classList.contains('is-wide')
      if (currentlyWide || nextWidth > prevWidthRef.current) {
        syncLayout()
      }
      prevWidthRef.current = nextWidth
    })

    observer.observe(header)
    observer.observe(menu)
    prevWidthRef.current = header.clientWidth

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  // Highlight active section while scrolling.
  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleLinkClick = (id: string) => {
    setActiveId(id)
    const menu = menuRef.current
    if (!isWide && menu && menu.matches(':popover-open') && typeof menu.hidePopover === 'function') {
      menu.hidePopover()
    }
  }

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-40 border-b border-slate-200 bg-white"
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={() => handleLinkClick('')}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md py-1 text-slate-900 no-underline"
        >
          <span
            aria-hidden="true"
            className="inline-flex size-8 items-center justify-center rounded-md bg-[var(--accent)] text-xs font-bold tracking-tight text-white"
          >
            {profile.initials}
          </span>
          <span className="text-[0.95rem] font-semibold tracking-tight">
            {profile.shortName}
          </span>
        </a>

        <nav className="site-nav shrink-0" aria-label="Primary">
          <button
            type="button"
            className="menu-button inline-flex min-h-10 min-w-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            aria-controls="site-menu"
            {...({
              popovertarget: 'site-menu',
              popovertargetaction: 'toggle',
            } as Record<string, string>)}
          >
            <Menu className="size-4" aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu list-none"
            {...({ popover: 'auto' } as Record<string, string>)}
          >
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeId === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleLinkClick(id)}
                    className={`nav-link block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent)]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
