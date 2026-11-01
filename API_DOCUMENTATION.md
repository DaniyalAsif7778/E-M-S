# Employee Management System - API Endpoints & Database Schema

## 📊 Complete Data Structures Reference

All TypeScript interfaces and types are available in `/src/types/index.ts`

---

## 🔐 AUTHENTICATION ENDPOINTS

### POST `/api/auth/register`
Register a new user
```typescript
Request: RegisterData
Response: ApiResponse<AuthUser>
```

### POST `/api/auth/login`
Login user
```typescript
Request: LoginCredentials
Response: ApiResponse<AuthUser>
```

### POST `/api/auth/logout`
Logout user
```typescript
Request: { refreshToken: string }
Response: ApiResponse<{ success: true }>
```

### POST `/api/auth/refresh`
Refresh access token
```typescript
Request: { refreshToken: string }
Response: ApiResponse<{ token: string }>
```

### POST `/api/auth/forgot-password`
Request password reset
```typescript
Request: { email: string }
Response: ApiResponse<{ message: string }>
```

### POST `/api/auth/reset-password`
Reset password with token
```typescript
Request: { token: string; newPassword: string }
Response: ApiResponse<{ message: string }>
```

---

## 👥 EMPLOYEE ENDPOINTS

### GET `/api/employees`
Get all employees with filters
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Employee>>
```

### GET `/api/employees/:id`
Get employee by ID
```typescript
Response: ApiResponse<Employee>
```

### POST `/api/employees`
Create new employee
```typescript
Request: EmployeeFormData
Response: ApiResponse<Employee>
```

### PUT `/api/employees/:id`
Update employee
```typescript
Request: Partial<EmployeeFormData>
Response: ApiResponse<Employee>
```

### DELETE `/api/employees/:id`
Delete employee
```typescript
Response: ApiResponse<{ message: string }>
```

### GET `/api/employees/:id/performance`
Get employee performance report
```typescript
Query: { period: ReportPeriod; startDate?: string; endDate?: string }
Response: ApiResponse<PerformanceReport>
```

### GET `/api/employees/:id/tasks`
Get employee tasks
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Task>>
```

### GET `/api/employees/:id/leave-balance`
Get employee leave balance
```typescript
Response: ApiResponse<LeaveBalance>
```

---

## 🏢 DEPARTMENT ENDPOINTS

### GET `/api/departments`
Get all departments
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Department>>
```

### GET `/api/departments/:id`
Get department by ID
```typescript
Response: ApiResponse<Department>
```

### POST `/api/departments`
Create department
```typescript
Request: {
  name: string;
  code: string;
  description?: string;
  headOfDepartmentId: string;
  budget: number;
  color: string;
  icon: string;
}
Response: ApiResponse<Department>
```

### PUT `/api/departments/:id`
Update department
```typescript
Request: Partial<Department>
Response: ApiResponse<Department>
```

### DELETE `/api/departments/:id`
Delete department
```typescript
Response: ApiResponse<{ message: string }>
```

### GET `/api/departments/:id/stats`
Get department statistics
```typescript
Response: ApiResponse<DepartmentStats>
```

### GET `/api/departments/:id/employees`
Get department employees
```typescript
Query: PaginationParams
Response: ApiResponse<PaginatedResponse<Employee>>
```

### GET `/api/departments/:id/report`
Get department report
```typescript
Query: { period: ReportPeriod; startDate?: string; endDate?: string }
Response: ApiResponse<DepartmentReport>
```

---

## ✅ TASK ENDPOINTS

### GET `/api/tasks`
Get all tasks
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Task>>
```

### GET `/api/tasks/:id`
Get task by ID
```typescript
Response: ApiResponse<Task>
```

### POST `/api/tasks`
Create task
```typescript
Request: TaskFormData
Response: ApiResponse<Task>
```

### PUT `/api/tasks/:id`
Update task
```typescript
Request: Partial<TaskFormData>
Response: ApiResponse<Task>
```

