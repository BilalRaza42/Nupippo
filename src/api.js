import { FEEDBACK_API_URL } from './config.js'

// Sends the feedback form data. Replace/extend this when your API is ready.
export async function submitFeedback(data) {
  if (!FEEDBACK_API_URL) {
    // No API yet – simulate a short network delay so the UI can be tested.
    await new Promise((resolve) => setTimeout(resolve, 900))
    console.log('Feedback (not sent anywhere yet):', data)
    return { ok: true }
  }

  const res = await fetch(FEEDBACK_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Request failed')
  return res.json().catch(() => ({ ok: true }))
}
