# Database Schema - Employee Management System

## Complete SQL Database Schema with Relationships

---

## ORGANIZATIONS & TENANCY

Organizations are the top-level tenant boundary. Every business record belongs to one
organization. An owner or admin account can administer exactly one organization.

### organizations
Primary workspace and tenant record
```sql
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  work_email VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  company_size VARCHAR(20) NOT NULL CHECK (
    company_size IN ('micro', 'small', 'medium', 'large', 'enterprise')
  ),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (
    status IN ('active', 'suspended', 'archived')
  ),
  timezone VARCHAR(100) NOT NULL DEFAULT 'UTC',
  description TEXT,
  phone VARCHAR(30),
  website VARCHAR(500),
  logo_url VARCHAR(500),
  cover_image_url VARCHAR(500),
  address JSONB,
  settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_organizations_status ON organizations(status);
CREATE INDEX idx_organizations_work_email ON organizations(work_email);
```

---

## 🔐 AUTHENTICATION & USERS

### users
Primary table for all system users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'employee', 'manager', 'hr')),
  phone VARCHAR(20),
  avatar_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true,
  email_verified BOOLEAN DEFAULT false,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

### sessions
User authentication sessions
```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  access_token VARCHAR(500) NOT NULL,
  refresh_token VARCHAR(500) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_access_token ON sessions(access_token);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
```

### password_resets
Password reset tokens
```sql
CREATE TABLE password_resets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(255) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  used BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_password_resets_token ON password_resets(token);
CREATE INDEX idx_password_resets_user_id ON password_resets(user_id);
```

### organization_memberships
Maps users to organizations and grants organization-scoped access
```sql
CREATE TABLE organization_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (
    role IN ('owner', 'admin', 'hr', 'manager', 'employee')
  ),
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (
    status IN ('invited', 'active', 'suspended')
  ),
  is_default BOOLEAN NOT NULL DEFAULT false,
  invited_by UUID REFERENCES users(id) ON DELETE SET NULL,
  joined_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(organization_id, user_id)
);

CREATE INDEX idx_organization_memberships_user
  ON organization_memberships(user_id);
CREATE INDEX idx_organization_memberships_organization_role
  ON organization_memberships(organization_id, role);

-- An owner or admin account can control only one organization.
CREATE UNIQUE INDEX idx_one_admin_organization_per_user
  ON organization_memberships(user_id)
  WHERE role IN ('owner', 'admin') AND status = 'active';
```

---

## 👥 EMPLOYEES & DEPARTMENTS

### departments
Company departments
```sql
CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  code VARCHAR(20) NOT NULL UNIQUE,
  description TEXT,
  head_of_department_id UUID REFERENCES users(id),
  budget DECIMAL(15, 2) DEFAULT 0,
  budget_used DECIMAL(15, 2) DEFAULT 0,
  color VARCHAR(7) NOT NULL,
  icon VARCHAR(50),
  location VARCHAR(200),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_departments_code ON departments(code);
CREATE INDEX idx_departments_head_id ON departments(head_of_department_id);
```

### employees
Employee details and information
```sql
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id VARCHAR(50) NOT NULL UNIQUE,
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  department_id UUID REFERENCES departments(id),
  position VARCHAR(100) NOT NULL,
  status VARCHAR(50) NOT NULL CHECK (status IN ('active', 'inactive', 'on-leave', 'terminated')),
  salary DECIMAL(12, 2),
  hire_date DATE NOT NULL,
  termination_date DATE,
  location VARCHAR(200),
  manager_id UUID REFERENCES employees(id),
  date_of_birth DATE,
  address_street VARCHAR(200),
  address_city VARCHAR(100),
  address_state VARCHAR(100),
  address_zip VARCHAR(20),
  address_country VARCHAR(100),
  bio TEXT,
  skills JSONB,
  performance_rating DECIMAL(3, 2),
  completion_rate DECIMAL(5, 2),
  tasks_completed INTEGER DEFAULT 0,
  total_tasks INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_employees_user_id ON employees(user_id);
CREATE INDEX idx_employees_department_id ON employees(department_id);
CREATE INDEX idx_employees_manager_id ON employees(manager_id);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_employees_employee_id ON employees(employee_id);
```

