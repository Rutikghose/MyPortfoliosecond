// Reusable project card for the Projects section.
// Uses standard CSS classes defined in App.css for styling and layout.

export function ProjectCard({ project, idx }) {
  return (
    <article className="project-card slide-up animate-on-scroll" style={{ animationDelay: `${0.08 * (idx || 0) + 0.1}s` }}>
      <header>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-role">{project.role}</p>
        <p className="project-description">{project.description}</p>
      </header>

      <dl className="project-meta">
        <div>
          <dt>Tech stack</dt>
          <dd className="project-tech-list">
            {project.techStack.map((tech) => (
              <span key={tech} className="project-tech-chip">
                {tech}
              </span>
            ))}
          </dd>
        </div>

        <div>
          <dt>Key features</dt>
          <dd>
            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      {project.github && (
        <div className="project-footer">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            <span>View on GitHub</span>
            <svg
              className="project-link-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              width="14"
              height="14"
            >
              <path d="M7 17L17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </div>
      )}
    </article>
  );
}

