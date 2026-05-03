import ProjectCard from './ProjectCard'

function ProjectList({ projects }) {
  return (
    <section className="project-list" id="projects">
      <h2 className="section-title">Our Projects</h2>
      {projects.length === 0 ? (
        <div className="no-results">
          <p>😕 No projects found. Try a different search or add a new project!</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
      <p className="project-count">{projects.length} project{projects.length !== 1 ? 's' : ''} found</p>
    </section>
  )
}

export default ProjectList
