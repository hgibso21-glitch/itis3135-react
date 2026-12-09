function SiteFooter() {
  const currentPage = encodeURIComponent(window.location.href)

  return (
    <footer>
      <nav className="footer-links" aria-label="Profile and site links">
        <p>
          <a href="https://webpages.charlotte.edu/hgibso21/">CLT Web</a>{' | '}
          <a href="https://github.com/hgibso21-glitch">GitHub</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/">GitHub.io</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/itis3135/">ITIS3135</a>{' | '}
          <a href="https://www.freecodecamp.org/hgibso21">freeCodeCamp</a>{' | '}
          <a href="https://www.codecademy.com/profiles/hgibso21">Codecademy</a>{' | '}
          <a href="https://www.linkedin.com/in/haylee-gibson-977823389/">LinkedIn</a>
        </p>
      </nav>
      <p className="copyright">
        <em>
          Designed by <a href="https://hgibso21-glitch.github.io/itis3135/gibby-designs.domain/index.html">Gibby Designs</a> ©2026 | Certified in{' '}
          <a href="https://www.freecodecamp.org/hgibso21">Responsive Web Design</a>
        </em>
      </p>
      <nav className="validation-links" aria-label="Validation links">
        <a href={`https://validator.w3.org/nu/?doc=${currentPage}`}>Validate HTML</a>
        <a href={`https://jigsaw.w3.org/css-validator/validator?uri=${currentPage}`}>Validate CSS</a>
      </nav>
    </footer>
  )
}

export default SiteFooter
