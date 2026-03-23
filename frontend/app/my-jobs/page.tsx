'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';
<<<<<<< feature/SH-10-JobStatusUpdate
import StatusBadge from '@/app/components/StatusBadge';

type JobStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

type Role = 'WORKER' | 'CUSTOMER';

interface UserProfile {
  id: number;
  role: Role;
  fullName: string;
}

interface JobPerson {
  fullName?: string;
  phone?: string;
}

interface MyJob {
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

const formatDateTime = (dateString: string) =>
  new Date(dateString).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

function JobCard({ job }: { job: MyJob }) {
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

export default function MyJobsPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [jobs, setJobs] = useState<MyJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
=======

interface UserProfile {
  id: number;
  role: 'WORKER' | 'CUSTOMER';
}

interface Job {
  id: number;
  title: string;
  category: string;
  description: string;
  status: 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  scheduledDate: string;
  address?: string;
  worker?: {
    fullName?: string;
    phone?: string;
  };
}

const statusStyles: Record<Job['status'], string> = {
  PENDING: 'bg-gray-100 text-gray-700',
  ASSIGNED: 'bg-blue-100 text-blue-800',
  IN_PROGRESS: 'bg-amber-100 text-amber-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

export default function MyJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
>>>>>>> main

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const profileResponse = await api.get('/users/profile');
<<<<<<< feature/SH-10-JobStatusUpdate
        const profileData: UserProfile = profileResponse.data;
        setUser(profileData);

        const jobsResponse = await api.get('/service-requests/my');
=======
        const user: UserProfile = profileResponse.data;

        if (user.role !== 'CUSTOMER') {
          router.push('/dashboard');
          return;
        }

        const jobsResponse = await api.get('/service-requests/upcoming');
>>>>>>> main
        setJobs(Array.isArray(jobsResponse.data) ? jobsResponse.data : []);
      } catch (err: any) {
        const message =
          err?.response?.data?.error ||
          err?.response?.data?.message ||
          'Unable to load your jobs right now.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyJobs();
  }, [router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
<<<<<<< feature/SH-10-JobStatusUpdate
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
            <p className="mt-1 text-sm text-gray-600">
              Showing jobs you created, accepted, and pending.
=======
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
            <p className="mt-1 text-sm text-gray-600">
              Track your upcoming service jobs and their latest status.
>>>>>>> main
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

<<<<<<< feature/SH-10-JobStatusUpdate
        {loading && (
          <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
            <p className="text-sm text-gray-600">Loading jobs...</p>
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
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Created Jobs</h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {jobs.length}
                </span>
              </div>

              {jobs.length === 0 ? (
                <p className="text-sm text-gray-600">No jobs created yet.</p>
              ) : (
                <div className="space-y-3">
                  {jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {!loading && !error && user?.role === 'WORKER' && (
          <p className="mt-6 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
            You are viewing jobs assigned to your worker account.
          </p>
        )}
=======
        <section className="rounded-2xl border border-blue-100 bg-white p-6 shadow-lg">
          {loading && <p className="text-sm text-gray-600">Loading jobs...</p>}

          {!loading && error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          {!loading && !error && jobs.length === 0 && (
            <p className="text-sm text-gray-600">
              No upcoming jobs yet. Your accepted jobs will appear here.
            </p>
          )}

          {!loading && !error && jobs.length > 0 && (
            <div className="space-y-3">
              {jobs.map((job) => (
                <article key={job.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold text-gray-900">{job.title}</h2>
                      <p className="text-sm text-gray-600">{job.category}</p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[job.status]}`}
                    >
                      {job.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-700">{job.description}</p>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-gray-700 sm:grid-cols-2">
                    <p>
                      <span className="font-medium text-gray-900">Scheduled:</span> {formatDate(job.scheduledDate)}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Worker:</span>{' '}
                      {job.worker?.fullName || 'Not assigned'}
                    </p>
                    <p className="sm:col-span-2">
                      <span className="font-medium text-gray-900">Location:</span>{' '}
                      {job.address || 'Pinned location'}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
>>>>>>> main
      </div>
    </main>
  );
}
