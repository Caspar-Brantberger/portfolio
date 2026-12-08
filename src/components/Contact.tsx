export default function Contact() {
    return (
    <section id="contact">
        <h2>Get in touch</h2>

        <p>
        I am currently open to new opportunities within
        software development, fullstack engineering,
        backend development and artificial intelligence.
        </p>

        <p>
        Feel free to reach out regarding job opportunities,
        collaborations or software development.
        </p>

        <div className="contact-links">
        <a href="mailto: brantbergercaspar@gmail.com" className="btn primary">
            Email
        </a>

        <a
            href="https://www.linkedin.com/in/caspar-brantberger-9a5b32365/ " className="btn primary" 
            target="_blank"
            rel="noopener noreferrer"
        >
            LinkedIn
        </a>

        <a
            href="https://github.com/Caspar-Brantberger" className="btn secondary" 
            target="_blank"
            rel="noopener noreferrer"
        >
            GitHub
        </a>
        </div>

        <div className="cv-links">
        <a href="/cv/cv-english.pdf" className="btn primary"  download>
            Download English CV
        </a>

        <a href="/cv/cv-swedish.pdf" className="btn secondary" download>
            Download Swedish CV
        </a>
        </div>
    </section>
    )
}