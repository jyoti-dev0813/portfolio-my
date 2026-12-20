import { Briefcase, CircleCheck } from 'lucide-react'
import { EXPERIENCE, EXPERIENCE_HIGHLIGHTS } from '../data/site'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Experience"
          title="1+ year across development, design and digital work."
          copy="Remote product work at Segwitz Sdn Bhd, plus freelance delivery across full-stack, UI/UX, graphic design, content and digital marketing."
          icon={Briefcase}
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="panel rounded-[1.8rem] p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">Career focus</p>
            <h3 className="mt-3 font-display text-3xl">Development, design and digital growth.</h3>
            <ul className="mt-6 grid gap-3">
              {EXPERIENCE_HIGHLIGHTS.map((item) => (
                <li key={item} className="icon-btn items-start rounded-2xl border border-white/8 px-4 py-3 text-sm text-[var(--color-mist)]">
                  <CircleCheck size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <article key={`${item.role}-${item.period}`} className="panel rounded-[1.8rem] p-6">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">
                  <Briefcase size={14} strokeWidth={1.8} aria-hidden="true" />
                  {item.period}
                </p>
                <h3 className="mt-3 text-xl">{item.role}</h3>
                <p className="mt-1 text-[var(--color-mist)]">
                  {item.company} · {item.location}
                </p>
                {item.note ? <p className="mt-1 text-sm text-[var(--color-gold-soft)]">{item.note}</p> : null}
                <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--color-mist)]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <CircleCheck size={15} strokeWidth={1.8} className="mt-1 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <article className="panel rounded-[1.8rem] p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">Creative practice</p>
              <h3 className="mt-3 text-xl">Full-stack, design and digital roles</h3>
              <p className="mt-1 text-[var(--color-mist)]">Freelance and independent work · India</p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--color-mist)]">
                <li className="flex gap-2">
                  <CircleCheck size={15} strokeWidth={1.8} className="mt-1 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                  Full-stack MERN development for websites, dashboards and product interfaces.
                </li>
                <li className="flex gap-2">
                  <CircleCheck size={15} strokeWidth={1.8} className="mt-1 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                  UI/UX design, graphic design and website design for brand and product work.
                </li>
                <li className="flex gap-2">
                  <CircleCheck size={15} strokeWidth={1.8} className="mt-1 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                  Digital marketing, social media management and content creation.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
