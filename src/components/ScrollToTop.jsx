import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

function getAnchorTop(target) {
  // Use layout offsets so the page and section entrance translations
  // cannot move the final anchor position under the sticky navbar.
  let top = 0
  for (let element = target; element; element = element.offsetParent) {
    top += element.offsetTop
  }
  return top - parseFloat(getComputedStyle(target).scrollMarginTop)
}

function ScrollToTop({ page }) {
  const { hash, key } = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const lastNavigation = useRef(null)

  useLayoutEffect(() => {
    // The browser can restore a stale position while the old route exits.
    // Restore each navigation once its own page is available instead.
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])

  useLayoutEffect(() => {
    if (!page) return

    const previous = lastNavigation.current
    if (previous?.page === page && previous.key === key) return
    // A repeated link can have the same hash but a new navigation key.
    const samePage = previous?.page === page
    lastNavigation.current = { page, key }

    if (hash) {
      const selector = `#${CSS.escape(hash.slice(1))}`
      const target = page.matches(selector) ? page : page.querySelector(selector)
      if (!target) return

      target.focus({ preventScroll: true })
      window.scrollTo({
        top: getAnchorTop(target),
        left: 0,
        behavior: samePage && !shouldReduceMotion ? 'smooth' : 'instant',
      })
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [page, hash, key, shouldReduceMotion])

  return null
}

export default ScrollToTop
