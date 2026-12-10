import { useRef, useState, type FormEvent } from 'react'
import { CONTACT_EMAIL, DISCORD_REQUEST_ENDPOINT } from '../config'
import { TM } from './TM'

export const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path
      fillRule="evenodd"
      d="M19.6 5.2A17 17 0 0 0 15.3 4l-.5 1a15.6 15.6 0 0 0-5.6 0l-.5-1a17 17 0 0 0-4.3 1.3C1.7 9.4 1 13.5 1.4 17.5a17 17 0 0 0 5.2 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12.2 12.2 0 0 0 11.2 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.2-2.6c.5-4.6-.8-8.7-3-12.3ZM8.5 15c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1Z"
    />
  </svg>
)

type Status = 'idle' | 'sending' | 'sent' | 'error'

/**
 * Discord icon button that opens a "request to join" popup.
 *
 * The request is sent to DISCORD_REQUEST_ENDPOINT (a form service such as
 * Formspree) when one is set. Without one, submitting opens the visitor's email
 * app with the request filled in, addressed to CONTACT_EMAIL.
 */
export default function DiscordRequest({
  className = '',
  variant = 'icon',
  label = 'Discord',
}: {
  className?: string
  /** Text for the 'link' variant. */
  label?: string
  /** 'icon': round icon button (header). 'link': plain "Discord" text link (footer). */
  variant?: 'icon' | 'link'
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState<Status>('idle')

  const open = () => {
    setStatus('idle')
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    if (!DISCORD_REQUEST_ENDPOINT) {
      const body = [
        `Discord username: ${data.discord}`,
        `Email: ${data.email}`,
        data.platforms && `Where I play: ${data.platforms}`,
        data.message && `\n${data.message}`,
      ]
        .filter(Boolean)
        .join('\n')
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        'Discord join request',
      )}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(DISCORD_REQUEST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'Discord join request', ...data }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      {variant === 'link' ? (
        <button type="button" className={`footer-link-btn ${className}`} onClick={open} aria-haspopup="dialog">
          {label}
        </button>
      ) : (
        <button
          type="button"
          className={`btn-social ${className}`}
          onClick={open}
          aria-haspopup="dialog"
          aria-label="Request to join the GameVault Discord"
        >
          <DiscordIcon />
        </button>
      )}

      <dialog
        ref={dialog}
        className="discord-dialog"
        aria-labelledby="discord-dialog-title"
        // Clicking the dimmed backdrop (outside the panel) closes the popup
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="discord-panel">
          <button type="button" className="discord-close" onClick={close} aria-label="Close">
            ×
          </button>
          <span className="discord-badge">
            <DiscordIcon />
          </span>

          {status === 'sent' ? (
            <div className="discord-done">
              <h2 id="discord-dialog-title">Request received!</h2>
              <p>
                {DISCORD_REQUEST_ENDPOINT
                  ? "Thanks for your interest. We'll send your invite to the email you gave us."
                  : 'Your email app should open with your request filled in. Hit send and we’ll get you an invite.'}
              </p>
              <button type="button" className="btn-discord-submit" onClick={close}>
                Done
              </button>
            </div>
          ) : (
            <>
              <h2 id="discord-dialog-title">Join the GameVault<TM /> Discord</h2>
              <p className="discord-lead">
                Our community server is invite-only while we're in early access. Request a spot and
                we'll send you an invite.
              </p>
              <form className="discord-form" onSubmit={submit}>
                <label>
                  <span>Discord username</span>
                  <input name="discord" required autoComplete="off" placeholder="e.g. vaultplayer" />
                </label>
                <label>
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  <span>
                    Where do you play? <em>(optional)</em>
                  </span>
                  <input name="platforms" placeholder="PC, PS5, Switch, mobile, board games…" />
                </label>
                <label>
                  <span>
                    Anything else? <em>(optional)</em>
                  </span>
                  <textarea name="message" rows={3} />
                </label>
                {status === 'error' && (
                  <p className="discord-error" role="alert">
                    Something went wrong. Please try again, or email us at {CONTACT_EMAIL}.
                  </p>
                )}
                <button type="submit" className="btn-discord-submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Request to join'}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
