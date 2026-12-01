import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { SITE } from '../config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo size={52} />
          <div>
            <strong className="brand-name">{SITE.appName}</strong>
            <p>{SITE.tagline}</p>
          </div>
        </div>

        <ul className="footer-links">
          <li><Link to="/#home">Home</Link></li>
          <li><Link to="/#about">About Us</Link></li>
          <li><Link to="/#feedback">Feedback</Link></li>
          <li><Link to="/get-app">Get App</Link></li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} {SITE.company} All rights reserved.
          <br />
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
    </footer>
  )
}
