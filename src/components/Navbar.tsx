import { Briefcase, Code2, FolderKanban, GraduationCap, House, Mail, Menu, Sparkles, User, Wrench, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_ITEMS, SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'

const NAV_ICONS = {
  home: House,
  about: User,
  education: GraduationCap,
  skills: Code2,
  experience: Briefcase,
  projects: FolderKanban,
  services: Wrench,
  contact: Mail,
} as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    if (!onHome) {
      window.location.href = `/#${id}`
      return
    }
    scrollToId(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        className={`nav-shell flex items-center justify-between gap-3 rounded-full px-4 py-3 transition ${
          scrolled ? 'glass' : 'bg-transparent'
        }`}
        aria-label="Primary"
      >
        <Link to="/" className="flex shrink-0 items-center gap-3" data-cursor="hover">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-gold)]/45 bg-[linear-gradient(145deg,#4a2418,#1c1310)] text-sm font-medium tracking-[0.12em] text-[var(--color-gold)]"
          >
            {SITE.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-medium tracking-wide">{SITE.name}</span>
            <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[var(--color-mist)] xl:block">{SITE.roleLine}</span>
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-4">
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="icon-btn shrink-0 whitespace-nowrap text-sm text-[var(--color-mist)] transition hover:text-[var(--color-cream)]"
                data-cursor="hover"
              >
                <Icon size={15} strokeWidth={1.8} aria-hidden="true" className="hidden 2xl:block" />
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => go('contact')}
            className="btn-gold icon-btn hidden shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-[#1a1408] md:inline-flex"
            data-cursor="hover"
          >
            <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
            Hire Me
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="nav-shell mt-2 rounded-3xl glass p-4 lg:hidden">
          <div className="grid gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.id]
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="icon-btn rounded-2xl px-3 py-3 text-left text-sm text-[var(--color-cream)] hover:bg-white/5"
                >
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                  {item.label}
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => go('contact')}
              className="btn-gold icon-btn mt-2 justify-center rounded-full px-4 py-3 text-sm font-medium text-[#1a1408]"
            >
              <Sparkles size={16} strokeWidth={1.8} aria-hidden="true" />
              Hire Me
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