### emergency_contacts
Employee emergency contact information
```sql
CREATE TABLE emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  relationship VARCHAR(50) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_emergency_contacts_employee_id ON emergency_contacts(employee_id);
```

---

## ✅ TASKS & PROJECTS

### tasks
Task management
```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL CHECK (status IN ('pending', 'in-progress', 'done', 'cancelled', 'overdue', 'on-hold')),
  priority VARCHAR(20) NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category VARCHAR(100),
  assignee_id UUID NOT NULL REFERENCES users(id),
  creator_id UUID NOT NULL REFERENCES users(id),
  due_date TIMESTAMP NOT NULL,
  start_date TIMESTAMP,
  completed_date TIMESTAMP,
  estimated_hours DECIMAL(5, 2),
  actual_hours DECIMAL(5, 2),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  tags JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_assignee_id ON tasks(assignee_id);
CREATE INDEX idx_tasks_creator_id ON tasks(creator_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_priority ON tasks(priority);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
CREATE INDEX idx_tasks_task_id ON tasks(task_id);
```

### task_subtasks
Task sub-tasks
```sql
CREATE TABLE task_subtasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_subtasks_task_id ON task_subtasks(task_id);
```

### task_comments
Comments on tasks
```sql
CREATE TABLE task_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES users(id),
  text TEXT NOT NULL,
  mentions JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_comments_task_id ON task_comments(task_id);
CREATE INDEX idx_task_comments_author_id ON task_comments(author_id);
```

### task_attachments
File attachments for tasks
```sql
CREATE TABLE task_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  size BIGINT NOT NULL,
  url VARCHAR(500) NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES users(id),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_task_attachments_task_id ON task_attachments(task_id);
```

---

## 💬 MESSAGING SYSTEM

### conversations
Chat conversations
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200),
  is_group BOOLEAN DEFAULT false,
  avatar_url VARCHAR(500),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_conversations_created_by ON conversations(created_by);
```

### conversation_participants
Participants in conversations
```sql
CREATE TABLE conversation_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_read_at TIMESTAMP,
  is_admin BOOLEAN DEFAULT false,
  is_muted BOOLEAN DEFAULT false,
  UNIQUE(conversation_id, user_id)
);

CREATE INDEX idx_conversation_participants_conversation_id ON conversation_participants(conversation_id);
CREATE INDEX idx_conversation_participants_user_id ON conversation_participants(user_id);
```

### messages
Messages in conversations
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id),
  text TEXT NOT NULL,
  type VARCHAR(20) DEFAULT 'text' CHECK (type IN ('text', 'image', 'file', 'voice', 'video', 'system')),
  reply_to_id UUID REFERENCES messages(id),
  edited BOOLEAN DEFAULT false,
  edited_at TIMESTAMP,
  deleted BOOLEAN DEFAULT false,
  deleted_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);
```

### message_attachments
Attachments in messages
```sql
CREATE TABLE message_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL CHECK (type IN ('image', 'file', 'video', 'audio')),
  name VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  size BIGINT NOT NULL,
  thumbnail_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_message_attachments_message_id ON message_attachments(message_id);
```

### message_reactions
Emoji reactions to messages
```sql
CREATE TABLE message_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  emoji VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(message_id, user_id, emoji)
);

CREATE INDEX idx_message_reactions_message_id ON message_reactions(message_id);
```

---

## 🔔 NOTIFICATIONS

