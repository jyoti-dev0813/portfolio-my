import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectPreview } from '../components/ProjectPreview'
import { getProject } from '../data/projects'

export function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  if (!project) {
    return (
      <main className="section-shell py-32">
        <h1 className="font-display text-4xl">Project not found</h1>
        <Link to="/" className="icon-btn mt-6 text-[var(--color-gold)]">
          <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
          Back to portfolio
        </Link>
      </main>
    )
  }

  return (
    <main className="section-shell py-32">
      <Link to="/#projects" className="icon-btn text-sm text-[var(--color-mist)]">
        <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
        Back to projects
      </Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <ProjectPreview project={project} />
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} full website screenshot`}
              className="w-full rounded-[1.4rem] border border-white/8 object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className="h-56 rounded-[1.4rem] border border-white/8"
              style={{ background: `linear-gradient(160deg, ${project.preview.to}, ${project.preview.from})` }}
              role="img"
              aria-label={`${project.title} secondary visual plate`}
            />
          )}
        </div>
        <div className="panel rounded-[1.8rem] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">{project.category}</p>
          <h1 className="mt-3 font-display text-5xl">{project.title}</h1>
          <p className="mt-4 text-base leading-7 text-[var(--color-mist)]">{project.description}</p>
          <ul className="mt-5 space-y-2 text-sm text-[var(--color-mist)]">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          {project.tech.length ? <p className="mt-5 text-sm text-[var(--color-gold-soft)]">{project.tech.join(' · ')}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={project.live} target="_blank" rel="noreferrer" className="icon-btn rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm text-[#1a1408]">
              <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
              Live website
            </a>
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-5 py-3 text-sm">
                GitHub
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  )
}
