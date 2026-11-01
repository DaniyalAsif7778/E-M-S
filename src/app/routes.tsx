import { createBrowserRouter, Navigate } from 'react-router';
import RoleSwitcher from './pages/RoleSwitcher';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEmployees from './pages/admin/AdminEmployees';
import AdminDepartments from './pages/admin/AdminDepartments';
import DepartmentDetail from './pages/admin/DepartmentDetail';
import AdminTasks from './pages/admin/AdminTasks';
import AdminReports from './pages/admin/AdminReports';
import AdminMessages from './pages/admin/AdminMessages';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminSettings from './pages/admin/AdminSettings';
import AdminOrganizations from './pages/admin/AdminOrganizations';

// Employee
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import EmployeeTasks from './pages/employee/EmployeeTasks';
import EmployeeSchedule from './pages/employee/EmployeeSchedule';
import EmployeeLeave from './pages/employee/EmployeeLeave';
import EmployeeColleagues from './pages/employee/EmployeeColleagues';
import EmployeeMessages from './pages/employee/EmployeeMessages';
import EmployeeAnnouncements from './pages/employee/EmployeeAnnouncements';
import EmployeeNotifications from './pages/employee/EmployeeNotifications';
import EmployeeProfile from './pages/employee/EmployeeProfile';

// Manager
import ManagerDashboard from './pages/manager/ManagerDashboard';
import ManagerTeam from './pages/manager/ManagerTeam';
import ManagerTasks from './pages/manager/ManagerTasks';
import ManagerLeaveApprovals from './pages/manager/ManagerLeaveApprovals';
import ManagerReports from './pages/manager/ManagerReports';
import ManagerMessages from './pages/manager/ManagerMessages';
import ManagerAnnouncements from './pages/manager/ManagerAnnouncements';
import ManagerNotifications from './pages/manager/ManagerNotifications';
import ManagerProfile from './pages/manager/ManagerProfile';

// HR
import HRDashboard from './pages/hr/HRDashboard';
import HRRecruitment from './pages/hr/HRRecruitment';
import HREmployees from './pages/hr/HREmployees';
import HRLeaves from './pages/hr/HRLeaves';
import HROnboarding from './pages/hr/HROnboarding';
import HRMessages from './pages/hr/HRMessages';
import HRAnnouncements from './pages/hr/HRAnnouncements';
import HRNotifications from './pages/hr/HRNotifications';
import HRProfile from './pages/hr/HRProfile';

import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/select-role', element: <RoleSwitcher /> },

  // Admin
  { path: '/admin', element: <AdminDashboard /> },
  { path: '/admin/employees', element: <AdminEmployees /> },
  { path: '/admin/departments', element: <AdminDepartments /> },
  { path: '/admin/departments/:id', element: <DepartmentDetail /> },
  { path: '/admin/tasks', element: <AdminTasks /> },
  { path: '/admin/reports', element: <AdminReports /> },
  { path: '/admin/messages', element: <AdminMessages /> },
  { path: '/admin/announcements', element: <AdminAnnouncements /> },
  { path: '/admin/notifications', element: <AdminNotifications /> },
  { path: '/admin/settings', element: <AdminSettings /> },
  { path: '/admin/organization', element: <AdminOrganizations /> },
  { path: '/admin/organizations', element: <Navigate to="/admin/organization" replace /> },

  // Employee
  { path: '/employee', element: <EmployeeDashboard /> },
  { path: '/employee/tasks', element: <EmployeeTasks /> },
  { path: '/employee/schedule', element: <EmployeeSchedule /> },
  { path: '/employee/leave', element: <EmployeeLeave /> },
  { path: '/employee/colleagues', element: <EmployeeColleagues /> },
  { path: '/employee/messages', element: <EmployeeMessages /> },
  { path: '/employee/announcements', element: <EmployeeAnnouncements /> },
  { path: '/employee/notifications', element: <EmployeeNotifications /> },
  { path: '/employee/profile', element: <EmployeeProfile /> },

  // Manager
  { path: '/manager', element: <ManagerDashboard /> },
  { path: '/manager/team', element: <ManagerTeam /> },
  { path: '/manager/tasks', element: <ManagerTasks /> },
  { path: '/manager/leave-approvals', element: <ManagerLeaveApprovals /> },
  { path: '/manager/reports', element: <ManagerReports /> },
  { path: '/manager/messages', element: <ManagerMessages /> },
  { path: '/manager/announcements', element: <ManagerAnnouncements /> },
  { path: '/manager/notifications', element: <ManagerNotifications /> },
  { path: '/manager/profile', element: <ManagerProfile /> },

  // HR
  { path: '/hr', element: <HRDashboard /> },
  { path: '/hr/recruitment', element: <HRRecruitment /> },
  { path: '/hr/employees', element: <HREmployees /> },
  { path: '/hr/leaves', element: <HRLeaves /> },
  { path: '/hr/onboarding', element: <HROnboarding /> },
  { path: '/hr/messages', element: <HRMessages /> },
  { path: '/hr/announcements', element: <HRAnnouncements /> },
  { path: '/hr/notifications', element: <HRNotifications /> },
  { path: '/hr/profile', element: <HRProfile /> },

  { path: '*', element: <NotFound /> },
]);
