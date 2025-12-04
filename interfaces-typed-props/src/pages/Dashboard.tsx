import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { filteredTasks, isLoading } = useTasks();

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Task Dashboard</h1>
          <p className="subtitle">Manage all your tasks in one place</p>
        </div>
        <Link to="/tasks/new" className="create-task-btn">
          <Plus size={20} />
          New Task
        </Link>
      </div>

      <div className="dashboard-content">
        <div className="tasks-section">
          <div className="section-header">
            <h2>Tasks ({filteredTasks.length})</h2>
            <div className="view-options">
              <button className="view-btn active">List</button>
              <button className="view-btn">Board</button>
              <button className="view-btn">Calendar</button>
            </div>
          </div>
          <TaskList tasks={filteredTasks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;