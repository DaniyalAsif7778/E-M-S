import { useState } from 'react';
import {
  Building2,
  Camera,
  Check,
  Clock3,
  Globe2,
  ImagePlus,
  Mail,
  MapPin,
  Save,
  ShieldCheck,
  Upload,
  Users,
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Textarea } from '../../components/ui/textarea';
import type { Organization, OrganizationSize } from '../../../types';

const industries = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Retail',
  'Manufacturing',
  'Consulting',
  'Other',
];

const companySizes: Array<{ label: string; value: OrganizationSize }> = [
  { label: '1–10 employees', value: 'micro' },
  { label: '11–50 employees', value: 'small' },
  { label: '51–200 employees', value: 'medium' },
  { label: '201–1000 employees', value: 'large' },
  { label: '1000+ employees', value: 'enterprise' },
];

const initialOrganization: Organization = {
  id: 'org-acme',
  name: 'Acme Corporation',
  slug: 'acme-corporation',
  workEmail: 'admin@acme.com',
  industry: 'Technology',
  companySize: 'medium',
  status: 'active',
  timezone: 'America/Los_Angeles',
  description: 'Building better tools for modern teams.',
  phone: '+1 (415) 555-0128',
  website: 'https://acme.com',
  address: '123 Market Street, San Francisco, CA 94105',
  memberCount: 186,
  departmentCount: 8,
  createdAt: '2026-01-12T10:00:00Z',
  updatedAt: '2026-03-18T14:30:00Z',
};

