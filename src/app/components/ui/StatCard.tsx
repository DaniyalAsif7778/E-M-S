import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, icon: Icon, iconColor, iconBg, trend }: StatCardProps) {
  return (
    <div className="bg-[#121212] rounded-xl p-6 border border-[#333333] hover:border-[#444444] transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[14px] text-[#9CA3AF] mb-2 font-medium">{title}</p>
          <h3 className="text-[30px] font-semibold text-[#E0E0E0] tracking-tight">{value}</h3>
          {trend && (
            <p className={`text-[13px] mt-3 font-medium ${trend.isPositive ? 'text-[#00BF6B]' : 'text-[#EF4444]'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: iconBg }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
      </div>
    </div>
  );
}
