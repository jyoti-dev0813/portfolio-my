import { ArrowRight, ExternalLink, FolderKanban } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectPreview } from '../components/ProjectPreview'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { PROJECT_FILTERS, PROJECTS, type ProjectFilter } from '../data/projects'

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All Projects')
  const visible = useMemo(
    () => (filter === 'All Projects' ? PROJECTS : PROJECTS.filter((project) => project.filters.includes(filter))),
    [filter],
  )
  const featured = [
    ...PROJECTS.filter((project) => project.slug === 'milieu' || project.slug === 'venue-marketplace'),
    ...PROJECTS.filter(
      (project) => project.featured && project.slug !== 'milieu' && project.slug !== 'venue-marketplace',
    ),
  ]
  const gallery = filter === 'All Projects' ? visible.filter((project) => !project.featured) : visible

  return (
    <section id="projects" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Projects"
          title="Live projects you can open now."
          copy="Milieu Solar and Venue Marketplace are live now. Every other project below also has a published link you can open."
          icon={FolderKanban}
        />

        <div className="mb-10 grid gap-5 lg:grid-cols-2">
          {featured.map((project) => (
            <TiltCard key={project.slug} className="panel rounded-[1.8rem] p-4">
              <ProjectPreview project={project} featured />
              <div className="p-3">
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold)]">Featured</p>
                <h3 className="mt-2 font-display text-3xl">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-mist)]">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn-gold icon-btn rounded-full px-4 py-2 text-sm text-[#1a1408]">
                    <ExternalLink size={15} strokeWidth={1.8} aria-hidden="true" />
                    Live website
                  </a>
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm">
                      GitHub
                    </a>
                  ) : null}
                  <Link to={`/work/${project.slug}`} className="icon-btn rounded-full border border-white/15 px-4 py-2 text-sm">
                    View details
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm ${
                filter === item ? 'bg-[var(--color-cream)] text-[#1a1408]' : 'border border-white/15 text-[var(--color-mist)]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {gallery.map((project) => (
            <TiltCard key={project.slug} className="group panel rounded-[1.6rem] p-3">
              <ProjectPreview project={project} />
              <div className="p-3">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-mist)]">{project.category}</p>
                <h3 className="mt-2 text-xl">{project.title}</h3>
                <p className="mt-2 min-h-16 text-sm leading-6 text-[var(--color-mist)]">{project.description}</p>
                {project.tech.length ? (
                  <p className="mt-3 text-xs text-[var(--color-gold-soft)]">{project.tech.join(' · ')}</p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={project.live} target="_blank" rel="noreferrer" className="icon-btn rounded-full border border-white/15 px-3 py-1.5 text-xs">
                    <ExternalLink size={13} strokeWidth={1.8} aria-hidden="true" />
                    Live
                  </a>
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-3 py-1.5 text-xs">
                      GitHub
                    </a>
                  ) : null}
                  <Link to={`/work/${project.slug}`} className="icon-btn rounded-full border border-white/15 px-3 py-1.5 text-xs">
                    Details
                    <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
