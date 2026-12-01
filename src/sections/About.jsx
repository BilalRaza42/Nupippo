import Reveal from '../components/Reveal.jsx'
import Wave from '../components/Wave.jsx'
import { ABOUT } from '../config.js'

export default function About() {
  return (
    <>
      <div className="wave-wrap"><Wave fill="#1767D6" /></div>
      <section id="about" className="about">
        <div className="container about-grid">
          <Reveal className="about-text">
            <h2>About Us</h2>
            <h3>{ABOUT.heading}</h3>
            <p>{ABOUT.text}</p>
          </Reveal>

          <div className="about-panels">
            <Reveal delay={120} className="panel panel-kids">
              <h4>🎈 For little ones</h4>
              <ul>{ABOUT.forKids.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
            <Reveal delay={240} className="panel panel-parents">
              <h4>💛 For parents</h4>
              <ul>{ABOUT.forParents.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>
      <div className="wave-wrap"><Wave fill="#1767D6" flip /></div>
    </>
  )
}
