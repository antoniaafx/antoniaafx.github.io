import Container from './Container'

function Footer() {
  return (
    <footer className="border-t border-line bg-paper-muted">
      <Container>
        <div className="flex h-16 items-center justify-between type-metadata-value">
          <p>&copy; {new Date().getFullYear()} Antonia</p>
          <p>UX/UI Designer</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