### notifications
User notifications
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('task', 'message', 'announcement', 'leave', 'schedule', 'system', 'mention', 'approval', 'reminder')),
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  icon VARCHAR(50),
  color VARCHAR(7),
  link VARCHAR(500),
  read BOOLEAN DEFAULT false,
  priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  action_required BOOLEAN DEFAULT false,
  data JSONB,
  created_by UUID REFERENCES users(id),
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
```

### notification_settings
User notification preferences
```sql
CREATE TABLE notification_settings (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  email_notifications BOOLEAN DEFAULT true,
  push_notifications BOOLEAN DEFAULT true,
  task_updates BOOLEAN DEFAULT true,
  message_alerts BOOLEAN DEFAULT true,
  announcement_alerts BOOLEAN DEFAULT true,
  leave_updates BOOLEAN DEFAULT true,
  schedule_reminders BOOLEAN DEFAULT true,
  mention_alerts BOOLEAN DEFAULT true,
  quiet_hours_enabled BOOLEAN DEFAULT false,
  quiet_hours_start TIME,
  quiet_hours_end TIME,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📢 ANNOUNCEMENTS

### announcements
Company announcements
```sql
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('general', 'hr', 'it', 'events', 'policy', 'urgent', 'celebration')),
  priority VARCHAR(20) NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
  author_id UUID NOT NULL REFERENCES users(id),
  is_pinned BOOLEAN DEFAULT false,
  publish_date TIMESTAMP NOT NULL,
  expiry_date TIMESTAMP,
  views INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  target_audience JSONB,
  tags JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_announcements_author_id ON announcements(author_id);
CREATE INDEX idx_announcements_category ON announcements(category);
CREATE INDEX idx_announcements_status ON announcements(status);
CREATE INDEX idx_announcements_publish_date ON announcements(publish_date);
```

### announcement_comments
Comments on announcements
```sql
CREATE TABLE announcement_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  announcement_id UUID NOT NULL REFERENCES announcements(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES users(id),
  text TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_announcement_comments_announcement_id ON announcement_comments(announcement_id);
CREATE INDEX idx_announcement_comments_author_id ON announcement_comments(author_id);
```

### announcement_views
Track who viewed announcements
```sql
CREATE TABLE announcement_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  announcement_id UUID NOT NULL REFERENCES announcements(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(announcement_id, user_id)
);

CREATE INDEX idx_announcement_views_announcement_id ON announcement_views(announcement_id);
CREATE INDEX idx_announcement_views_user_id ON announcement_views(user_id);
```

---

## 🏖️ LEAVE MANAGEMENT

### leave_requests
Employee leave requests
```sql
CREATE TABLE leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  leave_id VARCHAR(50) NOT NULL UNIQUE,
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL CHECK (type IN ('vacation', 'sick', 'personal', 'maternity', 'paternity', 'unpaid', 'bereavement', 'study')),
  status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days DECIMAL(4, 1) NOT NULL,
  reason TEXT NOT NULL,
  approver_id UUID REFERENCES users(id),
  approved_date TIMESTAMP,
  rejection_reason TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_leave_requests_employee_id ON leave_requests(employee_id);
CREATE INDEX idx_leave_requests_status ON leave_requests(status);
CREATE INDEX idx_leave_requests_start_date ON leave_requests(start_date);
CREATE INDEX idx_leave_requests_approver_id ON leave_requests(approver_id);
```

### leave_balances
Employee leave balances by year
```sql
CREATE TABLE leave_balances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  leave_type VARCHAR(50) NOT NULL,
  total_days DECIMAL(4, 1) NOT NULL,
  used_days DECIMAL(4, 1) DEFAULT 0,
  remaining_days DECIMAL(4, 1) NOT NULL,
  pending_days DECIMAL(4, 1) DEFAULT 0,
  UNIQUE(user_id, year, leave_type)
);

CREATE INDEX idx_leave_balances_user_id ON leave_balances(user_id);
CREATE INDEX idx_leave_balances_year ON leave_balances(year);
```

---

## 📅 SCHEDULE & CALENDAR

### schedule_events
Calendar events and meetings
```sql
CREATE TABLE schedule_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL CHECK (type IN ('meeting', 'task', 'event', 'reminder', 'break', 'training', 'interview')),
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP NOT NULL,
  duration INTEGER NOT NULL, -- in minutes
  location VARCHAR(200),
  organizer_id UUID NOT NULL REFERENCES users(id),
  status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in-progress', 'completed', 'cancelled')),
  is_recurring BOOLEAN DEFAULT false,
  recurrence_rule VARCHAR(200),
  color VARCHAR(7),
  meeting_link VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_schedule_events_organizer_id ON schedule_events(organizer_id);
CREATE INDEX idx_schedule_events_start_time ON schedule_events(start_time);
CREATE INDEX idx_schedule_events_type ON schedule_events(type);
```

### event_attendees
Event participants
```sql
CREATE TABLE event_attendees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES schedule_events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'tentative')),
  response_at TIMESTAMP,
  UNIQUE(event_id, user_id)
);

CREATE INDEX idx_event_attendees_event_id ON event_attendees(event_id);
CREATE INDEX idx_event_attendees_user_id ON event_attendees(user_id);
```

### event_reminders
Event reminder settings
```sql
CREATE TABLE event_reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES schedule_events(id) ON DELETE CASCADE,
  time_before INTEGER NOT NULL, -- minutes before event
  method VARCHAR(20) NOT NULL CHECK (method IN ('email', 'push', 'both')),
  sent BOOLEAN DEFAULT false,
  sent_at TIMESTAMP
);

CREATE INDEX idx_event_reminders_event_id ON event_reminders(event_id);
```

---

## 📊 REPORTS & ANALYTICS

### performance_reports
Employee performance reports
```sql
CREATE TABLE performance_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  period VARCHAR(20) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  overall_rating DECIMAL(3, 2),
  task_completion_rate DECIMAL(5, 2),
  on_time_delivery_rate DECIMAL(5, 2),
  quality_score DECIMAL(5, 2),
  productivity_score DECIMAL(5, 2),
  collaboration_score DECIMAL(5, 2),
  attendance_score DECIMAL(5, 2),
  metrics JSONB,
  strengths TEXT[],
  areas_for_improvement TEXT[],
  manager_comments TEXT,
  generated_by UUID REFERENCES users(id),
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_performance_reports_employee_id ON performance_reports(employee_id);
CREATE INDEX idx_performance_reports_period ON performance_reports(start_date, end_date);
```

### goals
Employee goals and objectives
```sql
CREATE TABLE goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  target_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'not-started' CHECK (status IN ('not-started', 'in-progress', 'completed', 'cancelled')),
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  category VARCHAR(100),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

CREATE INDEX idx_goals_employee_id ON goals(employee_id);
CREATE INDEX idx_goals_status ON goals(status);
```

---

## ⚙️ SETTINGS & CONFIGURATION

### system_settings
Global system settings
```sql
CREATE TABLE system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) NOT NULL UNIQUE,
  value JSONB NOT NULL,
  description TEXT,
  category VARCHAR(50),
  updated_by UUID REFERENCES users(id),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_system_settings_key ON system_settings(key);
CREATE INDEX idx_system_settings_category ON system_settings(category);
```

### user_settings
Individual user settings
```sql
CREATE TABLE user_settings (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  theme VARCHAR(20) DEFAULT 'dark',
  language VARCHAR(10) DEFAULT 'en',
  timezone VARCHAR(50) DEFAULT 'UTC',
  date_format VARCHAR(20) DEFAULT 'YYYY-MM-DD',
  time_format VARCHAR(10) DEFAULT '24h',
  display_settings JSONB,
  privacy_settings JSONB,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### roles_permissions
Role-based access control
```sql
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  permissions JSONB NOT NULL,
  is_system_role BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_roles (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  assigned_by UUID REFERENCES users(id),
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, role_id)
);
```

---

## 📝 ACTIVITY & AUDIT LOGS

### activity_log
User activity tracking
```sql
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(50) NOT NULL,
  resource VARCHAR(100) NOT NULL,
  resource_id UUID,
  description TEXT,
  metadata JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_log_user_id ON activity_log(user_id);
