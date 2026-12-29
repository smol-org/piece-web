import { useEffect, useState } from 'react'

// Pages live at #/<slug>. Other hashes (a demo's own "#" links) leave the page alone.
function readRoute() {
  return window.location.hash.startsWith('#/') ? decodeURIComponent(window.location.hash.slice(2)) : null
}

export function routeHref(slug: string) {
  return `#/${slug}`
}

export function useHashRoute() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onChange = () => {
      const next = readRoute()
      if (next !== null) setRoute(next)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
