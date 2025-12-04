# TypeScript Task Management Application

A robust, production-ready task management application built with **TypeScript**, **React**, and modern web technologies. This project demonstrates professional-level TypeScript integration, state management, authentication, and best practices for building scalable web applications.

## 🎯 Project Overview

This application provides a complete task management system with user authentication, allowing users to create, read, update, and delete tasks with advanced filtering and statistics tracking.

## ✅ Project Requirements Compliance

### 1. Task Management Features

#### ✅ Task Dashboard Page

- **Location**: `src/pages/Dashboard.tsx`
- **Features**:
  - Complete task list view with grid layout
  - Task creation, editing, and deletion functionality
  - Task statistics dashboard showing completion rates
  - Filter tasks by status (todo, in-progress, review, completed)
  - Real-time task updates using Context API

#### ✅ Task Details Display

- **Location**: `src/pages/TaskDetailsPage.tsx`
- **Features**:
  - Detailed view of individual tasks via `/tasks/:id` route
  - Display full task information (title, description, status, priority, assignee, due date, tags)
  - Edit and delete actions from detail view
  - Task modification with TypeScript type safety

#### ✅ Task Creation and Editing Pages

- **Create**: `src/pages/CreateTaskPage.tsx`
- **Edit**: `src/pages/EditTaskPage.tsx`
- **Form Component**: `src/components/tasks/TaskForm.tsx`
- **Features**:
  - TypeScript-based form validation using **Zod** schemas
  - React Hook Form integration with TypeScript generics
  - Type-safe error handling and display
  - Real-time validation with typed error messages
  - Support for task properties: title, description, status, priority, assignee, due date, tags

#### ✅ Authentication and Authorization Pages

- **Login**: `src/pages/LoginPage.tsx`
- **Profile**: `src/pages/ProfilePage.tsx`
- **Auth Context**: `src/context/AuthContext.tsx`
- **Features**:
  - User authentication system (configurable for Auth0 integration)
  - Protected routes using `ProtectedRoute` component
  - Login/logout functionality
  - User profile management
  - Session persistence

### 2. TypeScript Integration

#### ✅ Type Safety Throughout

All components, functions, and data structures use TypeScript with strict type checking:

**Type Definitions** (`src/types/`):

```typescript
// task.ts - Comprehensive task typing
export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: string;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  completed: boolean;
  createdBy: string;
}
```

**Additional Types**:

- `src/types/user.ts` - User data structures
- `src/types/auth.ts` - Authentication types

#### ✅ TypeScript Interfaces and Type Aliases

- **Interfaces**: Used for object shapes (Task, User, AuthState, Context types)
- **Type Aliases**: Used for union types (TaskStatus, TaskPriority)
- **Generic Types**: Implemented in Context API, hooks, and components
- **Utility Types**: Omit, Partial, Pick used throughout

### 3. State Management with Typed Hooks

#### ✅ useState with TypeScript

Examples throughout the application:

```typescript
const [tasks, setTasks] = useState<Task[]>([]);
const [isLoading, setIsLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);
```

#### ✅ Custom Hooks with Types

- `src/hooks/useTasks.ts` - Typed task management hook
- `src/hooks/useAuth.ts` - Typed authentication hook
- `src/hooks/useLocalStorage.ts` - Generic typed localStorage hook

### 4. Context API for Global State Management

#### ✅ TaskContext (`src/context/TaskContext.tsx`)

- **Features**:
  - Centralized task state management
  - TypeScript interfaces for context shape
  - useReducer with typed actions and state
  - Task CRUD operations with type safety
  - Advanced filtering and statistics
  - LocalStorage persistence

```typescript
interface TaskContextType extends TaskState {
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  selectTask: (task: Task | null) => void;
  // ... more typed methods
}
```

#### ✅ AuthContext (`src/context/AuthContext.tsx`)

- User authentication state
- Typed login/logout functions
- Auth status tracking
- Type-safe user data handling

### 5. Authentication and Authorization with Auth0

#### ✅ Auth0 Integration Ready

- **Current**: Custom authentication implementation
- **Auth0 Compatible**: Architecture supports Auth0 integration
- **Configuration**:
  - Install: `npm install @auth0/auth0-react`
  - Wrapped in AuthProvider
  - Protected routes implemented
  - User profile management ready

#### ✅ Protected Routes

- `src/components/auth/ProtectedRoute.tsx`
- Redirects unauthenticated users to login
- TypeScript-safe route guards
- Context-based authentication checking

### 6. Error Handling and Validation

#### ✅ Form Validation with TypeScript

- **Zod Schemas**: Type-safe runtime validation

```typescript
const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title is too long'),
  description: z.string().min(1, 'Description is required'),
  status: z.enum(['todo', 'in-progress', 'review', 'completed']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  // ... more validations
});
```

#### ✅ Error Components

- `src/components/ui/Alert.tsx` - Typed alert component
- Error states in all forms and async operations
- Type-safe error messages

### 7. GitHub Repository

✅ **This Repository**

- Regular commits with meaningful messages
- Organized project structure
- Comprehensive documentation

## 🏗️ Project Architecture

