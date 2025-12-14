import type { Project } from "../../../data/user.type";

const ProjectsTemplate = (projects: Project[]) => {
  return (
    <section className="projects" id="projects">
      <div className="projects__container">
        {/* Section Header */}
        <div className="projects__header">
          <h2 className="projects__title">Featured Projects</h2>
          <p className="projects__subtitle">
            Showcase of my recent work and personal projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects__grid">
          {projects.map((project, index) => (
            <article key={project.title} className="projects__card" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Card Header */}
              <div className="projects__card-header">
                <div className="projects__card-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <h3 className="projects__card-title">{project.title}</h3>
              </div>

              {/* Card Body */}
              <div className="projects__card-body">
                <p className="projects__description">{project.description}</p>

                {/* Technologies */}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="projects__tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="projects__tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Highlights */}
                {project.highlights && project.highlights.length > 0 && (
                  <div className="projects__highlights">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="projects__highlight-item">
                        <svg className="projects__check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="projects__card-footer">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="projects__link projects__link--github"
                  >
                    <svg fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="projects__link projects__link--live"
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                )}
              </div>

              {/* Hover Gradient Effect */}
              <div className="projects__card-gradient"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsTemplate;