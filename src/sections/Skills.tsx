import { Brain, Code2, Megaphone, Palette, Server } from 'lucide-react'
import { useState } from 'react'
import { SKILL_GROUPS } from '../data/skills'
import { IconBadge } from '../components/IconBadge'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'

const GROUP_ICONS = {
  frontend: Code2,
  backend: Server,
  ai: Brain,
  creative: Palette,
  marketing: Megaphone,
} as const

export function Skills() {
  const [active, setActive] = useState<(typeof SKILL_GROUPS)[number]['id']>(SKILL_GROUPS[0].id)
  const group = SKILL_GROUPS.find((item) => item.id === active) ?? SKILL_GROUPS[0]
  const GroupIcon = GROUP_ICONS[group.id]

  return (
    <section id="skills" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Skills"
          title="A practice that moves between code, design and growth."
          copy="Frontend tools, 3D, AI integration and creative skills, without invented proficiency scores."
          icon={Code2}
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {SKILL_GROUPS.map((item) => {
            const Icon = GROUP_ICONS[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={`icon-btn rounded-full px-4 py-2 text-sm transition ${
                  active === item.id ? 'bg-[var(--color-gold)] text-[#1a1408]' : 'border border-white/10 text-[var(--color-mist)]'
                }`}
                data-cursor="hover"
              >
                <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                {item.title}
              </button>
            )
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {group.items.map((skill) => (
            <TiltCard
              key={skill}
              className="group panel rounded-[1.4rem] p-5 hover:border-[var(--color-gold)]/30"
            >
              <div className="mb-4 flex items-center justify-between">
                <IconBadge icon={GroupIcon} className="h-10 w-10" />
                <span className="h-2 w-2 rounded-full" style={{ background: group.accent }} />
              </div>
              <h3 className="text-lg">{skill}</h3>
              <div className="mt-4 h-px w-full overflow-hidden bg-white/8">
                <div
                  className="h-full w-1/3 transition-all duration-500 group-hover:w-full"
                  style={{ background: group.accent }}
                />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
