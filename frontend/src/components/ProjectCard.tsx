import { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
  onOpen: (projectId: string) => void;
}

const ProjectCard = ({ project, onOpen }: ProjectCardProps) => {
  return (
    <article className="card entity-card">
      <div className="section-header">
        <h3 className="entity-title">{project.name}</h3>
        <span className={`badge status-${project.status}`}>{project.status}</span>
      </div>
      <p className="entity-meta">{project.description || "No description provided."}</p>
      <p className="entity-meta">Deadline: {project.deadline || "-"}</p>
      <button className="btn btn-primary" onClick={() => onOpen(project.id)}>
        View Details
      </button>
    </article>
  );
};

export default ProjectCard;