### DELETE `/api/tasks/:id`
Delete task
```typescript
Response: ApiResponse<{ message: string }>
```

### PATCH `/api/tasks/:id/status`
Update task status
```typescript
Request: { status: TaskStatus }
Response: ApiResponse<Task>
```

### POST `/api/tasks/:id/comments`
Add comment to task
```typescript
Request: { text: string; mentions?: string[] }
Response: ApiResponse<Comment>
```

### POST `/api/tasks/:id/attachments`
Add attachment to task
```typescript
Request: FormData (file)
Response: ApiResponse<Attachment>
```

### GET `/api/tasks/:id/subtasks`
Get task subtasks
```typescript
Response: ApiResponse<SubTask[]>
```

### POST `/api/tasks/:id/subtasks`
Add subtask
```typescript
Request: { title: string }
Response: ApiResponse<SubTask>
```

---

## 💬 MESSAGE ENDPOINTS

### GET `/api/messages/conversations`
Get all conversations
```typescript
Query: { search?: string }
Response: ApiResponse<Conversation[]>
```

### GET `/api/messages/conversations/:id`
Get conversation by ID
```typescript
Response: ApiResponse<Conversation>
```

### POST `/api/messages/conversations`
Create new conversation
```typescript
Request: { 
  participantIds: string[]; 
  isGroup?: boolean; 
  name?: string; 
}
Response: ApiResponse<Conversation>
```

### GET `/api/messages/conversations/:id/messages`
Get messages in conversation
```typescript
Query: PaginationParams
Response: ApiResponse<PaginatedResponse<Message>>
```

### POST `/api/messages/conversations/:id/messages`
Send message
```typescript
Request: { 
  text: string; 
  type?: MessageType;
  replyTo?: string;
  attachments?: FormData;
}
Response: ApiResponse<Message>
```

### PATCH `/api/messages/:id`
Update message
```typescript
Request: { text: string }
Response: ApiResponse<Message>
```

### DELETE `/api/messages/:id`
Delete message
```typescript
Response: ApiResponse<{ message: string }>
```

### PATCH `/api/messages/:id/read`
Mark message as read
```typescript
Response: ApiResponse<Message>
```

### POST `/api/messages/:id/reactions`
Add reaction to message
```typescript
Request: { emoji: string }
Response: ApiResponse<MessageReaction>
```

---

## 🔔 NOTIFICATION ENDPOINTS

### GET `/api/notifications`
Get user notifications
```typescript
Query: { 
  type?: NotificationType[];
  read?: boolean;
  page?: number;
  pageSize?: number;
}
Response: ApiResponse<PaginatedResponse<Notification>>
```

### GET `/api/notifications/:id`
Get notification by ID
```typescript
Response: ApiResponse<Notification>
```

### PATCH `/api/notifications/:id/read`
Mark notification as read
```typescript
Response: ApiResponse<Notification>
```

### PATCH `/api/notifications/read-all`
Mark all notifications as read
```typescript
Response: ApiResponse<{ count: number }>
```

### DELETE `/api/notifications/:id`
Delete notification
```typescript
Response: ApiResponse<{ message: string }>
```

### GET `/api/notifications/unread-count`
Get unread notification count
```typescript
Response: ApiResponse<{ count: number }>
```

### GET `/api/notifications/settings`
Get notification settings
```typescript
Response: ApiResponse<NotificationSettings>
```

### PUT `/api/notifications/settings`
Update notification settings
```typescript
Request: Partial<NotificationSettings>
Response: ApiResponse<NotificationSettings>
```

---

## 📢 ANNOUNCEMENT ENDPOINTS

