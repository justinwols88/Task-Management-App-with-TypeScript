import React from 'react';
import { Task } from '../../types/task';

interface TaskStatsProps {
  tasks: Task[];
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
}

const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const todo = tasks.filter(t => t.status === 'todo').length;

  return (
    <div className="task-stats">
      <div className="stat-card">
        <div className="stat-value">{total}</div>
        <div className="stat-label">Total Tasks</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{completed}</div>
        <div className="stat-label">Completed</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{inProgress}</div>
        <div className="stat-label">In Progress</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{todo}</div>
        <div className="stat-label">To Do</div>
      </div>
    </div>
  );
};

export default TaskStats;
