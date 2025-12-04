import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Task, TaskPriority, TaskStatus } from '../../types/task';
import { Calendar, User, Tag, AlertCircle } from 'lucide-react';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  description: z.string().min(1, 'Description is required').max(500, 'Description is too long'),
  status: z.enum(['todo', 'in-progress', 'review', 'completed']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  assignee: z.string().optional(),
  dueDate: z.string().min(1, 'Due date is required'),
  tags: z.array(z.string())
});

type TaskFormData = z.infer<typeof taskSchema>;

interface TaskFormProps {
  initialData?: Partial<Task>;
  onSubmit: (data: TaskFormData) => void;
  isSubmitting?: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ initialData, onSubmit, isSubmitting = false }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: initialData ? {
      ...initialData,
      dueDate: initialData.dueDate ? new Date(initialData.dueDate).toISOString().split('T')[0] : ''
    } : {
      status: 'todo',
      priority: 'medium',
      tags: []
    }
  });

  const statusOptions: { value: TaskStatus; label: string }[] = [
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'review', label: 'Review' },
    { value: 'completed', label: 'Completed' }
  ];

  const priorityOptions: { value: TaskPriority; label: string }[] = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  const tagOptions = ['Urgent', 'Bug', 'Feature', 'Design', 'Backend', 'Frontend', 'Documentation'];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="task-form">
      <div className="form-section">
        <h3>Basic Information</h3>
        
        <div className="form-group">
          <label htmlFor="title">
            Title *
            {errors.title && (
              <span className="error-message">
                <AlertCircle size={12} />
                {errors.title.message}
              </span>
            )}
          </label>
          <input
            id="title"
            {...register('title')}
            placeholder="Enter task title"
            className={errors.title ? 'error' : ''}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">
            Description *
            {errors.description && (
              <span className="error-message">
                <AlertCircle size={12} />
                {errors.description.message}
              </span>
            )}
          </label>
          <textarea
            id="description"
            {...register('description')}
            placeholder="Enter task description"
            rows={4}
            className={errors.description ? 'error' : ''}
          />
        </div>
      </div>

      <div className="form-section">
        <h3>Task Details</h3>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" {...register('status')}>
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select id="priority" {...register('priority')}>
              {priorityOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="assignee">
              <User size={16} />
              Assignee
            </label>
            <input
              id="assignee"
              {...register('assignee')}
              placeholder="Assign to team member"
            />
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">
              <Calendar size={16} />
              Due Date *
              {errors.dueDate && (
                <span className="error-message">
                  <AlertCircle size={12} />
                  {errors.dueDate.message}
                </span>
              )}
            </label>
            <input
              id="dueDate"
              type="date"
              {...register('dueDate')}
              className={errors.dueDate ? 'error' : ''}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>
          <Tag size={20} />
          Tags
        </h3>
        
        <Controller
          name="tags"
          control={control}
          render={({ field }) => (
            <div className="tags-selector">
              {tagOptions.map(tag => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-option ${field.value.includes(tag) ? 'selected' : ''}`}
                  onClick={() => {
                    const newTags = field.value.includes(tag)
                      ? field.value.filter(t => t !== tag)
                      : [...field.value, tag];
                    field.onChange(newTags);
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : initialData ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
