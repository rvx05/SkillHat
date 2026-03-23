'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { api } from '@/src/utils/api';

const LocationPicker = dynamic(() => import('@/app/components/Map'), { ssr: false });

interface UserProfile {
  id: number;
  role: 'WORKER' | 'CUSTOMER';
  fullName: string;
}

interface NearbyJob {
  id: number;
  title: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  scheduledDate: string;
  distance: number;
}

export default function WorkerJobsPage() {
  const router = useRouter();

  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [radius, setRadius] = useState('10');
  const [jobs, setJobs] = useState<NearbyJob[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [acceptingJobId, setAcceptingJobId] = useState<number | null>(null);

  const formatDate = (isoDate: string) =>
    new Date(isoDate).toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  const handleLocationSelect = (selectedLat: number, selectedLng: number) => {
    setLat(selectedLat.toFixed(6));
    setLng(selectedLng.toFixed(6));
    setError('');
  };

  const fetchJobs = async () => {
    const latitude = Number(lat);
    const longitude = Number(lng);
    const radiusKm = Number(radius);

    if (Number.isNaN(latitude) || latitude < -90 || latitude > 90) {
      setError('Please provide a valid latitude between -90 and 90.');
      return;
    }

    if (Number.isNaN(longitude) || longitude < -180 || longitude > 180) {
      setError('Please provide a valid longitude between -180 and 180.');
      return;
    }

    if (Number.isNaN(radiusKm) || radiusKm <= 0) {
      setError('Radius must be a positive number.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.get('/service-requests/nearby', {
        params: {
          lat: latitude,
          lng: longitude,
          radius: radiusKm,
        },
      });

      const payload = Array.isArray(response.data) ? response.data : [];
      setJobs(payload);
    } catch (err: any) {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Unable to load jobs. Please try again.';
      setError(message);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const acceptJob = async (jobId: number) => {
    setAcceptingJobId(jobId);
    setError('');

    try {
      await api.put(`/service-requests/${jobId}/accept`);
      setJobs((prev) => prev.filter((job) => job.id !== jobId));
    } catch (err: any) {
      const message =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Unable to accept this job. It may have already been taken.';
      setError(message);
    } finally {
      setAcceptingJobId(null);
    }
  };

  useEffect(() => {
    const checkWorkerAccess = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const response = await api.get('/users/profile');
        const user: UserProfile = response.data;

        if (user.role !== 'WORKER') {
          router.push('/dashboard');
          return;
        }

      } catch {
        localStorage.removeItem('token');
        router.push('/login');
      }
    };

    checkWorkerAccess();
  }, [router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Scheduled Jobs</h1>
            <p className="mt-1 text-sm text-gray-600">
              View nearby scheduled jobs and accept the ones that match your availability.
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

        <section className="mb-6 rounded-2xl border border-sky-100 bg-white p-5 shadow-md">
          <h2 className="text-lg font-semibold text-gray-900">Search Area</h2>

          <p className="mt-2 text-sm text-gray-600">
            Click the map to set your location, then search for nearby scheduled jobs.
          </p>

          <div className="mt-4">
            <LocationPicker onLocationSelect={handleLocationSelect} />
          </div>

          {lat && lng && (
            <p className="mt-3 rounded-md bg-sky-50 px-3 py-2 text-sm text-gray-700">
              Selected coordinates: {lat}, {lng}
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="radius" className="mb-1 block text-sm font-medium text-gray-700">
                Radius (km)
              </label>
              <input
                id="radius"
                type="number"
                min="1"
                step="1"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-transparent focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={fetchJobs}
                disabled={loading}
                className="flex-1 rounded-lg bg-sky-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Loading...' : 'Find Jobs'}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md">
          <h2 className="text-lg font-semibold text-gray-900">Available Jobs</h2>

          {!loading && jobs.length === 0 && (
            <p className="mt-3 text-sm text-gray-600">
              No jobs found in this area right now. Try increasing the search radius.
            </p>
          )}

          {jobs.length > 0 && (
            <div className="mt-4 space-y-3">
              {jobs.map((job) => (
                <article key={job.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-sm text-gray-600">{job.category}</p>
                    </div>
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-800">
                      {job.distance.toFixed(1)} km away
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-700">{job.description}</p>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-gray-700 sm:grid-cols-2">
                    <p>
                      <span className="font-medium text-gray-900">Scheduled:</span> {formatDate(job.scheduledDate)}
                    </p>
                    <p>
                      <span className="font-medium text-gray-900">Location:</span> {job.latitude.toFixed(4)},{' '}
                      {job.longitude.toFixed(4)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => acceptJob(job.id)}
                    disabled={acceptingJobId === job.id}
                    className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {acceptingJobId === job.id ? 'Accepting...' : 'Accept Job'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
