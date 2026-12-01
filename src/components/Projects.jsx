import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">
          <span className="section__index">03.</span> Projects
        </h2>
        <p className="section__lede">
          A SaaS product I run, plus hardware and embedded builds delivered for real clients.
          Most of the hardware is closed-source contract work, so links go up as write-ups
          become available.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.title}
              className={project.featured ? 'project-card project-card--featured' : 'project-card'}
            >
              {project.image && (
                <figure className="project-card__shot">
                  <img src={project.image} alt={project.imageAlt} width="1400" height="875" loading="lazy" />
                  {project.imageNote && <figcaption>{project.imageNote}</figcaption>}
                </figure>
              )}
              <div className="project-card__body">
              {project.placeholder && <span className="badge">Placeholder</span>}
              <h3>{project.title}</h3>
              <p className="project-card__tagline">{project.tagline}</p>
              <p className="project-card__desc">{project.description}</p>

              <ul className="project-card__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              {(project.repo || project.demo) && (
                <div className="project-card__links">
                  {project.repo && <a href={project.repo}>Repo &rarr;</a>}
                  {project.demo && <a href={project.demo}>{project.demoLabel || 'Live Demo'} &rarr;</a>}
                </div>
              )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
