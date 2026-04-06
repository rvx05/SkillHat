'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';
import StatusBadge from '@/app/components/StatusBadge';

type JobStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
type Role = 'WORKER' | 'CUSTOMER';
type HistoryFilter = 'ALL' | JobStatus;

interface UserProfile {
  id: number;
  role: Role;
  fullName: string;
}

interface JobPerson {
  fullName?: string;
  phone?: string;
}

interface JobHistoryItem {
  id: number;
  title: string;
  category: string;
  status: JobStatus;
  description?: string;
  address?: string | null;
  createdAt: string;
  scheduledDate: string;
  customer?: JobPerson | null;
  worker?: JobPerson | null;
}

const HISTORY_FILTERS: Array<{ key: HistoryFilter; label: string }> = [
  { key: 'ALL', label: 'All' },
  { key: 'COMPLETED', label: 'Completed' },
  { key: 'CANCELLED', label: 'Cancelled' },
  { key: 'IN_PROGRESS', label: 'In Progress' },
  { key: 'ASSIGNED', label: 'Assigned' },
  { key: 'PENDING', label: 'Pending' },
];

const formatDateTime = (dateString: string) =>
  new Date(dateString).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

function HistoryCard({ job }: { job: JobHistoryItem }) {
  const workerName = job.worker?.fullName || 'Not assigned yet';
  const workerPhone = job.worker?.phone || 'N/A';

  return (
    <article className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">{job.title}</h3>
          <p className="text-sm text-gray-600">{job.category}</p>
          <p className="mt-1 text-xs text-gray-500">Scheduled: {formatDateTime(job.scheduledDate)}</p>
          <p className="text-xs text-gray-500">Created: {formatDateTime(job.createdAt)}</p>
          {job.address && <p className="mt-1 text-xs text-gray-500">{job.address}</p>}
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="mt-3 rounded-md border border-gray-200 bg-white p-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-700">Worker Details</p>
        <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          <p className="text-gray-700">
            <span className="font-medium text-gray-600">Name: </span>
            {workerName}
          </p>
          <p className="text-gray-700">
            <span className="font-medium text-gray-600">Phone: </span>
            {workerPhone}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function JobHistoryPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [jobs, setJobs] = useState<JobHistoryItem[]>([]);
  const [filter, setFilter] = useState<HistoryFilter>('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const profileResponse = await api.get('/users/profile');
        const profileData: UserProfile = profileResponse.data;
        setUser(profileData);

        const jobsResponse = await api.get('/service-requests/my');
        const allJobs: JobHistoryItem[] = Array.isArray(jobsResponse.data) ? jobsResponse.data : [];

        const sortedByRecent = [...allJobs].sort((a, b) => {
          const aTime = new Date(a.scheduledDate || a.createdAt).getTime();
          const bTime = new Date(b.scheduledDate || b.createdAt).getTime();
          return bTime - aTime;
        });

        setJobs(sortedByRecent);
      } catch (err: any) {
        const message =
          err?.response?.data?.error ||
          err?.response?.data?.message ||
          'Unable to load job history right now.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobHistory();
  }, [router]);

  const counts = useMemo(() => {
    return jobs.reduce<Record<JobStatus, number>>(
      (acc, job) => {
        acc[job.status] += 1;
        return acc;
      },
      {
        PENDING: 0,
        ASSIGNED: 0,
        IN_PROGRESS: 0,
        COMPLETED: 0,
        CANCELLED: 0,
      }
    );
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (filter === 'ALL') {
      return jobs;
    }
    return jobs.filter((job) => job.status === filter);
  }, [filter, jobs]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Job History</h1>
            <p className="mt-1 text-sm text-gray-600">
              Review your jobs and filter by category such as Completed or Cancelled.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Back to Dashboard
          </button>
        </div>

        {loading && (
          <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
            <p className="text-sm text-gray-600">Loading job history...</p>
          </section>
        )}

        {!loading && error && (
          <section className="rounded-2xl border border-red-200 bg-white p-6 shadow-lg">
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          </section>
        )}

        {!loading && !error && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-gray-900">Filter By Category</h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Showing {filteredJobs.length} of {jobs.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {HISTORY_FILTERS.map(({ key, label }) => {
                  const isActive = filter === key;
                  const countLabel = key === 'ALL' ? jobs.length : counts[key];

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-700'
                      }`}
                    >
                      {label} ({countLabel})
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Jobs</h2>
              </div>

              {filteredJobs.length === 0 ? (
                <p className="text-sm text-gray-600">No jobs match this category.</p>
              ) : (
                <div className="space-y-3">
                  {filteredJobs.map((job) => (
                    <HistoryCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {!loading && !error && user?.role === 'WORKER' && (
          <p className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
            You are viewing jobs connected to your worker account.
          </p>
        )}
      </div>
    </main>
  );
}
