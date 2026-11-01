import { Search, Bell, ChevronDown } from 'lucide-react';
import { Link } from 'react-router';
import { AppRole } from './DashboardLayout';

interface HeaderProps {
  userName: string;
  userRole: string;
  role?: AppRole;
  collapsed?: boolean;
}

const notificationPaths: Record<AppRole, string> = {
  admin: '/admin/notifications',
  employee: '/employee/notifications',
  manager: '/manager/notifications',
  hr: '/hr/notifications',
};

const avatarColors: Record<AppRole, string> = {
  admin: '#009F8E',
  employee: '#12C4D3',
  manager: '#8B5CF6',
  hr: '#EC4899',
};

export function Header({ userName, userRole, role = 'admin', collapsed = false }: HeaderProps) {
  const notificationsPath = notificationPaths[role];
  const avatarColor = avatarColors[role];

  return (
    <header
      className="fixed top-0 right-0 h-14 bg-[#000000] border-b border-[#333333] z-10 transition-all duration-300"
      style={{ left: collapsed ? 68 : 240 }}
    >
      <div className="h-full px-8 flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full h-9 pl-9 pr-4 rounded-lg border border-[#333333] bg-[#1F1F1F] text-[#E0E0E0] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to={notificationsPath} className="relative p-2 rounded-lg hover:bg-[#1F1F1F] transition-all duration-200">
            <Bell className="w-[18px] h-[18px] text-[#9CA3AF]" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#EF4444] rounded-full"></span>
          </Link>

          <button className="flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-[#1F1F1F] transition-all duration-200">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: avatarColor }}>
              <span className="text-white text-[13px] font-medium">
                {userName.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="text-left">
              <div className="text-[15px] font-medium text-[#E0E0E0]">{userName}</div>
              <div className="text-[13px] text-[#9CA3AF]">{userRole}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-[#6B7280]" />
          </button>
        </div>
      </div>
    </header>
  );
}
