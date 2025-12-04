import { useParams, useNavigate } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { useTasks } from '../hooks/useTasks';
import type { Task } from '../types/task';

const EditTaskPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <div className="page">
        <h2>Task not found</h2>
      </div>
    );
  }

  const handleSubmit = (taskData: Omit<Task, 'id'>) => {
    updateTask(task.id, taskData);
    navigate('/dashboard');
  };

  return (
    <div className="page edit-task-page">
      <div className="page-header">
        <h1>✏️ Edit Task</h1>
        <p>Update task details</p>
      </div>
      <TaskForm task={task} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditTaskPage;
