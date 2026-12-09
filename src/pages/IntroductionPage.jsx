import { siteAsset } from '../siteAssets.js'

function IntroductionPage() {
  return (
    <main>
      <h2>Introduction</h2>
      <h6>Haylee Gibson | Hopeful Goldfish</h6>
      <figure>
        <img src={siteAsset('me-with-drum.png')} alt="Haylee Gibson" className="profile-image" />
        <figcaption><em>Playing the Bass Drum over the summer for DCI.</em></figcaption>
      </figure>

      <ul className="list">
        <li><strong>Personal Background:</strong> Lived in a surrounding area of Charlotte all my life.</li>
        <li><strong>Professional Background:</strong> I teach drums when I can, and did some research last year.</li>
        <li><strong>Academic Background:</strong> Computer Science, 2029</li>
        <li><strong>Primary Work Computer (type, OS, and version):</strong> HP, laptop, windows 11, and version 25H2.</li>
        <li><strong>Primary Work Location:</strong> In my dorm on Campus</li>
        <li><strong>Alternate Computer:</strong> Computers in the library</li>
        <li>
          <strong>Courses I'm Taking, &amp; Why:</strong>
          <ol className="list-nested">
            <li><strong>ITSC2181</strong> - Intro to Computer Systems: For my major, but also interested in both the hardware and software of computers</li>
            <li><strong>STAT2122</strong> - Intro to Prob and Stat: Last math needed.</li>
            <li><strong>CJUS1511</strong> - Foundations of CJ: Gen ed, always been curious about criminal justice and this course allows me to explore that.</li>
          </ol>
        </li>
        <li><strong>Funny/Interesting Item to Remember me by:</strong>I qouted my favorite movie for the introduction assignment.</li>
      </ul>
      <blockquote>
        &quot;Just be a rock&quot; <em>~ Jobu Tupaki, Everything Everywhere All at Once</em>
      </blockquote>
    </main>
  )
}

export default IntroductionPage
