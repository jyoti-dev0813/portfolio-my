import { Award, Briefcase, CircleCheck, Globe, Sparkles, User } from 'lucide-react'
import { ABOUT_HIGHLIGHTS, ACHIEVEMENTS } from '../data/site'
import { AboutIdentity } from '../components/AboutIdentity'
import { IconBadge } from '../components/IconBadge'
import { SectionHeading } from '../components/SectionHeading'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const HIGHLIGHT_ICONS = [Briefcase, Award, Globe, Sparkles] as const

export function About() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="relative py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <AboutIdentity reducedMotion={reduced} />

        <div className="panel rounded-[1.8rem] p-5 sm:p-7">
          <SectionHeading kicker="About" title="A developer who also thinks like a designer." icon={User} />
          <div className="space-y-4 text-base leading-7 text-[var(--color-mist)]">
            <p>
              I&apos;m Jyoti Agarwal, a freelance developer and creative professional with 1+ year of experience building
              modern digital products and delivering them live.
            </p>
            <p>
              My work combines frontend and full-stack development with UI/UX design, graphic design, digital marketing
              and social media management.
            </p>
            <p>I enjoy transforming ideas into beautiful, functional and engaging digital experiences.</p>
            <p>
              From interactive 3D websites to full-stack applications, dashboards and creative brand experiences, I like
              shipping work that real people can use.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index] ?? Sparkles
              return (
                <article key={item.label} className="rounded-2xl border border-[var(--color-gold)]/18 bg-[#120c0a]/70 p-4">
                  <IconBadge icon={Icon} className="mb-3 h-10 w-10" />
                  <h3 className="text-sm font-medium text-[var(--color-cream)]">{item.label}</h3>
                  <p className="mt-1 text-sm text-[var(--color-mist)]">{item.detail}</p>
                </article>
              )
            })}
          </div>

          <ul className="mt-6 space-y-2 text-sm text-[var(--color-mist)]">
            {ACHIEVEMENTS.map((item) => (
              <li key={item} className="icon-btn items-start rounded-2xl border border-[var(--color-gold)]/18 px-4 py-3">
                <CircleCheck size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[var(--color-gold)]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
