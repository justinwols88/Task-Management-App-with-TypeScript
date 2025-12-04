import React from 'react';
import type { Task } from '../../types/task';
import { Calendar, User, Tag, Clock } from 'lucide-react';

interface TaskDetailsProps {
  task: Task;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ task }) => {
  return (
    <div className="task-details">
      <div className="task-header">
        <h1>{task.title}</h1>
        <div className="task-badges">
          <span className={`priority-badge priority-${task.priority}`}>
            {task.priority}
          </span>
          <span className={`status-badge status-${task.status}`}>
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-description">
        <h3>Description</h3>
        <p>{task.description}</p>
      </div>

      <div className="task-meta">
        <div className="meta-item">
          <Calendar size={18} />
          <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
        </div>
        {task.assignee && (
          <div className="meta-item">
            <User size={18} />
            <span>Assigned to: {task.assignee}</span>
          </div>
        )}
        <div className="meta-item">
          <Clock size={18} />
          <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          <Tag size={18} />
          <div className="tags">
            {task.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
