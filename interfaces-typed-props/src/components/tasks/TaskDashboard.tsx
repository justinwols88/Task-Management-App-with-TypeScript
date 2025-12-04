import React, { useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import TaskList from './TaskList';
import TaskStats from './TaskStats';
import TaskFilters from './TaskFilters';
import { TaskStatus } from '../../types/task';

const TaskDashboard: React.FC = () => {
  const { tasks, stats } = useTasks();
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');

  const filteredTasks = filter === 'all'
    ? tasks
    : tasks.filter(task => task.status === filter);

  return (
    <div className="task-dashboard">
      <h1>Task Dashboard</h1>
      
      <TaskStats tasks={tasks} {...stats} />
      
      <TaskFilters currentFilter={filter} onFilterChange={setFilter} />
      
      <TaskList tasks={filteredTasks} />
    </div>
  );
};

export default TaskDashboard;
