import {
  ArrowRight,
  Box,
  Database,
  Layers,
  LayoutTemplate,
  Megaphone,
  Palette,
  PenTool,
  Share2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { IconBadge } from '../components/IconBadge'
import { SERVICES } from '../data/services'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { scrollToId } from '../lib/scroll'

const SERVICE_ICONS = {
  layers: Layers,
  layout: LayoutTemplate,
  database: Database,
  pen: PenTool,
  box: Box,
  bag: ShoppingBag,
  palette: Palette,
  share: Share2,
  megaphone: Megaphone,
  sparkles: Sparkles,
} as const

export function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Services"
          title="Have an Idea? Let's Build Something Extraordinary."
          copy="Freelance support for brands, founders and teams who want a website, product or digital presence with both craft and clarity."
          icon={Sparkles}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon]
            return (
              <TiltCard
                key={service.title}
                className="group panel rounded-[1.6rem] p-6 hover:border-[var(--color-gold)]/40"
              >
                <IconBadge icon={Icon} />
                <h3 className="mt-4 text-xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-mist)]">{service.description}</p>
                <button
                  type="button"
                  onClick={() => scrollToId('contact')}
                  className="icon-btn mt-5 text-sm text-[var(--color-gold-soft)]"
                >
                  Get Started
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
