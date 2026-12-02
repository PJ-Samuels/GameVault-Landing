import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const matches = useMatches()
  const { pathname, hash, key } = useLocation()
  const title = (matches.at(-1)?.handle as { title?: string } | undefined)?.title

  useEffect(() => {
    document.title = title ? `${title} | GameVault` : 'GameVault'
  }, [title])

  // Links like /#download or /#about: scroll to the section once the page has rendered.
  // `key` changes on every click, so clicking the same link twice still scrolls.
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  return (
    // .site is a size container: every "cqw" in styles.css is 1% of the page width
    // excluding the scrollbar, the same unit Wix Studio lays the page out in.
    <div className="site">
      <Header />
      <main>
        <Outlet />
      </main>
      {/* Keyed by page so the footer's slide-in plays again on every page, like Wix. */}
      <Footer key={pathname} />
      <ScrollRestoration />
    </div>
  )
}
