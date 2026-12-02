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

        {/* <ul className="footer-links">
          <li><Link to="/#home">Home</Link></li>
          <li><Link to="/#about">About Us</Link></li>
          <li><Link to="/#feedback">Feedback</Link></li>
          <li><Link to="/get-app">Get App</Link></li>
        </ul> */}

        <div className="footer-copy">
          <p className="footer-copy-line">
            © {new Date().getFullYear()} {SITE.company} 
          </p>
          <Link to="/privacy-policy" className="footer-privacy-link">
            Privacy Policy
          </Link>
          <a href={`mailto:${SITE.email}`} className="footer-email-link">
            {SITE.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