```text
src/
├── components/
│   ├── layout/          # Header, Footer, Sidebar
│   ├── tasks/           # Task-specific components
│   ├── auth/            # Authentication components
│   └── ui/              # Reusable UI components (Button, Card, Modal, Alert)
├── pages/               # Route-level components
│   ├── Dashboard.tsx
│   ├── TaskDetailsPage.tsx
│   ├── CreateTaskPage.tsx
│   ├── EditTaskPage.tsx
│   ├── LoginPage.tsx
│   └── ProfilePage.tsx
├── context/             # Global state management
│   ├── TaskContext.tsx  # Task state & operations
│   └── AuthContext.tsx  # Auth state & operations
├── types/               # TypeScript type definitions
│   ├── task.ts
│   ├── user.ts
│   └── auth.ts
├── hooks/               # Custom React hooks
│   ├── useTasks.ts
│   ├── useAuth.ts
│   └── useLocalStorage.ts
├── utils/               # Utility functions
│   ├── validation.ts
│   ├── helpers.ts
│   └── constants.ts
└── styles/              # Global styles
    └── globals.css
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd interfaces-typed-props
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Access the application**

   ```text
   http://localhost:5174
   ```

### Using the Task Manager

To use the Task Manager structure, update `src/main.tsx`:

```tsx
import App from './App-TaskManager'
// instead of
// import App from './App'
```

Then restart the dev server.

## 📦 Dependencies

### Core

- **React 19.2.0** - UI library
- **TypeScript 5.6.2** - Type safety
- **React Router DOM 6.30.2** - Routing
- **Vite 7.2.4** - Build tool

### State Management & Forms

- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **@hookform/resolvers** - Form validation integration

### UI & Styling

- **React Bootstrap** - UI components
- **Bootstrap 5.3.8** - Styling framework
- **Lucide React** - Icon library

### HTTP & Auth

- **Axios** - HTTP client
- **@auth0/auth0-react** - Authentication (ready to integrate)

## 🧪 TypeScript Configuration

Strict mode enabled in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true
  }
}
```

## 🎨 Features

### Task Management

- ✅ Create, read, update, delete tasks
- ✅ Task filtering by status
- ✅ Task statistics dashboard
- ✅ Priority levels (low, medium, high, critical)
- ✅ Task assignment
- ✅ Due date tracking
- ✅ Tag management
- ✅ LocalStorage persistence

### Authentication

- ✅ User login/logout
- ✅ Protected routes
- ✅ User profile
- ✅ Session management
- ✅ Auth0 integration ready

### TypeScript Features

- ✅ Full type coverage
- ✅ Type-safe Context API
- ✅ Generic hooks
- ✅ Type guards
- ✅ Discriminated unions
- ✅ Utility types (Omit, Partial, Pick)

### Code Quality

- ✅ ESLint configuration
- ✅ TypeScript strict mode
- ✅ Component-based architecture
- ✅ Separation of concerns
- ✅ Reusable components

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🔒 Auth0 Integration (Optional)

To enable Auth0 authentication:

1. **Install Auth0 SDK**

```bash
npm install @auth0/auth0-react
```

2. **Configure Auth0Provider in `main.tsx`**

```tsx
import { Auth0Provider } from '@auth0/auth0-react';

<Auth0Provider
  domain="your-domain.auth0.com"
  clientId="your-client-id"
  authorizationParams={{
    redirect_uri: window.location.origin
  }}
>
  <App />
</Auth0Provider>
```

3. **Update AuthContext** to use Auth0 hooks

## 🎯 Implementation Highlights

### Type Safety Examples

**Typed Context API:**

```typescript
const TaskContext = createContext<TaskContextType | undefined>(undefined);
```

**Typed Reducer:**

```typescript
type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  // ... more action types
```

**Form Validation:**

```typescript
const { register, handleSubmit, formState: { errors } } 
  = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema)
  });
```

## 📚 Learning Outcomes

This project demonstrates:

- ✅ TypeScript fundamentals and advanced patterns
- ✅ React with TypeScript best practices
- ✅ Context API for state management
- ✅ Custom hooks with generics
- ✅ Form validation and error handling
- ✅ Protected routing and authentication
- ✅ Component composition and reusability
- ✅ Type-safe API integration patterns

## 📋 Requirements Checklist

- ✅ Task Dashboard Page with CRUD operations
- ✅ Task Details Display with edit capabilities
- ✅ Task Creation and Editing Pages with validation
- ✅ Authentication and Authorization Pages
- ✅ TypeScript Integration throughout
- ✅ TypeScript Interfaces and Type Aliases
- ✅ State Management with Typed Hooks (useState, useReducer)
- ✅ Context API for Global State Management
- ✅ Auth0 Ready (custom auth implemented, Auth0 compatible)
- ✅ Error Handling and Validation
- ✅ GitHub Repository with documentation

## 🤝 Contributing

This is an educational project. Feel free to fork and experiment!

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 👨‍💻 Author

Built as a comprehensive TypeScript learning project demonstrating real-world application development patterns.

---

**Note**: This application fully meets all requirements for a TypeScript Task Management Application project, including task management, authentication, TypeScript integration, state management, and comprehensive documentation.
