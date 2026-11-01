import { Link } from 'react-router';
import { Shield, User, ArrowRight, Briefcase, Heart } from 'lucide-react';

const roles = [
  {
    path: '/admin',
    icon: Shield,
    color: '#009F8E',
    bgColor: '#009F8E1A',
    borderHover: '#009F8E',
    title: 'Admin Dashboard',
    description: 'Comprehensive control panel for managing employees, departments, tasks, and generating detailed reports.',
    features: ['Employee & Department Management', 'Task Assignment & Tracking', 'Performance Analytics & Reports', 'System Settings & Announcements'],
    cta: 'Access Admin Dashboard',
  },
  {
    path: '/manager',
    icon: Briefcase,
    color: '#8B5CF6',
    bgColor: '#8B5CF61A',
    borderHover: '#8B5CF6',
    title: 'Manager Portal',
    description: 'Team leadership hub for managing direct reports, approving leave, assigning tasks, and tracking team performance.',
    features: ['Team Members Overview', 'Leave Request Approvals', 'Task Assignment & Monitoring', 'Team Performance Reports'],
    cta: 'Access Manager Portal',
  },
  {
    path: '/hr',
    icon: Heart,
    color: '#EC4899',
    bgColor: '#EC48991A',
    borderHover: '#EC4899',
    title: 'HR Portal',
    description: 'Human resources hub for recruitment, employee records, leave management, and onboarding new team members.',
    features: ['Recruitment & Candidates Pipeline', 'Employee Records & Profiles', 'Leave Approvals & Policies', 'Onboarding Checklists'],
    cta: 'Access HR Portal',
  },
  {
    path: '/employee',
    icon: User,
    color: '#12C4D3',
    bgColor: '#12C4D31A',
    borderHover: '#12C4D3',
    title: 'Employee Portal',
    description: 'Personal workspace for managing your tasks, schedules, leave requests, and team connections.',
    features: ['Personal Task Management', 'Schedule & Calendar View', 'Leave Request & History', 'Team Directory & Profile'],
    cta: 'Access Employee Portal',
  },
];

export default function RoleSwitcher() {
  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#009F8E] flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <h1 className="text-[40px] font-semibold text-[#E0E0E0] mb-4 tracking-tight">
            Employee Management System
          </h1>
          <p className="text-[18px] text-[#9CA3AF] max-w-2xl mx-auto">
            A modern platform for managing your workforce. Select your role to continue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link
                key={role.path}
                to={role.path}
                className="group bg-[#121212] rounded-2xl border border-[#333333] p-8 transition-all duration-200 relative overflow-hidden"
                style={{ '--hover-border': role.borderHover } as React.CSSProperties}
                onMouseEnter={e => (e.currentTarget.style.borderColor = role.color)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#333333')}
              >
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"
                  style={{ backgroundColor: `${role.color}0D` }}
                />
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200"
                    style={{ backgroundColor: role.bgColor }}
                  >
                    <Icon className="w-7 h-7" style={{ color: role.color }} />
                  </div>
                  <h2 className="text-[24px] font-semibold text-[#E0E0E0] mb-3">{role.title}</h2>
                  <p className="text-[15px] text-[#9CA3AF] mb-6 leading-relaxed">{role.description}</p>
                  <ul className="space-y-3 text-[15px] text-[#9CA3AF] mb-8">
                    {role.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: role.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all duration-200" style={{ color: role.color }}>
                    <span>{role.cta}</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12 text-[14px] text-[#6B7280]">
          <p>© 2026 Employee Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
