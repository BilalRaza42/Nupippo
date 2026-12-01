import { Link } from 'react-router-dom'
import logo from '../assets/logo.jpeg'
import Star from '../components/Star.jsx'
import { SITE } from '../config.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-chip">🧸 A learning app for toddlers</p>
          <h1>{SITE.tagline}</h1>
          <p className="hero-lead">{SITE.intro}</p>

          <div className="hero-buttons">
            <Link to="/get-app" className="btn btn-primary">Get the App</Link>
            <a href="#features" className="btn btn-outline"
               onClick={(e) => { e.preventDefault(); document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) }}>
              See what’s inside
            </a>
          </div>

          <ul className="hero-points">
            <li>👶 Made for toddlers</li>
            <li>👨‍👩‍👧 Easy for parents</li>
            <li>🌈 Colorful &amp; calm</li>
          </ul>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="logo-card">
            <img src={logo} alt="" />
          </div>
          <span className="block block-a">A</span>
          <span className="block block-b">B</span>
          <span className="block block-c">C</span>
          <Star className="star-1" />
          <Star className="star-2" />
          <Star className="star-3" />
        </div>
      </div>
    </section>
  )
}