### GET `/api/announcements`
Get all announcements
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Announcement>>
```

### GET `/api/announcements/:id`
Get announcement by ID
```typescript
Response: ApiResponse<Announcement>
```

### POST `/api/announcements`
Create announcement
```typescript
Request: AnnouncementFormData
Response: ApiResponse<Announcement>
```

### PUT `/api/announcements/:id`
Update announcement
```typescript
Request: Partial<AnnouncementFormData>
Response: ApiResponse<Announcement>
```

### DELETE `/api/announcements/:id`
Delete announcement
```typescript
Response: ApiResponse<{ message: string }>
```

### POST `/api/announcements/:id/view`
Increment view count
```typescript
Response: ApiResponse<Announcement>
```

### POST `/api/announcements/:id/like`
Like/unlike announcement
```typescript
Response: ApiResponse<Announcement>
```

### POST `/api/announcements/:id/comments`
Add comment
```typescript
Request: { text: string }
Response: ApiResponse<AnnouncementComment>
```

---

## 🏖️ LEAVE ENDPOINTS

### GET `/api/leave`
Get all leave requests
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Leave>>
```

### GET `/api/leave/:id`
Get leave request by ID
```typescript
Response: ApiResponse<Leave>
```

### POST `/api/leave`
Create leave request
```typescript
Request: LeaveFormData
Response: ApiResponse<Leave>
```

### PUT `/api/leave/:id`
Update leave request
```typescript
Request: Partial<LeaveFormData>
Response: ApiResponse<Leave>
```

### DELETE `/api/leave/:id`
Cancel leave request
```typescript
Response: ApiResponse<{ message: string }>
```

### PATCH `/api/leave/:id/approve`
Approve leave request
```typescript
Request: { comments?: string }
Response: ApiResponse<Leave>
```

### PATCH `/api/leave/:id/reject`
Reject leave request
```typescript
Request: { reason: string }
Response: ApiResponse<Leave>
```

### GET `/api/leave/balance/:userId`
Get leave balance
```typescript
Query: { year?: number }
Response: ApiResponse<LeaveBalance>
```

### GET `/api/leave/team`
Get team leave calendar
```typescript
Query: { startDate: string; endDate: string }
Response: ApiResponse<Leave[]>
```

---

## 📅 SCHEDULE ENDPOINTS

### GET `/api/schedule`
Get user schedule
```typescript
Query: { startDate: string; endDate: string }
Response: ApiResponse<ScheduleEvent[]>
```

### GET `/api/schedule/events/:id`
Get event by ID
```typescript
Response: ApiResponse<ScheduleEvent>
```

### POST `/api/schedule/events`
Create event
```typescript
Request: {
  title: string;
  description?: string;
  type: EventType;
  startTime: string;
  endTime: string;
  location: string;
  attendeeIds: string[];
  reminders?: EventReminder[];
}
Response: ApiResponse<ScheduleEvent>
```

### PUT `/api/schedule/events/:id`
Update event
```typescript
Request: Partial<ScheduleEvent>
Response: ApiResponse<ScheduleEvent>
```

### DELETE `/api/schedule/events/:id`
Delete event
```typescript
Response: ApiResponse<{ message: string }>
```

### GET `/api/schedule/work-schedule/:userId`
Get work schedule
```typescript
Response: ApiResponse<WorkSchedule>
```

### PUT `/api/schedule/work-schedule/:userId`
Update work schedule
```typescript
Request: Partial<WorkSchedule>
Response: ApiResponse<WorkSchedule>
```

---

## 📊 REPORTS & ANALYTICS ENDPOINTS

### GET `/api/reports/overview`
Get dashboard overview
```typescript
Query: { period: ReportPeriod; startDate?: string; endDate?: string }
Response: ApiResponse<{
  totalEmployees: number;
  activeTasks: number;
  completionRate: number;
  departments: number;
  trends: TrendData[];
}>
```

### GET `/api/reports/employee-performance`
Get employee performance report
```typescript
Query: { 
  employeeId?: string; 
  period: ReportPeriod;
  startDate?: string;
  endDate?: string;
}
Response: ApiResponse<PerformanceReport | PerformanceReport[]>
```

