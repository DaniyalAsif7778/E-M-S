import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { PriorityBadge } from '../../components/ui/PriorityBadge';
import { CheckSquare, Clock, TrendingUp, Calendar } from 'lucide-react';
import { Link } from 'react-router';

const stats = [
  {
    title: 'My Active Tasks',
    value: '8',
    icon: CheckSquare,
    iconColor: '#009F8E',
    iconBg: '#009F8E1A',
  },
  {
    title: 'Due Today',
    value: '3',
    icon: Clock,
    iconColor: '#FFC107',
    iconBg: '#FFC1071A',
  },
  {
    title: 'Completion Rate',
    value: '89%',
    icon: TrendingUp,
    iconColor: '#00BF6B',
    iconBg: '#00BF6B1A',
  },
  {
    title: 'Upcoming Meetings',
    value: '4',
    icon: Calendar,
    iconColor: '#12C4D3',
    iconBg: '#12C4D31A',
  },
];

const myTasks = [
  { id: 1, name: 'Review project proposal', priority: 'high' as const, dueDate: '2026-03-29', status: 'in-progress' as const },
  { id: 2, name: 'Complete quarterly report', priority: 'high' as const, dueDate: '2026-03-29', status: 'in-progress' as const },
  { id: 3, name: 'Team standup meeting', priority: 'medium' as const, dueDate: '2026-03-29', status: 'pending' as const },
  { id: 4, name: 'Update documentation', priority: 'low' as const, dueDate: '2026-03-30', status: 'in-progress' as const },
  { id: 5, name: 'Code review for PR #245', priority: 'medium' as const, dueDate: '2026-03-30', status: 'in-progress' as const },
];

const schedule = [
  { id: 1, time: '09:00 AM', title: 'Team Standup', type: 'meeting' },
  { id: 2, time: '11:00 AM', title: 'Project Review', type: 'meeting' },
  { id: 3, time: '02:00 PM', title: 'Client Presentation', type: 'meeting' },
  { id: 4, time: '04:00 PM', title: '1-on-1 with Manager', type: 'meeting' },
];

export default function EmployeeDashboard() {
  return (
    <DashboardLayout role="employee" userName="John Smith" userRole="Software Developer">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-[24px] font-semibold text-[#E0E0E0] mb-2">Welcome back, John!</h1>
        <p className="text-[15px] text-[#9CA3AF]">Here's what's on your plate today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Tasks */}
        <div className="lg:col-span-2">
          <div className="bg-[#121212] rounded-xl border border-[#333333] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#333333] flex items-center justify-between">
              <h2 className="text-[18px] font-semibold text-[#E0E0E0]">My Tasks</h2>
              <Link to="/employee/tasks" className="text-[15px] text-[#009F8E] hover:text-[#12C4D3] font-medium transition-colors">
                View All
              </Link>
            </div>
            
            <div className="divide-y divide-[#333333]">
              {myTasks.map((task) => (
                <div key={task.id} className="p-4 hover:bg-[#1F1F1F] transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-[15px] font-medium text-[#E0E0E0] mb-2">{task.name}</h3>
                      <div className="flex items-center gap-2">
                        <PriorityBadge priority={task.priority} size="sm" />
                        <span className="text-[13px] text-[#9CA3AF]">Due: {task.dueDate}</span>
                      </div>
                    </div>
                    <StatusBadge status={task.status} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Schedule */}
        <div className="lg:col-span-1">
          <div className="bg-[#121212] rounded-xl border border-[#333333] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#333333]">
              <h2 className="text-[18px] font-semibold text-[#E0E0E0]">Today's Schedule</h2>
            </div>
            
            <div className="p-4 space-y-3">
              {schedule.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 rounded-lg hover:bg-[#1F1F1F] transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-[#009F8E1A] flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-[#009F8E]" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-medium text-[#E0E0E0] mb-1">{item.title}</div>
                    <div className="text-[14px] text-[#9CA3AF]">{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#121212] rounded-xl border border-[#333333] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold text-[#E0E0E0]">Tasks Completed</h3>
            <div className="w-10 h-10 rounded-lg bg-[#00BF6B1A] flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-[#00BF6B]" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-[#E0E0E0] mb-1">127</div>
          <div className="text-[14px] text-[#9CA3AF]">This month</div>
        </div>

        <div className="bg-[#121212] rounded-xl border border-[#333333] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold text-[#E0E0E0]">Hours Logged</h3>
            <div className="w-10 h-10 rounded-lg bg-[#12C4D31A] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#12C4D3]" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-[#E0E0E0] mb-1">156</div>
          <div className="text-[14px] text-[#9CA3AF]">This month</div>
        </div>

        <div className="bg-[#121212] rounded-xl border border-[#333333] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold text-[#E0E0E0]">Leave Balance</h3>
            <div className="w-10 h-10 rounded-lg bg-[#FFC1071A] flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#FFC107]" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-[#E0E0E0] mb-1">15</div>
          <div className="text-[14px] text-[#9CA3AF]">Days remaining</div>
        </div>
      </div>
    </DashboardLayout>
  );
}
