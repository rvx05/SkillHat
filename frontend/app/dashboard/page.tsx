'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import NotificationBell from '@/app/components/NotificationBell';
import StarRating from '@/app/components/StarRating';
import StatusBadge from '@/app/components/StatusBadge';
import { api } from '@/src/utils/api';

interface UserProfile {
  id: number;
  email: string;
  fullName: string;
  role: 'WORKER' | 'CUSTOMER';
  isVerified: boolean;
  verificationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  certificationUrl?: string;
}

type JobStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

interface JobPerson {
  fullName?: string;
  phone?: string;
}

interface ServiceRequestSummary {
  id: number;
  title: string;
  category: string;
  status: JobStatus;
  scheduledDate: string;
  address?: string | null;
  worker?: JobPerson | null;
  customer?: JobPerson | null;
}

interface DashboardSummary {
  unreadNotifications?: number;
  worker?: {
    activeJobs: number;
    upcomingJobs: number;
    completedJobs: number;
    currentJob: ServiceRequestSummary | null;
    nextScheduledJob: ServiceRequestSummary | null;
    rating?: {
      averageRating: number;
      totalReviews: number;
      verificationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
      isVerified?: boolean;
    };
  };
  customer?: {
    activeJobs: number;
    upcomingJobs: number;
    completedJobs: number;
    cancelledJobs: number;
    totalJobs: number;
    recentActiveJobs: ServiceRequestSummary[];
    nextScheduledJob: ServiceRequestSummary | null;
  };
}

const formatScheduledDate = (dateString: string) =>
  new Date(dateString).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);

function WidgetShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm shadow-slate-200/60 backdrop-blur">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{title}</p>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

function JobSummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2 last:border-b-0 last:pb-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="max-w-[60%] text-right text-sm font-medium text-slate-900">{value}</span>
    </div>
  );
}

