import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Users, CheckSquare, TrendingUp, Building2, MoreVertical, Plus, MessageSquare } from 'lucide-react';
import { Link } from 'react-router';

const stats = [
  { 
    title: 'Total Employees', 
    value: '247', 
    icon: Users, 
    iconColor: '#009F8E', 
    iconBg: '#009F8E1A',
    trend: { value: '+12% from last month', isPositive: true }
  },
  { 
    title: 'Active Tasks', 
    value: '38', 
    icon: CheckSquare, 
    iconColor: '#12C4D3', 
    iconBg: '#12C4D31A',
    trend: { value: '+5% from last week', isPositive: true }
  },
  { 
    title: 'Completion Rate', 
    value: '94%', 
    icon: TrendingUp, 
    iconColor: '#00BF6B', 
    iconBg: '#00BF6B1A',
    trend: { value: '+2% from last month', isPositive: true }
  },
  { 
    title: 'Departments', 
    value: '8', 
    icon: Building2, 
    iconColor: '#FFC107', 
    iconBg: '#FFC1071A',
  },
];

const recentTasks = [
  { id: 1, title: 'Update employee handbook', assignee: 'Sarah Johnson', status: 'in-progress' as const, dueDate: 'Mar 30' },
  { id: 2, title: 'Q1 Performance reviews', assignee: 'Michael Chen', status: 'pending' as const, dueDate: 'Mar 31' },
  { id: 3, title: 'Onboard new hires', assignee: 'Emily Davis', status: 'done' as const, dueDate: 'Mar 28' },
  { id: 4, title: 'Department budget planning', assignee: 'David Wilson', status: 'in-progress' as const, dueDate: 'Apr 05' },
];

const recentHires = [
  { id: 1, name: 'Alex Martinez', role: 'Software Engineer', department: 'Engineering', date: 'Mar 28, 2026' },
  { id: 2, name: 'Jessica Wong', role: 'Product Designer', department: 'Design', date: 'Mar 25, 2026' },
  { id: 3, name: 'Ryan Cooper', role: 'Data Analyst', department: 'Analytics', date: 'Mar 22, 2026' },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin" userName="Admin User" userRole="System Administrator">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-[24px] font-semibold text-[#E0E0E0] mb-2">Dashboard</h1>
        <p className="text-[15px] text-[#9CA3AF]">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-[#121212] rounded-xl border border-[#333333] overflow-hidden">
          <div className="p-6 border-b border-[#333333] flex items-center justify-between">
            <div>
              <h2 className="text-[18px] font-semibold text-[#E0E0E0]">Recent Tasks</h2>
              <p className="text-[14px] text-[#9CA3AF] mt-1">Track ongoing project tasks</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#009F8E] text-white rounded-lg hover:bg-[#12C4D3] transition-all duration-200 text-[15px] font-medium">
              <Plus className="w-4 h-4" />
              Add Task
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333]">
                  <th className="text-left py-4 px-6 text-[14px] font-medium text-[#9CA3AF]">Task</th>
                  <th className="text-left py-4 px-6 text-[14px] font-medium text-[#9CA3AF]">Assignee</th>
                  <th className="text-left py-4 px-6 text-[14px] font-medium text-[#9CA3AF]">Status</th>
                  <th className="text-left py-4 px-6 text-[14px] font-medium text-[#9CA3AF]">Due Date</th>
                  <th className="w-12"></th>
                </tr>
              </thead>
              <tbody>
                {recentTasks.map((task) => (
                  <tr key={task.id} className="border-b border-[#333333] last:border-0 hover:bg-[#1F1F1F] transition-colors">
                    <td className="py-4 px-6 text-[15px] text-[#E0E0E0] font-medium">{task.title}</td>
                    <td className="py-4 px-6 text-[15px] text-[#9CA3AF]">{task.assignee}</td>
                    <td className="py-4 px-6">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="py-4 px-6 text-[15px] text-[#9CA3AF]">{task.dueDate}</td>
                    <td className="py-4 px-6">
                      <button className="p-1 hover:bg-[#1F1F1F] rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-[#9CA3AF]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Hires */}
        <div className="bg-[#121212] rounded-xl border border-[#333333] overflow-hidden">
          <div className="p-6 border-b border-[#333333]">
            <h2 className="text-[18px] font-semibold text-[#E0E0E0]">Recent Hires</h2>
            <p className="text-[14px] text-[#9CA3AF] mt-1">New team members</p>
          </div>
          <div className="p-6 space-y-4">
            {recentHires.map((hire) => (
              <div key={hire.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-[#1F1F1F] transition-colors">
                <div className="w-10 h-10 rounded-full bg-[#009F8E] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-[14px] font-medium">
                    {hire.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[15px] font-medium text-[#E0E0E0] truncate">{hire.name}</h3>
                  <p className="text-[14px] text-[#9CA3AF] truncate">{hire.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[13px] text-[#6B7280]">{hire.department}</span>
                    <span className="text-[#333333]">•</span>
                    <span className="text-[13px] text-[#6B7280]">{hire.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/employees" className="p-6 bg-[#121212] border border-[#333333] rounded-xl hover:border-[#009F8E] transition-all duration-200 text-left group">
          <div className="w-12 h-12 rounded-xl bg-[#009F8E1A] flex items-center justify-center mb-4 group-hover:bg-[#009F8E] transition-colors">
            <Plus className="w-5 h-5 text-[#009F8E] group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-[16px] font-semibold text-[#E0E0E0] mb-1">Add Employee</h3>
          <p className="text-[14px] text-[#9CA3AF]">Onboard new team members</p>
        </Link>
        <Link to="/admin/messages" className="p-6 bg-[#121212] border border-[#333333] rounded-xl hover:border-[#12C4D3] transition-all duration-200 text-left group">
          <div className="w-12 h-12 rounded-xl bg-[#12C4D31A] flex items-center justify-center mb-4 group-hover:bg-[#12C4D3] transition-colors">
            <MessageSquare className="w-5 h-5 text-[#12C4D3] group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-[16px] font-semibold text-[#E0E0E0] mb-1">View Messages</h3>
          <p className="text-[14px] text-[#9CA3AF]">Check team communications</p>
        </Link>
        <Link to="/admin/reports" className="p-6 bg-[#121212] border border-[#333333] rounded-xl hover:border-[#FFC107] transition-all duration-200 text-left group">
          <div className="w-12 h-12 rounded-xl bg-[#FFC1071A] flex items-center justify-center mb-4 group-hover:bg-[#FFC107] transition-colors">
            <Building2 className="w-5 h-5 text-[#FFC107] group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-[16px] font-semibold text-[#E0E0E0] mb-1">View Reports</h3>
          <p className="text-[14px] text-[#9CA3AF]">Analyze department performance</p>
        </Link>
      </div>
    </DashboardLayout>
  );
}