import type { ReactNode } from 'react'
import { CONTACT_EMAIL } from '../config'
import EmailMenu from './EmailMenu'
import { TM } from './TM'

export type PolicySection = {
  heading: string
  body: ReactNode
}

type Props = {
  title: string
  updated: string
  intro: ReactNode
  sections: PolicySection[]
  /** Shown in the closing contact box. */
  contactPrompt: string
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/^\d+\.\s*/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/**
 * Legal page layout: big title, then a card with the document and an
 * "On this page" index that stays in view on desktop.
 */
export default function PolicyPage({ title, updated, intro, sections, contactPrompt }: Props) {
  return (
    <section className="policy">
      <h1 className="policy-title">{title}</h1>
      <div className="policy-card">
        <article className="policy-body">
          <p className="policy-updated">Last updated: {updated}</p>
          <div className="policy-intro">{intro}</div>

          {sections.map((s, i) => (
            <section key={s.heading} id={slug(s.heading)} className="policy-section">
              <h2>
                <span className="policy-num">{String(i + 1).padStart(2, '0')}</span>
                {s.heading}
              </h2>
              {s.body}
            </section>
          ))}

          <div className="policy-contact" id="contact">
            <h2>Contact us</h2>
            <p>{contactPrompt}</p>
            <p>
              <strong>GameVault<TM /></strong>
              <br />
              Email: <EmailMenu>{CONTACT_EMAIL}</EmailMenu>
            </p>
          </div>
        </article>

        <nav className="policy-toc" aria-label="On this page">
          <p>On this page</p>
          <ol>
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slug(s.heading)}`}>{s.heading}</a>
              </li>
            ))}
            <li>
              <a href="#contact">Contact us</a>
            </li>
          </ol>
        </nav>
      </div>
    </section>
  )
}
