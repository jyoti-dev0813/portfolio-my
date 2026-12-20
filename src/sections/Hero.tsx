import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, ExternalLink, MessageCircle, Sparkles } from 'lucide-react'
import { HeroPortrait } from '../components/HeroPortrait'
import { Marquee } from '../components/Marquee'
import { ResumeButton } from '../components/ResumeButton'
import { SocialReach } from '../components/SocialReach'
import { SITE } from '../data/site'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { scrollToId } from '../lib/scroll'

const HERO_CHIPS = ['Websites', '3D experiences', 'UI/UX', 'Branding', 'Digital growth'] as const

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    'Hi Jyoti, I saw your portfolio and want to discuss a project.',
  )}`

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 flex min-h-screen flex-col md:block">
        <HeroPortrait reducedMotion={reduced} />

        <div className="section-shell relative z-10 flex flex-1 flex-col justify-start pb-24 pt-6 md:min-h-screen md:justify-center md:pt-28">
          <div className="panel max-w-xl rounded-[1.8rem] p-5 sm:p-7">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.7 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[#120c0a]/70 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-[var(--color-gold)]"
            >
              <span className="avail-dot" />
              Available for freelance
            </motion.p>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 1.82 }}
              className="font-display text-5xl leading-[0.95] text-[var(--color-cream)] sm:text-6xl lg:text-7xl"
            >
              Hi, I&apos;m <span className="italic text-[var(--color-gold)]">Jyoti Agarwal.</span>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.96 }}
              className="mt-6 max-w-xl text-xl text-white sm:text-2xl"
            >
              I work freelance and deliver live projects.
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.08 }}
              className="mt-5 max-w-lg text-base leading-7 text-[var(--color-mist)]"
            >
              Websites, 3D experiences, brand design and digital growth for founders and teams. I take the brief, build
              the work, and hand over a live project you can open.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.16 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              {HERO_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/25 bg-[#120c0a]/70 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-gold-soft)]"
                >
                  <Sparkles size={11} strokeWidth={1.8} aria-hidden="true" />
                  {chip}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.18 }}
              className="mt-5"
            >
              <SocialReach compact />
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="btn-gold icon-btn rounded-full px-5 py-3 text-sm font-medium text-[#1a1408]"
                data-cursor="hover"
              >
                Start a project
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('freelance')}
                className="icon-btn rounded-full border border-white/20 bg-[#120c0a]/70 px-5 py-3 text-sm"
                data-cursor="hover"
              >
                <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
                See a live project
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="icon-btn rounded-full border border-emerald-300/25 bg-emerald-400/10 px-5 py-3 text-sm text-emerald-100"
                data-cursor="hover"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                WhatsApp
              </a>
              <ResumeButton className="rounded-full border border-[var(--color-gold)]/30 px-5 py-3 text-sm text-[var(--color-gold-soft)]" />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <Marquee />
      </div>

      <button
        type="button"
        onClick={() => scrollToId('about')}
        className="absolute bottom-16 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-white/80 md:flex"
        data-cursor="hover"
      >
        Scroll
        <span className="grid h-10 w-6 place-items-center rounded-full border border-white/30">
          <ChevronDown size={14} aria-hidden="true" />
        </span>
      </button>
    </section>
  )
}