CREATE INDEX idx_activity_log_resource ON activity_log(resource, resource_id);
CREATE INDEX idx_activity_log_timestamp ON activity_log(timestamp);
```

### audit_log
Security and compliance audit log
```sql
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(50) NOT NULL,
  resource VARCHAR(100) NOT NULL,
  resource_id UUID,
  description TEXT,
  severity VARCHAR(20) CHECK (severity IN ('info', 'warning', 'error', 'critical')),
  changes JSONB,
  ip_address VARCHAR(45),
  user_agent TEXT,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_log_user_id ON audit_log(user_id);
CREATE INDEX idx_audit_log_severity ON audit_log(severity);
CREATE INDEX idx_audit_log_timestamp ON audit_log(timestamp);
```

---

## 📁 FILE STORAGE

### files
Centralized file storage tracking
```sql
CREATE TABLE files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  size BIGINT NOT NULL,
  url VARCHAR(500) NOT NULL,
  storage_path VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100),
  uploaded_by UUID NOT NULL REFERENCES users(id),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_accessed_at TIMESTAMP,
  is_public BOOLEAN DEFAULT false,
  metadata JSONB
);

CREATE INDEX idx_files_uploaded_by ON files(uploaded_by);
CREATE INDEX idx_files_type ON files(type);
CREATE INDEX idx_files_uploaded_at ON files(uploaded_at);
```

---

## 🔄 DATABASE FUNCTIONS & TRIGGERS

### Auto-update timestamp trigger
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Apply to other tables as needed...
```

