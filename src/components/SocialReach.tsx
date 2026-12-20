import { SITE } from '../data/site'

type SocialReachProps = {
  compact?: boolean
}

export function SocialReach({ compact = false }: SocialReachProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {SITE.socialReach.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-[var(--color-gold)]/25 bg-[#120c0a]/70 px-3 py-3 text-left transition hover:border-[var(--color-gold)]/50"
          data-cursor="hover"
        >
          <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--color-gold)]">{item.label}</span>
          <span className={`mt-1 block font-medium text-[var(--color-cream)] ${compact ? 'text-sm' : 'text-base'}`}>
            {item.detail}
          </span>
        </a>
      ))}
    </div>
  )
}
