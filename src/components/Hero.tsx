export default function Hero() {
    return (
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
        <img
    src="/images/profile.png"
    alt="Caspar Brantberger"
    className="profile-image"
    />
    </section>
    )
}