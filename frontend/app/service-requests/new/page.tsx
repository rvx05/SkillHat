'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { api } from '@/src/utils/api';

const LocationPicker = dynamic(() => import('@/app/components/Map'), { ssr: false });

type ServiceCategory =
  | 'Plumbing'
  | 'Electrical'
  | 'Cleaning'
  | 'Moving'
  | 'Painting'
  | 'Appliance Repair'
  | 'General Labor'
  | 'Other';

interface CreateRequestFormData {
  title: string;
  category: ServiceCategory;
  description: string;
  scheduledDate: string;
  scheduledTime: string;
  latitude: string;
  longitude: string;
}

interface CreateRequestFormErrors {
  title?: string;
  category?: string;
  description?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  latitude?: string;
  longitude?: string;
  form?: string;
}

const categories: ServiceCategory[] = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Moving',
  'Painting',
  'Appliance Repair',
  'General Labor',
  'Other',
];

export default function CreateServiceRequestPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<CreateRequestFormData>({
    title: '',
    category: 'Plumbing',
    description: '',
    scheduledDate: '',
    scheduledTime: '',
    latitude: '',
    longitude: '',
  });
  const [errors, setErrors] = useState<CreateRequestFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const locationHint = useMemo(
    () => 'Click on the map to pin the exact job location. Coordinates are filled automatically.',
    []
  );

  const minScheduledDay = useMemo(() => {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60 * 1000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
  }, []);

  const handleLocationSelect = (lat: number, lng: number) => {
    setFormData((prev) => ({
      ...prev,
      latitude: lat.toFixed(6),
      longitude: lng.toFixed(6),
    }));

    if (errors.latitude || errors.longitude || errors.form) {
      setErrors((prev) => ({ ...prev, latitude: '', longitude: '', form: '' }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof CreateRequestFormErrors] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: CreateRequestFormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.scheduledDate.trim()) {
      newErrors.scheduledDate = 'Scheduled date is required';
    }

    if (!formData.scheduledTime.trim()) {
      newErrors.scheduledTime = 'Scheduled time is required';
    }

    if (formData.scheduledDate.trim() && formData.scheduledTime.trim()) {
      const selectedDate = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`);
      if (Number.isNaN(selectedDate.getTime())) {
        newErrors.scheduledDate = 'Please select a valid date and time';
      } else if (selectedDate.getTime() < Date.now() - 60 * 1000) {
        newErrors.scheduledDate = 'Scheduled date must be in the future';
      }
    }

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (formData.latitude.trim() === '' || Number.isNaN(latitude)) {
      newErrors.latitude = 'Valid latitude is required';
    } else if (latitude < -90 || latitude > 90) {
      newErrors.latitude = 'Latitude must be between -90 and 90';
    }

    if (formData.longitude.trim() === '' || Number.isNaN(longitude)) {
      newErrors.longitude = 'Valid longitude is required';
    } else if (longitude < -180 || longitude > 180) {
      newErrors.longitude = 'Longitude must be between -180 and 180';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const scheduledDateTime = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`);

      await api.post('/service-requests', {
        title: formData.title.trim(),
        category: formData.category,
        description: formData.description.trim(),
        scheduledDate: scheduledDateTime.toISOString(),
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude),
      });

      alert('Service request created successfully.');
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Failed to create service request:', error);
      const message =
        error?.response?.data?.error ||
        error?.response?.data?.message ||
        'Unable to create request. Please try again.';
      setErrors((prev) => ({ ...prev, form: message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-emerald-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-2xl border border-cyan-100 bg-white/90 p-6 shadow-xl backdrop-blur sm:p-8">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Create Service Request</h1>
            <p className="mt-2 text-sm text-gray-600">
              Share what you need and where you need it. Nearby workers will be able to find it.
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="title" className="mb-1 block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Leaking kitchen sink"
              className={`w-full rounded-lg border px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-cyan-500 ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="category" className="mb-1 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-white px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-cyan-500 ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
          </div>

          <div>
            <label htmlFor="description" className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              placeholder="Please describe the problem and any important details for the worker."
              className={`w-full rounded-lg border px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-cyan-500 ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="scheduledDate" className="mb-1 block text-sm font-medium text-gray-700">
                Scheduled Date
              </label>
              <input
                id="scheduledDate"
                name="scheduledDate"
                type="date"
                value={formData.scheduledDate}
                min={minScheduledDay}
                onChange={handleChange}
                className={`w-full rounded-lg border px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-cyan-500 ${
                  errors.scheduledDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.scheduledDate && <p className="mt-1 text-sm text-red-600">{errors.scheduledDate}</p>}
            </div>

            <div>
              <label htmlFor="scheduledTime" className="mb-1 block text-sm font-medium text-gray-700">
                Scheduled Time
              </label>
              <input
                id="scheduledTime"
                name="scheduledTime"
                type="time"
                value={formData.scheduledTime}
                onChange={handleChange}
                className={`w-full rounded-lg border px-4 py-2 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-cyan-500 ${
                  errors.scheduledTime ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.scheduledTime && <p className="mt-1 text-sm text-red-600">{errors.scheduledTime}</p>}
            </div>
          </div>

          <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-4">
            <p className="mb-3 text-sm font-medium text-cyan-900">Choose Job Location on Map</p>
            <LocationPicker onLocationSelect={handleLocationSelect} />

            {formData.latitude && formData.longitude && (
              <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm text-gray-700">
                Selected coordinates: {formData.latitude}, {formData.longitude}
              </p>
            )}

            {errors.latitude && <p className="mt-2 text-sm text-red-600">{errors.latitude}</p>}
            {errors.longitude && <p className="mt-1 text-sm text-red-600">{errors.longitude}</p>}
          </div>

          {errors.form && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errors.form}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-cyan-600 px-4 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating Request...' : 'Create Service Request'}
          </button>
        </form>
      </div>
    </main>
  );
}
