function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="card-image">
        <img src={project.image} alt={project.title} />
        <span className="category-badge">{project.category}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{project.title}</h3>
        <p className="card-description">{project.description}</p>
        <div className="card-footer">
          <button className="view-btn">View Project →</button>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
