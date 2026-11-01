# Employee Management System - Quick Reference Guide

## 📚 Complete Data Structures Package

This guide provides quick access to all data structures, API endpoints, and database schemas for the Employee Management System.

---

## 📁 File Locations

### 1. **TypeScript Types & Interfaces**
**File:** `/src/types/index.ts`

Contains all TypeScript interfaces and types:
- ✅ User & Authentication types
- ✅ Employee & Department types
- ✅ Task management types
- ✅ Messaging system types
- ✅ Notification types
- ✅ Announcement types
- ✅ Leave management types
- ✅ Schedule & Calendar types
- ✅ Reports & Analytics types
- ✅ Settings types
- ✅ Activity & Audit log types
- ✅ API response types
- ✅ Form data types
- ✅ Utility types

**Import Example:**
```typescript
import { 
  Employee, 
  Task, 
  Message, 
  Notification,
  Department,
  Leave,
  ScheduleEvent 
} from '@/types';
```

### 2. **API Documentation**
**File:** `/API_DOCUMENTATION.md`

Complete API endpoint reference:
- 🔐 Authentication endpoints
- 👥 Employee management
- 🏢 Department management
- ✅ Task management
- 💬 Messaging system
- 🔔 Notifications
- 📢 Announcements
- 🏖️ Leave management
- 📅 Schedule & Calendar
- 📊 Reports & Analytics
- ⚙️ Settings & Configuration
- 📝 Activity & Audit logs
- 🔍 Search functionality
- 🚀 WebSocket events

### 3. **Database Schema**
**File:** `/DATABASE_SCHEMA.md`

Complete SQL database schema:
- 🗄️ Table definitions with constraints
- 🔗 Relationships and foreign keys
- 📇 Indexes for performance
- 🔄 Triggers and functions
- 📋 Views for common queries
- 🔒 Row Level Security policies

---

## 🎯 Common Use Cases

### 1. Creating a New Employee
```typescript
// Type Definition
import { EmployeeFormData, ApiResponse, Employee } from '@/types';

// API Request
const createEmployee = async (data: EmployeeFormData): Promise<ApiResponse<Employee>> => {
  const response = await fetch('/api/employees', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return response.json();
};

// Usage
const newEmployee: EmployeeFormData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@company.com',
  phone: '+1234567890',
  departmentId: 'dept-uuid',
  position: 'Software Engineer',
  role: 'employee',
  hireDate: '2026-04-01',
  location: 'New York'
};

const result = await createEmployee(newEmployee);
```

### 2. Fetching Tasks with Filters
```typescript
import { Task, PaginatedResponse, FilterParams } from '@/types';

const getTasks = async (filters: FilterParams) => {
  const params = new URLSearchParams({
    page: '1',
    pageSize: '20',
    status: filters.status?.join(',') || '',
    priority: filters.priority?.join(',') || '',
    sortBy: filters.sortBy || 'dueDate',
    sortOrder: filters.sortOrder || 'asc'
  });

  const response = await fetch(`/api/tasks?${params}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  return response.json() as Promise<ApiResponse<PaginatedResponse<Task>>>;
};
```

### 3. Sending a Message
```typescript
import { Message, ApiResponse } from '@/types';

