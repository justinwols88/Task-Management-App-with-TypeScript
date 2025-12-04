import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import { useTasks } from '../hooks/useTasks';
import type { Task } from '../types/task';

const CreateTaskPage = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();

  const handleSubmit = (taskData: Omit<Task, 'id'>) => {
    addTask(taskData);
    navigate('/dashboard');
  };

  return (
    <div className="page create-task-page">
      <div className="page-header">
        <h1>➕ Create New Task</h1>
        <p>Add a new task to your list</p>
      </div>
      <TaskForm onSubmit={handleSubmit} />
    </div>
  );
};

export default CreateTaskPage;
