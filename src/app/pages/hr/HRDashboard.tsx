import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Briefcase, UserPlus, Users, TrendingDown, Plus, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

const statCards = [
  {
    label: 'Open Positions',
    value: '12',
    icon: Briefcase,
    iconColor: '#EC4899',
    bgColor: '#EC48991A',
    change: '+2 this week',
    changePositive: false,
  },
  {
    label: 'Candidates This Week',
    value: '24',
    icon: UserPlus,
    iconColor: '#009F8E',
    bgColor: '#009F8E1A',
    change: '+8 from last week',
    changePositive: true,
  },
  {
    label: 'New Hires',
    value: '3',
    icon: Users,
    iconColor: '#12C4D3',
    bgColor: '#12C4D31A',
    change: 'This month',
    changePositive: true,
  },
  {
    label: 'Turnover Rate',
    value: '4.2%',
    icon: TrendingDown,
    iconColor: '#FFC107',
    bgColor: '#FFC1071A',
    change: '-0.3% from last month',
    changePositive: true,
  },
];

const recentApplications = [
  { id: 1, candidate: 'Olivia Brown', position: 'Frontend Engineer', stage: 'Interview', date: 'Mar 28, 2026' },
  { id: 2, candidate: 'Liam Carter', position: 'Product Designer', stage: 'Screening', date: 'Mar 27, 2026' },
  { id: 3, candidate: 'Sophia Martinez', position: 'Data Analyst', stage: 'Applied', date: 'Mar 27, 2026' },
  { id: 4, candidate: 'Noah Williams', position: 'Backend Engineer', stage: 'Offer', date: 'Mar 26, 2026' },
  { id: 5, candidate: 'Emma Thompson', position: 'HR Coordinator', stage: 'Applied', date: 'Mar 25, 2026' },
];

const stageColors: Record<string, string> = {
  Applied: 'bg-[#6B7280]/20 text-[#9CA3AF]',
  Screening: 'bg-[#FFC107]/20 text-[#FFC107]',
  Interview: 'bg-[#12C4D3]/20 text-[#12C4D3]',
  Offer: 'bg-[#00BF6B]/20 text-[#00BF6B]',
};

export default function HRDashboard() {
  return (
    <DashboardLayout role="hr" userName="Sandra Kim" userRole="HR Director">
      <div className="mb-8">
        <h1 className="text-[24px] font-semibold text-[#E0E0E0] mb-2">HR Dashboard</h1>
        <p className="text-[15px] text-[#9CA3AF]">Overview of recruitment, headcount, and workforce metrics</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {statCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-[#121212] rounded-xl p-6 border border-[#333333] hover:border-[#444444] transition-all duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: card.bgColor }}>
                  <Icon className="w-6 h-6" style={{ color: card.iconColor }} />
                </div>
              </div>
              <p className="text-[32px] font-semibold text-[#E0E0E0] mb-1">{card.value}</p>
              <p className="text-[14px] text-[#9CA3AF] mb-2">{card.label}</p>
              <p className={`text-[13px] font-medium ${card.changePositive ? 'text-[#00BF6B]' : 'text-[#9CA3AF]'}`}>{card.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Applications */}
        <div className="xl:col-span-2 bg-[#121212] rounded-xl border border-[#333333]">
          <div className="p-6 border-b border-[#333333] flex items-center justify-between">
            <h2 className="text-[18px] font-semibold text-[#E0E0E0]">Recent Job Applications</h2>
            <Link
              to="/hr/recruitment"
              className="text-[14px] font-medium text-[#EC4899] hover:text-[#F472B6] transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333333]">
                  <th className="px-6 py-4 text-left text-[13px] font-medium text-[#6B7280] uppercase tracking-wider">Candidate</th>
                  <th className="px-6 py-4 text-left text-[13px] font-medium text-[#6B7280] uppercase tracking-wider">Position</th>
                  <th className="px-6 py-4 text-left text-[13px] font-medium text-[#6B7280] uppercase tracking-wider">Stage</th>
                  <th className="px-6 py-4 text-left text-[13px] font-medium text-[#6B7280] uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#333333]">
                {recentApplications.map(app => (
                  <tr key={app.id} className="hover:bg-[#1F1F1F] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#EC4899] flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-[12px] font-medium">{app.candidate.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <span className="text-[15px] font-medium text-[#E0E0E0]">{app.candidate}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[15px] text-[#9CA3AF]">{app.position}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[13px] font-medium ${stageColors[app.stage]}`}>
                        {app.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[14px] text-[#6B7280]">{app.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#121212] rounded-xl border border-[#333333] p-6">
          <h2 className="text-[18px] font-semibold text-[#E0E0E0] mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/hr/recruitment"
              className="flex items-center gap-4 p-4 bg-[#EC4899]/10 border border-[#EC4899]/20 rounded-xl hover:bg-[#EC4899]/20 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EC4899]/20 flex items-center justify-center">
                <Plus className="w-5 h-5 text-[#EC4899]" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#E0E0E0]">Post New Job</p>
                <p className="text-[13px] text-[#9CA3AF]">Create a new job listing</p>
              </div>
            </Link>
            <Link
              to="/hr/leaves"
              className="flex items-center gap-4 p-4 bg-[#1F1F1F] border border-[#333333] rounded-xl hover:bg-[#2A2A2A] hover:border-[#444444] transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FFC107]/20 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#FFC107]" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#E0E0E0]">Review Leaves</p>
                <p className="text-[13px] text-[#9CA3AF]">8 pending requests</p>
              </div>
            </Link>
            <Link
              to="/hr/onboarding"
              className="flex items-center gap-4 p-4 bg-[#1F1F1F] border border-[#333333] rounded-xl hover:bg-[#2A2A2A] hover:border-[#444444] transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#12C4D3]/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#12C4D3]" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#E0E0E0]">Onboard Employee</p>
                <p className="text-[13px] text-[#9CA3AF]">3 hires in progress</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
