import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { CONTACT_EMAIL, INSTAGRAM_URL } from '../config'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Reveal className="footer-about" from="left">
        <h2>GameVault</h2>
        {/* Wix placeholder copy, kept 1:1 with the prototype; replace with a real blurb. */}
        <p>
          This is a paragraph. Click to edit and add your own text. Add any information you want to
          share with users. Change the font, size or scale to get the look you want.
        </p>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-menu" from="left" delay={120} aria-label="Menu">
        <p className="footer-heading">Menu</p>
        <div className="footer-links">
          <Link to="/about">About</Link>
        </div>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-policy" from="left" delay={240}>
        <p className="footer-heading">Policy</p>
        <div className="footer-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Term &amp; Conditions</Link>
          <Link to="/cookie-policy">Cookie Policy</Link>
        </div>
      </Reveal>

      <Reveal as="nav" className="footer-col footer-social" from="left" delay={360}>
        <p className="footer-heading">Social</p>
        <div className="footer-links">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Email us</a>
        </div>
      </Reveal>

      <Reveal className="footer-copy" from="left" delay={480}>
        <p>© 2026 by GameVault™</p>
      </Reveal>
    </footer>
  )
}
