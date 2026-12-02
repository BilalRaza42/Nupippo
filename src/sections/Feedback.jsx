import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { submitFeedback } from '../api.js'

const FACES = [
  { value: 1, emoji: '😞', label: 'Not happy' },
  { value: 2, emoji: '🙁', label: 'Could be better' },
  { value: 3, emoji: '😐', label: 'Okay' },
  { value: 4, emoji: '🙂', label: 'Good' },
  { value: 5, emoji: '🤩', label: 'Love it' },
]

const EMPTY = { name: '', email: '', role: 'Parent', rating: 0, message: '' }

export default function Feedback() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.message.trim().length < 3) {
      setError('Please write a short message so we know what you think.')
      return
    }
    setError('')
    setStatus('sending')
    try {
      await submitFeedback(form)
      setStatus('done')
      setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="feedback" className="section feedback">
      <div className="container feedback-grid">
        <Reveal className="feedback-intro">
          <h2>We’d love to hear from you</h2>
          <p>
            Tell us what your little one enjoys, or how we can make NuPippo even better.
            Every message is read with a smile.
          </p>
          <div className="feedback-emojis" aria-hidden="true">
            <span>🌟</span><span>💬</span><span>🧡</span>
          </div>
        </Reveal>

        <Reveal delay={120} className="form-card">
          {status === 'done' ? (
            <div className="form-success" role="status">
              <span className="success-emoji">🎉</span>
              <h3>Thank you!</h3>
              <p>Your feedback means a lot to us.</p>
              <button className="btn btn-primary" onClick={() => setStatus('idle')}>Send another</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="field-row">
                <label className="field">
                  <span>Your name</span>
                  <input type="text" value={form.name} onChange={update('name')} placeholder="Enter your name" autoComplete="name" />
                </label>
                <label className="field">
                  <span>Email</span>
                  <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" />
                </label>
              </div>

              <label className="field">
                <span>I am a</span>
                <select value={form.role} onChange={update('role')}>
                  <option>Parent</option>
                  <option>Teacher</option>
                  <option>Other</option>
                </select>
              </label>

              {/* <div className="field">
                <span>How do you like NuPippo?</span>
                <div className="faces" role="radiogroup" aria-label="Rating">
                  {FACES.map((f) => (
                    <button
                      type="button"
                      key={f.value}
                      role="radio"
                      aria-checked={form.rating === f.value}
                      aria-label={f.label}
                      title={f.label}
                      className={`face ${form.rating === f.value ? 'selected' : ''}`}
                      onClick={() => setForm({ ...form, rating: f.value })}
                    >
                      {f.emoji}
                    </button>
                  ))}
                </div>
              </div> */}

              <label className="field">
                <span>Your message</span>
                <textarea rows="5" value={form.message} onChange={update('message')} placeholder="Write your feedback here…" />
              </label>

              {error && <p className="form-error" role="alert">{error}</p>}
              {status === 'error' && (
                <p className="form-error" role="alert">Something went wrong while sending. Please try again.</p>
              )}

              <button type="submit" className="btn btn-primary btn-full" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send feedback'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
