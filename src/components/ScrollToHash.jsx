import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Smooth-scrolls to #sections, or back to the top when changing pages.
export default function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    const id = location.hash.replace('#', '')
    if (!id || id === 'home') {
      window.scrollTo({ top: 0, behavior: location.pathname === '/' && id ? 'smooth' : 'auto' })
      return
    }
    const timer = setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return () => clearTimeout(timer)
  }, [location])

  return null
}
