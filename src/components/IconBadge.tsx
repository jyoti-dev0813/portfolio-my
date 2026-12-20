import type { LucideIcon } from 'lucide-react'

type IconBadgeProps = {
  icon: LucideIcon
  className?: string
}

export function IconBadge({ icon: Icon, className = '' }: IconBadgeProps) {
  return (
    <span
      className={`grid h-11 w-11 place-items-center rounded-2xl border border-[var(--color-gold)]/30 bg-[linear-gradient(160deg,rgba(240,195,106,0.2),rgba(255,106,61,0.12))] text-[var(--color-gold)] ${className}`}
    >
      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
    </span>
  )
}