const sendMessage = async (conversationId: string, text: string) => {
  const response = await fetch(`/api/messages/conversations/${conversationId}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ text, type: 'text' })
  });
  
  return response.json() as Promise<ApiResponse<Message>>;
};
```

### 4. Creating a Leave Request
```typescript
import { LeaveFormData, Leave, ApiResponse } from '@/types';

const requestLeave = async (data: LeaveFormData) => {
  const formData = new FormData();
  formData.append('type', data.type);
  formData.append('startDate', data.startDate);
  formData.append('endDate', data.endDate);
  formData.append('reason', data.reason);
  
  if (data.attachments) {
    data.attachments.forEach(file => {
      formData.append('attachments', file);
    });
  }

  const response = await fetch('/api/leave', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: formData
  });
  
  return response.json() as Promise<ApiResponse<Leave>>;
};
```

### 5. Fetching Notifications
```typescript
import { Notification, PaginatedResponse } from '@/types';

const getNotifications = async (type?: string[], read?: boolean) => {
  const params = new URLSearchParams({
    page: '1',
    pageSize: '20',
    ...(type && { type: type.join(',') }),
    ...(read !== undefined && { read: read.toString() })
  });

  const response = await fetch(`/api/notifications?${params}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  return response.json() as Promise<ApiResponse<PaginatedResponse<Notification>>>;
};
```

---

## 🔄 State Management Examples

### React Query Integration
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Task, TaskFormData } from '@/types';

// Fetch tasks
export const useTasks = (filters: FilterParams) => {
  return useQuery({
    queryKey: ['tasks', filters],
    queryFn: () => getTasks(filters)
  });
};

// Create task
export const useCreateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: TaskFormData) => createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });
};

// Update task status
export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) => 
      updateTaskStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });
};
```

### Zustand Store Example
```typescript
import { create } from 'zustand';
import { User, Notification } from '@/types';

interface AppState {
  user: User | null;
  notifications: Notification[];
  unreadCount: number;
  setUser: (user: User | null) => void;
  addNotification: (notification: Notification) => void;
  markAllAsRead: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  notifications: [],
  unreadCount: 0,
  
  setUser: (user) => set({ user }),
  
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
    unreadCount: state.unreadCount + 1
  })),
  
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0
  }))
}));
```

---

## 🎨 Component Prop Types

### Common Component Props
```typescript
import { Employee, Task, Department } from '@/types';

// Employee Card Component
interface EmployeeCardProps {
  employee: Employee;
  onEdit?: (employee: Employee) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

// Task List Component
interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onTaskClick: (task: Task) => void;
  loading?: boolean;
}

// Department Selector
interface DepartmentSelectorProps {
  departments: Department[];
  value: string;
  onChange: (departmentId: string) => void;
  placeholder?: string;
  disabled?: boolean;
}
```

---

## 🔐 Authentication Flow

### Login Flow
```typescript
import { LoginCredentials, AuthUser, ApiResponse } from '@/types';

const login = async (credentials: LoginCredentials): Promise<ApiResponse<AuthUser>> => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  
  const data = await response.json();
  
  if (data.success && data.data) {
    // Store tokens
    localStorage.setItem('accessToken', data.data.token);
    localStorage.setItem('refreshToken', data.data.refreshToken);
    
    // Store user data
    localStorage.setItem('user', JSON.stringify(data.data));
  }
  
  return data;
};
```

### Protected API Request
```typescript
const makeAuthenticatedRequest = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  if (response.status === 401) {
    // Token expired, refresh it
    await refreshToken();
    // Retry request
    return makeAuthenticatedRequest(url, options);
  }
  
  return response.json();
};
```

---

## 📊 Chart Data Formatting

### Format Data for Recharts
```typescript
import { ChartData, TimeSeriesData, EmployeePerformance } from '@/types';

// Bar Chart Data
const formatDepartmentData = (departments: Department[]): ChartData[] => {
  return departments.map(dept => ({
    name: dept.name,
    value: dept.completionRate || 0,
    color: dept.color
  }));
};

// Line Chart Data
const formatTrendData = (data: TrendData[]): TimeSeriesData[] => {
  return data.map(item => ({
    date: item.period,
    value: item.value,
    metric: item.metric
  }));
};

// Pie Chart Data
const formatTaskDistribution = (tasks: Task[]): ChartData[] => {
  const distribution = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(distribution).map(([status, count]) => ({
    name: status,
    value: count
  }));
};
```

---

## 🧪 Mock Data Generators

### Generate Mock Employee
```typescript
import { Employee } from '@/types';

const generateMockEmployee = (id: number): Employee => ({
  id: `emp-${id}`,
  employeeId: `EMP${String(id).padStart(4, '0')}`,
  firstName: `First${id}`,
  lastName: `Last${id}`,
  fullName: `First${id} Last${id}`,
  email: `employee${id}@company.com`,
  phone: `+1234567${String(id).padStart(4, '0')}`,
  department: 'Engineering',
  departmentId: 'dept-eng',
  position: 'Software Engineer',
  role: 'employee',
  status: 'active',
  hireDate: '2026-01-01',
  location: 'New York',
  performanceRating: 4.5,
  completionRate: 92.5,
  tasksCompleted: 45,
  totalTasks: 50,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});
```

### Generate Mock Tasks
```typescript
import { Task, TaskStatus, TaskPriority } from '@/types';

const statuses: TaskStatus[] = ['pending', 'in-progress', 'done', 'overdue'];
const priorities: TaskPriority[] = ['low', 'medium', 'high', 'urgent'];

const generateMockTask = (id: number): Task => ({
  id: `task-${id}`,
  taskId: `TASK-${String(id).padStart(4, '0')}`,
  name: `Task ${id}`,
  description: `Description for task ${id}`,
  status: statuses[Math.floor(Math.random() * statuses.length)],
  priority: priorities[Math.floor(Math.random() * priorities.length)],
  category: 'Development',
  assignee: 'John Doe',
  assigneeId: 'user-1',
  creator: 'Admin User',
  creatorId: 'user-admin',
  dueDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  progress: Math.floor(Math.random() * 100),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});
```

---

## 🚀 Performance Tips

### 1. Pagination Best Practices
```typescript
// Always use pagination for large datasets
const defaultPagination: PaginationParams = {
  page: 1,
  pageSize: 20
};

// Implement infinite scroll
const useInfiniteEmployees = () => {
  return useInfiniteQuery({
    queryKey: ['employees'],
    queryFn: ({ pageParam = 1 }) => 
      getEmployees({ page: pageParam, pageSize: 20 }),
    getNextPageParam: (lastPage) => 
      lastPage.pagination.hasNext ? lastPage.pagination.page + 1 : undefined
  });
};
```

### 2. Optimistic Updates
```typescript
const useUpdateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateTask,
    onMutate: async (newTask) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      
      // Snapshot previous value
      const previous = queryClient.getQueryData(['tasks']);
      
      // Optimistically update
      queryClient.setQueryData(['tasks'], (old: any) => ({
        ...old,
        data: old.data.map((task: Task) => 
          task.id === newTask.id ? { ...task, ...newTask } : task
        )
      }));
      
      return { previous };
    },
    onError: (err, newTask, context) => {
      // Rollback on error
      queryClient.setQueryData(['tasks'], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    }
  });
};
```

### 3. Debounced Search
```typescript
import { useDebounce } from '@/hooks/useDebounce';

const SearchComponent = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  
  const { data } = useQuery({
    queryKey: ['employees', debouncedSearch],
    queryFn: () => getEmployees({ search: debouncedSearch }),
    enabled: debouncedSearch.length > 2
  });
  
  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search employees..."
    />
  );
};
```

---

## 📚 Additional Resources

### Import Paths
```typescript
// Types
import { Employee, Task } from '@/types';

// API Functions
import { getEmployees, createTask } from '@/api';

// Hooks
import { useAuth, useTasks } from '@/hooks';

// Components
import { EmployeeCard, TaskList } from '@/components';

// Utils
import { formatDate, calculateDays } from '@/utils';
```

### Environment Variables
```env
# API Configuration
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws

# Authentication
VITE_JWT_SECRET=your-secret-key
VITE_JWT_EXPIRES_IN=15m
VITE_REFRESH_TOKEN_EXPIRES_IN=7d

# File Upload
VITE_MAX_FILE_SIZE=10485760
VITE_ALLOWED_FILE_TYPES=image/*,application/pdf

# Features
VITE_ENABLE_MESSAGING=true
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_ANALYTICS=true
```

---

## 🎯 Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Generate types from API
npm run generate:types

# Run database migrations
npm run db:migrate

# Seed database
npm run db:seed
```

---

**Need Help?** Refer to:
- `/src/types/index.ts` - All TypeScript types
- `/API_DOCUMENTATION.md` - Complete API reference
- `/DATABASE_SCHEMA.md` - Database structure

Happy coding! 🚀
