
import { useState } from 'react'
import type { Project } from '../types/projects'

interface ProjectCardProps {
    project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
    <article className="project-card">

        {project.images && project.images.length > 0 && (
        <ProjectGallery
            key={project.id}
            images={project.images}
            title={project.title}
        />
        )}

        <div className="project-content">

        <div className="project-header">
            <h3>{project.title}</h3>

            <span
            className={`project-status status-${project.status
                .toLowerCase()
                .replaceAll(' ', '-')}`}
            >
            {project.status}
            </span>
        </div>

        <p className="project-category">
            {project.category}
        </p>

        <p className="project-description">
            {project.description}
        </p>

        <div className="project-technologies">
            {project.technologies.map(technology => (
            <span className="tech-tag" key={technology}>
                {technology}
            </span>
            ))}
        </div>

        {project.features.length > 0 && (
            <div className="project-features">
            <h4>Key features</h4>

            <ul>
                {project.features.map(feature => (
                <li key={feature}>{feature}</li>
                ))}
            </ul>
            </div>
        )}

        <div className="project-links">
            <a
            href={project.githubUrl}
            className="btn secondary"
            target="_blank"
            rel="noopener noreferrer"
            >
            View source code
            </a>

            {project.liveUrl && (
            <a
                href={project.liveUrl}
                className="btn primary"
                target="_blank"
                rel="noopener noreferrer"
            >
                Live demo
            </a>
            )}
        </div>

        </div>
    </article>
    )
}

interface ProjectGalleryProps {
    images: string[]
    title: string
}

function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [imageIndex, setImageIndex] = useState(0)

    function nextImage() {
    setImageIndex(previous =>
        (previous + 1) % images.length
    )
    }

    function previousImage() {
    setImageIndex(previous =>
        (previous - 1 + images.length) % images.length
    )
    }

    return (
    <div className="project-gallery">

        <a
        href={images[imageIndex]}
        target="_blank"
        rel="noopener noreferrer"
        >
        <img
            src={images[imageIndex]}
            alt={`${title} screenshot ${imageIndex + 1}`}
            className="project-image"
            loading="lazy"
        />
        </a>

        {images.length > 1 && (
        <div className="gallery-controls">

            <button
            type="button"
            className="carousel-arrow"
            onClick={previousImage}
            aria-label="Previous image"
            >
            &#10094;
            </button>

            <span className="gallery-counter">
            {imageIndex + 1} / {images.length}
            </span>

            <button
            type="button"
            className="carousel-arrow"
            onClick={nextImage}
            aria-label="Next image"
            >
            &#10095;
            </button>

        </div>
        )}

    </div>
    )
}