### GET `/api/reports/department-performance`
Get department performance
```typescript
Query: { 
  departmentId?: string;
  period: ReportPeriod;
  startDate?: string;
  endDate?: string;
}
Response: ApiResponse<DepartmentReport | DepartmentReport[]>
```

### GET `/api/reports/task-analytics`
Get task analytics
```typescript
Query: { period: ReportPeriod; departmentId?: string }
Response: ApiResponse<{
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  overdueTasks: number;
  distribution: ChartData[];
  trends: TimeSeriesData[];
}>
```

### GET `/api/reports/attendance`
Get attendance report
```typescript
Query: { 
  startDate: string; 
  endDate: string; 
  departmentId?: string;
}
Response: ApiResponse<{
  employeeId: string;
  employeeName: string;
  analysis: AttendanceAnalysis;
}[]>
```

### GET `/api/reports/leave-analytics`
Get leave analytics
```typescript
Query: { year: number; departmentId?: string }
Response: ApiResponse<{
  totalLeaves: number;
  approvedLeaves: number;
  pendingLeaves: number;
  byType: ChartData[];
  byDepartment: ChartData[];
  trends: TimeSeriesData[];
}>
```

### GET `/api/reports/productivity`
Get productivity metrics
```typescript
Query: { period: ReportPeriod }
Response: ApiResponse<{
  overallProductivity: number;
  weeklyTrends: TimeSeriesData[];
  topPerformers: EmployeePerformance[];
  departmentComparison: ComparisonData[];
}>
```

### POST `/api/reports/export`
Export report
```typescript
Request: {
  reportType: string;
  format: 'pdf' | 'csv' | 'xlsx';
  filters: FilterParams;
}
Response: Blob (file download)
```

---

## ⚙️ SETTINGS ENDPOINTS

### GET `/api/settings/system`
Get system settings
```typescript
Response: ApiResponse<SystemSettings>
```

### PUT `/api/settings/system`
Update system settings
```typescript
Request: Partial<SystemSettings>
Response: ApiResponse<SystemSettings>
```

### GET `/api/settings/user`
Get user settings
```typescript
Response: ApiResponse<UserSettings>
```

### PUT `/api/settings/user`
Update user settings
```typescript
Request: Partial<UserSettings>
Response: ApiResponse<UserSettings>
```

### GET `/api/settings/roles`
Get all roles and permissions
```typescript
Response: ApiResponse<{
  roleId: string;
  roleName: string;
  permissions: string[];
}[]>
```

### POST `/api/settings/roles`
Create new role
```typescript
Request: {
  roleName: string;
  permissions: string[];
}
Response: ApiResponse<Role>
```

---

## 📝 ACTIVITY & AUDIT ENDPOINTS

### GET `/api/activity`
Get activity log
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<Activity>>
```

### GET `/api/audit`
Get audit log (admin only)
```typescript
Query: FilterParams & PaginationParams
Response: ApiResponse<PaginatedResponse<AuditLog>>
```

---

## 🔍 SEARCH ENDPOINTS

### GET `/api/search`
Global search
```typescript
Query: { 
  q: string; 
  types?: string[]; // 'employees', 'tasks', 'departments', etc.
  limit?: number;
}
Response: ApiResponse<{
  employees: Employee[];
  tasks: Task[];
  departments: Department[];
  announcements: Announcement[];
}>
```

---

## 🗄️ DATABASE SCHEMA

### Tables Structure

```sql
-- Users & Authentication
users (id, email, password_hash, first_name, last_name, role, created_at, updated_at)
sessions (id, user_id, token, refresh_token, expires_at, created_at)

-- Employees
employees (id, employee_id, user_id, department_id, position, status, salary, hire_date, location, manager_id, created_at, updated_at)
emergency_contacts (id, employee_id, name, relationship, phone, email)

-- Departments
departments (id, name, code, description, head_id, budget, budget_used, color, icon, location, created_at, updated_at)

