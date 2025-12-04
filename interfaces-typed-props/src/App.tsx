import React, { useState } from 'react';
import './App.css';

// Types
type TaskStatus = 'todo' | 'in-progress' | 'completed';
type TaskPriority = 'low' | 'medium' | 'high';

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

// Task Card Component
const TaskCard: React.FC<{ task: Task }> = ({ task }) => {
  const priorityColors = {
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low'
  };

  const statusColors = {
    todo: 'status-todo',
    'in-progress': 'status-in-progress',
    completed: 'status-completed'
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-footer">
        <span className={`status-badge ${statusColors[task.status]}`}>
          {task.status}
        </span>
        <span className="due-date">
          📅 {new Date(task.dueDate).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Design Dashboard UI',
      description: 'Create a responsive dashboard with dark theme and yellow accents. Implement all required components.',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-12-10'
    },
    {
      id: '2',
      title: 'Fix Authentication Bug',
      description: 'Resolve login issue on mobile devices and implement proper error handling.',
      status: 'todo',
      priority: 'high',
      dueDate: '2024-12-05'
    },
    {
      id: '3',
      title: 'Write Documentation',
      description: 'Document all API endpoints, usage examples, and error codes.',
      status: 'completed',
      priority: 'medium',
      dueDate: '2024-12-03'
    },
    {
      id: '4',
      title: 'Setup Database',
      description: 'Configure PostgreSQL database and set up proper indexes.',
      status: 'todo',
      priority: 'low',
      dueDate: '2024-12-15'
    },
    {
      id: '5',
      title: 'Implement Search Feature',
      description: 'Add advanced search with filters and sorting options.',
      status: 'in-progress',
      priority: 'medium',
      dueDate: '2024-12-12'
    },
    {
      id: '6',
      title: 'Mobile Responsive Design',
      description: 'Ensure all components work perfectly on mobile devices.',
      status: 'todo',
      priority: 'high',
      dueDate: '2024-12-08'
    }
  ]);

  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium' as TaskPriority,
    status: 'todo' as TaskStatus,
    dueDate: ''
  });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      ...newTask
    };

    setTasks([...tasks, task]);
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      status: 'todo',
      dueDate: ''
    });
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    highPriority: tasks.filter(t => t.priority === 'high').length
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <h1>Task Manager Pro</h1>
          </div>
          <nav className="nav">
            <a href="#" className="nav-link active">Dashboard</a>
            <a href="#" className="nav-link">Tasks</a>
            <a href="#" className="nav-link">Calendar</a>
            <a href="#" className="nav-link">Analytics</a>
            <a href="#" className="nav-link">Team</a>
          </nav>
          <div className="user-menu">
            <button className="btn btn-login">Login</button>
            <button className="btn btn-signup">Get Started</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="dashboard">
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.inProgress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.highPriority}</div>
              <div className="stat-label">High Priority</div>
            </div>
          </div>

          {/* Task List */}
          <div className="task-section">
            <div className="section-header">
              <h2>Recent Tasks</h2>
              <button className="btn btn-new-task">+ Create New Task</button>
            </div>
            <div className="task-list">
              {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* Create Task Form */}
          <div className="create-task">
            <h2>Create New Task</h2>
            <form onSubmit={handleAddTask} className="task-form">
              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  placeholder="Enter task title"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                  placeholder="Describe the task details..."
                  rows={4}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="priority-select">Priority</label>
                  <select
                    id="priority-select"
                    aria-label="Priority"
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as TaskPriority})}
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="status-select">Status</label>
                  <select
                    id="status-select"
                    aria-label="Status"
                    value={newTask.status}
                    onChange={(e) => setNewTask({...newTask, status: e.target.value as TaskStatus})}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="due-date-input">Due Date</label>
                  <input
                    id="due-date-input"
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-submit">
                  Add New Task
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;