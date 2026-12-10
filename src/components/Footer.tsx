import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { INSTAGRAM_URL } from '../config'
import EmailMenu from './EmailMenu'
import DiscordRequest from './DiscordRequest'
import { TM } from './TM'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Reveal className="footer-about" from="left">
        <h2>GameVault<TM /></h2>
        <p>
          Track, rate and share every game you play, from console and PC to mobile, daily puzzles
          and board games, and see what your friends are playing.
        </p>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-menu" from="left" delay={120} aria-label="Menu">
        <p className="footer-heading">Menu</p>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/support">Support</Link>
          <Link to="/patch-notes">Patch Notes</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-policy" from="left" delay={240}>
        <p className="footer-heading">Policy</p>
        <div className="footer-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          <Link to="/delete-account">Delete Account</Link>
        </div>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-social" from="left" delay={360}>
        <p className="footer-heading">Social</p>
        <div className="footer-links">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <DiscordRequest variant="link" />
          <EmailMenu placement="above-end">Email us</EmailMenu>
        </div>
      </Reveal>

      <Reveal className="footer-copy" from="left" delay={480}>
        <p>© 2026 by GameVault<TM /></p>
      </Reveal>
    </footer>
  )
}
