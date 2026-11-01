import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, Eye, EyeOff, Users, Shield, Briefcase, Heart, User } from 'lucide-react';

const roles = [
  {
    value: 'admin',
    label: 'Administrator',
    description: 'Full system access — manage employees, departments & settings',
    icon: Shield,
    color: '#009F8E',
    bg: '#009F8E1A',
    path: '/admin',
  },
  {
    value: 'manager',
    label: 'Manager',
    description: 'Team oversight — approve leaves, assign tasks & view reports',
    icon: Briefcase,
    color: '#8B5CF6',
    bg: '#8B5CF61A',
    path: '/manager',
  },
  {
    value: 'hr',
    label: 'HR',
    description: 'People operations — recruitment, onboarding & leave policies',
    icon: Heart,
    color: '#EC4899',
    bg: '#EC48991A',
    path: '/hr',
  },
  {
    value: 'employee',
    label: 'Employee',
    description: 'Personal workspace — tasks, schedule & leave requests',
    icon: User,
    color: '#12C4D3',
    bg: '#12C4D31A',
    path: '/employee',
  },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const activeRole = roles.find(r => r.value === selectedRole)!;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address';
    if (!password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) navigate(activeRole.path);
  };

  return (
    <div className="min-h-screen bg-[#000000] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-[460px] xl:w-[500px] flex-col justify-between p-12 relative overflow-hidden" style={{ backgroundColor: '#0A0A0A' }}>
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, ${activeRole.color} 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${activeRole.color} 0%, transparent 50%)`,
            transition: 'background-image 0.4s ease',
          }}
        />
        {/* large accent circle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.06] transition-all duration-500"
          style={{ backgroundColor: activeRole.color }}
        />

        <div className="relative">
          <div className="flex items-center gap-3 mb-20">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300" style={{ backgroundColor: activeRole.color }}>
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-[20px] font-semibold text-[#E0E0E0]">EMS</span>
          </div>

          <div className="mb-8">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300"
              style={{ backgroundColor: activeRole.bg, border: `1px solid ${activeRole.color}33` }}
            >
              <activeRole.icon className="w-8 h-8 transition-all duration-300" style={{ color: activeRole.color }} />
            </div>
            <h2 className="text-[32px] font-semibold text-[#E0E0E0] leading-tight mb-3">
              Welcome back,<br />
              <span className="transition-all duration-300" style={{ color: activeRole.color }}>{activeRole.label}</span>
            </h2>
            <p className="text-[15px] text-[#6B7280] leading-relaxed max-w-[300px]">
              {activeRole.description}
            </p>
          </div>
        </div>

        {/* Role preview dots */}
        <div className="relative flex items-center gap-2">
          {roles.map(r => (
            <div
              key={r.value}
              className="transition-all duration-300 rounded-full"
              style={{
                width: r.value === selectedRole ? 24 : 8,
                height: 8,
                backgroundColor: r.value === selectedRole ? r.color : '#333333',
              }}
            />
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[460px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-[#009F8E] flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="text-[18px] font-semibold text-[#E0E0E0]">EMS</span>
          </div>

          <h1 className="text-[28px] font-semibold text-[#E0E0E0] mb-2">Sign in to your account</h1>
          <p className="text-[15px] text-[#9CA3AF] mb-8">Choose your role and enter your credentials to continue.</p>

          {/* Role selector */}
          <div className="mb-6">
            <label className="block text-[14px] font-medium text-[#9CA3AF] mb-3">Sign in as</label>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(role => {
                const Icon = role.icon;
                const isSelected = selectedRole === role.value;
                return (
                  <label
                    key={role.value}
                    className="relative cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={isSelected}
                      onChange={() => setSelectedRole(role.value)}
                      className="sr-only"
                    />
                    <div
                      className="flex items-center gap-3 px-3 py-3 rounded-xl border transition-all duration-200"
                      style={{
                        borderColor: isSelected ? role.color : '#333333',
                        backgroundColor: isSelected ? role.bg : '#121212',
                        boxShadow: isSelected ? `0 0 0 1px ${role.color}` : 'none',
                      }}
                    >
                      {/* custom radio */}
                      <div
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150"
                        style={{ borderColor: isSelected ? role.color : '#4B5563' }}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full transition-all" style={{ backgroundColor: role.color }} />}
                      </div>
                      <Icon className="w-4 h-4 flex-shrink-0 transition-colors" style={{ color: isSelected ? role.color : '#6B7280' }} />
                      <span className="text-[14px] font-medium transition-colors" style={{ color: isSelected ? '#E0E0E0' : '#9CA3AF' }}>
                        {role.label}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                <input
                  type="email"
                  placeholder="you@organization.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={`w-full h-11 pl-10 pr-4 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 transition-all text-[15px] ${
                    errors.email ? 'border-[#EF4444] focus:ring-[#EF4444]' : 'border-[#333333] focus:ring-[#009F8E] focus:border-transparent'
                  }`}
                />
              </div>
              {errors.email && <p className="text-[12px] text-[#EF4444] mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[14px] font-medium text-[#9CA3AF]">Password</label>
                <button type="button" className="text-[13px] transition-colors" style={{ color: activeRole.color }}>
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={`w-full h-11 pl-10 pr-10 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 transition-all text-[15px] ${
                    errors.password ? 'border-[#EF4444] focus:ring-[#EF4444]' : 'border-[#333333] focus:ring-[#009F8E] focus:border-transparent'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#9CA3AF] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-[12px] text-[#EF4444] mt-1">{errors.password}</p>}
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                onClick={() => setRememberMe(v => !v)}
                className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150"
                style={{
                  borderColor: rememberMe ? activeRole.color : '#4B5563',
                  backgroundColor: rememberMe ? activeRole.color : 'transparent',
                }}
              >
                {rememberMe && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-[14px] text-[#9CA3AF]">Remember me for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-11 rounded-lg text-white font-semibold text-[15px] transition-all duration-200 mt-2 hover:opacity-90"
              style={{ backgroundColor: activeRole.color }}
            >
              Sign in as {activeRole.label}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#1F1F1F]" />
            <span className="text-[13px] text-[#4B5563]">New to EMS?</span>
            <div className="flex-1 h-px bg-[#1F1F1F]" />
          </div>

          <Link
            to="/register"
            className="w-full h-11 rounded-lg border border-[#333333] text-[#9CA3AF] font-medium text-[15px] flex items-center justify-center hover:bg-[#121212] hover:text-[#E0E0E0] hover:border-[#444444] transition-all duration-200"
          >
            Register your organization
          </Link>

          <p className="text-[13px] text-[#4B5563] text-center mt-6">
            © 2026 EMS. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
