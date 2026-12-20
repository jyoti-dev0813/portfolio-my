import { SKILL_GROUPS } from '../data/skills'

const ITEMS = SKILL_GROUPS.flatMap((group) => group.items)

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
