import { redirect } from 'next/navigation';
import { getCurrentCustomer } from '@/actions/auth/auth';
import { Metadata } from 'next';
import { CheckCircle2, Mail, Phone, UserRound } from 'lucide-react';
import { privateRobots } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'My Profile',
  description: 'Manage your account settings and preferences',
  robots: privateRobots,
  alternates: {
    canonical: '/profile',
  },
};

export default async function ProfilePage() {
  const customer = await getCurrentCustomer();

  if (!customer) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="space-y-4 sm:space-y-6">
          <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm sm:p-7">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Account</p>
            <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">My Profile</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Manage your account details and saved contact information.
            </p>
          </div>

          {/* Profile Overview */}
          <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Profile Picture */}
              <div className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/15 sm:h-24 sm:w-24">
                {customer.profile_picture ? (
                  <img
                    src={customer.profile_picture}
                    alt="Profile"
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold text-primary sm:text-3xl">
                    {(customer.name || customer.email)?.[0].toUpperCase()}
                  </span>
                )}
              </div>

              {/* Profile Info */}
              <div className="min-w-0 flex-1">
                <h2 className="mb-1 truncate text-xl font-bold text-foreground sm:text-2xl">
                  {customer.name || 'Customer'}
                </h2>
                <p className="break-all text-sm font-medium text-muted-foreground">{customer.email}</p>
                {customer.phone && (
                  <p className="mt-1 text-sm font-medium text-muted-foreground">{customer.phone}</p>
                )}
              </div>

            </div>
          </div>

          {/* Account Details Section */}
          <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="mb-5 text-lg font-bold text-foreground">Account Details</h3>
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border/70 bg-secondary/45 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <UserRound className="size-4" />
                    Full Name
                  </div>
                  <p className="font-semibold text-foreground">{customer.name || 'Not provided'}</p>
                </div>
                <div className="rounded-lg border border-border/70 bg-secondary/45 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <Mail className="size-4" />
                    Email Address
                  </div>
                  <p className="break-all font-semibold text-foreground">{customer.email}</p>
                </div>
                {customer.phone && (
                  <div className="rounded-lg border border-border/70 bg-secondary/45 p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                      <Phone className="size-4" />
                      Phone Number
                    </div>
                    <p className="font-semibold text-foreground">{customer.phone}</p>
                  </div>
                )}
                <div className="rounded-lg border border-border/70 bg-secondary/45 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <CheckCircle2 className="size-4" />
                    Account Status
                  </div>
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
                      Active
                    </span>
                </div>
            </div>
          </div>
    </div>
  );
}
