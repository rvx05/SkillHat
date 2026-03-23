'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';
import Image from 'next/image';
import StatusBadge from '@/app/components/StatusBadge';

interface UserProfile {
  id: number;
  email: string;
  fullName: string;
  role: 'WORKER' | 'CUSTOMER';
  isVerified: boolean;
  verificationStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  certificationUrl?: string;
}

<<<<<<< feature/SH-10-JobStatusUpdate
type JobStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

interface JobPerson {
  fullName?: string;
  phone?: string;
}

=======
>>>>>>> main
interface UpcomingJob {
  id: number;
  title: string;
  category: string;
<<<<<<< feature/SH-10-JobStatusUpdate
  status: JobStatus;
  scheduledDate: string;
  address?: string | null;
  worker?: JobPerson | null;
  customer?: JobPerson | null;
=======
  status: 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'PENDING' | 'CANCELLED';
  scheduledDate: string;
  address?: string;
  worker?: {
    fullName?: string;
    phone?: string;
  };
>>>>>>> main
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [upcomingJobs, setUpcomingJobs] = useState<UpcomingJob[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const hasSubmittedVerification =
    user?.role === 'WORKER' && Boolean(user.certificationUrl);

  const formatScheduledDate = (dateString: string) =>
    new Date(dateString).toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const response = await api.get('/users/profile');
        const userData = response.data;
        setUser(userData);

<<<<<<< feature/SH-10-JobStatusUpdate
        setJobsLoading(true);
        try {
          const jobsResponse = await api.get('/service-requests/upcoming');
          setUpcomingJobs(Array.isArray(jobsResponse.data) ? jobsResponse.data : []);
        } catch (jobsError) {
          console.error('Failed to fetch upcoming jobs:', jobsError);
          setUpcomingJobs([]);
        } finally {
          setJobsLoading(false);
=======
        if (userData.role === 'CUSTOMER') {
          setJobsLoading(true);
          try {
            const jobsResponse = await api.get('/service-requests/upcoming');
            setUpcomingJobs(Array.isArray(jobsResponse.data) ? jobsResponse.data : []);
          } catch (jobsError) {
            console.error('Failed to fetch upcoming jobs:', jobsError);
            setUpcomingJobs([]);
          } finally {
            setJobsLoading(false);
          }
>>>>>>> main
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/skillhat_logo_v2.png"
              alt="SkillHat Logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <h1 className="text-2xl font-bold text-gray-900">SkillHat</h1>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user.fullName}!
              </h2>
              <p className="text-gray-600">
                {user.role === 'WORKER' ? 'Worker Dashboard' : 'Customer Dashboard'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  user.role === 'WORKER'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {user.role}
              </span>
              {user.isVerified && (
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  ✓ Verified
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Section */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Profile Information</h3>
              <button
                onClick={() => router.push('/profile/edit')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Edit Profile
              </button>
            </div>

            <div className="space-y-4">
                <div className="flex items-center py-3 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-600 w-32">Full Name:</span>
                  <span className="text-gray-900">{user.fullName}</span>
                </div>
                <div className="flex items-center py-3 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-600 w-32">Email:</span>
                  <span className="text-gray-900">{user.email}</span>
                </div>
                <div className="flex items-center py-3 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-600 w-32">Account Type:</span>
                  <span className="text-gray-900">{user.role}</span>
                </div>
                <div className="flex items-center py-3">
                  <span className="text-sm font-medium text-gray-600 w-32">Status:</span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.isVerified
                        ? 'bg-green-100 text-green-800'
                        : hasSubmittedVerification
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {user.isVerified
                      ? 'Verified'
                      : hasSubmittedVerification
                        ? 'Verification Submitted'
                        : 'Pending Verification'}
                  </span>
                </div>
              </div>

<<<<<<< feature/SH-10-JobStatusUpdate
              <div className="mt-8 border-t border-gray-200 pt-6">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-900">Upcoming Jobs</h4>
                </div>
=======
            {user.role === 'CUSTOMER' && (
              <div className="mt-8 border-t border-gray-200 pt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Jobs</h3>
>>>>>>> main

                {jobsLoading && <p className="text-sm text-gray-600">Loading upcoming jobs...</p>}

                {!jobsLoading && upcomingJobs.length === 0 && (
                  <p className="text-sm text-gray-600">
                    No upcoming jobs yet. Once a worker accepts your request, it will appear here.
                  </p>
                )}

                {!jobsLoading && upcomingJobs.length > 0 && (
                  <div className="space-y-3">
<<<<<<< feature/SH-10-JobStatusUpdate
                    {upcomingJobs.slice(0, 3).map((job) => {
                      const workerName = job.worker?.fullName || 'Not assigned yet';
                      const workerPhone = job.worker?.phone || 'N/A';

                      return (
                        <article key={job.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h5 className="text-base font-semibold text-gray-900">{job.title}</h5>
                              <p className="text-sm text-gray-600">
                                {job.category} • {formatScheduledDate(job.scheduledDate)}
                              </p>
                              {job.address && (
                                <p className="mt-1 text-xs text-gray-500">{job.address}</p>
                              )}
                            </div>
                            <StatusBadge status={job.status} />
                          </div>

                          <div className="mt-3 rounded-md bg-white p-3 border border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
                              Worker Details
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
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
                    })}
                  </div>
                )}
              </div>
=======
                    {upcomingJobs.map((job) => (
                      <article key={job.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-base font-semibold text-gray-900">{job.title}</p>
                            <p className="text-sm text-gray-600">{job.category}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              job.status === 'IN_PROGRESS'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {job.status.replace('_', ' ')}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-gray-700 sm:grid-cols-2">
                          <p>
                            <span className="font-medium text-gray-900">Scheduled:</span>{' '}
                            {formatScheduledDate(job.scheduledDate)}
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
              </div>
            )}
>>>>>>> main
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            {/* Worker-specific actions */}
            {user.role === 'WORKER' && (
              <>
                {!user.isVerified && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <svg
                        className="w-5 h-5 text-yellow-600 mt-0.5 mr-2 flex-shrink-0"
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
                        <h4 className="text-sm font-semibold text-yellow-900 mb-1">
                          {hasSubmittedVerification ? 'Verification Submitted' : 'Verification Required'}
                        </h4>
                        <p className="text-xs text-yellow-800">
                          {hasSubmittedVerification
                            ? "Your account is under review. You'll be notified once verified."
                            : 'Submit your certification URL to start verification.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-lg shadow-md p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Worker Actions</h4>
                  <div className="space-y-2">
                    {!user.isVerified && !hasSubmittedVerification && (
                      <button
                        onClick={() => router.push('/verify-worker')}
                        className="w-full text-left px-4 py-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
                      >
                        <p className="text-sm font-medium text-blue-900">Request Verification</p>
                        <p className="text-xs text-blue-700">Complete verification process</p>
                      </button>
                    )}
                    <button
                      onClick={() => router.push('/worker/jobs')}
                      className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <p className="text-sm font-medium text-gray-900">Browse Jobs</p>
                      <p className="text-xs text-gray-600">Find new opportunities</p>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <p className="text-sm font-medium text-gray-900">My Applications</p>
                      <p className="text-xs text-gray-600">Track your job applications</p>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <p className="text-sm font-medium text-gray-900">Add Credentials</p>
                      <p className="text-xs text-gray-600">Upload certifications</p>
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Customer-specific actions */}
            {user.role === 'CUSTOMER' && (
              <div className="bg-white rounded-lg shadow-md p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Customer Actions</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => router.push('/service-requests/new')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <p className="text-sm font-medium text-gray-900">Post a Job</p>
                    <p className="text-xs text-gray-600">Find workers for your task</p>
                  </button>
                  <button
                    onClick={() => router.push('/my-jobs')}
                    className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <p className="text-sm font-medium text-gray-900">My Jobs</p>
                    <p className="text-xs text-gray-600">View posted jobs</p>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <p className="text-sm font-medium text-gray-900">Find Workers</p>
                    <p className="text-xs text-gray-600">Browse available workers</p>
                  </button>
                </div>
              </div>
            )}

            {/* Common Section */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h4 className="font-semibold text-gray-900 mb-3">Account</h4>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-sm font-medium text-gray-900">Settings</p>
                  <p className="text-xs text-gray-600">Manage preferences</p>
                </button>
                <button className="w-full text-left px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="text-sm font-medium text-gray-900">Help & Support</p>
                  <p className="text-xs text-gray-600">Get assistance</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
