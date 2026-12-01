import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'

const LINKS = [
  { id: 'home', label: 'Home', to: '/#home' },
  { id: 'about', label: 'About Us', to: '/#about' },
  { id: 'feedback', label: 'Feedback', to: '/#feedback' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  // Close the mobile menu when the page changes
  useEffect(() => setOpen(false), [pathname])

  // Shadow once the page is scrolled + highlight the current section
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      if (pathname !== '/') {
        setActive('')
        return
      }
      const y = window.scrollY + 160
      let current = 'home'
      for (const id of ['about', 'feedback']) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/#home" className="brand" aria-label="NuPippo home">
          <Logo size={46} />
          <span className="brand-name">NuPippo</span>
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  to={l.to}
                  className={active === l.id ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/get-app" className="btn btn-sun btn-small">
            Get App
          </Link>
          <button
            className={`burger ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
