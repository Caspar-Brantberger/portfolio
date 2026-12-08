
import './App.css'

function App() {
  return (
    <>
      <header className="navbar">
        <a href="#home" className="logo">CB.DEV</a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <span className="subtitle">HELLO, I'M</span>

          <h1>Caspar Brantberger</h1>
          <h2>Software Developer</h2>

          <p>
            Fullstack Development · Backend · Artificial Intelligence
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              Explore my projects
            </a>

            <a
              href="https://github.com/Caspar-Brantberger"
              target="_blank"
              rel="noopener noreferrer"
              className="btn secondary"
            >
              GitHub
            </a>
          </div>
        </section>

        <section id="about">
          <h2>About me</h2>
        </section>

        <section id="skills">
          <h2>Technical skills</h2>
        </section>

        <section id="projects">
          <h2>My projects</h2>
        </section>

        <section id="experience">
          <h2>Experience & Education</h2>
        </section>

        <section id="contact">
          <h2>Contact</h2>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Caspar Brantberger</p>
      </footer>
    </>
  )
}

export default App

