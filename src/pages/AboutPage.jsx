import { siteAsset } from '../siteAssets.js'

function AboutPage() {
  return (
    <main>
      <h2>About</h2>
      <p>
        This site demonstrates my work in ITIS3135, Front-End Web Application Development, at UNC Charlotte. The course introduces front-end development through hands-on work with web technologies and design practices. Visit{' '}
        <a className="link" href="https://divonbriesen.github.io/teaching/itis3135/" target="_blank" rel="noopener noreferrer">the instructor's ITIS3135 teaching site</a> for more information about the course.
      </p>
      <p>Throughout the course, I will use these tools to build a collection of websites, including this course site. The projects range from personal and design work to intentionally poor examples, a whimsical business, and a client project.</p>
      <figure>
        <img src={siteAsset('vicuna.svg')} alt="A smiling cloud illustration" width="220" height="220" />
        <figcaption>Instructor's Favicon</figcaption>
      </figure>
      <h3>Course Tools</h3>
      <ul className="list">
        <li>VS Code for writing and editing code</li>
        <li>Emmet in VS Code for expanding HTML and CSS shorthand</li>
        <li>Git and GitHub for version control and publishing</li>
        <li>Browser developer tools for testing and debugging</li>
        <li>The Accumulus validator for checking the pages</li>
      </ul>
      <h3>Planned Websites</h3>
      <ul className="list">
        <li>A personal home portfolio</li>
        <li>This ITIS3135 course site</li>
        <li>A design firm site representing a student design or consulting firm</li>
        <li>A Crappy page that intentionally demonstrates practices to avoid</li>
        <li>A whimsical product company website</li>
        <li>A peer-management tool</li>
        <li>A client project website</li>
      </ul>
    </main>
  )
}

export default AboutPage
