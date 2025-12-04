import React from 'react';
import { Link } from 'react-router-dom';
import type { Task } from '../../types/task';
import { Calendar, User } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <span className={`status-badge status-${task.status}`}>
          {task.status}
        </span>
        {task.assignee && (
          <span className="task-assignee">
            <User size={14} />
            {task.assignee}
          </span>
        )}
        <span className="task-due-date">
          <Calendar size={14} />
          {new Date(task.dueDate).toLocaleDateString()}
        </span>
        <Link to={`/tasks/${task.id}`} className="view-details">
          View →
        </Link>
      </div>
    </div>
  );
};

export default TaskCard;
