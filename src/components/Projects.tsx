
import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const featuredProjects = projects.filter(project => project.featured)

const categories = [
    ...new Set(projects.map(projects => projects.category))
]

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0)

    function nextProject() {
    setActiveIndex(previous =>
        (previous + 1) % featuredProjects.length
    )
    }

    function previousProject() {
    setActiveIndex(previous =>
        (previous - 1 + featuredProjects.length) %
        featuredProjects.length
    )
    }

    return (
    <section id="projects">

        <h2>Featured Projects</h2>

        <p className="section-description">
        Explore a selection of my most significant
        software engineering projects.
        </p>

        {featuredProjects.length > 0 && (
        <div className="project-carousel">

            <div className="carousel-container">

            <button
                type="button"
                className="carousel-arrow"
                onClick={previousProject}
                aria-label="Previous project"
            >
                &#10094;
            </button>

            <ProjectCard
                project={featuredProjects[activeIndex]}
            />

            <button
                type="button"
                className="carousel-arrow"
                onClick={nextProject}
                aria-label="Next project"
            >
                &#10095;
            </button>

            </div>

            <div className="carousel-indicators">
            {featuredProjects.map((project, index) => (
                <button
                type="button"
                key={project.id}
                className={`carousel-dot ${
                    index === activeIndex ? 'active' : ''
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${project.title}`}
                aria-pressed={index === activeIndex}
                />
            ))}
            </div>

            <p className="carousel-counter">
            {activeIndex + 1} / {featuredProjects.length}
            </p>

        </div>
        )}

        <div className="all-projects">

        <h2>Explore All Projects</h2>

        <p className="section-description">
            Browse my projects by technical discipline.
        </p>

        {categories.map(category => {

            const categoryProjects = projects.filter(
            project => project.category === category
            )

            return (
            <details
                className="project-accordion"
                key={category}
            >

                <summary>
                <span>{category}</span>

                <span className="project-count">
                    {categoryProjects.length} projects
                </span>
                </summary>

                <div className="project-grid">
                {categoryProjects.map(project => (
                    <ProjectCard
                    key={project.id}
                    project={project}
                    />
                ))}
                </div>

            </details>
            )
        })}

        </div>

    </section>
    )
}
