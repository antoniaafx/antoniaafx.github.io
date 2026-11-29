import { useState } from 'react'
import { matchPath, Navigate, useLocation, useRoutes } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import About from './pages/About'
import { pageTransition } from './lib/motion'
import { isProjectVisible } from './data/projectVisibility'

const routes = [
  { path: '/', element: <Home /> },
  { path: '/projects', element: <Navigate to="/#work" replace /> },
  { path: '/projects/:slug', element: <CaseStudy /> },
  { path: '/about', element: <About /> },
  { path: '/resume', element: null },
  { path: '/contact', element: null },
]

function App() {
  const location = useLocation()
  // Match outside AnimatePresence so an exiting main keeps its own route tree.
  const pageContent = useRoutes(routes)
  const shouldReduceMotion = useReducedMotion()
  const [mountedPage, setMountedPage] = useState(null)
  // During an exit, the old main can outlive its route. Only use the main
  // that belongs to the current pathname for section tracking and scrolling.
  const page = mountedPage?.dataset.pathname === location.pathname ? mountedPage : null

  // The standalone Resume and Contact pages were both removed — their
  // content lives in AboutContact (id="contact"), which About.jsx still
  // renders (that page is preserved, just hidden from primary navigation)
  // and which Home.jsx also renders as its own Contact section — the
  // homepage's primary contact destination now. Redirected here, before
  // the animated route tree below, rather than as a normal
  // <Route element={<Navigate .../>}> entry: that would still mount and
  // key into AnimatePresence for a "page" that never renders anything,
  // playing a full exit/enter transition cycle for a blank flash before
  // landing on Home. This redirects instantly instead.
  if (location.pathname === '/resume' || location.pathname === '/contact') {
    return <Navigate to="/#contact" replace />
  }

  const projectRoute = matchPath('/projects/:slug', location.pathname)
  if (projectRoute && !isProjectVisible(projectRoute.params.slug)) {
    return <Navigate to="/#work" replace />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop page={page} />
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50 focus-visible:rounded-control focus-visible:bg-ink focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-paper"
      >
        Skip to content
      </a>
      <Navbar homePage={location.pathname === '/' ? page : null} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          ref={setMountedPage}
          id="main-content"
          key={location.pathname}
          data-pathname={location.pathname}
          className="flex-1"
          initial={shouldReduceMotion ? false : 'initial'}
          animate="animate"
          exit={shouldReduceMotion ? undefined : 'exit'}
          variants={pageTransition.variants}
          transition={pageTransition.transition}
        >
          {pageContent}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default App
