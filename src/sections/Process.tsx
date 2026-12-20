import { Code2, MessageSquare, PenTool, Rocket } from 'lucide-react'
import { IconBadge } from '../components/IconBadge'
import { SectionHeading } from '../components/SectionHeading'

const STEPS = [
  {
    title: 'Share the idea',
    copy: 'Tell me the goal, audience and the feeling the website or brand should leave behind.',
    icon: MessageSquare,
  },
  {
    title: 'Shape the experience',
    copy: 'I map the structure, visual direction and the moments that should feel memorable.',
    icon: PenTool,
  },
  {
    title: 'Build and refine',
    copy: 'Design and development move together, with live previews so the work stays close to the brief.',
    icon: Code2,
  },
  {
    title: 'Launch with care',
    copy: 'The project goes live with the links, details and polish needed for real visitors.',
    icon: Rocket,
  },
] as const

export function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Process"
          title="A clear path from first message to launch."
          copy="Freelance work stays simple: one conversation, a shared direction, then a finished experience you can open and share."
          icon={Rocket}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((item) => (
            <article
              key={item.title}
              className="panel rounded-[1.6rem] p-6"
            >
              <IconBadge icon={item.icon} />
              <h3 className="mt-4 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-mist)]">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
