import { MessageCircle, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SITE } from '../data/site'
import { scrollToId } from '../lib/scroll'

export function ClientDock() {
  const [visible, setVisible] = useState(false)
  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    'Hi Jyoti, I saw your portfolio and want to discuss a project.',
  )}`

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.72)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2 md:flex">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="icon-btn rounded-full border border-emerald-300/30 bg-[#142018]/94 px-3 py-2 text-xs text-emerald-100 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3 sm:text-sm"
        data-cursor="hover"
      >
        <MessageCircle size={15} strokeWidth={1.8} aria-hidden="true" />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => scrollToId('contact')}
        className="btn-gold icon-btn rounded-full px-3 py-2 text-xs font-medium text-[#1a1408] sm:px-4 sm:py-3 sm:text-sm"
        data-cursor="hover"
      >
        <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
        Start a project
      </button>
    </div>
  )
}
