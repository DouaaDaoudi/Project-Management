import { Task } from "../types/task";
import { formatDate } from "../utils/formatDate";

interface TaskCardProps {
  task: Task;
}

const TaskCard = ({ task }: TaskCardProps) => {
  return (
    <article className="card entity-card">
      <div className="section-header">
        <h3 className="entity-title">{task.title}</h3>
        <span className={`badge status-${task.status}`}>{task.status}</span>
      </div>
      <p className="entity-meta">{task.description || "No description provided."}</p>
      <p className="entity-meta">Deadline: {formatDate(task.deadline)}</p>
    </article>
  );
};

export default TaskCard;
