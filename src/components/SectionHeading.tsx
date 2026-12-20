import type { LucideIcon } from 'lucide-react'

type SectionHeadingProps = {
  kicker: string
  title: string
  copy?: string
  icon?: LucideIcon
}

export function SectionHeading({ kicker, title, copy, icon: Icon }: SectionHeadingProps) {
  return (
    <div className="reveal-item mb-12 max-w-3xl">
      <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]">
        {Icon ? <Icon size={14} strokeWidth={1.8} aria-hidden="true" /> : null}
        {kicker}
      </p>
      <h2 className="font-display text-4xl leading-tight text-[var(--color-cream)] sm:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 text-base leading-7 text-[var(--color-mist)]">{copy}</p> : null}
    </div>
  )
}
