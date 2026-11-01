import { Link, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  FileText,
  Calendar,
  Briefcase,
  Building2,
  Megaphone,
  Settings,
  UserCircle,
  MessageSquare,
  Bell,
  LogOut,
  UserCheck,
  TrendingUp,
  UserPlus,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { AppRole } from './DashboardLayout';

interface SidebarProps {
  role: AppRole;
  collapsed: boolean;
  onToggle: () => void;
}

const adminLinks = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/organization', icon: Building2, label: 'Organization' },
  { path: '/admin/employees', icon: Users, label: 'Employees' },
  { path: '/admin/departments', icon: Building2, label: 'Departments' },
  { path: '/admin/tasks', icon: CheckSquare, label: 'Tasks' },
  { path: '/admin/reports', icon: FileText, label: 'Reports' },
  { path: '/admin/messages', icon: MessageSquare, label: 'Messages' },
  { path: '/admin/announcements', icon: Megaphone, label: 'Announcements' },
  { path: '/admin/notifications', icon: Bell, label: 'Notifications' },
  { path: '/admin/settings', icon: Settings, label: 'Settings' },
];

const employeeLinks = [
  { path: '/employee', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/employee/tasks', icon: CheckSquare, label: 'My Tasks' },
  { path: '/employee/schedule', icon: Briefcase, label: 'Schedule' },
  { path: '/employee/leave', icon: Calendar, label: 'Leave' },
  { path: '/employee/colleagues', icon: Users, label: 'Colleagues' },
  { path: '/employee/messages', icon: MessageSquare, label: 'Messages' },
  { path: '/employee/announcements', icon: Megaphone, label: 'Announcements' },
  { path: '/employee/notifications', icon: Bell, label: 'Notifications' },
  { path: '/employee/profile', icon: UserCircle, label: 'Profile' },
];

const managerLinks = [
  { path: '/manager', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/manager/team', icon: Users, label: 'My Team' },
  { path: '/manager/tasks', icon: CheckSquare, label: 'Team Tasks' },
  { path: '/manager/leave-approvals', icon: UserCheck, label: 'Leave Approvals' },
  { path: '/manager/reports', icon: TrendingUp, label: 'Team Reports' },
  { path: '/manager/messages', icon: MessageSquare, label: 'Messages' },
  { path: '/manager/announcements', icon: Megaphone, label: 'Announcements' },
  { path: '/manager/notifications', icon: Bell, label: 'Notifications' },
  { path: '/manager/profile', icon: UserCircle, label: 'Profile' },
];

const hrLinks = [
  { path: '/hr', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/hr/recruitment', icon: UserPlus, label: 'Recruitment' },
  { path: '/hr/employees', icon: Users, label: 'Employees' },
  { path: '/hr/leaves', icon: Calendar, label: 'Leave Management' },
  { path: '/hr/onboarding', icon: BookOpen, label: 'Onboarding' },
  { path: '/hr/messages', icon: MessageSquare, label: 'Messages' },
  { path: '/hr/announcements', icon: Megaphone, label: 'Announcements' },
  { path: '/hr/notifications', icon: Bell, label: 'Notifications' },
  { path: '/hr/profile', icon: UserCircle, label: 'Profile' },
];

const linksByRole: Record<AppRole, typeof adminLinks> = {
  admin: adminLinks,
  employee: employeeLinks,
  manager: managerLinks,
  hr: hrLinks,
};

const roleAccentColor: Record<AppRole, string> = {
  admin: '#009F8E',
  employee: '#12C4D3',
  manager: '#8B5CF6',
  hr: '#EC4899',
};

export function Sidebar({ role, collapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const links = linksByRole[role];
  const accent = roleAccentColor[role];

  return (
    <aside
      className="fixed left-0 top-0 h-screen bg-[#1F1F1F] border-r border-[#333333] flex flex-col z-20 transition-all duration-300"
      style={{ width: collapsed ? 68 : 240 }}
    >
      {/* Logo + toggle */}
      <div className="h-14 flex items-center border-b border-[#333333] px-3 justify-between">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ backgroundColor: accent }}>
            <Users className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <span className="text-[18px] font-semibold text-[#E0E0E0] tracking-tight whitespace-nowrap">EMS</span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-[#6B7280] hover:text-[#E0E0E0] hover:bg-[#121212] transition-all duration-200"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = link.icon;
          return (
            <Link
              key={link.path}
              to={link.path}
              title={collapsed ? link.label : undefined}
              className={`flex items-center gap-3 px-2.5 py-2.5 rounded-lg transition-all duration-200 ${
                collapsed ? 'justify-center' : ''
              } ${isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-[#E0E0E0] hover:bg-[#121212]'}`}
              style={isActive ? { backgroundColor: accent, boxShadow: `0 4px 12px ${accent}33` } : {}}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {!collapsed && <span className="text-[15px] font-medium whitespace-nowrap">{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-2 border-t border-[#333333]">
        <Link
          to="/login"
          title={collapsed ? 'Logout' : undefined}
          className={`flex items-center gap-3 px-2.5 py-2.5 rounded-lg text-[#9CA3AF] hover:text-[#E0E0E0] hover:bg-[#121212] w-full transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
          {!collapsed && <span className="text-[15px] font-medium whitespace-nowrap">Logout</span>}
        </Link>
      </div>
    </aside>
  );
}
