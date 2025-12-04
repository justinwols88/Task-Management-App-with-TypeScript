import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Task, TaskFilters, TaskStats } from '../types/task';

interface TaskState {
  tasks: Task[];
  filteredTasks: Task[];
  selectedTask: Task | null;
  filters: TaskFilters;
  stats: TaskStats;
  isLoading: boolean;
  error: string | null;
}

type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SELECT_TASK'; payload: Task | null }
  | { type: 'SET_FILTERS'; payload: TaskFilters }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

interface TaskContextType extends TaskState {
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  selectTask: (task: Task | null) => void;
  setFilters: (filters: TaskFilters) => void;
  clearFilters: () => void;
  calculateStats: () => TaskStats;
}

const initialState: TaskState = {
  tasks: [],
  filteredTasks: [],
  selectedTask: null,
  filters: {},
  stats: {
    total: 0,
    completed: 0,
    inProgress: 0,
    overdue: 0,
    byPriority: { low: 0, medium: 0, high: 0, critical: 0 },
    byStatus: { todo: 0, 'in-progress': 0, review: 0, completed: 0 }
  },
  isLoading: false,
  error: null
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'SET_TASKS':
      return {
        ...state,
        tasks: action.payload,
        filteredTasks: applyFilters(action.payload, state.filters),
        isLoading: false
      };
    case 'ADD_TASK':
      const newTasks = [...state.tasks, action.payload];
      return {
        ...state,
        tasks: newTasks,
        filteredTasks: applyFilters(newTasks, state.filters)
      };
    case 'UPDATE_TASK':
      const updatedTasks = state.tasks.map(task =>
        task.id === action.payload.id ? action.payload : task
      );
      return {
        ...state,
        tasks: updatedTasks,
        filteredTasks: applyFilters(updatedTasks, state.filters),
        selectedTask: state.selectedTask?.id === action.payload.id ? action.payload : state.selectedTask
      };
    case 'DELETE_TASK':
      const filteredTasks = state.tasks.filter(task => task.id !== action.payload);
      return {
        ...state,
        tasks: filteredTasks,
        filteredTasks: applyFilters(filteredTasks, state.filters),
        selectedTask: state.selectedTask?.id === action.payload ? null : state.selectedTask
      };
    case 'SELECT_TASK':
      return { ...state, selectedTask: action.payload };
    case 'SET_FILTERS':
      const newFilters = { ...state.filters, ...action.payload };
      return {
        ...state,
        filters: newFilters,
        filteredTasks: applyFilters(state.tasks, newFilters)
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
};

const applyFilters = (tasks: Task[], filters: TaskFilters): Task[] => {
  return tasks.filter(task => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.assignee && task.assignee !== filters.assignee) return false;
    if (filters.tags && filters.tags.length > 0) {
      if (!task.tags.some(tag => filters.tags!.includes(tag))) return false;
    }
    if (filters.startDate && task.dueDate < filters.startDate) return false;
    if (filters.endDate && task.dueDate > filters.endDate) return false;
    return true;
  });
};

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        dispatch({ type: 'SET_TASKS', payload: parsedTasks });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load tasks' });
      }
    }
  }, []);

  // Save tasks to localStorage when they change
  useEffect(() => {
    if (state.tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(state.tasks));
    }
  }, [state.tasks]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const updateTask = (task: Task) => {
    const updatedTask = {
      ...task,
      updatedAt: new Date()
    };
    dispatch({ type: 'UPDATE_TASK', payload: updatedTask });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const selectTask = (task: Task | null) => {
    dispatch({ type: 'SELECT_TASK', payload: task });
  };

  const setFilters = (filters: TaskFilters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: 'SET_FILTERS', payload: {} });
  };

  const calculateStats = (): TaskStats => {
    const now = new Date();
    const stats: TaskStats = {
      total: state.tasks.length,
      completed: state.tasks.filter(t => t.completed).length,
      inProgress: state.tasks.filter(t => t.status === 'in-progress').length,
      overdue: state.tasks.filter(t => !t.completed && t.dueDate < now).length,
      byPriority: { low: 0, medium: 0, high: 0, critical: 0 },
      byStatus: { todo: 0, 'in-progress': 0, review: 0, completed: 0 }
    };

    state.tasks.forEach(task => {
      stats.byPriority[task.priority]++;
      stats.byStatus[task.status]++;
    });

    return stats;
  };

  const value: TaskContextType = {
    ...state,
    addTask,
    updateTask,
    deleteTask,
    selectTask,
    setFilters,
    clearFilters,
    calculateStats
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};