### Calculate leave balance
```sql
CREATE OR REPLACE FUNCTION calculate_leave_balance()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'approved' THEN
    UPDATE leave_balances
    SET 
      used_days = used_days + NEW.days,
      remaining_days = total_days - (used_days + NEW.days)
    WHERE user_id = (SELECT user_id FROM employees WHERE id = NEW.employee_id)
      AND year = EXTRACT(YEAR FROM NEW.start_date)
      AND leave_type = NEW.type;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_leave_balance AFTER UPDATE ON leave_requests
  FOR EACH ROW EXECUTE FUNCTION calculate_leave_balance();
```

### Update task statistics
```sql
CREATE OR REPLACE FUNCTION update_employee_task_stats()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'done' AND OLD.status != 'done' THEN
    UPDATE employees
    SET 
      tasks_completed = tasks_completed + 1,
      completion_rate = ((tasks_completed + 1)::DECIMAL / NULLIF(total_tasks, 0)) * 100
    WHERE id = NEW.assignee_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_task_completion AFTER UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_employee_task_stats();
```

---

## 📋 VIEWS

### employee_overview
Combined employee information
```sql
CREATE VIEW employee_overview AS
SELECT 
  e.id,
  e.employee_id,
  u.first_name,
  u.last_name,
  u.email,
  u.phone,
  u.avatar_url,
  e.position,
  e.status,
  d.name as department_name,
  d.code as department_code,
  e.hire_date,
  e.performance_rating,
  e.completion_rate,
  e.tasks_completed,
  e.total_tasks
FROM employees e
JOIN users u ON e.user_id = u.id
LEFT JOIN departments d ON e.department_id = d.id;
```

### task_summary
Task details with assignee information
```sql
CREATE VIEW task_summary AS
SELECT 
  t.id,
  t.task_id,
  t.name,
  t.status,
  t.priority,
  t.due_date,
  u1.first_name || ' ' || u1.last_name as assignee_name,
  u2.first_name || ' ' || u2.last_name as creator_name,
  t.progress,
  t.created_at
FROM tasks t
JOIN users u1 ON t.assignee_id = u1.id
JOIN users u2 ON t.creator_id = u2.id;
```

---

## 🔒 ROW LEVEL SECURITY (RLS)