function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-full bg-slate-200/90 ${className}`} />;
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eff6ff,_#eef2ff_35%,_#f8fafc_70%,_#ffffff_100%)] text-slate-900">
      <header className="border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-10 w-10 rounded-lg" />
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-32" />
              <SkeletonBlock className="h-3 w-40" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-10 w-10" />
            <SkeletonBlock className="h-10 w-20" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-white/80 bg-slate-950 px-6 py-8 text-white shadow-2xl shadow-slate-900/10 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <SkeletonBlock className="h-3 w-28 bg-white/15" />
              <SkeletonBlock className="h-10 w-72 bg-white/15" />
              <div className="space-y-2">
                <SkeletonBlock className="h-4 w-full max-w-2xl bg-white/15" />
                <SkeletonBlock className="h-4 w-5/6 max-w-xl bg-white/15" />
              </div>
            </div>
            <div className="flex gap-3">
              <SkeletonBlock className="h-10 w-24 bg-white/15" />
              <SkeletonBlock className="h-10 w-28 bg-white/15" />
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 space-y-2">
            <SkeletonBlock className="h-6 w-28" />
            <SkeletonBlock className="h-4 w-56" />
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <WidgetSkeleton />
            <WidgetSkeleton />
            <WidgetSkeleton />
          </div>
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm shadow-slate-200/60 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <SkeletonBlock className="h-6 w-48" />
              <SkeletonBlock className="h-10 w-28" />
            </div>
            <div className="mt-6 space-y-4">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-2/3" />
            </div>
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
              <SkeletonBlock className="h-5 w-32" />
              <div className="mt-4 space-y-2">
                <SkeletonBlock className="h-10 w-full rounded-xl" />
                <SkeletonBlock className="h-10 w-full rounded-xl" />
                <SkeletonBlock className="h-10 w-full rounded-xl" />
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
              <SkeletonBlock className="h-5 w-24" />
              <div className="mt-4 space-y-2">
                <SkeletonBlock className="h-10 w-full rounded-xl" />
                <SkeletonBlock className="h-10 w-full rounded-xl" />
                <SkeletonBlock className="h-10 w-full rounded-xl" />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function WidgetSkeleton() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm shadow-slate-200/60 backdrop-blur">
      <div className="mb-4 space-y-2">
        <SkeletonBlock className="h-3 w-28" />
        <SkeletonBlock className="h-4 w-56" />
      </div>
      <div className="space-y-3">
        <SkeletonBlock className="h-6 w-40" />
        <SkeletonBlock className="h-4 w-3/4" />
        <SkeletonBlock className="h-4 w-2/3" />
        <SkeletonBlock className="h-12 w-full rounded-2xl" />
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const hasSubmittedVerification =
    user?.role === 'WORKER' && Boolean(user.certificationUrl);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const profileResponse = await api.get('/users/profile');
        setUser(profileResponse.data);

        setSummaryLoading(true);
        try {
          const summaryResponse = await api.get('/dashboard/summary');
          setSummary(summaryResponse.data);
        } catch (summaryError) {
          console.error('Failed to fetch dashboard summary:', summaryError);
          setSummary(null);
        } finally {
          setSummaryLoading(false);
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (!user) {
    return null;
  }

  const workerSummary = summary?.worker;
  const customerSummary = summary?.customer;
  const currentJob = workerSummary?.currentJob;
  const nextWorkerJob = workerSummary?.nextScheduledJob;
  const nextCustomerJob = customerSummary?.nextScheduledJob;
  const bookedServices = customerSummary?.recentActiveJobs ?? [];
  const todaysEarnings = 0;
  const workerReviewCount = workerSummary?.rating?.totalReviews ?? 0;
  const workerAverageRating = workerReviewCount > 0 ? Number(workerSummary?.rating?.averageRating ?? 0) || 0 : 0;
  const workerRatingLabel =
    workerReviewCount > 0
      ? `${workerAverageRating.toFixed(1)} average across ${workerReviewCount} review${workerReviewCount === 1 ? '' : 's'}`
      : 'No reviews yet';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#eff6ff,_#eef2ff_35%,_#f8fafc_70%,_#ffffff_100%)] text-slate-900">
      <header className="border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/skillhat_logo_v2.png"
              alt="SkillHat Logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-950">SkillHat</h1>
              <p className="text-xs text-slate-500">Your workspace for jobs and requests</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <button
              onClick={handleLogout}
              className="rounded-full px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-white/80 bg-slate-950 px-6 py-8 text-white shadow-2xl shadow-slate-900/10 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-300">Dashboard</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Welcome back, {user.fullName}.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                {user.role === 'WORKER'
                  ? 'Track active jobs, upcoming schedules, and the next assignment without leaving the dashboard.'
                  : 'Monitor request progress, booked services, and the current state of your job queue.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  user.role === 'WORKER'
                    ? 'bg-sky-400/15 text-sky-200 ring-1 ring-inset ring-sky-300/20'
                    : 'bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-300/20'
                }`}
              >
                {user.role}
              </span>
              {user.isVerified && (
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-white/20">
                  Verified account
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Widgets</h3>
              <p className="text-sm text-slate-600">Role-specific status at a glance.</p>
            </div>
          </div>

          {user.role === 'WORKER' && (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              <WidgetShell title="Current Job" subtitle="What you are actively working on right now.">
                {summaryLoading ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <SkeletonBlock className="h-5 w-40" />
                        <SkeletonBlock className="h-4 w-24" />
                      </div>
                      <SkeletonBlock className="h-7 w-20" />
                    </div>
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-4/5" />
                    <SkeletonBlock className="h-4 w-3/5" />
                  </div>
                ) : currentJob ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-950">{currentJob.title}</h4>
                        <p className="text-sm text-slate-600">{currentJob.category}</p>
                      </div>
                      <StatusBadge status={currentJob.status} />
                    </div>
                    <JobSummaryRow label="Customer" value={currentJob.customer?.fullName || 'Unassigned'} />
                    <JobSummaryRow label="Scheduled" value={formatScheduledDate(currentJob.scheduledDate)} />
                    <JobSummaryRow label="Address" value={currentJob.address || 'No address provided'} />
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    No current job is in progress. When a job starts, it will appear here.
                  </p>
                )}
              </WidgetShell>

              <WidgetShell title="Today's Earnings" subtitle="Check here to keep track of your daily earnings!">
                {summaryLoading ? (
                  <div className="space-y-3">
                    <SkeletonBlock className="h-12 w-36" />
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-12 w-full rounded-xl" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="text-4xl font-semibold tracking-tight text-slate-950">
                      {formatCurrency(todaysEarnings)}
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                      Completed jobs today: {workerSummary?.completedJobs ?? 0}
                    </div>
                  </div>
                )}
              </WidgetShell>

              <WidgetShell title="Next Scheduled Job" subtitle="The next booking on your calendar.">
                {summaryLoading ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2">
                        <SkeletonBlock className="h-5 w-40" />
                        <SkeletonBlock className="h-4 w-24" />
                      </div>
                      <SkeletonBlock className="h-7 w-20" />
                    </div>
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-4/5" />
                    <SkeletonBlock className="h-4 w-3/5" />
                  </div>
                ) : nextWorkerJob ? (
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold text-slate-950">{nextWorkerJob.title}</h4>
                        <p className="text-sm text-slate-600">{nextWorkerJob.category}</p>
                      </div>
                      <StatusBadge status={nextWorkerJob.status} />
                    </div>
                    <JobSummaryRow label="Customer" value={nextWorkerJob.customer?.fullName || 'Unknown'} />
                    <JobSummaryRow label="When" value={formatScheduledDate(nextWorkerJob.scheduledDate)} />
                    <JobSummaryRow label="Address" value={nextWorkerJob.address || 'No address provided'} />
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    No upcoming job is scheduled yet. Check the job board for your next assignment.
                  </p>
                )}
              </WidgetShell>
            </div>
          )}

          {user.role === 'CUSTOMER' && (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <WidgetShell title="Active Request Status" subtitle="A quick view of your open requests and their status.">
                {summaryLoading ? (
                  <div className="space-y-4">
                    <div className="flex items-end justify-between gap-4">
                      <div className="space-y-2">
                        <SkeletonBlock className="h-4 w-28" />
                        <SkeletonBlock className="h-10 w-20" />
                      </div>
                      <SkeletonBlock className="h-9 w-28 rounded-full" />
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <SkeletonBlock className="h-4 w-40" />
                      <SkeletonBlock className="h-4 w-56" />
                      <SkeletonBlock className="h-4 w-32" />
                    </div>
                  </div>
                ) : customerSummary ? (
                  <div className="space-y-4">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-500">Active requests</p>
                        <p className="text-4xl font-semibold tracking-tight text-slate-950">
                          {customerSummary.activeJobs}
                        </p>
                      </div>
                      <div className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                        {customerSummary.upcomingJobs} scheduled
                      </div>
                    </div>

                    {nextCustomerJob ? (
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-semibold text-slate-950">Next scheduled request</p>
                            <p className="text-sm text-slate-600">{nextCustomerJob.title}</p>
                          </div>
                          <StatusBadge status={nextCustomerJob.status} />
                        </div>
                        <p className="mt-3 text-sm text-slate-600">
                          {formatScheduledDate(nextCustomerJob.scheduledDate)}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600">
                        No active request is scheduled yet. Create a request to start tracking progress.
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    We could not load your request summary right now.
                  </p>
                )}
              </WidgetShell>

              <WidgetShell title="Booked Services" subtitle="Recent active services you have posted.">
                {summaryLoading ? (
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <SkeletonBlock className="h-4 w-40" />
                      <SkeletonBlock className="h-4 w-56" />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <SkeletonBlock className="h-4 w-full" />
                        <SkeletonBlock className="h-4 w-full" />
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                      <SkeletonBlock className="h-4 w-36" />
                      <SkeletonBlock className="h-4 w-48" />
                      <div className="grid gap-2 sm:grid-cols-2">
                        <SkeletonBlock className="h-4 w-full" />
                        <SkeletonBlock className="h-4 w-full" />
                      </div>
                    </div>
                  </div>
                ) : bookedServices.length > 0 ? (
                  <div className="space-y-3">
                    {bookedServices.slice(0, 3).map((job) => (
                      <article key={job.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="text-base font-semibold text-slate-950">{job.title}</h4>
                            <p className="text-sm text-slate-600">
                              {job.category} • {formatScheduledDate(job.scheduledDate)}
                            </p>
                          </div>
                          <StatusBadge status={job.status} />
                        </div>

                        <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                          <p>
                            <span className="font-medium text-slate-500">Worker: </span>
                            {job.worker?.fullName || 'Not assigned yet'}
                          </p>
                          <p>
                            <span className="font-medium text-slate-500">Address: </span>
                            {job.address || 'No address provided'}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    You have no active bookings yet. Once you post a request, it will appear here.
                  </p>
                )}
              </WidgetShell>
            </div>
          )}
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm shadow-slate-200/60 backdrop-blur">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-semibold text-slate-950">Profile Information</h3>
              <button
                onClick={() => router.push('/profile/edit')}
                className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Edit Profile
              </button>
            </div>

            <div className="mt-6 space-y-1">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3">
                <span className="text-sm font-medium text-slate-500">Full Name</span>
                <span className="text-sm text-slate-950">{user.fullName}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3">
                <span className="text-sm font-medium text-slate-500">Email</span>
                <span className="text-sm text-slate-950">{user.email}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3">
                <span className="text-sm font-medium text-slate-500">Account Type</span>
                <span className="text-sm text-slate-950">{user.role}</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="text-sm font-medium text-slate-500">Status</span>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    user.role === 'CUSTOMER'
                      ? 'bg-emerald-100 text-emerald-800'
                      : user.isVerified
                        ? 'bg-emerald-100 text-emerald-800'
                        : hasSubmittedVerification
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {user.role === 'CUSTOMER'
                    ? 'CUSTOMER'
                    : user.isVerified
                      ? 'Verified'
                      : hasSubmittedVerification
                        ? 'Verification Submitted'
                        : 'Pending Verification'}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {user.role === 'WORKER' && (
              <>
                {!user.isVerified && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <div className="flex items-start">
                      <svg
                        className="mr-2 mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      <div>
                        <h4 className="mb-1 text-sm font-semibold text-amber-900">
                          {hasSubmittedVerification ? 'Verification Submitted' : 'Verification Required'}
                        </h4>
                        <p className="text-xs text-amber-800">
                          {hasSubmittedVerification
                            ? "Your account is under review. You'll be notified once verified."
                            : 'Submit your certification URL to start verification.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <WidgetShell title="Worker Rating" subtitle="Your customer feedback at a glance.">
                  {summaryLoading ? (
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <SkeletonBlock className="h-4 w-28" />
                          <SkeletonBlock className="h-10 w-20" />
                        </div>
                        <SkeletonBlock className="h-9 w-24 rounded-full" />
                      </div>
                      <SkeletonBlock className="h-12 w-full rounded-2xl" />
                      <SkeletonBlock className="h-4 w-4/5" />
                    </div>
                  ) : workerSummary?.rating ? (
                    <div className="space-y-4">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="text-sm text-slate-500">Average rating</p>
                          <p className="text-4xl font-semibold tracking-tight text-slate-950">
                            {workerAverageRating.toFixed(1)}
                          </p>
                        </div>
                        <div className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                          {workerReviewCount} review{workerReviewCount === 1 ? '' : 's'}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-slate-50 p-4">
                        <StarRating value={Math.round(workerAverageRating)} onChange={() => undefined} disabled label={workerRatingLabel} />
                        <p className="mt-3 text-sm text-slate-600">
                          {workerReviewCount > 0
                            ? `Based on ${workerReviewCount} completed review${workerReviewCount === 1 ? '' : 's'}.`
                            : 'No completed reviews yet.'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-600">We could not load your rating right now.</p>
                  )}
                </WidgetShell>

                <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
                  <h4 className="mb-3 font-semibold text-slate-950">Worker Actions</h4>
                  <div className="space-y-2">
                    {!user.isVerified && !hasSubmittedVerification && (
                      <button
                        onClick={() => router.push('/verify-worker')}
                        className="w-full rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-left transition hover:bg-sky-100"
                      >
                        <p className="text-sm font-medium text-sky-900">Request Verification</p>
                        <p className="text-xs text-sky-700">Complete verification process</p>
                      </button>
                    )}
                    <button
                      onClick={() => router.push('/worker/jobs')}
                      className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                    >
                      <p className="text-sm font-medium text-slate-950">Browse Jobs</p>
                      <p className="text-xs text-slate-600">Find new opportunities</p>
                    </button>
                    <button
                      onClick={() => router.push('/my-jobs')}
                      className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                    >
                      <p className="text-sm font-medium text-slate-950">My Applications</p>
                      <p className="text-xs text-slate-600">Track your job applications</p>
                    </button>
                  </div>
                </div>
              </>
            )}

            {user.role === 'CUSTOMER' && (
              <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
                <h4 className="mb-3 font-semibold text-slate-950">Customer Actions</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => router.push('/service-requests/new')}
                    className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                  >
                    <p className="text-sm font-medium text-slate-950">Post a Job</p>
                    <p className="text-xs text-slate-600">Find workers for your task</p>
                  </button>
                  <button
                    onClick={() => router.push('/my-jobs')}
                    className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                  >
                    <p className="text-sm font-medium text-slate-950">My Jobs</p>
                    <p className="text-xs text-slate-600">View posted jobs</p>
                  </button>
                  <button
                    onClick={() => router.push('/job-history')}
                    className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                  >
                    <p className="text-sm font-medium text-slate-950">Job History</p>
                    <p className="text-xs text-slate-600">Filter by completed, cancelled, and more</p>
                  </button>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm shadow-slate-200/60 backdrop-blur">
              <h4 className="mb-3 font-semibold text-slate-950">Account</h4>
              <div className="space-y-2">
                <button
                  onClick={() => router.push('/settings')}
                  className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                >
                  <p className="text-sm font-medium text-slate-950">Settings</p>
                  <p className="text-xs text-slate-600">Manage preferences</p>
                </button>
                <button
                  onClick={() => router.push('/job-history')}
                  className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100"
                >
                  <p className="text-sm font-medium text-slate-950">Job History</p>
                  <p className="text-xs text-slate-600">View and filter your past jobs</p>
                </button>
                <button className="w-full rounded-xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100">
                  <p className="text-sm font-medium text-slate-950">Help & Support</p>
                  <p className="text-xs text-slate-600">Get assistance</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
