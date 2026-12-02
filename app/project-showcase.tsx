import Image from "next/image";
import { moreRepositories, projects, type Project } from "./projects";

function ProjectEntry({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={compact ? "project-entry project-entry-compact" : "project-entry"}>
      <div className="project-heading">
        <p className="project-meta">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-status">{project.status}</p>
        <p className="project-repository">{project.repositoryUrl.split("/").pop()}</p>
      </div>
      <div className="project-content">
        {project.screenshotPath && (
          <Image className="project-screenshot" src={project.screenshotPath} alt={`${project.title} screenshot`} width={1200} height={675} />
        )}
        <p>{project.description}</p>
        <p className="project-technologies">{project.technologies.join(" / ")}</p>
        <div className="project-actions">
          <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository`}>View repository</a>
          {project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live demo`}>Live demo</a>}
        </div>
      </div>
    </article>
  );
}

export default function ProjectShowcase() {
  const featured = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section className="section-wrap section-block projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading heading-row">
        <div><p className="section-kicker">SELECTED WORK</p><h2 id="projects-title">Selected projects.</h2></div>
        <p className="heading-aside">Coursework and personal projects across software, data, and networking.</p>
      </div>
      <div className="project-list">
        {featured.map((project) => <ProjectEntry project={project} key={project.id} />)}
      </div>

      <details className="repository-archive">
        <summary><span>More projects &amp; exercises</span><span className="archive-count">{otherProjects.length + moreRepositories.length} repositories <span aria-hidden="true" className="archive-indicator">+</span></span></summary>
        <div className="archive-content">
          {otherProjects.map((project) => <ProjectEntry project={project} compact key={project.id} />)}
          <div className="repository-list">
            {moreRepositories.map((repository) => (
              <a href={repository.url} key={repository.name} target="_blank" rel="noopener noreferrer">
                <strong>{repository.name}</strong><span>{repository.description}</span><span className="repository-action">View repository</span>
              </a>
            ))}
          </div>
        </div>
      </details>
      <a className="all-repositories" href="https://github.com/JBOOK26?tab=repositories" target="_blank" rel="noopener noreferrer">View all repositories on GitHub</a>
    </section>
  );
}
