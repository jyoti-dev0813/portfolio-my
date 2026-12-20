import { GraduationCap } from 'lucide-react'
import { EDUCATION } from '../data/site'
import { SectionHeading } from '../components/SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Education"
          title="A timeline shaped by study, craft and distinction."
          copy="Academic milestones that sit alongside professional practice."
          icon={GraduationCap}
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-[var(--color-gold)] before:via-white/15 before:to-transparent md:before:left-1/2">
          {EDUCATION.map((item, index) => (
            <article
              key={item.title}
              className={`relative grid gap-4 md:grid-cols-2 ${index % 2 === 0 ? '' : 'md:[&>div]:col-start-2'}`}
            >
              <div
                className={`ml-10 rounded-[1.6rem] border p-6 md:ml-0 ${
                  item.featured
                    ? 'panel border-[var(--color-gold)]/40'
                    : 'panel'
                }`}
              >
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">
                  <GraduationCap size={14} strokeWidth={1.8} aria-hidden="true" />
                  {item.year}
                </p>
                <h3 className="mt-2 font-display text-3xl">{item.title}</h3>
                <p className="mt-2 text-[var(--color-mist)]">{item.school}</p>
                {item.note ? (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 px-3 py-1 text-sm text-[var(--color-gold-soft)]">
                    {item.note}
                  </p>
                ) : null}
              </div>
              <span className="absolute left-3 top-7 grid h-4 w-4 place-items-center rounded-full border border-[var(--color-gold)] bg-[#0c0a12] md:left-1/2 md:-translate-x-1/2" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