-- Tasks
tasks (id, task_id, name, description, status, priority, category, assignee_id, creator_id, due_date, start_date, completed_date, estimated_hours, actual_hours, progress, created_at, updated_at)
task_comments (id, task_id, author_id, text, created_at, updated_at)
task_attachments (id, task_id, name, type, size, url, uploaded_by, uploaded_at)
task_subtasks (id, task_id, title, completed, completed_at)

-- Messages
conversations (id, name, is_group, created_at, updated_at)
conversation_participants (id, conversation_id, user_id, joined_at, last_read_at)
messages (id, conversation_id, sender_id, text, type, read, edited, created_at, updated_at)
message_attachments (id, message_id, type, name, url, size, thumbnail_url)
message_reactions (id, message_id, user_id, emoji, created_at)

-- Notifications
notifications (id, user_id, type, title, message, icon, color, link, read, priority, data, created_by, created_at)
notification_settings (user_id, email_notifications, push_notifications, task_updates, message_alerts, announcement_alerts, leave_updates, schedule_reminders, mention_alerts, quiet_hours_enabled, quiet_hours_start, quiet_hours_end)

-- Announcements
announcements (id, title, content, category, priority, author_id, is_pinned, publish_date, expiry_date, views, status, created_at, updated_at)
announcement_comments (id, announcement_id, author_id, text, likes, created_at)
announcement_attachments (id, announcement_id, attachment_id)

-- Leave Management
leave_requests (id, leave_id, employee_id, type, status, start_date, end_date, days, reason, approver_id, approved_date, rejection_reason, created_at, updated_at)
leave_balances (id, user_id, year, total, used, remaining, pending)

-- Schedule & Calendar
schedule_events (id, title, description, type, start_time, end_time, duration, location, organizer_id, status, is_recurring, recurrence_rule, color, meeting_link, created_at, updated_at)
event_attendees (id, event_id, user_id, status)
event_reminders (id, event_id, time, method, sent)

-- Reports & Analytics
performance_reports (id, employee_id, period, start_date, end_date, metrics, generated_at)
goals (id, employee_id, title, description, target_date, status, progress, category, created_at, updated_at)

-- Settings
system_settings (id, key, value, updated_at)
user_settings (user_id, theme, language, display_settings, privacy_settings, updated_at)

-- Activity & Audit
activity_log (id, user_id, action, resource, resource_id, description, metadata, ip_address, user_agent, timestamp)
audit_log (id, user_id, action, resource, resource_id, description, severity, changes, ip_address, timestamp)

-- File Storage
files (id, name, type, size, url, uploaded_by, uploaded_at)
```

---

## 🔐 Authentication Flow

1. User logs in → Receives JWT access token (15 min) + refresh token (7 days)
2. Access token stored in memory, refresh token in httpOnly cookie
3. On token expiry → Use refresh token to get new access token
4. All API requests include: `Authorization: Bearer {access_token}`

---

## 📦 Response Format Standards

### Success Response
```typescript
{
  success: true,
  data: T,
  message?: string,
  timestamp: "2026-04-02T10:30:00Z"
}
```

### Error Response
```typescript
{
  success: false,
  error: {
    code: "ERROR_CODE",
    message: "Human readable error",
    details?: any
  },
  timestamp: "2026-04-02T10:30:00Z"
}
```

### Validation Error Response
```typescript
{
  success: false,
  message: "Validation failed",
  errors: [
    { field: "email", message: "Invalid email format" },
    { field: "password", message: "Password too short" }
  ],
  timestamp: "2026-04-02T10:30:00Z"
}
```

---

## 🚀 WebSocket Events (Real-time)

### Connection
```typescript
ws://api.example.com/ws?token={access_token}
```

### Events
- `message:new` - New message received
- `message:read` - Message marked as read
- `notification:new` - New notification
- `task:updated` - Task status changed
- `user:online` - User came online
- `user:offline` - User went offline
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
