'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';
import StatusBadge from '@/app/components/StatusBadge';
import ReviewModel from '@/app/components/ReviewModel';
import StarRating from '@/app/components/StarRating';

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

interface ReviewSummary {
  id: number;
  rating: number;
  comment: string | null;
  createdAt: string;
  reviewer?: {
    fullName?: string;
  };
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

function ReviewSkeleton() {
  return (
    <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="animate-pulse space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-slate-200" />
            <div className="h-3 w-44 rounded bg-slate-200" />
          </div>
          <div className="h-8 w-24 rounded-full bg-slate-200" />
        </div>
        <div className="h-8 w-44 rounded bg-slate-200" />
        <div className="h-3 w-full rounded bg-slate-200" />
      </div>
    </div>
  );
}

function HistoryCard({
  job,
  userRole,
  review,
  onReview,
}: {
  job: JobHistoryItem;
  userRole: Role | null;
  review: ReviewSummary | null | undefined;
  onReview: (job: JobHistoryItem) => void;
}) {
  const workerName = job.worker?.fullName || 'Not assigned yet';
  const workerPhone = job.worker?.phone || 'N/A';
  const canReview = userRole === 'CUSTOMER' && job.status === 'COMPLETED';
  const canViewReceivedReview = userRole === 'WORKER' && job.status === 'COMPLETED';
  const reviewLabel = review ? `Reviewed ${review.rating} out of 5 stars` : 'Review available after completion';
  const receivedReviewLabel = review ? `Received ${review.rating} out of 5 stars` : 'No review available yet';

  return (
    <article className="rounded-2xl border border-gray-200 bg-gray-50 p-4 shadow-sm">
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

      {canReview && (
        <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-950">Worker review</p>
              <p className="mt-1 text-sm text-slate-600">
                {review ? 'You already reviewed this job.' : 'Share feedback for the worker who completed this job.'}
              </p>
            </div>

            {!review && review !== undefined && (
              <button
                type="button"
                onClick={() => onReview(job)}
                className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Leave Review
              </button>
            )}
          </div>

          {review === undefined && <ReviewSkeleton />}

          {review && (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-emerald-900">Your review</p>
                  <p className="mt-1 text-xs text-slate-500">Submitted on {formatDateTime(review.createdAt)}</p>
                </div>
                <StarRating value={review.rating} onChange={() => undefined} disabled label={reviewLabel} />
              </div>

              {review.comment && <p className="mt-3 text-sm text-slate-700">{review.comment}</p>}
            </div>
          )}

          {review === null && <p className="mt-3 text-sm text-slate-500">No review has been submitted yet.</p>}
        </div>
      )}

      {canViewReceivedReview && (
        <div className="mt-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-950">Customer review</p>
              <p className="mt-1 text-sm text-slate-600">
                {review ? 'This is the feedback left for your completed job.' : 'No review has been posted for this job yet.'}
              </p>
            </div>

            {review && (
              <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200">
                {receivedReviewLabel}
              </div>
            )}
          </div>

          {review === undefined && <ReviewSkeleton />}

          {review && (
            <div className="mt-4 rounded-2xl border border-sky-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-sky-900">Received review</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Left by {review.reviewer?.fullName || 'the customer'} on {formatDateTime(review.createdAt)}
                  </p>
                </div>
                <StarRating value={review.rating} onChange={() => undefined} disabled label={receivedReviewLabel} />
              </div>

              {review.comment && <p className="mt-3 text-sm text-slate-700">{review.comment}</p>}
            </div>
          )}

          {review === null && <p className="mt-3 text-sm text-slate-500">No review has been submitted yet.</p>}
        </div>
      )}
    </article>
  );
}

export default function JobHistoryPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [jobs, setJobs] = useState<JobHistoryItem[]>([]);
  const [reviewByJobId, setReviewByJobId] = useState<Record<number, ReviewSummary | null | undefined>>({});
  const [activeReviewJob, setActiveReviewJob] = useState<JobHistoryItem | null>(null);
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

  useEffect(() => {
    if (!user || jobs.length === 0) {
      return;
    }

    const completedJobs = jobs.filter((job) => job.status === 'COMPLETED');
    if (completedJobs.length === 0) {
      setReviewByJobId({});
      return;
    }

    let cancelled = false;

    const loadReviews = async () => {
      const reviewEntries = await Promise.all(
        completedJobs.map(async (job) => {
          try {
            const response = await api.get(`/reviews/job/${job.id}`);
            return [job.id, response.data as ReviewSummary] as const;
          } catch (reviewError: any) {
            if (reviewError?.response?.status !== 404) {
              console.error(`Unable to load review for job ${job.id}:`, reviewError);
            }

            return [job.id, null] as const;
          }
        })
      );

      if (cancelled) {
        return;
      }

      setReviewByJobId((previous) => {
        const nextState = { ...previous };

        for (const [jobId, review] of reviewEntries) {
          nextState[jobId] = review;
        }

        return nextState;
      });
    };

    loadReviews();

    return () => {
      cancelled = true;
    };
  }, [jobs, user]);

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

  const handleReviewSubmitted = (jobId: number, review: ReviewSummary) => {
    setReviewByJobId((previous) => ({
      ...previous,
      [jobId]: review,
    }));
  };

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
                    <HistoryCard
                      key={job.id}
                      job={job}
                      userRole={user?.role || null}
                      review={reviewByJobId[job.id]}
                      onReview={setActiveReviewJob}
                    />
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

        {activeReviewJob && user?.role === 'CUSTOMER' && (
          <ReviewModel
            isOpen={Boolean(activeReviewJob)}
            jobId={activeReviewJob.id}
            jobTitle={activeReviewJob.title}
            workerName={activeReviewJob.worker?.fullName || 'the assigned worker'}
            onClose={() => setActiveReviewJob(null)}
            onSubmitted={(review) => {
              handleReviewSubmitted(activeReviewJob.id, review);
            }}
          />
        )}
      </div>
    </main>
  );
}
