import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CONTACT_EMAIL } from '../config'

const SUBJECT = 'Hello GameVault'

const enc = encodeURIComponent
const OPTIONS = [
  { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(CONTACT_EMAIL)}&su=${enc(SUBJECT)}` },
  {
    label: 'Outlook',
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${enc(CONTACT_EMAIL)}&subject=${enc(SUBJECT)}`,
  },
  { label: 'Yahoo Mail', href: `https://compose.mail.yahoo.com/?to=${enc(CONTACT_EMAIL)}&subject=${enc(SUBJECT)}` },
]

type Props = {
  children: ReactNode
  className?: string
  /** Which side of the link the menu lines up with, and whether it opens above or below. */
  placement?: 'below-start' | 'above-end'
}

/**
 * "Email us" link that opens a small menu: the visitor's default email app
 * (mailto), Gmail / Outlook / Yahoo in the browser, or copy the address.
 * A bare mailto link does nothing for people who use webmail and have no
 * email app set up, which is most desktop visitors.
 */
export default function EmailMenu({ children, className = '', placement = 'below-start' }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      window.prompt('Copy our email address:', CONTACT_EMAIL)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <span ref={root} className={`email-menu ${className}`}>
      <button
        type="button"
        className="email-menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {children}
      </button>
      {open && (
        <span className={`email-menu-pop email-menu-${placement}`} role="menu">
          <span className="email-menu-address">{CONTACT_EMAIL}</span>
          <a role="menuitem" href={`mailto:${CONTACT_EMAIL}?subject=${enc(SUBJECT)}`} onClick={() => setOpen(false)}>
            Open email app
          </a>
          {OPTIONS.map((o) => (
            <a
              key={o.label}
              role="menuitem"
              href={o.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              {o.label}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={copy}>
            {copied ? 'Copied!' : 'Copy address'}
          </button>
        </span>
      )}
    </span>
  )
}
