import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import PhoneFrame from '../components/PhoneFrame.jsx'
import PlayStoreButton from '../components/PlayStoreButton.jsx'
import Star from '../components/Star.jsx'
import { SCREENSHOTS, SITE } from '../config.js'

const STEPS = [
  { icon: '📱', title: 'Open Google Play', text: 'Tap the button above on your Android phone or tablet.' },
  { icon: '👆', title: 'Tap Install', text: 'NuPippo will download to your device in a moment.' },
  { icon: '🎉', title: 'Start playing', text: 'Open the app and let your little one explore!' },
]

export default function GetApp() {
  return (
    <main className="getapp">
      <section className="getapp-hero">
        <div className="container getapp-grid">
          <div className="getapp-text">
            <p className="hero-chip">🤖 Available on Android</p>
            <h1>Get {SITE.appName} on your phone</h1>
            <p className="hero-lead">
              Download the app from Google Play and give your toddler a happy place to learn and play.
            </p>
            <PlayStoreButton large />
            <p className="android-note">Currently available for Android devices only.</p>
            <Link to="/#home" className="back-link">← Back to home</Link>
          </div>

          <div className="getapp-art" aria-hidden="true">
            <PhoneFrame src={SCREENSHOTS[0]?.src} className="phone-hero" />
            <Star className="star-1" />
            <Star className="star-2" />
          </div>
        </div>
      </section>

      {/* <section className="section steps">
        <div className="container">
          <Reveal className="section-head">
            <h2>Install in 3 easy steps</h2>
          </Reveal>
          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 100} className="step-card">
                <span className="step-number">{i + 1}</span>
                <span className="feature-icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="section shots">
        <div className="container">
          <Reveal className="section-head">
            <h2>A peek inside</h2>
            <p>See how NuPippo looks on your phone.</p>
          </Reveal>
          <div className="shots-grid">
            {SCREENSHOTS.map((s, i) => (
              <Reveal key={s.caption} delay={i * 100} className="shot">
                <PhoneFrame src={s.src} alt={s.caption} />
                <p>{s.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}
    </main>
  )
}
