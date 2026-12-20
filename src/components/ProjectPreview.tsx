import type { Project } from '../data/projects'

export function ProjectPreview({ project, featured = false }: { project: Project; featured?: boolean }) {
  const height = featured ? 'h-64 sm:h-80' : 'h-56 sm:h-64'

  if (project.image) {
    return (
      <div className={`group/preview relative overflow-hidden rounded-[1.3rem] ${height}`}>
        <img
          src={project.image}
          alt={`${project.title} website preview`}
          className="h-full w-full object-cover object-top transition duration-700 group-hover/preview:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgba(18,12,10,0.94)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">{project.category}</p>
          <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-white/80 opacity-0 transition group-hover/preview:opacity-100">
            Open live
          </span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[1.3rem] ${featured ? 'h-64 sm:h-72' : 'h-52'}`}
      style={{ background: `linear-gradient(145deg, ${project.preview.from}, ${project.preview.to})` }}
      role="img"
      aria-label={`${project.title} visual preview`}
    >
      <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at 80% 20%, ${project.preview.accent}, transparent 36%)` }} />
      <div className="absolute left-5 top-5 text-[11px] uppercase tracking-[0.24em] text-white/60">{project.category}</div>
      <div className="absolute bottom-5 left-5 right-5">
        <p className="font-display text-3xl text-white">{project.title}</p>
        <div className="mt-3 h-px w-16" style={{ background: project.preview.accent }} />
      </div>
      <div
        className="absolute right-6 top-12 h-20 w-20 rounded-full border"
        style={{ borderColor: `${project.preview.accent}66` }}
      />
    </div>
  )
}
