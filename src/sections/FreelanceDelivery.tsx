import { ArrowRight, ExternalLink, Hammer, MessageSquare, Rocket } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconBadge } from '../components/IconBadge'
import { ProjectPreview } from '../components/ProjectPreview'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { PROJECTS } from '../data/projects'
import { scrollToId } from '../lib/scroll'

const LIVE_PROJECTS = PROJECTS.filter((project) => project.slug === 'milieu' || project.slug === 'venue-marketplace')

const STEPS = [
  { title: 'Freelance brief', copy: 'You share the goal, audience and the result the project needs to deliver.', icon: MessageSquare },
  { title: 'I build it', copy: 'Design and development move together until the website or product is ready.', icon: Hammer },
  { title: 'Live delivery', copy: 'The finished work goes live, with a link you can open, review and share.', icon: Rocket },
] as const

export function FreelanceDelivery() {
  return (
    <section id="freelance" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Freelance"
          title="I work freelance and deliver projects that go live."
          copy="Hire me for a website, product or brand experience. The work is not finished until you can open it live."
          icon={Rocket}
        />

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((item) => (
            <article key={item.title} className="panel rounded-[1.6rem] p-6">
              <IconBadge icon={item.icon} />
              <h3 className="mt-4 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-mist)]">{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {LIVE_PROJECTS.map((project) => (
            <TiltCard key={project.slug} className="panel rounded-[1.8rem] p-4">
              <ProjectPreview project={project} featured />
              <div className="p-3">
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold)]">Live project</p>
                <h3 className="mt-2 font-display text-3xl">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-mist)]">{project.description}</p>
                <p className="mt-3 text-sm text-[var(--color-gold-soft)]">{project.live.replace('https://', '')}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold icon-btn rounded-full px-4 py-2 text-sm text-[#1a1408]"
                    data-cursor="hover"
                  >
                    <ExternalLink size={15} strokeWidth={1.8} aria-hidden="true" />
                    Open live website
                  </a>
                  <Link to={`/work/${project.slug}`} className="icon-btn rounded-full border border-white/15 px-4 py-2 text-sm">
                    View details
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="icon-btn rounded-full border border-[var(--color-gold)]/30 px-5 py-3 text-sm text-[var(--color-gold-soft)]"
            data-cursor="hover"
          >
            Start a freelance project
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
