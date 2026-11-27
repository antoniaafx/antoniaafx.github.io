import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Container from './Container'
import { EASE } from '../lib/motion'

// The portfolio is now a one-page homepage (Hero → Work → About →
// Contact) with case studies as separate pages — Home/Projects/About as
// standalone nav destinations are gone. `/projects` and `/about` still
// exist as real routes (src/pages/Projects.jsx, src/pages/About.jsx,
// still mounted in App.jsx), just no longer linked from primary nav.
// Every link here always targets a `/#id` on the homepage, from any
// route, per its own comment below.
const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const desktopLinkClasses = (isActive) =>
  `inline-block py-2 type-navigation transition-colors ${isActive ? 'text-ink' : 'hover:text-ink'}`

// Left-edge accent bar marks the active item (a colored index-tab flag,
// not an underline) — `border-transparent` on every other state so the
// border-width itself never changes and nothing shifts horizontally when
// the active section changes. Hover gets a quieter neutral edge in the same
// gutter, distinct from the solid accent used for "you are here".
// py-3 (up from py-2.5) brings the tap target from 44px to 48px — text
// size/line-height are untouched, only the padding grew, so this is a
// larger hit area with no visual size change to the label itself.
const mobileLinkClasses = (isActive) =>
  `block border-l-2 py-3 pl-5 type-navigation transition-colors ${
    isActive ? 'border-accent text-ink' : 'border-transparent hover:border-line hover:text-ink'
  }`

// Recheck the current section positions together so the active link also
// updates when scrolling back to a section that was already in view.
function useActiveSection(enabled) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined

    let frame = null

    function updateActiveSection() {
      frame = null
      const scrollBottom = window.scrollY + window.innerHeight
      const pageHeight = document.documentElement.scrollHeight
      const atPageEnd = window.scrollY > 0 && scrollBottom >= pageHeight - 2
      let next = null

      for (const { id } of NAV_LINKS) {
        const section = document.getElementById(id)
        if (section && (section.getBoundingClientRect().top <= 96 || (id === 'contact' && atPageEnd))) {
          next = id
        }
      }

      setActive(next)
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [enabled])

  return active
}

function Navbar() {
  const { pathname } = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome)
  const desktopNavRef = useRef(null)
  const underlineRef = useRef(null)

  useLayoutEffect(() => {
    const desktopNav = desktopNavRef.current
    const underline = underlineRef.current

    function positionUnderline() {
      const activeLink = desktopNav.querySelector('[aria-current="true"]')
      if (!activeLink || !activeLink.offsetWidth) {
        underline.style.opacity = '0'
        return
      }

      underline.style.transform = `translateX(${activeLink.offsetLeft}px)`
      underline.style.width = `${activeLink.offsetWidth}px`
      underline.style.opacity = '1'
    }

    positionUnderline()
    const resizeObserver = new ResizeObserver(positionUnderline)
    resizeObserver.observe(desktopNav)
    desktopNav.querySelectorAll('a').forEach((link) => resizeObserver.observe(link))
    return () => resizeObserver.disconnect()
  }, [activeSection, isHome])

  // Five items no longer fit a plain horizontal row below `sm` (measured:
  // zero margin left at ~420px, genuine overflow under ~375px) — below
  // `sm` this collapses to a toggleable list instead of shrinking further.
  // Closed directly from each mobile link's click (not derived from
  // pathname via an Effect or render-time adjustment) — doing it that way
  // raced with AnimatePresence's exit lifecycle and left the panel stuck
  // at opacity:0 while still occupying its full layout height.
  const closeMenu = () => setOpen(false)

  // Standard subscribe-to-an-external-event Effect (not the render-time
  // setState pattern above) — only fires setState from within a real
  // keydown callback, so it doesn't touch AnimatePresence's lifecycle.
  useEffect(() => {
    if (!open) return undefined
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  // Clicking the wordmark while already home should feel like "take me
  // back to the top," not a full navigation — Link's own default behavior
  // for a `to="/"` that matches the current location doesn't reliably
  // produce that (no location change to react to, so nothing re-runs).
  // Explicitly handled here instead; every other route still gets a real
  // navigation to "/" (ScrollToTop's normal instant-landing behavior for
  // a fresh page).
  function handleWordmarkClick(event) {
    if (!isHome) return
    event.preventDefault()
    window.scrollTo({ top: 0, left: 0, behavior: shouldReduceMotion ? 'instant' : 'smooth' })
  }

  return (
    // The mobile panel below is a sibling of <header>, not a child of it —
    // deliberately. <header> has `backdrop-blur` (backdrop-filter), and a
    // backdrop-filter ancestor establishes a new containing block for
    // `position: fixed` descendants, the same way `transform` does. With
    // the panel nested inside <header>, its "fixed" positioning was being
    // resolved against the header's own ~64px box instead of the
    // viewport — collapsing it to near-zero height and making it
    // invisible however state/animation and every other class computed
    // correctly. Moving it out from under the filtered ancestor is the
    // actual fix; nothing else about the header changes.
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <Container>
          <nav className="flex h-16 items-center justify-between" aria-label="Primary">
            {/* font-medium, not the h1/h2 default of font-bold/font-semibold
                — a deliberate identity element, not a heading; kept
                lighter so it doesn't compete with the hero headline it
                sits above. See the font-weight convention in index.css. */}
            <Link
              to="/"
              onClick={handleWordmarkClick}
              className="type-wordmark"
            >
              Antonia Afx
            </Link>

            <div ref={desktopNavRef} className="relative hidden sm:block">
              <ul className="flex items-center">
                {NAV_LINKS.map((link, index) => {
                  const isActive = isHome && activeSection === link.id
                  return (
                    <li key={link.id} className={index > 0 ? 'ml-6 border-l border-line pl-6' : ''}>
                      <Link to={`/#${link.id}`} className={desktopLinkClasses(isActive)} aria-current={isActive ? 'true' : undefined}>
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <span
                ref={underlineRef}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px left-0 h-px w-0 bg-accent opacity-0 transition-[transform,width,opacity] duration-300 motion-reduce:transition-none"
                style={{ transitionTimingFunction: `cubic-bezier(${EASE.join(', ')})` }}
              />
            </div>

            {/* Icon-only now that the panel below is a full-screen overlay
                rather than a text dropdown — "Menu"/"Close" as visible copy
                only made sense next to a small inline panel. The three bars
                morph into an X in place (translate + rotate on each bar,
                transform-only so nothing reflows) rather than swapping to a
                separate icon, so the toggle itself reads as one continuous
                object across the state change. */}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-50 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-control text-ink sm:hidden"
            >
              <span aria-hidden="true" className="relative block h-4 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE }}
                />
                <motion.span
                  className="absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current"
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.15, ease: EASE }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.25, ease: EASE }}
                />
              </span>
            </button>
          </nav>
        </Container>
      </header>

      {/* Full-screen panel, not a dropdown — fills every pixel below the
          sticky header (which stays put, with the toggle now reading as a
          close X) rather than a partial-height overlay. Slides in/out from
          the same edge as the toggle it opens from, transform-only (`x`)
          so the animation stays smooth without touching layout. A sibling
          of <header>, deliberately — see the comment above. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={shouldReduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper sm:hidden"
          >
            <Container>
              <ul className="flex flex-col pb-4 pt-4">
                {NAV_LINKS.map((link, index) => {
                  const isActive = isHome && activeSection === link.id
                  return (
                    <li key={link.id} className={index > 0 ? 'border-t border-line' : ''}>
                      <Link
                        to={`/#${link.id}`}
                        className={mobileLinkClasses(isActive)}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
