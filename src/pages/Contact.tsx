import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT_EMAIL, CONTACT_FORM_ENDPOINT, INSTAGRAM_URL } from '../config'
import DiscordRequest, { DiscordIcon } from '../components/DiscordRequest'
import EmailMenu from '../components/EmailMenu'
import Reveal from '../components/Reveal'
import { TM } from '../components/TM'

const TOPICS = ['General question', 'Help with the app', 'Account or data', 'Feedback or idea', 'Press or partnership']

type Status = 'idle' | 'sending' | 'sent' | 'error'

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)
const HelpIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" />
  </svg>
)

/**
 * Contact page: a message form plus the other ways to reach the team.
 *
 * Messages go to CONTACT_FORM_ENDPOINT (a form service such as Formspree) when
 * one is set. Without one, sending opens the visitor's email app with the
 * message filled in, addressed to CONTACT_EMAIL.
 */
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    if (!CONTACT_FORM_ENDPOINT) {
      const body = `${data.message}\n\n${data.name}\n${data.email}`
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `${data.topic}: GameVault website`,
      )}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `${data.topic}: GameVault website`, ...data }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="policy contact">
      <h1 className="policy-title">Contact Us</h1>
      <div className="policy-card contact-card">
        <Reveal className="contact-main" from="left">
          <p className="contact-lead">
            Questions, ideas or just want to say hi? Send us a message and we'll get back to you,
            usually within 2 business days.
          </p>

          {status === 'sent' ? (
            <div className="contact-done" role="status">
              <h2>Thanks for reaching out!</h2>
              <p>
                {CONTACT_FORM_ENDPOINT
                  ? "We got your message and we'll reply to the email you gave us."
                  : 'Your email app should open with your message filled in. Hit send and we’ll get back to you.'}
              </p>
              <button type="button" className="btn-discord-submit" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="discord-form contact-form" onSubmit={submit}>
              <div className="contact-row">
                <label>
                  <span>Name</span>
                  <input name="name" required autoComplete="name" placeholder="Your name" />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
                </label>
              </div>
              <label>
                <span>Topic</span>
                <select name="topic" defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows={6} required placeholder="How can we help?" />
              </label>
              {status === 'error' && (
                <p className="discord-error" role="alert">
                  Something went wrong. Please try again, or email us at {CONTACT_EMAIL}.
                </p>
              )}
              <button type="submit" className="btn-discord-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </Reveal>

        <Reveal as="aside" className="contact-ways" from="right" aria-label="Other ways to reach us">
          <p className="contact-ways-heading">Other ways to reach us</p>

          <div className="contact-way">
            <span className="contact-way-icon"><MailIcon /></span>
            <div>
              <h3>Email</h3>
              <EmailMenu>{CONTACT_EMAIL}</EmailMenu>
            </div>
          </div>

          <div className="contact-way">
            <span className="contact-way-icon"><DiscordIcon /></span>
            <div>
              <h3>Discord</h3>
              <p>Our community server is invite-only for now.</p>
              <DiscordRequest variant="link" label="Request an invite →" className="contact-way-link" />
            </div>
          </div>

          <div className="contact-way">
            <span className="contact-way-icon"><InstagramIcon /></span>
            <div>
              <h3>Instagram</h3>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                @gamevault.app
              </a>
            </div>
          </div>

          <div className="contact-way">
            <span className="contact-way-icon"><HelpIcon /></span>
            <div>
              <h3>Need help with the app?</h3>
              <p>
                Check <Link to="/support">Support</Link> for account, data and safety answers on
                GameVault<TM />.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
