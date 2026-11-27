import { Link } from 'react-router-dom'
import Container from '../Container'

function BackToWorkLink() {
  return (
    // Match Navbar's h-16 plus its bottom border, below its menu layer.
    <div className="pointer-events-none sticky top-[calc(var(--spacing)*16_+_1px)] z-30 h-14 pt-3">
      <Container>
        <Link
          to="/#work"
          className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-paper px-3 type-button-sm text-ink-muted shadow-soft hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          Back to work
        </Link>
      </Container>
    </div>
  )
}

export default BackToWorkLink
