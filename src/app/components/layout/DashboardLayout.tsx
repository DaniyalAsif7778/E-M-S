import { ReactNode, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export type AppRole = 'admin' | 'employee' | 'manager' | 'hr';

interface DashboardLayoutProps {
  children: ReactNode;
  role: AppRole;
  userName: string;
  userRole: string;
}

export function DashboardLayout({ children, role, userName, userRole }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000]">
      <Sidebar role={role} collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <Header userName={userName} userRole={userRole} role={role} collapsed={collapsed} />
      <main className={`pt-14 transition-all duration-300 ${collapsed ? 'ml-[68px]' : 'ml-60'}`}>
        <div className="p-8 max-w-[1600px]">
          {children}
        </div>
      </main>
    </div>
  );
}
