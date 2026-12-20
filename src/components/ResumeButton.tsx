import { Download } from 'lucide-react'
import { useState } from 'react'
import { SITE } from '../data/site'
import { useResume } from '../hooks/useResume'

type ResumeButtonProps = {
  className?: string
}

export function ResumeButton({ className = '' }: ResumeButtonProps) {
  const available = useResume()
  const [notice, setNotice] = useState('')

  const onClick = () => {
    if (available) {
      const link = document.createElement('a')
      link.href = SITE.resumePath
      link.download = 'Jyoti-Agarwal-Resume.pdf'
      link.click()
      return
    }

    setNotice('The resume file could not be opened. Please email me and I will send it.')
  }

  return (
    <div className="inline-flex flex-col gap-2">
      <button type="button" onClick={onClick} className={`icon-btn ${className}`} data-cursor="hover">
        <Download size={16} strokeWidth={1.8} aria-hidden="true" />
        Download Resume
      </button>
      {notice ? <p className="max-w-xs text-xs text-[var(--color-gold-soft)]">{notice}</p> : null}
    </div>
  )
}
