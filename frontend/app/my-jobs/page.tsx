'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';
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

function JobCard({
  job,
  userRole,
  onMarkCompleted,
  completing,
}: {
  job: MyJob;
  userRole: Role | null;
  onMarkCompleted: (job: MyJob) => void;
  completing: boolean;
}) {
  const workerName = job.worker?.fullName || 'Not assigned yet';
  const workerPhone = job.worker?.phone || 'N/A';
  const canWorkerCompleteJob =
    userRole === 'WORKER' &&
    (job.status === 'ASSIGNED' || job.status === 'IN_PROGRESS') &&
    new Date(job.scheduledDate).getTime() <= Date.now();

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

      {userRole === 'WORKER' && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-950">Worker action</p>
              <p className="mt-1 text-xs text-slate-600">
                {canWorkerCompleteJob
                  ? 'The scheduled time has passed, so you can mark this job completed.'
                  : 'This job can be marked completed once the scheduled time has passed.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onMarkCompleted(job)}
              disabled={!canWorkerCompleteJob || completing}
              className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {completing ? 'Updating...' : 'Mark Completed'}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

const canCustomerCancelJob = (job: MyJob, userRole: Role | undefined) =>
  userRole === 'CUSTOMER' && (job.status === 'PENDING' || job.status === 'ASSIGNED');

export default function MyJobsPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [jobs, setJobs] = useState<MyJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [cancellingJobId, setCancellingJobId] = useState<number | null>(null);
  const [completingJobId, setCompletingJobId] = useState<number | null>(null);

  const loadMyJobs = async () => {
    const profileResponse = await api.get('/users/profile');
    const profileData: UserProfile = profileResponse.data;
    setUser(profileData);

    const jobsResponse = await api.get('/service-requests/my');
    setJobs(Array.isArray(jobsResponse.data) ? jobsResponse.data : []);
  };

  const handleCancelJob = async (job: MyJob) => {
    if (!canCustomerCancelJob(job, user?.role)) {
      return;
    }

    const confirmed = window.confirm(
      `Cancel job "${job.title}"? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setCancellingJobId(job.id);
    setError(null);
    setSuccessMessage(null);

    try {
      await api.put(`/service-requests/${job.id}/cancel`);
      setSuccessMessage('Job cancelled successfully.');
      await loadMyJobs();
    } catch (err: any) {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Unable to cancel this job right now.';
      setError(message);
    } finally {
      setCancellingJobId(null);
    }
  };

  const handleMarkCompleted = async (job: MyJob) => {
    if (user?.role !== 'WORKER') {
      return;
    }

    const scheduledDate = new Date(job.scheduledDate);
    if (scheduledDate.getTime() > Date.now()) {
      setError('You can only complete this job after its scheduled time has passed.');
      return;
    }

    if (job.status !== 'ASSIGNED' && job.status !== 'IN_PROGRESS') {
      setError('Only assigned or in-progress jobs can be marked completed.');
      return;
    }

    setCompletingJobId(job.id);
    setError(null);
    setSuccessMessage(null);

    try {
      await api.put(`/service-requests/${job.id}/status`, { status: 'COMPLETED' });
      setSuccessMessage('Job marked as completed.');
      await loadMyJobs();
    } catch (err: any) {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Unable to complete this job right now.';
      setError(message);
    } finally {
      setCompletingJobId(null);
    }
  };

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        await loadMyJobs();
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
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Jobs</h1>
            <p className="mt-1 text-sm text-gray-600">
              Showing jobs you created, accepted, and pending.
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

              {successMessage && (
                <p className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
                  {successMessage}
                </p>
              )}

              {jobs.length === 0 ? (
                <p className="text-sm text-gray-600">No jobs created yet.</p>
              ) : (
                <div className="space-y-3">
                  {jobs.map((job) => (
                    <div key={job.id}>
                      <JobCard
                        job={job}
                        userRole={user?.role || null}
                        onMarkCompleted={handleMarkCompleted}
                        completing={completingJobId === job.id}
                      />
                      {canCustomerCancelJob(job, user?.role) && (
                        <div className="mt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleCancelJob(job)}
                            disabled={cancellingJobId === job.id}
                            className="rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {cancellingJobId === job.id ? 'Cancelling...' : 'Cancel Job'}
                          </button>
                        </div>
                      )}
                    </div>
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
      </div>
    </main>
  );
}