export default function AdminOrganizations() {
  const [organization, setOrganization] = useState(initialOrganization);
  const [adminAvatarPreview, setAdminAvatarPreview] = useState<string>();
  const [logoPreview, setLogoPreview] = useState<string>();
  const [coverPreview, setCoverPreview] = useState<string>();
  const [saved, setSaved] = useState(false);

  const updateOrganization = <Key extends keyof Organization>(
    key: Key,
    value: Organization[Key],
  ) => {
    setSaved(false);
    setOrganization((current) => ({ ...current, [key]: value }));
  };

  const previewImage = (
    event: React.ChangeEvent<HTMLInputElement>,
    setPreview: (url: string) => void,
  ) => {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const saveSettings = () => {
    setOrganization((current) => ({ ...current, updatedAt: new Date().toISOString() }));
    setSaved(true);
  };

  return (
    <DashboardLayout role="admin" userName="Admin User" userRole="Organization Administrator">
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="text-3xl font-semibold tracking-tight">Organization</div>
            <div className="max-w-2xl text-muted-foreground">
              Manage your organization profile, brand, workspace defaults, and access. Each admin
              account controls one organization.
            </div>
          </div>
          <div className="flex items-center gap-3">
            {saved && (
              <div className="flex items-center gap-2 text-sm text-primary">
                <Check className="size-4" />
                Changes saved
              </div>
            )}
            <Button onClick={saveSettings}>
              <Save />
              Save changes
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="relative h-44 bg-gradient-to-br from-primary/35 via-primary/10 to-background">
            {coverPreview && (
              <img
                src={coverPreview}
                alt="Organization cover preview"
                className="size-full object-cover"
              />
            )}
            <div className="absolute right-4 top-4">
              <Label
                htmlFor="quick-cover-upload"
                className="cursor-pointer rounded-md bg-background/85 px-3 py-2 text-foreground shadow-sm backdrop-blur hover:bg-background"
              >
                <Camera className="size-4" />
                Change cover
              </Label>
              <Input
                id="quick-cover-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={(event) => previewImage(event, setCoverPreview)}
              />
            </div>
          </div>
          <CardContent className="relative flex flex-col gap-4 pb-6 pt-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="absolute -top-14 left-6 flex size-28 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-primary text-primary-foreground shadow-lg">
              {logoPreview ? (
                <img src={logoPreview} alt="Organization logo preview" className="size-full object-cover" />
              ) : (
                <Building2 className="size-12" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-2xl font-semibold">{organization.name}</div>
                <Badge variant="secondary" className="capitalize">
                  {organization.status}
                </Badge>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {organization.slug} · {organization.industry}
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <div>
                <div className="font-semibold">{organization.memberCount}</div>
                <div className="text-muted-foreground">Members</div>
              </div>
              <div>
                <div className="font-semibold">{organization.departmentCount}</div>
                <div className="text-muted-foreground">Departments</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="profile" className="gap-6">
          <TabsList className="h-auto w-full justify-start overflow-x-auto p-1 sm:w-fit">
            <TabsTrigger value="profile">
              <Building2 />
              Profile
            </TabsTrigger>
            <TabsTrigger value="branding">
              <ImagePlus />
              Branding
            </TabsTrigger>
            <TabsTrigger value="preferences">
              <Globe2 />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="access">
              <ShieldCheck />
              Access
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-xl font-semibold">Organization profile</CardTitle>
                <CardDescription>
                  Public and internal details used throughout the employee workspace.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 pt-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="organization-name">Organization name</Label>
                    <Input
                      id="organization-name"
                      value={organization.name}
                      onChange={(event) => updateOrganization('name', event.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization-email">Work email</Label>
                    <Input
                      id="organization-email"
                      type="email"
                      value={organization.workEmail}
                      onChange={(event) => updateOrganization('workEmail', event.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization-phone">Phone</Label>
                    <Input
                      id="organization-phone"
                      value={organization.phone}
                      onChange={(event) => updateOrganization('phone', event.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization-website">Website</Label>
                    <Input
                      id="organization-website"
                      type="url"
                      value={organization.website}
                      onChange={(event) => updateOrganization('website', event.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization-industry">Industry</Label>
                    <Select
                      value={organization.industry}
                      onValueChange={(industry) => updateOrganization('industry', industry)}
                    >
                      <SelectTrigger id="organization-industry">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="organization-size">Company size</Label>
                    <Select
                      value={organization.companySize}
                      onValueChange={(companySize: OrganizationSize) =>
                        updateOrganization('companySize', companySize)
                      }
                    >
                      <SelectTrigger id="organization-size">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {companySizes.map((size) => (
                          <SelectItem key={size.value} value={size.value}>
                            {size.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="organization-description">About</Label>
                  <Textarea
                    id="organization-description"
                    rows={4}
                    value={organization.description}
                    onChange={(event) => updateOrganization('description', event.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="organization-address">Address</Label>
                  <Input
                    id="organization-address"
                    value={organization.address}
                    onChange={(event) => updateOrganization('address', event.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="branding">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">Organization logo</CardTitle>
                  <CardDescription>
                    Used in navigation, reports, and organization communications.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-5 sm:flex-row">
                  <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-muted text-primary">
                    {logoPreview ? (
                      <img src={logoPreview} alt="Organization logo preview" className="size-full object-cover" />
                    ) : (
                      <Building2 className="size-11" />
                    )}
                  </div>
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      Square PNG, JPG, or WebP. Recommended size 512 × 512.
                    </div>
                    <Label
                      htmlFor="logo-upload"
                      className="inline-flex cursor-pointer rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
                    >
                      <Upload className="size-4" />
                      Upload logo
                    </Label>
                    <Input
                      id="logo-upload"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(event) => previewImage(event, setLogoPreview)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">Cover image</CardTitle>
                  <CardDescription>
                    Appears on your organization profile and welcome surfaces.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex aspect-[3/1] items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br from-primary/25 to-muted">
                    {coverPreview ? (
                      <img src={coverPreview} alt="Organization cover preview" className="size-full object-cover" />
                    ) : (
                      <ImagePlus className="size-9 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm text-muted-foreground">
                      Recommended size 1600 × 600.
                    </div>
                    <Label
                      htmlFor="cover-upload"
                      className="inline-flex cursor-pointer rounded-md border bg-background px-4 py-2 text-foreground hover:bg-accent"
                    >
                      <Upload className="size-4" />
                      Upload cover
                    </Label>
                    <Input
                      id="cover-upload"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(event) => previewImage(event, setCoverPreview)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="preferences">
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-xl font-semibold">Workspace preferences</CardTitle>
                <CardDescription>
                  Defaults applied to dates, times, and communication across the organization.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 pt-6 md:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="organization-timezone">Timezone</Label>
                  <Select
                    value={organization.timezone}
                    onValueChange={(timezone) => updateOrganization('timezone', timezone)}
                  >
                    <SelectTrigger id="organization-timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="Europe/London">London</SelectItem>
                      <SelectItem value="Asia/Kolkata">India Standard Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="organization-language">Default language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger id="organization-language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="organization-date-format">Date format</Label>
                  <Select defaultValue="MM/DD/YYYY">
                    <SelectTrigger id="organization-date-format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="organization-week-start">Week starts on</Label>
                  <Select defaultValue="monday">
                    <SelectTrigger id="organization-week-start">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="sunday">Sunday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="access">
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader className="border-b">
                  <CardTitle className="text-xl font-semibold">Administrator access</CardTitle>
                  <CardDescription>
                    The account owner can fully manage this organization and cannot administer a
                    second organization.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="flex flex-col gap-4 rounded-lg border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-primary text-primary-foreground">
                        {adminAvatarPreview ? (
                          <img
                            src={adminAvatarPreview}
                            alt="Admin profile preview"
                            className="size-full object-cover"
                          />
                        ) : (
                          'AU'
                        )}
                      </div>
                      <div>
                        <div className="font-medium">Admin User</div>
                        <div className="text-sm text-muted-foreground">{organization.workEmail}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Label
                        htmlFor="admin-avatar-upload"
                        className="cursor-pointer rounded-md border bg-background px-3 py-2 text-foreground hover:bg-accent"
                      >
                        <Camera className="size-4" />
                        Change photo
                      </Label>
                      <Input
                        id="admin-avatar-upload"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="sr-only"
                        onChange={(event) => previewImage(event, setAdminAvatarPreview)}
                      />
                      <Badge>Owner</Badge>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-lg border p-4">
                      <ShieldCheck className="size-5 text-primary" />
                      <div>
                        <div className="font-medium">Full settings access</div>
                        <div className="text-sm text-muted-foreground">Profile, brand, and security</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-lg border p-4">
                      <Users className="size-5 text-primary" />
                      <div>
                        <div className="font-medium">Member management</div>
                        <div className="text-sm text-muted-foreground">Invite and assign roles</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">Workspace details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <Mail className="size-4 text-muted-foreground" />
                    <span className="truncate">{organization.workEmail}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="size-4 text-muted-foreground" />
                    <span>{organization.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock3 className="size-4 text-muted-foreground" />
                    <span>{organization.timezone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe2 className="size-4 text-muted-foreground" />
                    <span>{organization.website}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
