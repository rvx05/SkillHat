'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';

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

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const profileResponse = await api.get('/users/profile');
        const user: UserProfile = profileResponse.data;

        if (user.role !== 'CUSTOMER') {
          router.push('/dashboard');
          return;
        }

        const jobsResponse = await api.get('/service-requests/upcoming');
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
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
            <p className="mt-1 text-sm text-gray-600">
              Track your upcoming service jobs and their latest status.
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
      </div>
    </main>
  );
}
