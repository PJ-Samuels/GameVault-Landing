import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { DOWNLOAD_ANCHOR, INSTAGRAM_URL, asset } from '../config'
import DiscordRequest from './DiscordRequest'
import { TM } from './TM'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)

/** Opens in a new tab; with no URL yet it renders as an inert placeholder. */
const social = (url: string) =>
  url ? { href: url, target: '_blank', rel: 'noreferrer' } : { 'aria-disabled': true }

// Page tabs in the header, for switching pages from anywhere on the site
const TABS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/patch-notes', label: 'Patch Notes' },
  { to: '/support', label: 'Support' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  // Once the page scrolls, the header gets a dark backdrop so it never sits
  // unreadably on top of text (most noticeable on the long policy pages).
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Link to="/" className="brand reveal-fade-load">
        <img src={asset('/media/icon-round.png')} alt="" />
        <span>GameVault<TM /></span>
      </Link>
      <nav className="header-tabs reveal-fade-load" aria-label="Pages">
        {TABS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `header-tab ${isActive ? 'is-active' : ''}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions reveal-fade-load">
        <a className="btn-social" {...social(INSTAGRAM_URL)} aria-label="GameVault on Instagram">
          <InstagramIcon />
        </a>
        <DiscordRequest />
        <Link to={DOWNLOAD_ANCHOR} className="btn-waitlist">
          Download Now
        </Link>
      </div>
    </header>
  )
}