Enable RLS for sensitive tables:
```sql
-- SECURITY DEFINER avoids recursive membership RLS checks. In production,
-- restrict ownership of this function to the database service role.
CREATE OR REPLACE FUNCTION has_organization_role(
  check_organization_id UUID,
  allowed_roles TEXT[]
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM organization_memberships membership
    WHERE membership.organization_id = check_organization_id
      AND membership.user_id = current_user_id()
      AND membership.role = ANY(allowed_roles)
      AND membership.status = 'active'
  );
$$;

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_reports ENABLE ROW LEVEL SECURITY;

-- Members can read organizations they belong to.
CREATE POLICY organization_member_read ON organizations
  FOR SELECT
  USING (has_organization_role(
    organizations.id,
    ARRAY['owner', 'admin', 'hr', 'manager', 'employee']
  ));

-- Owners and admins can update or remove their organization.
CREATE POLICY organization_admin_manage ON organizations
  FOR ALL
  USING (has_organization_role(organizations.id, ARRAY['owner', 'admin']))
  WITH CHECK (has_organization_role(organizations.id, ARRAY['owner', 'admin']));

CREATE POLICY organization_membership_read ON organization_memberships
  FOR SELECT
  USING (
    user_id = current_user_id()
    OR has_organization_role(organization_id, ARRAY['owner', 'admin'])
  );

CREATE POLICY organization_membership_admin_manage ON organization_memberships
  FOR ALL
  USING (has_organization_role(organization_id, ARRAY['owner', 'admin']))
  WITH CHECK (has_organization_role(organization_id, ARRAY['owner', 'admin']));

-- Tenant-owned records are visible only inside an active membership.
CREATE POLICY employee_organization_access ON employees
  FOR SELECT
  USING (has_organization_role(
    employees.organization_id,
    ARRAY['owner', 'admin', 'hr', 'manager', 'employee']
  ));
```

### Atomic organization creation
Organization creation also grants the creator the `owner` role. The application should call
this function instead of inserting directly into `organizations`.

```sql
CREATE OR REPLACE FUNCTION create_organization(
  organization_name VARCHAR,
  organization_slug VARCHAR,
  organization_work_email VARCHAR,
  organization_industry VARCHAR,
  organization_company_size VARCHAR,
  organization_timezone VARCHAR DEFAULT 'UTC',
  organization_logo_url VARCHAR DEFAULT NULL,
  organization_cover_image_url VARCHAR DEFAULT NULL
)
RETURNS organizations
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  creator_id UUID := current_user_id();
  created_organization organizations;
BEGIN
  IF creator_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM organization_memberships
    WHERE user_id = creator_id
      AND role IN ('owner', 'admin')
      AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'An admin account can manage only one organization';
  END IF;

  INSERT INTO organizations (
    name,
    slug,
    work_email,
    industry,
    company_size,
    timezone,
    logo_url,
    cover_image_url
  )
  VALUES (
    organization_name,
    organization_slug,
    organization_work_email,
    organization_industry,
    organization_company_size,
    organization_timezone,
    organization_logo_url,
    organization_cover_image_url
  )
  RETURNING * INTO created_organization;

  INSERT INTO organization_memberships (
    organization_id,
    user_id,
    role,
    status,
    is_default,
    joined_at
  )
  VALUES (
    created_organization.id,
    creator_id,
    'owner',
    'active',
    true,
    CURRENT_TIMESTAMP
  );

  RETURN created_organization;
END;
$$;
```

### Tenant ownership columns
Every root business record carries `organization_id`; child records inherit the tenant
through their parent foreign key. Apply these columns before enabling the policies above.

```sql
ALTER TABLE departments ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE employees ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE tasks ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE conversations ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE notifications ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE announcements ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE leave_requests ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE leave_balances ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE schedule_events ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE performance_reports ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE goals ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE system_settings ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE roles ADD COLUMN organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE activity_log ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE audit_log ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;
ALTER TABLE files ADD COLUMN organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE;

CREATE INDEX idx_departments_organization ON departments(organization_id);
CREATE INDEX idx_employees_organization ON employees(organization_id);
CREATE INDEX idx_tasks_organization ON tasks(organization_id);
CREATE INDEX idx_conversations_organization ON conversations(organization_id);
CREATE INDEX idx_notifications_organization ON notifications(organization_id);
CREATE INDEX idx_announcements_organization ON announcements(organization_id);
CREATE INDEX idx_leave_requests_organization ON leave_requests(organization_id);
CREATE INDEX idx_schedule_events_organization ON schedule_events(organization_id);
CREATE INDEX idx_files_organization ON files(organization_id);
```

---

This complete schema provides a solid foundation for your Employee Management System with proper relationships, indexes, and data integrity constraints.
