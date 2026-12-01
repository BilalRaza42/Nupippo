import Reveal from '../components/Reveal.jsx'
import { FEATURES } from '../config.js'

export default function Features() {
  return (
    <section id="features" className="section features">
      <div className="container">
        <Reveal className="section-head">
          <h2>Lots to play, lots to learn</h2>
          <p>Simple activities that grow with your little one.</p>
        </Reveal>

        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 70} className={`feature-card tone-${f.tone}`}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
