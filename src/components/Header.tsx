import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { DOWNLOAD_ANCHOR, asset } from '../config'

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
        <span>GameVault</span>
      </Link>
      <Link to={DOWNLOAD_ANCHOR} className="btn-waitlist reveal-fade-load">
        Download Now
      </Link>
    </header>
  )
}
