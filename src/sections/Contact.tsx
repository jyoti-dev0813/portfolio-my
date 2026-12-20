import { Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { ResumeButton } from '../components/ResumeButton'
import { SectionHeading } from '../components/SectionHeading'
import { SocialReach } from '../components/SocialReach'
import { SITE } from '../data/site'

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type FormSubmitResponse = {
  success?: boolean | string
  message?: string
}

const EMPTY: FormState = { name: '', email: '', subject: '', message: '' }

function wasDelivered(result: FormSubmitResponse) {
  return result.success === true || result.success === 'true'
}

function needsInboxConfirm(result: FormSubmitResponse) {
  const message = result.message?.toLowerCase() ?? ''
  return message.includes('confirm') || message.includes('activat')
}

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [honey, setHoney] = useState('')
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const whatsapp = import.meta.env.VITE_WHATSAPP_NUMBER || SITE.whatsapp

  const validate = () => {
    const next: Partial<FormState> = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.'
    if (form.message.trim().length < 12) next.message = 'Please write a message of at least 12 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setFeedback('')
    if (!validate()) {
      setStatus('error')
      setFeedback('Please correct the highlighted fields.')
      return
    }

    setStatus('sending')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 120000)
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SITE.freelanceEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _subject: `Portfolio enquiry: ${form.subject.trim()}`,
          _replyto: form.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
          _cc: SITE.email,
          _url: window.location.href,
        }),
      })

      const result = (await response.json()) as FormSubmitResponse

      if (response.ok && wasDelivered(result)) {
        setStatus('success')
        setFeedback('Your message was sent. I will reply as soon as I can.')
        setForm(EMPTY)
        return
      }

      setStatus('error')
      setFeedback(
        needsInboxConfirm(result)
          ? `The message could not be delivered yet. Please email me directly at ${SITE.freelanceEmail}.`
          : `The message could not be sent. Please email me directly at ${SITE.freelanceEmail}.`,
      )
    } catch {
      setStatus('error')
      setFeedback(`The message could not be sent. Please email me directly at ${SITE.freelanceEmail}.`)
    } finally {
      window.clearTimeout(timeout)
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="panel rounded-[1.8rem] p-6 sm:p-7">
          <SectionHeading
            kicker="Contact"
            title="Let’s build your next project."
            copy="Share the idea, the audience and the feeling you want. Freelance work can start on WhatsApp or the form."
            icon={Mail}
          />
          <div className="flex flex-col items-start gap-3">
            {whatsapp ? (
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hi Jyoti, I saw your portfolio and want to discuss a project.')}`}
                target="_blank"
                rel="noreferrer"
                className="icon-btn rounded-full border border-emerald-300/30 bg-emerald-400/10 px-5 py-3 text-sm text-emerald-100"
              >
                <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            ) : null}
            <a href={`mailto:${SITE.freelanceEmail}`} className="icon-btn max-w-full text-[var(--color-gold-soft)]">
              <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
              <span className="break-all">{SITE.freelanceEmail}</span>
            </a>
            <a href={`mailto:${SITE.email}`} className="icon-btn max-w-full text-sm text-[var(--color-mist)]">
              <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
              <span className="break-all">{SITE.email}</span>
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="icon-btn text-sm text-[var(--color-mist)]">
              <Phone size={16} strokeWidth={1.8} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
          <div className="mt-6">
            <SocialReach />
          </div>
          <a href={SITE.socials.github} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-[var(--color-cream)] underline decoration-[var(--color-gold)]/50 underline-offset-4">
            GitHub
          </a>
          <div className="mt-6">
            <ResumeButton className="inline-flex items-center rounded-full border border-[var(--color-gold)]/30 px-5 py-3 text-sm text-[var(--color-gold-soft)]" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="panel relative rounded-[1.8rem] p-6" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm">
              Name
              <input
                name="name"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                className="rounded-2xl border border-white/10 bg-[#1c1310] px-4 py-3 outline-none focus:border-[var(--color-gold)]/50"
                autoComplete="name"
              />
              {errors.name ? <span className="text-xs text-rose-300">{errors.name}</span> : null}
            </label>
            <label className="grid gap-2 text-sm">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                className="rounded-2xl border border-white/10 bg-[#1c1310] px-4 py-3 outline-none focus:border-[var(--color-gold)]/50"
                autoComplete="email"
              />
              {errors.email ? <span className="text-xs text-rose-300">{errors.email}</span> : null}
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm">
            Subject
            <input
              name="subject"
              value={form.subject}
              onChange={(event) => setForm((current) => ({ ...current, subject: event.target.value }))}
              className="rounded-2xl border border-white/10 bg-[#1c1310] px-4 py-3 outline-none focus:border-[var(--color-gold)]/50"
            />
            {errors.subject ? <span className="text-xs text-rose-300">{errors.subject}</span> : null}
          </label>
          <label className="mt-4 grid gap-2 text-sm">
            Message
            <textarea
              name="message"
              rows={6}
              value={form.message}
              onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
              className="rounded-2xl border border-white/10 bg-[#1c1310] px-4 py-3 outline-none focus:border-[var(--color-gold)]/50"
            />
            {errors.message ? <span className="text-xs text-rose-300">{errors.message}</span> : null}
          </label>
          <input
            type="text"
            name="_honey"
            value={honey}
            onChange={(event) => setHoney(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-gold icon-btn mt-5 rounded-full px-5 py-3 text-sm font-medium text-[#1a1408] disabled:opacity-60"
          >
            <Send size={16} strokeWidth={1.8} aria-hidden="true" />
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {feedback ? (
            <p className={`mt-4 text-sm ${status === 'success' ? 'text-emerald-300' : 'text-[var(--color-gold-soft)]'}`}>{feedback}</p>
          ) : null}
        </form>
      </div>
    </section>
  )
}
