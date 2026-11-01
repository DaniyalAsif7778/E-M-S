import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Building2, User, Mail, Lock, Eye, EyeOff, ChevronRight, Users, Briefcase, Info, Camera, ImagePlus, Upload } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip';

const industries = [
  'Technology', 'Healthcare', 'Finance', 'Education', 'Retail',
  'Manufacturing', 'Consulting', 'Media', 'Real Estate', 'Other',
];

const companySizes = [
  { label: '1–10 employees', value: 'micro' },
  { label: '11–50 employees', value: 'small' },
  { label: '51–200 employees', value: 'medium' },
  { label: '201–1000 employees', value: 'large' },
  { label: '1000+ employees', value: 'enterprise' },
];

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [adminPhoto, setAdminPhoto] = useState<string>();
  const [organizationLogo, setOrganizationLogo] = useState<string>();
  const [organizationCover, setOrganizationCover] = useState<string>();

  const [form, setForm] = useState({
    orgName: '',
    industry: '',
    companySize: '',
    adminName: '',
    adminEmail: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const set = (field: string, value: string | boolean) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const previewImage = (
    event: React.ChangeEvent<HTMLInputElement>,
    setPreview: (url: string) => void,
  ) => {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.adminName.trim()) e.adminName = 'Full name is required';
    if (!form.adminEmail.trim()) e.adminEmail = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.adminEmail)) e.adminEmail = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!form.orgName.trim()) e.orgName = 'Organization name is required';
    if (!form.industry) e.industry = 'Please select an industry';
    if (!form.companySize) e.companySize = 'Please select a company size';
    if (!form.agreeTerms) e.agreeTerms = 'You must accept the terms';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#000000] flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] flex-col justify-between p-12 bg-[#121212] border-r border-[#1F1F1F] relative overflow-hidden">
        {/* decorative blobs */}
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #009F8E, transparent)' }} />
        <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />

        <div className="relative">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-[#009F8E] flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-[20px] font-semibold text-[#E0E0E0]">EMS</span>
          </div>

          <h2 className="text-[36px] font-semibold text-[#E0E0E0] leading-tight mb-4">
            One platform for your entire workforce
          </h2>
          <p className="text-[16px] text-[#9CA3AF] leading-relaxed mb-12">
            Register your organization and bring together admins, managers, HR, and employees under one roof.
          </p>

          <div className="space-y-5">
            {[
              { icon: Building2, title: 'Multi-role access', desc: 'Admin, Manager, HR, and Employee portals' },
              { icon: Briefcase, title: 'Task & leave management', desc: 'Assign tasks, approve leaves, track progress' },
              { icon: Users, title: 'Team collaboration', desc: 'Messaging, announcements, and org-wide visibility' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#009F8E1A] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#009F8E]" />
                </div>
                <div>
                  <div className="text-[15px] font-medium text-[#E0E0E0]">{title}</div>
                  <div className="text-[14px] text-[#6B7280]">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-[13px] text-[#4B5563]">© 2026 EMS. All rights reserved.</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[480px]">
          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-semibold transition-all duration-300"
                  style={
                    s < step
                      ? { backgroundColor: '#009F8E', color: '#fff' }
                      : s === step
                      ? { backgroundColor: '#009F8E', color: '#fff', boxShadow: '0 0 0 4px #009F8E33' }
                      : { backgroundColor: '#1F1F1F', color: '#6B7280' }
                  }
                >
                  {s < step ? '✓' : s}
                </div>
                <span className={`text-[13px] font-medium ${s === step ? 'text-[#E0E0E0]' : 'text-[#6B7280]'}`}>
                  {s === 1 ? 'Admin Account' : 'Organization'}
                </span>
                {s < 2 && <div className="w-12 h-px bg-[#333333] mx-1" />}
              </div>
            ))}
          </div>

          {step === 1 ? (
            <>
              <h1 className="text-[28px] font-semibold text-[#E0E0E0] mb-2">Create your admin account</h1>
              <p className="text-[15px] text-[#9CA3AF] mb-8">Start by setting up your personal admin credentials.</p>

              <div className="space-y-5">
                {/* Admin photo */}
                <div className="flex items-center gap-4 rounded-xl border border-[#333333] bg-[#121212] p-4">
                  <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#1F1F1F] text-[#6B7280]">
                    {adminPhoto ? (
                      <img src={adminPhoto} alt="Admin profile preview" className="size-full object-cover" />
                    ) : (
                      <User className="size-7" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-medium text-[#E0E0E0]">Admin profile photo</div>
                    <div className="mt-1 text-[12px] text-[#6B7280]">PNG, JPG, or WebP up to 5 MB.</div>
                  </div>
                  <Label
                    htmlFor="admin-photo"
                    className="cursor-pointer rounded-lg border border-[#333333] bg-[#1F1F1F] px-3 py-2 text-[#E0E0E0] hover:border-[#009F8E]"
                  >
                    <Camera className="size-4" />
                    Upload
                  </Label>
                  <Input
                    id="admin-photo"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    onChange={(event) => previewImage(event, setAdminPhoto)}
                  />
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Full Name <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      value={form.adminName}
                      onChange={e => set('adminName', e.target.value)}
                      className={`w-full h-11 pl-10 pr-4 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.adminName ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    />
                  </div>
                  {errors.adminName && <p className="text-[12px] text-[#EF4444] mt-1">{errors.adminName}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Work Email <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type="email"
                      placeholder="jane@yourcompany.com"
                      value={form.adminEmail}
                      onChange={e => set('adminEmail', e.target.value)}
                      className={`w-full h-11 pl-10 pr-4 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.adminEmail ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    />
                  </div>
                  {errors.adminEmail && <p className="text-[12px] text-[#EF4444] mt-1">{errors.adminEmail}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Password <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="At least 8 characters"
                      value={form.password}
                      onChange={e => set('password', e.target.value)}
                      className={`w-full h-11 pl-10 pr-10 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.password ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    />
                    <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#9CA3AF]">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-[12px] text-[#EF4444] mt-1">{errors.password}</p>}
                  {form.password && (
                    <div className="flex gap-1 mt-2">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300" style={{
                          backgroundColor: form.password.length >= i * 3
                            ? i <= 1 ? '#EF4444' : i <= 2 ? '#FFC107' : i <= 3 ? '#12C4D3' : '#00BF6B'
                            : '#333333'
                        }} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Confirm password */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Confirm Password <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      value={form.confirmPassword}
                      onChange={e => set('confirmPassword', e.target.value)}
                      className={`w-full h-11 pl-10 pr-10 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.confirmPassword ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    />
                    <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#9CA3AF]">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-[12px] text-[#EF4444] mt-1">{errors.confirmPassword}</p>}
                </div>

                <button
                  onClick={handleNext}
                  className="w-full h-11 rounded-lg bg-[#009F8E] hover:bg-[#008578] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all duration-200 mt-2"
                >
                  Continue to Organization
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} className="flex items-center gap-1 text-[14px] text-[#6B7280] hover:text-[#E0E0E0] mb-6 transition-colors">
                <ChevronRight className="w-4 h-4 rotate-180" /> Back
              </button>
              <h1 className="text-[28px] font-semibold text-[#E0E0E0] mb-2">Register your organization</h1>
              <p className="text-[15px] text-[#9CA3AF] mb-8">Tell us about <span className="text-[#009F8E] font-medium">{form.adminName ? `${form.adminName.split(' ')[0]}'s` : 'your'}</span> company.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Organization branding */}
                <div className="overflow-hidden rounded-xl border border-[#333333] bg-[#121212]">
                  <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-[#009F8E33] to-[#1F1F1F]">
                    {organizationCover ? (
                      <img src={organizationCover} alt="Organization cover preview" className="size-full object-cover" />
                    ) : (
                      <ImagePlus className="size-8 text-[#6B7280]" />
                    )}
                    <Label
                      htmlFor="organization-cover"
                      className="absolute right-3 top-3 cursor-pointer rounded-lg bg-black/60 px-3 py-2 text-white backdrop-blur hover:bg-black/75"
                    >
                      <Upload className="size-4" />
                      Cover
                    </Label>
                    <Input
                      id="organization-cover"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(event) => previewImage(event, setOrganizationCover)}
                    />
                  </div>
                  <div className="flex items-center gap-4 p-4">
                    <div className="-mt-10 flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border-4 border-[#121212] bg-[#009F8E] text-white shadow-lg">
                      {organizationLogo ? (
                        <img src={organizationLogo} alt="Organization logo preview" className="size-full object-cover" />
                      ) : (
                        <Building2 className="size-7" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-medium text-[#E0E0E0]">Organization branding</div>
                      <div className="mt-1 text-[12px] text-[#6B7280]">Add a square logo and wide cover image.</div>
                    </div>
                    <Label
                      htmlFor="organization-logo"
                      className="cursor-pointer rounded-lg border border-[#333333] bg-[#1F1F1F] px-3 py-2 text-[#E0E0E0] hover:border-[#009F8E]"
                    >
                      <Camera className="size-4" />
                      Logo
                    </Label>
                    <Input
                      id="organization-logo"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(event) => previewImage(event, setOrganizationLogo)}
                    />
                  </div>
                </div>

                {/* Org name */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Organization Name <span className="text-[#EF4444]">*</span></label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type="text"
                      placeholder="Acme Corp"
                      value={form.orgName}
                      onChange={e => set('orgName', e.target.value)}
                      className={`w-full h-11 pl-10 pr-4 rounded-lg border bg-[#121212] text-[#E0E0E0] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.orgName ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    />
                  </div>
                  {errors.orgName && <p className="text-[12px] text-[#EF4444] mt-1">{errors.orgName}</p>}
                </div>

                {/* Work email */}
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <label className="block text-[14px] font-medium text-[#9CA3AF]">
                      Work Email <span className="text-[#EF4444]">*</span>
                    </label>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label="Why this email is used"
                          className="size-5 text-[#6B7280] hover:bg-transparent hover:text-[#9CA3AF]"
                        >
                          <Info className="size-3.5" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent side="top" sideOffset={6}>
                        Use the same email as the admin email.
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                    <input
                      type="email"
                      value={form.adminEmail}
                      readOnly
                      className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#333333] bg-[#121212] text-[#9CA3AF] cursor-not-allowed text-[15px]"
                    />
                  </div>
                </div>

                {/* Industry */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-1.5">Industry <span className="text-[#EF4444]">*</span></label>
                  <select
                    value={form.industry}
                    onChange={e => set('industry', e.target.value)}
                    className={`w-full h-11 px-3 rounded-lg border bg-[#121212] focus:outline-none focus:ring-2 focus:ring-[#009F8E] focus:border-transparent transition-all text-[15px] ${errors.industry ? 'border-[#EF4444]' : 'border-[#333333]'}`}
                    style={{ color: form.industry ? '#E0E0E0' : '#4B5563' }}
                  >
                    <option value="" disabled>Select industry</option>
                    {industries.map(i => <option key={i} value={i} style={{ backgroundColor: '#121212', color: '#E0E0E0' }}>{i}</option>)}
                  </select>
                  {errors.industry && <p className="text-[12px] text-[#EF4444] mt-1">{errors.industry}</p>}
                </div>

                {/* Company size */}
                <div>
                  <label className="block text-[14px] font-medium text-[#9CA3AF] mb-3">Company Size <span className="text-[#EF4444]">*</span></label>
                  <div className="grid grid-cols-1 gap-2">
                    {companySizes.map(({ label, value }) => (
                      <label
                        key={value}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                          form.companySize === value
                            ? 'border-[#009F8E] bg-[#009F8E0D]'
                            : 'border-[#333333] bg-[#121212] hover:border-[#444444]'
                        }`}
                      >
                        <div
                          className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                          style={{ borderColor: form.companySize === value ? '#009F8E' : '#4B5563' }}
                        >
                          {form.companySize === value && <div className="w-2 h-2 rounded-full bg-[#009F8E]" />}
                        </div>
                        <input type="radio" name="companySize" value={value} checked={form.companySize === value} onChange={e => set('companySize', e.target.value)} className="sr-only" />
                        <span className="text-[14px] text-[#E0E0E0]">{label}</span>
                      </label>
                    ))}
                  </div>
                  {errors.companySize && <p className="text-[12px] text-[#EF4444] mt-1">{errors.companySize}</p>}
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <div
                    onClick={() => set('agreeTerms', !form.agreeTerms)}
                    className="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-150"
                    style={{ borderColor: form.agreeTerms ? '#009F8E' : '#4B5563', backgroundColor: form.agreeTerms ? '#009F8E' : 'transparent' }}
                  >
                    {form.agreeTerms && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-[14px] text-[#9CA3AF] leading-relaxed">
                    I agree to the{' '}
                    <span className="text-[#009F8E] hover:underline cursor-pointer">Terms of Service</span>{' '}
                    and{' '}
                    <span className="text-[#009F8E] hover:underline cursor-pointer">Privacy Policy</span>
                  </span>
                </label>
                {errors.agreeTerms && <p className="text-[12px] text-[#EF4444]">{errors.agreeTerms}</p>}

                <button
                  type="submit"
                  className="w-full h-11 rounded-lg bg-[#009F8E] hover:bg-[#008578] text-white font-semibold text-[15px] transition-all duration-200 mt-2"
                >
                  Create Organization
                </button>
              </form>
            </>
          )}

          <p className="text-[14px] text-[#6B7280] text-center mt-6">
            Already registered?{' '}
            <Link to="/login" className="text-[#009F8E] font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
