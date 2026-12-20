import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import { SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'

export function ClientCta() {
  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    'Hi Jyoti, I saw your portfolio and want to discuss a project.',
  )}`

  return (
    <section id="start" className="relative py-16">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-gold)]/30 bg-[linear-gradient(135deg,rgba(255,106,61,0.18),rgba(240,195,106,0.12)_48%,rgba(22,16,28,0.96))] px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-[var(--color-gold)]/18 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 bottom-0 h-40 w-40 rounded-full bg-[var(--color-violet)]/22 blur-3xl" />
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[var(--color-gold)]">
            <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
            Available for freelance
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
            Need a freelance project delivered live?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--color-mist)]">
            Send the idea, the audience and the feeling you want. I will build it and hand over a live project you can open.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="btn-gold icon-btn rounded-full px-5 py-3 text-sm font-medium text-[#1a1408]"
              data-cursor="hover"
            >
              Start a project
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="icon-btn rounded-full border border-white/20 bg-[#120c0a]/50 px-5 py-3 text-sm"
              data-cursor="hover"
            >
              <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
