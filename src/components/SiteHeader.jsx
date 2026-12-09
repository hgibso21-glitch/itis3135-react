import { NavLink } from 'react-router-dom'
import { siteAsset } from '../siteAssets.js'

function SiteHeader() {
  return (
    <header>
      <img src={siteAsset('apple-touch-icon.png')} alt="Hopeful Goldfish mascot" className="icon-default" />
      <h1 className="title">Haylee Gibson's Hopeful Goldfish | ITIS3135</h1>
      <nav className="links" aria-label="Primary navigation">
        <p>
          <NavLink to="/" end>Home</NavLink>{' | '}
          <NavLink to="/contract">Contract</NavLink>{' | '}
          <NavLink to="/introduction">Introduction</NavLink>{' | '}
          <NavLink to="/about">About</NavLink>
        </p>
      </nav>
      <nav className="not-themed" aria-label="Other projects">
        <p>
          <a href="https://hgibso21-glitch.github.io/itis3135/stuff/%F0%9F%98%83Stuff%20Yo%F0%9F%98%83.HTM">CRAPpy Page</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/itis3135/gibby-designs.domain/index.html">Design Page</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/itis3135/hobby/index.html">Hobby Page</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/itis3135/hopefulgoldfish/index.html">Hopeful Goldfish Music Studio</a>{' | '}
          <a href="https://hgibso21-glitch.github.io/itis3135-react/">React3</a>
        </p>
      </nav>
    </header>
  )
}

export default SiteHeader
