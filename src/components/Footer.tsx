import { ArrowUp, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SocialReach } from './SocialReach'
import { NAV_ITEMS, SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 py-12 pb-16 md:pb-28">
      <div className="section-shell grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl">{SITE.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--color-mist)]">
            Building the future, one digital experience at a time.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm text-[var(--color-mist)]">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollToId(item.id)} className="text-left hover:text-white">
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col items-start gap-2 text-sm text-[var(--color-mist)]">
          <a href={`mailto:${SITE.email}`} className="icon-btn max-w-full hover:text-white">
            <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
            <span className="break-all">{SITE.email}</span>
          </a>
          <a href={`mailto:${SITE.freelanceEmail}`} className="icon-btn max-w-full hover:text-white">
            <Mail size={15} strokeWidth={1.8} aria-hidden="true" />
            <span className="break-all">{SITE.freelanceEmail}</span>
          </a>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="icon-btn hover:text-white">
            <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
            {SITE.phone}
          </a>
          <div className="mt-2 w-full">
            <SocialReach compact />
          </div>
          <a href={SITE.socials.github} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[var(--color-cream)] underline decoration-[var(--color-gold)]/50 underline-offset-4">
            GitHub
          </a>
          <p className="mt-6">© {year} {SITE.name}. All rights reserved.</p>
          <Link to="/" className="icon-btn mt-2 text-xs uppercase tracking-[0.2em] text-white/40">
            <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  )
}
